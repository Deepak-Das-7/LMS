import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS10_FIRST_FLIGHT: SeedSubjectSpec = {
  name: "English — First Flight",
  description:
    "NCERT Class 10 English First Flight (2026–27) — Complete Prose (9 chapters), Poetry (10 poems), and dedicated CBSE Integrated Grammar & Writing Skills chapters with literary devices, character sketches, and extract-based Q&A.",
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
    {
      title: "Class 10 English — Integrated Grammar & Writing Skills Assessment",
      description:
        "Board-pattern test on Tenses, Modals, Determiners, Subject-Verb Concord, Reported Speech, Formal Letters, and Analytical Paragraphs.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "CBSE Integrated Grammar: Tenses, Modals, Determiners & Reported Speech",
        "CBSE Writing Skills: Formal Letters & Analytical Paragraphs",
      ],
    },
  ],
  chapters: [
    {
      title: "A Letter to God",
      description:
        "Prose Ch. 1 by G.L. Fuentes — Lencho's unwavering faith, human kindness vs. blind mistrust, situational irony, and character sketches.",
      htmlContent: `
        <h2>1. Author Context &amp; Detailed Plot Progression</h2>
        <p>Written by Mexican journalist and novelist <strong>Gregorio L&oacute;pez y Fuentes</strong>, <em>A Letter to God</em> opens on the crest of a low hill overlooking a lush valley of ripe corn dotted with flowers—promising a rich harvest if only a downpour or shower arrives. Farmer <strong>Lencho</strong>, described as <em>"an ox of a man"</em> who works tirelessly in his fields yet knows how to write, watches the north-east sky hopefully. Big drops begin to fall, only to turn violently into a <strong>hailstorm</strong> lasting an hour. The field turns white <em>"as if covered with salt"</em>; not a leaf remains on the trees, and Lencho's soul fills with despair.</p>
        <p>Yet Lencho clings to one unshakeable conviction: <em>"Don't be so upset, even though this seems like a total loss. Remember, no one dies of hunger."</em> That Sunday morning, he writes a letter addressed simply <strong>"To God"</strong> requesting <strong>100 pesos</strong> to sow his field again and survive until the next crop. At the post office, a postman laughs heartily before showing the strange envelope to the amiable, fat <strong>postmaster</strong>, who turns serious in awe of such faith. Unwilling to let Lencho's faith crumble, the postmaster contributes part of his salary, collects charity from colleagues and friends, gathers <strong>70 pesos</strong>, and signs the envelope <em>"God"</em>. When Lencho counts the money next Sunday, he shows zero surprise—only anger that 30 pesos are missing! He writes a second letter asking God not to send the remainder through the mail because the post-office employees are <strong>"a bunch of crooks"</strong>.</p>

        <h2>2. Literary Irony, Metaphors &amp; Character Matrix</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Irony &amp; Contrast</span>
          <ul>
            <li><strong>Situational Irony:</strong> The postmaster and staff act as God's real earthly instruments of charity, yet Lencho accuses those very helpers of theft!</li>
            <li><strong>Rain &amp; Hail Metaphors:</strong> Big raindrops are compared to <em>ten-cent pieces</em> and little ones to <em>five-cent pieces</em> (promising wealth from harvest); hailstones initially resemble <em>"new silver coins"</em> and <em>"frozen pearls"</em> before turning destructive like a <em>"plague of locusts"</em>.</li>
          </ul>
        </div>
        <table>
          <thead>
            <tr><th>Character / Element</th><th>Traits &amp; Symbolic Meaning</th><th>Textual Evidence</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Lencho</strong></td><td>Hardworking, naive, devout, rigid, ironically suspicious of fellow humans</td><td><em>"An ox of a man"</em>; counts 70 pesos angrily and calls helpers <em>"crooks"</em></td></tr>
            <tr><td><strong>The Postmaster</strong></td><td>Fat, amiable, empathetic, generous leader who preserves another's faith</td><td>Donates part of salary &amp; signs <em>"God"</em> without seeking personal credit</td></tr>
            <tr><td><strong>Vocabulary: Crest / Draped / Conscience</strong></td><td>Top of a hill / Covered completely / Inner moral sense of right and wrong</td><td><em>"Draped in a curtain of rain"</em>; <em>"a plague of locusts would have left more than this"</em></td></tr>
          </tbody>
        </table>

        <h2>3. Extract-Based &amp; Solved Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did the Postmaster Decide to Answer Lencho's Letter?</span>
          <p><strong>Answer:</strong> After his initial burst of laughter, the postmaster was deeply moved by Lencho's pure, unquestioning faith in God. Realising that simply sending good wishes wouldn't feed Lencho's family, he raised 70 pesos with his staff so Lencho's faith would remain unbroken.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Lencho Show Not the Slightest Surprise on Seeing the Money?</span>
          <p><strong>Answer:</strong> Lencho's confidence in God was absolute—he treated receiving 100 pesos from God as a certainty, which is why finding only 70 pesos made him angry rather than grateful.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Extract Analysis: "It's really getting bad now... I hope it passes quickly."</span>
          <p><strong>Answer:</strong> Lencho initially welcomed rain as "new coins", but as strong winds brought large hailstones, his joy turned to dread because an hour of hail annihilated the corn flowers and left his family facing starvation.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Board Writing Tip</span>
          <p>Always cite exact figures in answers: Lencho asked for <strong>100 pesos</strong>, received <strong>70 pesos</strong> ("a little more than half"), and blamed the post-office staff for the missing <strong>30 pesos</strong>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "CBSE Class 10 Grammar & Writing — Master Reference Sheet",
          description:
            "Complete guide to Tenses, Modals, Subject-Verb Concord, Reported Speech, Formal Letters & Analytical Paragraphs.",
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
          text: "How much money did Lencho request from God, and how much did the postmaster manage to collect?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Requested 100 pesos; collected 50 pesos" },
            { id: "b", text: "Requested 100 pesos; collected 70 pesos" },
            { id: "c", text: "Requested 70 pesos; collected 70 pesos" },
            { id: "d", text: "Requested 150 pesos; collected 100 pesos" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Lencho asked for 100 pesos to resow his fields; the postmaster and staff collected 70 pesos ('a little more than half').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Lencho refer to the post-office employees as 'a bunch of crooks'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They laughed loudly in front of his children" },
            { id: "b", text: "They refused to deliver his letter to God" },
            { id: "c", text: "Believing God could never err, he assumed they stole the missing 30 pesos" },
            { id: "d", text: "They charged extra postage stamps" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Lencho's rigid faith convinced him God sent all 100 pesos and the postal staff pocketed 30 pesos—creating strong situational irony.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The postmaster kept the collected 70 pesos unsigned so Lencho would guess it came from villagers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The postmaster put the money inside an envelope addressed to Lencho and signed it with a single word: 'God'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL metaphors/comparisons used by Lencho for the rain and hailstorm:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Big drops of rain compared to ten-cent pieces" },
            { id: "b", text: "Hailstones compared to new silver coins and frozen pearls" },
            { id: "c", text: "Destruction compared to a plague of locusts" },
            { id: "d", text: "Clouds compared to iron battleships" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Fuentes compares raindrops to coins, hailstones to silver coins/frozen pearls, and the total devastation to a plague of locusts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Read the extract: 'The house — the only one in the entire valley — sat on the crest of a low hill.' What does this opening description suggest about Lencho's life?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He lived in a crowded industrial suburb with noisy neighbours" },
            { id: "b", text: "He led an isolated agrarian life wholly dependent on nature's mercy" },
            { id: "c", text: "He was a wealthy landlord who owned several mansions in town" },
            { id: "d", text: "He disliked farming and planned to migrate to the city" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Having the only house on a low hill overlooking his fields highlights Lencho's solitude and complete dependence on rain for his family's survival.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Identify the literary device in the narrator's description of Lencho: 'Lencho was an ox of a man, working like an animal in the fields.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metaphor followed by Simile" },
            { id: "b", text: "Oxymoron followed by Pun" },
            { id: "c", text: "Transferred Epithet followed by Paradox" },
            { id: "d", text: "Onomatopoeia followed by Hyperbole" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "'An ox of a man' is a metaphor equating Lencho's immense physical stamina to an ox, while 'working like an animal' is a simile using 'like'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did the postmaster resolve to answer Lencho's letter despite finding the address 'To God' amusing at first?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He feared Lencho would lodge a complaint with the postal inspector" },
            { id: "b", text: "He wanted to win a cash prize from the local newspaper" },
            { id: "c", text: "He was deeply moved by Lencho's extraordinary faith and did not wish to shake it" },
            { id: "d", text: "He owed Lencho money from an earlier harvest" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "The postmaster turned serious out of awe for a faith that could start a correspondence with God, and raised charity so Lencho's trust would remain unbroken.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: When Lencho opened the envelope and found 70 pesos, he was momentarily stunned that God had answered his letter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The text explicitly states that Lencho 'showed not the slightest surprise on seeing the money; such was his confidence'—he only grew angry at the shortfall.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that accurately describe Lencho's character and conflict in the story:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He possessed simple, unshakeable faith in divine providence" },
            { id: "b", text: "He was literate enough to write a letter despite being a hardworking peasant" },
            { id: "c", text: "He remained completely blind to human generosity because of his rigid suspicion" },
            { id: "d", text: "He gratefully thanked the postmaster before writing his second letter" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Lencho was a literate, deeply faithful farmer whose irony lies in suspecting the very postal staff who helped him; he never thanked them.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Dust of Snow",
      description:
        "Poem 1 by Robert Frost — How a tiny natural gesture transforms a gloomy mood; unconventional symbolism of crow and hemlock tree.",
      htmlContent: `
        <h2>1. Poet Context &amp; Stanza-by-Stanza Analysis</h2>
        <p>American poet <strong>Robert Frost</strong> is celebrated for extracting deep philosophical insights from ordinary rural scenes. In just eight compact lines across two quatrains, <em>Dust of Snow</em> records how a fleeting winter encounter heals despair:</p>
        <ul>
          <li><strong>Stanza 1 (<em>"The way a crow / Shook down on me / The dust of snow / From a hemlock tree"</em>):</strong> The poet stands outdoors in winter under a poisonous hemlock tree, weighed down by gloom. A crow—perched or taking flight—shakes fine powdery snow particles onto his shoulders.</li>
          <li><strong>Stanza 2 (<em>"Has given my heart / A change of mood / And saved some part / Of a day I had rued"</em>):</strong> That crisp, unexpected touch of cold snow breaks his spiral of regret ("rued"). Though part of the day was wasted in sorrow, the remaining hours are redeemed with fresh hope.</li>
        </ul>

        <h2>2. Poetic Devices, Symbolism &amp; Structure Table</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Crow &amp; Hemlock? (Subverting Traditional Symbols)</span>
          <p>Traditional poetry pairs joy with nightingales, doves, and roses. Frost deliberately selects a <strong>crow</strong> (associated with harshness/ill omen) and a <strong>hemlock tree</strong> (poisonous plant associated with Socrates' death) to mirror his dark initial mood—and prove that healing beauty can emerge from even the bleakest corners of nature!</p>
        </div>
        <table>
          <thead>
            <tr><th>Poetic Device</th><th>Textual Example</th><th>Effect in Poem</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Rhyme Scheme</strong></td><td><span class="note-formula">ABAB CDCD</span> (crow/snow, me/tree; heart/part, mood/rued)</td><td>Creates brisk, musical momentum mirroring uplifting mood</td></tr>
            <tr><td><strong>Enjambment</strong></td><td>Entire 8-line poem flows as a single unbroken sentence without end punctuation</td><td>Shows how smoothly an external moment shifts inner thought</td></tr>
            <tr><td><strong>Alliteration</strong></td><td><em>"<strong>H</strong>as given my <strong>h</strong>eart"</em>; <em>"And <strong>s</strong>aved <strong>s</strong>ome part"</em></td><td>Adds soft rhythmic harmony</td></tr>
            <tr><td><strong>Synecdoche / Inversion</strong></td><td><em>"heart"</em> stands for the poet's whole spirit/mind</td><td>Emphasises emotional transformation</td></tr>
          </tbody>
        </table>

        <h2>3. Extract-Based &amp; Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — What Is 'Dust of Snow' &amp; What Does It Symbolise?</span>
          <p><strong>Answer:</strong> Fine, powdery snow particles dislodged from evergreen hemlock branches. Symbolically, it represents small, overlooked moments of natural grace that refresh a weary mind.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does Frost Avoid Specifying What Caused His Sadness?</span>
          <p><strong>Answer:</strong> Keeping the cause of his regret ("rued") unstated makes the poem universal—any reader experiencing stress, guilt, or gloom can relate directly to the quiet cure.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Meaning of 'Saved Some Part of a Day I Had Rued'</span>
          <p><strong>Answer:</strong> The poet had bitterly regretted wasting the earlier portion of his day in melancholy, yet nature's gentle surprise rescued the remaining hours for purposeful living.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <p>Notice the poem does <strong>NOT</strong> state whether the crow was landing, shivering with cold, or taking off—only that it shook down the snow. Also, there is <strong>no simile</strong> ("like/as") anywhere in <em>Dust of Snow</em>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "First Flight Poetic Devices & Rhyme Schemes — Master Sheet",
          description:
            "Complete board revision table of poets, rhyme schemes, and key literary devices across all 10 First Flight poems.",
          htmlContent: `
            <h2>All 10 Poems — Poets, Rhyme Schemes &amp; Key Devices</h2>
            <table>
              <thead><tr><th>Poem &amp; Poet</th><th>Rhyme Scheme</th><th>Signature Poetic Devices</th></tr></thead>
              <tbody>
                <tr><td><strong>Dust of Snow</strong> (Robert Frost)</td><td>ABAB CDCD</td><td>Symbolism (crow/hemlock), Enjambment, Alliteration</td></tr>
                <tr><td><strong>Fire and Ice</strong> (Robert Frost)</td><td>ABA ABC BCB</td><td>Anaphora ("Some say"), Antithesis, Alliteration</td></tr>
                <tr><td><strong>A Tiger in the Zoo</strong> (Leslie Norris)</td><td>ABCB</td><td>Oxymoron ("quiet rage"), Metaphor ("velvet quiet"), Personification</td></tr>
                <tr><td><strong>How to Tell Wild Animals</strong> (Carolyn Wells)</td><td>ABABCC</td><td>Poetic licence ("lept"), Irony ("noble"), Alliteration</td></tr>
                <tr><td><strong>The Ball Poem</strong> (John Berryman)</td><td>Free verse</td><td>Anaphora ("What, what"), Symbolism (ball = childhood), Metaphor</td></tr>
                <tr><td><strong>Amanda!</strong> (Robin Klein)</td><td>AABA (nagging); CCC/EEE (parentheses)</td><td>Allusion (Mermaid, Rapunzel), Parentheses contrast, Metaphor ("Silence is golden")</td></tr>
                <tr><td><strong>The Trees</strong> (Adrienne Rich)</td><td>Free verse</td><td>Extended Metaphor (women's liberation), Simile ("broken like a mirror"), Personification</td></tr>
                <tr><td><strong>Fog</strong> (Carl Sandburg)</td><td>Free verse</td><td>Extended Metaphor &amp; Personification (fog = cat), Imagery</td></tr>
                <tr><td><strong>Custard the Dragon</strong> (Ogden Nash)</td><td>AABB (ballad)</td><td>Simile ("mouth like a fireplace"), Onomatopoeia ("clatter/clank"), Poetic licence ("realio, trulio")</td></tr>
                <tr><td><strong>For Anne Gregory</strong> (W.B. Yeats)</td><td>ABCBDB</td><td>Metaphor ("honey-coloured ramparts"), Alliteration, Dialogue</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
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
        {
          text: "True or False: A hemlock tree is a sweet-smelling fruit tree traditionally associated with weddings and celebrations.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Hemlock is a poisonous plant/tree traditionally associated with sorrow and death, which makes Frost's uplifting ending surprising.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 'Dust of Snow', what does the phrase 'saved some part / Of a day I had rued' imply about the speaker's state of mind?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The entire day had been joyful from sunrise" },
            { id: "b", text: "Hours earlier spent in bitter regret were redeemed by a sudden lift in spirit" },
            { id: "c", text: "The speaker planned to cut down the hemlock tree before nightfall" },
            { id: "d", text: "The speaker decided to sleep through the rest of the winter day" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "'Saved some part' shows that although part of the day was already lost to gloom and regret ('rued'), the remaining hours became meaningful.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which structural device does Robert Frost use across all eight lines of 'Dust of Snow' by avoiding end-punctuation until the very last line?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Enjambment" },
            { id: "b", text: "Refrain" },
            { id: "c", text: "Apostrophe" },
            { id: "d", text: "Anaphora" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "The entire poem forms a single continuous sentence flowing across line and stanza breaks without punctuation until the final period—a classic example of enjambment.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Why is Frost's pairing of a crow and a hemlock tree significant to the central message of the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It proves that winter birds prefer poisonous trees for nesting" },
            { id: "b", text: "It challenges superstition by showing that even bleak symbols can spark healing and hope" },
            { id: "c", text: "It warns readers to avoid forests during snowfall" },
            { id: "d", text: "It criticises city dwellers for ignoring songbirds" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Traditionally associated with gloom and ill omen, the crow and hemlock become unexpected agents of comfort, proving small natural moments can uplift sorrow.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In 'Dust of Snow', the crow intentionally speaks to the poet to cheer him up.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The crow merely shakes down powdery snow from the hemlock branch in a casual, unremarkable movement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are true regarding the imagery and tone of 'Dust of Snow':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The poem shifts from a despondent, regretful mood to quiet relief" },
            { id: "b", text: "'Dust of snow' refers to fine, powdery flakes rather than heavy ice blocks" },
            { id: "c", text: "Consonance and alliteration ('Has given my heart', 'saved some part') add musicality" },
            { id: "d", text: "The poem is written as a fourteen-line Shakespearean sonnet" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The poem consists of two quatrains (8 lines), not a sonnet; options a, b, and c accurately describe its mood shift, diction, and sound devices.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Fire and Ice",
      description:
        "Poem 2 by Robert Frost — Symbolic meditation on how uncontrolled desire (Fire) and cold hatred (Ice) can destroy humanity.",
      htmlContent: `
        <h2>1. Poet Context &amp; Line-by-Line Meditation</h2>
        <p>In just nine tightly woven lines, <strong>Robert Frost</strong> contrasts two scientific and moral predictions of the apocalypse: will the world end in scorching <strong>Fire</strong> or freezing <strong>Ice</strong>? Rather than debating astrophysics, Frost turns both elements into mirrors of human psychology:</p>
        <ul>
          <li><strong>Lines 1–4 (Fire = Desire):</strong> <em>"Some say the world will end in fire, / Some say in ice. / From what I've tasted of desire / I hold with those who favour fire."</em> Frost aligns fire with burning human passion, greed, avarice, and lust for power—impulses he has personally seen consume lives.</li>
          <li><strong>Lines 5–9 (Ice = Hatred):</strong> <em>"But if it had to perish twice, / I think I know enough of hate / To say that for destruction ice / Is also great / And would suffice."</em> Even if civilisation survived fiery greed, icy indifference, prejudice, and cold hatred are equally capable of total ruin.</li>
        </ul>

        <h2>2. Symbolism &amp; Poetic Devices Table</h2>
        <table>
          <thead>
            <tr><th>Element / Device</th><th>Meaning / Textual Line</th><th>Literary Impact</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Fire (Symbol)</strong></td><td>Greed, avarice, lust, fury, unchecked ambition</td><td>Hot, consuming emotions that spark wars and exploitation</td></tr>
            <tr><td><strong>Ice (Symbol)</strong></td><td>Hatred, intolerance, insensitivity, cold indifference</td><td>Freezes empathy and destroys social harmony silently</td></tr>
            <tr><td><strong>Rhyme Scheme</strong></td><td><span class="note-formula">ABA ABC BCB</span></td><td>Interlocking tercets bind Fire and Ice tightly together</td></tr>
            <tr><td><strong>Anaphora</strong></td><td><em>"<strong>Some say</strong> the world... / <strong>Some say</strong> in ice."</em></td><td>Creates conversational debate rhythm</td></tr>
            <tr><td><strong>Alliteration &amp; Enjambment</strong></td><td><em>"<strong>f</strong>avour <strong>f</strong>ire"</em>, <em>"<strong>w</strong>orld <strong>w</strong>ill"</em>; lines 4–9 flow naturally</td><td>Enhances musicality and conversational understatement (<em>"would suffice"</em>)</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Does the Poet First Agree with Those Who Favour Fire?</span>
          <p><strong>Answer:</strong> Having personally experienced ("tasted") the intensity of human desire, Frost recognises how swiftly uncontrolled greed, anger, and selfishness ignite conflicts capable of ending civilisation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — How Can the World Perish Twice?</span>
          <p><strong>Answer:</strong> Literally a planet dies once, so "perish twice" is metaphorical: if mankind somehow escaped fiery greed, cold hatred ("ice") is just as potent and would finish the destruction ("would suffice").</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Contemporary Message for Students</span>
          <p><strong>Answer:</strong> Extremes—whether rabid consumerism/aggression (Fire) or apathy/bigotry toward others' suffering (Ice)—threaten our shared planet; moderation, empathy, and self-control keep humanity safe.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Rhyme Scheme Tip</span>
          <p>Memorise the exact 9-line rhyme scheme <span class="note-formula">ABA ABC BCB</span> (fire/ice/desire, fire/twice/hate, ice/great/suffice)—it is a frequent board MCQ!</p>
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
        {
          text: "Select ALL human traits linked with 'Fire' in Frost's poem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Uncontrolled desire" },
            { id: "b", text: "Greed and avarice" },
            { id: "c", text: "Fury and lust for dominance" },
            { id: "d", text: "Cold emotional indifference" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cold indifference and hatred map to 'Ice', while burning desire, greed, and fury map to 'Fire'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does Frost's personal admission 'From what I've tasted of desire / I hold with those who favor fire' convey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The poet believes volcanic eruptions are more common than ice ages" },
            { id: "b", text: "Through human experience, he knows unchecked passion and greed can rapidly destroy civilisation" },
            { id: "c", text: "He prefers warm summer weather over freezing winters" },
            { id: "d", text: "He wants humanity to pursue material desires without restraint" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Having 'tasted of desire', the speaker recognises from human behaviour how consuming ambition, lust, and greed ('fire') quickly lead to ruin.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Identify the understatement in the closing line of 'Fire and Ice': 'Is also great / And would suffice.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Calling total planetary destruction merely 'great' and enough to 'suffice' gives chilling irony" },
            { id: "b", text: "The poet genuinely thinks hatred brings great benefits to society" },
            { id: "c", text: "The word 'suffice' refers to saving enough firewood for winter" },
            { id: "d", text: "It expresses optimism that ice will melt before causing harm" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Saying hatred 'would suffice' to destroy the world is a dry, detached understatement (litotes/irony) that makes the warning even more unsettling.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which rhyme scheme does Robert Frost follow in the nine-line poem 'Fire and Ice'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "AABB CCDDE" },
            { id: "b", text: "ABA ABC BCB" },
            { id: "c", text: "ABAB CDCD E" },
            { id: "d", text: "ABCABC DEF" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "The end words fire/ice/desire/fire/twice/hate/ice/great/suffice follow the interlocking pattern ABA ABC BCB.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In 'Fire and Ice', the speaker says that if the world had to perish twice, he knows enough of hate to know ice is equally destructive.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Lines 5–9 explicitly state: 'But if it had to perish twice, / I think I know enough of hate / To say that for destruction ice / Is also great / And would suffice.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL contrasts and poetic techniques present in 'Fire and Ice':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Antithesis between the elemental opposites 'fire' and 'ice'" },
            { id: "b", text: "Alliteration in 'Some say' and 'favor fire'" },
            { id: "c", text: "Assonance in 'I hold with those who favor fire' (long 'o' sound)" },
            { id: "d", text: "Personification of winter snowflakes singing lullabies" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Frost uses antithesis (fire vs. ice), alliteration ('Some say', 'favor fire'), and assonance ('hold'/'those'); snowflakes singing lullabies do not appear.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Nelson Mandela: Long Walk to Freedom",
      description:
        "Prose Ch. 2 — 10 May 1994 inauguration in Pretoria, Apartheid struggle, twin obligations, and Mandela's reflections on courage and freedom.",
      htmlContent: `
        <h2>1. Historical Context &amp; Inauguration Day (10 May 1994)</h2>
        <p>Excerpted from <strong>Nelson Rolihlahla Mandela's</strong> autobiography, this chapter captures the dawn of South Africa's first democratic, non-racial government on <strong>10 May 1994</strong> at the sandstone <strong>Union Buildings amphitheatre in Pretoria</strong>—formerly the seat of white supremacy. Accompanied by his daughter <strong>Zenani</strong>, Mandela watched <strong>Mr. de Klerk</strong> sworn in as second deputy president and <strong>Thabo Mbeki</strong> as first deputy president before pledging to uphold the Constitution and liberate all South Africans from poverty, deprivation, and discrimination.</p>
        <p>Overhead, South African jets roared in chevron formation trailing black, red, green, blue, and gold smoke of the new flag—symbolising that the very military generals who once would have arrested Mandela now saluted him! Two national anthems rang out: whites sang <em>Nkosi Sikelel - iAfrika</em> and Blacks sang <em>Die Stem</em>, uniting former adversaries.</p>

        <h2>2. Mandela's Core Philosophies &amp; Key Vocabulary</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Pillars of Mandela's Wisdom</span>
          <ul>
            <li><strong>Courage:</strong> Not the absence of fear, but the <strong>triumph over it</strong>—the brave person feels fear just like anyone else yet conquers it.</li>
            <li><strong>Love vs. Hate:</strong> Nobody is born hating another for skin colour, background, or religion; people learn to hate, so they can be taught to love—love comes more naturally to the human heart.</li>
            <li><strong>Twin Obligations:</strong> Every person owes duties (1) to family, parents, wife, and children, and (2) to community and country. Under brutal <strong>Apartheid</strong>, attempting to serve one's people meant being ripped away from one's family!</li>
            <li><strong>Oppressor &amp; Oppressed:</strong> Both are robbed of humanity—the oppressor is locked behind bars of prejudice and narrow-mindedness!</li>
          </ul>
        </div>
        <table>
          <thead><tr><th>Phrase / Term</th><th>Contextual Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>Extraordinary human disaster</strong></td><td>Centuries of racial Apartheid oppression inflicted on Black South Africans</td></tr>
            <tr><td><strong>Glorious human achievement</strong></td><td>Installing a peaceful, non-racial democracy</td></tr>
            <tr><td><strong>Transitory freedoms</strong></td><td>Youthful liberties like staying out late or reading what one pleased</td></tr>
            <tr><td><strong>Heights of character</strong></td><td>Patriots like Oliver Tambo, Walter Sisulu, Chief Luthuli, Yusuf Dadoo, Bram Fischer, Robert Sobukwe</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Were Two National Anthems Sung on 10 May 1994?</span>
          <p><strong>Answer:</strong> Whites sang the old anthem of the Black population (<em>Nkosi Sikelel - iAfrika</em>) and Blacks sang the old anthem of the republic (<em>Die Stem</em>). Even though neither group yet knew the lyrics by heart, singing both symbolised mutual respect, racial equality, and national reconciliation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Trace How Mandela's Understanding of Freedom Evolved</span>
          <p><strong>Answer:</strong> As a carefree boy, freedom meant running in fields and swimming in clear streams; as a student, he wanted <em>"transitory freedoms"</em> (staying out at night, choosing books); as a young man in Johannesburg, he yearned for basic <em>honourable freedoms</em> (earning a keep, marrying). Finally, realising his brothers and sisters were not free transformed a frightened young man into a bold freedom fighter.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Did Mandela Call Patriots 'Finer and Truer Than the Purest Diamonds'?</span>
          <p><strong>Answer:</strong> Although South Africa is rich in minerals and gems beneath its soil, Mandela asserts that a nation's truest wealth lies in its resilient, selfless people who endured unimaginable torture without breaking.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Important Facts</span>
          <p>Keep the deputy presidents straight: <strong>Thabo Mbeki = First Deputy President</strong>; <strong>Mr. de Klerk = Second Deputy President</strong>. Also remember Mandela joined the <strong>African National Congress (ANC)</strong> when he realised freedom is indivisible.</p>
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
        {
          text: "True or False: Mandela states that people are naturally born hating others of different skin colour and must be forced by laws to love.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Mandela affirms that no one is born hating another—hate is learned, whereas love comes more naturally to the human heart.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What did Nelson Mandela mean by calling apartheid 'an extraordinary human disaster that lasted too long'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A severe drought that ruined South African agriculture" },
            { id: "b", text: "Decades of brutal racial discrimination that stripped the majority of basic human dignity" },
            { id: "c", text: "A conflict between two European colonial powers over gold mines" },
            { id: "d", text: "The temporary cancellation of the 1994 election" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Mandela referred to the prolonged, cruel system of white supremacy and racial segregation in South Africa as an extraordinary human disaster.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the phrase 'a rainbow gathering of different colours and nations', what grammatical role and literary effect does 'rainbow' serve?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metaphor used as a noun adjunct symbolising unity in racial and cultural diversity" },
            { id: "b", text: "Literal meteorological report about rain at the Union Buildings" },
            { id: "c", text: "Simile comparing flags to birds" },
            { id: "d", text: "Oxymoron showing conflict among international guests" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "'Rainbow gathering' metaphorically celebrates people of all races and nationalities standing together peacefully on South African soil.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Nelson Mandela believe that 'the oppressor must be liberated just as surely as the oppressed'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because oppressors also faced financial taxes under apartheid" },
            { id: "b", text: "Because anyone who steals another's freedom becomes a prisoner of hatred, prejudice, and narrow-mindedness" },
            { id: "c", text: "Because the military generals demanded amnesty before leaving office" },
            { id: "d", text: "Because Mandela wanted oppressors to rule a separate province" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Mandela explains that robbing others of freedom strips the oppressor of humanity too, trapping them behind bars of prejudice and hatred.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: On the day of the inauguration, two national anthems were sung—'Nkosi Sikelel -iAfrika' by the whites and 'Die Stem' by the blacks.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Whites sang 'Nkosi Sikelel -iAfrika' and blacks sang 'Die Stem', symbolising unity and reconciliation even though neither group yet knew all the lyrics of the other's anthem.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL pairs of 'twin obligations' or freedoms that Mandela discusses in his autobiography excerpt:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Obligation to one's family, parents, wife, and children" },
            { id: "b", text: "Obligation to one's people, community, and country" },
            { id: "c", text: "Transition from 'transitory freedoms' of youth to the indivisible freedom of his people" },
            { id: "d", text: "Obligation to avenge every personal insult with armed retaliation" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mandela identifies twin obligations (family and community/country) and contrasts youthful 'transitory freedoms' with true, indivisible freedom; he rejects vengeance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Tiger in the Zoo",
      description:
        "Poem 3 by Leslie Norris — Contrast between the caged tiger's helpless fury and the wild tiger's majestic freedom.",
      htmlContent: `
        <h2>1. Poet Context &amp; Stanza-by-Stanza Contrast</h2>
        <p>Welsh poet <strong>Leslie Norris</strong> structures <em>A Tiger in the Zoo</em> as a dramatic contrast between captivity (Stanzas 1, 4, 5) and natural freedom (Stanzas 2, 3), urging empathy for wildlife confined behind concrete bars for human entertainment:</p>
        <ul>
          <li><strong>Stanza 1 (Zoo):</strong> Locked in vivid stripes inside a narrow cage, the tiger takes only <em>"a few steps"</em> on silent <em>"pads of velvet quiet"</em> in helpless <em>"quiet rage"</em>.</li>
          <li><strong>Stanzas 2–3 (Jungle):</strong> Ideally, he should be lurking in shadow through long grass near a water hole waiting for <em>"plump deer"</em>, or snarling around village houses at the jungle's edge, terrorising villagers with white fangs and claws.</li>
          <li><strong>Stanzas 4–5 (Zoo Night):</strong> Instead, his strength is locked behind bars in a concrete cell; he stalks the length of his cage, ignoring gawking visitors, listening at night to <em>"the patrolling cars"</em>, and staring wistfully with brilliant eyes at the <em>"brilliant stars"</em>.</li>
        </ul>

        <h2>2. Contrast &amp; Poetic Devices Table</h2>
        <table>
          <thead><tr><th>In the Zoo (Captivity)</th><th>In the Jungle (Freedom)</th></tr></thead>
          <tbody>
            <tr><td>Stalks a few steps in vivid stripes inside a narrow concrete cell; "quiet rage"</td><td>Lurks in shadow in long grass near water holes hunting plump deer</td></tr>
            <tr><td>Ignores visitors; hears patrolling cars; stares hopelessly at brilliant stars</td><td>Snarls around houses at jungle's edge, baring white fangs and claws</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Poetic Devices</span>
          <ul>
            <li><strong>Oxymoron:</strong> <em>"quiet rage"</em> (combining opposite ideas—fury trapped in forced silence).</li>
            <li><strong>Metaphor:</strong> <em>"pads of velvet quiet"</em> (tiger's silent paws compared to soft velvet).</li>
            <li><strong>Personification:</strong> Calling the tiger <em>"He"</em> instead of <em>"it"</em> gives him dignity and emotion.</li>
            <li><strong>Repetition &amp; Imagery:</strong> Repeating <em>"velvet quiet / quiet rage"</em> and <em>"brilliant eyes / brilliant stars"</em>; rhyme scheme <span class="note-formula">ABCB</span> per stanza.</li>
          </ul>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is the Tiger's Rage 'Quiet'?</span>
          <p><strong>Answer:</strong> Trapped inside a sturdy concrete cell, the tiger cannot express his natural ferocity or escape, so his intense anger simmers silently inside.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does He Stare at the Brilliant Stars?</span>
          <p><strong>Answer:</strong> Unlike the cramped cage, the distant stars represent the vast, boundless night sky and lost freedom of the forest he yearns for.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Does He Ignore Zoo Visitors?</span>
          <p><strong>Answer:</strong> In the wild he commands fear and awe, whereas inside the cage visitors treat him as a harmless spectacle—his pride makes him turn away silently.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Stanza Order Alert</span>
          <p>Do not assume the whole poem takes place in a zoo—Stanzas <strong>2 and 3</strong> describe where the tiger <em>should</em> be in the jungle ("He should be lurking in shadow...").</p>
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
        {
          text: "What is the rhyme scheme of each quatrain in 'A Tiger in the Zoo'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "AABB" },
            { id: "b", text: "ABCB" },
            { id: "c", text: "ABBA" },
            { id: "d", text: "Free verse" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In Stanza 1: stripes/cage/quiet/rage -> cage and rage rhyme (ABCB).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Read the extract: 'He stalks in his vivid stripes / The few steps of his cage.' What does 'the few steps of his cage' emphasise?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The tiger enjoys walking slowly for exercise" },
            { id: "b", text: "The tragic confinement that restricts a majestic predator's natural territory" },
            { id: "c", text: "The cage is larger than a dense forest" },
            { id: "d", text: "The tiger is too old to run faster" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Counting 'a few steps' starkly contrasts the tiny concrete cell with the vast jungle where the tiger belongs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which poetic device appears in 'On pads of velvet quiet'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metaphor, comparing the soft padded paws of the tiger to velvet" },
            { id: "b", text: "Simile, using 'like' to describe the floor" },
            { id: "c", text: "Hyperbole, exaggerating the tiger's roar" },
            { id: "d", text: "Apostrophe, directly addressing the zoo keeper" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "The tiger's soft paws are directly equated with 'velvet' without using 'like' or 'as', forming a vivid metaphor.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does the captive tiger ignore visitors at the zoo and stare at the brilliant stars at night?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He is waiting for visitors to throw extra meat into the cage" },
            { id: "b", text: "His spirit yearns for the boundless freedom of the open sky and forest, rejecting sterile captivity" },
            { id: "c", text: "He suffers from poor eyesight in daylight" },
            { id: "d", text: "He is trying to count the patrolling cars in the sky" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Ignoring visitors reflects suppressed dignity and helplessness, while staring at the brilliant stars with brilliant eyes symbolises longing for freedom.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In the wild, the poet imagines the tiger lurking in shadow near the water hole where plump deer pass.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Stanza 2 depicts the wild tiger 'lurking in shadow, / Sliding through long grass / Near the water hole / Where plump deer pass.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL details that belong to the caged tiger's reality rather than his wild life in Leslie Norris's poem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Strength locked behind bars in a concrete cell" },
            { id: "b", text: "Stalking the length of his cage and ignoring visitors" },
            { id: "c", text: "Hearing the last voice of patrolling cars at night" },
            { id: "d", text: "Baring white fangs and claws at the jungle's edge" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Concrete cell, ignoring visitors, and hearing patrolling cars depict zoo captivity; baring fangs at the village edge belongs to his imagined life in the wild.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Two Stories about Flying",
      description:
        "Prose Ch. 3 — Part I: His First Flight (Liam O'Flaherty) & Part II: The Black Aeroplane (Frederick Forsyth) on conquering fear and mystery.",
      htmlContent: `
        <h2>1. Part I: His First Flight (Liam O'Flaherty)</h2>
        <p>A young seagull remains terrified on his high cliff ledge even after his two brothers and little sister—whose wings were shorter than his—run to the brink, flap, and fly away. Unable to muster courage, he stays hungry for <strong>24 hours</strong>, watching his parents perfect his siblings in skimming waves and diving for fish while taunting him for cowardice.</p>
        <p>Pretending to sleep on one leg, he draws only his mother's gaze. Tearingly hungry, he begs; his mother picks up a piece of fish and flies close—then <strong>halts mid-air</strong> just out of reach! Maddened by hunger, the seagull <strong>dives at the fish</strong>, plunges outward into open space in terror, feels his wings spread automatically, and discovers the joy of soaring and landing on the green sea while his proud family feeds him scraps of dog-fish.</p>

        <h2>2. Part II: The Black Aeroplane (Frederick Forsyth)</h2>
        <p>Flying his old <strong>Dakota DS 088</strong> at 1:30 AM from Paris to England under clear stars, the narrator anticipates holidaying with his family and eating a hearty English breakfast. Passing Paris (150 km behind), he confronts towering black storm clouds like black mountains. Too impatient to return to Paris and low on fuel to detour north or south, he flies straight inside!</p>
        <p>Immediately, blackness swallows everything: the compass spins dead, instruments fail, radio dies, and only 5–10 minutes of fuel remain in the last tank. Suddenly, another <strong>black aeroplane with no lights on its wings</strong> glides beside him; its pilot waves <em>"Follow me"</em>. Guiding him through the storm like an obedient child, the mystery plane leads him straight to a safe lighted runway—and vanishes! At the control tower, the woman on duty laughs in surprise: <strong>only his Dakota had shown up on radar</strong>!</p>

        <h2>3. Comparative Analysis Table</h2>
        <table>
          <thead><tr><th>Aspect</th><th>Part I: His First Flight</th><th>Part II: The Black Aeroplane</th></tr></thead>
          <tbody>
            <tr><td><strong>Protagonist</strong></td><td>Young frightened seagull</td><td>Experienced pilot flying Dakota DS 088</td></tr>
            <tr><td><strong>Crisis</strong></td><td>Fear of wings failing over the vast sea</td><td>Trapped inside a storm with dead instruments &amp; low fuel</td></tr>
            <tr><td><strong>Catalyst of Rescue</strong></td><td>Mother's tough love &amp; hunger trigger</td><td>Mysterious unlit black aeroplane guiding him down</td></tr>
            <tr><td><strong>Core Theme</strong></td><td>Self-reliance begins once you conquer mental fear</td><td>Hope, intuition, and inexplicable grace in crisis</td></tr>
          </tbody>
        </table>

        <h2>4. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Was the Young Seagull's Mother Cruel or Wise?</span>
          <p><strong>Answer:</strong> Wise and loving. Scolding and starving him seemed harsh, yet dangling the fish out of reach was a calculated nudge that forced him to trust his natural instincts and achieve independence.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did the Pilot Risk Flying Into the Storm Clouds?</span>
          <p><strong>Answer:</strong> Homesick for his family and eager for a big English breakfast, he lacked enough fuel to fly around the storm or turn 150 km back to Paris—letting impatience cloud judgment.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Who Was the Mysterious Pilot in the Black Aeroplane?</span>
          <p><strong>Answer:</strong> Forsyth intentionally leaves it an open mystery—it could symbolise a guardian angel, an unknown ghostly rescuer, or the pilot's own heightened subconscious survival instinct taking command under crisis.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Details</span>
          <p>Remember the plane model is <strong>Dakota DS 088</strong>, the distance past Paris was <strong>150 km</strong>, and the sea looked <em>"green"</em> to the young seagull when he thought he was sinking before floating!</p>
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
        {
          text: "Select ALL instruments or systems that failed inside the storm clouds in 'The Black Aeroplane':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The compass (spun round and round, dead)" },
            { id: "b", text: "The radio (no reply from Paris Control)" },
            { id: "c", text: "Other cockpit instruments" },
            { id: "d", text: "The landing runway floodlights on the ground" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Compass, radio, and cockpit instruments failed inside the storm; the airport runway lights safely guided his landing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In 'His First Flight', why did the young seagull's parents scold and threaten to let him starve on the ledge?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They had no fish left in the sea to feed him" },
            { id: "b", text: "Tough love was needed to push him past his paralysing fear and teach self-reliance" },
            { id: "c", text: "They wanted to abandon the cliff permanently before winter" },
            { id: "d", text: "His brothers and sister had complained about sharing the ledge" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "After encouraging and taunting failed, his parents deliberately withheld food so hunger would compel him to take his first leap.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In 'The Black Aeroplane', what does the sentence 'They looked like black mountains standing in front of me across the sky' exemplify?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simile comparing looming storm clouds to black mountains" },
            { id: "b", text: "Personification giving mountains human emotions" },
            { id: "c", text: "Pun on the word 'black'" },
            { id: "d", text: "Irony about sunny weather over France" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "The storm clouds are explicitly compared to 'black mountains' using 'like', creating a dramatic visual simile of insurmountable danger.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the pilot of the Dakota DS 088 decide to fly straight into the dangerous storm instead of turning back to Paris?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Paris Air Traffic Control ordered him not to land" },
            { id: "b", text: "His longing for home and an English breakfast with his family overrode his caution, compounded by low fuel" },
            { id: "c", text: "He wanted to test his new radar equipment inside thunderclouds" },
            { id: "d", text: "He saw the black aeroplane beckoning him before entering the storm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Eager to reach home in England for a big English breakfast and noting he lacked enough fuel to fly around the storm, he took the risky plunge.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: When the young seagull finally landed on the green sea, his legs sank deep beneath the water and he drowned.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Though his legs initially sank into the green sea, his belly touched the water and he floated effortlessly while his family praised him with scraps of dog-fish.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate comparisons between the two protagonists in 'Two Stories about Flying':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Both protagonists face a moment of terror mid-air before finding safety" },
            { id: "b", text: "The young seagull overcomes inner fear, whereas the Dakota pilot survives an external storm crisis" },
            { id: "c", text: "Family motivation plays a key role in both journeys (food from mother; family breakfast in England)" },
            { id: "d", text: "Both stories feature a mysterious pilot in a black aeroplane" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Both involve fear, flight, and family motivation; only Frederick Forsyth's 'The Black Aeroplane' features the mysterious black plane.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "How to Tell Wild Animals",
      description:
        "Poem 4 by Carolyn Wells — Humorous verse introducing dangerous wild beasts through exaggerated traits and playful poetic licence.",
      htmlContent: `
        <h2>1. Poet Style &amp; Stanza Breakdown</h2>
        <p>American writer <strong>Carolyn Wells</strong> turns a field guide to deadly wild beasts into dark, playful comedy: you can recognise each animal precisely at the moment it eats, hugs, or bites you! She deliberately twists grammar and spelling (<strong>poetic licence</strong>) so every line snaps neatly into a bouncing <span class="note-formula">ABABCC</span> rhythm.</p>

        <h2>2. Complete Creature Identification Table</h2>
        <table>
          <thead><tr><th>Wild Animal</th><th>Humorous Identification Clue</th><th>Poetic Device / Wordplay</th></tr></thead>
          <tbody>
            <tr><td><strong>Asian Lion</strong></td><td>Large tawny beast in eastern jungles that roars as you are dying</td><td>Hyperbole / Dark humour</td></tr>
            <tr><td><strong>Bengal Tiger</strong></td><td><em>"Noble wild beast"</em> with black stripes on yellow ground that eats you</td><td>Verbal Irony ("noble" predator)</td></tr>
            <tr><td><strong>Leopard</strong></td><td>Pepper-spotted hide; leaps (<em>"lept and lept"</em>) again even if you roar with pain</td><td>Poetic licence (<em>lept/lep</em> for <em>leapt/leap</em>)</td></tr>
            <tr><td><strong>Bear</strong></td><td>Hugs you very, very hard in your yard (<em>"just one more caress"</em>)</td><td>Euphemism / Irony (deadly hug = "caress")</td></tr>
            <tr><td><strong>Hyena &amp; Crocodile</strong></td><td>Hyenas come with merry smiles; Crocodiles weep (<em>"crocodile tears"</em>)</td><td>Allusion &amp; Contrast</td></tr>
            <tr><td><strong>Chameleon</strong></td><td>Small lizard-like creature with no ears or wings; if nothing is on the tree, it's a chameleon!</td><td>Paradox &amp; Camouflage humour</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices Highlight</span>
          <ul>
            <li><strong>Alliteration:</strong> <em>"<strong>r</strong>oaming <strong>r</strong>ound"</em>, <em>"<strong>l</strong>ep and <strong>l</strong>ep"</em>, <em>"<strong>h</strong>ugs you very, very <strong>h</strong>ard"</em>, <em>"<strong>h</strong>e <strong>h</strong>asn't"</em>.</li>
            <li><strong>Poetic Licence:</strong> Altering normal spelling/grammar (<em>"As soon as he has <strong>lept</strong> on you"</em>; <em>"He'll only <strong>lep</strong> and <strong>lep</strong> again"</em>) for comedic effect and rhyme.</li>
          </ul>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is the Bengal Tiger Called 'Noble'?</span>
          <p><strong>Answer:</strong> It is humorous irony: the tiger looks regal, dignified, and majestic ("noble") even as he stalks and devours a human victim.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Explain 'If There Is Nothing on the Tree, 'Tis the Chameleon You See'</span>
          <p><strong>Answer:</strong> A chameleon blends into tree bark or leaves via natural camouflage so seamlessly that the branch looks completely empty to an untrained eye.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Is the Poem Funny Despite Talking About Being Eaten?</span>
          <p><strong>Answer:</strong> Through absurd understatement (<em>"just one more caress"</em> for a crushing bear hug), cheerful rhymes, and ironic advice—telling you how to identify a killer only after it is too late!</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Spelling Traps</span>
          <p>In extract questions, recognise that <em>"lept"</em> and <em>"lep"</em> are intentional <strong>poetic licence</strong>, NOT mistakes in your exam paper!</p>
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
        {
          text: "Which rhyme scheme is followed across all six-line stanzas of 'How to Tell Wild Animals'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ABABCC" },
            { id: "b", text: "ABCABC" },
            { id: "c", text: "AABBCC" },
            { id: "d", text: "ABBAAC" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Each stanza uses ABABCC (e.g., east/advance/beast/chance/roar/dyin').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to Carolyn Wells, what humorous clue identifies the Asian Lion?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He quietly stalks you in the dark without making a sound" },
            { id: "b", text: "A large, tawny beast in the eastern jungles roars at you as you are dying" },
            { id: "c", text: "He weeps gently before pouncing on travellers" },
            { id: "d", text: "He wears black stripes on a yellow ground" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The poet jokes that if a large tawny beast in the jungles of the east roars so loudly you feel you are dying, you know it is the Asian Lion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify the literary device in the line: 'A noble wild beast greets you, / With black stripes on a yellow ground.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Irony and Euphemism/Humorous Understatement ('greets' used for attacking)" },
            { id: "b", text: "Tragic Elegy" },
            { id: "c", text: "Biblical Allusion" },
            { id: "d", text: "Apostrophe" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Calling the ferocious Bengal Tiger 'noble' and saying it 'greets' you before eating you creates playful verbal irony and dark humour.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What comedic paradox runs through every stanza of 'How to Tell Wild Animals'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The poem instructs travellers how to identify dangerous beasts—only at the cost of being eaten or hugged to death!" },
            { id: "b", text: "None of the animals mentioned actually live in forests" },
            { id: "c", text: "A novice can tame every beast by singing rhymes" },
            { id: "d", text: "The chameleon is shown to be deadlier than the Bengal Tiger" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "The comic premise is that the 'field guide' confirms an animal's identity (e.g., tiger eating you, bear crushing you, leopard leaping repeatedly) when it is already too late!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In the poem, the Bear is recognised by its extremely hard hug when you meet one in your yard.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Stanza 4 humorously states that if a creature in your yard 'hugs you very, very hard, / Be sure it is a Bear.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL animal-trait pairs accurately described in Carolyn Wells's humorous poem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bengal Tiger — black stripes on a yellow background" },
            { id: "b", text: "Leopard — hide peppered with spots; leaps again even if you roar with pain" },
            { id: "c", text: "Chameleon — small lizard-like creature with no ears and no wings, invisible on a tree" },
            { id: "d", text: "Hyena — sheds false tears while smiling sadly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Hyenas come with 'merry smiles', while crocodiles weep; options a, b, and c match the poem accurately.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Ball Poem",
      description:
        "Poem 5 by John Berryman — Learning the 'epistemology of loss', growing up, and emotional resilience when a boy loses his cherished ball.",
      htmlContent: `
        <h2>1. Poet Context &amp; Narrative Progression</h2>
        <p>In <em>The Ball Poem</em>, American poet <strong>John Berryman</strong> turns an ordinary childhood mishap into a profound coming-of-age meditation. A young boy watches his ball bounce merrily down the street and plunge straight into the dark harbour water. Paralyzed by <em>"an ultimate shaking grief"</em>, he stares down into the harbour where <em>"all his young days"</em> seem to have vanished with the ball.</p>
        <p>The observing speaker resists stepping in with a dime for a new ball—realising the child is experiencing his first real encounter with irreversible loss in a <strong>"world of possessions"</strong>, learning what it means to stand up again.</p>

        <h2>2. Symbolism &amp; Poetic Devices Table</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why 'Money Is External'</span>
          <p>A dime can purchase a shiny new rubber ball, yet money is purely external/material—it cannot buy back the specific memories, childhood innocence, and emotional bond attached to the lost ball.</p>
        </div>
        <table>
          <thead><tr><th>Device / Phrase</th><th>Meaning &amp; Effect</th></tr></thead>
          <tbody>
            <tr><td><strong>Free Verse</strong></td><td>No fixed rhyme scheme or rigid metre; mirrors natural inner reflection</td></tr>
            <tr><td><strong>Metaphor (The Ball)</strong></td><td>Represents childhood innocence, cherished possessions, and loved ones we inevitably lose</td></tr>
            <tr><td><strong>Anaphora</strong></td><td><em>"<strong>What</strong>, what is he to do... / <strong>What</strong>, what is he to do?"</em> captures stunned helplessness</td></tr>
            <tr><td><strong>Alliteration &amp; Imagery</strong></td><td><em>"<strong>b</strong>uys a <strong>b</strong>all <strong>b</strong>ack"</em>; <em>"merrily bouncing, down the street, and then / Merrily over"</em></td></tr>
            <tr><td><strong>Epistemology of Loss</strong></td><td>Understanding the true nature of loss—that everyone must learn to endure grief and move on</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Does the Poet Say 'I Would Not Intrude on Him'?</span>
          <p><strong>Answer:</strong> Offering quick sympathy or money would deprive the boy of his vital first lesson in responsibility, maturity, and standing up on his own after losing something irreplaceable.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Explain 'In a World of Possessions'</span>
          <p><strong>Answer:</strong> Modern life surrounds people with material things they buy, cling to, and inevitably lose—from toys to wealth and loved ones. Accepting loss peacefully is part of growing wise.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Does the Boy React Right After the Ball Falls in Water?</span>
          <p><strong>Answer:</strong> Overwhelmed by rigid, trembling grief, he stands rooted to the spot staring down into the harbour water, remembering all his happy childhood days tied to that ball.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Vocabulary Focus</span>
          <p>Always define <strong>epistemology</strong> accurately in board answers: from Greek <em>episteme</em> (knowledge), the <em>epistemology of loss</em> means understanding the nature and meaning of loss—how every person learns to accept and recover from it.</p>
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
        {
          text: "What does the 'epistemology of loss' refer to in the closing lines of the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Learning how to swim in a harbour" },
            { id: "b", text: "Understanding the nature of loss and learning how to stand up and move forward" },
            { id: "c", text: "Counting coins carefully before shopping" },
            { id: "d", text: "Blaming others when toys break" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Epistemology means the study/knowledge of something; the boy learns how to cope with loss as a universal human truth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does the poet choose NOT to intrude on the boy or offer him money to buy another ball?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The poet had forgotten his wallet at home" },
            { id: "b", text: "Buying a new ball would be 'worthless', robbing the boy of his first essential lesson in responsibility and coping with loss" },
            { id: "c", text: "The boy shouted rudely at the poet to go away" },
            { id: "d", text: "Balls were no longer sold in that harbour town" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "John Berryman writes 'I would not intrude on him; / A dime, another ball, is worthless' because the boy must internalise the meaning of loss himself.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What poetic device is employed in 'Merrily bouncing, down the street, and then / Merrily over — there it is in the water!'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Anaphora and Personification (repeating 'Merrily' and attributing human joy to the ball)" },
            { id: "b", text: "Oxymoron" },
            { id: "c", text: "Transferred Epithet" },
            { id: "d", text: "Pun" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Repeating 'Merrily' at the start of successive phrases is anaphora, while describing a bouncing ball as cheerful ('merrily') is personification.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does the boy stare 'All his young days into the harbour where / His ball went'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He expects a fisherman to dive and retrieve the toy immediately" },
            { id: "b", text: "The lost ball symbolises his carefree childhood and irreplaceable memories slipping away forever" },
            { id: "c", text: "He is watching passing cargo ships for entertainment" },
            { id: "d", text: "He hopes to find gold coins in the harbour water" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "The ball carries the boy's cherished childhood memories; losing it forces him to confront grief and grow into mature awareness.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In 'The Ball Poem', 'a world of possessions' refers to a materialistic world where people constantly acquire and lose things they value.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Berryman highlights that in a 'world of possessions', loss is inevitable—whether of toys, belongings, or loved ones—and everyone must learn to stand up after loss.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL lessons or themes conveyed in John Berryman's 'The Ball Poem':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Loss is an unavoidable part of growing up that everyone must learn to endure" },
            { id: "b", text: "Emotional attachment cannot be replaced merely by money" },
            { id: "c", text: "True resilience requires accepting reality and standing up again" },
            { id: "d", text: "Children should never be allowed to play near streets or harbours" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The poem is a philosophical reflection on grief, attachment, and growing up—not a traffic-safety rule against playing outside.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "From the Diary of Anne Frank",
      description:
        "Prose Ch. 4 — Anne's loneliness despite a loving family, naming her diary 'Kitty', and outwitting strict maths teacher Mr. Keesing.",
      htmlContent: `
        <h2>1. Biographical Context &amp; Why Anne Kept a Diary</h2>
        <p>Born 12 June 1929 in Frankfurt, <strong>Annelies Marie Frank</strong> fled Nazi persecution to Amsterdam at age four with father Otto, mother Edith, and elder sister Margot (born 1926). Before going into two years of hiding in the Secret Annexe, 13-year-old Anne received a red-and-white checkered diary on <strong>12 June 1942</strong>. Though surrounded by loving parents, an elder sister, and ~30 friendly acquaintances, Anne felt she had <em>no true confidant</em> with whom she could share deep thoughts—so she christened her diary <strong>"Kitty"</strong>, noting: <em>"Paper has more patience than people."</em></p>

        <h2>2. School Life &amp; Mr. Keesing's Three Essays</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Wit Turned Punishment Into Friendship</span>
          <ol>
            <li><strong>Essay 1 — "A Chatterbox":</strong> Annoyed by Anne talking constantly in maths class, old-fashioned <strong>Mr. Keesing</strong> assigned extra homework. Anne cleverly argued that talking is a student's trait, and she inherited it from her equally talkative mother!</li>
            <li><strong>Essay 2 — "An Incorrigible Chatterbox":</strong> Keesing laughed, assigned a second essay when she talked again, and Anne handed it in smoothly.</li>
            <li><strong>Essay 3 — "Quack, Quack, Quack, Said Mistress Chatterbox":</strong> Determined to outsmart Keesing's attempt to mock her, Anne accepted her friend <strong>Sanne's</strong> offer to compose it in verse—a fable about a mother duck, a father swan, and three baby ducklings bitten to death by the father for quacking too much! Keesing appreciated the joke, read it to classes, stopped punishing her, and cracked jokes himself.</li>
          </ol>
        </div>

        <table>
          <thead><tr><th>Person in Anne's Life</th><th>Key Detail from the Chapter</th></tr></thead>
          <tbody>
            <tr><td><strong>Otto Frank</strong></td><td>"The most adorable father I've ever seen"; married Edith at 36</td></tr>
            <tr><td><strong>Grandmother</strong></td><td>Fell ill in summer 1941, died in Jan 1942; Anne lit an extra birthday candle in her honour</td></tr>
            <tr><td><strong>Mrs. Kuperus</strong></td><td>Headmistress of Anne's Montessori nursery school; both wept bitterly at farewell</td></tr>
            <tr><td><strong>Mr. Keesing</strong></td><td>Old fogey maths teacher who grew fond of Anne's sparkling wit</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did Anne Say 'Paper Has More Patience Than People'?</span>
          <p><strong>Answer:</strong> Human listeners can grow impatient, distracted, or judgemental, whereas paper absorbs all secrets quietly without interrupting whenever Anne felt lonely or burdened.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Was the Whole Class 'Quaking in Its Boots'?</span>
          <p><strong>Answer:</strong> The annual teachers' meeting was deciding who would be promoted to the next form and who would be held back; half the class placed bets, and Anne worried only about Maths—noting teachers are <em>"the most unpredictable creatures on earth"</em>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — What Does the Diary Reveal About Anne's Character?</span>
          <p><strong>Answer:</strong> She was observant, emotionally honest, witty, deeply affectionate toward family/teachers, and resilient—turning strict discipline into creative triumph.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Fact Check</span>
          <p>Anne's diary was originally written in <strong>Dutch</strong> (not German or English!), and her friend who helped write the third essay in verse was <strong>Sanne</strong>.</p>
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
            { id: "b", text: "By writing a humorous poem about a father swan biting his ducklings for quacking" },
            { id: "c", text: "By scoring 100% in algebra" },
            { id: "d", text: "By sitting quietly for a month" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Assisted by Sanne, Anne turned 'Quack, Quack, Quack, Said Mistress Chatterbox' into a clever verse fable that won Mr. Keesing over.",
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
        {
          text: "Why did Anne include a brief sketch of her family before starting regular entries to 'Kitty'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To fill empty pages quickly" },
            { id: "b", text: "Because no one would understand her stories if she plunged straight into them without background" },
            { id: "c", text: "Because Mr. Keesing assigned it" },
            { id: "d", text: "To impress her sister Margot" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "She wanted 'Kitty' (and future readers) to understand her family context clearly before reading her daily feelings.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What did Anne Frank mean by her famous observation, 'Paper has more patience than people'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Books last longer in libraries than human friendships" },
            { id: "b", text: "Unlike impatient listeners, a diary absorbs every secret, mood, and confession without judgement or interruption" },
            { id: "c", text: "Paper is easier to fold than human clothes" },
            { id: "d", text: "Teachers prefer reading essays rather than listening to students" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Despite having loving family and acquaintances, Anne lacked a true confidante and found non-judgemental solace in pouring her heart onto paper.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify the literary device used in Anne's humorous poem about the three ducklings bitten to death by the father swan:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Allegory and Satire (playfully mocking Mr. Keesing's punishment without disrespect)" },
            { id: "b", text: "Blank Verse Elegy" },
            { id: "c", text: "Pathetic Fallacy" },
            { id: "d", text: "Tragic Monologue" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Anne used a witty beast allegory (father swan punishing talkative ducklings) to satirise Mr. Keesing's excessive chatterbox punishments; Mr. Keesing took the joke sportingly.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In her first essay 'A Chatterbox', how did Anne cleverly justify her habit of talking in class?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She blamed her deskmate Sanne for starting every conversation" },
            { id: "b", text: "She argued that talking is a student's trait and an inherited trait from her equally talkative mother" },
            { id: "c", text: "She claimed Maths did not require silence" },
            { id: "d", text: "She promised never to speak a single word again" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Anne wrote three witty pages arguing that talking is a student's trait and impossible to cure completely because she inherited it from her mother.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Anne Frank's elder sister Margot was born in Frankfurt in 1926, three years before Anne.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Anne notes in her family sketch that Margot was born in Frankfurt am Main in 1926, and Anne herself was born on 12 June 1929.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Anne's school life and teachers in Amsterdam:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Anne's classmates were nervous about the annual teachers' meeting deciding promotions" },
            { id: "b", text: "Anne felt uncertain only about Maths, though she was confident about other subjects" },
            { id: "c", text: "Mrs. Kuperus, the headmistress of the Montessori nursery school, wept with Anne at her farewell" },
            { id: "d", text: "Mr. Keesing failed Anne in Maths because of her chatterbox essays" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mr. Keesing actually laughed at Anne's verse, read it to other classes, and stopped giving her extra homework; a, b, and c are accurate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Amanda!",
      description:
        "Poem 6 by Robin Klein — Nagging parental control versus a child's yearning for freedom, solitude, and imaginative escape.",
      htmlContent: `
        <h2>1. Poet Context &amp; Dual-Voice Structure</h2>
        <p>Australian author <strong>Robin Klein</strong> captures the friction between rigid, image-conscious parenting and a growing girl's inner world. Structurally, odd stanzas (1, 3, 5, 7) voice a parent's sharp, rapid-fire commands, while even stanzas (2, 4, 6) appear inside <strong>parentheses</strong>—representing <strong>Amanda's silent, peaceful daydreams</strong> whenever she tunes out scolding!</p>

        <h2>2. Nagging vs. Escapism Comparison Table</h2>
        <table>
          <thead><tr><th>Parent's Commands (Spoken)</th><th>Amanda's Fantasy (Parentheses)</th><th>Core Desire</th></tr></thead>
          <tbody>
            <tr><td><em>"Don't bite your nails! Don't hunch your shoulders! Stop that slouching and sit up straight!"</em></td><td>Drifting blissfully as the sole inhabitant mermaid in a calm <strong>emerald sea</strong></td><td>Peace &amp; bodily freedom</td></tr>
            <tr><td><em>"Did you finish your homework? Tidy your room? Clean your shoes?"</em></td><td>Roaming barefoot as an <strong>orphan</strong> patterning soft dust (<em>"The silence is golden, the freedom is sweet"</em>)</td><td>Autonomy from endless chores &amp; orders</td></tr>
            <tr><td><em>"Don't eat that chocolate! Remember your acne! Will you please look at me when I'm speaking!"</em></td><td>Living tranquil life in a tower like <strong>Rapunzel</strong>—yet vowing <em>"I'll never let down my bright hair!"</em></td><td>Uninterrupted solitude</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices &amp; Irony</span>
          <ul>
            <li><strong>Allusion:</strong> References to fairy-tale <em>Rapunzel</em> and mythical <em>mermaid</em>.</li>
            <li><strong>Metaphor:</strong> <em>"Silence is golden, the freedom is sweet"</em>; <em>"emerald sea"</em> (green sea compared to gemstone).</li>
            <li><strong>Anaphora:</strong> <em>"<strong>Don't</strong> bite your nails... / <strong>Don't</strong> hunch your shoulders..."</em>.</li>
            <li><strong>Final Irony:</strong> In Stanza 7 (<em>"Stop that sulking at once... Anyone would think that I nagged at you!"</em>), the speaker worries about public reputation rather than Amanda's feelings—proving she truly IS nagging!</li>
          </ul>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Would Amanda Never Let Down Her Hair as Rapunzel?</span>
          <p><strong>Answer:</strong> In the fairy tale, Rapunzel lowered her hair to welcome a prince; Amanda treasures calm, disturbance-free solitude in the tower and wants nobody—especially nagging adults—to climb in.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does Amanda Wish She Were an Orphan?</span>
          <p><strong>Answer:</strong> She does not hate her parents; rather, constant nitpicking makes her equate having no parents with enjoying quiet peace and freedom in the streets.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Message of the Poem for Parents &amp; Educators</span>
          <p><strong>Answer:</strong> Children need gentle guidance and personal space, not relentless fault-finding over posture, nails, and chores—excessive control pushes young minds into withdrawal.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Notice the Rhyme Pattern</span>
          <p>Notice the exclamation mark in <em>"Amanda!"</em> reflects exasperated shouting, while the lack of exclamation marks in Amanda's bracketed stanzas reflects serene calm.</p>
        </div>
      `,
      questions: [
        {
          text: "Why are stanzas 2, 4, and 6 of 'Amanda!' placed inside parentheses (brackets)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They are spoken aloud by Amanda's teacher" },
            { id: "b", text: "They represent Amanda's silent inner daydreams contrasting with her parent's spoken commands" },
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
        {
          text: "Why does the speaker tell Amanda to stop eating chocolate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It is past midnight" },
            { id: "b", text: "Reminding Amanda about her acne" },
            { id: "c", text: "Because the dog ate the rest" },
            { id: "d", text: "To save it for guests" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The parent scolds: 'Don't eat that chocolate, Amanda! Remember your acne, Amanda!'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does Amanda imagine herself as an 'orphan, roaming the street' in stanza 4?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She wants to run away and become a beggar" },
            { id: "b", text: "She craves absolute silence, freedom, and relief from constant parental nagging" },
            { id: "c", text: "She dislikes wearing shoes in summer" },
            { id: "d", text: "She has lost her way home from school" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Feeling suffocated by relentless instructions, Amanda romanticises being an orphan solely because 'The silence is golden, the freedom is sweet.'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Identify the poetic device in Amanda's internal reflection: 'The silence is golden, the freedom is sweet.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metaphor (equating silence with gold and freedom with sweetness)" },
            { id: "b", text: "Simile" },
            { id: "c", text: "Onomatopoeia" },
            { id: "d", text: "Transferred Epithet" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Without using 'like' or 'as', silence is directly equated to precious gold and freedom to sweet taste—creating striking metaphors.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What irony lies in the parent's final accusation: 'Stop that sulking at once, Amanda! / Anyone would think that I nagged at you, Amanda!'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The parent had praised Amanda gently throughout the poem" },
            { id: "b", text: "The speaker worries about appearing like a nag to outsiders while having done nothing but nag Amanda in every stanza" },
            { id: "c", text: "Amanda was actually shouting loudly at her parent" },
            { id: "d", text: "The parent was speaking to Rapunzel, not Amanda" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Obsessed with social appearances, the parent denies nagging even while commanding Amanda not to sulk—highlighting deep miscommunication.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In her mermaid fantasy, Amanda imagines drifting blissfully across a stormy, turbulent black ocean.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Amanda imagines 'a languid, emerald sea, / where the sole inhabitant is me— / a mermaid, drifting blissfully.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL instructions or scoldings given to Amanda in Robin Klein's poem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Stop biting her nails and hunching her shoulders" },
            { id: "b", text: "Finish her homework, tidy her room, and clean her shoes" },
            { id: "c", text: "Look at the speaker when being spoken to and stop eating chocolate" },
            { id: "d", text: "Practise playing the violin for three hours every evening" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Nail-biting, slouching, homework/room/shoes, chocolate/acne, and sulking are all mentioned; violin practice is not in the poem.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Glimpses of India",
      description:
        "Prose Ch. 5 — Three cultural portraits: A Baker from Goa (Lucio Rodrigues), Coorg (Lokesh Abrol), and Tea from Assam (Arup Kumar Datta).",
      htmlContent: `
        <h2>1. Overview of the Three Cultural Travelogues</h2>
        <p><em>Glimpses of India</em> celebrates regional diversity across three iconic corners of India—Goa's Portuguese-influenced baking heritage, Karnataka's misty martial coffee-land of Coorg, and Assam's lush rolling tea gardens.</p>

        <h2>2. Detailed Breakdown of Parts I, II &amp; III</h2>
        <table>
          <thead><tr><th>Part &amp; Author</th><th>Key Traditions, Landmarks &amp; Facts</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>I. A Baker from Goa</strong><br>(Lucio Rodrigues)</td>
              <td>Goan village baker (<em>Pader</em>) heralded mornings with the bamboo <em>"jhang, jhang"</em> thud. Carried baskets on head; loaves for elders, <em>bread-bangles</em> for kids; sweet <em>bol</em> mandatory at marriages; sandwiches for daughter's engagement; cakes &amp; <em>bolinhas</em> at Christmas. Wore single-piece frock <em>kabai</em> (later shirt &amp; three-quarter pants); monthly accounts pencilled on wall; plump <em>"jackfruit-like"</em> build signalled prosperity!</td>
            </tr>
            <tr>
              <td><strong>II. Coorg (Kodagu)</strong><br>(Lokesh Abrol)</td>
              <td>Midway between Mysore and Mangalore; evergreen rainforests, spices, coffee plantations (best weather Sept–March). Fiercely independent <strong>Kodavus</strong>—linked to Greek (Alexander's army) or Arab origin (long black embroidered coat <em>kuppia</em> resembles Arab <em>kuffia</em>). Only Indians allowed firearms without a licence! River <strong>Kaveri</strong> originates here (home to <em>mahaseer</em> fish); General Cariappa (1st Indian Army Chief) was a Coorgi. Panoramic <strong>Brahmagiri hills</strong>, <strong>Nisargadhama</strong> island, and <strong>Bylakuppe</strong> Tibetan Buddhist settlement.</td>
            </tr>
            <tr>
              <td><strong>III. Tea from Assam</strong><br>(Arup Kumar Datta)</td>
              <td>Classmates <strong>Rajvir</strong> (passionate reader) and <strong>Pranjol</strong> (from Assam) travel by train to <strong>Dhekiabari Tea Estate</strong> managed by Pranjol's father Mr. Barua. Over 80 crore cups drunk daily worldwide! Chinese legend: Emperor's boiling water; Indian legend: Buddhist ascetic <strong>Bodhidharma</strong> cut off his eyelids so sleep wouldn't interrupt meditation—ten tea plants grew! Best tea harvested during the <strong>second-flush</strong> (May–July).</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Was the Baker Indispensable in Goan Village Life?</span>
          <p><strong>Answer:</strong> Even though Portuguese rulers left, Goan ovens stayed hot: marriage gifts were meaningless without sweet <em>bol</em>, sandwiches were essential at engagements, and cakes/bolinhas graced Christmas—making the <em>pader</em> both friend, companion, and guide.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Evidence Linking Kodavus to Arab or Greek Heritage</span>
          <p><strong>Answer:</strong> Their martial traditions and distinct religious/marriage customs point to Greek settlers from Alexander's southern march, while the waist-belted black coat (<em>kuppia</em>) closely resembles the Arab/Kurd <em>kuffia</em>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — What Impressed Mr. Barua About Rajvir?</span>
          <p><strong>Answer:</strong> Although Rajvir was visiting Assam for the first time, he had researched tea history thoroughly and correctly identified the May–July <em>second-flush</em> sprouting season yielding the finest tea.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember Exact Terms</span>
          <p>Do not confuse Goan baker's dress <strong>kabai</strong> with Coorgi coat <strong>kuppia</strong>, and note the tea-drinking date in China goes back to <strong>2700 B.C.</strong> (tea reached Europe only in the 16th century as medicine first!).</p>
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
        {
          text: "Which season in Assam is famous for producing the finest tea leaves ('second-flush')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "December to February" },
            { id: "b", text: "May to July" },
            { id: "c", text: "August to October" },
            { id: "d", text: "March to April" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Rajvir points out that the second-flush sprouting period lasts from May to July and yields the best tea.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 'A Baker from Goa', how did the baker's monthly accounts get recorded in olden days?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "In printed digital receipts" },
            { id: "b", text: "Marked with a pencil on a wall in the household and settled at month-end" },
            { id: "c", text: "Written on palm leaves and kept at the church" },
            { id: "d", text: "Bakers never collected payment from villagers" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Lucio Rodrigues writes that the baker collected his bills at the end of the month, while daily supplies were recorded in pencil on some wall.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which figure of speech is used in 'Coorg' when describing the district as 'a piece of heaven that must have drifted from the kingdom of god'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metaphor and Hyperbole praising Coorg's ethereal natural beauty" },
            { id: "b", text: "Simile using 'as'" },
            { id: "c", text: "Irony mocking heavy rainfall" },
            { id: "d", text: "Onomatopoeia" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Equating Coorg directly to a drifted 'piece of heaven' is a poetic metaphor combined with affectionate exaggeration (hyperbole).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What evidence does Lokesh Abrol cite in 'Coorg' to support the Greek or Arab origin theory of the Kodavus?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ancient Greek coins found inside Bylakuppe monastery" },
            { id: "b", text: "Distinct martial traditions, marriage customs unlike Hindu mainstream, and the embroidered black coat 'kuppia' resembling the Arab 'kuffia'" },
            { id: "c", text: "Arabic inscriptions on all Coorgi coffee estates" },
            { id: "d", text: "Written diaries left by Alexander the Great in Madikeri" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Abrol cites Alexander's army settling southwards (Greek origin) and the traditional long black coat with waist-belt 'kuppia' resembling the Arab/Kurd 'kuffia'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In 'Tea from Assam', Pranjol's father was surprised by how much homework Rajvir had already done on tea cultivation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. When Rajvir correctly identified the second-flush sprouting period (May to July), Mr. Barua remarked in surprise that Rajvir seemed to have done his homework.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL authentic cultural or geographic facts from the three parts of 'Glimpses of India':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Marriage gifts in Goa are meaningless without the sweet bread called 'bol'" },
            { id: "b", text: "The River Kaveri obtains its water from the hills and forests of Coorg, home to the Mahaseer fish" },
            { id: "c", text: "Over eighty crore cups of tea are drunk every day throughout the world according to Rajvir" },
            { id: "d", text: "Tea reached Europe in the 12th century solely as an alcoholic beverage" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Tea came to Europe only in the 16th century and was drunk more as medicine than as a beverage; statements a, b, and c are factually accurate to the chapter.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Trees",
      description:
        "Poem 7 by Adrienne Rich — Symbolic liberation of trees breaking out of glass interiors into the empty forest, paralleling women's emancipation.",
      htmlContent: `
        <h2>1. Poet Context &amp; Narrative Movement</h2>
        <p>American feminist poet <strong>Adrienne Rich</strong> stages an eerie, powerful night-time exodus: decorative potted trees trapped inside a human house wrestle all night to wrench their roots out of veranda floor cracks, strain their stiff twigs toward the glass roof, and march outside into the forest—which had stood <em>"empty all these nights"</em> without birds, insects, or forest shade.</p>
        <p>Meanwhile, the speaker sits indoors writing long letters, barely mentioning this quiet revolution, while the scent of leaves and lichen drifts into her rooms like voices. By morning, the glass shatters and the trees stumble forward into the night, breaking the full moon like a shattered mirror in the oak's crown.</p>

        <h2>2. Extended Metaphor &amp; Poetic Devices Table</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Layers of Meaning (Nature &amp; Feminism)</span>
          <ul>
            <li><strong>Ecological Meaning:</strong> Humans trap wild trees indoors for vanity while depleting natural forests; nature inevitably reclaims its freedom.</li>
            <li><strong>Feminist Meaning:</strong> Potted trees symbolise women confined inside domestic "four walls" for ornament—struggling silently until they shatter the glass ceiling and claim equal space in the open world.</li>
          </ul>
        </div>
        <table>
          <thead><tr><th>Poetic Device</th><th>Textual Example</th><th>Significance</th></tr></thead>
          <tbody>
            <tr><td><strong>Simile</strong></td><td><em>"like newly discharged patients / half-dazed, moving to the clinic doors"</em>; <em>"moon is broken like a mirror"</em></td><td>Captures cramped recovery and shattered reflection through tall oak crowns</td></tr>
            <tr><td><strong>Personification</strong></td><td>Roots <em>"work"</em> to disengage; leaves <em>"strain"</em>; boughs <em>"shuffling"</em>; winds <em>"rush to meet them"</em></td><td>Gives urgent human agency to trapped nature</td></tr>
            <tr><td><strong>Imagery</strong></td><td>Cracks in veranda floor, smell of leaves &amp; lichen, shattered glass</td><td>Appeals to sight, sound, and smell simultaneously</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Was the Forest 'Empty' at the Start of the Poem?</span>
          <p><strong>Answer:</strong> Deprived of real trees (which humans uprooted or confined indoors), the forest had no branches for birds to sit on, no hiding spots for insects, and no foliage where the sun could bury its rays in shadow.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does the Poet Barely Mention the Trees' Departure in Her Letters?</span>
          <p><strong>Answer:</strong> Society (even thoughtful observers) often overlooks or stays silent about quiet social transformations happening right before its eyes until the final breakthrough shatters convention.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Explain 'The Moon Is Broken Like a Mirror'</span>
          <p><strong>Answer:</strong> Once the trees reach open ground, the dense branches and crown of the tallest oak cut across the full moon's disc, making its light flash in fragments like shattered mirror pieces.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch the Tone Shift</span>
          <p>Notice the poem's ending is triumphant yet urgent: the winds literally <em>"rush to meet them"</em> outdoors—nature welcomes back what belonged to it.</p>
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
        {
          text: "What flashes like pieces of a broken mirror in the crown of the tallest oak at the end of the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Raindrops" },
            { id: "b", text: "The moon" },
            { id: "c", text: "Fireflies" },
            { id: "d", text: "Streetlights" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poet writes: 'The moon is broken like a mirror, / its pieces flash now in the crown / of the tallest oak.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Read the extract: 'All night the roots work / to disengage themselves from the cracks / in the veranda floor.' What does this imagery convey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Houseplants are damaging expensive marble tiles unnecessarily" },
            { id: "b", text: "A determined, silent struggle to break free from artificial confinement toward natural freedom" },
            { id: "c", text: "Gardeners forgot to water the veranda overnight" },
            { id: "d", text: "The house is being demolished by storm winds" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The roots working quietly all night to pull free from veranda cracks symbolises persistent, collective effort toward liberation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Identify the poetic device in Adrienne Rich's lines: 'like newly discharged patients / half-dazed, moving / to the clinic doors.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simile comparing cramped boughs shuffling under the roof to recovering hospital patients" },
            { id: "b", text: "Metaphor equating the forest with a pharmacy" },
            { id: "c", text: "Oxymoron" },
            { id: "d", text: "Anaphora" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Using 'like', Rich creates a memorable simile comparing weakened, confined branches stumbling out into freedom to dazed patients leaving a clinic.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does the speaker say 'scarcely mention / the departure of the forest from the house' while writing long letters indoors?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She is asleep and unaware that any trees are moving" },
            { id: "b", text: "Society often ignores or chooses not to acknowledge quiet revolutionary changes happening right before its eyes" },
            { id: "c", text: "She ran out of ink before finishing her letters" },
            { id: "d", text: "The trees asked her to keep their departure a secret" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Writing long letters yet scarcely mentioning the forest's departure underscores human indifference or reluctance to confront radical liberation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: While the trees are trapped inside the house, the forest outside is described as full of shade for birds and insects.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Stanza 1 describes the forest as 'empty all these days / where no bird could sit / no insect hide / no sun bury its feet in shadow.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sensory details present in the closing stanza of 'The Trees':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The smell of leaves and lichen reaching like a voice into the rooms" },
            { id: "b", text: "Whispers inside the poet's head that will be silent tomorrow" },
            { id: "c", text: "Winds rushing forward to meet the stumbling trees" },
            { id: "d", text: "Heavy snowfall burying the veranda steps" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The scent of leaves/lichen, whispers in the head, and rushing winds appear in the closing stanzas; snowfall is absent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Mijbil the Otter",
      description:
        "Prose Ch. 6 by Gavin Maxwell — Adopting a playful Iraqi marsh otter, flying to London, and Londoners' hilarious guesses.",
      htmlContent: `
        <h2>1. Author Context &amp; Adoption in Basra</h2>
        <p>Heartbroken after his pet dog Jonnie died, Scottish naturalist <strong>Gavin Maxwell</strong> resolved to keep an otter at his coastal Highland home, <strong>Camusfearna</strong>. While visiting southern Iraq in 1956, he received a sack at the Consulate-General in <strong>Basra</strong> from two Arabs with a note: <em>"Here is your otter..."</em> Out stepped a tiny, dragon-like creature coated in symmetric pointed mud scales hiding soft chocolate-brown velvet fur beneath. Wait—zoologists later discovered this smooth-coated otter race was completely new to science and named it <strong><em>Lutrogale perspicillata maxwelli</em></strong> (Maxwell's otter)!</p>

        <h2>2. Mijbil's Habits, Flight Crisis &amp; London Life</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Characteristic Quirks of Mijbil</span>
          <ul>
            <li><strong>Obsession with Moving Water:</strong> Mijbil plunged ecstatically into the bathtub, splashing endlessly—believing stagnant water was useless and had to be kept moving; he even learned to turn the bathroom chromium tap himself!</li>
            <li><strong>Invented Games:</strong> Juggling marbles on his flat belly while lying on his back; rolling a <strong>ping-pong ball</strong> down the slanted lid of a damaged suitcase and dashing to ambush it.</li>
            <li><strong>Compulsive Walk Ritual:</strong> Outside a London primary school, he insisted on galloping the full 30-yard length of a 2-foot-high wall every day, distracting both students and teachers.</li>
          </ul>
        </div>
        <p><strong>The Plane Journey:</strong> Because British airlines refused animals, Maxwell flew to Paris then London, packing Mijbil into an 18-inch-square box. Mijbil tore the metal lining, hurt himself, and during the flight bolted down the aisle—sparking shrieks of <em>"A rat! A rat!"</em> A compassionate air hostess—whom Maxwell called <em>"the very queen of her kind"</em>—calmly let Mijbil ride safely on Maxwell's knee.</p>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did Maxwell Call the Air Hostess 'The Very Queen of Her Kind'?</span>
          <p><strong>Answer:</strong> Instead of panicking or scolding Maxwell when Mijbil broke out of his box and frightened passengers, she responded with rare warmth, composure, and kindness, permitting Mijbil on Maxwell's knee.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Funny Guesses Made by Londoners</span>
          <p><strong>Answer:</strong> Otters were unfamiliar in London, so passers-by guessed Mijbil was a baby seal, squirrel, walrus, hippo, beaver, bear cub, leopard (one with spots), or brontosaur—culminating in a labourer dropping his tools to stare: <em>"Here, Mister — what is that supposed to be?"</em></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Did Mijbil Adapt Emotionally to Maxwell?</span>
          <p><strong>Answer:</strong> Aloof and indifferent for the first 24 hours, by the second night Mijbil crept onto Maxwell's bed and slept in the crook of his knees—bonding deeply and responding when called by name.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Facts to Retain</span>
          <p>Maxwell's earlier dog was <strong>Jonnie</strong>; the Iraqi marshes where otters abound are near <strong>Tigris</strong>; and Maxwell's otter scientific name is <strong><em>Lutrogale perspicillata maxwelli</em></strong>.</p>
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
        {
          text: "Select ALL true details about Mijbil's behaviour with water and toys:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He loved splashing and keeping water constantly moving" },
            { id: "b", text: "He learned to turn on the bathroom chromium tap himself" },
            { id: "c", text: "He could juggle marbles on his flat belly without dropping them" },
            { id: "d", text: "He was terrified of water and refused baths" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Otters love water; Mijbil turned taps himself, splashed vigorously, and juggled marbles on his belly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Mijbil react during his first twenty-four hours with Gavin Maxwell compared to his behaviour on the second day?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He stayed aloof and indifferent at first, sleeping far from the bed, then came onto the bed and nuzzled Maxwell's knees" },
            { id: "b", text: "He bit Maxwell fiercely on day one and refused to eat for a week" },
            { id: "c", text: "He immediately swam across the Tigris River and vanished" },
            { id: "d", text: "He slept inside the bathroom pipes for five days" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Initially Mijbil was 'neither hostile nor friendly; he was simply aloof and indifferent', sleeping on the floor before bonding closely on the second night.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the London street, Londoners guessed Mijbil was all sorts of creatures EXCEPT an otter. What does Maxwell's phrase 'compulsive habits' describe?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mijbil's obsession with chewing shoes" },
            { id: "b", text: "Playful rituals like galloping along the two-foot low wall of a primary school opposite Maxwell's flat" },
            { id: "c", text: "Barking at passing taxis every morning" },
            { id: "d", text: "Stealing marbles from schoolchildren" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Just as children touch every lamp-post or square on pavements, Mijbil compulsively tugged Maxwell to the 30-yard low school wall to gallop along it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What crisis occurred inside the British airline flight from Basra to London, and how was it resolved?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mijbil chewed through the pilot's seat belt; the plane made an emergency landing" },
            { id: "b", text: "Mijbil escaped his box and caused panic down the aisle ('A rat! A rat!'); the sympathetic air hostess helped return him to Maxwell's knee" },
            { id: "c", text: "The baggage handlers lost Mijbil's crate in Cairo" },
            { id: "d", text: "Mijbil remained silent inside the box throughout the journey" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "After shredding the box lining and escaping mid-flight, Mijbil triggered screams among passengers until the kind air hostess helped Maxwell retrieve him.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: When Maxwell took Mijbil to the bathroom for the first time, the otter splashed joyfully for half an hour and soon learned to turn the tap on by himself.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Mijbil went wild with joy in the bathtub, plunging and rolling, and two days later fumbled at the chromium tap with his paws until water flowed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL wild guesses made by Londoners when they saw Mijbil on a lead:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A baby seal or a squirrel" },
            { id: "b", text: "A walrus, a hippo, or a beaver" },
            { id: "c", text: "A bear cub, a leopard, or a brontosaur" },
            { id: "d", text: "A Bengal tiger or a giant flamingo" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Maxwell lists baby seal, squirrel, walrus, hippo, beaver, bear cub, leopard, and even brontosaur—a testament to how unfamiliar otters were in London.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fog",
      description:
        "Poem 8 by Carl Sandburg — Six-line imagist poem comparing creeping coastal fog to a quiet, watchful cat.",
      htmlContent: `
        <h2>1. Poet Context &amp; Full Poem Analysis</h2>
        <p>Pulitzer Prize-winning American poet <strong>Carl Sandburg</strong> captures Chicago/harbour fog in a miniature six-line free-verse portrait resembling a Japanese <em>haiku</em> in spirit: <em>"The fog comes / on little cat feet. / It sits looking / over harbour and city / on silent haunches / and then moves on."</em></p>

        <h2>2. Extended Metaphor &amp; Imagery Breakdown</h2>
        <table>
          <thead><tr><th>Fog Behaviour</th><th>Cat Behaviour (Metaphor)</th><th>Effect on Reader</th></tr></thead>
          <tbody>
            <tr><td>Drifts in softly without sound</td><td>Arrives <em>"on little cat feet"</em></td><td>Creates gentle stealth and mystery</td></tr>
            <tr><td>Blankets docks and rooftops calmly</td><td><em>"Sits looking... on silent haunches"</em></td><td>Shows quiet watchfulness and stillness</td></tr>
            <tr><td>Clears out unpredictably</td><td><em>"and then moves on"</em></td><td>Highlights nature's fleeting, independent rhythm</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices</span>
          <ul>
            <li><strong>Extended Metaphor:</strong> The entire poem sustains a single comparison between fog and a cat without using <em>"like"</em> or <em>"as"</em>.</li>
            <li><strong>Personification &amp; Transferred Epithet:</strong> Fog <em>"sits looking"</em> with <em>"silent haunches"</em> (silence transferred from the fog/cat to its sitting posture).</li>
            <li><strong>Free Verse &amp; Enjambment:</strong> Unrhymed, flowing softly across line breaks to mirror drifting mist.</li>
          </ul>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — List Three Parallels Between Fog and a Cat</span>
          <p><strong>Answer:</strong> (1) Both arrive silently and unexpectedly without warning; (2) Both sit still observing everything quietly from a height; (3) Neither stays permanently—both slip away mysteriously.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Compare Fog to a Cat Rather Than a Dog or Storm?</span>
          <p><strong>Answer:</strong> Dogs bark and storms thunder loudly, whereas cats move softly on padded paws and watch calmly—perfectly matching fog's quiet, misty, detached presence.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Visual Imagery in 'Over Harbour and City'</span>
          <p><strong>Answer:</strong> Readers instantly picture thick white mist curling over ships, docks, and tall city buildings like a cat surveying territory below.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Metaphor vs. Simile</span>
          <p><em>"on little cat feet"</em> is a <strong>metaphor</strong> (NOT a simile, since neither "like" nor "as" is used!). Also remember the poem has <strong>no rhyme scheme</strong> (Free Verse).</p>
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
        {
          text: "Which figure of speech is sustained throughout the six lines of 'Fog' without using 'like' or 'as'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simile" },
            { id: "b", text: "Extended Metaphor" },
            { id: "c", text: "Oxymoron" },
            { id: "d", text: "Allusion" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sandburg sustains an extended metaphor comparing fog directly to a quiet cat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the verb 'comes' followed by 'sits looking / over harbour and city' suggest about the fog's arrival and presence?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The fog arrives violently with thunder and lightning" },
            { id: "b", text: "The fog arrives silently and watches calmly like an unbothered, watchful cat before departing" },
            { id: "c", text: "The fog permanently stays over the city all year" },
            { id: "d", text: "The fog is chased away by harbour sirens" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Sandburg captures the stealthy, quiet arrival, temporary pause, and mysterious departure of fog through the calm posture of a cat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does Carl Sandburg create a visual image of a cat without naming a single physical body part other than 'little cat feet' and 'silent haunches'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Through an extended metaphor and personified/zoomorphic action verbs ('comes', 'sits looking', 'moves on')" },
            { id: "b", text: "Through noisy onomatopoeia like 'meow' and 'purr'" },
            { id: "c", text: "Through heroic couplets in iambic pentameter" },
            { id: "d", text: "Through a dialogue between a sailor and a cat" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "The poem relies on a spare, Imagist extended metaphor and quiet verbs of movement and observation to evoke feline grace.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which literary movement's influence—characterised by brevity, free verse, and a single sharp visual image—is evident in Sandburg's 'Fog'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Imagism / Modernist Free Verse" },
            { id: "b", text: "Neoclassical Epic" },
            { id: "c", text: "Medieval Ballad" },
            { id: "d", text: "Elizabethan Drama" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "At just 6 lines and 21 words in free verse, 'Fog' exemplifies Modernist Imagism—capturing an ordinary natural phenomenon in a crisp, memorable picture.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Sandburg's 'Fog' contains enjambment, as sentences flow across line breaks without punctuation until lines 2 and 6.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Lines like 'It sits looking / over harbour and city / on silent haunches / and then moves on.' flow smoothly via enjambment.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL poetic features accurately associated with Carl Sandburg's 'Fog':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Free verse with no rhyme scheme or fixed meter" },
            { id: "b", text: "Extended metaphor comparing fog to a stealthy little cat" },
            { id: "c", text: "Quiet, contemplative tone reflecting nature's cycles" },
            { id: "d", text: "Three long stanzas warning sailors about shipwrecks" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The poem has only 6 lines (not three long stanzas) and contains no warning about shipwrecks; a, b, and c accurately describe it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Madam Rides the Bus",
      description:
        "Prose Ch. 7 by Vallikkannan — Eight-year-old Valli's meticulous planning, pride, wonder, and sobering first encounter with death.",
      htmlContent: `
        <h2>1. Story Summary &amp; Valli's Character</h2>
        <p>Translated from Tamil (<em>Vallikkannan</em>), this charming yet poignant story follows eight-year-old <strong>Valliammai ("Valli")</strong>, who has no playmates her age and spends hours in her front doorway watching her street. Her overwhelming ambition becomes riding the hourly bus from her village to the nearest town (<strong>6 miles away</strong>, <strong>45 minutes</strong> each way, <strong>30 paise</strong> single fare).</p>
        <p>Over months, Valli resists peppermints, toys, balloons, and even the merry-go-round at the village fair until she saves <strong>60 paise</strong>. Slipping out during her mother's afternoon nap (<strong>1:00 to 4:00 PM</strong>), she boards the sleek green-and-white bus alone, fiercely asserting her independence whenever the jolly conductor calls her <em>"Madam"</em> or an elderly passenger treats her like a baby.</p>

        <h2>2. Emotional Journey: Joy to Maturity</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Turning Point — The Young Cow</span>
          <ul>
            <li><strong>Onward Trip:</strong> Valli claps and laughs until tears roll down her cheeks watching a playful young cow gallop with tail high straight in front of the honking bus!</li>
            <li><strong>Return Trip:</strong> Seeing that <strong>exact same cow lying dead</strong> in a pool of blood by the roadside drains all joy out of Valli; she sits glued silently to her seat, confronting the mystery of life and death for the first time.</li>
          </ul>
        </div>
        <table>
          <thead><tr><th>Journey Detail</th><th>Exact Fact from Text</th></tr></thead>
          <tbody>
            <tr><td><strong>One-way distance &amp; time</strong></td><td>6 miles; 45 minutes</td></tr>
            <tr><td><strong>Round-trip total saved</strong></td><td>60 paise (30 paise each way)</td></tr>
            <tr><td><strong>Timing of Valli's excursion</strong></td><td>1:00 PM bus, reaching town at 1:45 PM, returning home before 4:00 PM</td></tr>
            <tr><td><strong>Town excursion</strong></td><td>Stays inside the bus at town; refuses conductor's free cold drink out of pride &amp; caution</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did Valli Gather Information Without Raising Suspicion?</span>
          <p><strong>Answer:</strong> She listened attentively to neighbours and regular commuters, dropping casual, discreet questions over days until she knew every detail—distance, fare, and timings—to plan her secret trip accurately.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Valli Refuse to Get Down in Town or Accept a Cold Drink?</span>
          <p><strong>Answer:</strong> She was both afraid of getting lost alone in a crowded town and fiercely self-respecting—having budgeted strictly 30 paise for her return ticket, she refused charity from a stranger.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Did She Smile Privately at Her Mother &amp; Aunt's Conversation?</span>
          <p><strong>Answer:</strong> Her mother remarked how impossible it is to know everything happening in the world outside, and Valli smiled knowingly—delighted by her secret adventure that neither woman suspected.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember Exact Numbers</span>
          <p>Valli is <strong>8 years old</strong>, the fare is <strong>30 paise one-way (60 paise total)</strong>, distance is <strong>6 miles</strong>, and travel time is <strong>45 minutes</strong> each way.</p>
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
        {
          text: "Why did Valli dislike the elderly woman who sat next to her on the bus?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The woman took Valli's window seat" },
            { id: "b", text: "She found the woman repulsive (huge ear holes, ugly earrings, chewing betel) and disliked being lectured as a child" },
            { id: "c", text: "The woman complained to Valli's mother" },
            { id: "d", text: "The woman stole Valli's 30 paise" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Valli felt annoyed at the woman's appearance, betel juice near spilling, and patronising tone.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What was Valli's favourite pastime before she took her bus ride, and what did it reveal about her?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Playing hopscotch with neighbourhood girls; it showed she loved noisy games" },
            { id: "b", text: "Standing in the front doorway watching the street; it showed her keen curiosity and observant independence" },
            { id: "c", text: "Reading travel magazines in the village library" },
            { id: "d", text: "Helping her mother wash clothes all afternoon" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Having no playmates of her own age on her street, eight-year-old Valli watched the bustling street and especially the hourly bus, sparking her big dream.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Valli insist, 'There's nobody here who's a child' when the conductor and elderly man called her 'child'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She was actually sixteen years old" },
            { id: "b", text: "She was fiercely proud of paying full fare and planning the trip independently like an adult" },
            { id: "c", text: "She wanted to frighten the bus conductor" },
            { id: "d", text: "She disliked sitting near adults on buses" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Valli took great pride in her self-reliance—having saved thirty paise each way and boarded alone—and resented being patronised as a helpless child.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What deeper philosophical lesson does Valli experience through the contrast between the lively cow on the onward trip and the dead cow on the return trip?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Buses should drive faster on village roads" },
            { id: "b", text: "She encounters the fragility of life and the suddenness of death for the first time, tempering her childlike euphoria" },
            { id: "c", text: "Cows should never be allowed near markets" },
            { id: "d", text: "Travelling to towns is always boring" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Seeing the once-lovable, racing cow lying dead in a pool of blood sobers Valli instantly, marking a poignant step toward emotional maturity.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Valli had to slip away secretly during her mother's afternoon nap between roughly one and four o'clock to make the round trip.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Valli carefully calculated that a 45-minute ride each way (1:00 p.m. to 2:45 p.m.) fit neatly within her mother's afternoon nap window.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sacrifices or careful preparations Valli made to fulfil her bus-ride dream:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Resisted buying peppermints, toys, and balloons over months to save stray coins" },
            { id: "b", text: "Suppressed the strong temptation to ride the merry-go-round at the village fair" },
            { id: "c", text: "Gathered exact fare and travel-time details discreetly from regular passengers" },
            { id: "d", text: "Borrowed twenty paise from her aunt before boarding" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Valli saved every single paisa herself by resisting treats and the merry-go-round and quietly gathered schedule details; she did not borrow money.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Tale of Custard the Dragon",
      description:
        "Poem 9 by Ogden Nash — Humorous ballad proving real courage shows in crisis, not empty boasting.",
      htmlContent: `
        <h2>1. Poet Context &amp; Ballad Cast</h2>
        <p>American humorist <strong>Ogden Nash</strong> spins a lively narrative <strong>ballad</strong> set in a little white house where <strong>Belinda</strong> lives with four pets and a little red wagon:</p>
        <table>
          <thead><tr><th>Character</th><th>Boastful Claim</th><th>Reaction When Pirate Attacks</th></tr></thead>
          <tbody>
            <tr><td><strong>Belinda</strong></td><td><em>"As brave as a barrel full of bears"</em></td><td>Turned pale and cried <em>"Help! Help!"</em></td></tr>
            <tr><td><strong>Ink (black kitten) &amp; Blink (grey mouse)</strong></td><td>Could chase lions down the stairs</td><td>Ink trickled to the bottom of the house; Blink bolted into a mousehole</td></tr>
            <tr><td><strong>Mustard (yellow dog)</strong></td><td><em>"As brave as a tiger in a rage"</em></td><td>Fled with a terrified yelp</td></tr>
            <tr><td><strong>Custard (the dragon)</strong></td><td>Tickled unmercifully as "Percival"; always cried for a <em>"nice safe cage"</em></td><td>Snorted like an engine, clashed his iron tail, charged like a robin at a worm, and <strong>gobbled the pirate whole</strong>!</td></tr>
          </tbody>
        </table>

        <h2>2. Poetic Devices &amp; Comic Craft</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Signatures of Ogden Nash's Style</span>
          <ul>
            <li><strong>Rhyme Scheme:</strong> <span class="note-formula">AABB</span> (ballad quatrains).</li>
            <li><strong>Poetic Licence:</strong> Playful coined words <em>"realio, trulio"</em> (really, truly) and <em>"winda"</em> (window, rhyming with Belinda).</li>
            <li><strong>Similes:</strong> <em>"mouth like a fireplace"</em>, <em>"snorting like an engine"</em>, <em>"went at the pirate like a robin at a worm"</em>.</li>
            <li><strong>Allusion &amp; Onomatopoeia:</strong> Calling Custard <em>"Percival"</em> (mocking King Arthur's legendary knight); <em>"clatter and a clank and a jangling squirm"</em>, <em>"giggled"</em>, <em>"weeck"</em>.</li>
          </ul>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did the Pirate Look and Arm Himself?</span>
          <p><strong>Answer:</strong> He carried a pistol in each hand (left and right), gripped a bright cutlass between his teeth, had a black beard and one wooden leg—clearly intending harm.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did the Other Pets Resume Boasting After the Rescue?</span>
          <p><strong>Answer:</strong> Embarrassed by their cowardice, Mustard claimed he'd have been twice as brave if not "flustered", while Ink and Blink insisted they'd have been three times as brave—satirising shameless braggarts! Custard humbly agreed and went back to asking for his safe cage.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Central Message of the Ballad</span>
          <p><strong>Answer:</strong> Quiet caution is not cowardice, and loud boasting is not courage—true heroism reveals itself naturally during real danger without seeking applause.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch the Irony</span>
          <p>Custard asks for a nice safe cage <em>even after</em> saving everyone—showing genuine humility, not vanity.</p>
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
        {
          text: "Which knight's name did Ink, Blink, and Mustard use sarcastically to mock Custard?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lancelot" },
            { id: "b", text: "Percival" },
            { id: "c", text: "Galahad" },
            { id: "d", text: "Robin Hood" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "They sat in the red wagon and 'rudely called him Percival', mocking King Arthur's famously brave knight.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Read the extract: 'Mouth like a fireplace, chimney for a nose, / And realio, trulio daggers on his toes.' What do these images highlight about Custard?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He was a tiny, harmless toy dragon" },
            { id: "b", text: "He possessed fearsome physical weaponry—yet ironically desired only a 'nice safe cage'" },
            { id: "c", text: "He worked as a blacksmith in Belinda's white house" },
            { id: "d", text: "He suffered from a winter cold" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Ogden Nash pairs terrifying dragon anatomy (spikes, scales, fireplace mouth, dagger toes) with timid humility, setting up the ironic reversal when danger strikes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Identify TWO poetic devices in the line: 'Belinda was as brave as a barrel full of bears, / And Ink and Blink chased lions down the stairs.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simile + Alliteration + Hyperbole" },
            { id: "b", text: "Oxymoron + Pathetic Fallacy" },
            { id: "c", text: "Transferred Epithet + Apostrophe" },
            { id: "d", text: "Blank Verse + Paradox" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "'As brave as a barrel full of bears' uses a simile with 'b' alliteration, while a tiny kitten and mouse chasing lions is comical hyperbole.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Why did Mustard, Ink, and Blink make excuses after Custard ate the pirate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They were injured by the pirate's bullets and needed rest" },
            { id: "b", text: "Exposed as boastful cowards who fled in crisis, they tried to save face by claiming they had been 'flustered' or would have been braver" },
            { id: "c", text: "They wanted Custard to share the pirate's treasure" },
            { id: "d", text: "They had gone out to call the police" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Mustard claimed he'd have been twice as brave if not flustered, and Ink/Blink said they'd have been three times as brave—hilariously exposing empty boasting.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: After defeating the pirate, Custard boasted loudly that he was the bravest hero in the white house.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Humorous and modest to the end, Custard simply agreed that everybody else was braver than him and went back to crying for a nice safe cage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL features of Ogden Nash's comic style in 'The Tale of Custard the Dragon':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Playful invented spellings ('realio, trulio', 'winda', 'gyrate') for rhyme and humour" },
            { id: "b", text: "AABB rhyming couplets arranged in four-line stanzas (ballad rhythm)" },
            { id: "c", text: "Sharp contrast between loud bravado and genuine courage under pressure" },
            { id: "d", text: "Sombre elegiac tone mourning Belinda's lost pets" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Poetic licence spellings, AABB ballad stanzas, and satirising fake bravery are hallmarks of the poem; all pets survive unharmed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Sermon at Benares",
      description:
        "Prose Ch. 8 by Betty Renshaw — Gautama Buddha's enlightenment, Kisa Gotami's grief, and the parable of mustard seeds.",
      htmlContent: `
        <h2>1. Life of Siddhartha Gautama (563–483 BCE)</h2>
        <p>Born a prince in northern India as <strong>Siddhartha Gautama</strong>, he was shielded from sorrow, sent away at twelve for schooling in Hindu sacred scriptures, returned at sixteen to marry a princess, and lived in royalty for ten years with his son. Around age <strong>twenty-five</strong>, while hunting, he encountered four transformative sights: a <strong>sick man</strong>, an <strong>aged man</strong>, a <strong>funeral procession</strong>, and a <strong>monk begging for alms</strong>.</p>
        <p>Renouncing the palace in search of enlightenment over human suffering, he wandered for seven years before sitting beneath a <strong>peepal tree</strong> until awakening—renaming it the <strong>Bodhi Tree (Tree of Wisdom)</strong>. He preached his first sermon at the sacred city of <strong>Benares (Varanasi)</strong> by the River Ganges.</p>

        <h2>2. Kisa Gotami &amp; the Mustard Seed Lesson</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Selfish Grief to Universal Wisdom</span>
          <p>When her only son died, grief-crazed <strong>Kisa Gotami</strong> carried his body door-to-door begging for medicine. A kind man sent her to Sakyamuni (Buddha), who gently asked for a <strong>handful of mustard seeds from a house where no child, husband, parent, or friend had ever died</strong>. Finding mustard seeds everywhere yet zero death-free homes, she sat watching city lights flicker out into darkness—realising <strong>death is universal</strong> and selfish grief only deepens suffering.</p>
        </div>
        <table>
          <thead><tr><th>Buddha's Metaphor</th><th>Philosophical Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>Ripe fruits</strong></td><td>Constantly in danger of falling &rarr; mortals live under constant shadow of death</td></tr>
            <tr><td><strong>Earthen vessels</strong></td><td>Made by a potter and destined to break &rarr; every human life ends eventually</td></tr>
            <tr><td><strong>Flickering city lights</strong></td><td>Blaze briefly, then extinguish &rarr; life flickers before darkness falls</td></tr>
            <tr><td><strong>Arrow of lamentation</strong></td><td>Only he who draws out this arrow of grief attains peace of mind</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did Buddha Ask Specifically for Mustard Seeds?</span>
          <p><strong>Answer:</strong> Mustard seeds are an ordinary household staple found in every village kitchen—ensuring Kisa Gotami wouldn't fail due to rarity of seeds, so she would discover on her own that death touches every family.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — How Can One Attain True Peace According to Buddha?</span>
          <p><strong>Answer:</strong> Neither weeping nor grieving can revive the dead; instead, it weakens the body and deepens pain. One must draw out the arrow of lamentation, overcome sorrow, and accept mortality calmly.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — What Did Kisa Gotami Realise Watching the City Lights?</span>
          <p><strong>Answer:</strong> Just as lights flared briefly and went out leaving universal darkness, human lives too flicker briefly—making her realise how selfish she had been in her private grief.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Detail</span>
          <p>Note carefully: Buddha did NOT say grief makes life worthless; he taught that <em>"surrendering all selfishness"</em> leads one along the path to <strong>immortality</strong> (spiritual peace) because death is common to all mortals.</p>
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
        {
          text: "Select ALL metaphors used by Buddha in his sermon to explain the inevitability of death:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ripe fruits constantly in danger of falling" },
            { id: "b", text: "Earthen vessels made by a potter that must eventually break" },
            { id: "c", text: "Oxen led to slaughter" },
            { id: "d", text: "Unbreakable diamond crowns" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Buddha compares mortal lives to ripe fruits, earthen vessels, and an ox led to slaughter—all bound to end.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What transformed Prince Siddhartha Gautama's sheltered life at the age of twenty-five?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Losing a royal war against a neighbouring kingdom" },
            { id: "b", text: "Encountering four sights of suffering and renunciation: a sick man, an aged man, a funeral procession, and a begging monk" },
            { id: "c", text: "A famine that struck Kapilavastu" },
            { id: "d", text: "Reading an ancient palm-leaf manuscript on astronomy" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Previously shielded from sorrow, Siddhartha chanced upon sickness, old age, death, and an ascetic monk while hunting, prompting him to seek enlightenment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the phrase 'an arrow of lamentation' signify in Buddha's sermon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A metaphor for piercing grief and sorrow that must be drawn out to attain peace of mind" },
            { id: "b", text: "A literal weapon used by warriors in Benares" },
            { id: "c", text: "A directional signpost leading to the River Ganges" },
            { id: "d", text: "A musical instrument played during funerals" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Buddha teaches that whoever draws out 'the arrow of lamentation, and complaint, and grief' becomes composed and free from sorrow.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Kisa Gotami watch the city lights flicker up and extinguish in the darkness after failing to find a death-free house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She was waiting for a storm to cool the night air" },
            { id: "b", text: "The flickering lights symbolised human lives—flaring briefly before inevitably going out in the universal cycle of mortality" },
            { id: "c", text: "She wanted to locate her neighbour's lamp" },
            { id: "d", text: "She was angry at the villagers for shutting their doors" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Watching lights flare and go out led Kisa Gotami to realise her selfishness in grief: death is common to all, and peace comes by surrendering selfish attachment.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Buddha wandered for seven years after leaving his palace before sitting under a peepal tree where he gained enlightenment after seven days.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. The text records that he wandered for seven years and sat under the Bodhi (peepal) tree for seven days until enlightenment arrived.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL core teachings of Gautama Buddha presented in 'The Sermon at Benares':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Neither father nor kinsmen can save a mortal when led out like an ox for slaughter" },
            { id: "b", text: "Grieving excessively makes the body pale and sick without restoring the dead" },
            { id: "c", text: "He who conquers all sorrow and attachment becomes truly blessed and peaceful" },
            { id: "d", text: "Mustard seeds from a prosperous household can literally revive the dead" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The mustard seed task was a compassionate pedagogical method to help Kisa Gotami discover the universality of death herself; a, b, and c are Buddha's actual teachings.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "For Anne Gregory",
      description:
        "Poem 10 by W.B. Yeats — Outer physical beauty ('yellow hair') versus loving someone unconditionally for their inner soul.",
      htmlContent: `
        <h2>1. Poet Context &amp; Dialogue Stanzas</h2>
        <p>Irish Nobel laureate <strong>William Butler Yeats</strong> crafts a lyrical debate between a young man (the speaker) and <strong>Anne Gregory</strong> over whether human love can ever rise above physical appearance:</p>
        <ul>
          <li><strong>Stanza 1 (Speaker):</strong> Warns that no young man thrown into despair by Anne's <em>"great honey-coloured ramparts at your ear"</em> can truly love her for herself alone rather than her dazzling golden hair.</li>
          <li><strong>Stanza 2 (Anne Gregory):</strong> Boldly replies she can apply hair-dye—turning her hair brown, black, or carrot—so young men will value her inner worth rather than superficial looks.</li>
          <li><strong>Stanza 3 (Speaker's Conclusion):</strong> Quotes an <em>"old religious man"</em> who discovered a sacred text proving that <strong>only God</strong> can love a person <em>"for yourself alone and not your yellow hair"</em>—human beings are naturally swayed by outward beauty.</li>
        </ul>

        <h2>2. Literary Devices &amp; Rhyme Table</h2>
        <table>
          <thead><tr><th>Device</th><th>Example from Poem</th><th>Meaning / Impact</th></tr></thead>
          <tbody>
            <tr><td><strong>Metaphor</strong></td><td><em>"great honey-coloured / Ramparts at your ear"</em></td><td>Locks of golden hair compared to fort walls shielding/attracting admirers</td></tr>
            <tr><td><strong>Rhyme Scheme</strong></td><td><span class="note-formula">ABCBDB</span> in every 6-line stanza</td><td>Musical, ballad-like conversational flow</td></tr>
            <tr><td><strong>Alliteration</strong></td><td><em>"<strong>y</strong>our <strong>y</strong>ellow hair"</em>; <em>"<strong>l</strong>ove you for yourself a<strong>l</strong>one"</em>; <em>"<strong>s</strong>et <strong>s</strong>uch"</em></td><td>Lends lyrical smoothness</td></tr>
            <tr><td><strong>Anaphora</strong></td><td><em>"That he had found a text..." / "That only God..."</em></td><td>Emphasises spiritual authority</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Explain 'Great Honey-Coloured Ramparts at Your Ear'</span>
          <p><strong>Answer:</strong> Yeats compares Anne's thick golden-yellow curls falling beside her ears to protective fortress walls ("ramparts") that captivate onlookers and hide her inner soul from view.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does Anne Offer to Dye Her Hair Brown, Black, or Carrot?</span>
          <p><strong>Answer:</strong> To assert her dignity and desire for genuine, unconditional affection—proving outward beauty is temporary and changeable, whereas character endures.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — What Is the Religious Man's Verdict on Human vs. Divine Love?</span>
          <p><strong>Answer:</strong> Ordinary mortals tend to fall in love with external charm; only God sees beyond physical skin or hair colour to love the pure soul unconditionally.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Speaker Identification</span>
          <p>In extract questions, note carefully that <strong>Stanzas 1 &amp; 3</strong> are spoken by the young man/speaker, whereas <strong>Stanza 2</strong> is spoken by Anne Gregory herself!</p>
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
        {
          text: "What is the rhyme scheme of each stanza in 'For Anne Gregory'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ABCBDB" },
            { id: "b", text: "AABBCC" },
            { id: "c", text: "ABABCC" },
            { id: "d", text: "Free verse" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In Stanza 1: man/despair/ear/alone/hair -> despair/ear/hair (b) rhyme while a/c/d don't: ABCBDB.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Read the extract: 'Never shall a young man, / Thrown into despair / By those great honey-coloured / Ramparts at your ear...' What does the speaker mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Young men dislike the colour of Anne's hair" },
            { id: "b", text: "Men are captivated superficially by Anne's outward beauty—her golden hair—rather than her inner soul" },
            { id: "c", text: "Anne lives inside a guarded stone fortress" },
            { id: "d", text: "Young men always love inner virtues more than appearance" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The speaker cautions Anne that young men fall in love with her striking 'yellow hair' (outward beauty) and overlook who she truly is inside.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does W.B. Yeats call Anne's locks 'ramparts at your ear'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metaphor comparing her thick curls to fortress walls that protect her face yet hide her true inner self from admirers" },
            { id: "b", text: "Simile comparing ears to bells" },
            { id: "c", text: "Personification of her earrings" },
            { id: "d", text: "Irony suggesting Anne is deaf" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "'Ramparts' (defensive castle walls) is a metaphor for her cascading curls framing her face and acting as a barrier that distracts lovers from her soul.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "What does Anne Gregory propose to do to prove that men might love her for herself alone?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Donate all her family wealth to charity" },
            { id: "b", text: "Dye her hair brown, black, or carrot colour so outer beauty no longer blinds suitors" },
            { id: "c", text: "Move to a distant monastery" },
            { id: "d", text: "Cut her hair completely bald and wear a veil" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Anne replies spiritedly: 'I can get a hair-dye / And set such colour there, / Brown, or black, or carrot, / That young men in despair / May love me for myself alone.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: According to the old religious man's text, human beings effortlessly love others unconditionally without considering outward appearance.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The old religious man's text states that 'only God, my dear, / Could love you for yourself alone / And not your yellow hair.'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL poetic elements present in W.B. Yeats's 'For Anne Gregory':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Conversational dialogue structure across three six-line stanzas" },
            { id: "b", text: "Contrast between fleeting physical allure and spiritual/divine love" },
            { id: "c", text: "Alliteration in 'yellow hair' / 'set such' / 'brown, or black'" },
            { id: "d", text: "Free verse with zero rhyming lines" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The poem is a structured dialogue in ABCBDB rhyme scheme (not free verse), contrasting mortal attraction with divine unconditional love.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Proposal",
      description:
        "Prose/Play Ch. 9 by Anton Chekhov — One-act farce satirising quarrelsome Russian landowners over Oxen Meadows and hunting dogs.",
      htmlContent: `
        <h2>1. Playwright, Cast &amp; Comic Plot</h2>
        <p>Russian master <strong>Anton Chekhov's</strong> hilarious one-act farce (<em>A Marriage Proposal</em>) skewers wealthy landowners whose greed and ego eclipse romance. Thirty-five-year-old hypochondriac <strong>Ivan Vassilevitch Lomov</strong> arrives in formal evening dress and white gloves at neighbour <strong>Stepan Stepanovitch Chubukov's</strong> drawing room to propose to 25-year-old <strong>Natalya Stepanovna</strong>. Why? Not passionate love—Lomov suffers from heart palpitations and a twitching eyebrow, considers 35 a <em>"critical age"</em>, and calculates Natalya is an educated, decent-looking, practical housekeeper!</p>
        <p>Yet instead of proposing, Lomov mentions <em>"my Oxen Meadows"</em> while nervously rambling—triggering two explosive arguments that derail the proposal twice:</p>
        <ol>
          <li><strong>Quarrel 1 — Oxen Meadows:</strong> Five desyatins of marshy land (~300 roubles). Lomov cites old documents showing his aunt's grandmother lent it freely to Chubukov's grandfather's peasants; Natalya insists her family owned it for 300 years. Chubukov joins in, insulting Lomov's family until Lomov stumbles out!</li>
          <li><strong>Quarrel 2 — Guess vs. Squeezer:</strong> Learning Lomov came to propose, Natalya wails hysterically and forces her father to bring him back. Seconds after reconciling, they clash over whose hunting dog is superior—Lomov's <strong>Guess</strong> (125 roubles, lame/old?) or Natalya's <strong>Squeezer</strong> (85 roubles, overshot lower jaw)!</li>
        </ol>
        <p>Exhausted, Lomov collapses into an armchair as if dead! Natalya panics, Chubukov revives him with water, thrusts their hands together (<em>"She's willing! Kiss and be damned!"</em>), and—true to form—the newly betrothed couple keeps screaming <em>"Better!" / "Worse!"</em> about their dogs while Chubukov yells for champagne!</p>

        <h2>2. Character Analysis Table</h2>
        <table>
          <thead><tr><th>Character</th><th>Dominant Traits</th><th>Satirical Role</th></tr></thead>
          <tbody>
            <tr><td><strong>Lomov (35)</strong></td><td>Nervous hypochondriac, stubborn, literal-minded, practical</td><td>Treats marriage as health/estate comfort rather than affection</td></tr>
            <tr><td><strong>Natalya (25)</strong></td><td>Quarrelsome, materialistic, desperate to marry ("a lovesick cat")</td><td>Flips instantly from furious insults to begging Lomov back</td></tr>
            <tr><td><strong>Chubukov</strong></td><td>Two-faced landowner: syrupy ("my angel") when polite, abusive in fights</td><td>Prioritises merging neighbouring estates over daughter's harmony</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did Chubukov React When He First Saw Lomov in Evening Dress?</span>
          <p><strong>Answer:</strong> Chubukov warmly hugged him ("darling", "my angel")—yet privately suspected Lomov had come to borrow money, mentally resolving not to give him a penny!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Contrast Guess and Squeezer as Argued by the Pair</span>
          <p><strong>Answer:</strong> Lomov boasted Guess cost 125 roubles and ran neck-to-neck with the Count's dog even when lamed; Natalya countered that Squeezer (85 roubles, purebred by Harness and Chisels) was younger and far better, while Lomov mocked Squeezer as <em>"overshot"</em> (unable to catch a quarry).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — What Social Satire Drives 'The Proposal'?</span>
          <p><strong>Answer:</strong> Chekhov exposes the hollow materialism of 19th-century Russian gentry who view marriage as a property merger while fighting childishly over trivial status symbols.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Keep Dog Names &amp; Prices Straight</span>
          <p><strong>Lomov's dog = Guess (125 roubles)</strong>; <strong>Natalya's dog = Squeezer (85 roubles)</strong>; disputed land = <strong>Oxen Meadows (worth ~300 roubles)</strong>.</p>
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
        {
          text: "What did Chubukov secretly suspect when Lomov arrived dressed in evening attire and white gloves?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "That Lomov was leaving for Moscow" },
            { id: "b", text: "That Lomov had come to borrow money from him" },
            { id: "c", text: "That Lomov was selling Oxen Meadows" },
            { id: "d", text: "That Lomov was invited to the Tsar's palace" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "In an aside, Chubukov says: 'He's come to borrow money. Shan't give him any!'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Ivan Vassilevitch Lomov believe he needed to marry Natalya Stepanovna despite not feeling romantic passion?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He owed Chubukov a massive gambling debt" },
            { id: "b", text: "At 35, suffering from palpitations and poor sleep, he wanted a quiet, regular life with an educated, good housekeeper" },
            { id: "c", text: "Natalya had threatened to sue him over Oxen Meadows" },
            { id: "d", text: "He wanted to move permanently to Moscow" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "In his monologue, Lomov pragmatically notes his age ('a critical age'), nervous palpitations, and Natalya's practicality as a housekeeper.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What comedic function do Lomov's recurring physical ailments ('palpitations', 'my foot's gone to sleep', 'pull at my side') serve in Chekhov's play?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They show he is a hypochondriac whose comic panic escalates every trivial argument into near-collapse" },
            { id: "b", text: "They prepare the audience for a tragic death scene" },
            { id: "c", text: "They prove Chubukov poisoned his tea" },
            { id: "d", text: "They demonstrate his athletic fitness for hunting" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Lomov's exaggerated hypochondria heightens the slapstick farce whenever he gets agitated over land or dogs.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "How did Natalya react the moment her father revealed that Lomov had actually come to propose marriage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She laughed and slammed the door behind him" },
            { id: "b", text: "She grew hysterical, fell into an armchair, and demanded her father bring Lomov back immediately" },
            { id: "c", text: "She calmly signed over Oxen Meadows to him in writing" },
            { id: "d", text: "She fainted for two hours and refused to wake up" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Realising she was 25 and desperate not to lose a wealthy suitor, Natalya wailed 'Bring him back! Back! Ah! Bring him here.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Lomov paid 125 roubles for his dog Guess, whereas Natalya claims her father gave 85 roubles for Squeezer.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Lomov boasts he paid Mironov 125 roubles for Guess, while Natalya counters that Squeezer cost 85 roubles yet is far superior.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL satirical themes Anton Chekhov highlights in 'The Proposal':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Marriage treated as a property transaction among landowning gentry rather than affection" },
            { id: "b", text: "Petty pride and stubbornness turning minor disputes into bitter quarrels" },
            { id: "c", text: "Hypocritical shifts between exaggerated affection ('my angel!') and furious insults ('pettifogger!')" },
            { id: "d", text: "Heroic self-sacrifice of peasants during wartime" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Chekhov satirises mercenary marriage, obstinate pride over trivial property/pets, and two-faced politeness among wealthy landowners.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "CBSE Integrated Grammar: Tenses, Modals, Determiners & Reported Speech",
      description:
        "Board-level CBSE Class 10 Grammar mastery — Tenses, Subject-Verb Concord, Modals, Determiners, and Reported Speech transformation rules with editing & gap-filling practice.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; CBSE Board Pattern</h2>
        <p>Section B (Grammar) in CBSE Class 10 English tests applied accuracy through <strong>gap-filling, editing/omission, and dialogue reporting</strong> across five core areas: <strong>Tenses, Modals, Subject-Verb Concord, Determiners, and Reported Speech</strong>.</p>

        <h2>2. High-Yield Grammar Rules Table</h2>
        <table>
          <thead>
            <tr><th>Topic</th><th>Essential Board Rules</th><th>Worked Example</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Tenses</strong></td>
              <td>Present Perfect (<em>already, just, yet, since/for</em>); Past Perfect for the earlier of two past actions; Simple Present for universal truths &amp; timetables.</td>
              <td><em>"The train <strong>had left</strong> before we reached the station."</em></td>
            </tr>
            <tr>
              <td><strong>Subject-Verb Concord</strong></td>
              <td><em>Each, every, someone, nobody, either, neither</em> &rarr; <strong>singular verb</strong>. With <em>Neither...nor / Either...or</em>, verb matches <strong>nearest subject</strong>. Phrases like <em>as well as / along with</em> follow the <strong>first subject</strong>!</td>
              <td><em>"The captain, along with his teammates, <strong>was</strong> honoured."</em></td>
            </tr>
            <tr>
              <td><strong>Modals</strong></td>
              <td><em>Must</em> (necessity/deduction), <em>Should / Ought to</em> (moral duty/advice), <em>May / Might</em> (possibility/formal permission), <em>Used to</em> (discontinued past habit).</td>
              <td><em>"We <strong>ought to</strong> respect our heritage."</em></td>
            </tr>
            <tr>
              <td><strong>Determiners</strong></td>
              <td><em>Much/Little/A little/The little</em> (uncountable); <em>Many/Few/A few/The few</em> (countable plural); <em>Some</em> (offers/requests/positive) vs. <em>Any</em> (negatives/questions).</td>
              <td><em>"Could you lend me <strong>some</strong> sugar? There is <strong>little</strong> left."</em></td>
            </tr>
            <tr>
              <td><strong>Reported Speech</strong></td>
              <td>Past reporting verb shifts tenses back one step; drop <em>do/does/did</em> in questions; place subject before verb; change time/place markers (<em>now&rarr;then, here&rarr;there, tomorrow&rarr;the next day</em>).</td>
              <td><em>Ria asked me where I <strong>had kept</strong> the file.</em></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Reported Speech Transformation Blueprint</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Golden Rules for Reporting Dialogues</span>
          <ul>
            <li><strong>Statements:</strong> Use <code>said that / told [object] that</code>. Universal truths &amp; habitual facts keep Simple Present!</li>
            <li><strong>Yes/No &amp; Wh-Questions:</strong> Use <code>asked if/whether</code> (Yes/No) or keep the same Wh-word; convert interrogative order to <strong>Subject + Verb</strong> and end with a <strong>full stop (.)</strong>!</li>
            <li><strong>Commands / Requests:</strong> Use <code>ordered / requested / advised + [object] + to + V1</code> (or <code>not to + V1</code> for prohibitions).</li>
          </ul>
        </div>

        <h2>4. Solved Board Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Example 1 — Subject-Verb Concord Trap</span>
          <p><strong>Prompt:</strong> <em>"Fifty kilometres ____ (is/are) a long distance to walk without water."</em></p>
          <p><strong>Answer:</strong> <strong>is</strong>. Plural nouns denoting a single unified distance, amount, or time period take a singular verb.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Example 2 — Reporting an Imperative &amp; Question</span>
          <p><strong>Direct:</strong> Doctor said to Aman, <em>"Do not skip breakfast. Why are you sleeping so late these days?"</em></p>
          <p><strong>Indirect:</strong> The doctor advised Aman <strong>not to skip breakfast</strong> and asked <strong>why he was sleeping so late those days</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Example 3 — Editing Error &amp; Correction</span>
          <p><strong>Line:</strong> <em>"Neither of the two proposals have been accepted by the committee."</em></p>
          <p><strong>Correction:</strong> <strong>have &rarr; has</strong> (<em>Neither of + plural noun</em> takes a singular verb!).</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Top Board Traps</span>
          <ul>
            <li>Never follow a modal verb with <em>to</em> (except <em>ought to</em> and <em>used to</em>) or <em>-ed/-ing</em>: always write <em>"must go"</em>, NOT <em>"must to go"</em> or <em>"must went"</em>!</li>
            <li>Distinguish <strong>a number of</strong> (+ plural verb: <em>"A number of students <strong>are</strong> absent"</em>) from <strong>the number of</strong> (+ singular verb: <em>"The number of applicants <strong>is</strong> rising"</em>).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Class 10 Grammar Error-Correction & Transformation Cheat Sheet",
          description:
            "One-page board checklist covering 'the number of' vs 'a number of', conditionals, and reported speech backshifts.",
          htmlContent: `
            <h2>Rapid Board Grammar Checklist</h2>
            <table>
              <thead><tr><th>Tricky Pattern</th><th>Correct Verb / Structure</th></tr></thead>
              <tbody>
                <tr><td><code>A number of</code> + plural noun</td><td><strong>Plural verb</strong> (<em>A number of books <strong>are</strong> missing.</em>)</td></tr>
                <tr><td><code>The number of</code> + plural noun</td><td><strong>Singular verb</strong> (<em>The number of errors <strong>is</strong> small.</em>)</td></tr>
                <tr><td><code>One of the</code> + plural noun</td><td><strong>Singular verb</strong> (<em>One of the players <strong>was</strong> injured.</em>)</td></tr>
                <tr><td>If + Simple Present ...</td><td><code>will + V1</code> (Type 1 Conditional)</td></tr>
                <tr><td>If + Past Perfect (<code>had + V3</code>) ...</td><td><code>would have + V3</code> (Type 3 Conditional)</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Select the correct verb form: 'The number of students opting for Artificial Intelligence ____ increased significantly this year.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "have" },
            { id: "b", text: "has" },
            { id: "c", text: "are" },
            { id: "d", text: "were" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'The number of + plural noun' refers to a single numerical count and takes a singular verb ('has').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Convert into Reported Speech: The librarian said to the boy, 'Why didn't you return this book yesterday?'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The librarian asked the boy why hadn't he returned that book yesterday." },
            { id: "b", text: "The librarian asked the boy why he had not returned that book the previous day." },
            { id: "c", text: "The librarian asked the boy why did he not return that book the previous day?" },
            { id: "d", text: "The librarian told the boy why he didn't return this book yesterday." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Simple Past negative ('didn't return') backshifts to Past Perfect ('had not returned'), 'this' -> 'that', 'yesterday' -> 'the previous day', using statement word order.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Fill in the blank with the appropriate modal: 'Walk carefully on the wet marble floor lest you ____ slip.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "may" },
            { id: "b", text: "should" },
            { id: "c", text: "would" },
            { id: "d", text: "must" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In formal English grammar, 'lest' is strictly followed by 'should' (+ base verb, without 'not').",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: When reporting a universal scientific truth (e.g., 'The teacher said, \"Water boils at 100°C.\"'), we must change 'boils' to 'boiled'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Universal truths and scientific facts remain in the Simple Present tense even after a past reporting verb.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sentences with completely accurate Subject-Verb Concord:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Neither of the answers is correct." },
            { id: "b", text: "The Principal, as well as the teachers, was present at the assembly." },
            { id: "c", text: "Ten thousand rupees is a fair prize for the competition." },
            { id: "d", text: "Each of the participants were given a certificate." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "'Each of the participants' takes singular 'was', making (d) incorrect; (a), (b), and (c) follow standard concord rules.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the correct option to complete the sentence: 'Hardly had the chief guest arrived ____ the cultural programme began.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "than" },
            { id: "b", text: "when" },
            { id: "c", text: "then" },
            { id: "d", text: "while" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "In formal correlative conjunctions, 'Hardly / Scarcely ... when' is the standard pair, whereas 'No sooner ... than' takes 'than'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Fill in the blank with the most appropriate determiner: 'Although the library has many novels, ____ of them are written in French.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "much" },
            { id: "b", text: "little" },
            { id: "c", text: "few" },
            { id: "d", text: "every" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "'Novels' is a countable plural noun, so 'few' (meaning hardly any) is grammatically correct; 'much' and 'little' go with uncountables, and 'every' takes a singular noun.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Report the dialogue correctly: Doctor: 'Have you been taking the prescribed tablets regularly?' Patient: 'Yes, I took one this morning.' -> The doctor asked the patient ____.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "if he had been taking the prescribed tablets regularly" },
            { id: "b", text: "that have you been taking the prescribed tablets regularly" },
            { id: "c", text: "whether he has been taking the prescribed tablets regularly" },
            { id: "d", text: "if had he been taking the prescribed tablets regularly" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Yes/No questions take 'if/whether', place the subject before the verb ('he had been taking'), and shift Present Perfect Continuous back to Past Perfect Continuous.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In the sentence 'Neither the coach nor the players was informed about the schedule change', the verb 'was' is grammatically correct.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. With 'Neither ... nor', the verb agrees with the nearest subject ('the players', plural), so it must be 'were informed'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sentences that use Modals accurately according to CBSE Class 10 Grammar rules:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "You ought to submit your science project before Friday." },
            { id: "b", text: "He must have missed the early train because his lights are still on." },
            { id: "c", text: "Could you please pass me the attendance register?" },
            { id: "d", text: "We must to follow traffic signals at every crossing." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Modal auxiliaries ('must', 'could') are never followed by 'to' + base verb ('must to follow' is wrong), whereas 'ought to' is a semi-modal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "CBSE Writing Skills: Formal Letters & Analytical Paragraphs",
      description:
        "CBSE Class 10 Section B Writing mastery — Formal Letters (Editor, Complaint, Placing Order, Enquiry) and Data-Based Analytical Paragraphs (100–120 words).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Board Marking Rubrics</h2>
        <p>In CBSE Class 10 English, Writing Skills test clarity, formal register, and structured organisation across two 5-mark tasks (100–120 words each): <strong>Formal Letters</strong> and <strong>Analytical Paragraphs</strong>. Marks are awarded for <em>Format, Content, Organisation of Ideas, and Accuracy</em>.</p>

        <h2>2. Formal Letters — Types &amp; Exact CBSE Layout</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Mandatory 7-Step Block Format (Left-Aligned)</span>
          <ol>
            <li><strong>Sender's Address</strong> (2–3 lines, no punctuation at line ends)</li>
            <li><strong>Date</strong> (expanded form: <em>14 October 2026</em>, NOT <code>14/10/26</code>)</li>
            <li><strong>Receiver's Designation &amp; Address</strong> (e.g., <em>The Editor / The Municipal Commissioner / The Sales Manager</em>)</li>
            <li><strong>Subject:</strong> Short, crisp, 5–8 words summarising purpose</li>
            <li><strong>Salutation:</strong> <em>Sir / Madam</em> (avoid outdated <em>"Respected Sir"</em>!)</li>
            <li><strong>Body (3 Paragraphs):</strong> Para 1: Purpose/Reference &rarr; Para 2: Details/Cause-Effect/Item Table &rarr; Para 3: Expected Action/Conclusion</li>
            <li><strong>Complimentary Close:</strong> <em>Yours sincerely / Yours truly</em> + Signature &amp; Name</li>
          </ol>
        </div>
        <table>
          <thead><tr><th>Letter Type</th><th>Key Opening Line &amp; Essential Details</th></tr></thead>
          <tbody>
            <tr><td><strong>Letter to the Editor</strong></td><td><em>"Through the columns of your esteemed daily, I wish to draw the attention of..."</em> (Never ask the Editor to solve the problem—ask authorities/public!)</td></tr>
            <tr><td><strong>Complaint Letter</strong></td><td>Include Invoice/Bill No., Date of purchase, exact defect, and demand repair/replacement within warranty period.</td></tr>
            <tr><td><strong>Placing an Order</strong></td><td>Include a neat 3–4 column table (Item, Brand/Author, Quantity) + delivery deadline, discount, and payment mode.</td></tr>
            <tr><td><strong>Enquiry Letter</strong></td><td>Ask clearly about course duration, fee structure, timings, batch size, and brochure/registration deadline.</td></tr>
          </tbody>
        </table>

        <h2>3. Analytical Paragraph (100–120 Words)</h2>
        <p>An <strong>Analytical Paragraph</strong> summarises and interprets visual data (bar graph, pie chart, line graph, table, or SWOT cues) in one cohesive paragraph:</p>
        <ul>
          <li><strong>Sentence 1 (Introduction):</strong> Paraphrase what the chart/table depicts (mention units &amp; time span).</li>
          <li><strong>Middle Sentences (Analysis &amp; Comparison):</strong> Highlight highest/lowest values, upward/downward trends, and contrasts using exact figures and connectors (<em>whereas, in contrast, surged by, accounted for</em>).</li>
          <li><strong>Closing Sentence (Summary):</strong> State the overarching trend—strictly <strong>objective</strong> (never write <em>"I think..."</em> or <em>"In my opinion..."</em>!).</li>
        </ul>

        <h2>4. Worked Model Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Model 1 — Analytical Paragraph Opening &amp; Comparison (Sample Excerpt)</span>
          <p><strong>Prompt:</strong> Bar chart showing daily screen-time vs. outdoor play among teens (2020–2025).</p>
          <p><strong>Model Body:</strong> <em>"The given bar graph illustrates changes in teenagers' average daily leisure hours spent on screens versus outdoor sports between 2020 and 2025. While screen time surged steadily from 2.5 hours in 2020 to 4.8 hours in 2025, outdoor play declined sharply from 2.0 hours to barely 0.7 hours over the same period—highlighting an alarming shift toward sedentary habits."</em></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Model 2 — Correcting a Letter to the Editor Mistake</span>
          <p><strong>Flawed Closing:</strong> <em>"Dear Editor, please repair the broken streetlights in Sector 9 immediately."</em></p>
          <p><strong>Board-Ready Fix:</strong> <em>"I urge the concerned Municipal authorities, through your widely read newspaper, to inspect and repair the streetlights in Sector 9 at the earliest."</em></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Model 3 — Itemised Table in an Order Letter</span>
          <p>When ordering sports equipment for school, list items cleanly: <em>1. Cricket Bats (SG) — 10; 2. Footballs (Nivia Size 5) — 15; 3. Badminton Rackets (Yonex) — 20</em>, requesting a 15% institutional discount and delivery within 10 days.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Writing Format Don'ts</span>
          <ul>
            <li>Never put an apostrophe in <strong>Yours</strong> (<code>Your's</code> is ALWAYS wrong!).</li>
            <li>Keep Analytical Paragraphs strictly <strong>one single paragraph</strong> (around 100–120 words), objective, and data-backed.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Class 10 Formal Letter & Analytical Paragraph Solved Templates",
          description:
            "Ready-to-use CBSE Class 10 board opening/closing phrases and analytical vocabulary connectors.",
          htmlContent: `
            <h2>High-Scoring Vocabulary &amp; Phrases</h2>
            <table>
              <thead><tr><th>Writing Context</th><th>Recommended Board Phrases</th></tr></thead>
              <tbody>
                <tr><td><strong>Trends (Analytical Para)</strong></td><td><em>peaked at, declined steadily, witnessed a sharp surge, accounted for nearly half, in stark contrast to</em></td></tr>
                <tr><td><strong>Complaint Opening</strong></td><td><em>"I wish to report a manufacturing defect in the [product] purchased vide Invoice No. ... dated ..."</em></td></tr>
                <tr><td><strong>Enquiry Closing</strong></td><td><em>"Kindly send the detailed brochure and fee schedule at the earliest so I may complete enrolment before the deadline."</em></td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which complimentary close is grammatically and stylistically correct in a CBSE Class 10 Formal Letter?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Your's sincerely" },
            { id: "b", text: "Yours sincerely" },
            { id: "c", text: "With lots of love" },
            { id: "d", text: "Yours obediently friend" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Yours' is a possessive pronoun and NEVER takes an apostrophe ('Your's' loses marks in CBSE format).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a Letter to the Editor complaining about irregular water supply, whom should you request to take corrective action?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ask the newspaper editor to personally fix the water pipes" },
            { id: "b", text: "Appeal to the concerned Municipal/Water Board authorities through the newspaper's columns" },
            { id: "c", text: "Ask the postman" },
            { id: "d", text: "Address the letter 'Dear Best Friend'" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A newspaper editor amplifies public issues; actual repair or policy action is requested from the concerned civic/government authorities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An Analytical Paragraph should include strong personal opinions using 'I feel' and 'In my view' rather than objective data comparisons.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Analytical paragraphs must remain objective, third-person, and grounded in exact figures and trends from the provided chart/cues.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL features of an exemplary CBSE Formal Letter placing an order for library books:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Left-aligned sender's address, expanded date, receiver's address, and crisp subject" },
            { id: "b", text: "A clean tabular list specifying book titles, authors/editions, and quantities" },
            { id: "c", text: "Clear mention of expected delivery date, institutional discount, and payment terms" },
            { id: "d", text: "Informal chatty questions about the publisher's weekend plans" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Order letters require block format, an itemised specification table, and clear commercial/delivery terms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a CBSE Class 10 Formal Letter, how should the date be formatted below the sender's address?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14/10/2026" },
            { id: "b", text: "14.10.26" },
            { id: "c", text: "14 October 2026 (expanded month format)" },
            { id: "d", text: "Date: 14-10-26" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "CBSE formal letter standards require writing the date in expanded form (e.g., '14 October 2026' or 'October 14, 2026') without slash abbreviations.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence demonstrates the objective, data-driven tone appropriate for an Analytical Paragraph?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "I personally hate watching television and think everyone should read books." },
            { id: "b", text: "While print readership declined from 45% in 2020 to 28% in 2025, digital news consumption surged sharply by 34 percentage points." },
            { id: "c", text: "This bar graph is super colourful and makes me happy to look at." },
            { id: "d", text: "People nowadays are lazy and never buy newspapers anymore." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "An Analytical Paragraph compares trends objectively using exact figures, contrast linkers ('While'), and neutral third-person reporting.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When writing a Complaint Letter to an electronics store about a defective laptop bought under warranty, which details MUST be included for full content marks?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Your favourite colour and home recipe" },
            { id: "b", text: "Invoice/Bill number, date of purchase, model name, exact technical fault, and a clear demand for repair or replacement" },
            { id: "c", text: "A request asking the store owner to publish an article in a newspaper" },
            { id: "d", text: "Only your emotional disappointment without mentioning purchase details" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Complaint letters require verifiable transaction details (bill number, purchase date, model) and a specific, polite redressal demand within warranty.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In CBSE Formal Letters, 'Yours obediently' and 'Respected Sir/Madam' are strongly recommended over 'Yours sincerely' and 'Sir/Madam'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Modern CBSE block format recommends 'Sir / Madam' (not 'Respected Sir') and 'Yours sincerely' or 'Yours truly' (avoiding 'Yours obediently' and apostrophes like 'Your's').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL essential components of a high-scoring Analytical Paragraph (100–120 words):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A clear topic sentence paraphrasing what the chart, graph, or cues represent" },
            { id: "b", text: "Logical comparison of highs, lows, and contrasting trends using cohesive devices" },
            { id: "c", text: "A concise concluding sentence summing up the overarching pattern" },
            { id: "d", text: "Sender's address, subject line, and salutation at the top" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "An Analytical Paragraph has an introductory topic sentence, data comparisons in the body, and a summary conclusion—never letter-formatting headers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS10_FOOTPRINTS: SeedSubjectSpec = {
  name: "English — Footprints Without Feet",
  description:
    "NCERT Class 10 Supplementary Reader (2026–27) — All 9 chapters with detailed plot analysis, character contrast tables, central themes, and solved board questions.",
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
      description:
        "Ch. 1 by James Herriot — Over-pampering vs. sensible veterinary care for Tricki.",
      htmlContent: `
        <h2>1. Story Progression &amp; Core Theme</h2>
        <p>Wealthy, doting <strong>Mrs. Pumphrey</strong> loves her small dog <strong>Tricki</strong> blindly—plying him with malt, cod-liver oil, Horlicks, cream cakes, and chocolates even after he becomes <em>"hugely fat, like a bloated sausage with a leg at each corner"</em> and refuses his favourite treats. Alarmed when Tricki lies panting on a rug and refuses walks, Mrs. Pumphrey summons veterinary surgeon <strong>Dr. James Herriot</strong>.</p>
        <p>Knowing the real cure is removing Tricki from his indulgent mistress, Herriot hospitalises him for a fortnight amid wailing household maids loading coats, cushions, and bowls into the car. At the surgery, Herriot administers <strong>no medicine</strong>: for two days he gives Tricki <strong>no food—only plenty of water</strong>. By day three, Tricki trots outside, joins the jostling pack of dogs, competes for food bowls, hunts rats, and transforms into a lithe, hard-muscled dog—leaving Mrs. Pumphrey weeping joyfully that it is <em>"a triumph of surgery"</em>!</p>

        <h2>2. Character Contrast Table</h2>
        <table>
          <thead><tr><th>Character</th><th>Key Traits &amp; Role</th><th>Textual Detail</th></tr></thead>
          <tbody>
            <tr><td><strong>Mrs. Pumphrey</strong></td><td>Generous, emotional, over-indulgent, gullible</td><td>Sends fresh eggs (2 dozen at a time), wine, and brandy to "build Tricki's strength"</td></tr>
            <tr><td><strong>Dr. James Herriot</strong></td><td>Practical, empathetic, witty, tactful veterinarian</td><td>Prescribes fasting + exercise; enjoys eggs &amp; wine while discreetly curing Tricki</td></tr>
            <tr><td><strong>Tricki</strong></td><td>Pampered, greedy, listless at first; agile &amp; joyful once active</td><td>Leaps joyfully into Mrs. Pumphrey's lap after two weeks of active play</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Was Dr. Herriot Tempted to Keep Tricki as a Permanent Guest?</span>
          <p><strong>Answer:</strong> Mrs. Pumphrey sent luxury hampers of fresh eggs, bottles of wine, and brandy daily thinking Tricki needed nourishment—which Dr. Herriot and his partner joyfully feasted upon from breakfast to fireside nights!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Mrs. Pumphrey Call His Recovery 'A Triumph of Surgery'?</span>
          <p><strong>Answer:</strong> Unaware that simple fasting and vigorous play with other dogs had healed Tricki without a single injection or pill, she believed Dr. Herriot had performed miraculous surgical medicine (pun on 'surgery' meaning clinic as well as operation).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Relevance for Parents &amp; Caregivers</span>
          <p><strong>Answer:</strong> Excess pampering and junk food harm dependents just as neglect does; genuine love includes discipline, healthy diet, and physical exercise.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Important Wordplay</span>
          <p>In British English, <em>"the surgery"</em> means a doctor's or vet's clinic/dispensary—Tricki underwent ZERO actual surgical operations!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Footprints Without Feet — Character Sketches Master Sheet",
          description:
            "Rapid board revision of all 9 protagonists and antagonists in Footprints Without Feet.",
          htmlContent: `
            <h2>All 9 Chapters — Key Characters at a Glance</h2>
            <table>
              <thead><tr><th>Chapter</th><th>Protagonist / Key Character</th><th>Defining Trait</th></tr></thead>
              <tbody>
                <tr><td>1. A Triumph of Surgery</td><td>Tricki &amp; Dr. Herriot</td><td>Over-pampered dog cured by diet &amp; play</td></tr>
                <tr><td>2. The Thief's Story</td><td>Hari Singh &amp; Anil</td><td>15-year-old thief reformed by quiet trust &amp; education</td></tr>
                <tr><td>3. The Midnight Visitor</td><td>Ausable &amp; Max</td><td>Unlikely fat spy outwits armed rival via quick wit</td></tr>
                <tr><td>4. A Question of Trust</td><td>Horace Danby</td><td>Gentleman burglar fooled by lady thief in red</td></tr>
                <tr><td>5. Footprints Without Feet</td><td>Griffin</td><td>Brilliant yet lawless invisible scientist</td></tr>
                <tr><td>6. The Making of a Scientist</td><td>Richard Ebright</td><td>Curious experimentalist discovering cell DNA reading</td></tr>
                <tr><td>7. The Necklace</td><td>Matilda Loisel</td><td>Vain woman ruined for 10 years over a false necklace</td></tr>
                <tr><td>8. Bholi</td><td>Sulekha (Bholi)</td><td>Empowered by compassionate teacher to reject dowry</td></tr>
                <tr><td>9. The Book That Saved the Earth</td><td>Think-Tank &amp; Noodle</td><td>Arrogant Martian terrified by <em>Mother Goose</em></td></tr>
              </tbody>
            </table>
          `,
        },
      ],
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
        {
          text: "Why did Mrs. Pumphrey think Tricki was suffering from malnutrition initially?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He looked very thin" },
            { id: "b", text: "He seemed listless and had no energy" },
            { id: "c", text: "He refused water for a week" },
            { id: "d", text: "Dr. Herriot told her so" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Because Tricki became sluggish from overeating, she mistakenly assumed he lacked energy and gave him even richer snacks!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Dr. Herriot feel 'compelled to pull up' his car when he first saw Mrs. Pumphrey walking Tricki in the street?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tricki was barking furiously at moving cars" },
            { id: "b", text: "He was shocked by Tricki's dangerously bloated, sausage-like appearance and bloodshot, rheumy eyes" },
            { id: "c", text: "Mrs. Pumphrey waved at him to stop for tea" },
            { id: "d", text: "His car had a flat tyre outside Mrs. Pumphrey's gate" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Dr. Herriot was genuinely alarmed seeing Tricki 'hugely fat, like a bloated sausage' with his tongue lolling from his jaws.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the phrase 'a fortnight' mean when Dr. Herriot told Mrs. Pumphrey Tricki needed to be hospitalised for about a fortnight?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Four nights" },
            { id: "b", text: "Two weeks (fourteen days)" },
            { id: "c", text: "Forty days" },
            { id: "d", text: "One whole night" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "'Fortnight' (from 'fourteen nights') means a period of two weeks (14 days).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Dr. Herriot say he was tempted to keep Tricki on as a 'permanent guest' at the surgery?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tricki helped guard the clinic against burglars" },
            { id: "b", text: "Mrs. Pumphrey sent fresh eggs, wine, and brandy meant for Tricki, which Herriot and his partners enjoyed happily" },
            { id: "c", text: "Mrs. Pumphrey offered to sell her mansion to Herriot" },
            { id: "d", text: "Tricki had not yet recovered after two weeks" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Humorous irony: while Tricki thrived on plain dog food and exercise, Dr. Herriot and his colleagues feasted on the eggs, wine, and brandy sent for Tricki's 'convalescence'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When Tricki first arrived at the surgery, the household dogs enthusiastically welcomed him as an exciting playmate.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. After sniffing around motionless Tricki for a few seconds, the other dogs decided he was an 'uninteresting object' and ignored him.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements explaining why Mrs. Pumphrey called Tricki's recovery 'a triumph of surgery':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Within two weeks, Tricki transformed from a panting, listless dog into a lithe, hard-muscled animal" },
            { id: "b", text: "Mrs. Pumphrey believed complex medical science had cured him, unaware that simple diet control and exercise did the trick" },
            { id: "c", text: "Tricki leaped enthusiastically from Herriot's arms straight into Mrs. Pumphrey's lap" },
            { id: "d", text: "Dr. Herriot performed an emergency heart transplant on Tricki" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The title's irony rests on Mrs. Pumphrey attributing a common-sense lifestyle cure (fasting, water, play) to a miraculous 'surgery'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Thief's Story",
      description:
        "Ch. 2 by Ruskin Bond — How Anil's silent trust, forgiveness, and gift of literacy reform young thief Hari Singh.",
      htmlContent: `
        <h2>1. Plot &amp; Psychological Transformation</h2>
        <p>Set in Lucknow/Indian small-town warmth by <strong>Ruskin Bond</strong>, fifteen-year-old experienced pickpocket <strong>Hari Singh</strong> (who changes aliases monthly to evade police) targets 25-year-old struggling writer <strong>Anil</strong>—tall, lean, easy-going, and trusting. Even though Hari cooks terribly on night one (Anil gives the food to a stray dog!), Anil lets him stay, teaches him to cook, write his name, and add numbers, and casually ignores the one rupee Hari skims daily from bazaar groceries.</p>
        <p>One evening, Anil returns with <strong>600 rupees</strong> in fifty-rupee notes earned by selling a book to a publisher and tucks them under his mattress. Yielding to old habit, Hari steals the bundle while Anil sleeps and dashes to the station for the <strong>10:30 Lucknow Express</strong>. Yet as the train pulls out, Hari finds himself alone on the deserted platform—realising he has nowhere to stay and, far worse, has thrown away his only chance to become a truly educated, respected man! Drenched in chilly November rain, he slips the damp notes back under the mattress. Next morning, Anil hands him a <strong>still-wet 50-rupee note</strong> with a gentle smile—promising to pay him regularly and start teaching whole sentences!</p>

        <h2>2. Character &amp; Theme Table</h2>
        <table>
          <thead><tr><th>Character</th><th>Traits &amp; Motivation</th><th>Key Insight</th></tr></thead>
          <tbody>
            <tr><td><strong>Hari Singh (15)</strong></td><td>Street-smart, observant, conflicted; craves respect &amp; literacy</td><td>Chooses long-term dignity over temporary cash</td></tr>
            <tr><td><strong>Anil (25)</strong></td><td>Unconventional, trusting, forgiving, earns irregularly by fits and starts</td><td>Silent grace and forgiveness achieve what police handcuffs never could</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did Hari Singh Say It Was Hard to Rob a Careless Man Like Anil?</span>
          <p><strong>Answer:</strong> Greedy men show fear, and rich men show anger when robbed, whereas a trusting, carefree man like Anil doesn't even notice—taking away all the thrill and leaving the thief feeling guilty!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Hari Singh Return the 600 Rupees?</span>
          <p><strong>Answer:</strong> On the cold bench at the maidan, Hari realised that stolen cash lasts briefly, whereas learning to write whole sentences could someday bring him honour and far more than a few hundred rupees—plus he couldn't bear the hurt look on Anil's face when he discovered lost trust, not lost money.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Do We Know Anil Discovered the Theft Yet Forgave Hari?</span>
          <p><strong>Answer:</strong> The 50-rupee note Anil handed Hari next morning was still damp from the night's rain, proving Anil knew what happened—yet neither his eyes nor his lips showed a trace of anger.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember</span>
          <p>Notice Hari's insightful psychology: Anil wouldn't feel sad over losing money, he would feel sad over the <strong>loss of trust</strong>—which is why silent forgiveness reformed Hari completely.</p>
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
        {
          text: "According to Hari Singh, how do different men react when robbed?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The greedy man shows fear" },
            { id: "b", text: "The rich man shows anger" },
            { id: "c", text: "The poor man shows acceptance" },
            { id: "d", text: "Everyone rewards the thief cheerfully" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Hari reflects on faces of robbed victims: greedy show fear, rich show anger, poor show acceptance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Hari Singh find Anil 'the most trusting person I had ever met'—and why did that make robbing him harder?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Anil locked his money in an iron safe every night" },
            { id: "b", text: "Anil gave Hari a key to the door and trusted him completely, making theft feel pointless and guilt-inducing" },
            { id: "c", text: "Anil threatened to hand Hari over to the Lucknow police" },
            { id: "d", text: "Anil kept a fierce guard dog outside his room" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Hari observed that it is easy to rob a greedy man who deserves it, 'but it's difficult to rob a careless man—sometimes he doesn't even notice he's been robbed, and that takes all the pleasure out of the work.'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the word 'unlined' mean in Hari's observation: 'Anil's face was clear and unlined; even I had more marks on my face'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Without wrinkles of worry, deceit, or harsh life scars" },
            { id: "b", text: "Painted with bright colours" },
            { id: "c", text: "Hidden behind a thick beard" },
            { id: "d", text: "Covered in ink stains" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Anil's peaceful, unlined face contrasts with Hari Singh's scarred face, symbolising Anil's honest innocence versus Hari's troubled criminal past.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What ultimately stopped Hari Singh from boarding the 10:30 Express to Lucknow after stealing the 600 rupees?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The ticket collector caught him without a ticket" },
            { id: "b", text: "He realised that learning to read, write, and add numbers could earn him far greater respect and success than petty theft" },
            { id: "c", text: "The train had already left the station five minutes early" },
            { id: "d", text: "He dropped the bundle of notes into a drain" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Standing alone in the chilly rain at the maidan, Hari realised he was throwing away education ('whole sentences, I knew, could one day bring me more than a few hundred rupees') and Anil's genuine trust.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: When Hari Singh first cooked a meal for Anil, it was so delicious that Anil hired him as a permanent chef on high wages.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The meal Hari cooked on the first night was so terrible that Anil gave it to a stray dog and told Hari to be off—before relenting and teaching him how to cook.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true details about Anil's character and profession in Ruskin Bond's 'The Thief's Story':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He made money by fits and starts, writing articles for magazines" },
            { id: "b", text: "He was a tall, lean, easy-going, kind, and simple young man of about 25" },
            { id: "c", text: "He quietly forgave Hari without shaming him, promising to pay him regularly and resume teaching sentences" },
            { id: "d", text: "He reported Hari to the magistrate as soon as he saw the damp notes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Anil's silent forgiveness—offering a fifty-rupee note and continuing writing lessons despite knowing the notes were rain-dampened—transforms Hari completely.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Midnight Visitor",
      description:
        "Ch. 3 by Robert Arthur — Presence of mind over brute force as unassuming secret agent Ausable outwits armed rival Max.",
      htmlContent: `
        <h2>1. Story Progression &amp; Psychological Suspense</h2>
        <p>Romantic young thriller writer <strong>Fowler</strong> spends an evening with secret agent <strong>Ausable</strong> expecting glamorous gunfights, dark beauties, and coded messages—only to feel let down meeting a very fat, sloppy man speaking poor French and German with a New England accent in a drab sixth-floor Paris hotel room! Yet Ausable promises Fowler will soon see an important paper concerning <em>new missiles</em>.</p>
        <p>Entering the room, Fowler freezes: slender, fox-faced rival spy <strong>Max</strong> stands halfway across the room holding a small automatic pistol to seize the missile report! Keeping calm, Ausable sits heavily in an armchair and complains loudly to the hotel management about a bothersome <strong>balcony</strong> beneath his window extending from the next apartment—claiming someone broke in that way last month too! Minutes later, a sudden knock at the door makes Max tense; Ausable smiles calmly and says it must be the <strong>police</strong> he asked to check on him because of the vital report. Panicked, Max backs out onto the sill and drops onto the "balcony"—only to scream once on his six-floor plunge, because <strong>there was no balcony at all</strong>! Waiter <strong>Henry</strong> walks in calmly with the drinks Ausable had ordered earlier.</p>

        <h2>2. Character Contrast Table</h2>
        <table>
          <thead><tr><th>Character</th><th>Appearance vs. Reality</th><th>Decisive Moment</th></tr></thead>
          <tbody>
            <tr><td><strong>Ausable</strong></td><td>Looks fat, slow, and ordinary; actually razor-sharp, composed, and inventive</td><td>Plants the believable balcony lie + exploits Henry's scheduled knock</td></tr>
            <tr><td><strong>Max</strong></td><td>Looks cunning and dangerous with a pistol; actually gullible under pressure</td><td>Jumps straight out of a 6th-floor window without checking</td></tr>
            <tr><td><strong>Fowler</strong></td><td>Bored writer seeking romantic thrill; left breathless by real espionage</td><td>Witnesses presence of mind defeating lethal firepower</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did Ausable Defeat Max Without Touching a Weapon?</span>
          <p><strong>Answer:</strong> Through rapid improvisation and psychological manipulation: he fabricated a convincing complaint about a recurring balcony intrusion and used Henry's scheduled knock as a "police check", cornering Max into eliminating himself.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Was Max Believably Tricked by the Balcony Story?</span>
          <p><strong>Answer:</strong> Ausable delivered the lie casually while complaining about the hotel management (and hadn't even aimed it as a threat), and Max admitted he had entered using a passkey—never suspecting the room had no balcony!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Did Fowler's View of Ausable Change?</span>
          <p><strong>Answer:</strong> Initially disillusioned by Ausable's dull appearance and dreary hotel, Fowler ended the night completely thrilled—discovering true intelligence work relies on cool wit, not movie clichés.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check Every Detail</span>
          <p>Max entered the room using a <strong>passkey</strong> (NOT through a window!), and the waiter's name was <strong>Henry</strong> bringing a tray with a bottle and two glasses.</p>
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
        {
          text: "How had Max actually entered Ausable's sixth-floor hotel room before they arrived?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By climbing up the drainpipe" },
            { id: "b", text: "Using a passkey" },
            { id: "c", text: "Breaking down the door" },
            { id: "d", text: "Through the balcony" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Max explicitly tells Ausable he used a passkey and didn't know about the balcony—which made Ausable's bluff work!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why was young writer Fowler initially disappointed upon meeting secret agent Ausable?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ausable refused to answer any of Fowler's questions" },
            { id: "b", text: "Instead of glamorous espionage, pistol-cracking action, and dark-eyed beauties, Ausable was fat, sloppy, spoke with an American accent, and stayed in a gloomy French hotel" },
            { id: "c", text: "Ausable had forgotten his passport in Berlin" },
            { id: "d", text: "Fowler wanted to interview Max instead" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Fowler expected thrilling movie-like mystery and felt let down by Ausable's ordinary appearance and dull evening—until Ausable outwitted Max in seconds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does Robert Arthur build suspense when Max confronts Ausable inside the hotel room?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ausable calmly invents a detailed story about a non-existent balcony below the window and pretends the knocking is the police" },
            { id: "b", text: "Fowler leaps across the bed to disarm Max" },
            { id: "c", text: "Ausable shoots Max with a hidden pistol" },
            { id: "d", text: "The lights go out because of a thunderstorm" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Ausable turns his own annoyance about a fictional balcony into a psychological trap, making Max believe he can hide outside when the 'police' knock.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What irony underlies Ausable's casual final remark to Fowler: 'No, he won't return'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ausable had secretly paid Max to move to another city" },
            { id: "b", text: "Having dropped six floors onto concrete where no balcony existed, Max could never survive or return" },
            { id: "c", text: "The waiter Henry arrested Max in the lobby" },
            { id: "d", text: "Max climbed safely down a fire escape" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Ausable's calm tone contrasts sharply with the deadly reality: Max fell six storeys to his doom after trusting Ausable's fabricated balcony.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: The important report that Max wanted to seize at gunpoint concerned several new missiles.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Ausable told Fowler he was awaiting a very important paper concerning some new missiles, for which men and women had risked their lives.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL traits that prove Ausable is a master secret agent despite his unremarkable exterior:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Unflappable composure even with an automatic pistol aimed at him" },
            { id: "b", text: "Lightning-fast mental improvisation linking a fictional balcony to the waiter's knock" },
            { id: "c", text: "Deep understanding of human panic under pressure" },
            { id: "d", text: "Superior hand-to-hand martial arts strength" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Ausable triumphs purely through presence of mind, calm acting, and quick wit—not physical muscle or gunplay.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Question of Trust",
      description:
        "Ch. 4 by Victor Canning — Gentleman thief Horace Danby gets outsmarted by an equally clever thief at Shotover Grange.",
      htmlContent: `
        <h2>1. Plot &amp; Situational Irony</h2>
        <p>Fifty-year-old unmarried lock-maker <strong>Horace Danby</strong> appears "good and respectable"—yet steals carefully from one rich safe every year to secretly buy <strong>rare, expensive books</strong> through an agent. Having studied <strong>Shotover Grange</strong> for two weeks (learning wiring, paths, the London trip of the family, and even the dog <strong>Sherry's</strong> name while the servants go to a movie), Horace slips inside despite his <strong>hay fever</strong> triggered by a bowl of flowers on the table.</p>
        <p>Just as he begins opening the safe behind a painting holding <strong>&#163;15,000 worth of jewels</strong>, a confident young lady dressed in red enters smoothly, pets Sherry affectionately, and poses as the house mistress who unexpectedly returned and forgot the safe numbers! Terrified of prison, Horace removes his gloves to pass her a lighter, cracks open the safe <strong>bare-handed</strong>—leaving his <strong>fingerprints everywhere</strong>—and hands over the jewels in exchange for freedom. Two days later, police arrest him: the real owner's wife is a sharp-tongued woman of sixty! Serving as assistant prison librarian, Horace now fumes whenever anyone mentions <em>"honour among thieves"</em>.</p>

        <h2>2. Character &amp; Clue Analysis Table</h2>
        <table>
          <thead><tr><th>Detail</th><th>Role in the Deception</th></tr></thead>
          <tbody>
            <tr><td><strong>The Lady in Red</strong></td><td>Spoke quietly with calm authority; knew Sherry's name; dressed naturally—convincing Horace she belonged there</td></tr>
            <tr><td><strong>Horace's Gloves</strong></td><td>Worn to hide fingerprints; removed to light her cigarette and open the safe—sealing his arrest!</td></tr>
            <tr><td><strong>Hay Fever</strong></td><td>Sneezing alerted the lady thief to his exact location inside the drawing room</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did the Lady in Red Fool Horace Danby?</span>
          <p><strong>Answer:</strong> Through flawless poise, theatrical authority, familiarity with the family dog Sherry, and exploiting Horace's panic over prison—pretending she forgot the safe combination so he did the burglary and took the blame.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Horace Hate the Phrase 'Honour Among Thieves'?</span>
          <p><strong>Answer:</strong> Because a fellow criminal manipulated his trust cleanly, walked away with &#163;15,000 in jewels, and left Horace's bare fingerprints at the crime scene to take the fall.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Was Horace Danby Truly 'Good and Respectable'?</span>
          <p><strong>Answer:</strong> Not wholly—stealing once a year for an intellectual hobby like rare books is still theft; Victor Canning shows crime never stays harmless or respectable.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Details</span>
          <p>Remember the estate name <strong>Shotover Grange</strong>, the dog <strong>Sherry</strong>, jewel value <strong>&#163;15,000</strong>, and Horace's final job as <strong>assistant librarian in prison</strong>.</p>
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
        {
          text: "How did Horace Danby keep the house dog Sherry quiet while breaking into Shotover Grange?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He fed Sherry sleeping pills" },
            { id: "b", text: "He called Sherry by her right name and showed love" },
            { id: "c", text: "He locked Sherry in the kitchen" },
            { id: "d", text: "He bribed the gardener" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Horace noted that the best way to keep dogs quiet is to call them by their right names and show love.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did neighbours consider Horace Danby 'a good, honest citizen'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He donated free books to the village school every Sunday" },
            { id: "b", text: "He was an unmarried fifty-year-old who ran a successful lock-making business with two helpers" },
            { id: "c", text: "He served as the town's part-time magistrate" },
            { id: "d", text: "He never left his house after sunset" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Except for his secret annual burglary to buy rare, expensive books, Horace appeared to be a respectable, quiet lockmaker.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What physical clue betrayed Horace Danby's presence inside the Shotover Grange drawing room before the lady in red spoke?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He dropped his heavy toolkit on the marble floor" },
            { id: "b", text: "A bowl of flowers on the table triggered his hay fever, causing him to sneeze loudly" },
            { id: "c", text: "He accidentally turned on the radio" },
            { id: "d", text: "Sherry barked loudly at the window" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Horace suffered from hay fever in summer; the scent of flowers tickled his nose and made him sneeze repeatedly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does Horace Danby get furious whenever anyone talks about 'honour among thieves'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He believes thieves should always surrender to police" },
            { id: "b", text: "Another thief—the clever lady in red—tricked him into opening the safe bare-handed and left him to go to prison while she escaped with the jewels" },
            { id: "c", text: "His two assistants stole money from his lock shop" },
            { id: "d", text: "A fellow inmate in prison stole his rare books" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Having trusted the lady's pose as the mistress of the house, Horace broke open the safe for her without gloves—getting jailed while a fellow thief kept the £15,000 worth of jewels.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: At the end of 'A Question of Trust', Horace Danby became the chief librarian of the prison where he worked.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The text explicitly says Horace is now the *assistant* librarian in the prison—not chief librarian!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Select ALL clever tactics the young lady in red used to outsmart Horace Danby:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Calmly rubbing Sherry and adjusting ornaments on the mantelpiece as if she belonged there" },
            { id: "b", text: "Threatening to call the police unless Horace opened the safe for her 'forgotten' jewels" },
            { id: "c", text: "Lighting her cigarette with Horace's lighter while persuading him to remove his gloves" },
            { id: "d", text: "Showing Horace a forged letter from the London servants" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Her poised body language, calm blackmail about needing her jewels for a party, and offering a cigarette got Horace to drop his guard and leave fingerprints everywhere.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Footprints Without Feet",
      description:
        "Ch. 5 by H.G. Wells — How eccentric scientist Griffin misuses his discovery of human invisibility for crime and chaos.",
      htmlContent: `
        <h2>1. Story Progression &amp; Moral Warning</h2>
        <p>Two London boys gasp watching fresh muddy footprints appear out of thin air down a staircase! The invisible walker is <strong>Griffin</strong>, a brilliant yet <strong>lawless scientist</strong> who swallowed rare drugs turning the human body as transparent as a sheet of glass while remaining solid. Instead of serving humanity, Griffin sets fire to his landlord's house for revenge and flees naked into bitter mid-winter London air.</p>
        <p>Slipping into a big London store at closing time, he steals warm clothes, shoes, an overcoat, meat, coffee, and sweets—oversleeping until assistants chase him back into naked invisibility! He next raids a theatrical company on Drury Lane for bandages, dark glasses, a false nose, bushy whiskers, and a hat before taking a train to quiet <strong>Iping village</strong>, booking two rooms at Mrs. Hall's <em>Coach and Horses</em> inn. When his stolen cash runs dry, Griffin burgles the clergyman's desk invisibly, hurls Mrs. Hall's furniture around her "haunted" room, and finally escapes village constable <strong>Mr. Jaffers</strong> by stripping off every bandage and garment—knocking Jaffers unconscious in thin air!</p>

        <h2>2. Episode &amp; Theme Table</h2>
        <table>
          <thead><tr><th>Setting</th><th>Griffin's Misuse of Power</th><th>Consequence / Lesson</th></tr></thead>
          <tbody>
            <tr><td><strong>Landlord's House (London)</strong></td><td>Arson out of spite before turning invisible</td><td>Becomes a homeless wanderer in freezing weather</td></tr>
            <tr><td><strong>London Store &amp; Drury Lane</strong></td><td>Steals clothes, food, and theatrical disguises; strikes shopkeeper</td><td>Violence escalates into habitual criminality</td></tr>
            <tr><td><strong>Iping Inn &amp; Clergyman's Study</strong></td><td>Burgles desk; terrorises Mrs. Hall; assaults Constable Jaffers</td><td>Total isolation and public pursuit</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Was Mrs. Hall Convinced Her Room Was Haunted?</span>
          <p><strong>Answer:</strong> Entering the seemingly empty room with her husband, she saw Griffin's hat leap off the bedpost into her face, and the bedroom chair sprang alive—charging straight at her and pushing both out of the room before slamming the door shut!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Was Griffin Wandering the Streets Without Clothes in January?</span>
          <p><strong>Answer:</strong> His invisibility applied only to his body, not his clothes—if he wore garments he became visible, yet naked he froze in mid-winter chill and left footprints in mud or soot!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — H.G. Wells's Warning About Science Without Ethics</span>
          <p><strong>Answer:</strong> Griffin had genius to conquer invisibility, yet zero moral conscience—proving scientific breakthroughs without empathy bring harm rather than progress.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Names</span>
          <p>Remember the village is <strong>Iping</strong>, the inn is <strong>Coach and Horses</strong>, the innkeeper is <strong>Mrs. Hall</strong>, and the headless constable's opponent is <strong>Mr. Jaffers</strong>.</p>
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
        {
          text: "Where did Griffin obtain bandages, dark glasses, a false nose, and big bushy side-whiskers to hide his invisibility?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "At a hospital in Iping" },
            { id: "b", text: "From a theatrical company shop in Drury Lane" },
            { id: "c", text: "From Mrs. Hall's attic" },
            { id: "d", text: "From the clergyman's house" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "He hurried to Drury Lane (centre of the theatre world) and robbed a theatrical costume shop.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did two boys in London stare in amazement at the muddy footprints on the steps of a house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The footprints belonged to a giant bear" },
            { id: "b", text: "Fresh muddy imprints of bare feet kept appearing out of nowhere without any visible person making them" },
            { id: "c", text: "The steps were painted with invisible ink" },
            { id: "d", text: "The footprints walked straight up a brick wall" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Griffin had stepped in mud while fleeing his landlord's burning house; as he walked invisible and naked in the London chill, muddy prints appeared mysteriously.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Griffin survive the bitter mid-winter cold after slipping into a big London store at closing time?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He lit a campfire inside the shoe department" },
            { id: "b", text: "He broke open boxes to wear warm clothes, shoes, an overcoat, and hat, feasted on cold meat, coffee, sweets, and wine, and slept on quilts" },
            { id: "c", text: "He borrowed money from the night watchman" },
            { id: "d", text: "He hid inside a heated delivery truck" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Unseen inside the closed store, Griffin dressed warmly, ate generously from the grocery counter, and slept comfortably on a pile of quilts until morning.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does H.G. Wells warn readers about through Griffin's downfall from 'brilliant scientist' to 'lawless person'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Scientists should never study optics or human physiology" },
            { id: "b", text: "Scientific brilliance divorced from ethics, empathy, and self-control turns a discoverer into a menace to society" },
            { id: "c", text: "Village inns should not accept winter guests" },
            { id: "d", text: "Invisibility formulas only work in warm weather" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Instead of using his breakthrough for human welfare, vengeful and selfish Griffin resorts to arson, theft, and assault, demonstrating that knowledge without conscience corrupts.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In Iping, Mrs. Hall suspected that the strange furniture hitting her and her husband out of their own bedroom was caused by witchcraft.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. When the chair sprang alive and pushed them out of the room, hysterical Mrs. Hall blamed spirits and later suspected the odd scientist of witchcraft.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL unlawful or violent acts committed by Griffin in the chapter:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Setting fire to his London landlord's house in revenge" },
            { id: "b", text: "Striking the shopkeeper in Drury Lane from behind and robbing his cash" },
            { id: "c", text: "Stealing housekeeping money from the clergyman's desk in Iping" },
            { id: "d", text: "Presenting his discovery politely before the Royal Society" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Griffin committed arson, assault, and burglary at every turn—never sharing his research ethically with the scientific community.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Making of a Scientist",
      description:
        "Ch. 6 by Robert W. Peterson — Richard Ebright's journey from collecting monarch butterflies to a breakthrough theory on cell DNA.",
      htmlContent: `
        <h2>1. Biography &amp; Scientific Milestones</h2>
        <p><strong>Richard H. Ebright</strong> grew up curious north of Reading, Pennsylvania. Because his father died when he was in third grade, his <strong>mother</strong> became his lifelong companion—taking him on trips, buying telescopes, microscopes, cameras, and mounting materials, and inventing nightly learning tasks when he had no friends nearby. By second grade he had collected all 25 species of butterflies around his hometown—and nearly stopped until his mother gifted him <strong><em>The Travels of Monarch X</em></strong>, which invited readers to tag migrating monarch butterflies for <strong>Dr. Frederick A. Urquhart</strong>.</p>
        <p>Losing at his 7th-grade county science fair (where he merely displayed frog tissue slides) proved a crucial wake-up call: real science requires <strong>conducting experiments, not neat displays</strong>! Next year he investigated a viral disease killing monarch caterpillars; later he tested whether Viceroy butterflies mimic poisonous Monarchs to survive birds; in high school, studying <strong>twelve tiny gold spots on a monarch pupa</strong> led him and a friend to build a device proving the spots secreted a vital growth hormone—ultimately unlocking his celebrated theory on <strong>how cells read their DNA blueprint</strong>, published in <em>Proceedings of the National Academy of Science</em> while still at Harvard!</p>

        <h2>2. Milestones &amp; Mentors Table</h2>
        <table>
          <thead><tr><th>Stage / Mentor</th><th>Key Contribution to Ebright's Growth</th></tr></thead>
          <tbody>
            <tr><td><strong>Mother</strong></td><td>Gifted <em>The Travels of Monarch X</em>, equipment, and nightly intellectual encouragement</td></tr>
            <tr><td><strong>7th-Grade Science Fair Loss</strong></td><td>Taught him winners run real experiments rather than pretty slides</td></tr>
            <tr><td><strong>Gold Spots Experiment</strong></td><td>Proved spots produce a growth hormone &rarr; led to hormone chemical structure &amp; DNA reading theory</td></tr>
            <tr><td><strong>Richard A. Weiherer (Social Studies Teacher)</strong></td><td>Praised Ebright's competitive spirit—wanting to win not for prizes, but to do his best; balanced science with debating, Model UN, canoeing, and photography</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — What Three Qualities Make a First-Rate Scientist According to the Chapter?</span>
          <p><strong>Answer:</strong> (1) A first-rate, analytical mind; (2) insatiable curiosity; and (3) the will to win for the right reasons (striving for excellence rather than mere trophy-hunting).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — How Did Photography of Hormone X-Rays Lead to His DNA Breakthrough?</span>
          <p><strong>Answer:</strong> Working at the Walter Reed Army Institute of Research with X-ray photos of the monarch hormone's chemical structure, Ebright suddenly realised how cells read DNA—the blueprint of life controlling heredity!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Was Ebright's College Roommate James R. Wong Important?</span>
          <p><strong>Answer:</strong> Together they drew pictures and built plastic molecular models showing how DNA reading worked, co-authoring the landmark <em>PNAS</em> paper—proving teamwork powers modern science.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember Exact Details</span>
          <p>The book was <strong><em>The Travels of Monarch X</em></strong>, the researcher was <strong>Dr. Frederick A. Urquhart</strong> (Toronto), and Ebright's hometown had <strong>25 species</strong> of butterflies.</p>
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
        {
          text: "Select ALL hobbies/activities Ebright excelled at alongside scientific research:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Champion debater and public speaker" },
            { id: "b", text: "Good canoeist and all-around outdoors-person" },
            { id: "c", text: "Expert nature photographer" },
            { id: "d", text: "Professional opera singer" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Ebright balanced science with debating, canoeing, Model UN, and expert photography.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why had Richard Ebright nearly finished collecting butterflies by second grade, and what kept his scientific interest alive?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "His mother took away his butterfly nets so he could focus on astronomy" },
            { id: "b", text: "He had collected all 25 local species by second grade, and Dr. Urquhart's invitation at the end of 'The Travels of Monarch X' inspired him to tag monarchs for migration research" },
            { id: "c", text: "Butterflies became extinct in Reading, Pennsylvania" },
            { id: "d", text: "He preferred raising frogs to studying insects" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Though Ebright nearly finished collecting local species, 'The Travels of Monarch X' invited readers to tag butterflies for Dr. Urquhart, launching real research.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What was the turning point that changed Ebright's approach after he lost at his seventh-grade county science fair?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He decided never to enter science fairs again" },
            { id: "b", text: "Seeing other winners do real experiments—not just neat slides of frog tissues—he resolved to conduct genuine experimental investigations" },
            { id: "c", text: "He complained to the judges that his display deserved first prize" },
            { id: "d", text: "He switched from biology to pure mathematics" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Losing with mere frog tissue slides taught Ebright that true science demands testable hypotheses and real experiments rather than tidy displays.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How did Ebright's research on the hormone from monarch pupa gold spots lead to a major breakthrough on how cells read their DNA?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "While studying X-ray photos of the hormone's chemical structure, he realised how a cell can 'read' the blueprint of its DNA" },
            { id: "b", text: "He used monarch wings to cure viral diseases in cattle" },
            { id: "c", text: "He invented a microscope made of butterfly scales" },
            { id: "d", text: "He proved DNA exists only in insects" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "While at Harvard examining X-ray diffraction photos of the monarch hormone structure, Ebright conceived his landmark theory of how cells read DNA—the blueprint of life.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In his eighth-grade project, Ebright tried to find the cause of a viral disease that killed nearly all monarch caterpillars every few years, suspecting it was carried by a beetle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Though raising caterpillars alongside beetles did not produce real results that year, conducting the experiment itself won him a prize and pushed him forward.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL key ingredients that Robert W. Peterson says make a first-rate scientist, as shown in Richard Ebright:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Start with a first-rate mind" },
            { id: "b", text: "Add deep curiosity" },
            { id: "c", text: "Mix in the competitive will to win—not just for prizes, but to do the very best job possible" },
            { id: "d", text: "Avoid all hobbies, debating, and outdoor activities" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Peterson sums up Ebright's success as a first-rate mind + curiosity + the will to win for the right reasons; Ebright was also a champion debater, canoeist, and photographer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Necklace",
      description:
        "Ch. 7 by Guy de Maupassant — How Matilda Loisel's vanity, discontent, and false pride bring ten years of unnecessary ruin.",
      htmlContent: `
        <h2>1. Plot Progression &amp; Tragic Irony</h2>
        <p>Master French short-story writer <strong>Guy de Maupassant</strong> depicts pretty <strong>Matilda (Mathilde) Loisel</strong>, who believes she was born for silk salons and aristocratic banquets—yet married a modest clerk at the Board of Education, <strong>M. Loisel</strong>. When her loving husband proudly secures an exclusive invitation to the Minister's ball, Matilda weeps over having nothing to wear. Selflessly, M. Loisel hands over <strong>400 francs</strong> saved for a hunting gun so she can buy a dress, and suggests borrowing jewellery from her wealthy convent schoolmate <strong>Mme Forestier</strong>—from whose jewel box Matilda chooses a dazzling diamond necklace.</p>
        <p>At the ball, Matilda is the undisputed belle, dancing joyfully until 4 AM. Back at her shabby apartment, she glances in the mirror and screams—<strong>the necklace is gone!</strong> Too proud to confess, M. Loisel searches the streets and police offices in vain, then borrows from usurers at ruinous rates to buy an identical replacement at Palais-Royal for <strong>36,000 francs</strong> (bargained down from 40,000). To repay the debt, the Loisels dismiss their maid, move to a cheap garret, and endure <strong>ten years</strong> of gruelling manual labour—leaving Matilda rough-handed and aged. Meeting Mme Forestier one Sunday on the Champs-Elys&eacute;es, Matilda proudly tells the whole truth—only to hear the devastating blow: <em>"Oh, my poor Matilda! Mine were false. They were not worth over five hundred francs!"</em></p>

        <h2>2. Character &amp; Moral Contrast Table</h2>
        <table>
          <thead><tr><th>Character</th><th>Key Qualities</th><th>Financial / Moral Consequence</th></tr></thead>
          <tbody>
            <tr><td><strong>Matilda Loisel</strong></td><td>Vain, discontented, status-obsessed, yet fiercely proud &amp; hardworking once indebted</td><td>Sacrifices 10 years of youth for one night of borrowed glamour</td></tr>
            <tr><td><strong>M. Loisel</strong></td><td>Content, devoted, selfless, loyal husband</td><td>Gives up 400-franc savings + 18,000-franc inheritance + works nightly copying papers</td></tr>
            <tr><td><strong>Mme Forestier</strong></td><td>Rich, warm-hearted, trusting friend</td><td>Lent a 500-franc imitation ("paste") necklace freely</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — What Was the Real Cause of Matilda's Ten-Year Ruin?</span>
          <p><strong>Answer:</strong> Not the loss itself, but her vanity (refusing to go in simple flowers), discontent with her modest life, and false pride that kept her from confessing the loss immediately to Mme Forestier.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did Matilda Avoid Visiting Mme Forestier Earlier?</span>
          <p><strong>Answer:</strong> Seeing her former schoolmate's wealth and luxury made Matilda suffer bitterly from envy and self-pity upon returning to her modest flat.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Moral Lesson for Students</span>
          <p><strong>Answer:</strong> Live within your means, practise gratitude, and value honesty above hollow appearances—truthfulness at the right moment can prevent years of unnecessary suffering.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exact Figures</span>
          <p>Dress cost = <strong>400 francs</strong>; replacement shop price = <strong>40,000 francs bargained to 36,000 francs</strong> (18,000 inherited + 18,000 borrowed); original false necklace = at most <strong>500 francs</strong>; repayment duration = <strong>10 years</strong>.</p>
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
        {
          text: "What had M. Loisel originally saved the 400 francs for before giving them to Matilda for a ball dress?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To buy a new horse" },
            { id: "b", text: "To buy a gun for weekend lark-shooting with friends" },
            { id: "c", text: "To travel to London" },
            { id: "d", text: "To buy rare books" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "He had saved exactly 400 francs to buy a gun for hunting larks in Nanterre the following summer.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Matilda Loisel suffer incessantly at the start of the story even though her husband was a caring clerk?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Her husband treated her cruelly and starved her" },
            { id: "b", text: "She felt born for luxuries and aristocratic elegance, torturing herself over her shabby apartment and plain life" },
            { id: "c", text: "She had failed her college examinations" },
            { id: "d", text: "Mme Forestier bullied her publicly every day" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Driven by vanity and daydreams of tapestries, silver, and delicacies, Matilda resented her modest middle-class life.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When Matilda worried about attending the Minister's ball without jewels, what sensible suggestion did M. Loisel make before she turned to Mme Forestier?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She should wear fresh natural flowers, which looked chic in that season" },
            { id: "b", text: "She should skip the ball and stay home" },
            { id: "c", text: "She should buy imitation pearls for ten francs" },
            { id: "d", text: "She should borrow a crown from the Minister's wife" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Practical M. Loisel suggested wearing natural flowers—only for Matilda to reject it as humiliating among rich women, prompting her to borrow from Mme Forestier.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What bitter irony defines the climax of Guy de Maupassant's 'The Necklace'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Loisels discovered the real necklace hidden inside their own coat lining after ten years" },
            { id: "b", text: "Matilda sacrificed her youth and 36,000 francs to replace an imitation necklace worth barely 500 francs" },
            { id: "c", text: "Mme Forestier had secretly stolen Matilda's ball gown" },
            { id: "d", text: "M. Loisel was promoted to Minister immediately after paying the debt" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Had Matilda been honest about losing the necklace instead of hiding it out of pride, she would have discovered it was paste (false) and avoided ten years of ruin.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: At the Palais-Royal shop, the jeweller sold the replacement diamond necklace to the Loisels for 40,000 francs after bargaining.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The necklace was priced at 40,000 francs, but the Loisels bargained it down to 36,000 francs (using 18,000 from M. Loisel's father's inheritance and borrowing the rest).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL hardships Matilda and her husband endured over ten years to clear the debt:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Dismissed their maid and moved into a cramped attic garret" },
            { id: "b", text: "Matilda washed greasy pots, carried heavy water pails, and haggled over every sou at the market" },
            { id: "c", text: "M. Loisel worked evenings keeping merchants' accounts and copying manuscripts at five sous a page" },
            { id: "d", text: "They emigrated to America to avoid their creditors" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "They stayed in Paris and worked tirelessly with fierce honesty—dismissing the maid, moving to a garret, and taking extra evening work—until every franc of interest was repaid.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Bholi",
      description:
        "Ch. 8 by K.A. Abbas — How education and a compassionate teacher transform timid, stammering Sulekha into a courageous woman.",
      htmlContent: `
        <h2>1. Narrative Arc &amp; Social Backdrop</h2>
        <p>Written by <strong>Khwaja Ahmad Abbas</strong>, <em>Bholi</em> traces the inspiring transformation of <strong>Sulekha</strong>, fourth daughter of prosperous Numberdar <strong>Ramlal</strong>. Falling off a cot at 10 months damaged part of her brain; at age two, an attack of smallpox left permanent black pockmarks across her body; and she didn't speak until age five—stammering thereafter so everyone mocked her as <strong>Bholi ("simpleton")</strong>. Even her own family treated her as a burden, giving her old hand-me-downs and worrying nobody would marry her.</p>
        <p>When a primary school for girls opens in the village, the <strong>Tehsildar</strong> urges Ramlal to set an example as a revenue official; his wife agrees only to send Bholi, reasoning no one would marry her anyway! At school, expecting fear, Bholi is greeted instead by a <strong>kind, soft-voiced teacher</strong> who comforts her stammer, gifts her a colourful picture book, and promises she will soon speak clearly and command respect. Years later, greedy old grocer <strong>Bishamber Nath</strong> (nearly Ramlal's age, limping, with grown children) agrees to marry Bholi without dowry—until he lifts her veil at the sacred fire, spots her pockmarks, and demands <strong>5,000 rupees</strong>! As Ramlal places his turban at Bishamber's feet weeping, Bholi speaks out clearly <em>without a single stammer</em>, throws the garland into the fire, rejects the mean old man, and vows to teach at her village school and care for her parents in old age.</p>

        <h2>2. Transformation Table: Bholi &rarr; Sulekha</h2>
        <table>
          <thead><tr><th>Aspect</th><th>Before School ("Bholi")</th><th>After Education ("Sulekha")</th></tr></thead>
          <tbody>
            <tr><td><strong>Speech</strong></td><td>Stammered terribly; terrified of ridicule</td><td>Clear, steady, courageous voice without a stammer</td></tr>
            <tr><td><strong>Self-Image</strong></td><td>Neglected, shy, felt worth less than family cow Lakshmi</td><td>Dignified, self-reliant woman defending self-respect</td></tr>
            <tr><td><strong>Future Path</strong></td><td>Passive victim of dowry &amp; mismatched marriage</td><td>Independent village schoolteacher caring for aged parents</td></tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did Bholi's Teacher Act Like an Artist?</span>
          <p><strong>Answer:</strong> With patience, gentle affection, and faith in Bholi's potential, the teacher erased decades of fear—so when Bholi boldly rejected Bishamber's dowry demand, the teacher watched from a corner like an artist admiring her completed masterpiece.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Does the Author Call Her 'Sulekha' in the Final Lines?</span>
          <p><strong>Answer:</strong> Calling her by her birth name <em>Sulekha</em> (meaning 'one who writes/shapes a fine destiny') marks the death of timid "Bholi" and the birth of an empowered, educated citizen.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Social Evils Exposed in 'Bholi'</span>
          <p><strong>Answer:</strong> Patriarchal bias against educating daughters (Ramlal's sons were sent to city colleges while girls stayed home), obsession with outer beauty, mismatched marriages, and the humiliating dowry system.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Detail Check</span>
          <p>Remember Ramlal's other three daughters: <strong>Radha</strong> (eldest), <strong>Mangla</strong> (second), and <strong>Champa</strong> (third); and Bishamber demanded <strong>5,000 rupees</strong> (Ramlal offered 2,000 first, which Bishamber refused).</p>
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
        {
          text: "Why did Ramlal's wife agree to send Bholi to the newly opened village school?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She strongly supported women's higher education" },
            { id: "b", text: "She feared nobody would marry Bholi because of her pockmarks and lack of sense anyway, so teachers could worry about her" },
            { id: "c", text: "The school offered free gold" },
            { id: "d", text: "Bholi begged to attend" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Ramlal needed to obey the Tehsildar, and his wife cynically reasoned Bholi had little marriage prospect anyway.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Sulekha earn the nickname 'Bholi' (the simpleton) in her childhood?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She loved telling funny jokes to villagers" },
            { id: "b", text: "At ten months she fell off a cot damaging part of her brain, later suffered disfiguring smallpox pockmarks at two, and stammered when she spoke at five" },
            { id: "c", text: "She refused to help her sisters with household chores" },
            { id: "d", text: "She walked barefoot across hot fields" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Brain injury in infancy, smallpox scars, and stammering made Bholi slow, timid, and neglected by her own family.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What transformed Bholi's terror into hope on her very first day in the village classroom?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The colourful pictures on the wall and the gentle, soothing voice of her teacher—unlike anyone she had heard at home" },
            { id: "b", text: "Her father stayed beside her desk all day" },
            { id: "c", text: "The other girls immediately made her class monitor" },
            { id: "d", text: "She received a bag of sweets from the Tehsildar" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Fascinated by the familiar animal pictures and touched by her teacher's warm patience and promise of a real book, Bholi felt a new life blossom.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the deeper significance of Bholi speaking clearly 'without even the slightest stammer' when she throws the wedding garland into the fire?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She had practised wedding speeches for months" },
            { id: "b", text: "Education and self-respect cured her fear, empowering Sulekha to confront greed and patriarchal humiliation boldly" },
            { id: "c", text: "She had taken throat medicine before the ceremony" },
            { id: "d", text: "Bishamber asked her to speak louder" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Her stammer was rooted in fear and low self-worth; rejecting a greedy, mean-spirited bridegroom marks her triumphant transition from timid 'Bholi' to dignified Sulekha.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: When Ramlal placed his turban at Bishamber's feet begging him not to humiliate the family, Bishamber kindly agreed to marry Bholi without any dowry.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Heartless Bishamber refused to budge ('Five thousand, or we go back'), forcing humiliated Ramlal to fetch the 5,000-rupee bundle until Bholi stopped the marriage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL reasons why Ramlal initially agreed to Bishamber Nath's marriage proposal for Bholi:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bishamber was a well-to-do grocer with his own house and several thousand rupees in the bank" },
            { id: "b", text: "He did not ask for dowry initially and came from another village unaware of Bholi's pockmarks and 'lack of sense'" },
            { id: "c", text: "Ramlal's wife feared Bholi would otherwise remain unmarried all her life" },
            { id: "d", text: "Bishamber was young, handsome, and barely twenty-two years old" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Bishamber was actually nearly the same age as Bholi's father (45–50), limped, and had grown-up children from his first marriage—yet her parents overlooked all of that due to his money and no initial dowry demand.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Book That Saved the Earth",
      description:
        "Ch. 9 by Claire Boiko — Sci-fi comedy play where the nursery rhyme book 'Mother Goose' foils a Martian invasion.",
      htmlContent: `
        <h2>1. Play Structure &amp; Sci-Fi Farce Plot</h2>
        <p>Set in the <strong>25th century</strong> inside the Museum of Ancient History, a Historian turns on a histroscope to explain how a dusty 20th-century book of nursery rhymes—<strong><em>Mother Goose</em></strong>—single-handedly stopped Mars from invading Earth in <strong>2040</strong>! Vain, balloon-headed Martian ruler <strong>Great and Mighty Think-Tank</strong> orders a probe crew (<strong>Captain Omega</strong>, <strong>Lieutenant Iota</strong>, and <strong>Sergeant Oop</strong>) into Centerville Public Library on Earth.</p>
        <p>Knowing nothing of books, Think-Tank makes hilarious blunders until his polite, clever apprentice <strong>Noodle</strong> gently nudges him to the truth: first Think-Tank calls books <em>"sandwiches"</em> (ordering Oop to eat a corner!); next he calls them <em>"ear communication devices"</em>; finally, after swallowing intelligence-boosting vitamins, the crew decodes <em>Mother Goose</em> rhymes aloud—which Think-Tank misinterprets literally in rising panic until he flees Mars to Alpha Centauri!</p>

        <h2>2. Think-Tank's Three Misinterpretations &amp; Character Contrast</h2>
        <table>
          <thead><tr><th>Nursery Rhyme Read</th><th>Think-Tank's Panicked Misreading</th></tr></thead>
          <tbody>
            <tr><td><em>"Mistress Mary, quite contrary..."</em> (cockle shells &amp; silver bells)</td><td>Earthlings have fused agriculture and mining—growing rare silver metals and high explosives in gardens!</td></tr>
            <tr><td><em>"Hey diddle diddle! The cat and the fiddle, the cow jumped over the moon..."</em></td><td>Earthlings have trained domesticated animals in musical culture and interplanetary space warfare!</td></tr>
            <tr><td><em>"Humpty Dumpty sat on a wall... had a great fall"</em> (showing Egg illustration)</td><td>Earthlings have captured Think-Tank's own balloon-head image and plan a massive invasion of Mars Central Control!</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Think-Tank vs. Apprentice Noodle</span>
          <p><strong>Think-Tank</strong> is arrogant, loud, and ignorant—stealing credit for every helpful suggestion Noodle offers. <strong>Noodle</strong> is humble, tactful, and observant—eventually replacing Think-Tank to build peaceful Earth-Mars friendship and even teaching Martians how to read!</p>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Did Noodle Tactfully Correct Think-Tank Without Offending Him?</span>
          <p><strong>Answer:</strong> Whenever Think-Tank blundered, Noodle bowed humbly calling it a "cloudy piece of information twirling in his head" or "insignificant data"—letting Think-Tank claim the idea as his own.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Was the 20th Century Called 'The Era of the Book'?</span>
          <p><strong>Answer:</strong> Because books existed on every conceivable subject from anteaters to Zulus, educating humanity—and unexpectedly saving Earth from Martian conquest!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Irony Behind Humpty Dumpty's Illustration</span>
          <p><strong>Answer:</strong> Seeing a round egg-shaped head looking just like his own giant balloon-head convinced narcissistic Think-Tank that Earthlings were plotting specifically to topple him from his wall!</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Dates &amp; Locations</span>
          <p>The Martian invasion happened in <strong>2040</strong>, the Historian narrates from the <strong>25th century</strong>, the Earth library was <strong>Centerville Public Library</strong>, and Think-Tank evacuated Mars to <strong>Alpha Centauri</strong> (100 million miles away).</p>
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
        {
          text: "Which nursery rhyme finally made Think-Tank scream in terror and evacuate Mars?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Twinkle, Twinkle, Little Star" },
            { id: "b", text: "Humpty Dumpty sat on a wall" },
            { id: "c", text: "Jack and Jill" },
            { id: "d", text: "Baa, Baa, Black Sheep" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Think-Tank mistook Humpty Dumpty's round head illustration for himself and read 'had a great fall' as Earth's plan to overthrow him!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the play's opening, why does the Historian in the 25th century praise the 'twenties' as 'the Era of the Book'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Electronic computers were banned worldwide in the 20th century" },
            { id: "b", text: "Books taught people everything—from anteaters to Zulus—and one dusty nursery-rhyme book even prevented a Martian invasion in 2040" },
            { id: "c", text: "Books were used as building bricks in 2040" },
            { id: "d", text: "Only Martians knew how to print encyclopaedias" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The Historian introduces the 2040 'martian invasion' that never happened because a simple Mother Goose rhyme book terrified Think-Tank.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "After Think-Tank mistook books for sandwiches, what second absurd guess did Apprentice Noodle gently suggest about their real use?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They were weapons that shot laser beams" },
            { id: "b", text: "Earthlings did not eat them, but used them as 'eye communication' rather than 'ear communication'" },
            { id: "c", text: "They were folded hats worn during rain" },
            { id: "d", text: "They were pillows for library visitors" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Tactful Noodle phrased every brilliant correction as a 'cloudy piece of information' so arrogant Think-Tank could claim credit—first 'ear communication', then 'eye communication' (reading).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How did Think-Tank absurdly misinterpret the line 'Mistress Mary, quite contrary, / How does your garden grow? / With cockle shells and silver bells...'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He thought Earthlings grew high explosives and rare silver metals right out of their soil alongside agricultural crops" },
            { id: "b", text: "He thought Earthlings worshipped seashells as gods" },
            { id: "c", text: "He concluded Earth had no fertile land for food" },
            { id: "d", text: "He believed Mistress Mary was a friendly Martian spy" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation: "Think-Tank panicked that Earthlings combined agriculture and mining—growing rare metals ('silver bells') and high explosives ('cockle shells') straight from the ground!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Sergeant Oop had to take a large bite out of a corner of the book when Think-Tank insisted it was a sandwich.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Obedient Sergeant Oop bit a corner of the 'sandwich' and grimaced that it wasn't delicious—just 'as dry as Martian dust.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL comical misunderstandings Think-Tank drew from Mother Goose rhymes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "From 'Hey Diddle Diddle', he believed Earthlings taught domesticated animals musical culture and space techniques (cows jumping over the moon)" },
            { id: "b", text: "From 'Humpty Dumpty', he mistook the picture of Humpty Dumpty's great fall for a warning that Earthlings were plotting to capture Mars Central Control and him!" },
            { id: "c", text: "He ordered his space crew to swallow vitamins to boost their intelligence before deciphering the 'code'" },
            { id: "d", text: "He concluded Earthlings were peaceful poets incapable of war" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Every nursery rhyme sent vain, paranoid Think-Tank deeper into terror—culminating in his fleeing to Alpha Centauri a hundred million miles away!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
