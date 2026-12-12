import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS5_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Santoor (NCERT NCF-SE 2025–26) — Engaging stories, poems, plays, vocabulary, grammar patterns, and values across 10 chapters.",
  books: [
    {
      title: "Class 5 Santoor — Complete Reading, Grammar & Vocabulary Companion",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF guide covering chapter summaries, character traits, poetic devices, grammar rules, and key vocabulary across all 10 chapters of Class 5 Santoor.",
      fileName: "class5-santoor-companion.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1 & 2: Everyday Humour, Wonder & Wisdom (Ch. 1 - 5)",
          lines: [
            "1. Papa's Spectacles: Poem about forgetfulness and searching everywhere for spectacles perched on Papa's own head; teaches observation and rhyming couplets.",
            "2. Gone with the Scooter: Story exploring responsibility, playful curiosity, and staying calm during unexpected mishaps.",
            "3. The Rainbow: Lyric poem celebrating the seven colours of the rainbow (VIBGYOR) bridging sky and earth; imagery and similes.",
            "4. The Wise Parrot: Folk tale demonstrating wit, clever communication, and how presence of mind solves tricky situations.",
            "5. The Frog: Light-hearted poem contrasting a lazy frog's habits with courtesy and helpfulness; rhyming pairs and action verbs.",
          ],
        },
        {
          heading: "Unit 3, 4 & 5: Water, Traditional Games, Fairness & Craft (Ch. 6 - 10)",
          lines: [
            "6. What a Tank!: Informative narrative on traditional rainwater harvesting tanks (tanka/kund) and water conservation.",
            "7. Gilli Danda: Cultural story highlighting traditional Indian outdoor games, teamwork, fair play, and joy without gadgets.",
            "8. The Decision of the Panchayat: Story of village justice, impartiality, and speaking the truth before elders.",
            "9. Vocation: Rabindranath Tagore's classic poem viewing a hawker, gardener, and watchman through a child's admiring eyes.",
            "10. Glass Bangles: Story celebrating Firozabad's traditional artisans, patience, craftsmanship, and pride in handmade art.",
          ],
        },
        {
          heading: "Class 5 Grammar & Writing Essentials",
          lines: [
            "- Parts of Speech: Nouns (common, proper, collective), Pronouns, Adjectives (degrees of comparison), Verbs (tenses), Adverbs.",
            "- Prepositions of place & time: in, on, under, beside, between, behind, before, after.",
            "- Punctuation: Capital letters, full stop, question mark, exclamation mark, apostrophe for possession (Papa's).",
            "- Poetic Devices: Rhyme scheme, alliteration, imagery, personification, and repetition.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 5 English — Santoor Term I Assessment (Ch. 1 to 5)",
      description:
        "Unit assessment covering Papa's Spectacles, Gone with the Scooter, The Rainbow, The Wise Parrot, and The Frog.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Papa's Spectacles",
        "Gone with the Scooter",
        "The Rainbow",
        "The Wise Parrot",
        "The Frog",
      ],
    },
    {
      title: "Class 5 English — Santoor Term II Assessment (Ch. 6 to 10)",
      description:
        "Unit assessment covering What a Tank!, Gilli Danda, The Decision of the Panchayat, Vocation, and Glass Bangles.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "What a Tank!",
        "Gilli Danda",
        "The Decision of the Panchayat",
        "Vocation",
        "Glass Bangles",
      ],
    },
  ],
  chapters: [
    {
      title: "Papa's Spectacles",
      description:
        "Santoor Ch. 1 — Humorous poem about searching for misplaced spectacles, prepositions of place, and possessive apostrophes.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p>Have you ever searched the entire house for a pencil that was tucked right behind your ear? <strong>"Papa's Spectacles"</strong> is a delightful, humorous poem in <em>Santoor</em> that captures a familiar family moment: Papa frantically hunts everywhere for his missing glasses, only for the family to discover where they were all along!</p>
        <ul>
          <li>Enjoy the humour, rhythm, and rhyme scheme of a narrative poem.</li>
          <li>Learn <strong>prepositions of place</strong> (<span class="note-formula">on, under, behind, beside, inside</span>) used while searching.</li>
          <li>Understand the <strong>apostrophe of possession</strong> as seen in the title <em>Papa's Spectacles</em>.</li>
        </ul>

        <h2>2. Poem Summary & Literary Analysis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Idea & Humour</span>
          <p>Papa turns the house upside down—peeking under tables, checking newspapers, looking near chairs, and asking everyone around him—because he cannot read without his spectacles. The punchline arrives when someone notices the spectacles resting comfortably <strong>right on top of his own head</strong> (or nose)! The poem gently teaches us to pause and stay calm when things go missing.</p>
        </div>

        <h3>Key Grammar Focus: Prepositions of Place & Possessive Apostrophe</h3>
        <p>When we describe where we look for something, we use <strong>prepositions of place</strong>. Also notice <span class="note-formula">Papa's</span> uses an apostrophe + s to show belonging.</p>
        <table>
          <thead>
            <tr>
              <th>Language Element</th>
              <th>Rule / Meaning</th>
              <th>Example from Context</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">under</span></td>
              <td>Directly below a surface</td>
              <td>Papa looked <strong>under</strong> the sofa and table.</td>
            </tr>
            <tr>
              <td><span class="note-formula">behind</span></td>
              <td>At the back of something</td>
              <td>He checked <strong>behind</strong> the curtains.</td>
            </tr>
            <tr>
              <td><span class="note-formula">inside</span></td>
              <td>Within an enclosed space</td>
              <td>He searched <strong>inside</strong> the coat pocket.</td>
            </tr>
            <tr>
              <td><span class="note-formula">on</span></td>
              <td>Resting atop a surface</td>
              <td>The glasses were sitting <strong>on</strong> his head!</td>
            </tr>
            <tr>
              <td><span class="note-formula">Papa's</span></td>
              <td>Possessive singular noun (<span class="note-formula">'s</span>)</td>
              <td><em>Papa's spectacles</em> = the spectacles belonging to Papa.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Vocabulary Builder</h2>
        <table>
          <thead>
            <tr>
              <th>Word</th>
              <th>Meaning</th>
              <th>Sentence Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Spectacles</strong></td>
              <td>Eyeglasses worn to improve vision</td>
              <td>Grandfather cleans his spectacles every morning.</td>
            </tr>
            <tr>
              <td><strong>Frantic</strong></td>
              <td>Hurried and worried in a confused way</td>
              <td>We made a frantic search for the lost house key.</td>
            </tr>
            <tr>
              <td><strong>Perched</strong></td>
              <td>Resting lightly on top of something</td>
              <td>A sparrow perched on the windowsill.</td>
            </tr>
            <tr>
              <td><strong>Chuckle</strong></td>
              <td>A quiet, warm laugh</td>
              <td>Everyone gave a chuckle when the glasses were found.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Textual Questions & Grammar Practice</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Reading Comprehension</span>
          <p><strong>Question:</strong> Why could Papa not find his spectacles even after searching every corner of the room?</p>
          <p><strong>Answer:</strong> Papa could not find his spectacles because he had pushed them up onto his own head (or forehead) and forgotten they were there. Since they moved everywhere he went, looking around the room did not help!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Choosing the Correct Preposition</span>
          <p><strong>Problem:</strong> Fill in the blanks with <em>on, under, inside, between</em>: (a) The cat slept ____ the warm blanket. (b) The ball rolled ____ the bed. (c) The spectacles sat ____ Papa's head.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>(a) <strong>under</strong> (or inside, if tucked within) the warm blanket.</li>
            <li>(b) <strong>under</strong> the bed.</li>
            <li>(c) <strong>on</strong> Papa's head.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Singular vs Plural Nouns</span>
          <p><strong>Question:</strong> Notice that "spectacles" is always written in the plural form (like <em>scissors, trousers</em>). Write the correct verb: <em>"Papa's spectacles (is / are) on his head."</em></p>
          <p><strong>Answer:</strong> <strong>are</strong> — Nouns made of two joined parts (spectacles, scissors, trousers) take a plural verb! ("A pair of spectacles <em>is</em>..." uses singular <em>is</em> because the subject is <em>pair</em>.)</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for Apostrophes!</span>
          <p>Do not write <em>Papas</em> (without an apostrophe) when showing ownership. Always use <span class="note-formula">Papa's</span> for belonging, and remember that <em>spectacles</em> takes a plural verb (<span class="note-formula">are / were</span>).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Papa's Spectacles — Grammar & Vocabulary Quick Sheet",
          description: "Quick summary of prepositions, pair-nouns, and apostrophes.",
          htmlContent: `
            <h2>Quick Grammar Sheet</h2>
            <ul>
              <li><strong>Possessive Apostrophe:</strong> <span class="note-formula">Papa's spectacles</span>, <span class="note-formula">Ria's book</span>.</li>
              <li><strong>Pair Nouns (Always Plural Verb):</strong> spectacles, scissors, glasses, trousers.</li>
              <li><strong>Prepositions of Place:</strong> on, in, under, behind, beside, above, below.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Where were Papa's spectacles finally found?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inside the garden shed" },
            { id: "b", text: "Resting right on Papa's own head" },
            { id: "c", text: "Under the kitchen sink" },
            { id: "d", text: "In the school bus" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The humour of the poem comes from Papa searching all over the room while his spectacles were perched right on his own head.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the phrase 'Papa's Spectacles', the apostrophe ('s) shows that the spectacles belong to Papa.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Adding 's to a singular noun shows possession or ownership.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the sentence that uses the correct verb with the plural pair-noun 'spectacles':",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "My spectacles is broken today." },
            { id: "b", text: "My spectacles are on the study desk." },
            { id: "c", text: "My spectacles was lost yesterday." },
            { id: "d", text: "My spectacles has disappeared." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Pair-nouns like spectacles, scissors, and trousers always take plural verbs such as 'are' or 'were'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL words that are prepositions of place:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "under" },
            { id: "b", text: "behind" },
            { id: "c", text: "happy" },
            { id: "d", text: "inside" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'under', 'behind', and 'inside' show location/place, whereas 'happy' is an adjective.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the word 'perched' mean in 'Papa's Spectacles'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hidden deep inside a dark drawer" },
            { id: "b", text: "Resting lightly on top of something" },
            { id: "c", text: "Broken into tiny pieces" },
            { id: "d", text: "Thrown far across the yard" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Perched' means resting lightly on top of something (for example, a sparrow perched on a windowsill or spectacles perched on Papa's head).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the prepositions that correctly complete: 'The ball rolled ______ the bed, while Papa's glasses sat ______ his head.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "under ... on" },
            { id: "b", text: "on ... between" },
            { id: "c", text: "inside ... under" },
            { id: "d", text: "behind ... inside" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A ball rolls 'under' (directly below) a bed, and glasses rest 'on' (atop) a surface such as Papa's head.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did searching every corner of the room fail to help Papa find his spectacles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because someone had locked them inside the mailbox" },
            { id: "b", text: "Because he had pushed them onto his own head, so they moved everywhere he went" },
            { id: "c", text: "Because all the lights in the house were turned off" },
            { id: "d", text: "Because he forgot what spectacles look like" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Since the spectacles were resting on Papa's own forehead/head, they moved along with him wherever he searched.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the sentence 'A pair of spectacles ______ on the table', the correct verb is 'are' because 'spectacles' is plural.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! When 'a pair of' is used, the singular noun 'pair' is the subject, so the correct sentence is 'A pair of spectacles IS on the table.'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about vocabulary and grammar in 'Papa's Spectacles':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'Chuckle' means a quiet, warm laugh" },
            { id: "b", text: "'Frantic' means hurried and worried in a confused way" },
            { id: "c", text: "Writing 'Papas spectacles' without an apostrophe misses the sign of ownership" },
            { id: "d", text: "Nouns made of two joined parts like 'scissors' and 'trousers' always take 'is'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'Chuckle' and 'frantic' match their meanings, and possessive singular nouns require 's (Papa's); pair-nouns like scissors and trousers take plural verbs (are/were) unless preceded by 'a pair of'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Gone with the Scooter",
      description:
        "Santoor Ch. 2 — Story on curiosity, responsibility, past-tense narration, and quick problem-solving.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><strong>"Gone with the Scooter"</strong> tells an exciting, relatable story about an unexpected ride and the lessons that follow when curiosity runs ahead of caution. Through lively dialogue and fast-paced events, students explore character actions, cause-and-effect, and past-tense storytelling.</p>
        <ul>
          <li>Trace the sequence of events (beginning, rising action, climax, resolution).</li>
          <li>Identify <strong>simple past tense</strong> action verbs (regular and irregular).</li>
          <li>Reflect on safety, honesty, and owning up to mistakes.</li>
        </ul>

        <h2>2. Story Elements & Character Values</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Theme — Curiosity & Responsibility</span>
          <p>Adventure and curiosity are wonderful traits, but acting without permission or checking safety rules can create trouble. True courage means staying calm during an unexpected turn and speaking the truth afterwards.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Story Stage</th>
              <th>What Happens</th>
              <th>Life Lesson</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Beginning</td>
              <td>The parked scooter catches the child's attention and curiosity builds.</td>
              <td>Admire machines safely without touching controls unsupervised.</td>
            </tr>
            <tr>
              <td>Rising Action</td>
              <td>A small action sets things moving faster than expected.</td>
              <td>Small careless steps can grow into big surprises.</td>
            </tr>
            <tr>
              <td>Climax & Resolution</td>
              <td>Help arrives, the situation is brought under control, and truth is shared.</td>
              <td>Honesty and calmness help solve any mishap.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus: Regular & Irregular Past Tense Verbs</h2>
        <p>Stories about events that already happened rely on the <strong>Simple Past Tense</strong>.</p>
        <table>
          <thead>
            <tr>
              <th>Base Verb (Present)</th>
              <th>Past Tense</th>
              <th>Type</th>
              <th>Example Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>stop</td>
              <td><span class="note-formula">stopped</span></td>
              <td>Regular (double consonant + -ed)</td>
              <td>The scooter <strong>stopped</strong> near the gate.</td>
            </tr>
            <tr>
              <td>go</td>
              <td><span class="note-formula">went</span></td>
              <td>Irregular</td>
              <td>The scooter <strong>went</strong> down the lane.</td>
            </tr>
            <tr>
              <td>ride</td>
              <td><span class="note-formula">rode</span></td>
              <td>Irregular</td>
              <td>He never <strong>rode</strong> without a helmet again.</td>
            </tr>
            <tr>
              <td>apologise</td>
              <td><span class="note-formula">apologised</span></td>
              <td>Regular (-d)</td>
              <td>She <strong>apologised</strong> honestly for the mistake.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Exercises & Textual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Cause and Effect</span>
          <p><strong>Question:</strong> Why is it dangerous to touch the accelerator or brake of a parked vehicle?</p>
          <p><strong>Answer:</strong> Even when a vehicle appears parked, its engine or slope gravity can make it roll suddenly, risking injury to the child and bystanders.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Changing Sentences to Simple Past Tense</span>
          <p><strong>Problem:</strong> Rewrite in simple past tense: <em>"The children run to the gate and shout for help."</em></p>
          <p><strong>Solution:</strong> Replace <em>run</em> with irregular past <strong>ran</strong>, and <em>shout</em> with regular past <strong>shouted</strong> &rarr; <em>"The children <strong>ran</strong> to the gate and <strong>shouted</strong> for help."</em></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Building Dialogue with Polite Expressions</span>
          <p><strong>Question:</strong> Write two polite sentences to apologise and promise better care in the future.</p>
          <p><strong>Answer:</strong> <em>"I am very sorry for touching the scooter without asking. I promise to be careful and always follow safety rules."</em></p>
        </div>

        <h2>5. Exam Tips & Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <p>Never add <em>-ed</em> to irregular verbs! Write <span class="note-formula">went</span> (not <em>goed</em>), <span class="note-formula">fell</span> (not <em>falled</em>), and <span class="note-formula">kept</span> (not <em>keeped</em>).</p>
        </div>
      `,
      questions: [
        {
          text: "What is the main value highlighted by 'Gone with the Scooter'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Driving as fast as possible on busy roads" },
            { id: "b", text: "Safety, responsibility, and honesty after a mistake" },
            { id: "c", text: "Hiding from elders when something breaks" },
            { id: "d", text: "Never going outside to play" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The story teaches children to stay safe around vehicles, act responsibly, and admit mistakes honestly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The past tense of the verb 'go' is 'goed'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Go' is an irregular verb; its simple past tense is 'went'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence is written in the Simple Past Tense?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The scooter rolls down the street." },
            { id: "b", text: "The scooter will roll down the street." },
            { id: "c", text: "The scooter rolled down the street." },
            { id: "d", text: "The scooter is rolling down the street." },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'rolled' indicates a completed action in the simple past tense.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL irregular past-tense verb forms:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "went (from go)" },
            { id: "b", text: "walked (from walk)" },
            { id: "c", text: "rode (from ride)" },
            { id: "d", text: "fell (from fall)" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'went', 'rode', and 'fell' change their spelling without '-ed', making them irregular verbs; 'walked' is regular.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is it dangerous for a child to touch the accelerator or brake of a parked scooter unsupervised?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The paint on the handlebars will peel off" },
            { id: "b", text: "Its engine or slope gravity can make the scooter roll suddenly and cause injury" },
            { id: "c", text: "The scooter's horn stops working permanently" },
            { id: "d", text: "It turns a regular verb into an irregular verb" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Even a parked vehicle can roll or lurch suddenly if controls are touched, putting the child and bystanders at risk.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which option correctly rewrites 'The children run to the gate and shout for help.' in the Simple Past Tense?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The children runned to the gate and shout for help." },
            { id: "b", text: "The children ran to the gate and shouted for help." },
            { id: "c", text: "The children running to the gate and shouted for help." },
            { id: "d", text: "The children ran to the gate and shouteed for help." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Run' has the irregular past form 'ran', and 'shout' takes regular '-ed' to become 'shouted'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How is the Simple Past Tense of the regular verb 'stop' spelled, and what spelling rule applies?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'stoped' — just add '-ed' without changing the word" },
            { id: "b", text: "'stopped' — double the final consonant 'p' before adding '-ed'" },
            { id: "c", text: "'stope' — drop the final letter" },
            { id: "d", text: "'stoppt' — replace '-ed' with '-t'" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "For short one-syllable verbs ending in consonant-vowel-consonant like 'stop', double the final consonant before adding '-ed' -> 'stopped'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'Gone with the Scooter', speaking the truth honestly and apologising politely helps resolve unexpected mishaps.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! True courage means staying calm during a mishap and honestly owning up to one's mistake afterwards.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sentences that use Simple Past Tense verbs accurately:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The scooter went down the lane before anyone could stop it." },
            { id: "b", text: "She apologised honestly for touching the parked scooter." },
            { id: "c", text: "He never rode a scooter without wearing a helmet again." },
            { id: "d", text: "He keeped quiet and falled near the gate." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'Went', 'apologised', and 'rode' are correct past-tense forms; 'keeped' and 'falled' are wrong—the irregular forms are 'kept' and 'fell'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Rainbow",
      description:
        "Santoor Ch. 3 — Nature poem comparing bridges on rivers and boats on seas with the magnificent rainbow bridging heaven and earth.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><strong>"The Rainbow"</strong> (Christina Rossetti's celebrated lyric featured in <em>Santoor</em>) invites us to compare human-made things with the breathtaking beauty of nature. While boats sail on rivers and bridges cross streams, nothing compares to the colourful bow that bridges earth and sky.</p>
        <ul>
          <li>Appreciate nature imagery and comparisons in poetry.</li>
          <li>Learn <strong>Degrees of Comparison</strong> of adjectives (<span class="note-formula">pretty &rarr; prettier &rarr; prettiest</span>).</li>
          <li>Identify the seven colours of a rainbow (<span class="note-formula">VIBGYOR</span>).</li>
        </ul>

        <h2>2. Poem Imagery & Comparison Table</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Idea</span>
          <p>Human-made boats, ships, and bridges are lovely, yet natural clouds sailing across the sky and a rainbow arching over the trees are <strong>far prettier</strong>. Nature is the greatest artist of all.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Human-Made Object</th>
              <th>Where It Moves / Stands</th>
              <th>Nature's Counterpart (Prettier!)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Boats</td>
              <td>Sail on the rivers</td>
              <td>Clouds sailing across the sky</td>
            </tr>
            <tr>
              <td>Ships</td>
              <td>Sail on the seas</td>
              <td>Clouds drifting high above</td>
            </tr>
            <tr>
              <td>Bridges</td>
              <td>Built over rivers</td>
              <td>The <strong>Rainbow</strong> bridging heaven and earth</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus: Degrees of Comparison</h2>
        <p>The poem repeats the comparative word <strong>"prettier"</strong>. Adjectives change form to compare one, two, or more than two things:</p>
        <table>
          <thead>
            <tr>
              <th>Positive (1 thing)</th>
              <th>Comparative (2 things, + than)</th>
              <th>Superlative (3+ things, the +)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>pretty</td>
              <td><span class="note-formula">prettier</span></td>
              <td><span class="note-formula">prettiest</span></td>
            </tr>
            <tr>
              <td>bright</td>
              <td><span class="note-formula">brighter</span></td>
              <td><span class="note-formula">brightest</span></td>
            </tr>
            <tr>
              <td>high</td>
              <td><span class="note-formula">higher</span></td>
              <td><span class="note-formula">highest</span></td>
            </tr>
            <tr>
              <td>colourful</td>
              <td><span class="note-formula">more colourful</span></td>
              <td><span class="note-formula">most colourful</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Exercises & Poetic Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining the Metaphor</span>
          <p><strong>Question:</strong> Why does the poet call the rainbow a "road from earth to sky"?</p>
          <p><strong>Answer:</strong> A rainbow curves high into the clouds while seeming to touch the horizon or treetops, looking just like an arched bridge or glowing pathway connecting earth and sky.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Using Degrees of Comparison</span>
          <p><strong>Problem:</strong> Fill in the blanks using the correct form of <em>bright</em>: (a) A rainbow is ____ than grey clouds. (b) That was the ____ rainbow I have ever seen.</p>
          <p><strong>Solution:</strong> (a) <strong>brighter</strong> (comparing two things with <em>than</em>); (b) <strong>brightest</strong> (superlative with <em>the</em>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Spelling Rule for '-y' Adjectives</span>
          <p><strong>Question:</strong> How does <em>pretty</em> change to <em>prettier</em>?</p>
          <p><strong>Answer:</strong> When a short adjective ends in a consonant + <strong>y</strong>, drop the <strong>y</strong> and add <strong>-ier / -iest</strong> (pretty &rarr; prettier &rarr; prettiest; happy &rarr; happier &rarr; happiest).</p>
        </div>

        <h2>5. Quick Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember VIBGYOR</span>
          <p>A rainbow forms when sunlight passes through tiny raindrops after rain, showing 7 colours: <strong>Violet, Indigo, Blue, Green, Yellow, Orange, Red</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "According to the poem 'The Rainbow', what is prettier than boats and ships?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Aeroplanes and trains" },
            { id: "b", text: "Clouds that sail across the sky" },
            { id: "c", text: "Tall brick bridges" },
            { id: "d", text: "Busy city highways" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The poet writes that clouds sailing across the sky are prettier far than boats sailing on rivers or ships on seas.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The word 'prettier' is in the comparative degree of the adjective 'pretty'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Positive: pretty; Comparative: prettier; Superlative: prettiest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence correctly uses the superlative degree?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The rainbow is the most colourful sight in the sky." },
            { id: "b", text: "The rainbow is more colourfulest than clouds." },
            { id: "c", text: "The rainbow is colourfuler than a bridge." },
            { id: "d", text: "The rainbow is prettierest of all." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Long adjectives like 'colourful' form the superlative with 'most' (the most colourful), never with '-er' or '-est'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL statements true about 'The Rainbow':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It compares bridges on rivers with the rainbow." },
            { id: "b", text: "It calls the rainbow a bridge from earth to sky." },
            { id: "c", text: "It says ships are prettier than clouds." },
            { id: "d", text: "It celebrates the beauty of nature." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The poem celebrates natural beauty, comparing river bridges with the rainbow arching from earth to sky. Clouds are described as prettier than ships, not the reverse.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who is the poet of 'The Rainbow', which compares boats, ships, and bridges with clouds and a rainbow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Christina Rossetti" },
            { id: "b", text: "Rabindranath Tagore" },
            { id: "c", text: "Munshi Premchand" },
            { id: "d", text: "Sarojini Naidu" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Christina Rossetti wrote the famous nature lyric 'The Rainbow', celebrating the beauty of clouds and rainbows over human-made things.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How do short adjectives ending in a consonant + 'y' (such as 'pretty' and 'happy') form their Comparative and Superlative degrees?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Keep the 'y' and add '-er' and '-est' (prettyer, prettyest)" },
            { id: "b", text: "Drop the 'y' and add '-ier' and '-iest' (prettier, prettiest)" },
            { id: "c", text: "Always use 'more' and 'most' (more pretty, most pretty)" },
            { id: "d", text: "Add '-ly' to the end" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Short adjectives ending in consonant + y change 'y' to 'i' before adding '-er' / '-est': pretty -> prettier -> prettiest.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does the poet describe the rainbow as building 'a road from earth to sky'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because cars can drive up into the clouds on it" },
            { id: "b", text: "Because its glowing curve arches high into the sky while appearing to touch the treetops and horizon like a bridge" },
            { id: "c", text: "Because boats sail along the rainbow instead of rivers" },
            { id: "d", text: "Because workers built it out of stones over a stream" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The rainbow's colourful arch spans from the distant horizon/treetops into the heavens, resembling a magical bridge or pathway.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The comparative degree of the adjective 'colourful' is 'colourfuller'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Longer adjectives like 'colourful' form their comparative and superlative degrees using 'more colourful' and 'most colourful'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about rainbows and Degrees of Comparison:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "VIBGYOR stands for Violet, Indigo, Blue, Green, Yellow, Orange, and Red" },
            { id: "b", text: "'A rainbow is brighter than grey clouds' correctly uses the comparative degree" },
            { id: "c", text: "Rainbows appear when sunlight passes through tiny raindrops after rain" },
            { id: "d", text: "According to the poem, bridges on rivers are prettier than the rainbow" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "VIBGYOR names the 7 colours formed by sunlight in raindrops, and 'brighter than' compares two things correctly; the poem says the rainbow is far prettier than river bridges.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Wise Parrot",
      description:
        "Santoor Ch. 4 — Folk tale about wit, presence of mind, freedom, and clever communication.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Background</h2>
        <p><strong>"The Wise Parrot"</strong> is an engaging folk tale in <em>Santoor</em> showing how intelligence and calm thinking are far stronger than brute force. Even a small bird, when sharp and observant, can teach proud or greedy people a valuable lesson and protect its freedom.</p>
        <ul>
          <li>Understand how wit and presence of mind resolve difficult challenges.</li>
          <li>Identify <strong>Direct vs Indirect (Reported)</strong> dialogue cues and quotation marks.</li>
          <li>Learn synonyms and antonyms related to wisdom and freedom.</li>
        </ul>

        <h2>2. Story Analysis & Key Characters</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Moral</span>
          <p><strong>Presence of mind is greater than physical strength.</strong> Listening carefully, thinking before speaking, and understanding others' motives help us find peaceful solutions to tough problems.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Character / Trait</th>
              <th>Role in Story</th>
              <th>Key Adjective</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The Wise Parrot</td>
              <td>Uses sharp observation and clever words to outwit danger and advise others.</td>
              <td>Witty, observant, calm</td>
            </tr>
            <tr>
              <td>The Owner / Merchant</td>
              <td>Learns that wealth or a golden cage cannot replace true freedom and wisdom.</td>
              <td>Caring yet mistaken at first</td>
            </tr>
            <tr>
              <td>Wild Parrots</td>
              <td>Remind us that every creature values its natural sky and forest home.</td>
              <td>Free, united</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Vocabulary & Antonyms</h2>
        <table>
          <thead>
            <tr>
              <th>Word</th>
              <th>Meaning</th>
              <th>Synonym</th>
              <th>Antonym</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Wise</td>
              <td>Having good judgement and knowledge</td>
              <td>Clever, sensible</td>
              <td>Foolish</td>
            </tr>
            <tr>
              <td>Captive</td>
              <td>Kept inside a cage or prison</td>
              <td>Imprisoned</td>
              <td>Free</td>
            </tr>
            <tr>
              <td>Precious</td>
              <td>Of great value or importance</td>
              <td>Valuable</td>
              <td>Worthless</td>
            </tr>
            <tr>
              <td>Courage</td>
              <td>Bravery when facing fear</td>
              <td>Bravery</td>
              <td>Cowardice</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Textual & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Character Analysis</span>
          <p><strong>Question:</strong> Why is a golden cage still a prison for a bird?</p>
          <p><strong>Answer:</strong> No matter how expensive a cage is, it stops a bird from flying freely under the open sky and living with its flock in nature. Freedom is far more precious than gold.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Punctuating Direct Speech</span>
          <p><strong>Problem:</strong> Punctuate correctly: <em>the parrot said please set me free</em></p>
          <p><strong>Solution:</strong> Capitalize the first word and the first word inside speech marks, place a comma after <em>said</em>, and enclose spoken words in quotation marks &rarr; <span class="note-formula">The parrot said, "Please set me free."</span></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Building Adverbs from Adjectives</span>
          <p><strong>Problem:</strong> Change the adjectives <em>wise, quiet, clever</em> into adverbs to describe actions.</p>
          <p><strong>Solution:</strong> Add <strong>-ly</strong>: <span class="note-formula">wisely, quietly, cleverly</span>. Example: <em>"The parrot answered wisely."</em></p>
        </div>

        <h2>5. Exam & Comprehension Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Comprehension Tip</span>
          <p>When asked "What quality saved the parrot?", always support your answer with an action from the story—showing <em>how</em> the parrot stayed calm and thought ahead.</p>
        </div>
      `,
      questions: [
        {
          text: "What helped the wise parrot overcome its difficult situation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Physical strength alone" },
            { id: "b", text: "Clever thinking and presence of mind" },
            { id: "c", text: "Shouting loudly at everyone" },
            { id: "d", text: "Sleeping all afternoon" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Folk tales about wise animals highlight how quick wit and calm presence of mind solve problems better than strength alone.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An antonym (opposite) of 'captive' is 'free'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Captive means confined or caged, while its opposite is free.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence uses quotation marks and punctuation correctly for direct speech?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: 'The merchant asked "What did the wild parrots say?"' },
            { id: "b", text: 'The merchant asked, "What did the wild parrots say?"' },
            { id: "c", text: 'the merchant asked, "what did the wild parrots say"' },
            { id: "d", text: "The merchant asked, What did the wild parrots say?" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Direct speech requires a comma after the reporting verb ('asked,'), capital first letter inside quotes, and quotation marks around the exact spoken words.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL pairs that are correct adjective-to-adverb conversions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "wise -> wisely" },
            { id: "b", text: "clever -> cleverly" },
            { id: "c", text: "calm -> calmly" },
            { id: "d", text: "fast -> fastly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'wisely', 'cleverly', and 'calmly' are standard adverbs. 'Fast' stays 'fast' as an adverb ('fastly' is not a standard English word).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which word is the correct antonym (opposite) of 'precious'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Valuable" },
            { id: "b", text: "Worthless" },
            { id: "c", text: "Wise" },
            { id: "d", text: "Brave" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Precious' means of great value (synonym: valuable); its opposite is 'worthless'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word is a synonym (similar in meaning) for 'wise' in 'The Wise Parrot'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Foolish" },
            { id: "b", text: "Clever and sensible" },
            { id: "c", text: "Imprisoned" },
            { id: "d", text: "Timid" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Wise' means having good judgement and knowledge—similar to 'clever' or 'sensible', while 'foolish' is its antonym.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does 'The Wise Parrot' teach that even a golden cage is still a prison for a bird?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because gold is heavier than iron" },
            { id: "b", text: "Because wealth cannot replace a creature's freedom to fly under the open sky with its flock" },
            { id: "c", text: "Because birds cannot see golden bars" },
            { id: "d", text: "Because cages only hold water" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The merchant learns that comfort or gold inside a cage never equals natural freedom in the sky and forest.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The word 'bravery' is an antonym (opposite) of 'courage'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! 'Bravery' is a synonym of 'courage'; the antonym (opposite) is 'cowardice'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true rules for Direct Speech punctuation and character qualities in 'The Wise Parrot':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Place a comma after the reporting verb (e.g., The parrot said,) before opening quotation marks" },
            { id: "b", text: "Capitalise the first word inside the spoken quotation marks" },
            { id: "c", text: "Calm observation and presence of mind are stronger than brute force" },
            { id: "d", text: "Exact spoken words should never be enclosed inside quotation marks" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Direct speech requires a comma before opening quotation marks, a capital letter to begin the quote, and quotation marks around exact spoken words.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Frog",
      description:
        "Santoor Ch. 5 — Playful poem contrasting laziness with polite, active behaviour; rhyming schemes and contractions.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><strong>"The Frog"</strong> is a lively poem in <em>Santoor</em> describing a frog who loves lounging on a log all day long, pretending to be hard of hearing whenever his mother asks for help! Through gentle humour, the poem reminds us why laziness looks silly and why helping others matters.</p>
        <ul>
          <li>Identify the playful contrast between a lazy character and polite, active living.</li>
          <li>Spot <strong>rhyming words</strong> and stanza structure.</li>
          <li>Learn <strong>contractions</strong> such as <span class="note-formula">doesn't, won't, I'm, he's</span>.</li>
        </ul>

        <h2>2. Poem Themes & Poetic Features</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Theme & Gentle Humour</span>
          <p>The frog stays curled up on a log and ignores calls to help, yet opens one eye immediately if someone passes nearby! The poet uses exaggeration and rhyme to show that shirking work is laughable, encouraging children to be active, courteous, and helpful.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Poetic Feature</th>
              <th>Meaning</th>
              <th>Example / Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rhyme</td>
              <td>Words ending with the same sound</td>
              <td><em>log / frog</em>, <em>heap / asleep</em>, <em>by / eye</em></td>
            </tr>
            <tr>
              <td>Exaggeration</td>
              <td>Stretching a description for comic effect</td>
              <td>Pretending to be deaf whenever work is mentioned</td>
            </tr>
            <tr>
              <td>Contrast</td>
              <td>Showing two opposite behaviours</td>
              <td>Refusing to help mother vs. peeking curiously at passers-by</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus: Contractions</h2>
        <p>Poems often use shortened word pairs called <strong>contractions</strong> to keep the rhythm smooth:</p>
        <table>
          <thead>
            <tr>
              <th>Full Words</th>
              <th>Contraction</th>
              <th>Missing Letter(s)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>does not</td>
              <td><span class="note-formula">doesn't</span></td>
              <td>o</td>
            </tr>
            <tr>
              <td>will not</td>
              <td><span class="note-formula">won't</span></td>
              <td>ill &rarr; o</td>
            </tr>
            <tr>
              <td>I am</td>
              <td><span class="note-formula">I'm</span></td>
              <td>a</td>
            </tr>
            <tr>
              <td>he is</td>
              <td><span class="note-formula">he's</span></td>
              <td>i</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Exercises & Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining Character Behaviour</span>
          <p><strong>Question:</strong> Why did the frog pretend to be hard of hearing?</p>
          <p><strong>Answer:</strong> He was lazy and wanted to avoid doing any chores or helping his mother, preferring to lounge peacefully on his log.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Forming Rhyming Pairs</span>
          <p><strong>Problem:</strong> Write two rhyming words each for: <em>log, heap, eye</em>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><em>log</em> &rarr; <strong>frog, fog</strong></li>
            <li><em>heap</em> &rarr; <strong>sleep, deep</strong></li>
            <li><em>eye</em> &rarr; <strong>by, sky</strong></li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Expanding Contractions</span>
          <p><strong>Problem:</strong> Expand the contractions in: <em>"He's asleep and doesn't hear a word."</em></p>
          <p><strong>Solution:</strong> <em>"<strong>He is</strong> asleep and <strong>does not</strong> hear a word."</em></p>
        </div>

        <h2>5. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Contraction vs Possessive</span>
          <p>Remember: <span class="note-formula">it's</span> means <em>it is</em>, whereas <span class="note-formula">its</span> (no apostrophe) shows belonging (e.g., <em>"The frog opened its eye"</em>).</p>
        </div>
      `,
      questions: [
        {
          text: "Why did the frog stay curled up on the log all day?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He was busy studying for a test" },
            { id: "b", text: "He was very lazy and avoided helping" },
            { id: "c", text: "He was building a boat" },
            { id: "d", text: "He was teaching tadpoles to swim" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The poem humouristically describes a lazy frog who prefers lounging on a log rather than helping.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The contraction for 'will not' is 'won't'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'will not' shortens irregularly to 'won't'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word rhymes with 'heap'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "hope" },
            { id: "b", text: "asleep" },
            { id: "c", text: "frog" },
            { id: "d", text: "help" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'heap' and 'asleep' share the same '-eep' ending sound.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sentences that correctly use 'its' or 'it's':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The frog opened its left eye." },
            { id: "b", text: "It's a sunny morning by the pond." },
            { id: "c", text: "The frog sat on it's log." },
            { id: "d", text: "Do you think it's going to rain?" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a) uses possessive 'its'; (b) and (d) use 'it's' = 'it is'. In (c), 'on it is log' is incorrect—it should be 'its log'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the poem 'The Frog', how does the frog behave whenever his mother calls him to help?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He leaps up immediately and finishes all chores" },
            { id: "b", text: "He pretends to be hard of hearing and stays curled up on his log" },
            { id: "c", text: "He hops across the pond to visit his school" },
            { id: "d", text: "He sings songs to cheer up passers-by" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The lazy frog pretends not to hear whenever work is mentioned, though he curiously opens one eye when someone passes by.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which poetic technique is shown when the frog refuses to help his mother yet curiously peeks at anyone passing nearby?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Contrast and humorous exaggeration" },
            { id: "b", text: "Scientific definition" },
            { id: "c", text: "Imperative command" },
            { id: "d", text: "Silent dialogue" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The poet creates comic contrast between pretending to be deaf to chores and being wide awake out of curiosity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the expanded form of the sentence: \"He's asleep and doesn't hear a word.\"?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He was asleep and did not hear a word." },
            { id: "b", text: "He is asleep and does not hear a word." },
            { id: "c", text: "He has asleep and do not hear a word." },
            { id: "d", text: "His asleep and will not hear a word." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The contraction 'He's' expands here to 'He is', and 'doesn't' expands to 'does not'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the contraction 'I'm', the apostrophe replaces the missing letter 'a' from 'I am'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Combining 'I' + 'am' drops the 'a' and puts an apostrophe in its place: 'I'm'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL rhyming word pairs from the sound patterns studied in 'The Frog':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "log — frog" },
            { id: "b", text: "heap — asleep" },
            { id: "c", text: "by — eye" },
            { id: "d", text: "log — heap" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'log/frog', 'heap/asleep', and 'by/eye' share identical ending sounds, whereas 'log' and 'heap' do not rhyme.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "What a Tank!",
      description:
        "Santoor Ch. 6 — Narrative exploring traditional Indian water storage tanks, community care, and exclamatory sentences.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Water is precious—especially in dry regions where rain falls only for a few months each year. <strong>"What a Tank!"</strong> introduces students to traditional Indian water-harvesting systems such as underground <em>tankas</em>, stepwells, and community ponds, showing how communities work together to store every drop of rain.</p>
        <ul>
          <li>Understand how traditional rainwater harvesting tanks work.</li>
          <li>Distinguish between <strong>four types of sentences</strong> (Declarative, Interrogative, Imperative, Exclamatory).</li>
          <li>Build water-conservation vocabulary and write factual paragraphs.</li>
        </ul>

        <h2>2. Traditional Water Storage & Conservation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How a Traditional Tanka / Rainwater Tank Works</span>
          <p>Clean rainwater falling on rooftops or courtyards flows through channels and simple sand-gravel filters into a covered underground tank. Keeping the tank covered prevents evaporation and keeps dust and insects out, providing cool drinking water through dry summers.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Part of Water System</th>
              <th>Purpose</th>
              <th>Care Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Catchment (Rooftop / Courtyard)</td>
              <td>Collects falling rainwater</td>
              <td>Swept clean before first monsoon showers</td>
            </tr>
            <tr>
              <td>Filter Channel</td>
              <td>Removes leaves, sand, and debris</td>
              <td>Clean pebbles/charcoal layers regularly</td>
            </tr>
            <tr>
              <td>Covered Tank</td>
              <td>Stores cool water safely underground</td>
              <td>Keep lid shut; avoid wasting water</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus: Four Types of Sentences</h2>
        <p>Notice the title ends with an exclamation mark: <em>What a Tank!</em></p>
        <table>
          <thead>
            <tr>
              <th>Sentence Type</th>
              <th>Purpose</th>
              <th>Punctuation</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Declarative (Statement)</td>
              <td>States a fact or idea</td>
              <td><span class="note-formula">.</span></td>
              <td>The tank stores clean rainwater.</td>
            </tr>
            <tr>
              <td>Interrogative (Question)</td>
              <td>Asks something</td>
              <td><span class="note-formula">?</span></td>
              <td>How deep is the underground tank?</td>
            </tr>
            <tr>
              <td>Imperative (Command/Request)</td>
              <td>Gives an order or advice</td>
              <td><span class="note-formula">.</span></td>
              <td>Please close the tap after washing.</td>
            </tr>
            <tr>
              <td>Exclamatory</td>
              <td>Shows strong wonder or joy</td>
              <td><span class="note-formula">!</span></td>
              <td>What an amazing water tank!</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Exercises & Comprehension</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining Why Tanks Were Built</span>
          <p><strong>Question:</strong> Why did people in arid regions build underground tanks instead of open shallow puddles?</p>
          <p><strong>Answer:</strong> Underground tanks protect stored water from intense sun heat (reducing evaporation) and shield it from animals, dust, and pollution.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Classifying Sentence Types</span>
          <p><strong>Problem:</strong> Identify each sentence type: (a) Save every drop of water. (b) What a clever design! (c) When does the monsoon arrive?</p>
          <p><strong>Solution:</strong> (a) <strong>Imperative</strong> (gives advice/request); (b) <strong>Exclamatory</strong> (shows wonder); (c) <strong>Interrogative</strong> (asks a question).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Converting Statement to Exclamatory</span>
          <p><strong>Problem:</strong> Rewrite as an exclamatory sentence: <em>"This tank is very clean and deep."</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">How clean and deep this tank is!</span> (or <em>What a clean and deep tank this is!</em>)</p>
        </div>

        <h2>5. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Punctuation Check</span>
          <p>Exclamatory sentences beginning with <em>"What a..."</em> or <em>"How..."</em> express surprise, NOT questions—always end them with an exclamation mark (<span class="note-formula">!</span>), not a question mark.</p>
        </div>
      `,
      questions: [
        {
          text: "Why is a rainwater storage tank kept covered?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To stop sunlight evaporation and keep dust out" },
            { id: "b", text: "To freeze the water into ice" },
            { id: "c", text: "To prevent rain from ever entering" },
            { id: "d", text: "To make the water salty" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Covering stored water reduces evaporation and prevents dirt, leaves, and insects from contaminating it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'What a wonderful water-saving idea!' is an exclamatory sentence.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "It expresses strong admiration and ends with an exclamation mark (!).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence is an IMPERATIVE sentence?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Turn off the tap while brushing your teeth." },
            { id: "b", text: "Where does our town get its water?" },
            { id: "c", text: "How cool the well water feels!" },
            { id: "d", text: "Rainwater harvesting helps recharge groundwater." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "An imperative sentence gives an instruction, request, or piece of advice starting with a verb ('Turn off...').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL steps that help keep harvested rainwater clean:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cleaning the rooftop before the monsoon" },
            { id: "b", text: "Passing water through a sand and gravel filter" },
            { id: "c", text: "Leaving the storage tank uncovered all summer" },
            { id: "d", text: "Keeping the surroundings of the tank tidy" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Clean rooftops, filtration layers, and tidy surroundings preserve water quality; leaving a tank uncovered invites dust and insects.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a traditional rainwater harvesting system (tanka), what is the purpose of the 'Catchment' (rooftop or courtyard)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To collect falling rainwater and direct it toward the filter channel" },
            { id: "b", text: "To evaporate stored water quickly" },
            { id: "c", text: "To turn rainwater into salt" },
            { id: "d", text: "To block monsoon clouds from raining" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The rooftop or courtyard acts as the Catchment that catches rainwater, which is why it is swept clean before the first monsoon showers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify the sentence type: 'When does the monsoon arrive in our town?'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Declarative sentence" },
            { id: "b", text: "Interrogative sentence" },
            { id: "c", text: "Imperative sentence" },
            { id: "d", text: "Exclamatory sentence" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Sentences that ask a question and end with a question mark (?) are Interrogative sentences.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which option correctly rewrites the statement 'This tank is very clean and deep.' as an Exclamatory sentence?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Is this tank very clean and deep?" },
            { id: "b", text: "How clean and deep this tank is!" },
            { id: "c", text: "Clean this deep tank right now." },
            { id: "d", text: "This tank is clean and deep?" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Exclamatory sentences express strong wonder using 'How...' or 'What a...' and end with an exclamation mark (!).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Exclamatory sentences that begin with 'What a...' or 'How...' (such as 'What a clever design!') should end with a question mark (?).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Sentences beginning with 'What a...' or 'How...' that express surprise or admiration are exclamatory and end with an exclamation mark (!).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about underground tankas and sentence types in 'What a Tank!':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Storing rainwater underground reduces evaporation during hot summers" },
            { id: "b", text: "Filter channels use sand, pebbles, and charcoal layers to remove leaves and debris" },
            { id: "c", text: "'The tank stores clean rainwater.' is a Declarative sentence" },
            { id: "d", text: "An Imperative sentence always ends with a question mark" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Underground storage stops evaporation, filter channels clean incoming rain, and statements are Declarative; Imperative sentences give commands/requests ending with a period (or !).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Gilli Danda",
      description:
        "Santoor Ch. 7 — Traditional Indian outdoor game celebrating friendship, agility, fair play, and teamwork.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Long before video games and smartphones, children across Indian villages and towns gathered in open grounds to play <strong>Gilli Danda</strong> with just two simple wooden sticks! Chapter 7 celebrates traditional outdoor play, physical fitness, and joyful friendship.</p>
        <ul>
          <li>Learn how traditional games like Gilli Danda are played and why outdoor games keep us healthy.</li>
          <li>Master <strong>Collective Nouns</strong> and <strong>Action Verbs</strong> used in sports.</li>
          <li>Reflect on sportsmanship, honesty, and including everyone in play.</li>
        </ul>

        <h2>2. Understanding the Game & Values</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Gilli Danda Is Played</span>
          <p>Two wooden pieces are used: a long stick called the <strong>danda</strong> and a short, tapered peg called the <strong>gilli</strong>. A player places the gilli over a small pit, flicks it into the air with the danda, and strikes it as far as possible before fielders catch it or measure the distance.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Value in Sports</th>
              <th>What It Looks Like on the Field</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Fair Play</strong></td>
              <td>Following rules honestly even when no adult referee is watching.</td>
            </tr>
            <tr>
              <td><strong>Team Spirit</strong></td>
              <td>Cheering teammates and accepting wins or losses gracefully.</td>
            </tr>
            <tr>
              <td><strong>Inclusivity</strong></td>
              <td>Giving every friend—young or old—a fair turn to play.</td>
            </tr>
            <tr>
              <td><strong>Eco-friendliness</strong></td>
              <td>Played with simple natural wood in open fresh air without plastic waste.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus: Collective Nouns & Sports Verbs</h2>
        <table>
          <thead>
            <tr>
              <th>Collective Noun</th>
              <th>Group It Describes</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">a team of</span></td>
              <td>players</td>
              <td>Our <strong>team of players</strong> practised daily.</td>
            </tr>
            <tr>
              <td><span class="note-formula">a crowd of</span></td>
              <td>spectators / people</td>
              <td>A <strong>crowd of children</strong> cheered loudly.</td>
            </tr>
            <tr>
              <td><span class="note-formula">a bundle of</span></td>
              <td>sticks</td>
              <td>He carried a <strong>bundle of wooden sticks</strong>.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Exercises & Comprehension</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Benefits of Traditional Outdoor Games</span>
          <p><strong>Question:</strong> List two advantages of playing traditional games like Gilli Danda compared to sitting indoors with screens.</p>
          <p><strong>Answer:</strong> (1) They build physical strength, hand-eye coordination, and stamina in fresh air; (2) they strengthen face-to-face friendships, teamwork, and quick mental calculation while measuring distances.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Matching Collective Nouns</span>
          <p><strong>Problem:</strong> Fill in with <em>team, bunch, flock</em>: (a) A ____ of keys; (b) A ____ of birds; (c) A ____ of players.</p>
          <p><strong>Solution:</strong> (a) <strong>bunch</strong> of keys; (b) <strong>flock</strong> of birds; (c) <strong>team</strong> of players.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Identifying Action Verbs</span>
          <p><strong>Problem:</strong> Pick out the action verbs in: <em>"Meera lifted the danda, struck the gilli high, and sprinted across the ground."</em></p>
          <p><strong>Solution:</strong> The three action verbs are <strong>lifted</strong>, <strong>struck</strong>, and <strong>sprinted</strong>.</p>
        </div>

        <h2>5. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Language Tip</span>
          <p>A collective noun represents one single group, so it usually takes a singular verb: <em>"The team <strong>is</strong> ready to play!"</em></p>
        </div>
      `,
      questions: [
        {
          text: "What are the two wooden pieces needed to play Gilli Danda?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A bat and a rubber ball" },
            { id: "b", text: "A long stick (danda) and a short tapered peg (gilli)" },
            { id: "c", text: "A kite and a spool of thread" },
            { id: "d", text: "A board and wooden dice" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Gilli Danda is played with a long stick (danda) used to flick and strike a short tapered wooden peg (gilli).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Traditional outdoor games help improve hand-eye coordination and teamwork.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Outdoor group games develop coordination, fitness, communication, and fair play.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which collective noun correctly completes the sentence: 'A ______ of players entered the field.'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "bunch" },
            { id: "b", text: "team" },
            { id: "c", text: "fleet" },
            { id: "d", text: "bouquet" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A group of players playing together is called a 'team'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL qualities of good sportsmanship:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Following the rules honestly" },
            { id: "b", text: "Congratulating the winning side" },
            { id: "c", text: "Arguing unfairly when out" },
            { id: "d", text: "Giving every player a fair turn" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Honesty, graciousness, and inclusivity show true sportsmanship; unfair arguing spoils the spirit of the game.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the traditional game of Gilli Danda, what is the 'gilli'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The long bat-like stick held by the batter" },
            { id: "b", text: "The short, tapered wooden peg that is flicked and struck" },
            { id: "c", text: "The chalk line drawn on the boundary" },
            { id: "d", text: "A plastic ball filled with air" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Gilli Danda uses two wooden pieces: a short tapered peg called the 'gilli' and a long stick called the 'danda'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify ALL action verbs in the sentence: 'Meera lifted the danda, struck the gilli high, and sprinted across the ground.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Meera, danda, ground" },
            { id: "b", text: "lifted, struck, sprinted" },
            { id: "c", text: "the, high, across" },
            { id: "d", text: "gilli, high, sprinted" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Lifted', 'struck', and 'sprinted' describe physical actions, making them action verbs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the verb that agrees correctly with the singular collective noun: 'Our team of players ______ ready to start the match!'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "is" },
            { id: "b", text: "are" },
            { id: "c", text: "were" },
            { id: "d", text: "have" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A collective noun ('team') represents one single unit acting together, so it takes the singular verb 'is'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A collective noun (such as 'a bundle of sticks' or 'a crowd of spectators') names one whole group of things or people.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Collective nouns like team, crowd, bundle, bunch, and flock refer to a whole collection as one noun.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate facts about Collective Nouns and traditional games in 'Gilli Danda':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'A bunch of keys' and 'a flock of birds' are correct collective noun phrases" },
            { id: "b", text: "Outdoor games like Gilli Danda build hand-eye coordination, stamina, and mental calculation" },
            { id: "c", text: "Simple natural wooden toys avoid plastic waste and encourage fresh-air play" },
            { id: "d", text: "Good sportsmanship means leaving younger friends out of the game" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Collective nouns, fitness/hand-eye benefits, and eco-friendliness are highlighted; inclusivity (giving everyone a fair turn) is key to sportsmanship.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Decision of the Panchayat",
      description:
        "Santoor Ch. 8 — Classic tale of fairness, impartiality, village Panchayat justice, and conjunctions.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Background</h2>
        <p><strong>"The Decision of the Panchayat"</strong> is inspired by India's rich tradition of village self-governance and fair justice (reminiscent of Munshi Premchand's <em>Panch Parmeshwar</em>). When friends or neighbours disagree, a true judge—the <em>Panch</em>—must set aside personal bias and speak only the truth.</p>
        <ul>
          <li>Understand the moral responsibility of a fair judge or leader.</li>
          <li>Learn how to join ideas cleanly using <strong>Conjunctions</strong> (<span class="note-formula">and, but, because, so, although</span>).</li>
          <li>Practise prefixes (<span class="note-formula">un-, dis-, im-</span>) to form antonyms.</li>
        </ul>

        <h2>2. Story Pillars & Moral Analysis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Voice of Truth — "Panch Parmeshwar"</span>
          <p>When a person sits in the seat of justice, personal friendship or anger must disappear. Fairness protects both the weak and the strong, heals broken friendships, and builds trust in the entire village.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Word / Prefix</th>
              <th>Meaning</th>
              <th>Antonym Formed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>fair</td>
              <td>Treating everyone equally</td>
              <td><span class="note-formula">unfair</span></td>
            </tr>
            <tr>
              <td>partial</td>
              <td>Favouring one side</td>
              <td><span class="note-formula">impartial</span> (neutral &amp; fair)</td>
            </tr>
            <tr>
              <td>honest</td>
              <td>Truthful and trustworthy</td>
              <td><span class="note-formula">dishonest</span></td>
            </tr>
            <tr>
              <td>justice</td>
              <td>Fairness under the law</td>
              <td><span class="note-formula">injustice</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus: Conjunctions (Joining Words)</h2>
        <table>
          <thead>
            <tr>
              <th>Conjunction</th>
              <th>Job</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">and</span></td>
              <td>Adds similar ideas</td>
              <td>The villagers gathered <strong>and</strong> listened quietly.</td>
            </tr>
            <tr>
              <td><span class="note-formula">but</span></td>
              <td>Shows contrast</td>
              <td>They were close friends, <strong>but</strong> truth came first.</td>
            </tr>
            <tr>
              <td><span class="note-formula">because</span></td>
              <td>Gives a reason</td>
              <td>Everyone respected the Panch <strong>because</strong> he was fair.</td>
            </tr>
            <tr>
              <td><span class="note-formula">so</span></td>
              <td>Shows a result</td>
              <td>The verdict was honest, <strong>so</strong> both sides accepted it.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Exercises & Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining Impartiality</span>
          <p><strong>Question:</strong> Why must the head of a Panchayat remain impartial even if one person in a dispute is a close friend?</p>
          <p><strong>Answer:</strong> If a judge favours a friend over truth, innocent people suffer injustice and nobody will trust the Panchayat's decisions in future.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Joining Sentences with Conjunctions</span>
          <p><strong>Problem:</strong> Combine using <em>but</em> or <em>because</em>: (a) He loved his friend. He spoke the truth against unfairness. (b) She felt relieved. Justice was done.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>(a) He loved his friend, <strong>but</strong> he spoke the truth against unfairness.</li>
            <li>(b) She felt relieved <strong>because</strong> justice was done.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Forming Opposites with Prefixes</span>
          <p><strong>Problem:</strong> Add <em>un-, in-, im-, dis-</em> to form opposites of: <em>possible, agree, fair, correct</em>.</p>
          <p><strong>Solution:</strong> <strong>impossible</strong>, <strong>disagree</strong>, <strong>unfair</strong>, <strong>incorrect</strong>.</p>
        </div>

        <h2>5. Exam Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Because vs So</span>
          <p>Use <span class="note-formula">because</span> before the <strong>reason</strong> (<em>"He smiled because he won"</em>), and <span class="note-formula">so</span> before the <strong>result</strong> (<em>"He worked hard, so he won"</em>).</p>
        </div>
      `,
      questions: [
        {
          text: "What is the most important duty of a Panchayat when settling a dispute?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Always favour the richer villager" },
            { id: "b", text: "Give an impartial decision based on truth and fairness" },
            { id: "c", text: "Support only close relatives" },
            { id: "d", text: "Avoid listening to either side" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A Panchayat's authority rests on being completely impartial and deciding purely on truth and fairness.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The word 'impartial' means favouring your close friend in a dispute.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Impartial means treating all sides equally without bias or favouritism.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct conjunction: 'The villagers trusted the decision ______ it was completely fair.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "but" },
            { id: "b", text: "because" },
            { id: "c", text: "or" },
            { id: "d", text: "unless" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'because' introduces the reason why the villagers trusted the decision.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL words formed correctly using negative prefixes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "unfair" },
            { id: "b", text: "dishonest" },
            { id: "c", text: "injustice" },
            { id: "d", text: "unpossible" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'unfair', 'dishonest', and 'injustice' are standard English words; the opposite of 'possible' is 'impossible', not 'unpossible'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "India's tradition of fair village justice highlighted in 'The Decision of the Panchayat' is reminiscent of which famous story?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Munshi Premchand's 'Panch Parmeshwar'" },
            { id: "b", text: "Christina Rossetti's 'The Rainbow'" },
            { id: "c", text: "Rabindranath Tagore's 'Vocation'" },
            { id: "d", text: "The Three Bears" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The theme of 'Panch Parmeshwar' by Munshi Premchand celebrates how the voice of a fair Panch rises above personal friendship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Combine these two contrasting sentences with the best conjunction: 'He loved his friend. He spoke the truth against unfairness.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He loved his friend, because he spoke the truth against unfairness." },
            { id: "b", text: "He loved his friend, but he spoke the truth against unfairness." },
            { id: "c", text: "He loved his friend, so he spoke against truth." },
            { id: "d", text: "He loved his friend or he spoke the truth." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The conjunction 'but' joins two contrasting ideas—affection for a friend versus duty to speak the truth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should we choose 'so' instead of 'because' in 'The verdict was honest, ______ both sides accepted it.'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'so' introduces the result, whereas 'because' introduces the reason" },
            { id: "b", text: "'because' can only appear at the very start of a poem" },
            { id: "c", text: "'so' is a negative prefix" },
            { id: "d", text: "'so' always shows disagreement" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Use 'because' before a reason ('They accepted it because it was honest') and 'so' before a result ('It was honest, so they accepted it').",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When a Panch sits in the seat of justice, personal friendship should be placed above fairness and truth.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! A true judge must set aside personal bias or favouritism and uphold truth so that everyone trusts the Panchayat.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sentences that use conjunctions correctly:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The villagers gathered and listened quietly." },
            { id: "b", text: "She felt relieved because justice was done." },
            { id: "c", text: "They were close friends, but truth came first." },
            { id: "d", text: "He worked hard, because he won the match." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'and' adds similar ideas, 'because' introduces a reason, and 'but' shows contrast; sentence (d) needs 'so' before the result ('He worked hard, so he won').",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Vocation",
      description:
        "Santoor Ch. 9 — Rabindranath Tagore's poem admiring everyday workers (hawker, gardener, watchman) and dignity of labour.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p>Written by Nobel Laureate <strong>Rabindranath Tagore</strong>, <strong>"Vocation"</strong> looks at everyday working people through the eyes of a young schoolboy. On his way to school, during afternoon study, and at night, the child admires the freedom of a <strong>hawker</strong>, a <strong>gardener</strong>, and a <strong>watchman</strong>.</p>
        <ul>
          <li>Appreciate how a child's imagination views daily professions (<em>vocations</em>).</li>
          <li>Understand the <strong>dignity of labour</strong>—respecting every honest occupation.</li>
          <li>Identify <strong>Similes</strong>, <strong>Imagery</strong>, and <strong>Repetition</strong> in Tagore's verse.</li>
        </ul>

        <h2>2. Poem Structure: Three Times of Day, Three Vocations</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Idea</span>
          <p>Children often wish for the freedom they imagine adults have—the hawker who has no fixed road, the gardener who may soil his clothes freely, and the watchman who stays awake walking with a lantern at night. At the same time, the poem honours the quiet dedication of everyday workers.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Time of Day</th>
              <th>Worker (Vocation)</th>
              <th>What the Child Notices</th>
              <th>Child's Wish</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>10 a.m. (Morning)</td>
              <td><strong>Hawker</strong></td>
              <td>Crying <em>"Bangles, crystal bangles!"</em> with no hurry</td>
              <td>To wander freely without fixed school bells</td>
            </tr>
            <tr>
              <td>4 p.m. (Afternoon)</td>
              <td><strong>Gardener</strong></td>
              <td>Digging the soil with a spade in the sun/rain</td>
              <td>To dig freely without being scolded for dusty clothes</td>
            </tr>
            <tr>
              <td>Night (Dark)</td>
              <td><strong>Watchman</strong></td>
              <td>Walking with a swinging lantern along silent lanes</td>
              <td>To walk the street all night instead of going to bed early</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Poetic Devices & Grammar</h2>
        <table>
          <thead>
            <tr>
              <th>Literary Device</th>
              <th>Definition</th>
              <th>Example from "Vocation"</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Simile</td>
              <td>Comparing two things using <em>like</em> or <em>as</em></td>
              <td>The street-lamp stands <strong>like a giant with one red eye</strong> in its head.</td>
            </tr>
            <tr>
              <td>Imagery</td>
              <td>Pictures created in the reader's mind</td>
              <td><em>"Bangles, crystal bangles!"</em>; lantern swinging beside his shadow.</td>
            </tr>
            <tr>
              <td>Repetition</td>
              <td>Repeating a phrase for rhythm</td>
              <td><em>"I wish I were a..."</em> repeated across the three stanzas.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Exercises & Literary Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Interpreting the Simile</span>
          <p><strong>Question:</strong> Why does Tagore compare the street-lamp to "a giant with one red eye in its head"?</p>
          <p><strong>Answer:</strong> To a child looking out at night, a tall lamppost towering above dark buildings looks like a giant, and its single glowing red lantern at the top resembles one bright eye watching over the street.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Understanding Professions</span>
          <p><strong>Question:</strong> Why did the child envy the gardener in the afternoon?</p>
          <p><strong>Answer:</strong> Nobody scolds the gardener if he gets dusty, sunburnt, or wet in the rain while digging soil—whereas a child is usually told to keep clean and stay indoors.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Vocabulary: "-er / -man" Occupation Words</span>
          <p><strong>Problem:</strong> Name the profession for each description: (a) Someone who sells goods door-to-door; (b) Someone who gardens; (c) Someone who guards buildings at night.</p>
          <p><strong>Solution:</strong> (a) <strong>Hawker</strong>; (b) <strong>Gardener</strong>; (c) <strong>Watchman</strong>.</p>
        </div>

        <h2>5. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Poet Fact to Remember</span>
          <p><strong>Rabindranath Tagore</strong> wrote <em>Vocation</em> (from <em>The Crescent Moon</em>). Remember the exact simile: <em>street-lamp = giant with one red eye</em>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Vocation — Poetic Devices & Simile Sheet",
          description: "Quick study sheet on Tagore's Vocation, stanzas, and similes.",
          htmlContent: `
            <h2>"Vocation" by Rabindranath Tagore — Quick Sheet</h2>
            <ul>
              <li><strong>Morning (10 a.m.):</strong> Hawker selling crystal bangles.</li>
              <li><strong>Afternoon (4 p.m.):</strong> Gardener digging with a spade.</li>
              <li><strong>Night:</strong> Watchman walking with a lantern and his shadow.</li>
              <li><strong>Simile:</strong> <em>"The street-lamp stands like a giant with one red eye in its head."</em></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Who is the poet of 'Vocation'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Christina Rossetti" },
            { id: "b", text: "Rabindranath Tagore" },
            { id: "c", text: "Ruskin Bond" },
            { id: "d", text: "Sarojini Naidu" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Vocation' was written by Rabindranath Tagore and depicts a child's admiration for three everyday workers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the poem 'Vocation', the child sees the hawker at ten in the morning selling crystal bangles.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "At 10 a.m. on his way to school, the boy meets the hawker calling 'Bangles, crystal bangles!'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which figure of speech is used in 'the street-lamp stands like a giant with one red eye'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simile" },
            { id: "b", text: "Onomatopoeia" },
            { id: "c", text: "Rhyme only" },
            { id: "d", text: "Antonym" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Comparing two unlike things using 'like' or 'as' is a simile.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL workers admired by the child in 'Vocation':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hawker" },
            { id: "b", text: "Gardener" },
            { id: "c", text: "Watchman" },
            { id: "d", text: "Pilot" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The three stanzas describe the hawker in the morning, the gardener in the afternoon, and the watchman at night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At what time of day does the schoolboy in 'Vocation' watch the gardener digging the soil with a spade?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 p.m. in the afternoon" },
            { id: "b", text: "Midnight" },
            { id: "c", text: "6 a.m. at sunrise" },
            { id: "d", text: "10 a.m. in the morning" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In Tagore's poem, the boy sees the hawker at 10 a.m., the gardener at 4 p.m. on his way home from school, and the watchman at night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the child envy the gardener in the afternoon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because the gardener sold colourful crystal bangles" },
            { id: "b", text: "Because nobody scolded the gardener if his clothes got dusty or wet in the rain while digging" },
            { id: "c", text: "Because the gardener walked with a glowing lantern all night" },
            { id: "d", text: "Because the gardener never had to work" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Unlike a child who is told to stay clean and indoors, the gardener can soil his clothes freely in sun or rain while working with his spade.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does Rabindranath Tagore repeat the phrase 'I wish I were a...' across all three stanzas of 'Vocation'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To create rhythm and show the child's changing daydreams of freedom at different hours" },
            { id: "b", text: "Because the poet forgot the names of the workers" },
            { id: "c", text: "To make the poem look like a shopping list" },
            { id: "d", text: "To teach irregular past-tense verbs" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Repetition reinforces the musical flow of the poem and highlights how the child imagines freedom in each profession he observes.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the third stanza of 'Vocation', the watchman walks along dark, silent lanes at night carrying a swinging lantern.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! At night, instead of sleeping early, the child wishes to walk the dark street with a lantern like the watchman.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Tagore's poem 'Vocation':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The poem is taken from Rabindranath Tagore's collection 'The Crescent Moon'" },
            { id: "b", text: "'The street-lamp stands like a giant with one red eye' is a Simile" },
            { id: "c", text: "The poem honours the dignity of labour in everyday occupations" },
            { id: "d", text: "A 'hawker' is someone who guards buildings silently at midnight" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'The Crescent Moon', the giant street-lamp simile, and dignity of labour are central to 'Vocation'; a hawker sells goods (crystal bangles) on the street, while the watchman guards at night.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Glass Bangles",
      description:
        "Santoor Ch. 10 — Story celebrating skilled Indian glass-bangle artisans, patience, teamwork, and pride in handmade crafts.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Have you wondered how sparkling, colourful glass bangles are shaped from glowing molten glass? <strong>"Glass Bangles"</strong> takes us inside a traditional craft workshop—like those in Firozabad, India's famous City of Bangles—showing the skill, teamwork, and pride of Indian artisans.</p>
        <ul>
          <li>Trace the step-by-step craftsmanship behind handmade glass bangles.</li>
          <li>Respect traditional crafts and understand how many hands collaborate in making everyday beauty.</li>
          <li>Learn <strong>Adjectives of Quality & Colour</strong> and <strong>Sequencing Words</strong> (<span class="note-formula">First, Next, Then, Finally</span>).</li>
        </ul>

        <h2>2. Craftsmanship & Process Table</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Heart of the Chapter — Skilled Hands & Teamwork</span>
          <p>Creating a single bangle takes patience, steady hands, and cooperation across families and artisans. Each worker—from heating the furnace and drawing thin glass coils to joining ends and painting gold patterns—adds care and pride to the craft.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>Sequencing Word</th>
              <th>What the Artisans Do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><strong>First</strong></td>
              <td>Melt glass in a blazing furnace until it glows red-orange.</td>
            </tr>
            <tr>
              <td>2</td>
              <td><strong>Next</strong></td>
              <td>Wind thin molten glass onto a rotating spiral rod to form coils.</td>
            </tr>
            <tr>
              <td>3</td>
              <td><strong>Then</strong></td>
              <td>Cut the spiral into individual rings and gently join each open end over a flame.</td>
            </tr>
            <tr>
              <td>4</td>
              <td><strong>Finally</strong></td>
              <td>Polish, paint delicate designs, and sort the bangles into colourful sets.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus: Describing Words (Adjectives) & Sequencing</h2>
        <p>Writers use vivid adjectives to help readers picture colour, texture, and light: <em>glowing, shimmering, delicate, vibrant, smooth, fragile</em>.</p>

        <h2>4. Solved Exercises & Comprehension</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Appreciation of Artisans</span>
          <p><strong>Question:</strong> Why do handmade glass bangles require great teamwork and care?</p>
          <p><strong>Answer:</strong> Glass becomes workable only at high heat and turns brittle once cool, so different artisans must coordinate heating, shaping, cutting, joining, and decorating quickly and carefully.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Writing Process Steps with Sequencing Words</span>
          <p><strong>Problem:</strong> Arrange these steps in order using <em>First, Next, Then, Finally</em>: (i) Decorate with bright patterns. (ii) Melt the glass in a furnace. (iii) Cut and join the rings. (iv) Wind molten glass into coils.</p>
          <p><strong>Solution:</strong> <strong>First</strong>, melt the glass in a furnace. <strong>Next</strong>, wind molten glass into coils. <strong>Then</strong>, cut and join the rings. <strong>Finally</strong>, decorate with bright patterns.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Choosing Vivid Adjectives</span>
          <p><strong>Problem:</strong> Replace the underlined word with a stronger adjective: <em>"The <u>nice</u> bangles shone in the sunlight."</em></p>
          <p><strong>Solution:</strong> <em>"The <strong>shimmering / vibrant / delicate</strong> bangles shone in the sunlight."</em></p>
        </div>

        <h2>5. Quick Revision & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Vocabulary Tip</span>
          <p><strong>Fragile</strong> means easily broken (like thin glass). Always handle fragile items gently!</p>
        </div>
      `,
      questions: [
        {
          text: "Which word best describes thin glass that breaks easily if dropped?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fragile" },
            { id: "b", text: "Indestructible" },
            { id: "c", text: "Rusty" },
            { id: "d", text: "Wooden" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Fragile' means delicate and easily broken.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Making handmade glass bangles requires teamwork and careful attention at every step.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Heating, shaping, cutting, joining, and decorating bangles involve skilled teamwork.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sequencing word is best for the very last step of a process?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "First" },
            { id: "b", text: "Initially" },
            { id: "c", text: "Finally" },
            { id: "d", text: "Before" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Finally' signals the concluding step in a sequence of events.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL adjectives that accurately describe colourful glass bangles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "shimmering" },
            { id: "b", text: "delicate" },
            { id: "c", text: "vibrant" },
            { id: "d", text: "fluffy" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Glass bangles can be shimmering, delicate, and vibrant, whereas 'fluffy' describes soft items like wool or clouds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Indian city is famously known as the 'City of Bangles' for its traditional glass bangle workshops?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Firozabad" },
            { id: "b", text: "Shimla" },
            { id: "c", text: "Shillong" },
            { id: "d", text: "Kochi" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Firozabad is renowned across India as the 'City of Bangles' for its skilled glass-bangle artisans.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the very first step artisans perform when crafting handmade glass bangles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Painting gold patterns on finished bangles" },
            { id: "b", text: "Melting glass in a blazing furnace until it glows red-orange" },
            { id: "c", text: "Sorting bangles into boxes for shops" },
            { id: "d", text: "Wrapping bangles in newspaper" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "First, glass must be melted in a hot furnace until it turns glowing red-orange and workable.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Arrange these bangle-making steps in exact order: (1) Cut the spiral into rings and join open ends over a flame; (2) Melt glass in a furnace; (3) Polish and paint designs; (4) Wind molten glass onto a rotating spiral rod.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(2) -> (4) -> (1) -> (3)" },
            { id: "b", text: "(4) -> (2) -> (3) -> (1)" },
            { id: "c", text: "(1) -> (2) -> (4) -> (3)" },
            { id: "d", text: "(2) -> (1) -> (4) -> (3)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "First melt the glass (2); Next wind molten glass into coils (4); Then cut and join the rings over a flame (1); Finally polish and paint designs (3).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Molten glass remains soft and easy to bend even after it has cooled down completely.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Glass is workable only at very high heat; once it cools, it turns hard and brittle, so artisans must work swiftly and carefully.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about sequencing words and descriptive language in 'Glass Bangles':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Words like 'First, Next, Then, Finally' clearly organise the steps of a craft process" },
            { id: "b", text: "Artisans wind thin molten glass onto a rotating spiral rod to shape coils" },
            { id: "c", text: "Adjectives such as 'glowing', 'shimmering', and 'delicate' create vivid sensory imagery" },
            { id: "d", text: "Handmade glass bangles are carved out of cold tree bark by one person alone" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sequencing words, winding molten glass coils, and vivid adjectives are key takeaways; glass bangles require molten glass and teamwork across many skilled artisans.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
