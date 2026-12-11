import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS10_FIRST_FLIGHT: SeedSubjectSpec = {
  name: "English — First Flight",
  description:
    "NCERT Class 10 English First Flight (2026–27) — Complete Prose (9 chapters) & Poetry (10 poems) with literary devices, character sketches, CBSE Grammar & Writing notes, and extract-based Q&A.",
  books: [
    {
      title: "Class 10 English First Flight — Prose, Poetry, Grammar & Writing Guide",
      author: "EduPulse English Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "Complete board handbook covering all 9 prose lessons and 10 poems of First Flight, poetic devices, character sketches, Formal Letter & Analytical Paragraph formats, and Tenses/Modals/Reported Speech rules.",
      fileName: "class10-english-first-flight-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "First Flight Prose (9 Chapters) — Themes & Characters",
          lines: [
            "1. A Letter to God (G.L. Fuentes): Lencho's unwavering faith vs. irony ('bunch of crooks').",
            "2. Nelson Mandela: Twin obligations, extraordinary human disaster, courage = triumph over fear.",
            "3. Two Stories about Flying: Young seagull's leap of faith; mysterious black aeroplane saving Dakota DS 088.",
            "4. From the Diary of Anne Frank: 'Paper has more patience than people'; Mr. Keesing & chatterbox essays.",
            "5. Glimpses of India: Goa baker (Pader), Coorg (Kodagu warriors & Kaveri), Assam tea legends.",
            "6. Mijbil the Otter: Gavin Maxwell's playful Lutrogale perspicillata maxwelli from Basra to London.",
            "7. Madam Rides the Bus: Valli's 8-year-old curiosity, independence, and first encounter with death.",
            "8. The Sermon at Benares: Kisa Gotami & mustard seeds—universality of death and overcoming grief.",
            "9. The Proposal (Anton Chekhov): Lomov, Natalya, Chubukov—farce satirising marriage for land/wealth.",
          ],
        },
        {
          heading: "First Flight Poems (10 Poems) & CBSE Writing/Grammar",
          lines: [
            "Poems: Dust of Snow & Fire and Ice (Frost), A Tiger in the Zoo (Norris), How to Tell Wild Animals (Wells), The Ball Poem (Berryman), Amanda! (Klein), The Trees (Rich), Fog (Sandburg), Custard the Dragon (Nash), For Anne Gregory (Yeats).",
            "Grammar: Determiners, Tenses, Modals, Subject-Verb Concord, Reported Speech (backshift rules).",
            "Writing: Formal Letters (Editor, Complaint, Order, Enquiry) & Analytical Paragraph (100-120 words).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 First Flight — Prose Mastery & Grammar Exam",
      description:
        "Board-pattern exam covering all 9 prose chapters of First Flight, vocabulary, and character themes.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "A Letter to God",
        "Nelson Mandela: Long Walk to Freedom",
        "Two Stories about Flying",
        "From the Diary of Anne Frank",
        "Glimpses of India",
        "Mijbil the Otter",
        "Madam Rides the Bus",
        "The Sermon at Benares",
        "The Proposal",
      ],
    },
    {
      title: "Class 10 First Flight — Complete Poetry & Poetic Devices Exam",
      description:
        "Comprehensive poetry exam testing rhyme schemes, metaphors, symbolism, and themes across all 10 poems.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Dust of Snow",
        "Fire and Ice",
        "A Tiger in the Zoo",
        "How to Tell Wild Animals",
        "The Ball Poem",
        "Amanda!",
        "The Trees",
        "Fog",
        "The Tale of Custard the Dragon",
        "For Anne Gregory",
      ],
    },
  ],
  chapters: [
    {
      title: "A Letter to God",
      description: "Prose Ch. 1 by G.L. Fuentes — Faith, humanity, situational irony, and CBSE Grammar Essentials.",
      htmlContent: `
        <h2>1. Author, Plot &amp; Central Theme</h2>
        <p>Written by Mexican author <strong>G.L. Fuentes</strong>, <em>A Letter to God</em> depicts <strong>Lencho</strong>, a hardworking farmer whose ripe cornfield is ruined by a hailstorm. Having absolute faith in God, Lencho writes a letter asking for <strong>100 pesos</strong>. Touched by his faith, the kind <strong>postmaster</strong> collects <strong>70 pesos</strong> from employees and his own salary and signs it "God".</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Irony &amp; Character Contrast</span>
          <ul>
            <li><strong>Situational Irony:</strong> Lencho suspects the very post-office employees who secretly helped him, calling them a <em>"bunch of crooks"</em>!</li>
            <li><strong>Metaphor in Rain:</strong> Lencho calls big raindrops <em>ten-cent pieces</em> and small ones <em>five-cent pieces</em> because rain promises a rich harvest; hailstones resemble <em>"new silver coins"</em> and <em>"frozen pearls"</em> before turning destructive like a <em>"plague of locusts"</em>.</li>
          </ul>
        </div>
        <h2>2. Vocabulary &amp; Metaphor Table</h2>
        <table>
          <thead><tr><th>Expression</th><th>Meaning in Text</th></tr></thead>
          <tbody>
            <tr><td>Crest</td><td>Top of a hill</td></tr>
            <tr><td>Draped in a curtain of rain</td><td>Covered completely by heavy rain</td></tr>
            <tr><td>Conscience</td><td>Inner sense of right and wrong</td></tr>
            <tr><td>Peso</td><td>Currency of several Latin American countries</td></tr>
          </tbody>
        </table>
        <h2>3. Solved Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did the Postmaster Send Money to Lencho?</span>
          <p><strong>Answer:</strong> Though he initially laughed, the postmaster felt amazed by Lencho's unshakeable faith in God and did not want to shake that faith, so he raised 70 pesos as an act of quiet charity.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Lencho Ask God Not to Send the Rest Through Mail?</span>
          <p><strong>Answer:</strong> Lencho believed God could neither make a mistake nor deny his request, so he assumed post-office staff had stolen the missing 30 pesos.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Character Sketch of Lencho</span>
          <p><strong>Answer:</strong> Simple, hardworking ("an ox of a man"), devout, yet naive and ungrateful toward real human kindness because of blind rigidity.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "CBSE Class 10 Grammar & Writing — Master Reference Sheet",
          description: "Complete guide to Tenses, Modals, Subject-Verb Concord, Reported Speech, Formal Letters & Analytical Paragraphs.",
          htmlContent: `
            <h2>1. Core Board Grammar Rules</h2>
            <table>
              <thead><tr><th>Topic</th><th>Golden Exam Rules</th></tr></thead>
              <tbody>
                <tr><td><strong>Subject-Verb Concord</strong></td><td><em>Each / Every / Everyone / Neither / Either</em> takes a <strong>singular verb</strong>. With <em>Either...or / Neither...nor</em>, verb agrees with the <strong>nearest subject</strong>.</td></tr>
                <tr><td><strong>Reported Speech</strong></td><td>If reporting verb is past (<em>said</em>): Simple Present &rarr; Simple Past; Present Continuous &rarr; Past Continuous; <em>will &rarr; would</em>; <em>can &rarr; could</em>; <em>today &rarr; that day</em>; <em>yesterday &rarr; the previous day</em>. Universal truths stay unchanged!</td></tr>
                <tr><td><strong>Modals</strong></td><td><em>Must</em> (strong obligation), <em>Should/Ought to</em> (advice), <em>May/Might</em> (possibility), <em>Could/Would</em> (polite request).</td></tr>
              </tbody>
            </table>
            <h2>2. Writing Skills Format (100–120 Words)</h2>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Formal Letter &amp; Analytical Paragraph</span>
              <ul>
                <li><strong>Formal Letter Sequence:</strong> Sender's Address &rarr; Date &rarr; Receiver's Designation &amp; Address &rarr; Subject (short, underlined) &rarr; Salutation (<em>Sir/Madam</em>) &rarr; Body (3 paras: Intro, Issue/Details, Action/Conclusion) &rarr; Complimentary Close (<em>Yours sincerely/truly</em>).</li>
                <li><strong>Analytical Paragraph:</strong> State the chart/data theme in 1st sentence &rarr; Compare highest/lowest trends with exact figures &rarr; Conclude objectively without personal "I/me" opinions.</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "How much money did Lencho actually receive in the envelope from the postmaster?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "100 pesos" },
            { id: "b", text: "70 pesos" },
            { id: "c", text: "30 pesos" },
            { id: "d", text: "50 pesos" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The postmaster managed to collect 70 pesos (more than half of 100 pesos).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Lencho compared the devastating hailstorm that destroyed his cornfield to:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A swarm of bees" },
            { id: "b", text: "A plague of locusts" },
            { id: "c", text: "A forest fire" },
            { id: "d", text: "A mountain avalanche" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Lencho remarked that even a plague of locusts would have left more corn than the hail did.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which traits describe the postmaster in 'A Letter to God'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Fat and amiable" },
            { id: "b", text: "Compassionate and generous" },
            { id: "c", text: "Greedy and dishonest" },
            { id: "d", text: "Respectful of Lencho's faith in God" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "The postmaster is described as a fat, amiable fellow who generously pooled money to preserve Lencho's faith.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Lencho felt grateful to the post office employees for collecting 70 pesos.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ironically, Lencho suspected them of stealing 30 pesos and called them a 'bunch of crooks'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Dust of Snow",
      description: "Poem 1 by Robert Frost — How a small natural moment transforms a gloomy mood; symbolism of crow and hemlock tree.",
      htmlContent: `
        <h2>1. Poet &amp; Central Message</h2>
        <p><strong>Robert Frost</strong> uses an ordinary winter moment—a <strong>crow</strong> shaking fine <strong>dust of snow</strong> from a poisonous <strong>hemlock tree</strong> onto the poet—to show how nature's smallest gestures can cure regret and save the rest of a gloomy day.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices &amp; Symbolism</span>
          <ul>
            <li><strong>Rhyme Scheme:</strong> <span class="note-formula">ABAB CDCD</span> (two quatrains).</li>
            <li><strong>Unconventional Symbols:</strong> Crow and hemlock tree traditionally symbolise sorrow, death, or bad omens—Frost flips them into agents of joy!</li>
            <li><strong>Alliteration:</strong> <em>"Has given my heart"</em> ('h' sound), <em>"And saved some part"</em> ('s' sound).</li>
            <li><strong>Enjambment:</strong> The sentence flows without punctuation across all 8 lines.</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — What Is 'Dust of Snow' &amp; What Does It Symbolise?</span>
          <p><strong>Answer:</strong> Fine powdery snow particles falling from the hemlock branches; it symbolises unexpected natural joy and renewal that refreshes a weary mind.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Frost Choose Crow &amp; Hemlock Instead of Nightingale &amp; Rose?</span>
          <p><strong>Answer:</strong> To match his dark, depressive initial mood ("rued" day) and prove that beauty and healing exist even in neglected, ominous elements of nature.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Meaning of 'Saved Some Part of a Day I Had Rued'</span>
          <p><strong>Answer:</strong> The poet had wasted part of his day in sorrow and regret ("rued"), but the sudden shower of snow uplifted his spirit so the remaining hours became hopeful.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the rhyme scheme of Robert Frost's poem 'Dust of Snow'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "AABB CCDD" },
            { id: "b", text: "ABAB CDCD" },
            { id: "c", text: "ABBA CDDC" },
            { id: "d", text: "Free verse (no rhyme)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "crow/snow, me/tree (ABAB); heart/part, mood/rued (CDCD).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the word 'rued' mean in the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Celebrated joyfully" },
            { id: "b", text: "Held in regret" },
            { id: "c", text: "Slept through" },
            { id: "d", text: "Planned carefully" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Rued' means regretted bitterly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which poetic devices appear in 'Dust of Snow'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Alliteration ('saved some', 'Has given my heart')" },
            { id: "b", text: "Enjambment" },
            { id: "c", text: "Symbolism (crow and hemlock)" },
            { id: "d", text: "Simile using 'like' or 'as'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Frost uses alliteration, enjambment, and rich symbolism, without any simile.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fire and Ice",
      description: "Poem 2 by Robert Frost — Symbolic meditation on how uncontrolled desire (Fire) and cold hatred (Ice) can destroy the world.",
      htmlContent: `
        <h2>1. Poet &amp; Symbolism</h2>
        <p>In just 9 compact lines, <strong>Robert Frost</strong> weighs two apocalyptic predictions: whether the world will end in <strong>Fire</strong> (symbolising burning <em>desire, greed, lust, fury</em>) or in <strong>Ice</strong> (symbolising cold <em>hatred, indifference, intolerance</em>). Both are equally fatal to humanity.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices</span>
          <ul>
            <li><strong>Rhyme Scheme:</strong> <span class="note-formula">ABA ABC BCB</span>.</li>
            <li><strong>Anaphora:</strong> Repetition of <em>"Some say"</em> at the start of lines 1 and 2.</li>
            <li><strong>Alliteration:</strong> <em>"Some say"</em>, <em>"favour fire"</em>, <em>"world will"</em>.</li>
            <li><strong>Antithesis &amp; Oxymoronic Understatement:</strong> Contrasting Fire vs. Ice; saying ice <em>"would suffice"</em> for total destruction.</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Does the Poet Side First with Those Who Favour Fire?</span>
          <p><strong>Answer:</strong> From his own experience of human desire ("what I've tasted of desire"), Frost knows how swiftly unchecked greed and passion consume relationships and nations.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — How Can the World Perish Twice?</span>
          <p><strong>Answer:</strong> Metaphorically, if humanity survived destructive desire (fire), icy hatred and indifference ("I know enough of hate") would still be powerful enough to destroy civilisation a second time.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Relevance to Modern World</span>
          <p><strong>Answer:</strong> Greed fuels wars and ecological ruin (Fire), while racial/religious prejudice and apathy freeze empathy (Ice)—warning us to practise moderation and compassion.</p>
        </div>
      `,
      questions: [
        {
          text: "In Robert Frost's 'Fire and Ice', what does 'Ice' primarily symbolise?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Unchecked desire and greed" },
            { id: "b", text: "Hatred, coldness, and indifference" },
            { id: "c", text: "Peace and tranquillity" },
            { id: "d", text: "Childhood innocence" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Frost links Fire to desire and Ice to hate ('I know enough of hate').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which literary device is used in the opening two lines: 'Some say the world will end in fire, / Some say in ice.'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Anaphora" },
            { id: "b", text: "Simile" },
            { id: "c", text: "Onomatopoeia" },
            { id: "d", text: "Apostrophe" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Repeating 'Some say' at the beginning of consecutive lines is Anaphora.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The poet concludes that Ice is far weaker than Fire and cannot destroy the world.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Frost states that for destruction, ice 'is also great / And would suffice'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Nelson Mandela: Long Walk to Freedom",
      description: "Prose Ch. 2 — Apartheid struggle, 10 May 1994 inauguration, twin obligations, and meaning of courage and freedom.",
      htmlContent: `
        <h2>1. Historical Context &amp; Key Themes</h2>
        <p>Excerpted from <strong>Nelson Mandela's</strong> autobiography, the chapter describes <strong>10 May 1994</strong> at the <strong>Union Buildings amphitheatre in Pretoria</strong>, where South Africa's first democratic, non-racial government was installed after three centuries of white supremacy and brutal <strong>Apartheid</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Mandela's Core Philosophies</span>
          <ul>
            <li><strong>Courage:</strong> Not the absence of fear, but the <strong>triumph over it</strong>.</li>
            <li><strong>Love vs. Hate:</strong> No one is born hating another person; people learn to hate, so they can be taught to love—love comes more naturally to the human heart.</li>
            <li><strong>Twin Obligations:</strong> Every man has obligations (1) to his family, parents, wife, and children, and (2) to his people, community, and country. Under Apartheid, fulfilling both was impossible for a Black South African.</li>
            <li><strong>Oppressor &amp; Oppressed:</strong> Both are robbed of their humanity—the oppressor is a prisoner of hatred and narrow-mindedness!</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Were Two National Anthems Sung?</span>
          <p><strong>Answer:</strong> Whites sang <em>Nkosi Sikelel - iAfrika</em> and Blacks sang <em>Die Stem</em>—symbolising racial equality, mutual respect, and reconciliation in the new "rainbow nation".</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — How Did Mandela's Understanding of Freedom Evolve?</span>
          <p><strong>Answer:</strong> As a boy, freedom meant running in fields and swimming; as a student, transitory freedom (staying out late); as a young man in Johannesburg, earning a living and marrying; finally, he realised his freedom was indivisible from the freedom of all Black brothers and sisters.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Meaning of 'Extraordinary Human Disaster' &amp; 'Heights of Character'</span>
          <p><strong>Answer:</strong> Apartheid was the disaster, yet centuries of oppression unintentionally forged extraordinary patriots like Oliver Tambo, Walter Sisulu, Chief Luthuli, Yusuf Dadoo, Bram Fischer, and Robert Sobukwe—South Africa's truest "diamonds".</p>
        </div>
      `,
      questions: [
        {
          text: "On 10 May 1994, how many Deputy Presidents were sworn in alongside Nelson Mandela?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "One (Thabo Mbeki)" },
            { id: "b", text: "Two (Mr. de Klerk as second and Thabo Mbeki as first)" },
            { id: "c", text: "Three" },
            { id: "d", text: "None" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Mr. de Klerk was sworn in as second deputy president, and Thabo Mbeki as first deputy president.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to Nelson Mandela, what is true courage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Complete absence of fear" },
            { id: "b", text: "The triumph over fear" },
            { id: "c", text: "Physical strength in battle" },
            { id: "d", text: "Refusal to forgive enemies" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Mandela learnt that courage is not the absence of fear, but the triumph over it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements reflect Mandela's beliefs in 'Long Walk to Freedom'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Both the oppressor and the oppressed are robbed of their humanity." },
            { id: "b", text: "Love comes more naturally to the human heart than hate." },
            { id: "c", text: "South Africa's greatest wealth is its people, finer than the purest diamonds." },
            { id: "d", text: "Freedom can be enjoyed individually even if one's community is in chains." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Mandela explicitly writes that freedom is indivisible: the chains on any one of his people were chains on him.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "A Tiger in the Zoo",
      description: "Poem 3 by Leslie Norris — Contrast between the caged tiger's helpless fury and the wild tiger's majestic freedom.",
      htmlContent: `
        <h2>1. Poet &amp; Central Contrast</h2>
        <p><strong>Leslie Norris</strong> contrasts a tiger locked in a concrete zoo cell (stanzas 1, 4, 5) with a tiger thriving freely in its natural jungle habitat (stanzas 2, 3), highlighting the cruelty of caging wild animals for human amusement.</p>
        <table>
          <thead><tr><th>In the Zoo (Captivity)</th><th>In the Jungle (Freedom)</th></tr></thead>
          <tbody>
            <tr><td>Stalks a few steps in vivid stripes inside a narrow cage; "quiet rage"</td><td>Lurks in long grass near water holes hunting plump deer</td></tr>
            <tr><td>Ignores visitors; hears patrolling cars at night; stares hopelessly at brilliant stars</td><td>Snarls around houses at jungle's edge, baring white fangs and claws</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices</span>
          <ul>
            <li><strong>Oxymoron:</strong> <em>"quiet rage"</em> (combining quietness with intense anger).</li>
            <li><strong>Personification:</strong> Referring to the tiger as <em>"He"</em>.</li>
            <li><strong>Metaphor:</strong> <em>"pads of velvet quiet"</em> (soft paws compared to velvet).</li>
            <li><strong>Rhyme Scheme:</strong> <span class="note-formula">ABCB</span> in each stanza.</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is the Tiger's Rage 'Quiet'?</span>
          <p><strong>Answer:</strong> His strength is trapped behind concrete bars, so he feels furious at being confined yet helpless to attack or escape.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does He Stare at the Brilliant Stars?</span>
          <p><strong>Answer:</strong> The shining stars remind him of the open sky and lost wilderness, reflecting his longing for freedom.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Does He Ignore Visitors?</span>
          <p><strong>Answer:</strong> Unlike in the forest where he inspires awe, inside the cage he sees visitors as indifferent intruders who gawk at his captivity.</p>
        </div>
      `,
      questions: [
        {
          text: "Which poetic device is used in the phrase 'quiet rage' in 'A Tiger in the Zoo'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simile" },
            { id: "b", text: "Oxymoron" },
            { id: "c", text: "Onomatopoeia" },
            { id: "d", text: "Hyperbole" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Pairing contradictory words ('quiet' and 'rage') is an oxymoron.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the caged tiger hear at night?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Roars of other lions" },
            { id: "b", text: "The last voice at night—the patrolling cars" },
            { id: "c", text: "Flowing river water" },
            { id: "d", text: "Laughter of villagers" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "He hears the patrolling cars at night and stares with his brilliant eyes at the brilliant stars.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In the jungle, the tiger terrorises villagers by snarling around houses at the jungle's edge.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Stanza 3 describes the free tiger snarling around houses at the jungle's edge, baring white fangs and claws.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Two Stories about Flying",
      description: "Prose Ch. 3 — Part I: His First Flight (Liam O'Flaherty) & Part II: The Black Aeroplane (Frederick Forsyth).",
      htmlContent: `
        <h2>1. Part I: His First Flight (Liam O'Flaherty)</h2>
        <p>A young seagull is terrified to fly even as his brothers and sister soar away. Left alone and starving for 24 hours on the ledge, he watches his mother fly towards him with a piece of fish—and stop mid-air just out of reach. Maddened by hunger, he <strong>dives at the fish</strong>, falls into space, spreads his wings instinctively, and discovers he can fly!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Theme of Part I</span>
          <p>Fear exists only in the mind until we take the first courageous leap; parental tough love pushes children toward independence.</p>
        </div>
        <h2>2. Part II: The Black Aeroplane (Frederick Forsyth)</h2>
        <p>Flying his old <strong>Dakota DS 088</strong> from Paris to England dreaming of a big English breakfast, the narrator enters huge black storm clouds. His compass, radio, and instruments fail completely, and fuel drops to 5–10 minutes. Suddenly, a mysterious <strong>black aeroplane without lights</strong> appears beside him, gestures "Follow me," guides him safely to a lighted runway, and vanishes—leaving the control-tower woman baffled because <strong>no other plane was on radar</strong>!</p>
        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did the Pilot Take the Risk of Flying Into the Storm?</span>
          <p><strong>Answer:</strong> Eager to reach home in England for breakfast with his family, he did not want to fly back 150 km to Paris or detour north/south with limited fuel.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Who Was the Mysterious Pilot in the Black Aeroplane?</span>
          <p><strong>Answer:</strong> Left delightfully ambiguous—perhaps a guardian angel, a helpful phantom pilot, or his own heightened survival intuition under extreme crisis.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Did the Young Seagull's Family Celebrate His Flight?</span>
          <p><strong>Answer:</strong> They screamed around him in joy, swooping, curving, banking, and offering him scraps of dog-fish when he landed on the green sea.</p>
        </div>
      `,
      questions: [
        {
          text: "What finally forced the young seagull in 'His First Flight' to take off from the ledge?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A strong thunderstorm" },
            { id: "b", text: "Maddening hunger when his mother held a piece of fish just out of reach" },
            { id: "c", text: "His father pushing him off" },
            { id: "d", text: "A predator approaching the nest" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Driven mad by 24 hours of hunger, he dived at the fish in his mother's beak and ended up flying.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the registration code of the narrator's Dakota aeroplane in 'The Black Aeroplane'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "DS 088" },
            { id: "b", text: "BA 707" },
            { id: "c", text: "DC 101" },
            { id: "d", text: "UK 007" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The narrator flew old Dakota DS 088 from France toward England.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The woman at the control centre confirmed that two aeroplanes had landed during the storm.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "She laughed and said only his Dakota appeared on the radar—no black aeroplane was visible.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "How to Tell Wild Animals",
      description: "Poem 4 by Carolyn Wells — Humorous verse introducing dangerous wild beasts through exaggerated traits and poetic licence.",
      htmlContent: `
        <h2>1. Poet &amp; Humorous Style</h2>
        <p><strong>Carolyn Wells</strong> playfully instructs readers on identifying six dangerous animals—ironically by getting killed or eaten by them! Notice her deliberate <strong>poetic licence</strong> (e.g., spelling <em>lept</em> instead of <em>leapt</em> to rhyme with <em>lep</em>).</p>
        <table>
          <thead><tr><th>Animal</th><th>Humorous Identification Clue</th></tr></thead>
          <tbody>
            <tr><td><strong>Asian Lion</strong></td><td>Large tawny beast in eastern jungles that roars as you are dying</td></tr>
            <tr><td><strong>Bengal Tiger</strong></td><td>Noble wild beast with black stripes on yellow ground that eats you</td></tr>
            <tr><td><strong>Leopard</strong></td><td>Pepper-spotted hide; leaps ("lept and lept") again even if you roar with pain</td></tr>
            <tr><td><strong>Bear</strong></td><td>Hugs you very, very hard in your yard ("one more caress")</td></tr>
            <tr><td><strong>Hyena vs. Crocodile</strong></td><td>Hyenas come with merry smiles; Crocodiles weep ("crocodile tears")</td></tr>
            <tr><td><strong>Chameleon</strong></td><td>Lizard-like, no ears or wings; if nothing is on the tree, you see the chameleon (camouflage!)</td></tr>
          </tbody>
        </table>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is 'Bengal Tiger' Called 'Noble'?</span>
          <p><strong>Answer:</strong> It is humorous irony: the tiger looks regal and majestic ("noble") even while pouncing to eat its victim.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Explain 'If There Is Nothing on the Tree, 'Tis the Chameleon You See'</span>
          <p><strong>Answer:</strong> A chameleon blends into the colour of the tree bark so seamlessly that it appears invisible.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Rhyme Scheme &amp; Alliteration</span>
          <p><strong>Answer:</strong> Each 6-line stanza follows <span class="note-formula">ABABCC</span>, with alliteration like <em>"roaming round"</em> and <em>"lep and lep"</em>.</p>
        </div>
      `,
      questions: [
        {
          text: "According to Carolyn Wells, how can you distinguish a crocodile from a hyena?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hyenas fly and crocodiles crawl" },
            { id: "b", text: "Hyenas come with merry smiles while crocodiles weep" },
            { id: "c", text: "Crocodiles have black stripes" },
            { id: "d", text: "Hyenas hug very hard" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Hyenas are known for laughing/merry smiles, while crocodiles shed deceptive tears.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the poet spell 'leapt' as 'lept' in the leopard stanza?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Printing error" },
            { id: "b", text: "Poetic licence to maintain rhythm and rhyme with 'lep'" },
            { id: "c", text: "Old British spelling" },
            { id: "d", text: "To sound like a bear" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Poets use poetic licence (creative liberty with spelling) to enhance humour and rhythm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A true chameleon has two large ears and bright wings.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem explicitly states a true chameleon 'hasn't any ears at all, and not a single wing'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Ball Poem",
      description: "Poem 5 by John Berryman — Learning the 'epistemology of loss' and responsibility when a boy loses his cherished ball.",
      htmlContent: `
        <h2>1. Poet &amp; Central Philosophy</h2>
        <p><strong>John Berryman</strong> watches a young boy grieve deeply as his ball bounces merrily down the street and drops into the harbour water. The poet refuses to interrupt or offer a dime for a new ball because the boy is learning a vital life lesson: the <strong>"epistemology of loss"</strong> (understanding the nature of loss and how to stand up again).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Symbolism &amp; Poetic Devices</span>
          <ul>
            <li><strong>The Ball:</strong> Symbolises childhood innocence, cherished memories ("all his young days"), and material/emotional possessions.</li>
            <li><strong>"Money is external":</strong> Money can buy a replacement ball, not the lost childhood attachment.</li>
            <li><strong>Free Verse:</strong> Unrhymed, mirroring natural spoken thought.</li>
            <li><strong>Anaphora:</strong> <em>"What, what is he to do... / What, what is he to do?"</em>; <strong>Alliteration:</strong> <em>"buys a ball back"</em>.</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Does the Poet Say 'I Would Not Intrude on Him'?</span>
          <p><strong>Answer:</strong> Offering another ball or cheap consolation would rob the boy of his first real lesson in growing up, responsibility, and coping with inevitable loss.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Meaning of 'Epistemology of Loss'</span>
          <p><strong>Answer:</strong> From Greek <em>episteme</em> (knowledge), it means knowing what it truly feels like to lose something precious and learning to endure and move forward.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Is the Boy 'Shaking Grief'?</span>
          <p><strong>Answer:</strong> In this "world of possessions", people eventually lose toys, wealth, and loved ones; the sudden disappearance into water forces him into adult awareness.</p>
        </div>
      `,
      questions: [
        {
          text: "What does the poet mean by 'Money is external' in 'The Ball Poem'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Money only exists in banks" },
            { id: "b", text: "Money can replace physical objects, not the emotional memories attached to them" },
            { id: "c", text: "The boy dropped his coins into the harbour" },
            { id: "d", text: "The poet had no dime left" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Money is superficial/external—it cannot restore emotional attachment or teach resilience against loss.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Where did the boy's ball finally end up?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inside a drain" },
            { id: "b", text: "In the harbour water" },
            { id: "c", text: "Under a parked bus" },
            { id: "d", text: "In a neighbour's garden" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The ball bounced down the street and fell into the dark water of the harbour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: John Berryman's 'The Ball Poem' is written in free verse without a fixed rhyme scheme.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem uses unrhymed free verse to capture raw, contemplative emotion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "From the Diary of Anne Frank",
      description: "Prose Ch. 4 — Anne's loneliness despite a loving family, naming her diary 'Kitty', and outwitting strict maths teacher Mr. Keesing.",
      htmlContent: `
        <h2>1. Context, 'Kitty' &amp; Mr. Keesing Episode</h2>
        <p>Thirteen-year-old Jewish girl <strong>Anne Frank</strong> received a diary on her 13th birthday (12 June 1942) shortly before going into hiding from the Nazis in Amsterdam. Feeling she had no true confidant despite having loving parents, sister Margot, and ~30 acquaintances, she named her diary <strong>"Kitty"</strong> because <em>"Paper has more patience than people."</em></p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Mr. Keesing's Three Essay Punishments</span>
          <ol>
            <li><strong>"A Chatterbox":</strong> Anne argued talking is a student's trait inherited from her talkative mother!</li>
            <li><strong>"An Incorrigible Chatterbox":</strong> Passed smoothly—then she talked again.</li>
            <li><strong>"Quack, Quack, Quack, Said Mistress Chatterbox":</strong> With her friend Sanne's help, Anne wrote a witty verse about three baby ducklings bitten to death by their father duck for quacking too much. Mr. Keesing took the joke positively, stopped punishing her, and let her talk!</li>
          </ol>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did Anne Say 'Paper Has More Patience Than People'?</span>
          <p><strong>Answer:</strong> Unlike people who grow bored, interrupt, or judge, paper listens silently without impatience whenever Anne needed to get heavy thoughts off her chest.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Was the Whole Class Quaking in Its Boots?</span>
          <p><strong>Answer:</strong> The annual teachers' meeting was deciding who would move up to the next form and who would be kept back; Anne worried mostly about Mathematics.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Anne's Relationship with Mrs. Kuperus &amp; Her Grandmother</span>
          <p><strong>Answer:</strong> She deeply loved her grandmother (lighting an extra candle on her birthday after her death in Jan 1942) and wept fondly when parting from headmistress Mrs. Kuperus at Montessori school.</p>
        </div>
      `,
      questions: [
        {
          text: "What name did Anne Frank give to her diary, treating it as her best friend?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Margot" },
            { id: "b", text: "Kitty" },
            { id: "c", text: "Sanne" },
            { id: "d", text: "Anne Jr." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Anne named her diary 'Kitty' so it felt like a real friend she could confide in.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Anne persuade Mr. Keesing to stop punishing her for talking in class?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By complaining to the principal" },
            { id: "b", text: "By writing a humorous poem about a father swan/duck biting his ducklings for quacking" },
            { id: "c", text: "By scoring 100% in algebra" },
            { id: "d", text: "By sitting quietly for a month" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Assisted by Sanne, Anne turned the punishment 'Quack, Quack, Quack, Said Mistress Chatterbox' into a clever poem that made Mr. Keesing laugh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Anne Frank's diary was originally written in Dutch.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Anne wrote her diary in Dutch while living and hiding in Amsterdam.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Amanda!",
      description: "Poem 6 by Robin Klein — Nagging parental control versus a child's yearning for freedom and quiet imagination.",
      htmlContent: `
        <h2>1. Poet &amp; Structure</h2>
        <p><strong>Robin Klein</strong> alternates between sharp nagging instructions from an adult (stanzas 1, 3, 5, 7) and <strong>Amanda's silent daydreams in parentheses</strong> (stanzas 2, 4, 6), showing how constant fault-finding drives children into escapism.</p>
        <table>
          <thead><tr><th>Adult's Nagging</th><th>Amanda's Escapist Fantasy (Parentheses)</th></tr></thead>
          <tbody>
            <tr><td>Don't bite nails, don't hunch shoulders, sit straight!</td><td>Drifting peacefully as a <strong>mermaid</strong> in a calm emerald sea</td></tr>
            <tr><td>Did you finish homework, tidy room, clean shoes?</td><td>Wandering freely as an <strong>orphan</strong> making patterns in soft dust (<em>"Silence is golden, freedom is sweet"</em>)</td></tr>
            <tr><td>Don't eat chocolate (remember acne!), look at me!</td><td>Living peacefully in a tower like <strong>Rapunzel</strong>—yet promising NEVER to let down her bright hair!</td></tr>
          </tbody>
        </table>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Would Amanda Never Let Down Her Hair as Rapunzel?</span>
          <p><strong>Answer:</strong> Unlike the fairy-tale Rapunzel who welcomed a prince, Amanda treasures peaceful solitude and wants no one—especially nagging adults—to climb up and disturb her.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does Amanda Wish to Be an Orphan?</span>
          <p><strong>Answer:</strong> Not out of hatred for her parents, but because she equates being an orphan with freedom from relentless micromanagement and scolding.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Parent's Final Irony ('Stop That Sulking')</span>
          <p><strong>Answer:</strong> The speaker accuses Amanda of being "moody" so others won't think the parent is nagging—ironically proving how self-conscious and nagging the speaker really is!</p>
        </div>
      `,
      questions: [
        {
          text: "Why are stanzas 2, 4, and 6 of 'Amanda!' placed inside parentheses (brackets)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They are spoken aloud by Amanda's teacher" },
            { id: "b", text: "They represent Amanda's silent inner daydreams contrasting with her mother's spoken commands" },
            { id: "c", text: "They are optional verses" },
            { id: "d", text: "They are footnotes by the editor" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Parentheses visually separate Amanda's private world of quiet imagination from the adult's nagging voice.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which imaginary figures does Amanda picture herself as in the poem?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A mermaid in an emerald sea" },
            { id: "b", text: "An orphan roaming barefoot in the street" },
            { id: "c", text: "Rapunzel in a tranquil tower" },
            { id: "d", text: "Cinderella at a royal ball" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Amanda imagines being a mermaid, an orphan, and Rapunzel.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Amanda promises that as Rapunzel she would certainly let down her bright hair to invite visitors.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "She insists: 'I'll never let down my bright hair!' because she wants uninterrupted peace.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Glimpses of India",
      description: "Prose Ch. 5 — Three cultural portraits: A Baker from Goa (Lucio Rodrigues), Coorg (Lokesh Abrol), and Tea from Assam (Arup Kumar Datta).",
      htmlContent: `
        <h2>1. Three Parts of 'Glimpses of India'</h2>
        <table>
          <thead><tr><th>Part</th><th>Region &amp; Author</th><th>Cultural Highlights</th></tr></thead>
          <tbody>
            <tr><td><strong>I. A Baker from Goa</strong></td><td>Goa (Lucio Rodrigues)</td><td>Portuguese heritage; village baker (<em>Pader</em>) with bamboo staff ("jhang, jhang"); <em>bol</em> cakes, <em>bolinhas</em>, <em>kabai</em> frock; plump "jackfruit-like" physique signified prosperity</td></tr>
            <tr><td><strong>II. Coorg (Kodagu)</strong></td><td>Karnataka (Lokesh Abrol)</td><td>Coffee &amp; spices land; brave Kodavus (Greek/Arab descent—wear <em>kuppia</em> like Arab <em>kuffia</em>; allowed firearms without licence); River Kaveri &amp; mahaseer fish; Bylakuppe Tibetan settlement</td></tr>
            <tr><td><strong>III. Tea from Assam</strong></td><td>Assam (Arup Kumar Datta)</td><td>Rajvir &amp; Pranjol visit Dhekiabari Tea Estate; Legends: Chinese Emperor's boiling water &amp; Buddhist monk Bodhidharma's eyelids; "second-flush" sprouting period (May–July) yields best tea</td></tr>
          </tbody>
        </table>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Was the Baker Essential in Every Goan Village?</span>
          <p><strong>Answer:</strong> No marriage gift was meaningful without sweet bread <em>bol</em>, sandwiches were mandatory for a daughter's engagement, and cakes/bolinhas were a must for Christmas and festivals.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Evidence of Arab/Greek Origin of Coorgis</span>
          <p><strong>Answer:</strong> Martial traditions, marriage/religious rites distinct from Hindu mainstream, and the traditional long black coat with embroidered waist-belt (<em>kuppia</em>) closely resembling the Arab/Kurd <em>kuffia</em> (or Alexander's army descendants who settled south).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Best Tea Sprouting Season in Assam</span>
          <p><strong>Answer:</strong> The <strong>second-flush</strong> period from <strong>May to July</strong> yields the finest tea leaves, as Rajvir impressively informed Pranjol's father Mr. Barua.</p>
        </div>
      `,
      questions: [
        {
          text: "What was the traditional single-piece long frock worn by Goan bakers called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kuppia" },
            { id: "b", text: "Kabai" },
            { id: "c", text: "Bol" },
            { id: "d", text: "Pader" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Goan bakers originally wore the 'kabai' (single-piece frock down to the knees); later they wore a shirt and three-quarter trousers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Indian regiment's first Chief, General Cariappa, hailed from Coorg?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Indian Navy" },
            { id: "b", text: "Indian Army" },
            { id: "c", text: "Indian Air Force" },
            { id: "d", text: "Coast Guard" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "General K.M. Cariappa, the first Chief of the Indian Army, was a proud Coorgi (Kodava).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Kodavus (people of Coorg) are the only people in India permitted to carry firearms without a licence.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "As noted in 'Coorg', Kodavus retain this historic privilege.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Trees",
      description: "Poem 7 by Adrienne Rich — Symbolic liberation of trees breaking out of glass interiors into the empty forest, paralleling women's emancipation.",
      htmlContent: `
        <h2>1. Poet &amp; Extended Metaphor</h2>
        <p><strong>Adrienne Rich</strong> portrays indoor ornamental trees struggling all night to pull their roots from veranda cracks, break the glass ceiling, and march back to the empty forest—an extended metaphor for <strong>women breaking out of domestic confinement</strong> into equal public life, as well as nature reclaiming freedom.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Imagery &amp; Poetic Devices</span>
          <ul>
            <li><strong>Personification:</strong> Trees, roots, twigs, and boughs behave like <em>"newly discharged patients half-dazed"</em> rushing to clinic doors.</li>
            <li><strong>Simile:</strong> Moon broken like a mirror into pieces flashing in the crown of the tallest oak!</li>
            <li><strong>Imagery:</strong> Smell of leaves and lichen reaching the silent poet writing long letters inside.</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is the Forest Described as 'Empty' at the Start?</span>
          <p><strong>Answer:</strong> Humans trapped trees indoors for decoration, leaving the natural forest treeless—so no bird could sit, no insect could hide, and no sun could bury its feet in shadow.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does the Poet Barely Mention the Departure in Her Letters?</span>
          <p><strong>Answer:</strong> Society often ignores or silently resists women's/nature's quiet revolution until it bursts open dramatically.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Meaning of 'The Moon Is Broken Like a Mirror'</span>
          <p><strong>Answer:</strong> Once the tall oaks stride outdoors under the night sky, their dense leafy crowns break the view of the full moon into glittering fragments.</p>
        </div>
      `,
      questions: [
        {
          text: "To what does Adrienne Rich compare the boughs of the trees shuffling under the roof in 'The Trees'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Marching soldiers" },
            { id: "b", text: "Newly discharged patients moving toward clinic doors" },
            { id: "c", text: "Dancers on a stage" },
            { id: "d", text: "Flocks of migrating birds" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "She compares cramped boughs to 'newly discharged patients / half-dazed, moving / to the clinic doors'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Symbolically, what do the indoor trees breaking out into the forest represent in feminist readings?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Deforestation" },
            { id: "b", text: "Emancipation of women breaking free from domestic confinement" },
            { id: "c", text: "Urban gardening" },
            { id: "d", text: "Seasonal autumn" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Adrienne Rich uses the trapped indoor trees to symbolise women reclaiming autonomy and space in the wider world.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: At the end of 'The Trees', the glass breaks and the trees stumble forward into the night.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'The glass is breaking. The trees are stumbling forward into the night.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Mijbil the Otter",
      description: "Prose Ch. 6 by Gavin Maxwell — Raising a playful Iraqi marsh otter, flying to London, and Londoners' hilarious guesses.",
      htmlContent: `
        <h2>1. Story Summary &amp; Scientific Discovery</h2>
        <p>After his dog Jonnie died, Scottish writer <strong>Gavin Maxwell</strong> decided to keep an otter at Camusfearna. In 1956 in Basra (Iraq), two Arabs delivered a sack containing a tiny mud-coated otter named <strong>Mijbil</strong>—a race previously unknown to science, later named <strong><em>Lutrogale perspicillata maxwelli</em></strong> (Maxwell's otter)!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Mijbil's Playful Quirks</span>
          <ul>
            <li><strong>Love for Water:</strong> Turned on the bathroom tap himself and plunged ecstatically into the bathtub; water must always be kept moving!</li>
            <li><strong>Games Invented:</strong> Dribbling a ping-pong ball on a tilted suitcase lid; rolling marbles on his flat belly without dropping them.</li>
            <li><strong>Flight Chaos:</strong> Put into an 18-inch box, tore the lining, escaped down the aircraft aisle causing panic until an understanding air hostess helped return him to Maxwell's knee.</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Was the Air Hostess Called 'The Very Queen of Her Kind'?</span>
          <p><strong>Answer:</strong> Instead of scolding Maxwell when Mijbil escaped into the plane cabin, she calmly suggested keeping Mijbil on Maxwell's knee for the rest of the flight.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Funny Guesses by Londoners</span>
          <p><strong>Answer:</strong> Londoners had never seen an otter and guessed Mijbil was a baby seal, squirrel, walrus, hippo, beaver, bear cub, leopard—and a labourer even shouted, <em>"Here, Mister — what is that supposed to be?"</em></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Compulsive Habits on London Walks</span>
          <p><strong>Answer:</strong> Like schoolchildren touching every seventh iron railing, Mijbil insisted on galloping the full 30-yard length of a two-foot-high wall outside a primary school, distracting pupils and staff.</p>
        </div>
      `,
      questions: [
        {
          text: "Where did Gavin Maxwell receive Mijbil the otter?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "London" },
            { id: "b", text: "Basra (Southern Iraq)" },
            { id: "c", text: "Camusfearna" },
            { id: "d", text: "Cairo" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Maxwell received Mijbil from two Arabs at the Consulate-General in Basra.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was Mijbil's favourite toy invented during his stay in London?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A rubber bone" },
            { id: "b", text: "A ping-pong ball rolled down a slanted damaged suitcase" },
            { id: "c", text: "A wooden whistle" },
            { id: "d", text: "A tin drum" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Mijbil invented a game of placing a ping-pong ball on the high end of a sloping suitcase and dashing to catch it at the lower end.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Zoologists named Mijbil's newly discovered race 'Lutrogale perspicillata maxwelli' after Gavin Maxwell.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Because this race of smooth-coated otter was previously unknown to science, it was christened Maxwell's otter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Fog",
      description: "Poem 8 by Carl Sandburg — Six-line haiku-like imagist poem comparing fog to a silent cat.",
      htmlContent: `
        <h2>1. Poet &amp; Extended Metaphor</h2>
        <p><strong>Carl Sandburg</strong> compresses an entire atmospheric mood into 6 short lines of free verse: <em>"The fog comes / on little cat feet. / It sits looking / over harbour and city / on silent haunches / and then moves on."</em></p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices</span>
          <ul>
            <li><strong>Extended Metaphor &amp; Personification:</strong> Fog arrives silently, squats patiently watching the city like a mysterious cat on its haunches, and departs without warning.</li>
            <li><strong>Enjambment &amp; Free Verse:</strong> No rhyme scheme; minimal punctuation mimics quiet drifting motion.</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Three Parallels Between Fog and a Cat</span>
          <p><strong>Answer:</strong> (1) Both arrive silently and unexpectedly ("little cat feet"); (2) Both sit still observing surroundings quietly ("on silent haunches"); (3) Both leave suddenly and unpredictably.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does Sandburg Compare Fog to a Cat Instead of a Storm?</span>
          <p><strong>Answer:</strong> A storm is loud and violent, whereas fog creeps in noiselessly, wraps a harbour smoothly, and vanishes peacefully—just like a cat.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Visual Imagery</span>
          <p><strong>Answer:</strong> "Looking over harbour and city on silent haunches" paints a vivid cinema-like silhouette of mist blanketing docks and rooftops.</p>
        </div>
      `,
      questions: [
        {
          text: "To which animal does Carl Sandburg compare the fog?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A fox" },
            { id: "b", text: "A cat" },
            { id: "c", text: "A wolf" },
            { id: "d", text: "An owl" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The fog comes 'on little cat feet' and sits 'on silent haunches'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the word 'haunches' mean in the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sitting with knees bent / hindquarters" },
            { id: "b", text: "Sharp claws" },
            { id: "c", text: "Roaring loudly" },
            { id: "d", text: "Running fast" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sitting on haunches means crouching quietly on the back legs/hips like a watchful cat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Carl Sandburg's 'Fog' uses a strict ABAB rhyme scheme.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Fog' is written in unrhymed free verse.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Madam Rides the Bus",
      description: "Prose Ch. 7 by Vallikkannan — Eight-year-old Valli's meticulous planning, pride, wonder, and sobering encounter with death.",
      htmlContent: `
        <h2>1. Character &amp; Plot Summary</h2>
        <p><strong>Valliammai (Valli)</strong>, an eight-year-old Tamil village girl, watches the hourly bus passing her street and develops an overwhelming desire to ride it to town and back. She calculates the distance (6 miles), duration (45 minutes each way), and fare (<strong>30 paise each way = 60 paise total</strong>), saving every stray coin by resisting peppermints, toys, and the merry-go-round!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Valli's Growth Through the Journey</span>
          <ul>
            <li><strong>Self-Respect:</strong> Refuses to be called a "child" by the jolly conductor ("Madam") or treated to a free cold drink by him.</li>
            <li><strong>Joy &amp; Reality Check:</strong> On the onward trip she laughs uncontrollably at a young cow galloping in front of the bus. On the return trip she sees the <strong>same cow lying dead</strong> by the roadside—suddenly confronting the fragility of life and staying glued silently to her seat!</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did Valli Plan Her Secret Bus Ride?</span>
          <p><strong>Answer:</strong> She listened discreetly to regular travellers, asked careful questions to learn the 30-paise fare and 45-minute timing, saved 60 paise over months, and slipped out during her mother's afternoon nap (1 to 4 PM).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Valli Refuse the Conductor's Offer of a Cold Drink?</span>
          <p><strong>Answer:</strong> She had budgeted strictly for the return ticket (30 paise) and was too proud and cautious to accept treats from a stranger.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Did She Dislike the Elderly Woman Next to Her?</span>
          <p><strong>Answer:</strong> The woman had huge ear holes, ugly earrings, and chewed betel nut dangerously close to spilling—Valli felt annoyed at being lectured by her as a "child".</p>
        </div>
      `,
      questions: [
        {
          text: "How much money did Valli save for her round-trip bus journey to town and back?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30 paise" },
            { id: "b", text: "60 paise" },
            { id: "c", text: "1 rupee" },
            { id: "d", text: "75 paise" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "One-way fare was 30 paise, so a round trip cost 60 paise.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What dampened Valli's excitement completely during the return journey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Heavy rain forced the bus to stop" },
            { id: "b", text: "She lost her ticket" },
            { id: "c", text: "She saw the same playful young cow lying dead on the roadside" },
            { id: "d", text: "Her mother caught her at the town bus stop" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Seeing the lively cow killed by a speeding vehicle confronted Valli with the sobering reality of death.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Valli happily accepted a free cold drink bought for her by the bus conductor.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Valli firmly declined, saying she didn't have enough money and only wanted her ticket.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Tale of Custard the Dragon",
      description: "Poem 9 by Ogden Nash — Humorous ballad proving real courage shows in crisis, not empty boasting.",
      htmlContent: `
        <h2>1. Poet &amp; Ballad Characters</h2>
        <p><strong>Ogden Nash</strong> writes a rollicking <strong>ballad</strong> about <strong>Belinda</strong> and her pets in a little white house: <strong>Ink</strong> (black kitten), <strong>Blink</strong> (grey mouse), <strong>Mustard</strong> (yellow dog), and <strong>Custard</strong> (cowardly dragon who keeps crying for a "nice safe cage").</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Turning Point &amp; Irony</span>
          <ul>
            <li>Everyone boasts of being brave—until a real <strong>pirate</strong> climbs through the window with pistols and a cutlass!</li>
            <li>Belinda pales, Mustard flees yelping, Ink hides at the bottom of the house, and Blink vanishes into a mousehole.</li>
            <li><strong>Custard</strong> charges like an engine, clashes his iron tail, snorts fire, and <strong>gobbles the pirate whole</strong>—yet humbly agrees afterwards that everyone else would have been braver!</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Poetic Devices &amp; Humour</span>
          <p><strong>Answer:</strong> Rhyme scheme <span class="note-formula">AABB</span>; deliberate poetic licence (<em>"realio, trulio"</em>); similes (<em>"mouth like a fireplace"</em>, <em>"snorting like an engine"</em>, <em>"like a robin at a worm"</em>).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did the Pets Still Boast After the Rescue?</span>
          <p><strong>Answer:</strong> To save face! Mustard claimed he'd have been twice as brave if not flustered, while Ink and Blink claimed they'd have been three times as brave—satirising empty braggarts.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Moral of the Ballad</span>
          <p><strong>Answer:</strong> Never judge someone by quiet, cautious manners; true heroism is proven by action during danger, not loud boasting.</p>
        </div>
      `,
      questions: [
        {
          text: "What did Custard the dragon continually ask for before the pirate arrived?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A bowl of milk" },
            { id: "b", text: "A nice safe cage" },
            { id: "c", text: "A shiny sword" },
            { id: "d", text: "A bigger house" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Belinda and her pets teased Custard because he always 'cried for a nice safe cage'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which literary form best describes 'The Tale of Custard the Dragon'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sonnet" },
            { id: "b", text: "Humorous Ballad (story told in verse)" },
            { id: "c", text: "Elegy" },
            { id: "d", text: "Haiku" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "It is a narrative ballad telling a heroic-comic story in rhythmic quatrains.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Ink, Blink, and Mustard stayed bravely beside Belinda to fight the pirate.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "All three boasted endlessly beforehand but fled and hid the moment the pirate appeared; only Custard fought and ate the pirate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Sermon at Benares",
      description: "Prose Ch. 8 by Betty Renshaw — Gautama Buddha's enlightenment, Kisa Gotami's grief, and the parable of mustard seeds.",
      htmlContent: `
        <h2>1. Siddhartha Gautama &amp; Kisa Gotami's Parable</h2>
        <p>Born Prince <strong>Siddhartha Gautama</strong> (563–483 BCE), he left royal luxury at age 25 after witnessing four sights (a sick man, an aged man, a funeral procession, and a begging monk). After seven years of wandering, he attained enlightenment under the <strong>Bodhi Tree</strong> at Bodh Gaya and delivered his first sermon at <strong>Benares (Varanasi)</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Mustard Seed Lesson</span>
          <p>Grief-stricken when her only son died, <strong>Kisa Gotami</strong> begged Buddha for medicine. Buddha asked for a <strong>handful of mustard seeds from a house where no loved one had ever died</strong>. Going door to door, Kisa Gotami found plenty of mustard seeds, yet every home had lost someone—teaching her that <strong>death is common to all</strong> and selfish grief only deepens suffering.</p>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Metaphors Buddha Used for Human Mortality</span>
          <p><strong>Answer:</strong> Buddha compared mortals to <strong>ripe fruits</strong> always in danger of falling, <strong>earthen vessels</strong> made by a potter that must eventually break, and flickering city lights that blaze briefly before going out.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — How Can One Attain Peace of Mind According to Buddha?</span>
          <p><strong>Answer:</strong> By drawing out the "arrow of lamentation, complaint, and grief"—neither weeping nor mourning can bring back the dead; only overcoming sorrow brings peace and blessing.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Did Buddha Ask Specifically for Mustard Seeds?</span>
          <p><strong>Answer:</strong> Mustard seeds were commonplace in every Indian kitchen—ensuring the failure wasn't scarcity of seeds, so Kisa Gotami would realise the scarcity of death-free homes on her own.</p>
        </div>
      `,
      questions: [
        {
          text: "What condition did Gautama Buddha attach to the handful of mustard seeds Kisa Gotami was asked to bring?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They must be grown in a royal garden" },
            { id: "b", text: "They must come from a house where no one had lost a child, husband, parent, or friend" },
            { id: "c", text: "They must be brought before sunrise" },
            { id: "d", text: "They must be mixed with Ganga water" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Buddha asked her to bring mustard seeds from a house untouched by death so she would discover death's universality herself.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under which tree did Siddhartha Gautama attain enlightenment?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Banyan tree" },
            { id: "b", text: "Peepal tree (renamed the Bodhi Tree)" },
            { id: "c", text: "Neem tree" },
            { id: "d", text: "Sal tree" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "He meditated beneath a peepal tree for seven days until enlightenment and named it the Bodhi Tree (Tree of Wisdom).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Buddha taught that weeping and grieving deeply helps bring peace and comfort to the soul.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Buddha taught the opposite: weeping and grieving only make the body pale and sick while failing to save the dead.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "For Anne Gregory",
      description: "Poem 10 by W.B. Yeats — Outer physical beauty (" + "'yellow hair'" + ") versus loving someone unconditionally for their inner soul.",
      htmlContent: `
        <h2>1. Poet &amp; Dialogue Structure</h2>
        <p><strong>William Butler Yeats</strong> stages a gentle debate between a young man (speaker) and <strong>Anne Gregory</strong>. The speaker warns that young men fall into despair over her "honey-coloured ramparts" (golden hair) rather than loving her <em>for herself alone</em>. Anne replies she could dye her hair brown, black, or carrot so someone loves her for her inner worth—yet the speaker cites an old religious man's text: <strong>only God</strong> can love us unconditionally for who we truly are inside, not our outward appearance.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices</span>
          <ul>
            <li><strong>Metaphor:</strong> <em>"great honey-coloured / Ramparts at your ear"</em> (hair compared to fortress walls protecting/attracting).</li>
            <li><strong>Rhyme Scheme:</strong> <span class="note-formula">ABCBDB</span> in each 6-line stanza.</li>
            <li><strong>Alliteration:</strong> <em>"love you for yourself alone"</em>, <em>"yellow hair"</em>.</li>
          </ul>
        </div>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Meaning of 'Honey-Coloured Ramparts'</span>
          <p><strong>Answer:</strong> Locks of golden-yellow hair falling around Anne's ears like protective fort walls that distract admirers from seeing her true soul.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does Anne Offer to Dye Her Hair?</span>
          <p><strong>Answer:</strong> To prove she wants genuine love based on character and personality, not superficial physical charm.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — The Old Religious Man's Conclusion</span>
          <p><strong>Answer:</strong> Human beings are naturally swayed by physical appearances; only God possesses pure, selfless vision to love a soul unconditionally.</p>
        </div>
      `,
      questions: [
        {
          text: "What do the 'great honey-coloured ramparts at your ear' refer to in W.B. Yeats's poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gold earrings" },
            { id: "b", text: "Anne Gregory's golden-yellow hair" },
            { id: "c", text: "Castle walls behind her" },
            { id: "d", text: "A yellow scarf" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Her long yellow hair falling around her ears is metaphorically compared to protective castle ramparts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to the old religious man in the poem, who alone can love Anne Gregory 'for yourself alone and not your yellow hair'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A loyal friend" },
            { id: "b", text: "Only God" },
            { id: "c", text: "A poet" },
            { id: "d", text: "Her parents" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The old religious man found a text proving 'that only God, my dear, / Could love you for yourself alone'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Anne Gregory refuses to change her hair colour because she wants men to admire her golden hair.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Anne actively offers to dye her hair brown, black, or carrot so admirers will love her for her inner self.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Proposal",
      description: "Prose/Play Ch. 9 by Anton Chekhov — One-act farce satirising quarrelsome Russian landowners over Oxen Meadows and hunting dogs.",
      htmlContent: `
        <h2>1. Playwright, Characters &amp; Farce Plot</h2>
        <p><strong>Anton Chekhov's</strong> one-act farce features three wealthy, short-tempered Russian neighbours: <strong>Stepan Stepanovitch Chubukov</strong> (landowner), his 25-year-old daughter <strong>Natalya Stepanovna</strong>, and 35-year-old hypochondriac neighbour <strong>Ivan Vassilevitch Lomov</strong>. Lomov arrives in formal evening dress to propose marriage—not out of romance, but because he needs a tidy, practical housekeeper and quiet life! Yet before proposing, the couple erupts into two absurd quarrels:</p>
        <ol>
          <li><strong>Quarrel 1 — Oxen Meadows:</strong> Five desyatins of marshy land worth ~300 roubles. Lomov calls it his aunt's grandmother's gift to Chubukov's peasants; Natalya insists it has belonged to them for 300 years.</li>
          <li><strong>Quarrel 2 — Guess vs. Squeezer:</strong> After Natalya begs her father to recall Lomov upon learning he came to propose, they immediately clash over whose hunting dog is superior—Lomov's <strong>Guess</strong> (bought for 125 roubles) or Natalya's <strong>Squeezer</strong> (85 roubles, overshot jaw)!</li>
        </ol>
        <p>Lomov faints from palpitations; Chubukov shoves their hands together ("She's willing!"), and the newly betrothed pair keep shouting "Guess is better!" / "Squeezer is better!" while Chubukov yells for champagne!</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Does Lomov Wish to Marry Natalya?</span>
          <p><strong>Answer:</strong> At 35 ("a critical age"), suffering from palpitations and sleeplessness, he wants a regular, quiet life—and Natalya is an educated, decent-looking, excellent housekeeper.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Hypocrisy of Chubukov</span>
          <p><strong>Answer:</strong> Chubukov calls Lomov "my angel" and "precious" when hoping for a loan/proposal, turns viciously abusive during arguments, and shamelessly forces the engagement the instant Lomov wakes from fainting.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Satire of the Play</span>
          <p><strong>Answer:</strong> Chekhov satirises 19th-century landed aristocracy who treat marriage as a petty business merger of estates while fighting endlessly over trivial property and pride.</p>
        </div>
      `,
      questions: [
        {
          text: "What were the two subjects over which Lomov and Natalya fought furiously in 'The Proposal'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wedding dress and dowry gold" },
            { id: "b", text: "Ownership of Oxen Meadows and superiority of their dogs (Guess vs. Squeezer)" },
            { id: "c", text: "Guest list and church venue" },
            { id: "d", text: "Wheat prices and horses" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "They argued bitterly first over Oxen Meadows and then over whose dog (Guess or Squeezer) was superior.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How old was Lomov when he came to propose to Natalya?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25" },
            { id: "b", text: "35" },
            { id: "c", text: "45" },
            { id: "d", text: "21" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Lomov calls 35 'a critical age' for getting married.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Even immediately after getting engaged at the end of the play, Lomov and Natalya continue arguing about their dogs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The play ends hilariously with Natalya shouting 'Worse! Squeezer is better!' and Lomov insisting 'Better!' while Chubukov calls for champagne.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS10_FOOTPRINTS: SeedSubjectSpec = {
  name: "English — Footprints Without Feet",
  description:
    "NCERT Class 10 Supplementary Reader (2026–27) — All 9 chapters with character analyses, central themes, twists, and solved board questions.",
  books: [
    {
      title: "Class 10 Footprints Without Feet — Complete Character & Plot Guide",
      author: "EduPulse English Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "All 9 supplementary chapters summarised with character sketches (Tricki, Hari Singh, Ausable, Horace Danby, Griffin, Richard Ebright, Matilda Loisel, Bholi, Think-Tank) and board Q&A.",
      fileName: "class10-footprints-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Chapters 1 - 9: Characters & Key Messages",
          lines: [
            "1. A Triumph of Surgery: Dr. Herriot cures overfed Tricki without medicine—just exercise & plain diet.",
            "2. The Thief's Story: Anil's silent trust transforms 15-year-old thief Hari Singh.",
            "3. The Midnight Visitor: Secret agent Ausable outwits armed Max using calm wit (imaginary balcony).",
            "4. A Question of Trust: Gentleman burglar Horace Danby fooled by a cleverer lady thief ('honour among thieves' broken).",
            "5. Footprints Without Feet: Brilliant scientist Griffin misuses invisibility into lawlessness.",
            "6. The Making of a Scientist: Richard Ebright's curiosity, butterflies, mother's encouragement, and DNA cell discovery.",
            "7. The Necklace: Matilda Loisel's vanity wastes 10 years paying for a false paste diamond necklace.",
            "8. Bholi: Teacher's affection empowers Sulekha to reject greedy Bishamber.",
            "9. The Book That Saved the Earth: Nursery rhyme 'Mother Goose' scares Martian Think-Tank.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 Footprints Without Feet — Complete Supplementary Exam",
      description:
        "Board-style assessment across all 9 chapters of Footprints Without Feet.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
    },
  ],
  chapters: [
    {
      title: "A Triumph of Surgery",
      description: "Ch. 1 by James Herriot — Over-pampering vs. sensible veterinary care for Tricki.",
      htmlContent: `
        <h2>1. Story &amp; Theme</h2>
        <p>Rich, over-indulgent <strong>Mrs. Pumphrey</strong> feeds her dog <strong>Tricki</strong> malt, cod-liver oil, cream cakes, and chocolates until he looks like a "bloated sausage" and falls ill. Veterinary surgeon <strong>Dr. James Herriot</strong> hospitalises Tricki for two weeks, giving him <strong>no food for two days—only plenty of water</strong>, followed by vigorous play with the pack of dogs. Tricki transforms into a lithe, hard-muscled dog—a "triumph of surgery" achieved with zero medicines!</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Was Dr. Herriot Tempted to Keep Tricki Permanently?</span>
          <p><strong>Answer:</strong> Mrs. Pumphrey sent fresh eggs, wine, and brandy to "build Tricki's strength", which Dr. Herriot and his partner happily consumed at breakfast and dinner!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Mrs. Pumphrey Call It 'A Triumph of Surgery'?</span>
          <p><strong>Answer:</strong> Unaware that Tricki needed only fasting and exercise, she assumed Dr. Herriot had performed miraculous medical surgery.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Moral Lesson for Parents</span>
          <p><strong>Answer:</strong> Blind pampering harms loved ones; genuine care requires discipline, balanced diet, and physical activity.</p>
        </div>
      `,
      questions: [
        {
          text: "What actual treatment did Dr. Herriot give Tricki during the first two days at the surgery?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Emergency operation and antibiotics" },
            { id: "b", text: "No food, only plenty of water" },
            { id: "c", text: "Eggs and brandy" },
            { id: "d", text: "Cream cakes and vitamins" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Herriot cut out food completely for two days, giving only water, before letting Tricki compete for food and exercise with other dogs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Tricki had to undergo a painful surgical operation to recover.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "No medicinal treatment or surgery was given; exercise and dietary control cured Tricki.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which items did Mrs. Pumphrey send to the clinic thinking Tricki needed them?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two dozen fresh eggs at a time" },
            { id: "b", text: "Bottles of wine" },
            { id: "c", text: "Brandy" },
            { id: "d", text: "Dog-training weights" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "She sent fresh eggs, wine, and brandy—all enjoyed by Herriot and his staff!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Thief's Story",
      description: "Ch. 2 by Ruskin Bond — How Anil's quiet trust and education reform young thief Hari Singh.",
      htmlContent: `
        <h2>1. Plot &amp; Psychological Transformation</h2>
        <p>15-year-old seasoned thief <strong>Hari Singh</strong> befriends easy-going struggling writer <strong>Anil</strong> (25). Anil feeds him, teaches him to cook, write his name, and add numbers—and ignores the rupee Hari skims from daily shopping. One night Hari steals Anil's bundle of <strong>600 rupees</strong> (in fifties) and runs to catch the 10:30 Lucknow Express. Yet he hesitates on the platform, realising that stealing destroys the rare chance of becoming an educated, respected man. He slips the rain-damp notes back under Anil's mattress; next morning Anil gives him a damp 50-rupee note with a warm smile, silently forgiving him.</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Was It Difficult to Rob a Careless Man Like Anil?</span>
          <p><strong>Answer:</strong> Greedy men show fear and rich men show anger when robbed, whereas a trusting, careless man like Anil doesn't even notice—taking all the "pleasure" out of theft.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Hari Singh Return the 600 Rupees?</span>
          <p><strong>Answer:</strong> He valued Anil's trust and the gift of literacy ("whole sentences could one day bring more than a few hundred rupees") above temporary cash.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Do We Know Anil Discovered the Theft Yet Forgave Hari?</span>
          <p><strong>Answer:</strong> The 50-rupee note Anil handed Hari in the morning was still damp from the night's rain, yet Anil said nothing and promised to teach him full sentences.</p>
        </div>
      `,
      questions: [
        {
          text: "How much money did Hari Singh steal from under Anil's mattress?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "300 rupees" },
            { id: "b", text: "600 rupees in fifties" },
            { id: "c", text: "1000 rupees" },
            { id: "d", text: "250 rupees" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Anil had earned 600 rupees in fifty-rupee notes by selling a book to a publisher.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Hari Singh know the next morning that Anil had discovered his attempted theft?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Anil called the police" },
            { id: "b", text: "The fifty-rupee note Anil gave him was still wet from the night's rain" },
            { id: "c", text: "Anil locked the room" },
            { id: "d", text: "Anil threw him out" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Anil quietly handed him a damp 50-rupee note without scolding him, proving quiet forgiveness.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Hari Singh changed his name every month to stay ahead of the police and former employers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Hari Singh admits he took a new name every month; 'Hari Singh' was just his latest alias.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Midnight Visitor",
      description: "Ch. 3 by Robert Arthur — Presence of mind over brute force as secret agent Ausable outwits Max.",
      htmlContent: `
        <h2>1. Plot &amp; Clever Bluff</h2>
        <p>Young romantic writer <strong>Fowler</strong> expects <strong>Ausable</strong> to be a James Bond-like secret agent, and feels disappointed meeting a fat, sloppy man with an American accent in a gloomy sixth-floor French hotel room. Suddenly, rival spy <strong>Max</strong> stands inside holding an automatic pistol to seize a missile report! Calmly, Ausable invents a story about an annoying <strong>balcony</strong> extending from the next apartment—and when the waiter Henry knocks on the door, Ausable bluffs that it is the <strong>police</strong> coming to check on the vital paper. Panicked Max jumps out of the window onto the nonexistent balcony—and drops six floors!</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did Ausable Defeat Max Without a Weapon?</span>
          <p><strong>Answer:</strong> Using keen observation and presence of mind: he planted the believable lie of a recurring balcony intrusion and exploited Henry's scheduled room-service knock as a "police check".</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Was Fowler Thrilled at the End?</span>
          <p><strong>Answer:</strong> Having expected dull paperwork, Fowler experienced real-life espionage suspense—discovering wit is deadlier than bullets.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Who Knocked on the Door?</span>
          <p><strong>Answer:</strong> Henry the waiter bringing the drinks Ausable had ordered earlier.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did Max jump out of the sixth-floor window in 'The Midnight Visitor'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He saw a fire inside the room" },
            { id: "b", text: "He believed Ausable's fabricated story about a balcony outside and thought the police were at the door" },
            { id: "c", text: "Fowler pushed him out" },
            { id: "d", text: "He wanted to catch a parachute" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Max fell completely for Ausable's double bluff (the imaginary balcony + 'police' knock).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who was actually knocking at Ausable's hotel door?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The French police" },
            { id: "b", text: "Henry the waiter with drinks" },
            { id: "c", text: "The hotel manager" },
            { id: "d", text: "Another rival spy" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Waiter Henry brought the tray with a bottle and two glasses that Ausable had ordered.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Ausable looked muscular, agile, and exactly like the fictional spies Fowler imagined.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ausable was very fat, spoke French/German poorly with a New England accent, and initially disappointed Fowler.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "A Question of Trust",
      description: "Ch. 4 by Victor Canning — Gentleman thief Horace Danby gets outsmarted by an equally clever thief at Shotover Grange.",
      htmlContent: `
        <h2>1. Plot &amp; Irony</h2>
        <p><strong>Horace Danby</strong> (50, unmarried lock-maker) is respected as honest, yet steals once a year from rich safes to buy rare expensive books. Breaking into <strong>Shotover Grange</strong> (despite his hay fever from flowers!), he is caught by a poised young lady in red claiming to be the house owner's wife. Desperate to avoid prison, Horace removes his gloves, opens the safe for her—leaving his <strong>fingerprints everywhere</strong>—and gives her the £15,000 jewels. Two days later, police arrest him: the real owner's wife is sixty and grey-haired! Now assistant prison librarian, Horace gets furious whenever anyone mentions <em>"honour among thieves"</em>.</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did the Lady in Red Fool Horace Danby?</span>
          <p><strong>Answer:</strong> With calm authority, familiarity with the family dog Sherry, and theatrical poise, she posed as the mistress who had forgotten the safe number, tricking Horace into opening it bare-handed.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Horace Hate the Phrase 'Honour Among Thieves'?</span>
          <p><strong>Answer:</strong> Because a fellow thief deceived him cleanly, stole the loot, and left him to take the fall in jail!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Was Horace Danby Truly 'Good and Respectable'?</span>
          <p><strong>Answer:</strong> Not completely—stealing even for a cultured hobby like rare books remains a crime.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did Horace Danby rob a safe once every year?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To donate to orphanages" },
            { id: "b", text: "To buy rare and expensive books secretly" },
            { id: "c", text: "To pay off gambling debts" },
            { id: "d", text: "To buy luxury cars" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Horace loved rare, expensive books and robbed one safe a year through an agent to buy them.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What careless mistake trapped Horace Danby after the Shotover Grange burglary?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He dropped his lock-making business card" },
            { id: "b", text: "He took off his gloves to light the lady's cigarette and opened the safe leaving his fingerprints everywhere" },
            { id: "c", text: "He confessed to the servants" },
            { id: "d", text: "He was caught on CCTV" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Taking off his gloves left his fingerprints all over the room and safe, leading to his arrest two days later.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The young lady in red was actually the real owner's wife of Shotover Grange.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The real mistress was a sharp-tongued woman of sixty; the young lady in red was another clever jewel thief.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Footprints Without Feet",
      description: "Ch. 5 by H.G. Wells — How eccentric scientist Griffin misuses his discovery of invisibility.",
      htmlContent: `
        <h2>1. Plot &amp; Moral Warning</h2>
        <p>Brilliant scientist <strong>Griffin</strong> discovers rare drugs making the human body as transparent as a sheet of glass—yet remains solid! Instead of benefiting humanity, Griffin is a <strong>lawless person</strong>: he burns down his landlord's house for revenge, wanders naked in freezing London, raids a London store and theatrical shop for clothes/bandages/dark glasses, steals money in Iping village, assaults Constable Jaffers, and escapes by stripping off his clothes to turn invisible again.</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did Two London Boys Spot the Invisible Griffin?</span>
          <p><strong>Answer:</strong> Griffin stepped in mud and left fresh muddy footprints on the steps—appearing out of thin air before gradually fading as the mud dried.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Was Mrs. Hall Convinced Her Room Was Haunted?</span>
          <p><strong>Answer:</strong> Her hat leapt off the bedpost into her face, and the bedroom chair sprang alive and pushed both Mrs. Hall and her husband out of the room!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Science Without Ethics</span>
          <p><strong>Answer:</strong> H.G. Wells warns that scientific genius divorced from empathy and ethics leads to crime, chaos, and isolation.</p>
        </div>
      `,
      questions: [
        {
          text: "What was Griffin's greatest scientific achievement?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inventing a time machine" },
            { id: "b", text: "Discovering how to make the human body completely invisible" },
            { id: "c", text: "Curing tuberculosis" },
            { id: "d", text: "Building an aeroplane" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Griffin swallowed rare drugs that rendered his body transparent like glass.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Griffin manage to escape from Constable Jaffers at the Coach and Horses inn in Iping?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He bribed the constable" },
            { id: "b", text: "He threw off his bandages, spectacles, false nose, and clothes to become invisible" },
            { id: "c", text: "He locked Jaffers in a cellar" },
            { id: "d", text: "He rode away on a horse" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Peeling off every garment made Griffin invisible so he knocked Jaffers unconscious and slipped free.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Griffin used his invisibility nobly to help poor villagers in Iping.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Griffin was lawless: he burgled the clergyman's house, attacked shopkeepers, and assaulted a policeman.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Making of a Scientist",
      description: "Ch. 6 by Robert W. Peterson — Richard Ebright's journey from collecting monarch butterflies to a breakthrough theory on cell DNA.",
      htmlContent: `
        <h2>1. Biography &amp; Scientific Milestones</h2>
        <p><strong>Richard H. Ebright</strong> grew up curious in Reading, Pennsylvania. Encouraged deeply by his <strong>mother</strong>—who bought telescopes, microscopes, cameras, and gave him the book <strong><em>The Travels of Monarch X</em></strong>—Ebright tagged butterflies for Dr. Frederick A. Urquhart. Losing at his first county science fair (7th grade, showing frog tissue slides) taught him that real science requires <strong>experiments, not mere neat displays</strong>! He later proved tiny gold spots on monarch pupae produce a vital growth hormone, leading to his breakthrough theory on <strong>how cells read the blueprint of DNA</strong> (published in <em>PNAS</em> while still in college at Harvard).</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Role of Ebright's Mother</span>
          <p><strong>Answer:</strong> His only companion after his father's early death, she fuelled his curiosity with trips, scientific equipment, learning tasks every evening, and the pivotal monarch migration book.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Lesson from Losing His First Science Fair</span>
          <p><strong>Answer:</strong> Winners conducted genuine experiments rather than presenting pretty slides—sparking his competitive drive to test real hypotheses (like viral disease in monarchs and Viceroy butterfly mimicry).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Qualities of a First-Rate Scientist</span>
          <p><strong>Answer:</strong> A first-rate mind + curiosity + the will to win for the right reasons (plus balanced interests like debating, canoeing, and photography, guided by his social studies teacher Richard A. Weiherer).</p>
        </div>
      `,
      questions: [
        {
          text: "Which book gifted by Richard Ebright's mother opened the world of science to him?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Origin of Species" },
            { id: "b", text: "The Travels of Monarch X" },
            { id: "c", text: "A Brief History of Time" },
            { id: "d", text: "Microbe Hunters" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'The Travels of Monarch X' invited readers to tag butterflies for Dr. Urquhart's migration research.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What did Richard Ebright discover about the twelve tiny gold spots on a monarch pupa?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They were purely ornamental" },
            { id: "b", text: "They produced a hormone necessary for the butterfly's full development" },
            { id: "c", text: "They were caused by a viral disease" },
            { id: "d", text: "They helped the pupa glow at night" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Ebright and a friend built a device proving the gold spots secreted an essential developmental hormone.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Winning a prize in his seventh-grade county science fair convinced Ebright that neat displays are enough for science.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "He LOST in seventh grade, which taught him real science requires conducting actual experiments rather than making neat displays.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Necklace",
      description: "Ch. 7 by Guy de Maupassant — How Matilda Loisel's pride and vanity bring ten years of unnecessary ruin.",
      htmlContent: `
        <h2>1. Plot &amp; Devastating Twist</h2>
        <p>Pretty, dissatisfied <strong>Matilda Loisel</strong> dreams of aristocratic luxury despite being married to a modest Ministry of Education clerk, <strong>M. Loisel</strong>. When invited to a ministerial ball, M. Loisel sacrifices his 400 francs saved for a gun so she can buy a dress, and Matilda borrows a sparkling diamond necklace from her rich friend <strong>Mme Forestier</strong>. After a dazzling night, she loses the necklace! Too proud to confess, the Loisels borrow <strong>36,000 francs</strong> to buy an identical replacement (after bargaining down from 40,000) and spend <strong>10 gruelling years</strong> in poverty repaying the debt—ageing Matilda prematurely. At the end, Mme Forestier shocks her: <em>"Oh, my poor Matilda! Mine were false. They were not worth over five hundred francs!"</em></p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Root Cause of Matilda's Ruin</span>
          <p><strong>Answer:</strong> Discontentment with her modest life, vanity to look rich for one night, and false pride that stopped her from telling Mme Forestier the truth immediately.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Contrast Between M. Loisel and Matilda</span>
          <p><strong>Answer:</strong> M. Loisel is content, loving, and selfless—willing to sacrifice his savings and endure 10 years of night-copying work—while Matilda chases illusions of wealth.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Moral of the Story</span>
          <p><strong>Answer:</strong> Honesty and contentment save us from ruin; living beyond one's means for hollow show destroys real happiness.</p>
        </div>
      `,
      questions: [
        {
          text: "How much did the Loisels pay to buy the replacement diamond necklace after losing Mme Forestier's?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "500 francs" },
            { id: "b", text: "18,000 francs" },
            { id: "c", text: "36,000 francs" },
            { id: "d", text: "400 francs" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The shop offered it for 40,000 francs and agreed to sell it for 36,000 francs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What shocking truth does Mme Forestier reveal at the very end of 'The Necklace'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She had already found the original necklace" },
            { id: "b", text: "The original necklace was fake (paste) worth at most 500 francs" },
            { id: "c", text: "She had gifted the necklace to Matilda" },
            { id: "d", text: "M. Loisel was promoted" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Mme Forestier reveals the borrowed necklace was artificial ('false'), worth no more than 500 francs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: It took the Loisels ten years of hard labour and extreme poverty to pay back the debt for the replacement necklace.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "They dismissed their maid, moved to a garret, and laboured for ten years to clear the debt.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Bholi",
      description: "Ch. 8 by K.A. Abbas — How education and a compassionate teacher transform timid Sulekha into a courageous woman.",
      htmlContent: `
        <h2>1. Story &amp; Transformation</h2>
        <p><strong>Sulekha</strong>, nicknamed <strong>Bholi</strong> ("simpleton"), suffered brain damage falling off a cot at 10 months, contracted smallpox at age two leaving deep pockmarks, and stammered until age five. Neglected by her parents (Ramlal), she is sent to the new village primary school merely as an obligation to the Tehsildar. There, her <strong>kind teacher's soft encouraging voice</strong> replaces fear with confidence and fluency! Years later, when greedy old widower <strong>Bishamber Nath</strong> spots her pockmarks at the wedding mandap and demands <strong>5,000 rupees dowry</strong>, Bholi flings the garland into the fire—choosing self-respect, teaching at her village school, and caring for her aged parents.</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Role of Bholi's Teacher</span>
          <p><strong>Answer:</strong> Unlike everyone else who mocked her, the teacher spoke warmly, gave her a picture book, and promised she would soon outspeak everyone—becoming an artist admiring her finished masterpiece at the wedding!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Significance of Returning to 'Sulekha'</span>
          <p><strong>Answer:</strong> At the end, the narrator calls her <em>Sulekha</em> (meaning one of good destiny/writing), marking her transformation from a passive "Bholi" into an empowered, educated woman.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Social Evils Exposed</span>
          <p><strong>Answer:</strong> Gender bias against educating girls, obsession with superficial beauty, and the humiliating dowry system.</p>
        </div>
      `,
      questions: [
        {
          text: "What was Bholi's real name, used by the author at the end to signify her transformation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Radha" },
            { id: "b", text: "Mangla" },
            { id: "c", text: "Sulekha" },
            { id: "d", text: "Champa" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Bholi's real name was Sulekha; she was called Bholi ('simpleton') due to her childhood injury and stammer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How much dowry did greedy Bishamber Nath demand after seeing Bholi's pockmarks at the wedding?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1,000 rupees" },
            { id: "b", text: "2,000 rupees" },
            { id: "c", text: "5,000 rupees" },
            { id: "d", text: "10,000 rupees" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Bishamber demanded 5,000 rupees from Ramlal, prompting Bholi to refuse the marriage boldly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Bholi's teacher watched silently with pride when Bholi rejected Bishamber and decided to teach at the same village school.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Her teacher stood in a corner watching like an artist admiring the completion of her masterpiece.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Book That Saved the Earth",
      description: "Ch. 9 by Claire Boiko — Sci-fi comedy play where the nursery rhyme book 'Mother Goose' foils a Martian invasion.",
      htmlContent: `
        <h2>1. Play Summary (25th-Century Retrospect)</h2>
        <p>In the 25th century, a Historian shows how a humble 20th-century nursery rhyme book, <strong><em>Mother Goose</em></strong>, stopped Mars from invading Earth in <strong>2040</strong>! Arrogant Martian commander <strong>Great and Mighty Think-Tank</strong> (who mistakes books for "sandwiches" and then "ear communication devices" until Apprentice <strong>Noodle</strong> gently suggests reading them!) watches Captain Omega, Lieutenant Iota, and Sergeant Oop read <em>Mother Goose</em>. Think-Tank hilariously misinterprets rhymes about farming silver bells, cows jumping over the moon, and Humpty Dumpty's great fall (thinking Humpty is a photo of his own balloon-head!)—and flees Mars in terror to Alpha Centauri!</p>
        <h2>2. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Contrast Between Think-Tank and Apprentice Noodle</span>
          <p><strong>Answer:</strong> Think-Tank is vain, loud, and ignorant, claiming Noodle's ideas as his own; Noodle is polite, observant, and genuinely intelligent—eventually replacing Think-Tank to build friendly Martian-Earth relations.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Three Funny Misinterpretations by Think-Tank</span>
          <p><strong>Answer:</strong> (1) Books are "sandwiches" (forcing Oop to chew a page); (2) "Mistress Mary" means Earth grows rare metals &amp; explosives in gardens; (3) "Humpty Dumpty had a great fall" means Earthlings plan to capture Mars Central Control and topple Think-Tank himself!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Is the 20th Century Called 'The Era of the Book'?</span>
          <p><strong>Answer:</strong> Because books existed on every subject from anteaters to Zulus, educating people—and literally saving Earth from invasion!</p>
        </div>
      `,
      questions: [
        {
          text: "Which book accidentally saved Earth from the Martian invasion in Claire Boiko's play?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Encyclopaedia Britannica" },
            { id: "b", text: "Mother Goose (a book of nursery rhymes)" },
            { id: "c", text: "The Martian Chronicles" },
            { id: "d", text: "Hamlet" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Think-Tank's absurd literal misreading of 'Mother Goose' rhymes terrified him into calling off the invasion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What did Think-Tank first assume the books inside Centerville Public Library were?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Secret weapons" },
            { id: "b", text: "Sandwiches (refreshment items)" },
            { id: "c", text: "Bricks" },
            { id: "d", text: "Hats" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Think-Tank declared the library was a 'crude refreshment stand' and books were sandwiches!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Apprentice Noodle became the wise new leader of Mars after Think-Tank fled to Alpha Centauri.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Noodle replaced Think-Tank and established friendly cultural exchange between Earth and Mars.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
