import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS7_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Poorvi (NCERT Class 7) — Literature, poetry, drama, grammar, and comprehension across five thematic units: Learning Together, Wit and Humour, Dreams and Discoveries, Travel and Adventure, and Bravehearts.",
  books: [
    {
      title: "Class 7 Poorvi English — Complete Literature, Grammar & Writing Handbook",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable revision PDF covering chapter-wise themes, literary devices, character sketches, key vocabulary, and grammar rules across all 15 chapters of Poorvi.",
      fileName: "class7-poorvi-english-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1 & Unit 2: Learning Together & Wit and Humour (Ch. 1 - 5)",
          lines: [
            "1. The Day the River Spoke (Flora Annie Steel): Jahnu listens to the river's wisdom and gains courage to attend school despite social barriers.",
            "2. Try Again (W.E. Hickson): Poem celebrating perseverance, patience, and learning from failure ('If at first you don't succeed, try, try again').",
            "3. Three Days to See (Helen Keller): Reflective essay urging gratitude for eyesight and all five senses before losing them.",
            "4. Animals, Birds, and Dr. Dolittle (Hugh Lofting): Polynesia the parrot teaches Dr. Dolittle animal language, transforming his life.",
            "5. A Funny Man (Natalie Joan): Humorous poem about an eccentric visitor wearing shoes on his head and a hat on his feet.",
          ],
        },
        {
          heading: "Unit 3 & Unit 4: Dreams, Discoveries, Travel & Adventure (Ch. 6 - 12)",
          lines: [
            "6. Say the Right Thing (G.C. Thornley): Comedy about Mary's literal blunders during Mrs. Harding's and Mrs. Lee's visit; teaches tact and polite speech.",
            "7. My Brother's Great Invention (Anita B. Vachharajani): Anand invents a 'time machine' alarm; humorous sibling dynamics and scientific curiosity.",
            "8. Paper Boats (Rabindranath Tagore): Lyric poem of a child floating paper boats down a stream with Shiuli flowers and dreams.",
            "9. North, South, East, West (C.J. Heck / Traditional): Cardinal directions, compass rose, and orienting oneself in nature.",
            "10. The Tunnel (Ruskin Bond): Suraj and Sunder Singh protect a railway tunnel in the jungle from a leopard.",
            "11. Travel (Edna St. Vincent Millay): Poem capturing the irresistible call of trains and distant horizons.",
            "12. Conquering the Summit: Chronicle of determination, altitude teamwork, and Arunima Sinha / mountaineering spirit.",
          ],
        },
        {
          heading: "Unit 5: Bravehearts & Core Grammar Toolkit (Ch. 13 - 15)",
          lines: [
            "13. A Homage to Our Brave Soldiers: Epistolary exchange between Soumya and Ananda honouring Param Vir Chakra awardees and the National War Memorial.",
            "14. My Dear Soldiers (A.P.J. Abdul Kalam): Patriotic tribute to soldiers guarding deserts, icy peaks, and oceans.",
            "15. Rani Abbakka: Historical biography of Queen Abbakka Chowta of Ullal who resisted Portuguese naval forces.",
            "Grammar Essentials: Subject-Verb Agreement, Active-Passive Voice, Reported Speech, Modals (can/may/must/should), Clauses, and Simile/Metaphor/Alliteration/Personification.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 7 English (Poorvi) — Units 1 to 3 Assessment",
      description:
        "Term I assessment covering Learning Together, Wit and Humour, and Dreams and Discoveries (Chapters 1–8).",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "The Day the River Spoke",
        "Try Again",
        "Three Days to See",
        "Animals, Birds, and Dr. Dolittle",
        "A Funny Man",
        "Say the Right Thing",
        "My Brother’s Great Invention",
        "Paper Boats",
      ],
    },
    {
      title: "Class 7 English (Poorvi) — Units 4 & 5 Assessment",
      description:
        "Term II assessment covering Travel and Adventure and Bravehearts (Chapters 9–15).",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "North, South, East, West",
        "The Tunnel",
        "Travel",
        "Conquering the Summit",
        "A Homage to Our Brave Soldiers",
        "My Dear Soldiers",
        "Rani Abbakka",
      ],
    },
  ],
  chapters: [
    {
      title: "The Day the River Spoke",
      description:
        "Unit 1 (Learning Together) — Prose story about Jahnu, a young village girl who dreams of attending school and receives encouragement from a talking river.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p><strong>"The Day the River Spoke"</strong> (adapted from Flora Annie Steel) opens Unit 1, <em>Learning Together</em>. It portrays <strong>Jahnu</strong>, an inquisitive young girl in a riverside village who longs to read and write like her brothers. While her family assumes girls should only manage household chores, a quiet conversation with the river awakens her confidence to step into the village school.</p>
        <ul>
          <li>Trace Jahnu's emotional journey from hesitation to self-belief.</li>
          <li>Analyze <strong>personification</strong> as a literary device when the river speaks like a wise elder.</li>
          <li>Identify themes of <strong>gender equality in education</strong> and respect for nature.</li>
          <li>Practice direct/indirect speech and contextual vocabulary from the story.</li>
        </ul>

        <h2>2. Detailed Story Analysis & Core Themes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Plot & Character Arc</span>
          <p><strong>Jahnu</strong> watches boys cross to the schoolhouse while she fills water pots at the riverbank. Feeling excluded, she weeps silently beside the water. Unexpectedly, the river speaks in a gentle, rhythmic voice, reminding her that just as a river keeps flowing past rocks and boulders until it reaches the sea, a determined learner can overcome social doubts. Empowered, Jahnu slips into the back of the classroom, listens eagerly, and wins the teacher's support.</p>
        </div>
        <h3>Key Literary Devices</h3>
        <ul>
          <li><strong>Personification:</strong> The river thinks, comforts, and advises Jahnu (<span class="note-formula">"Why do you cry, little girl?"</span>).</li>
          <li><strong>Metaphor of Flow:</strong> Water carving paths around stones mirrors perseverance in education.</li>
          <li><strong>Dialogue & Tone:</strong> Warm, encouraging, and reflective, shifting from sorrow to quiet resolve.</li>
        </ul>

        <h2>3. Vocabulary & Grammar Focus</h2>
        <table>
          <thead>
            <tr>
              <th>Word / Phrase</th>
              <th>Part of Speech</th>
              <th>Meaning</th>
              <th>Example Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Splashing</span></td>
              <td>Verb / Participle</td>
              <td>Scattering drops of liquid noisily</td>
              <td>The river water went splashing against the stones.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Muttered</span></td>
              <td>Verb</td>
              <td>Spoke softly or indistinctly</td>
              <td>Jahnu muttered her wish near the riverbank.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Courage</span></td>
              <td>Abstract Noun</td>
              <td>Strength to face fear or difficulty</td>
              <td>The river's words gave her courage to enter school.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Determined</span></td>
              <td>Adjective</td>
              <td>Having a firm decision not to give up</td>
              <td>She was determined to learn how to read.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Textual Questions & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Character & Theme Analysis</span>
          <p><strong>Question:</strong> Why was Jahnu upset at the beginning of the story, and how did the river comfort her?</p>
          <p><strong>Answer:</strong> Jahnu was upset because her brothers went to school every day while she was expected to stay back and help with chores. The river comforted her by listening patiently and reminding her that even small streams never fear obstacles—if she is brave enough to walk into the classroom and listen, learning will open its doors to her.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Identifying Personification</span>
          <p><strong>Question:</strong> Pick out the literary device in <em>"The river whispered gently and wiped away her fears"</em> and justify your answer.</p>
          <p><strong>Answer:</strong> The device is <strong>Personification</strong> because human actions—<em>whispering</em> and <em>comforting fears</em>—are attributed to a non-living natural body, the river.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Direct to Indirect Speech)</span>
          <p><strong>Prompt:</strong> Rewrite in indirect speech: <em>The river said to Jahnu, "Do not be afraid to sit in the class."</em></p>
          <p><strong>Solution:</strong> The river advised Jahnu <span class="note-formula">not to be afraid to sit in the class</span>. (Note: Imperative negative "Do not..." changes to "advised + object + not to + verb".)</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip & Caution</span>
          <ul>
            <li><strong>Do not confuse Simile with Personification:</strong> A simile compares using <em>like</em> or <em>as</em>; personification gives human traits directly to non-human objects.</li>
            <li><strong>Key Takeaway:</strong> Education belongs to every child regardless of gender; curiosity paired with courage breaks barriers.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Day the River Spoke — Rapid Literary & Grammar Sheet",
          description: "Quick revision sheet for literary devices, character traits, and speech rules.",
          htmlContent: `
            <h2>Quick Revision Sheet</h2>
            <ul>
              <li><strong>Protagonist:</strong> Jahnu — curious, observant, courageous.</li>
              <li><strong>Mentor Figure:</strong> The River (symbol of continuous learning and nature's wisdom).</li>
              <li><strong>Grammar Rule:</strong> Imperative reporting uses <em>told / advised / urged + object + (not) to + V1</em>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Why did Jahnu initially hesitate to attend the village school?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She disliked reading books" },
            { id: "b", text: "Village customs expected girls to do household chores instead of attending school" },
            { id: "c", text: "The school was in another city" },
            { id: "d", text: "The river flooded the path" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Jahnu longed to study, but traditional expectations kept girls at home doing chores while boys went to school.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which literary device is primarily used when the river talks to Jahnu and offers advice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alliteration" },
            { id: "b", text: "Onomatopoeia" },
            { id: "c", text: "Personification" },
            { id: "d", text: "Hyperbole" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Personification assigns human qualities—such as speech and empathy—to a non-human entity like a river.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the story, the village school teacher turns Jahnu away permanently when she enters the classroom.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The teacher notices Jahnu's eagerness to learn and supports her right to sit and study in the class.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL themes clearly reflected in 'The Day the River Spoke':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Importance of girls' education and equal opportunity" },
            { id: "b", text: "Overcoming fear through inner courage" },
            { id: "c", text: "Harmony and dialogue with nature" },
            { id: "d", text: "Accumulating material wealth through trade" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The story highlights girls' right to education (a), overcoming hesitation with courage (b), and learning wisdom from nature (c). Material wealth (d) is not a theme.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Try Again",
      description:
        "Unit 1 (Learning Together) — Inspirational poem by W.E. Hickson teaching perseverance, resilience, and patience after setbacks.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p>Written by British educator <strong>William Edward Hickson</strong>, <strong>"Try Again"</strong> is a classic didactic poem in three eight-line stanzas. Its memorable refrain—<em>"If at first you don't succeed, try, try again"</em>—teaches students that temporary failure is a stepping stone rather than a defeat.</p>
        <ul>
          <li>Understand the central moral of persistence and self-discipline.</li>
          <li>Analyze the rhyme scheme, refrain, and rhythmic cadence of the poem.</li>
          <li>Apply modals of advice (<span class="note-formula">should, must, ought to</span>) and proverbs in writing.</li>
        </ul>

        <h2>2. Stanza-by-Stanza Meaning & Poetic Structure</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Message Across Three Stanzas</span>
          <ul>
            <li><strong>Stanza 1 (Courage):</strong> Keep a clear goal ("heed"). If your first attempt fails, do not be ashamed; your courage will show if you persevere.</li>
            <li><strong>Stanza 2 (Endurance):</strong> Even if you fail once or twice, keep striving. Striving honestly brings no disgrace, even when victory takes time.</li>
            <li><strong>Stanza 3 (Patience):</strong> If a task seems hard, time and steady effort will reward you. What others can do, you too can achieve with patience.</li>
          </ul>
        </div>
        <h3>Poetic Devices</h3>
        <ul>
          <li><strong>Refrain:</strong> Repetition of <span class="note-formula">"Try, try again"</span> at the end of every stanza reinforces determination.</li>
          <li><strong>Rhyme Scheme:</strong> Alternating end-rhymes (<span class="note-formula">ABABCCDD</span> pattern per eight-line stanza) create a steady marching beat.</li>
          <li><strong>Alliteration:</strong> Repeated consonant sounds such as <em>"conquer... courage"</em> and <em>"persevere... prevail"</em>.</li>
        </ul>

        <h2>3. Vocabulary & Synonyms Table</h2>
        <table>
          <thead>
            <tr>
              <th>Poetic Word</th>
              <th>Meaning</th>
              <th>Synonym</th>
              <th>Antonym</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Heed</span></td>
              <td>Pay careful attention to</td>
              <td>Notice, attend</td>
              <td>Ignore</td>
            </tr>
            <tr>
              <td><span class="note-formula">Persevere</span></td>
              <td>Continue steadily despite difficulty</td>
              <td>Persist, endure</td>
              <td>Surrender</td>
            </tr>
            <tr>
              <td><span class="note-formula">Prevail</span></td>
              <td>Prove superior; triumph</td>
              <td>Succeed, overcome</td>
              <td>Fail</td>
            </tr>
            <tr>
              <td><span class="note-formula">Disgrace</span></td>
              <td>Loss of respect or honour</td>
              <td>Shame</td>
              <td>Honour, pride</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Comprehension & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Explaining a Poetic Line</span>
          <p><strong>Question:</strong> Explain the meaning of <em>"If we strive, 'tis no disgrace / Though we do not win the race."</em></p>
          <p><strong>Answer:</strong> Making an honest, wholehearted effort is never shameful, even if we do not come first. True dignity lies in trying earnestly rather than giving up out of fear of losing.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Identifying Rhyme & Refrain</span>
          <p><strong>Question:</strong> Why does the poet repeat the phrase <em>"try, try again"</em> at the close of each stanza?</p>
          <p><strong>Answer:</strong> Repeating the phrase as a <strong>refrain</strong> makes the advice musical, memorable, and emphatic, reminding readers that persistence must be repeated whenever setbacks occur.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Using Modals & Conditionals)</span>
          <p><strong>Prompt:</strong> Identify the conditional clause and modal verb in: <em>"If you find your task is hard, time will bring you your reward."</em></p>
          <p><strong>Solution:</strong> Conditional clause: <span class="note-formula">If you find your task is hard</span> (Type 1 real condition in simple present); Main clause uses modal <span class="note-formula">will</span> indicating certain future result.</p>
        </div>

        <h2>5. Common Mistakes & Exam Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes & Takeaway</span>
          <ul>
            <li><strong>"Tis" contraction:</strong> In older poetry, <span class="note-formula">'tis</span> stands for <em>it is</em>, not <em>this</em>.</li>
            <li><strong>Core Lesson:</strong> Success is built on repeated honest effort, courage, and patience—never on instant luck.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "According to the poem 'Try Again', what happens if we fail after striving honestly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It brings permanent disgrace" },
            { id: "b", text: "It is no disgrace at all" },
            { id: "c", text: "We should quit immediately" },
            { id: "d", text: "We should blame others" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The poet explicitly writes: 'If we strive, 'tis no disgrace / Though we do not win the race.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What poetic device is demonstrated by repeating 'try, try again' at the end of every stanza?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simile" },
            { id: "b", text: "Refrain" },
            { id: "c", text: "Oxymoron" },
            { id: "d", text: "Irony" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A refrain is a line or phrase repeated at regular intervals in a poem, typically at the end of each stanza.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the poem, the archaic contraction \"'tis\" means \"it was\".",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. \"'Tis\" is a poetic contraction for \"it is\", whereas \"'twas\" stands for \"it was\".",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL qualities the poet urges the reader to practice in 'Try Again':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Courage to start over after failure" },
            { id: "b", text: "Patience when tasks feel difficult" },
            { id: "c", text: "Perseverance until one prevails" },
            { id: "d", text: "Comparing oneself enviously to others" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The poem promotes courage (a), patience (b), and perseverance (c). It encourages learning from others' success rather than envy (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Three Days to See",
      description:
        "Unit 2 (Wit and Humour / Reflective Essay) — Excerpt from Helen Keller's celebrated essay reflecting on gratitude, sensory awareness, and how she would spend three days of sight.",
      htmlContent: `
        <h2>1. Learning Objectives & Author Context</h2>
        <p><strong>Helen Keller</strong> (1880–1968), who lost both sight and hearing at nineteen months old, became a world-renowned author, scholar, and advocate for persons with disabilities. In her famous 1933 essay <strong>"Three Days to See"</strong>, she reflects on how easily sighted people take their eyes for granted and outlines a moving itinerary for what she would behold if granted three days of vision.</p>
        <ul>
          <li>Appreciate sensory perception and develop gratitude for everyday beauty.</li>
          <li>Trace Helen Keller's planned itinerary across Day 1, Day 2, and Day 3.</li>
          <li>Learn descriptive adjectives, sensory imagery, and reflective essay structure.</li>
        </ul>

        <h2>2. Helen Keller's Three-Day Itinerary</h2>
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>What Helen Would See</th>
              <th>Core Value / Emotion</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Day 1</strong></td>
              <td>The faces of loved ones, especially her teacher <strong>Anne Sullivan</strong>, her loyal dogs, and a walk in the woods to see autumn leaves and sunsets.</td>
              <td>Gratitude, affection, and wonder at nature's quiet textures.</td>
            </tr>
            <tr>
              <td><strong>Day 2</strong></td>
              <td>Dawn breaking over the world; museums of natural history and art to trace human civilization and sculpture.</td>
              <td>Intellectual curiosity, respect for history and artistic beauty.</td>
            </tr>
            <tr>
              <td><strong>Day 3</strong></td>
              <td>The bustling everyday life of the city—workers, commuters, theatres, and ordinary streets—before midnight closes in again.</td>
              <td>Empathy with humanity and joy in ordinary daily life.</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Keller's Guiding Principle</span>
          <p><span class="note-formula">"Use your eyes as if tomorrow you would be stricken blind."</span></p>
          <p>She extends the same wisdom to every sense: listen to music and birdsong as if deafness awaited tomorrow, and touch objects as if tactile sensation could vanish.</p>
        </div>

        <h2>3. Sensory Imagery & Key Vocabulary</h2>
        <ul>
          <li><strong>Tactile Perception:</strong> Helen describes knowing the delicate symmetry of a leaf and the rough bark of silver birch solely through touch.</li>
          <li><strong>Pageant of the Past:</strong> Museums allow her to witness how humanity evolved across ages.</li>
          <li><strong>Contrast (Darkness vs Light):</strong> Enhances appreciation for colour, shadow, and human expression.</li>
        </ul>

        <h2>4. Solved Textual & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Day 1 Priorities</span>
          <p><strong>Question:</strong> Why does Helen Keller wish to see her friends and Anne Sullivan first on Day 1 rather than famous monuments?</p>
          <p><strong>Answer:</strong> Human kindness and relationships mean more to her than grand buildings. Anne Sullivan opened the world of language and knowledge to her, so seeing her teacher's loving face is her deepest emotional wish.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Observation & Inference</span>
          <p><strong>Question:</strong> What surprised Helen Keller when her sighted friend returned from a long walk in the woods?</p>
          <p><strong>Answer:</strong> Her friend replied that she saw <em>"nothing in particular"</em>, which astonished Helen because she herself could discover hundreds of fascinating textures—birch bark, budding twigs, and velvety petals—using touch alone.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Abstract Nouns from Adjectives)</span>
          <p><strong>Prompt:</strong> Form abstract nouns from: (a) <em>blind</em>, (b) <em>kind</em>, (c) <em>curious</em>, (d) <em>silent</em>.</p>
          <p><strong>Solution:</strong> (a) <span class="note-formula">blindness</span>, (b) <span class="note-formula">kindness</span>, (c) <span class="note-formula">curiosity</span>, (d) <span class="note-formula">silence</span>.</p>
        </div>

        <h2>5. Common Mistakes & Exam Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember the order of the three days accurately: <strong>Day 1 = People & Nature</strong>, <strong>Day 2 = Dawn & Museums/Art</strong>, <strong>Day 3 = City & Everyday Workaday World</strong>.</li>
            <li>Highlight how Helen values <em>touch</em> as her primary gateway to the physical world before imagining sight.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "On which day of sight does Helen Keller plan to visit museums to witness the pageant of human history and art?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Day 1" },
            { id: "b", text: "Day 2" },
            { id: "c", text: "Day 3" },
            { id: "d", text: "Day 4" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "On Day 1 she meets loved ones and walks in the woods; on Day 2 she watches dawn and visits museums of natural history and art; on Day 3 she observes the busy everyday city.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How did Helen Keller discover hundreds of interesting things in the woods despite being unable to see?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Through photographs" },
            { id: "b", text: "Through her keen sense of touch" },
            { id: "c", text: "By listening to radio broadcasts" },
            { id: "d", text: "By reading maps" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Helen Keller keenly felt the symmetry of leaves, smooth silver birch bark, and cool stream water through touch.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Helen Keller's friend, who had normal eyesight, came back from a walk in the woods able to describe dozens of birds and trees in vivid detail.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Her sighted friend casually answered that she had seen 'nothing in particular', illustrating how easily people overlook beauty.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Helen Keller's message in 'Three Days to See':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "People should value their senses as if they might lose them tomorrow" },
            { id: "b", text: "She wishes to see Anne Sullivan first on the opening day" },
            { id: "c", text: "Ordinary daily life in a bustling city is worth admiring" },
            { id: "d", text: "Touch cannot reveal beauty in nature" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Helen emphasizes gratitude for every sense (a), prioritizes seeing Anne Sullivan (b), and devotes Day 3 to ordinary city life (c). Statement (d) contradicts her own experience.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Animals, Birds, and Dr. Dolittle",
      description:
        "Unit 2 (Wit and Humour) — Excerpt from Hugh Lofting's classic tale where Polynesia the parrot teaches Dr. John Dolittle the language of animals.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Background</h2>
        <p><strong>Dr. John Dolittle</strong> lives in Puddleby-on-the-Marsh with his sister Sarah and many animal companions. Because he keeps so many pets—a duck, a pig, a dog, an owl, and a parrot named <strong>Polynesia</strong>—human patients stop visiting his clinic. One afternoon, Polynesia reveals an extraordinary secret: animals have languages of their own, and she can teach him to understand them.</p>
        <ul>
          <li>Trace how Dr. Dolittle shifts from a struggling human doctor to a beloved animal physician.</li>
          <li>Examine dialogue-driven humour and exaggeration in children's fiction.</li>
          <li>Practice animal sounds, idioms, and verb tenses in narrative writing.</li>
        </ul>

        <h2>2. Key Characters & Turning Point</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Animals Communicate</span>
          <p>Polynesia explains that animals speak not only with sounds, but also with <strong>ears, feet, and tails</strong>—for instance, Jip the dog twitches his nose to ask, <em>"Can't you see that it has stopped raining?"</em></p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Role in Story</th>
              <th>Notable Trait</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Dr. John Dolittle</strong></td>
              <td>Kind-hearted physician</td>
              <td>Patient, curious, loves animals more than wealth</td>
            </tr>
            <tr>
              <td><strong>Polynesia</strong></td>
              <td>Wise parrot</td>
              <td>Speaks both English and bird/animal languages</td>
            </tr>
            <tr>
              <td><strong>Jip</strong></td>
              <td>Loyal dog</td>
              <td>Uses body signals (nose twitching) to communicate</td>
            </tr>
            <tr>
              <td><strong>Cat's-meat-Man</strong></td>
              <td>Local acquaintance</td>
              <td>Suggests Dr. Dolittle treat animals instead of humans</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Humour & Vocabulary Highlights</h2>
        <ul>
          <li><strong>Cracker-box & Perch Humor:</strong> Polynesia casually drops the news that parrots speak two languages—people's language and bird language—while cracking a biscuit.</li>
          <li><strong>Medical Detail:</strong> A plough-horse complains that a vet gave him pills when he really needed <strong>green spectacles</strong> for weak eyesight—showing why understanding animal language matters!</li>
        </ul>

        <h2>4. Solved Textual & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Cause & Effect</span>
          <p><strong>Question:</strong> Why did Dr. Dolittle lose his human patients, and how did that become a blessing in disguise?</p>
          <p><strong>Answer:</strong> Patients refused to visit because his house was full of animals (a hedgehog sat on the sofa and mice lived in the piano). However, this pushed him to learn animal languages from Polynesia and become the most famous animal doctor in the world.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Understanding Non-Verbal Language</span>
          <p><strong>Question:</strong> How did Polynesia prove to Dr. Dolittle that Jip was already "talking" to him?</p>
          <p><strong>Answer:</strong> She pointed out that Jip was twitching one side of his nose, which in dog language meant asking why the doctor hadn't noticed that the rain had stopped.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Question Tags)</span>
          <p><strong>Prompt:</strong> Add correct question tags: (a) <em>Polynesia can speak bird language, _____?</em> (b) <em>The horse couldn't see clearly, _____?</em></p>
          <p><strong>Solution:</strong> (a) <span class="note-formula">can't she?</span> (positive statement &rarr; negative tag); (b) <span class="note-formula">could it / he?</span> (negative statement &rarr; positive tag).</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Note that Dr. Dolittle didn't invent animal speech—<strong>Polynesia taught him</strong> systematically, starting with bird A-B-Cs and gestures.</li>
            <li>Remember the plough-horse example: empathy and listening solve problems that guesswork misses.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who taught Dr. Dolittle how to understand the language of birds and animals?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jip the dog" },
            { id: "b", text: "Gub-Gub the pig" },
            { id: "c", text: "Polynesia the parrot" },
            { id: "d", text: "Sarah Dolittle" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Polynesia, his clever parrot who spoke both human and bird language, taught Dr. Dolittle animal A-B-Cs and body gestures.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What unusual treatment did the plough-horse ask Dr. Dolittle for?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Green spectacles for weak eyes" },
            { id: "b", text: "Warm woollen boots" },
            { id: "c", text: "Sweet cough syrup" },
            { id: "d", text: "A brand-new saddle" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The plough-horse was going blind in one eye and wanted green spectacles to shield his eyes from sun glare while ploughing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to Polynesia, animals communicate solely through loud vocal sounds and never use body parts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Polynesia explains that animals talk with their ears, feet, tails, and noses as well as sounds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL facts that are true about Dr. Dolittle in this chapter:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He lived in the town of Puddleby-on-the-Marsh" },
            { id: "b", text: "He wrote down bird words in a notebook as Polynesia taught him" },
            { id: "c", text: "The Cat's-meat-Man encouraged him to become an animal doctor" },
            { id: "d", text: "He chased away all his pets to become rich" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Dr. Dolittle lived in Puddleby-on-the-Marsh (a), diligently recorded bird vocabulary (b), and took the Cat's-meat-Man's advice (c). He never abandoned his animals (d).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Funny Man",
      description:
        "Unit 2 (Wit and Humour) — Light-hearted nonsense verse by Natalie Joan describing an topsy-turvy visitor who turns ordinary habits upside down.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><strong>"A Funny Man"</strong> by <strong>Natalie Joan</strong> is a joyful nonsense poem celebrating humour, surprise, and playful imagination. The speaker meets a polite yet comical gentleman who wears his shoes on his head, balances a hat on his feet, offers a currant bun inside a rose-scented wrapper (or presents a rose as a bun!), and hops away on his hands.</p>
        <ul>
          <li>Enjoy the rhythm, absurdity, and exaggeration typical of humorous verse.</li>
          <li>Identify <strong>rhyming pairs</strong>, <strong>inversion</strong>, and comic contrast.</li>
          <li>Distinguish literal descriptions from playful nonsense imagery.</li>
        </ul>

        <h2>2. Topsy-Turvy Actions & Poetic Craft</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Nonsense Poetry Delights Readers</span>
          <p>Humour often arises from <strong>incongruity</strong>—putting ordinary objects in unexpected places. Even while acting absurdly, the funny man speaks politely and smiles warmly, making the scene charming rather than frightening.</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Ordinary Expectation</th>
              <th>Funny Man's Action</th>
              <th>Comic Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Shoes on feet, hat on head</td>
              <td>Shoes upon his head, hat upon his feet</td>
              <td>Visual reversal (topsy-turvy slapstick)</td>
            </tr>
            <tr>
              <td>Smell a rose, eat a currant bun</td>
              <td>Offers a currant bun to smell / rose in playful confusion</td>
              <td>Sensory mix-up</td>
            </tr>
            <tr>
              <td>Walk out on two feet</td>
              <td>Hops homeward on his hands</td>
              <td>Acrobatic absurdity</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Poetic Devices & Rhyme</h2>
        <ul>
          <li><strong>Rhyme Scheme:</strong> Crisp rhyming couplets/alternating lines (e.g., <em>way/day, head/said, feet/sweet</em>) give the poem a bouncy tempo.</li>
          <li><strong>Polite Dialogue:</strong> The speaker laughs politely and remarks, <em>"I never heard a sound so sweet"</em> or comments gently on his strange manners.</li>
          <li><strong>Alliteration & Rhythm:</strong> Short, brisk syllables mimic hopping and skipping.</li>
        </ul>

        <h2>4. Solved Exercises & Grammar Practice</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Comic Contrast</span>
          <p><strong>Question:</strong> What made the visitor look comical when the speaker first saw him?</p>
          <p><strong>Answer:</strong> He wore shoes on his head and a hat on his feet, reversing everyday dress norms while behaving with complete politeness.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Speaker's Reaction</span>
          <p><strong>Question:</strong> How did the speaker react to the funny man's strange behaviour?</p>
          <p><strong>Answer:</strong> Instead of mocking or scolding him, the speaker remained courteous, entertained his quirky actions, and appreciated his cheerful spirit.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Prepositions of Place)</span>
          <p><strong>Prompt:</strong> Fill in accurate prepositions: <em>He wore a hat _____ his feet and carried a rose _____ his hand, then hopped _____ the door.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">upon/on</span> his feet, <span class="note-formula">in</span> his hand, <span class="note-formula">out of / through</span> the door.</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Revision Note</span>
          <ul>
            <li>Notice that humour here is gentle and whimsical—not cruel.</li>
            <li>Always check rhyme pairs carefully when asked to extract rhyming words from a stanza.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Where did the funny man wear his shoes in the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "On his hands" },
            { id: "b", text: "Upon his head" },
            { id: "c", text: "Around his waist" },
            { id: "d", text: "Inside his pocket" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In classic topsy-turvy fashion, the funny man wore his shoes upon his head and his hat upon his feet.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did the funny man travel back home at the end of the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He rode a bicycle backwards" },
            { id: "b", text: "He hopped home on his hands" },
            { id: "c", text: "He sailed in a paper boat" },
            { id: "d", text: "He flew in a balloon" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Continuing his upside-down antics, he exited hopping home on his hands.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The funny man was rude and angry toward the speaker throughout the visit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Despite his eccentric clothing and behaviour, the funny man was cheerful and polite.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL features that contribute to the humour in 'A Funny Man':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Swapping the normal positions of hat and shoes" },
            { id: "b", text: "Hopping on hands instead of walking on feet" },
            { id: "c", text: "Bouncy rhyme and playful dialogue" },
            { id: "d", text: "Tragic battle scenes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Reversing clothing (a), acrobatic hopping (b), and bouncy rhyme (c) create whimsical humour; there are no tragic battle scenes (d).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Say the Right Thing",
      description:
        "Unit 3 (Dreams and Discoveries / Social Wit) — One-act comedic play by G.C. Thornley about Mary's hilarious conversational blunders and the art of tactful speech.",
      htmlContent: `
        <h2>1. Learning Objectives & Play Overview</h2>
        <p><strong>"Say the Right Thing"</strong> is a witty one-act play by <strong>G.C. Thornley</strong>. Mrs. Shaw prepares her daughter <strong>Mary</strong> to entertain two neighbours, <strong>Mrs. Harding</strong> and <strong>Mrs. Lee</strong>, urging her to talk kindly and avoid embarrassing remarks. Ironically, Mary remembers her mother's advice too literally and creates one social blunder after another!</p>
        <ul>
          <li>Read dramatic scripts with attention to <strong>stage directions</strong> and timing.</li>
          <li>Understand how <strong>dramatic irony</strong> and literalness generate comedy.</li>
          <li>Learn conversational etiquette, polite expressions, and tact vs bluntness.</li>
        </ul>

        <h2>2. Mary's Blunders vs Tactful Speech</h2>
        <table>
          <thead>
            <tr>
              <th>Situation</th>
              <th>What Mary Said</th>
              <th>Why It Was Awkward</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mrs. Harding mentions children</td>
              <td>Asks Mrs. Harding (who has no children) how many children she has, then makes clumsy corrections</td>
              <td>Touched a sensitive personal subject unknowingly</td>
            </tr>
            <tr>
              <td>Mr. Harding's health / dogs</td>
              <td>Confuses comments about reading, dogs, and neighbours' ages</td>
              <td>Blurred private remarks with polite conversation</td>
            </tr>
            <tr>
              <td>Seeing the guests off</td>
              <td>Tells guests she is glad they are leaving or echoes mother's private comments</td>
              <td>Confused literal honesty with hospitality</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">The Art of Tact</span>
          <p>Being truthful does not require being hurtful. <strong>Tact</strong> means choosing thoughtful words suited to the listener, timing, and setting.</p>
        </div>

        <h2>3. Drama Elements & Grammar</h2>
        <ul>
          <li><strong>Stage Directions:</strong> Bracketed cues like <em>(hastily)</em>, <em>(laughs nervously)</em> guide actors' tone and facial expressions.</li>
          <li><strong>Polite Modal Requests:</strong> Using <span class="note-formula">"Would you mind...?"</span>, <span class="note-formula">"May I offer you...?"</span>, <span class="note-formula">"I am pleased to meet you."</span></li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Mother's Advice Backfires</span>
          <p><strong>Question:</strong> Why did Mrs. Shaw's advice to Mary fail during the visit?</p>
          <p><strong>Answer:</strong> Mrs. Shaw gave Mary a long list of rigid topics and warnings ("Say something nice about her dog", "Don't talk about...", "Be lively") instead of letting her listen naturally. Mary tried to force those lines into conversation mechanically, creating comical embarrassment.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Rewriting Tactfully</span>
          <p><strong>Question:</strong> Rewrite Mary's blunt remark <em>"My mother says you talk too much about your dog"</em> into a polite conversational sentence.</p>
          <p><strong>Answer:</strong> <em>"Your dog sounds very lively and special—you must enjoy taking him for walks!"</em></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Reported Speech)</span>
          <p><strong>Prompt:</strong> Convert to indirect speech: <em>Mrs. Shaw said to Mary, "Please be polite to our guests."</em></p>
          <p><strong>Solution:</strong> Mrs. Shaw <span class="note-formula">requested Mary to be polite to their guests</span>.</p>
        </div>

        <h2>5. Common Mistakes & Revision Takeaway</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember the roles of the characters: <strong>Mrs. Shaw</strong> (mother), <strong>Mary</strong> (daughter), <strong>Mrs. Harding</strong>, and <strong>Mrs. Lee</strong> (guests).</li>
            <li>Listening attentively is the real secret to saying the right thing.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who are the two guests visiting Mrs. Shaw and Mary in 'Say the Right Thing'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mrs. Harding and Mrs. Lee" },
            { id: "b", text: "Mrs. Brown and Mrs. Smith" },
            { id: "c", text: "Dr. Dolittle and Polynesia" },
            { id: "d", text: "Miss Sullivan and Helen" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mrs. Shaw prepares Mary to welcome two neighbours, Mrs. Harding and Mrs. Lee.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What causes the comedy in the play 'Say the Right Thing'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A magic spell cast on the tea set" },
            { id: "b", text: "Mary repeating her mother's hints clumsily and blurting out tactless truths" },
            { id: "c", text: "A power cut during dinner" },
            { id: "d", text: "Mrs. Harding losing her luggage" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mary takes her mother's conversational tips too literally and ends up making awkward remarks.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'Say the Right Thing' is written in the form of a dramatic one-act play with dialogue and stage directions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. It uses character cues, spoken dialogue, and stage directions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL principles of good conversation illustrated by this play:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Listening carefully before speaking" },
            { id: "b", text: "Using tact and sensitivity toward guests' feelings" },
            { id: "c", text: "Avoiding private gossip or blunt criticism" },
            { id: "d", text: "Memorizing random sentences regardless of context" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Listening (a), tact (b), and avoiding tactless remarks (c) are essential; memorizing rigid lines out of context (d) caused Mary's blunders.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "My Brother’s Great Invention",
      description:
        "Unit 3 (Dreams and Discoveries) — Humorous story by Anita B. Vachharajani about Anand, an enthusiastic young tinkerer whose 'time machine' triggers chaos during a stormy night.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Introduction</h2>
        <p><strong>"My Brother's Great Invention"</strong> by <strong>Anita B. Vachharajani</strong> captures the playful chaos of a household when a fourteen-year-old boy named <strong>Anand</strong> decides to become a famous scientist. Narrated by his younger sister <strong>Anita</strong>, the story blends sibling banter, scientific curiosity, and a hilarious burglary twist.</p>
        <ul>
          <li>Trace the sequence of Anand's wild inventions—especially his homemade <strong>Time Machine</strong>.</li>
          <li>Examine how first-person narration creates humour and suspense.</li>
          <li>Practice compound words, phrasal verbs, and cause-effect sequencing.</li>
        </ul>

        <h2>2. Anand's Experiments & The Midnight Twist</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Anand's Workshop Mindset</span>
          <p>Inspired by <em>The Time Machine</em> by H.G. Wells and detective movies, Anand builds contraptions from scrap wires, torches, old alarm clocks, and tape recorders. Earlier, he tried making a burglar alarm that drenched his own father with water!</p>
        </div>
        <h3>Story Progression</h3>
        <ul>
          <li><strong>The Setup:</strong> Parents leave for the evening; Anita notices Anand locking his room and assembling wires, bulbs, and a loud siren inside a cupboard-like "time machine".</li>
          <li><strong>The Intrusion:</strong> A real burglar (<strong>Bhola</strong> / intruder) slips into the house during the night.</li>
          <li><strong>The Climax:</strong> Investigating the strange contraption, the burglar trips Anand's wires—flashing lights, screeching sirens, and spooky recorded noises erupt, terrifying the thief and alerting everyone!</li>
        </ul>

        <h2>3. Vocabulary & Compound Expressions</h2>
        <table>
          <thead>
            <tr>
              <th>Term / Phrase</th>
              <th>Meaning</th>
              <th>Context in Story</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Tinkering</span></td>
              <td>Experimenting casually with machines/parts</td>
              <td>Anand spends hours tinkering with wires and switches.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Contraption</span></td>
              <td>A strange, makeshift mechanical device</td>
              <td>His cardboard-and-wire box looked like a weird contraption.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Pandemonium</span></td>
              <td>Wild, noisy confusion</td>
              <td>Siren blasts and flashing bulbs created total pandemonium.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Sheepishly</span></td>
              <td>In an embarrassed or bashful way</td>
              <td>Anand grinned sheepishly when his earlier prank soaked Papa.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Sibling Perspective</span>
          <p><strong>Question:</strong> Why was Anita sceptical when Anand announced he was building a time machine?</p>
          <p><strong>Answer:</strong> Anita remembered Anand's earlier inventions—like a leaky burglar alarm that soaked their father—so she expected trouble rather than real time travel.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Unintended Success</span>
          <p><strong>Question:</strong> Although the time machine did not transport anyone across centuries, why did Anand still earn praise?</p>
          <p><strong>Answer:</strong> Its flashing lights and terrifying alarm accidentally frightened and trapped a real burglar trying to rob the house, protecting the family home.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Phrasal Verbs)</span>
          <p><strong>Prompt:</strong> Match phrasal verbs: <em>set off</em>, <em>give up</em>, <em>break into</em> with their meanings.</p>
          <p><strong>Solution:</strong> <span class="note-formula">set off</span> = trigger/activate an alarm; <span class="note-formula">give up</span> = stop trying; <span class="note-formula">break into</span> = enter illegally by force.</p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember that <strong>Anita</strong> is the narrator, while <strong>Anand</strong> is the inventor.</li>
            <li>Scientific curiosity may look messy at first, yet persistence and creativity often produce useful results.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who inspired Anand to attempt building a time machine?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "His science teacher at school" },
            { id: "b", text: "H.G. Wells's story 'The Time Machine' and science fiction" },
            { id: "c", text: "A magician at a fair" },
            { id: "d", text: "His grandmother's recipe book" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Anand was captivated by science fiction and H.G. Wells's 'The Time Machine', motivating his ambitious project.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Anand's invention unexpectedly prove useful at night?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It cooked breakfast automatically" },
            { id: "b", text: "It transported Anita to ancient Rome" },
            { id: "c", text: "Its lights and alarm scared and exposed a real thief" },
            { id: "d", text: "It repaired the television" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "When the intruder tampered with the contraption, its loud siren and blinking lights frightened the thief and alerted the household.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Anand's earlier burglar alarm worked flawlessly without ever soaking anyone in the family.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. His earlier water-bucket burglar alarm soaked his own father, making Anita doubtful of his new machine.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about 'My Brother's Great Invention':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The story is narrated from the sister Anita's point of view" },
            { id: "b", text: "Anand uses everyday scraps like wires, switches, and alarms" },
            { id: "c", text: "Humour arises from the contrast between grand expectations and messy outcomes" },
            { id: "d", text: "Anand's parents forbade him from ever reading science books" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Anita narrates (a), Anand builds from household scraps (b), and comic contrast drives the story (c). His parents did not forbid science reading (d).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Paper Boats",
      description:
        "Unit 3 (Dreams and Discoveries) — Iconic prose-poem by Rabindranath Tagore capturing childhood innocence, wonder, and imagination.",
      htmlContent: `
        <h2>1. Learning Objectives & Poet Introduction</h2>
        <p>Written by Nobel Laureate <strong>Rabindranath Tagore</strong> (from <em>The Crescent Moon</em>), <strong>"Paper Boats"</strong> expresses a child's tender imagination. Every day, the child floats paper boats down a running stream, writing his name and village in big black letters and loading them with <strong>shiuli flowers</strong>, hoping someone in a strange land will find them and know who sent them.</p>
        <ul>
          <li>Experience free-verse imagery and the voice of childhood wonder.</li>
          <li>Analyze symbols: <strong>paper boats</strong>, <strong>shiuli flowers</strong>, <strong>clouds</strong>, and <strong>fairies of sleep</strong>.</li>
          <li>Distinguish rhyming verse from lyrical <strong>free verse</strong>.</li>
        </ul>

        <h2>2. Imagery & Symbolism Analysis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Stream to Sky</span>
          <p>The child looks up at little white clouds bulging like sails and imagines a friendly <strong>playmate in the sky</strong> racing cloud-boats against his paper boats down the stream. At night, under the stars, he dreams that the <strong>fairies of sleep</strong> sail in his boats laden with baskets of dreams.</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Image / Symbol</th>
              <th>Literal Meaning</th>
              <th>Poetic / Symbolic Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Big black letters</span></td>
              <td>Child's name and village on the boat</td>
              <td>Desire for connection and friendship across distant lands</td>
            </tr>
            <tr>
              <td><span class="note-formula">Shiuli flowers</span></td>
              <td>Fragrant autumn blossoms picked at dawn</td>
              <td>Innocent gifts of beauty carried safely into the night</td>
            </tr>
            <tr>
              <td><span class="note-formula">Clouds with white sails</span></td>
              <td>Puffy clouds drifting in the blue sky</td>
              <td>Nature's echo of childhood play</td>
            </tr>
            <tr>
              <td><span class="note-formula">Fairies of sleep</span></td>
              <td>Dream figures sailing in the dark</td>
              <td>Peaceful sleep and boundless imagination</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Poetic Style (Free Verse & Imagery)</h2>
        <ul>
          <li><strong>No fixed rhyme scheme:</strong> Tagore uses lyrical rhythm and vivid visual phrases instead of end-rhyme.</li>
          <li><strong>Visual & Olfactory Imagery:</strong> White sails, dark night stars, fragrant shiuli blooms.</li>
          <li><strong>Personification:</strong> Clouds set white bulging sails; playmate in the sky sends them racing.</li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Write His Name?</span>
          <p><strong>Question:</strong> Why does the child write his name and the name of his village on the paper boats?</p>
          <p><strong>Answer:</strong> He hopes that someone in an unknown, faraway land will pick up his boat and discover who sent those flowers, creating an imaginary bond of friendship across distance.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Connecting Day & Night</span>
          <p><strong>Question:</strong> How does the mood change from daytime play to nighttime dreaming?</p>
          <p><strong>Answer:</strong> During the day, the poem is bright and active—picking dawn flowers and racing clouds. At night, the tone turns quiet and magical as the child buries his face in his arms and dreams of fairies sailing his boats with baskets of dreams.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Adjectives & Noun Phrases)</span>
          <p><strong>Prompt:</strong> Identify the descriptive noun phrases in: <em>"I load my little boats with shiuli flowers from our garden."</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">my little boats</span> (possessive + size adjective + noun) and <span class="note-formula">shiuli flowers from our garden</span> (noun + prepositional modifier).</p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember that the flowers are <strong>shiuli flowers</strong> (night-flowering jasmine), gathered in the morning garden.</li>
            <li>Do not mark "Paper Boats" as rhyming couplets—it is famous for its musical <strong>free verse</strong> prose-poetry translated by Tagore himself.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What does the child load inside his paper boats before floating them down the stream?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pebbles and shells" },
            { id: "b", text: "Shiuli flowers from the garden" },
            { id: "c", text: "Letters to his teacher" },
            { id: "d", text: "Wooden toys" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The child loads his paper boats with fragrant shiuli flowers gathered from his garden, hoping they reach land safely at night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who does the child imagine is racing the white-sailed clouds in the sky?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "An angry giant" },
            { id: "b", text: "An unknown playmate in the sky" },
            { id: "c", text: "His school principal" },
            { id: "d", text: "A flock of eagles" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "He imagines a playmate in the sky sending cloud-boats down the air to race with his paper boats.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rabindranath Tagore's 'Paper Boats' is written in strict AABB rhyming couplets.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The English version of 'Paper Boats' is written in lyrical free verse without a strict rhyme scheme.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL elements present in 'Paper Boats':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Writing the child's name and village in big black letters" },
            { id: "b", text: "Fairies of sleep sailing with baskets of dreams" },
            { id: "c", text: "White clouds compared to boats setting sails" },
            { id: "d", text: "Motorboats polluting the stream" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Options (a), (b), and (c) appear directly in Tagore's imagery; motorboats (d) do not belong to the poem.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "North, South, East, West",
      description:
        "Unit 4 (Travel and Adventure) — Poem exploring the four cardinal directions, travel across landscapes, and finding one's bearings in the world.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><strong>"North, South, East, West"</strong> launches Unit 4, <em>Travel and Adventure</em>. Through vivid snapshots of landscapes, winds, and journeys across all four corners of the compass, the poem invites readers to notice how geography, weather, and curiosity shape travel.</p>
        <ul>
          <li>Connect the four <strong>cardinal directions</strong> (North, South, East, West) to sun position and geographical features.</li>
          <li>Explore poetic imagery of horizons, seasons, and travel spirit.</li>
          <li>Use directional prepositions and comparative adjectives accurately.</li>
        </ul>

        <h2>2. Compass Directions & Imagery Guide</h2>
        <table>
          <thead>
            <tr>
              <th>Direction</th>
              <th>Solar Reference</th>
              <th>Poetic / Travel Association</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">North</span></td>
              <td>To your left when facing East</td>
              <td>Snowy peaks, cool northern winds, Pole Star</td>
            </tr>
            <tr>
              <td><span class="note-formula">South</span></td>
              <td>To your right when facing East</td>
              <td>Warm shores, tropical oceans, monsoon breezes</td>
            </tr>
            <tr>
              <td><span class="note-formula">East</span></td>
              <td>Direction of sunrise</td>
              <td>Dawn, new beginnings, morning light</td>
            </tr>
            <tr>
              <td><span class="note-formula">West</span></td>
              <td>Direction of sunset</td>
              <td>Evening skies, distant horizons, twilight</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Travellers Love Directions</span>
          <p>Knowing North, South, East, and West turns an unfamiliar landscape into a readable map—connecting every journey back to home.</p>
        </div>

        <h2>3. Grammar & Vocabulary Focus</h2>
        <ul>
          <li><strong>Directional Nouns vs Adverbs:</strong> <em>"The <strong>north</strong> wind blows"</em> (noun/modifier) vs <em>"Walk <strong>north</strong> for two kilometres"</em> (adverb).</li>
          <li><strong>Intercardinal Points:</strong> North-East (NE), South-East (SE), South-West (SW), North-West (NW).</li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Orientation by Sunrise</span>
          <p><strong>Question:</strong> If you stand facing the rising sun in the morning, which direction lies directly behind you, and which lies to your left?</p>
          <p><strong>Answer:</strong> The rising sun is in the <strong>East</strong>. Directly behind you is <strong>West</strong>, to your left is <strong>North</strong>, and to your right is <strong>South</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Poetic Contrast</span>
          <p><strong>Question:</strong> Why do travel poems often pair opposite directions like East/West and North/South?</p>
          <p><strong>Answer:</strong> Pairing opposites creates balance, rhythm, and a sense of vastness—suggesting the entire earth lies open to exploration.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Prepositions of Movement)</span>
          <p><strong>Prompt:</strong> Choose the right preposition: <em>The birds flew _____ (towards / inside) the warm south before winter.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">towards</span> (shows direction of travel).</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Use the mnemonic <strong>"Never Eat Soggy Waffles"</strong> clockwise from top: North &rarr; East &rarr; South &rarr; West.</li>
            <li>Capitalize North/South/East/West when naming specific regions (<em>North India</em>), and use lowercase for general compass motion (<em>walk north</em>).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If you face the setting sun in the evening, which direction is directly to your right?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "South" },
            { id: "c", text: "East" },
            { id: "d", text: "South-East" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Facing West (sunset), North is to your right, South is to your left, and East is behind you.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following is NOT one of the four primary cardinal directions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "East" },
            { id: "c", text: "North-West" },
            { id: "d", text: "South" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "North-West is an intercardinal (ordinal) direction; the four cardinal directions are North, South, East, and West.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Facing East at sunrise puts South to your right and North to your left.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Moving clockwise from North gives East (front), South (right), West (back), North (left).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements regarding directional usage and geography:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The sun rises in the East and sets in the West" },
            { id: "b", text: "A magnetic compass needle aligns roughly North–South" },
            { id: "c", text: "South-East lies halfway between South and East" },
            { id: "d", text: "West lies 90 degrees clockwise from North" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are accurate. East—not West—lies 90 degrees clockwise from North (West is 90 degrees counter-clockwise).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Tunnel",
      description:
        "Unit 4 (Travel and Adventure) — Thrilling Ruskin Bond story about young Suraj and watchman Sunder Singh protecting a jungle railway tunnel from a leopard.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Setting</h2>
        <p>Written by <strong>Ruskin Bond</strong>, <strong>"The Tunnel"</strong> takes place near a dense Himalayan forest cutting through hills for a railway line. Young <strong>Suraj</strong> cycles along the jungle path to watch the noon steam train roar out of the dark stone tunnel, where he befriends the seasoned watchman <strong>Sunder Singh</strong>.</p>
        <ul>
          <li>Analyze suspense, forest atmosphere, and wildlife coexistence in Ruskin Bond's writing.</li>
          <li>Trace how Suraj and Sunder Singh act calmly under danger when a leopard enters the tunnel.</li>
          <li>Master descriptive verbs of motion and sensory sound words.</li>
        </ul>

        <h2>2. Plot Breakdown & Key Characters</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Duty & Coexistence in the Jungle</span>
          <p>Sunder Singh's job is to inspect the dark tunnel before every train passes, ensuring no rocks or wild animals block the track. Rather than fearing or harming wildlife, Sunder Singh respects the forest—and acts only to warn the leopard out before the fast mail train arrives.</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Role</th>
              <th>Defining Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Suraj</strong></td>
              <td>Curious schoolboy</td>
              <td>Braves the dark tunnel with Sunder Singh, shouting to drive the leopard safely out</td>
            </tr>
            <tr>
              <td><strong>Sunder Singh</strong></td>
              <td>Tunnel watchman</td>
              <td>Inspected tracks faithfully by lantern; prevented a collision without harming the leopard</td>
            </tr>
            <tr>
              <td><strong>The Leopard</strong></td>
              <td>Forest inhabitant</td>
              <td>Sheltered inside the cool tunnel; fled unharmed when startled by shouts and lantern light</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Atmospheric Vocabulary</h2>
        <ul>
          <li><strong>Onomatopoeia:</strong> <em>Hissing steam, clanking wheels, throbbing roar, whistling wind</em> bring the railway scene to life.</li>
          <li><strong>Contrast:</strong> The sunlit jungle clearing outside vs the damp, echoing darkness inside the tunnel.</li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Crisis Management</span>
          <p><strong>Question:</strong> Why was it urgent to clear the leopard out of the tunnel quickly?</p>
          <p><strong>Answer:</strong> The night mail train was due in minutes. Inside a narrow tunnel, neither the engine driver nor the leopard would have room to swerve, risking a fatal accident for the animal and danger for the train.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Understanding Sunder Singh's Character</span>
          <p><strong>Question:</strong> What shows that Sunder Singh respected jungle wildlife even though he carried an axe for safety?</p>
          <p><strong>Answer:</strong> Instead of attacking the leopard, he and Suraj shouted loudly and swung the lantern so the animal escaped harmlessly into the trees. Earlier too, he calmly let passing animals roam near his hut without hostility.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Active to Passive Voice)</span>
          <p><strong>Prompt:</strong> Change to passive voice: <em>Sunder Singh inspected the dark tunnel every evening.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">The dark tunnel was inspected by Sunder Singh every evening.</span></p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Do not confuse the animal in the tunnel—it is a <strong>leopard</strong>, not a tiger or bear.</li>
            <li>Highlight Ruskin Bond's signature theme: <strong>quiet everyday heroism</strong> and respect for nature.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What was Sunder Singh's occupation in Ruskin Bond's 'The Tunnel'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Train driver" },
            { id: "b", text: "Railway tunnel watchman" },
            { id: "c", text: "Forest hunter" },
            { id: "d", text: "Ticket collector" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sunder Singh lived in a small hut beside the tunnel and inspected the railway tracks inside before every train passed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Suraj and Sunder Singh drive the leopard out of the tunnel before the train arrived?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By firing a rifle" },
            { id: "b", text: "By shouting loudly and waving the oil lamp together" },
            { id: "c", text: "By setting the bushes on fire" },
            { id: "d", text: "By throwing large boulders at it" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sunder Singh and Suraj shouted together and swung the lantern light to startle the leopard safely out of the tunnel.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Suraj visited the jungle tunnel initially because he wanted to watch the steam train emerge from the hillside.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Suraj loved cycling to the cutting to see the train burst out of the tunnel with steam and whistle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about 'The Tunnel':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sunder Singh carried an oil lamp to inspect the dark track" },
            { id: "b", text: "Suraj showed courage by helping warn the leopard out" },
            { id: "c", text: "The leopard escaped into the forest without being harmed" },
            { id: "d", text: "The train derailed inside the tunnel" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) accurately describe the story; the train passed safely without derailing (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Travel",
      description:
        "Unit 4 (Travel and Adventure) — Celebrated poem by Edna St. Vincent Millay expressing the romantic longing to board distant trains and explore the world.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Context</h2>
        <p><strong>"Travel"</strong> by Pulitzer-winning American poet <strong>Edna St. Vincent Millay</strong> captures the irresistible pull of adventure. Even when miles away from a railway track, the speaker hears the train's distant whistle by day and sees its glowing cinders red against the night sky, yearning to board any train bound anywhere.</p>
        <ul>
          <li>Recognize <strong>auditory and visual imagery</strong> (whistle shrieking, red cinders in the sky).</li>
          <li>Understand how repetition reinforces longing and wanderlust.</li>
          <li>Contrast the speaker's deep love for current friends with her restlessness to travel.</li>
        </ul>

        <h2>2. Stanza-by-Stanza Breakdown</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Tension: Belonging vs Wanderlust</span>
          <p>In the final stanza, the speaker admits: <em>"My heart is warm with the friends I make / And better friends I'll not be knowing; / Yet there isn't a train I wouldn't take, / No matter where it's going."</em> Loyalty to friends and curiosity for new horizons exist side by side.</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Stanza</th>
              <th>Time of Day</th>
              <th>Dominant Image</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Stanza 1</td>
              <td>Daytime</td>
              <td>No railway track for miles, yet the whistle shrieks clearly in her imagination</td>
            </tr>
            <tr>
              <td>Stanza 2</td>
              <td>Nighttime</td>
              <td>All night the speaker lies awake seeing red cinders glow across the sky</td>
            </tr>
            <tr>
              <td>Stanza 3</td>
              <td>Anytime / Reflection</td>
              <td>Warm friendship vs boundless urge to board any train anywhere</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Literary Devices</h2>
        <ul>
          <li><strong>Hyperbole & Auditory Imagery:</strong> Hearing a train whistle though there is no track for miles expresses psychological longing.</li>
          <li><strong>Visual Contrast:</strong> <em>"Cinders red on the sky"</em> and steaming engine smoke against dark night silence.</li>
          <li><strong>Rhyme Scheme:</strong> Smooth <span class="note-formula">ABAB</span> quatrains imitate the rhythmic clack of railway wheels.</li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Day vs Night Imagery</span>
          <p><strong>Question:</strong> Even though there is no railway track near the speaker's house, how do we know trains occupy her thoughts constantly?</p>
          <p><strong>Answer:</strong> By day she hears the imaginary shriek of the whistle amid voices speaking, and by night she lies awake picturing engine steam and glowing red cinders in the sky.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Meaning of the Final Lines</span>
          <p><strong>Question:</strong> Does wanting to take any train mean the speaker dislikes her friends?</p>
          <p><strong>Answer:</strong> No. She explicitly treasures her friends ("better friends I'll not be knowing"), showing that wanderlust stems from curiosity about the unknown, not unhappiness at home.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Double Negatives vs Standard English)</span>
          <p><strong>Prompt:</strong> Notice the poetic line <em>"there isn't a train I wouldn't take"</em>. Is it a true double negative or an emphatic structure?</p>
          <p><strong>Solution:</strong> It spans two separate clauses (<span class="note-formula">there isn't a train [that] I wouldn't take</span>), meaning emphatically: <em>"I would take every single train."</em></p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Spell the poet's name accurately: <strong>Edna St. Vincent Millay</strong>.</li>
            <li>"Cinders" are tiny glowing bits of burnt coal from old steam locomotives.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What does the speaker see against the night sky in Edna St. Vincent Millay's poem 'Travel'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Aeroplane beacons" },
            { id: "b", text: "Red cinders and steam of an engine" },
            { id: "c", text: "Shooting stars and comets" },
            { id: "d", text: "Lighthouse beams" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The poet writes of watching 'the cinders red on the sky' and seeing the steam of the passing engine in her imagination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statement best captures the ending of 'Travel'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She dislikes her friends and wants to escape them" },
            { id: "b", text: "She loves her friends deeply yet still longs to travel anywhere by train" },
            { id: "c", text: "She decides never to leave her town" },
            { id: "d", text: "She prefers ships over trains" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Even though her heart is warm with dear friends, she cannot resist the adventure of boarding any train.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A busy railway track runs directly past the speaker's front garden in the poem 'Travel'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The opening lines clearly state, 'The railroad track is miles away.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sensory details featured in 'Travel':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The whistle shrieking during the day" },
            { id: "b", text: "Red cinders glowing against the night sky" },
            { id: "c", text: "Stillness of night interrupted by engine steam" },
            { id: "d", text: "Roaring ocean waves crashing on rocks" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Auditory whistle (a), visual red cinders (b), and nighttime steam (c) are key images; ocean waves (d) are absent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Conquering the Summit",
      description:
        "Unit 4 (Travel and Adventure) — Inspiring real-life account of Arunima Sinha, the world's first female amputee to scale Mount Everest through sheer willpower.",
      htmlContent: `
        <h2>1. Learning Objectives & Biographical Overview</h2>
        <p><strong>"Conquering the Summit"</strong> narrates the extraordinary resilience of <strong>Arunima Sinha</strong>, a national-level volleyball player from Uttar Pradesh who lost her left leg in a tragic train robbery in 2011. While recovering in hospital, she resolved to scale <strong>Mount Everest</strong> (8,848.86 m) instead of surrendering to pity—becoming the first female amputee in the world to stand atop the highest peak on 21 May 2013.</p>
        <ul>
          <li>Trace key milestones from hospital recovery and Bachendri Pal's mentorship to the Everest summit.</li>
          <li>Analyze biographical prose features: chronological markers, quotes, and factual precision.</li>
          <li>Practice sequence connectors and motivating idioms.</li>
        </ul>

        <h2>2. Milestones on the Road to Everest</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Challenge Faced</th>
              <th>Response & Achievement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hospital Recovery (2011)</td>
              <td>Amputation of left leg and steel rod in right leg</td>
              <td>Decided right from the hospital bed to attempt Mount Everest</td>
            </tr>
            <tr>
              <td>Training with Bachendri Pal</td>
              <td>Prosthetic leg bleeding during steep ice climbs</td>
              <td>Trained at Nehru Institute of Mountaineering (NIM), Uttarkashi</td>
            </tr>
            <tr>
              <td>Death Zone & Summit (May 2013)</td>
              <td>Freezing frostbite, dwindling oxygen, broken/loose prosthetic heel</td>
              <td>Refused to turn back; hoisted the Indian Tricolour at 10:55 a.m.</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Mentorship & Inner Strength</span>
          <p><strong>Bachendri Pal</strong> (the first Indian woman to climb Everest) told Arunima: <em>"My child, you have already conquered Everest in your mind; the rest is just proving it to the world."</em></p>
        </div>

        <h2>3. Vocabulary & Mountaineering Terms</h2>
        <ul>
          <li><strong>Prosthetic limb:</strong> Artificial leg fitted after amputation.</li>
          <li><strong>Acclimatization:</strong> Gradually adjusting the body to low oxygen at high altitudes.</li>
          <li><strong>Summit:</strong> The highest point of a mountain peak.</li>
          <li><strong>Crampons:</strong> Spiked metal plates strapped onto boots for gripping ice.</li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Mental Victory Before Physical Climb</span>
          <p><strong>Question:</strong> Why did Bachendri Pal say Arunima had already conquered Everest before setting foot on the summit?</p>
          <p><strong>Answer:</strong> Physical climbing demands strength, but deciding to scale the world's tallest peak immediately after losing a leg required invincible mental courage—the hardest barrier to overcome.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Overcoming the 'Death Zone'</span>
          <p><strong>Question:</strong> Why did Arunima's Sherpa urge her to turn back near the summit, and why did she press on?</p>
          <p><strong>Answer:</strong> Her oxygen supply was running dangerously low and her prosthetic limb was slipping in sub-zero cold. Arunima pressed on because she knew she might never get another opportunity to prove what determination can achieve.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Sequence Connectors)</span>
          <p><strong>Prompt:</strong> Join accurately using <em>Although / Despite / After</em>: <em>She suffered severe pain in her prosthetic leg. She continued climbing toward the summit.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">Although she suffered severe pain in her prosthetic leg, she continued climbing toward the summit.</span> OR <span class="note-formula">Despite severe pain in her prosthetic leg, she continued climbing...</span></p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Never use <em>"Despite of"</em>—write either <strong>"Despite + noun"</strong> or <strong>"In spite of + noun"</strong>.</li>
            <li>Remember: <strong>Arunima Sinha</strong> &rarr; first female amputee on Everest; <strong>Bachendri Pal</strong> &rarr; her mentor and first Indian woman on Everest.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which sport did Arunima Sinha play at the national level before her train accident?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Badminton" },
            { id: "b", text: "Volleyball" },
            { id: "c", text: "Basketball" },
            { id: "d", text: "Hockey" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Arunima Sinha was a national-level volleyball player before the 2011 train accident.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who mentored Arunima Sinha and encouraged her mountaineering dream?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kalpana Chawla" },
            { id: "b", text: "Bachendri Pal" },
            { id: "c", text: "Saina Nehwal" },
            { id: "d", text: "P.T. Usha" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Bachendri Pal, the first Indian woman to climb Mount Everest, guided and trained Arunima.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Arunima Sinha turned back just below the summit because her Sherpa warned her about low oxygen.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Despite warnings about low oxygen and pain, she pushed forward and successfully reached the summit on 21 May 2013.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Arunima Sinha's Everest achievement:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "She became the world's first female amputee to climb Mount Everest" },
            { id: "b", text: "She trained at mountaineering institutes in Uttarkashi under Bachendri Pal's guidance" },
            { id: "c", text: "She planted the Indian Tricolour at the summit in May 2013" },
            { id: "d", text: "She scaled Everest using a helicopter to the final ridge" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements (a), (b), and (c) are verified facts of her achievement; she climbed every step on foot with a prosthetic leg (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Homage to Our Brave Soldiers",
      description:
        "Unit 5 (Bravehearts) — Epistolary exchange between two students, Soumya and Ananda, reflecting on the National War Memorial and Param Vir Chakra heroes.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Format</h2>
        <p><strong>"A Homage to Our Brave Soldiers"</strong> uses the <strong>epistolary form</strong> (exchange of letters) between two young friends, <strong>Soumya</strong> in Bengaluru and <strong>Ananda</strong> in Chandigarh. After visiting the <strong>National War Memorial</strong> near India Gate in New Delhi, Soumya shares her awe and gratitude, prompting Ananda to reply with stories of valour and civic duty.</p>
        <ul>
          <li>Understand the structure and layout of an <strong>informal letter</strong>.</li>
          <li>Learn the architecture and symbolism of India's <strong>National War Memorial</strong>.</li>
          <li>Remember the supreme sacrifice of heroes like <strong>Major Somnath Sharma</strong> and <strong>Lance Naik Albert Ekka</strong>.</li>
        </ul>

        <h2>2. The National War Memorial — Four Concentric Circles</h2>
        <table>
          <thead>
            <tr>
              <th>Circle Name</th>
              <th>Meaning / Design</th>
              <th>Tribute Paid</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Amar Chakra</span></td>
              <td>Circle of Immortality (Eternal Flame + Obelisk)</td>
              <td>Symbolizes the undying spirit of fallen martyrs</td>
            </tr>
            <tr>
              <td><span class="note-formula">Veerta Chakra</span></td>
              <td>Circle of Bravery (Covered gallery with bronze murals)</td>
              <td>Depicts historic battles fought by Indian Armed Forces</td>
            </tr>
            <tr>
              <td><span class="note-formula">Tyag Chakra</span></td>
              <td>Circle of Sacrifice (Concentric granite walls)</td>
              <td>Etched with golden names of over 25,900 fallen soldiers</td>
            </tr>
            <tr>
              <td><span class="note-formula">Rakshak Chakra</span></td>
              <td>Circle of Protection (Row of dense green trees)</td>
              <td>Trees stand like soldiers guarding citizens day and night</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Param Vir Chakra (PVC)</span>
          <p>Instituted on 26 January 1950, the <strong>Param Vir Chakra</strong> is India's highest military gallantry award. <strong>Major Somnath Sharma</strong> was its very first recipient (posthumous) for defending Srinagar airport in November 1947. <strong>Lance Naik Albert Ekka</strong> received it for extraordinary valour in the 1971 Battle of Gangasagar.</p>
        </div>

        <h2>3. Format of an Informal Letter</h2>
        <ul>
          <li>Sender's Address &rarr; Date &rarr; Salutation (<em>Dear Ananda,</em>) &rarr; Body (Introduction, Details, Closing thought) &rarr; Subscription (<em>Yours affectionately,</em>) &rarr; Name.</li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Symbolism of Rakshak Chakra</span>
          <p><strong>Question:</strong> Why are the outer trees of the National War Memorial called the <em>Rakshak Chakra</em>?</p>
          <p><strong>Answer:</strong> The dense outer ring of tall trees visually represents soldiers standing shoulder-to-shoulder on our borders, silently protecting every citizen inside the nation.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Living Tribute by Youth</span>
          <p><strong>Question:</strong> According to Ananda, how can ordinary students honour soldiers in daily life?</p>
          <p><strong>Answer:</strong> Students can honour their sacrifice by studying sincerely, respecting public property, helping fellow citizens, and becoming responsible, compassionate contributors to India's progress.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Collocations)</span>
          <p><strong>Prompt:</strong> Match correct verb-noun collocations: <em>pay / lay down / hoist / uphold</em> with <em>one's life / homage / the flag / peace</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">pay homage</span>, <span class="note-formula">lay down one's life</span>, <span class="note-formula">hoist the flag</span>, <span class="note-formula">uphold peace</span>.</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Memorize all four chakras in sequence from inner to outer: <strong>Amar &rarr; Veerta &rarr; Tyag &rarr; Rakshak</strong>.</li>
            <li>Keep the National War Memorial (New Delhi, inaugurated 2019) distinct from the older India Gate structure itself.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "National War Memorial & Informal Letter Checklist",
          description: "Quick facts on the 4 Chakras, Param Vir Chakra awardees, and letter-writing format.",
          htmlContent: `
            <h2>Quick Reference</h2>
            <ul>
              <li><strong>4 Chakras (Inner to Outer):</strong> Amar (Immortality), Veerta (Bravery), Tyag (Sacrifice), Rakshak (Protection).</li>
              <li><strong>PVC Heroes Highlighted:</strong> Major Somnath Sharma (1947), Lance Naik Albert Ekka (1971), Captain Vikram Batra (1999).</li>
              <li><strong>Letter Tone:</strong> Warm, sincere, personal, and reflective.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which circle of the National War Memorial features granite tablets inscribed with the names of fallen soldiers in gold?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Amar Chakra" },
            { id: "b", text: "Tyag Chakra" },
            { id: "c", text: "Rakshak Chakra" },
            { id: "d", text: "Veerta Chakra" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tyag Chakra (Circle of Sacrifice) contains concentric walls with granite tablets bearing the golden names of martyred soldiers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who was the very first recipient of India's highest gallantry award, the Param Vir Chakra?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lance Naik Albert Ekka" },
            { id: "b", text: "Major Somnath Sharma" },
            { id: "c", text: "Subedar Joginder Singh" },
            { id: "d", text: "Major Shaitan Singh" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Major Somnath Sharma received the first Param Vir Chakra (posthumously) for his bravery at Badgam in November 1947.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In 'A Homage to Our Brave Soldiers', Soumya and Ananda communicate through formal newspaper editorials.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The chapter is structured as a warm exchange of personal/informal letters between two friends.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about the National War Memorial and its symbolism:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Amar Chakra houses the Eternal Flame (Amar Jawan Jyoti) and main obelisk" },
            { id: "b", text: "Veerta Chakra displays bronze murals depicting major battles" },
            { id: "c", text: "Rakshak Chakra consists of a protective ring of trees" },
            { id: "d", text: "The memorial is located in Bengaluru" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements (a), (b), and (c) correctly describe the chakras; the memorial is located near India Gate in New Delhi, not Bengaluru (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "My Dear Soldiers",
      description:
        "Unit 5 (Bravehearts) — Heartfelt patriotic poem by Dr. A.P.J. Abdul Kalam saluting Indian soldiers guarding snowy mountains, scorching deserts, seas, and skies.",
      htmlContent: `
        <h2>1. Learning Objectives & Poet Introduction</h2>
        <p>Written by India's Missile Man and eleventh President, <strong>Dr. A.P.J. Abdul Kalam</strong>, <strong>"My Dear Soldiers"</strong> is a stirring poem addressed directly to the defenders of our nation. The poem salutes soldiers who stand vigilant in extreme climates—from freezing Himalayan peaks to burning deserts, restless oceans, and stormy skies—so that fellow citizens can sleep peacefully.</p>
        <ul>
          <li>Appreciate <strong>apostrophe</strong> (direct address) as a poetic technique.</li>
          <li>Trace geographical diversity (snow, desert, sea, sky) across India's frontiers.</li>
          <li>Analyze tone of reverence, gratitude, and national unity.</li>
        </ul>

        <h2>2. Geographical Imagery & Themes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Guard Across Every Terrain</span>
          <p>Kalam celebrates soldiers as <strong>"windy"</strong> or <strong>season-defying</strong> sentinels who guard our borders when the sun burns fiercely, when blizzards rage on icy mountains, and during festival nights when families celebrate safely at home.</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Terrain / Season</th>
              <th>Poetic Challenge Described</th>
              <th>Soldier's Response</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Snowy Peaks / Winter</td>
              <td>Biting wind and sub-zero frost</td>
              <td>Stands firm like a rocky sentinel</td>
            </tr>
            <tr>
              <td>Scorching Deserts</td>
              <td>Blistering heat and sandstorms</td>
              <td>Patrols tirelessly without complaint</td>
            </tr>
            <tr>
              <td>Oceans & Skies</td>
              <td>Endless waves, fog, and thunderclouds</td>
              <td>Keeps constant radar and maritime watch</td>
            </tr>
            <tr>
              <td>Home Front (Festivals)</td>
              <td>Citizens celebrating peacefully</td>
              <td>Soldiers sacrifice personal comfort for national security</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Poetic Devices</h2>
        <ul>
          <li><strong>Apostrophe:</strong> Speaking directly to soldiers (<span class="note-formula">"Oh! Defenders of borders..."</span>) creates intimacy and emotional gratitude.</li>
          <li><strong>Parallelism:</strong> Repeated structures listing seasons, terrains, and prayers emphasize tireless continuity.</li>
          <li><strong>Metaphor:</strong> Soldiers compared to unwavering shields and guardians of peace.</li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Contrast of Comfort & Vigilance</span>
          <p><strong>Question:</strong> Why does Dr. Kalam contrast citizens sleeping peacefully with soldiers guarding borders in wind and snow?</p>
          <p><strong>Answer:</strong> To remind every citizen that everyday peace, sleep, and celebration are made possible only by the unseen vigilance and hardships endured by soldiers on the frontiers.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Poetic Tone & Prayer</span>
          <p><strong>Question:</strong> With what wish or blessing does the poem conclude?</p>
          <p><strong>Answer:</strong> The poet prays that God blesses the soldiers and strengthens them, declaring that the entire nation stands united behind their courage and service.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Degrees of Comparison)</span>
          <p><strong>Prompt:</strong> Rewrite using the superlative degree: <em>No terrain is tougher than the icy Himalayan peaks.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">The icy Himalayan peaks are the toughest terrain.</span></p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember the author is <strong>Dr. A.P.J. Abdul Kalam</strong>—scientist, poet, and former President of India.</li>
            <li>Explain <strong>apostrophe</strong> clearly if asked how the poet addresses the soldiers directly.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who is the poet of 'My Dear Soldiers'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rabindranath Tagore" },
            { id: "b", text: "Dr. A.P.J. Abdul Kalam" },
            { id: "c", text: "Sarojini Naidu" },
            { id: "d", text: "Ruskin Bond" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'My Dear Soldiers' was written by Dr. A.P.J. Abdul Kalam as a tribute to India's armed forces.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which poetic device is used when the poet addresses the soldiers directly throughout the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Apostrophe" },
            { id: "b", text: "Oxymoron" },
            { id: "c", text: "Pun" },
            { id: "d", text: "Euphemism" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Apostrophe is a figure of speech in which a speaker directly addresses an absent person, group, or personified idea.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In 'My Dear Soldiers', the poet describes soldiers guarding only mountainous regions and never mentions seas or deserts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The poem honours soldiers across snow peaks, scorching deserts, seas, and skies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ideas expressed by Dr. Kalam in 'My Dear Soldiers':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Soldiers endure harsh heat, frost, and storms so citizens stay safe" },
            { id: "b", text: "Even during festivals, soldiers stay alert on duty" },
            { id: "c", text: "The nation prays for the well-being and strength of its defenders" },
            { id: "d", text: "Soldiers abandon their posts during winter" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) capture Kalam's heartfelt tribute; soldiers never abandon their posts in winter (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Rani Abbakka",
      description:
        "Unit 5 (Bravehearts) — Historical biography of Rani Abbakka Chowta of Ullal (coastal Karnataka), one of India's earliest freedom fighters who defeated Portuguese forces in the 16th century.",
      htmlContent: `
        <h2>1. Learning Objectives & Historical Background</h2>
        <p>Long before the 19th-century freedom struggle, <strong>Rani Abbakka Chowta</strong>—the fearless 16th-century queen of <strong>Ullal</strong> (near Mangaluru in coastal Karnataka)—defied the powerful Portuguese Empire for over four decades. Revered as <em>Abhaya Rani</em> (The Fearless Queen), she built a secular army, forged alliances with regional rulers like the Zamorin of Kozhikode, and used daring night raids and <em>agnibaan</em> (fire arrows) against European fleets.</p>
        <ul>
          <li>Trace Rani Abbakka's strategic leadership, diplomacy, and naval resistance.</li>
          <li>Analyze historical biography conventions: dates, treaties, and legacy.</li>
          <li>Master active/passive voice and historical cause-effect connectors.</li>
        </ul>

        <h2>2. Strategic Leadership & Key Events</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect of Leadership</th>
              <th>Action Taken by Rani Abbakka</th>
              <th>Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Refusal of Tribute</span></td>
              <td>Stopped paying unfair annual tribute demanded by Portuguese Goa</td>
              <td>Asserted sovereignty of Ullal's prosperous spice trade</td>
            </tr>
            <tr>
              <td><span class="note-formula">Naval Innovation</span></td>
              <td>Deployed <em>agnibaan</em> (flaming arrows) and nimble coastal boats</td>
              <td>Burned and repelled heavily armed Portuguese warships</td>
            </tr>
            <tr>
              <td><span class="note-formula">Inclusive Army</span></td>
              <td>Recruited soldiers and sailors across all castes and communities</td>
              <td>United local fisherfolk, Mappilas, and warriors in defence</td>
            </tr>
            <tr>
              <td><span class="note-formula">Alliances</span></td>
              <td>Allied with the Zamorin of Calicut and neighbouring coastal chieftains</td>
              <td>Blocked Portuguese monopoly on the Malabar–Kanara coast</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why She Is Remembered as 'Abhaya Rani'</span>
          <p>Even when captured through betrayal late in life, Rani Abbakka refused to bow or surrender Ullal's honour—inspiring generations of coastal folk songs, Yakshagana ballads, and Indian naval vessels named in her honour.</p>
        </div>

        <h2>3. Vocabulary & Historical Terms</h2>
        <ul>
          <li><strong>Sovereignty:</strong> Complete independence and authority of a state to govern itself.</li>
          <li><strong>Tribute:</strong> Forced payment made by one ruler to a more powerful foreign power.</li>
          <li><strong>Fleet:</strong> Group of warships sailing under unified command.</li>
          <li><strong>Agnibaan:</strong> Traditional fire-tipped arrows used in naval defence.</li>
        </ul>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why the Portuguese Coveted Ullal</span>
          <p><strong>Question:</strong> Why were the Portuguese so eager to control the port town of Ullal?</p>
          <p><strong>Answer:</strong> Ullal was a thriving maritime trading port exporting pepper, spices, and rice. Controlling Ullal would give the Portuguese total trade monopoly along India's western coast.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Tactics Against Superior Firepower</span>
          <p><strong>Question:</strong> How did Rani Abbakka overcome the Portuguese advantage in heavy cannons?</p>
          <p><strong>Answer:</strong> She relied on speed, surprise night raids, thorough knowledge of coastal waters, unified local sailors, and <em>agnibaan</em> fire arrows that turned wooden enemy ships into targets.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Complex Sentences with 'Because' / 'Therefore')</span>
          <p><strong>Prompt:</strong> Combine: <em>Rani Abbakka refused to pay tribute. The Portuguese attacked Ullal.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">Because Rani Abbakka refused to pay tribute, the Portuguese attacked Ullal.</span></p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember Rani Abbakka fought the <strong>Portuguese</strong> in the <strong>16th century</strong>—centuries before the British Raj!</li>
            <li>Keep her title <strong>Abhaya Rani</strong> (Fearless Queen) and capital <strong>Ullal</strong> (Karnataka) clearly in mind.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which European colonial power did Rani Abbakka of Ullal bravely resist in the 16th century?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The British" },
            { id: "b", text: "The French" },
            { id: "c", text: "The Portuguese" },
            { id: "d", text: "The Dutch" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rani Abbakka Chowta of Ullal resisted Portuguese attempts to monopolize coastal spice trade and force tribute.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What traditional weapon did Rani Abbakka's forces famously deploy to set enemy wooden ships ablaze?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Agnibaan (fire arrows)" },
            { id: "b", text: "Submarines" },
            { id: "c", text: "Steam cannons" },
            { id: "d", text: "Chariots" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Her sailors used agnibaan (flaming arrows) effectively during swift coastal raids against Portuguese ships.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rani Abbakka is celebrated in coastal Karnataka folklore as 'Abhaya Rani', meaning the Fearless Queen.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Her courage earned her the lasting title 'Abhaya Rani' across Yakshagana plays and folk ballads.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Rani Abbakka's reign and legacy:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "She ruled the prosperous port of Ullal near Mangaluru" },
            { id: "b", text: "Her army and navy included warriors from diverse communities" },
            { id: "c", text: "She formed regional alliances such as with the Zamorin of Kozhikode" },
            { id: "d", text: "She surrendered Ullal peacefully without firing a single arrow" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Ullal's port (a), inclusive local forces (b), and alliance with the Zamorin (c) defined her resistance; she never surrendered peacefully (d).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
