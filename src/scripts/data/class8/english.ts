import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS8_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Poorvi (NCERT Class 8) — Literature, poetry, drama, biography, and science-fiction across five units: Wit and Wisdom, Values and Dispositions, Mystery and Magic, Environment, and Science and Curiosity.",
  books: [
    {
      title: "Class 8 Poorvi English — Complete Literature, Grammar & Rhetoric Handbook",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering all 15 chapters of NCERT Class 8 Poorvi—plot summaries, character analyses, poetic devices, advanced grammar (clauses, modals, voice, narration), and vocabulary.",
      fileName: "class8-poorvi-english-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Units 1 & 2: Wit and Wisdom & Values and Dispositions (Ch. 1 - 6)",
          lines: [
            "1. The Wit that Won Hearts: Tenali Rama / court wit resolves royal misunderstanding through cleverness and gentle humour.",
            "2. A Concrete Example: Humorous poem about literalism vs figurative thinking ('concrete' rockery vs solid reasoning).",
            "3. Wisdom Paves the Way: Traditional drama/tale of Rama Narayana and thoughtful governance overcoming short-sighted greed.",
            "4. A Tale of Valour: Major Somnath Sharma (4 Kumaon) defends Badgam (Nov 1947) and wins India's first Param Vir Chakra.",
            "5. Somebody's Mother (Mary Dow Brine): Classic narrative poem celebrating empathy toward an elderly woman crossing a snowy street.",
            "6. Verghese Kurien - I Too Had a Dream: Autobiography of the 'Milkman of India', Anand/Amul dairy cooperative & Operation Flood.",
          ],
        },
        {
          heading: "Units 3 & 4: Mystery, Magic & Environment (Ch. 7 - 12)",
          lines: [
            "7. The Case of the Fifth Word: Detective mystery cracked through sharp verbal logic and careful observation of clues.",
            "8. The Magic Brush of Dreams: Verse fable of Gopi / young artist whose kindness makes magical paintings transform greed into generosity.",
            "9. Spectacular Wonders: Non-fiction showcase of natural & cosmic marvels—bioluminiscent bays, Valley of Flowers, Lonar Crater, and Living Root Bridges.",
            "10. The Cherry Tree (Ruskin Bond): Young Rakesh nurtures a cherry seed against goats, monsoon, and scythe until it blossoms.",
            "11. Harvest Hymn (Sarojini Naidu): Choral lyric praising Surya, Varuna, Prithvi, and abundant harvests across India.",
            "12. Waiting for the Rain (Kamakshi Balasubramanian): Velu the farmer experiences drought stress and learns patience with nature.",
          ],
        },
        {
          heading: "Unit 5: Science, Curiosity & Grammar Essentials (Ch. 13 - 15)",
          lines: [
            "13. Feathered Friend (Arthur C. Clarke): Space-station science fiction where Claribel the canary warns crew of toxic air before alarms trigger.",
            "14. Magnifying Glass (Walter de la Mare): Lyric poem revealing microscopic beauty hidden in moss, drops, and insects.",
            "15. Bibha Chowdhuri: Biography of pioneering Indian cosmic-ray physicist who discovered pi-mesons and inspired women in STEM.",
            "Grammar Toolkit: Complex/Compound Sentences, Noun/Adjective/Adverb Clauses, Active-Passive Voice, Reported Speech, Modals, and Collocations.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 8 English (Poorvi) — Units 1 to 3 Assessment",
      description:
        "Term I assessment covering Wit & Wisdom, Values & Dispositions, and Mystery & Magic (Chapters 1–9).",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "The Wit that Won Hearts",
        "A Concrete Example",
        "Wisdom Paves the Way",
        "A Tale of Valour: Major Somnath Sharma and the Battle of Badgam",
        "Somebody’s Mother",
        "Verghese Kurien — I Too Had a Dream",
        "The Case of the Fifth Word",
        "The Magic Brush of Dreams",
        "Spectacular Wonders",
      ],
    },
    {
      title: "Class 8 English (Poorvi) — Units 4 & 5 Assessment",
      description:
        "Term II assessment covering Environment and Science & Curiosity (Chapters 10–15).",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "The Cherry Tree",
        "Harvest Hymn",
        "Waiting for the Rain",
        "Feathered Friend",
        "Magnifying Glass",
        "Bibha Chowdhuri: The Beam of Light That Lit the Path for Women in Indian Science",
      ],
    },
  ],
  chapters: [
    {
      title: "The Wit that Won Hearts",
      description:
        "Unit 1 (Wit and Wisdom) — Classic court-wit narrative showing how Tenali Rama uses sharp observation, timing, and humour to heal royal discord without offending anyone.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><strong>"The Wit that Won Hearts"</strong> opens Class 8 <em>Poorvi</em> by showcasing <strong>Tenali Rama</strong> in Emperor Krishnadevaraya's Vijayanagara court. When anger or pride clouds royal judgment—creating tension between the king and his queen or courtiers—Rama avoids risky direct confrontation. Instead, he crafts clever, playful demonstrations that let the king smile, see the truth himself, and restore harmony.</p>
        <ul>
          <li>Analyze how <strong>diplomatic wit</strong> succeeds where stubborn argument fails.</li>
          <li>Examine characterization of Krishnadevaraya (proud yet fair) and Tenali Rama (observant, fearless, humorous).</li>
          <li>Practice idioms, proverbs, and complex sentences with adverbial clauses.</li>
        </ul>

        <h2>2. Strategy of Wit vs Brute Argument</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Direct Confrontation</th>
              <th>Tenali Rama's Diplomatic Wit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tone</td>
              <td>Defensive, sharp, risky</td>
              <td>Playful, respectful, disarming</td>
            </tr>
            <tr>
              <td>Listener's Reaction</td>
              <td>Pride hardens; refuses to admit fault</td>
              <td>Laughs, reflects naturally, and corrects mistake willingly</td>
            </tr>
            <tr>
              <td>Outcome</td>
              <td>Resentment or punishment</td>
              <td>Reconciliation and lasting affection ("won hearts")</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Theme: Wisdom Tempered With Empathy</span>
          <p>True wit is never cruel mockery; it uses surprise and analogy to shine gentle light on human folly while preserving everyone's dignity.</p>
        </div>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Character Analysis</span>
          <p><strong>Question:</strong> Why did courtiers often fail to soothe Emperor Krishnadevaraya's anger while Tenali Rama succeeded effortlessly?</p>
          <p><strong>Answer:</strong> Courtiers either flattered the king insincerely or feared speaking truth. Tenali Rama understood human psychology—he staged a witty, harmless parallel situation that nudged the king into laughing at the absurdity and forgiving quickly.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Vocabulary in Context</span>
          <p><strong>Question:</strong> Explain the difference between <em>wit</em> and <em>sarcasm</em>.</p>
          <p><strong>Answer:</strong> <strong>Wit</strong> is quick, intelligent, good-natured humour that enlightens and bonds people; <strong>sarcasm</strong> uses biting irony meant to wound or belittle.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Adverb Clause of Reason)</span>
          <p><strong>Prompt:</strong> Combine using <em>since / because</em>: <em>Tenali Rama used gentle humour. Nobody felt insulted.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">Because Tenali Rama used gentle humour, nobody felt insulted.</span></p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Emphasize how Tenali Rama's wit served <strong>reconciliation and truth</strong>, not idle mischief.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What makes Tenali Rama's wit especially effective in resolving conflicts at court?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It relies on loud shouting and threats" },
            { id: "b", text: "It blends sharp observation, timing, and gentle humour without humiliating anyone" },
            { id: "c", text: "It uses flattery to hide mistakes" },
            { id: "d", text: "It ignores the problem completely" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rama's gentle, insightful humour helps the king realize the truth cheerfully while preserving dignity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which court and ruler are traditionally associated with Tenali Rama?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Emperor Akbar of Delhi" },
            { id: "b", text: "Emperor Krishnadevaraya of Vijayanagara" },
            { id: "c", text: "Emperor Ashoka of Pataliputra" },
            { id: "d", text: "King Vikramaditya of Ujjain" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tenali Rama was the celebrated poet-jester (Ashtadiggaja) in the Vijayanagara court of Krishnadevaraya.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The story shows that aggressive argument is always more persuasive than tactful humour.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The title itself celebrates how quick, empathetic wit wins hearts where rigid argument fails.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about 'The Wit that Won Hearts':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wit requires keen observation and presence of mind" },
            { id: "b", text: "Humour can mend strained relationships peacefully" },
            { id: "c", text: "Rama respects the king while gently guiding him to reason" },
            { id: "d", text: "Tenali Rama aimed to destroy the kingdom's peace" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) capture the story's core values; Rama always worked for the kingdom's harmony (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does 'wit' differ from 'sarcasm' as contrasted in the study of 'The Wit that Won Hearts'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wit always involves shouting; sarcasm is always silent" },
            { id: "b", text: "Both mean cruel mockery aimed at embarrassing rivals" },
            { id: "c", text: "Wit is quick, good-natured humour that enlightens and bonds people, whereas sarcasm uses biting irony meant to wound or belittle" },
            { id: "d", text: "Sarcasm is diplomatic praise, while wit is angry punishment" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "True wit shines gentle light on human folly while preserving everyone's dignity; sarcasm wounds with sharp irony.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Combine the two sentences accurately using an adverb clause of reason: 'Tenali Rama used gentle humour. Nobody felt insulted.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Although Tenali Rama used gentle humour, nobody felt insulted." },
            { id: "b", text: "Because Tenali Rama used gentle humour, nobody felt insulted." },
            { id: "c", text: "Unless Tenali Rama used gentle humour, nobody felt insulted." },
            { id: "d", text: "Wherever Tenali Rama used gentle humour, nobody felt insulted." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Because' (or 'Since') introduces a subordinate adverb clause of reason explaining why nobody felt insulted.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Court flatterers often failed to soothe Emperor Krishnadevaraya's anger, whereas Tenali Rama restored harmony smoothly. Reason (R): Unlike courtiers who either flattered insincerely or feared speaking truth, Tenali Rama staged harmless, witty parallels that let the king laugh and see the truth himself.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is not the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rama understood human psychology—using playful surprise and analogy disarmed royal pride without causing defensive resentment.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Tenali Rama's diplomatic approach, the listener's pride hardens and produces bitter resentment toward the court.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Hardened pride and resentment result from direct confrontation; diplomatic wit disarms anger and invites willing reconciliation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate literary and grammatical facts from 'The Wit that Won Hearts':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Emperor Krishnadevaraya is characterized as proud yet fair-minded" },
            { id: "b", text: "Tenali Rama was celebrated as a sharp-witted poet-jester (Ashtadiggaja) in Vijayanagara" },
            { id: "c", text: "In 'Since Rama smiled, the court relaxed', 'Since Rama smiled' is a noun clause" },
            { id: "d", text: "Wise humour uses timing and analogy to heal strained relationships" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are accurate; 'Since Rama smiled' is an adverb clause of reason, not a noun clause (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "A Concrete Example",
      description:
        "Unit 1 (Wit and Wisdom) — Witty poem playing on the double meaning (pun) of 'concrete' while poking fun at misguided garden renovations.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><strong>"A Concrete Example"</strong> delights readers with clever wordplay! The poem revolves around an enthusiastic homeowner (Mrs. Jones) who proudly builds a quirky garden rockery—only for the poem's title and concluding punchline to play on the word <strong>"concrete"</strong> (both the hard building material and a clear, real-world illustration of an idea!).</p>
        <ul>
          <li>Identify <strong>pun (wordplay)</strong>, <strong>irony</strong>, and comic exaggeration in light verse.</li>
          <li>Distinguish literal vs figurative meanings of common English words.</li>
          <li>Analyze rhythm and rhyming couplets/stanzas.</li>
        </ul>

        <h2>2. Wordplay & Poetic Devices Table</h2>
        <table>
          <thead>
            <tr>
              <th>Term / Device</th>
              <th>Meaning 1 (Literal)</th>
              <th>Meaning 2 (Figurative / Comic)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Concrete</span> (Pun)</td>
              <td>Cement-stone construction mixture</td>
              <td>Specific, solid, tangible illustration</td>
            </tr>
            <tr>
              <td><span class="note-formula">Tone</span></td>
              <td>Light-hearted conversational narration</td>
              <td>Gentle satire of overly artificial taste</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Explaining the Pun</span>
          <p><strong>Question:</strong> Why is the poem titled <em>"A Concrete Example"</em>?</p>
          <p><strong>Answer:</strong> It uses a clever <strong>pun</strong>: "a concrete example" normally means a clear, real-life instance, yet here the story literally centres on objects made of solid cement/concrete!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Irony in Everyday Life</span>
          <p><strong>Question:</strong> How does irony appear in the poem?</p>
          <p><strong>Answer:</strong> People often spend great effort creating something intended to look grand or natural, yet end up producing something comically artificial instead.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Homonyms & Multiple-Meaning Words)</span>
          <p><strong>Prompt:</strong> Write two sentences showing two distinct meanings of <em>rock</em> and <em>fair</em>.</p>
          <p><strong>Solution:</strong> <em>A heavy <span class="note-formula">rock</span> blocked the path</em> vs <em>Waves <span class="note-formula">rock</span> the boat</em>; <em>An <span class="note-formula">umpire's fair</span> decision</em> vs <em>Village book <span class="note-formula">fair</span></em>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Know how to define a <strong>Pun</strong>: humorous use of a word that has two meanings or sounds like another word.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which literary device is central to the title 'A Concrete Example'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pun (double meaning of 'concrete')" },
            { id: "b", text: "Elegy" },
            { id: "c", text: "Tragic flaw" },
            { id: "d", text: "Onomatopoeia" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The title plays on 'concrete' meaning both a clear practical illustration and the literal cement building material.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the overall tone of the poem 'A Concrete Example'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mournful and tragic" },
            { id: "b", text: "Humorous and playfully ironic" },
            { id: "c", text: "Furious and bitter" },
            { id: "d", text: "Strictly scientific" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The poem belongs to Unit 1 (Wit and Wisdom) and uses light humour and irony.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A 'pun' is a figure of speech that exploits multiple meanings of a word for humorous or witty effect.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Puns rely on homonyms, homophones, or literal-versus-figurative wordplay.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL features commonly found in witty comic verse like 'A Concrete Example':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Clever wordplay and puns" },
            { id: "b", text: "Playful irony and exaggeration" },
            { id: "c", text: "Rhythmic rhyme that highlights the punchline" },
            { id: "d", text: "Dry legal jargon without rhythm" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Wordplay (a), playful irony (b), and brisk rhyme (c) power comic poetry; dry legal jargon (d) does not.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the humorous poem 'A Concrete Example', who proudly builds the quirky garden rockery that sparks the wordplay?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Major Somnath" },
            { id: "b", text: "Mrs. Jones" },
            { id: "c", text: "Claribel" },
            { id: "d", text: "Velu" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mrs. Jones is the enthusiastic homeowner whose misguided concrete garden renovation inspires the poem's gentle satire.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which pair of sentences is the homonym 'fair' used in two genuinely distinct meanings and parts of speech?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The fair was crowded. / We enjoyed the noisy fair." },
            { id: "b", text: "The judge was fair. / The referee made a fair call." },
            { id: "c", text: "The umpire gave a fair decision (adjective: impartial). / We visited the village book fair (noun: public exhibition)." },
            { id: "d", text: "The fare was twenty rupees. / The bus fare increased." },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Option (c) demonstrates two distinct homonymous meanings of 'fair' (just/impartial vs public festival/market), whereas (d) uses the homophone 'fare'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does the concluding punchline 'a concrete example' produce comic irony in the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It proves that cement melts easily in winter rain" },
            { id: "b", text: "It turns the poem into an architecture textbook" },
            { id: "c", text: "It shows that flowers grow faster inside solid bricks" },
            { id: "d", text: "The idiom normally means a clear real-world illustration, yet here the speaker's example is literally built out of solid cement—satirizing overly artificial taste" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The collision between the figurative idiom ('a tangible illustration') and the literal material ('solid cement') delivers the satirical twist.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the sentences 'Waves rock the boat' and 'A heavy rock blocked the path', the word 'rock' acts as a noun in the first sentence and a verb in the second.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. In 'Waves rock the boat', 'rock' is an action verb; in 'A heavy rock blocked the path', 'rock' is a noun.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about poetic devices and tone in 'A Concrete Example':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A pun plays on two meanings of a single word or similar-sounding words" },
            { id: "b", text: "Light conversational narration softens the satire of overly artificial garden design" },
            { id: "c", text: "The poem is a mournful elegy lamenting a ruined castle in blank verse" },
            { id: "d", text: "Comic exaggeration highlights the mismatch between grand intentions and comical outcomes" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) describe light humorous verse accurately; the poem is playful and rhymed, not a mournful elegy (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Wisdom Paves the Way",
      description:
        "Unit 1 (Wit and Wisdom) — Dramatic/narrative piece exploring foresight, calm reasoning, and ethical decision-making over impulsive greed.",
      htmlContent: `
        <h2>1. Learning Objectives & Theme</h2>
        <p><strong>"Wisdom Paves the Way"</strong> concludes Unit 1 by contrasting raw cleverness with deep <strong>wisdom</strong>—the ability to look ahead, weigh consequences fairly, and guide others toward sustainable solutions. Rather than reacting emotionally to obstacles, wise characters pause, gather facts, and turn apparent dead ends into open paths.</p>
        <ul>
          <li>Distinguish <em>impulsive reaction</em> from <em>foresight and wisdom</em>.</li>
          <li>Analyze character motivation and cause-and-effect in problem solving.</li>
          <li>Master modal verbs of deduction and obligation (<span class="note-formula">must, ought to, might, could</span>).</li>
        </ul>

        <h2>2. Wisdom vs Haste Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Impulsive Response</th>
              <th>Wise Approach</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Unexpected obstacle / dispute</td>
              <td>Blames others; rushes into noisy quarrel</td>
              <td>Listens carefully to all sides; inspects hidden facts</td>
            </tr>
            <tr>
              <td>Short-term gain vs long-term good</td>
              <td>Grabs immediate selfish profit</td>
              <td>Chooses fairness that benefits the whole community</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Knowledge vs Wisdom</span>
          <p><strong>Question:</strong> Why isn't memorizing information alone enough to "pave the way" in life?</p>
          <p><strong>Answer:</strong> Knowledge provides facts, whereas <strong>wisdom</strong> applies those facts ethically, calmly, and thoughtfully in real human situations.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Dramatic Structure & Climax</span>
          <p><strong>Question:</strong> What turning point usually reveals a wise character in a play or moral tale?</p>
          <p><strong>Answer:</strong> The moment a seemingly tangled problem—where everyone else insists on force or greed—is peacefully resolved through a simple, fair test or question.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Proverbs & Conditionals)</span>
          <p><strong>Prompt:</strong> Complete the Type 2 hypothetical conditional: <em>If people _____ (think) carefully before speaking, many quarrels _____ (vanish).</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">thought</span> ... <span class="note-formula">would vanish</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Connect Unit 1's three chapters together: <em>Wit</em> (gentle humour), <em>Wordplay</em> (sharp perspective), and <em>Wisdom</em> (ethical foresight).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the central contrast highlighted in 'Wisdom Paves the Way'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Calm foresight and fair judgment versus hasty greed or anger" },
            { id: "b", text: "Fast travel versus slow walking" },
            { id: "c", text: "Mountain climbing versus swimming" },
            { id: "d", text: "Building concrete roads versus mud paths" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The chapter emphasizes how thoughtful wisdom and ethical reasoning clear obstacles that anger and haste worsen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the grammatically correct Type 2 conditional sentence:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "If he listens wisely, he would succeed earlier." },
            { id: "b", text: "If he listened wisely, he would avoid the trap." },
            { id: "c", text: "If he will listen wisely, he avoided the trap." },
            { id: "d", text: "If he listening wisely, he avoid the trap." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Type 2 conditionals pair a Simple Past verb in the 'if'-clause ('listened') with 'would + base verb' in the main clause.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True wisdom involves considering the long-term consequences of one's actions on others, not just personal gain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Ethical foresight and fairness distinguish wisdom from mere cunning.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL traits characteristic of a wise decision-maker:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Listening patiently before passing judgment" },
            { id: "b", text: "Weighing fairness and long-term impact" },
            { id: "c", text: "Staying calm under pressure" },
            { id: "d", text: "Acting impulsively out of pride" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Patience (a), fairness (b), and composure (c) define wisdom; impulsive pride (d) leads to folly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does 'wisdom' differ from mere 'knowledge' as discussed in 'Wisdom Paves the Way'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Knowledge is only memorized in science, while wisdom belongs only to sports" },
            { id: "b", text: "Knowledge supplies memorized facts, whereas wisdom applies those facts calmly, ethically, and thoughtfully in real human situations" },
            { id: "c", text: "Wisdom requires ignoring all facts completely" },
            { id: "d", text: "Both terms have zero difference in meaning" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Memorizing facts alone does not 'pave the way'—wisdom uses ethical foresight and calm judgment to turn facts into fair solutions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the sentence that correctly uses a modal verb of ethical obligation:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A fair leader ought to listen carefully to every side before judging." },
            { id: "b", text: "A fair leader oughts listening carefully to every side." },
            { id: "c", text: "A fair leader musted to listen carefully to every side." },
            { id: "d", text: "A fair leader coulds listened carefully to every side." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'ought to + base verb (listen)' is grammatically correct for expressing moral duty; modals do not take '-s', '-ed', or '-ing' inflections.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a dramatic or moral narrative like 'Wisdom Paves the Way', what turning point typically reveals the wise character at the climax?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The wise character runs away from the dispute silently" },
            { id: "b", text: "Everyone agrees to settle the argument through physical fighting" },
            { id: "c", text: "The villain unexpectedly wins without any challenge" },
            { id: "d", text: "A seemingly tangled conflict—where others push for force or greed—is peacefully resolved through a simple, fair test or perceptive question" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Wise protagonists cut through deadlock not with brute force, but with calm inquiry and an illuminating test that exposes the truth fairly.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the sentence 'If people thought carefully before speaking, many quarrels would vanish', the speaker uses a Type 2 hypothetical conditional.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. 'If + simple past (thought), ... would + base verb (vanish)' is the exact structure of a Type 2 hypothetical conditional.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate thematic and grammatical links across Unit 1 ('Wit and Wisdom'):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Unit 1 progresses from diplomatic wit ('The Wit that Won Hearts') to wordplay ('A Concrete Example') and ethical foresight ('Wisdom Paves the Way')" },
            { id: "b", text: "Examining cause-and-effect clarifies character motivations during disputes" },
            { id: "c", text: "The sentence 'If he listened wisely, he will avoid trouble' follows standard Type 2 conditional tense agreement" },
            { id: "d", text: "Modals like 'must', 'might', and 'could' express degrees of logical deduction and possibility" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are accurate; Type 2 conditionals require 'would avoid' rather than 'will avoid' in the main clause (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "A Tale of Valour: Major Somnath Sharma and the Battle of Badgam",
      description:
        "Unit 2 (Values and Dispositions) — Inspiring true account of Major Somnath Sharma (4 Kumaon) who defended Srinagar airport in November 1947 and received India's first Param Vir Chakra.",
      htmlContent: `
        <h2>1. Learning Objectives & Historical Context</h2>
        <p><strong>"A Tale of Valour"</strong> chronicles one of the bravest chapters in post-Independence Indian military history. On <strong>3 November 1947</strong>, when tribal raiders invaded Kashmir aiming to seize Srinagar airfield, <strong>Major Somnath Sharma</strong> of the 4th Battalion, Kumaon Regiment led a tiny company of about 50–90 soldiers against over 700 heavily armed attackers at <strong>Badgam</strong>—despite his left arm being in a plaster cast from a hockey injury!</p>
        <ul>
          <li>Trace the strategic importance of Badgam and Srinagar airfield in 1947.</li>
          <li>Honor Major Somnath Sharma's leadership, last radio message, and posthumous <strong>Param Vir Chakra</strong>.</li>
          <li>Learn military vocabulary, chronological prose structure, and active/passive transformations.</li>
        </ul>

        <h2>2. Key Facts & Timeline of the Battle of Badgam</h2>
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Historical Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hero &amp; Regiment</strong></td>
              <td>Major Somnath Sharma, D Company, <strong>4 Kumaon Regiment</strong></td>
            </tr>
            <tr>
              <td><strong>Date &amp; Place</strong></td>
              <td><strong>3 November 1947</strong>, Badgam (near Srinagar Airport, Jammu &amp; Kashmir)</td>
            </tr>
            <tr>
              <td><strong>Physical Challenge</strong></td>
              <td>His left arm was encased in a <strong>plaster cast</strong>; yet he refused exemption and loaded magazines with his right hand</td>
            </tr>
            <tr>
              <td><strong>Last Radio Message</strong></td>
              <td><em>"The enemies are only 50 yards from us. We are heavily outnumbered. I shall not withdraw an inch but will fight to our last man and our last round."</em></td>
            </tr>
            <tr>
              <td><strong>Outcome &amp; Honour</strong></td>
              <td>Delayed attackers for ~6 critical hours until Indian reinforcements secured Srinagar; awarded India's <strong>very first Param Vir Chakra (PVC)</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Badgam Saved Kashmir</span>
          <p>Had raiders captured Srinagar airstrip, Indian Air Force Dakotas could not have landed troops and supplies. Major Sharma's heroic stand bought the decisive hours that saved Srinagar and the Valley!</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Devotion Beyond Duty</span>
          <p><strong>Question:</strong> Why could Major Somnath Sharma have stayed back from the Badgam operation, and why did he insist on going?</p>
          <p><strong>Answer:</strong> His left arm was fractured in a plaster cast, which excused him from frontline combat. He insisted on leading his men himself because he refused to let his company face mortal danger without its commander.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Leadership in Crisis</span>
          <p><strong>Question:</strong> How did Major Sharma boost his soldiers' morale even under fierce mortar fire?</p>
          <p><strong>Answer:</strong> He dashed across exposed trenches filling Light Machine Gun (LMG) magazines for gunners, laid bright white cloth strips on the ground to guide IAF fighter aircraft, and stood shoulder-to-shoulder with his troops until a mortar shell hit an ammunition dump beside him.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Direct to Indirect Speech)</span>
          <p><strong>Prompt:</strong> Convert Major Sharma's words: <em>Major Sharma radioed, "We are heavily outnumbered, but I shall not withdraw an inch."</em></p>
          <p><strong>Solution:</strong> Major Sharma radioed <span class="note-formula">that they were heavily outnumbered, but he would not withdraw an inch</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember: <strong>3 November 1947</strong>, <strong>Badgam</strong>, <strong>4 Kumaon</strong>, <strong>First Param Vir Chakra</strong>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Major Somnath Sharma — Battle of Badgam Key Facts Card",
          description: "Quick reference of dates, regiment, last message, and Param Vir Chakra details.",
          htmlContent: `
            <h2>Battle of Badgam Quick Card</h2>
            <ul>
              <li><strong>Date:</strong> 3 November 1947 | <strong>Unit:</strong> 4 Kumaon Regiment.</li>
              <li><strong>Honour:</strong> India's 1st Param Vir Chakra (posthumous).</li>
              <li><strong>Strategic Objective:</strong> Protect Srinagar Airport from 700+ raiders.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which regiment did Major Somnath Sharma belong to during the Battle of Badgam (3 November 1947)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13 Jammu & Kashmir Rifles" },
            { id: "b", text: "4th Battalion, Kumaon Regiment" },
            { id: "c", text: "18 Grenadiers" },
            { id: "d", text: "11 Gorkha Rifles" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Major Somnath Sharma commanded D Company of 4 Kumaon Regiment at Badgam.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Despite what physical injury did Major Somnath Sharma insist on leading his troops into Badgam?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A broken right leg" },
            { id: "b", text: "A fractured left arm in a plaster cast" },
            { id: "c", text: "Temporary blindness" },
            { id: "d", text: "A sprained ankle" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "His left arm was in a plaster cast from a hockey injury, yet he refused exemption and helped load LMG magazines with his right hand.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Major Somnath Sharma was awarded India's very first Param Vir Chakra (posthumously).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. He became the inaugural recipient of the Param Vir Chakra for his supreme sacrifice at Badgam.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Major Somnath Sharma's stand at Badgam:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "His company was outnumbered roughly 7 to 1 by raiders" },
            { id: "b", text: "He famously vowed not to withdraw an inch and fight to the last man and last round" },
            { id: "c", text: "His stand bought crucial hours to save Srinagar airfield" },
            { id: "d", text: "He ordered a complete retreat before firing a shot" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) accurately honour his valour; he never retreated (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why was defending Badgam on 3 November 1947 strategically decisive for Jammu & Kashmir?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Badgam housed India's main naval port" },
            { id: "b", text: "Holding Badgam for ~6 hours blocked raiders from seizing Srinagar airfield so IAF Dakotas could land reinforcements and supplies" },
            { id: "c", text: "It was a summer trade fair along the coast" },
            { id: "d", text: "Raiders surrendered there before crossing any border" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Had raiders captured Srinagar airstrip, Indian Air Force Dakotas could not have flown in troops and ammunition; D Company's stand saved Srinagar Valley.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Convert Major Somnath Sharma's radio message accurately into indirect speech: Major Sharma radioed, \"We are heavily outnumbered, but I shall not withdraw an inch.\"",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Major Sharma radioed that we are heavily outnumbered, but I will not withdraw an inch." },
            { id: "b", text: "Major Sharma radioed if they were heavily outnumbered, but he shall not withdraw an inch." },
            { id: "c", text: "Major Sharma radioed that they were heavily outnumbered, but he would not withdraw an inch." },
            { id: "d", text: "Major Sharma radioed that they had been heavily outnumbered, and he did not withdraw." },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In indirect speech after a past reporting verb ('radioed'), 'We are' shifts to 'they were' and 'I shall' shifts to 'he would'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How did Major Somnath Sharma sustain firepower and air support for his outnumbered soldiers under heavy mortar fire despite his left arm being in a plaster cast?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He directed operations safely from an office kilometres behind Srinagar" },
            { id: "b", text: "He sent every machine-gunner away and fought completely alone" },
            { id: "c", text: "He waited silently in a bunker for darkness without firing" },
            { id: "d", text: "He dashed across exposed trenches filling Light Machine Gun (LMG) magazines with his right hand and laid white cloth strips on the ground to guide IAF aircraft" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Moving fearlessly among exposed positions, Major Sharma loaded LMG magazines one-handed and laid ground-to-air marker strips until a mortar hit nearby ammunition.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Because his left arm was fractured in a plaster cast, Major Somnath Sharma was excused from frontline combat, yet he voluntarily insisted on leading his company himself.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. He refused medical exemption because he would not send his soldiers into mortal danger without their commander.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL historically and grammatically accurate statements from 'A Tale of Valour':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Major Somnath Sharma led D Company of the 4th Battalion, Kumaon Regiment" },
            { id: "b", text: "His last radio message was sent when enemies were roughly 50 yards away" },
            { id: "c", text: "Over 700 Indian soldiers defended Badgam against only 50 tribal raiders" },
            { id: "d", text: "The passive form of 'He guided the aircraft' is 'The aircraft were guided by him'" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are accurate; it was Major Sharma's small company of ~50–90 soldiers that held off over 700 heavily armed raiders (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Somebody’s Mother",
      description:
        "Unit 2 (Values and Dispositions) — Moving narrative poem by Mary Dow Brine about a schoolboy who helps a frail elderly woman cross an icy street.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Background</h2>
        <p><strong>"Somebody's Mother"</strong> by American poet <strong>Mary Dow Brine</strong> is a timeless poem about empathy, dignity, and quiet kindness. On a freezing winter day, an aged woman in ragged clothes waits anxiously at a crowded, slippery street crossing while hurried strangers pass her by. While rowdy schoolboys rush past laughing, one boy pauses, gently guides her across, and explains to his friends: <em>"She's somebody's mother, boys, you know..."</em></p>

        <h2>2. Stanza Progression & Literary Devices</h2>
        <table>
          <thead>
            <tr>
              <th>Stage of Poem</th>
              <th>Imagery &amp; Contrast</th>
              <th>Moral Insight</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. The Waiting Woman</strong></td>
              <td>"Old and ragged and gray", bent with winter chill, "aged hand" trembling on slippery snow</td>
              <td>Vulnerability of the elderly in an indifferent crowd</td>
            </tr>
            <tr>
              <td><strong>2. The Crowd &amp; Schoolboys</strong></td>
              <td>"Glad and gay" boys tumbling out like "a flock of sheep" past her</td>
              <td>Carelessness of youth caught up in its own excitement</td>
            </tr>
            <tr>
              <td><strong>3. The Kind Boy's Action</strong></td>
              <td>"Laddish" cheerfulness + "strong young arm" guiding her trembling feet</td>
              <td>Compassion requires courage to pause when others rush by</td>
            </tr>
            <tr>
              <td><strong>4. The Mother's Prayer</strong></td>
              <td>At night she prays: <em>"God be kind to the noble boy, who is somebody's son and pride and joy!"</em></td>
              <td>Kindness ripples outward in unseen blessings</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rule of Empathy</span>
          <p>The boy hopes that someday, if his own mother grows old and feeble when he is far away, another stranger will lend her a helping hand. Empathy means seeing <em>our own loved ones</em> in every stranger.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Simile in the Poem</span>
          <p><strong>Question:</strong> Pick out the simile describing the noisy schoolboys rushing out of school and explain it.</p>
          <p><strong>Answer:</strong> <em>"Came the boys like a flock of sheep"</em>—comparing energetic boys tumbling into the street to a crowded, lively flock of sheep rushing together.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Boy's Explanation to His Friends</span>
          <p><strong>Question:</strong> Why did the boy feel proud and satisfied after helping the old woman?</p>
          <p><strong>Answer:</strong> He felt the quiet warmth of doing right ("proud that his own young feet were firm") and knew that respecting elders honours his own mother too.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Participles as Adjectives)</span>
          <p><strong>Prompt:</strong> Identify the participles modifying nouns: <em>"trembling feet", "crowded street", "bent figure"</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">trembling</span> (present participle), <span class="note-formula">crowded</span> &amp; <span class="note-formula">bent</span> (past participles acting as descriptive adjectives).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember the poet's name: <strong>Mary Dow Brine</strong>.</li>
            <li>Highlight the reciprocal ending: she was <em>somebody's mother</em>, and the helper was <em>somebody's son</em>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Why did the old woman hesitate so long at the street crossing in 'Somebody's Mother'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She was waiting for a taxi" },
            { id: "b", text: "She was frail, cold, and afraid of slipping beneath carriage wheels and horses on the icy street" },
            { id: "c", text: "She had forgotten her address" },
            { id: "d", text: "She wanted to sell flowers" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Weak and chilled on a snowy street crowded with carriages and horses, she feared falling or being run down.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What reason did the kind boy give his friends for stopping to help the elderly woman?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She offered him gold coins" },
            { id: "b", text: "She was 'somebody's mother' and he hoped someone would similarly help his own mother someday" },
            { id: "c", text: "His teacher ordered him to" },
            { id: "d", text: "She was his grandmother" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "He explained that she was somebody's mother, and hoped another kind hand would help his own mother if she ever grew old when he was away.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the poem, the rushing schoolboys are compared to a 'flock of sheep', which is an example of a simile.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Using 'like' ('like a flock of sheep') makes it a clear simile.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL values emphasized in Mary Dow Brine's 'Somebody's Mother':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Compassion and practical help for the elderly" },
            { id: "b", text: "Putting empathy above peer pressure or rushing along with the crowd" },
            { id: "c", text: "Gratitude and silent blessings returned through prayer" },
            { id: "d", text: "Expecting monetary rewards for every good deed" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) define the poem's noble moral; the boy helped selflessly without seeking payment (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who wrote the narrative poem 'Somebody's Mother', and how does the opening imagery portray the elderly woman?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sarojini Naidu; wearing royal silk robes in a sunny garden" },
            { id: "b", text: "Mary Dow Brine; 'old and ragged and gray', bent with winter chill and trembling on slippery snow" },
            { id: "c", text: "Walter de la Mare; examining moss under a glass lens" },
            { id: "d", text: "Kamakshi Balasubramanian; resting in a dry village field" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "American poet Mary Dow Brine highlights the woman's frailty and isolation in winter snow before contrasting it with the boy's warmth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the poetic phrases 'trembling feet', 'crowded street', and 'bent figure', what grammatical function do 'trembling', 'crowded', and 'bent' serve?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Finite main verbs in future tense" },
            { id: "b", text: "Prepositions showing place" },
            { id: "c", text: "Participles acting as descriptive adjectives modifying nouns" },
            { id: "d", text: "Abstract collective nouns" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Trembling' is a present participle and 'crowded'/'bent' are past participles used adjectivally to describe 'feet', 'street', and 'figure'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The boy felt quiet pride and satisfaction after guiding the frail woman safely across the snowy street. Reason (R): He recognized that treating an elderly stranger with dignity honours the same care he hopes another stranger will one day show his own mother.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is not the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The boy's Golden Rule of Empathy—seeing our own loved ones in every stranger—explains both his gentle action and his inner joy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "At the close of 'Somebody's Mother', the elderly woman forgets the boy immediately after reaching the opposite pavement.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. That night she bows her head in prayer: 'God be kind to the noble boy, who is somebody's son and pride and joy!'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate literary details from 'Somebody's Mother':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The indifference of hurried pedestrians contrasts sharply with the one boy who pauses to help" },
            { id: "b", text: "The schoolboys rushing out are described as 'glad and gay'" },
            { id: "c", text: "The entire poem takes place during a scorching tropical summer afternoon" },
            { id: "d", text: "The ending links 'somebody's mother' with 'somebody's son' in reciprocal human kindness" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are accurate; the poem is set on a cold, snowy winter street crossing (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Verghese Kurien — I Too Had a Dream",
      description:
        "Unit 2 (Values and Dispositions) — Inspirational autobiographical excerpt of Dr. Verghese Kurien, Father of the White Revolution, Anand/Amul cooperative, and empowering rural dairy farmers.",
      htmlContent: `
        <h2>1. Learning Objectives & Biographical Overview</h2>
        <p>Before 1970, India faced acute milk shortages; today India is the world's largest milk producer. This transformation—called <strong>Operation Flood</strong> or the <strong>White Revolution</strong>—was spearheaded by <strong>Dr. Verghese Kurien</strong> ("Milkman of India") alongside cooperative pioneer Tribhuvandas Patel in <strong>Anand, Gujarat</strong>.</p>

        <h2>2. Milestones & Cooperative Philosophy</h2>
        <table>
          <thead>
            <tr>
              <th>Milestone / Concept</th>
              <th>Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Anand &amp; Amul Model</strong></td>
              <td>Farmer-owned cooperative eliminating exploitative middlemen; fair daily payments</td>
            </tr>
            <tr>
              <td><strong>Tribhuvandas Patel</strong></td>
              <td>Gandhian leader whose integrity persuaded Kurien to stay in Anand and serve farmers</td>
            </tr>
            <tr>
              <td><strong>Buffalo Milk Powder Breakthrough</strong></td>
              <td>H.M. Dalaya &amp; Kurien proved India could make skim-milk powder from <strong>buffalo milk</strong> (defying Western experts)</td>
            </tr>
            <tr>
              <td><strong>Operation Flood (NDDB)</strong></td>
              <td>Scaled Anand pattern nationwide, empowering millions of rural women &amp; small farmers</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Kurien's Definition of True Success</span>
          <p>Though educated in nuclear/mechanical engineering in the USA, Kurien found deeper purpose working as an "employee of farmers"—proving that professional talent placed in service of rural communities builds a self-reliant nation.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Kurien Stayed in Anand</span>
          <p><strong>Question:</strong> Initially Kurien disliked dusty Anand and counted days to leave. What changed his mind?</p>
          <p><strong>Answer:</strong> Seeing <strong>Tribhuvandas Patel's</strong> selfless honesty and the plight of small dairy farmers exploited by middlemen inspired Kurien to devote his engineering skills to building the farmers' cooperative.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Science Empowering Farmers</span>
          <p><strong>Question:</strong> Why was producing milk powder from buffalo milk a game-changer?</p>
          <p><strong>Answer:</strong> Excess winter milk used to spoil or sell dirt-cheap. Turning buffalo milk into powder and butter allowed farmers to store surpluses and supply cities year-round.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Passive Voice in Formal Prose)</span>
          <p><strong>Prompt:</strong> Change to passive voice: <em>Farmers own and manage the Anand dairy cooperative.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">The Anand dairy cooperative is owned and managed by farmers.</span></p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Match revolutions accurately: <strong>White Revolution</strong> = Milk (Verghese Kurien); <strong>Green Revolution</strong> = Grains (M.S. Swaminathan); <strong>Blue Revolution</strong> = Fisheries.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which landmark agricultural movement in India is Dr. Verghese Kurien celebrated for leading?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Green Revolution (Wheat)" },
            { id: "b", text: "White Revolution / Operation Flood (Dairy)" },
            { id: "c", text: "Blue Revolution (Fisheries)" },
            { id: "d", text: "Golden Revolution (Honey)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Dr. Verghese Kurien is called the Father of India's White Revolution (Operation Flood), transforming India into the world's top milk producer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Whose integrity and selfless service first inspired Kurien to stay in Anand and work for rural dairy farmers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tribhuvandas Patel" },
            { id: "b", text: "C.V. Raman" },
            { id: "c", text: "J.R.D. Tata" },
            { id: "d", text: "Vikram Sarabhai" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tribhuvandas Patel, founder of the Kaira District Cooperative (Amul), won Kurien's deep respect and partnership.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Western dairy experts originally believed it was impossible to manufacture milk powder from buffalo milk, yet Kurien's team proved them wrong.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Alongside dairy technologist H.M. Dalaya, Kurien pioneered spray-drying buffalo milk into skim milk powder and condensed milk.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about the Anand/Amul cooperative model:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It gave small village farmers direct ownership and fair prices without exploitative middlemen" },
            { id: "b", text: "It empowered millions of rural women in dairy households" },
            { id: "c", text: "It combined modern technology with cooperative self-help" },
            { id: "d", text: "It imported all milk from Europe instead of supporting Indian villages" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Farmer ownership (a), women's empowerment (b), and indigenous tech (c) define Amul/Operation Flood.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Alongside Dr. Verghese Kurien, which Indian dairy technologist helped achieve the breakthrough of making skim-milk powder from buffalo milk?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "M.S. Swaminathan" },
            { id: "b", text: "H.M. Dalaya" },
            { id: "c", text: "Patrick Blackett" },
            { id: "d", text: "D.M. Bose" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "H.M. Dalaya and Verghese Kurien proved to sceptical Western experts that skim-milk powder and condensed milk could be manufactured from buffalo milk.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the grammatically correct passive-voice transformation of: 'Small dairy farmers own and manage the Anand cooperative.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Anand cooperative was owned and managed by small dairy farmers." },
            { id: "b", text: "The Anand cooperative is owning and managing by small dairy farmers." },
            { id: "c", text: "The Anand cooperative is owned and managed by small dairy farmers." },
            { id: "d", text: "Small dairy farmers are owned by the Anand cooperative." },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Simple present active ('own and manage') transforms to simple present passive ('is owned and managed by') while preserving singular subject agreement.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why was converting surplus winter buffalo milk into milk powder and butter economically transformative for village farmers in Anand?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because buffaloes stop giving milk in cities" },
            { id: "b", text: "Because powder weighs more than fresh liquid milk" },
            { id: "c", text: "Because milk powder could only be exported for weapons" },
            { id: "d", text: "Because fresh winter surpluses previously spoiled or fetched dirt-cheap prices from middlemen, whereas processing allowed long storage and year-round fair sales to distant cities" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Preserving flush-season buffalo milk as powder and butter ended seasonal wastage and freed farmers from middlemen exploitation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "India's Green Revolution in grain crops was spearheaded by Dr. Verghese Kurien, while Operation Flood was led by M.S. Swaminathan.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is the reverse: Dr. Verghese Kurien led the White Revolution / Operation Flood (dairy), while M.S. Swaminathan led the Green Revolution (grains).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true biographical and institutional facts about Dr. Verghese Kurien:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Despite US engineering training, Kurien found purpose working as an 'employee of farmers' in Gujarat" },
            { id: "b", text: "The Anand pattern was scaled across India through the National Dairy Development Board (NDDB)" },
            { id: "c", text: "Kurien loved dusty Anand immediately on his first day and never thought of leaving" },
            { id: "d", text: "Under Operation Flood, India grew from milk scarcity to the world's largest milk producer" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are true; initially Kurien disliked dusty Anand and counted the days until he could leave, until Tribhuvandas Patel's integrity changed his mind (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Case of the Fifth Word",
      description:
        "Unit 3 (Mystery and Magic) — Engaging detective mystery solved by young sleuths using deduction, cipher/word clues, and attention to overlooked details.",
      htmlContent: `
        <h2>1. Learning Objectives & Mystery Elements</h2>
        <p><strong>"The Case of the Fifth Word"</strong> immerses students in classic detective fiction! A puzzling theft or hidden treasure hinges on a cryptic four-word note—until sharp observation reveals a crucial <strong>fifth word</strong> that flips the entire meaning and exposes the culprit.</p>
        <ul>
          <li>Analyze standard elements of <strong>detective fiction</strong>: red herrings, alibis, verbal clues, and deductive reasoning.</li>
          <li>Notice how punctuation, word order, and missing words alter meaning dramatically.</li>
          <li>Practice modals of deduction (<span class="note-formula">must have, could not have, might be</span>).</li>
        </ul>

        <h2>2. Anatomy of a Mystery Deduction</h2>
        <table>
          <thead>
            <tr>
              <th>Mystery Element</th>
              <th>Role in Story</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Clue / Evidence</strong></td>
              <td>Verifiable physical or verbal hint left behind</td>
            </tr>
            <tr>
              <td><strong>Red Herring</strong></td>
              <td>Misleading detail that distracts hasty observers</td>
            </tr>
            <tr>
              <td><strong>Alibi</strong></td>
              <td>Proof that a suspect was elsewhere during the event</td>
            </tr>
            <tr>
              <td><strong>Breakthrough (Fifth Word)</strong></td>
              <td>Missing link that reconciles every clue logically</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Mystery & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Critical Reading of Clues</span>
          <p><strong>Question:</strong> Why did initial suspects seem guilty until the fifth word was uncovered?</p>
          <p><strong>Answer:</strong> Incomplete messages look convincing at first glance, just like partial evidence. Adding the overlooked fifth word reversed the subject/location and revealed the true intention.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Logical Elimination</span>
          <p><strong>Question:</strong> How does a good detective use elimination?</p>
          <p><strong>Answer:</strong> By checking each suspect's alibi and physical constraints objectively, ruling out impossible suspects until only the logical explanation remains.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Modals of Deduction)</span>
          <p><strong>Prompt:</strong> Choose the right modal of strong certainty: <em>The footprints end at the locked window; the thief _____ (must have / might not) climbed out there.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">must have</span> (strong logical deduction from clear evidence).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Never jump to conclusions on a single clue—verify <strong>all facts together</strong>, just like a scientist or detective!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In detective fiction, what is a 'red herring'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The final confession of the culprit" },
            { id: "b", text: "A false or misleading clue that distracts attention from the truth" },
            { id: "c", text: "A fingerprint magnifying glass" },
            { id: "d", text: "The detective's notebook" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A red herring is a deliberate or accidental misleading clue designed to throw investigators off track.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What ultimately cracks 'The Case of the Fifth Word'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Magic wands" },
            { id: "b", text: "Careful attention to an overlooked verbal clue—the missing fifth word" },
            { id: "c", text: "Guessing at random" },
            { id: "d", text: "Ignoring all witnesses" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sharp logical observation uncovers the crucial fifth word that completes and clarifies the clue.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An 'alibi' proves that a suspect was somewhere else at the time a crime took place.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Verifying alibis helps detectives rule out innocent suspects.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL skills vital for solving mystery stories like 'The Case of the Fifth Word':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Close reading of words, punctuation, and hidden details" },
            { id: "b", text: "Checking consistency across clues and alibis" },
            { id: "c", text: "Distinguishing genuine evidence from red herrings" },
            { id: "d", text: "Ignoring contradictions in testimony" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Close observation (a), verifying alibis (b), and filtering red herrings (c) solve mysteries; ignoring contradictions (d) fails.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does a skilled detective apply the method of elimination when investigating multiple suspects?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By guessing the tallest suspect immediately" },
            { id: "b", text: "By testing each suspect's alibi and physical constraints objectively to rule out impossible suspects until only the logical explanation remains" },
            { id: "c", text: "By throwing away all verbal messages" },
            { id: "d", text: "By relying strictly on red herrings" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Deductive elimination compares verified timelines, physical limits, and alibis to systematically rule out innocent suspects.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the modal verb of strong logical certainty to complete the deduction: 'The muddy footprints end directly at the open window; the intruder _____ escaped that way.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ought not have" },
            { id: "b", text: "might not" },
            { id: "c", text: "must have" },
            { id: "d", text: "shall have" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'must have + past participle' expresses near-certain logical deduction drawn from clear physical evidence.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did the cryptic four-word note initially mislead onlookers in 'The Case of the Fifth Word' before the fifth word was uncovered?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because the fifth word was written in ancient Greek numerals" },
            { id: "b", text: "Because four words can never form an English phrase" },
            { id: "c", text: "Because detectives refuse to read more than three words at a time" },
            { id: "d", text: "Because partial messages alter grammatical subject, location, or intention, and the overlooked fifth word flipped the meaning completely" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Just as incomplete data skews a conclusion, missing one key word or punctuation detail inverted the note's real meaning until carefully re-read.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In mystery solving, finding a single dramatic clue is sufficient reason to accuse a suspect without checking alibis or other facts together.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Single clues can be red herrings or misread fragments; detectives must verify all facts together for logical consistency.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate mystery-analysis and grammar principles from 'The Case of the Fifth Word':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Changes in punctuation or word order can dramatically alter a clue's meaning" },
            { id: "b", text: "An alibi is a forged cipher written on a locked drawer" },
            { id: "c", text: "'Could not have' is a modal expression showing logical impossibility" },
            { id: "d", text: "Verifiable physical or verbal evidence must be separated from misleading red herrings" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (c), and (d) are true; an alibi is proof that a suspect was elsewhere when an event occurred (b is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Magic Brush of Dreams",
      description:
        "Unit 3 (Mystery and Magic) — Verse retelling of the classic folktale (Liang/Gopi) whose magical paintbrush brings drawings to life for the poor and humbles a greedy ruler.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Poem Overview</h2>
        <p><strong>"The Magic Brush of Dreams"</strong> is a lyrical narrative poem rooted in the beloved folktale of a poor, kind-hearted young artist gifted a golden paintbrush: whatever the artist paints springs to real life! While the artist paints food, ploughs, and waterwheels for struggling villagers, a greedy rich landlord/king tries to exploit the brush for gold—only for greed to backfire.</p>

        <h2>2. Contrast of Generosity vs Greed</h2>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>What They Want Painted</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>The Kind Artist</strong></td>
              <td>Warm food, oxen, water wheels, tools for poor neighbours</td>
              <td>Community thrives; magic works harmoniously</td>
            </tr>
            <tr>
              <td><strong>The Greedy Ruler / Landlord</strong></td>
              <td>Golden mountains and endless riches for himself</td>
              <td>When stolen, the brush paints monsters/hazards or a stormy sea that foils his greed!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Theme: Talent Is a Responsibility</span>
          <p>Imagination and skill become "magic" when used generously to uplift others—and fail when twisted by selfishness.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why the Brush Obeyed Only Kindness</span>
          <p><strong>Question:</strong> Why couldn't the greedy tyrant force the magic brush to make him richer?</p>
          <p><strong>Answer:</strong> In the artist's hands, wit and generosity controlled the brush—painting a distant island of gold surrounded by a roaring tempest that swept the greedy tyrant away.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Poetic Imagery</span>
          <p><strong>Question:</strong> How does the poem use sensory details to show painted scenes turning real?</p>
          <p><strong>Answer:</strong> Flat black-and-white strokes suddenly burst with colour, warmth, motion, steam rising from bowls, and splashing waves.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Relative Clauses)</span>
          <p><strong>Prompt:</strong> Join using <em>whose / that</em>: <em>The young artist possessed a magic brush. Its strokes came alive.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">The young artist possessed a magic brush whose strokes came alive.</span></p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Highlight the poem's twin themes: <strong>creative imagination</strong> and <strong>compassionate generosity</strong> triumphing over greed.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "For whom did the kind young artist use the magic brush to paint tools, food, and water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only for royal palace guards" },
            { id: "b", text: "For poor villagers and hardworking farmers in need" },
            { id: "c", text: "Only to build mansions for himself" },
            { id: "d", text: "For foreign merchants" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The artist selflessly painted necessities—food, bullocks, and waterwheels—for poor neighbours.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What downfall did the greedy landlord/king suffer at the climax of the tale?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He shared his palace with everyone" },
            { id: "b", text: "His own greed led him into danger when the artist painted storms/obstacles around the coveted gold" },
            { id: "c", text: "He turned into a bird" },
            { id: "d", text: "He won a painting prize" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Outwitted by the artist, the greedy ruler's obsession with painted treasure caused his downfall.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 'The Magic Brush of Dreams', greed proves stronger and more creative than compassion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Compassion and quick wit triumph while greed is defeated.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL moral lessons taught by 'The Magic Brush of Dreams':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Creative gifts should be used to help the needy" },
            { id: "b", text: "Greed blinds rulers to wisdom and causes self-ruin" },
            { id: "c", text: "Courage and imagination can defeat tyranny" },
            { id: "d", text: "Art has no power to inspire hope" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) express the poem's central themes; art powerfully inspires hope (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When the greedy tyrant tried to force the young artist to paint endless wealth, how did the artist outwit him with the magic brush?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He broke the brush into splinters" },
            { id: "b", text: "He painted a staircase to the Moon" },
            { id: "c", text: "He painted a distant island of gold surrounded by a roaring tempest that swept the greedy ruler away" },
            { id: "d", text: "He painted gold coins inside the palace treasury" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Using wit and courage, the artist lured the greedy tyrant toward a painted island of gold and conjured storm waves that humbled his greed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Combine the two sentences cleanly using a possessive relative pronoun: 'The young artist possessed a magic brush. Its strokes came alive.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The young artist possessed a magic brush whom strokes came alive." },
            { id: "b", text: "The young artist possessed a magic brush whose strokes came alive." },
            { id: "c", text: "The young artist possessed a magic brush where strokes came alive." },
            { id: "d", text: "The young artist possessed a magic brush what strokes came alive." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Whose' serves as the possessive relative pronoun connecting 'a magic brush' to 'its strokes'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does the poet use sensory imagery in 'The Magic Brush of Dreams' to show painted scenes leaping into real life?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By listing numerical measurements of paint cans" },
            { id: "b", text: "By using strictly monotone black-and-white descriptions without motion" },
            { id: "c", text: "By removing all adjectives and verbs from every stanza" },
            { id: "d", text: "By turning flat lines into vibrant colour, warmth, steam rising from food bowls, and splashing waves" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Multi-sensory visual, thermal, and auditory details make the transformation from static ink to living abundance feel immediate.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'The Magic Brush of Dreams', whenever the greedy landlord steals the brush for selfish riches, the magic works smoothly and grants him lasting peace.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Talent and magic work harmoniously only when guided by kindness and generosity; greed causes the brush to backfire into hazards.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate thematic and grammatical points from 'The Magic Brush of Dreams':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The artist painted practical farm aids—ploughs, oxen, and waterwheels—for poor villagers" },
            { id: "b", text: "Creative skill becomes a true blessing when exercised with empathy and responsibility" },
            { id: "c", text: "The greedy tyrant freely distributed half his palace treasure to peasants at the start" },
            { id: "d", text: "In 'a brush that brought warmth', 'that brought warmth' is a defining relative clause" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are accurate; the greedy ruler wanted mountains of gold strictly for himself (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Spectacular Wonders",
      description:
        "Unit 3 (Mystery and Magic) — Informative non-fiction celebrating extraordinary natural wonders across India and the globe—living root bridges, bioluminescence, and geological marvels.",
      htmlContent: `
        <h2>1. Learning Objectives & Non-Fiction Overview</h2>
        <p><strong>"Spectacular Wonders"</strong> takes readers on a breathtaking tour of Earth's natural mysteries—showing that nature itself is the greatest magician! From Meghalaya's <strong>Living Root Bridges</strong> (<em>Jingkieng Jri</em>) woven by Khasi and Jaintia communities over centuries, to glowing <strong>bioluminescent oceans</strong>, Lonar impact crater lake, and colourful blooms in the Valley of Flowers, science and wonder walk hand in hand.</p>

        <h2>2. Marvels of Nature & Engineering</h2>
        <table>
          <thead>
            <tr>
              <th>Natural Wonder</th>
              <th>Location</th>
              <th>Scientific / Cultural Secret</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Living Root Bridges</strong></td>
              <td>Meghalaya (Cherrapunji/Nongriat)</td>
              <td>Aerial roots of <em>Ficus elastica</em> guided across streams; grow <strong>stronger</strong> over centuries</td>
            </tr>
            <tr>
              <td><strong>Bioluminescence</strong></td>
              <td>Coastal waters / firefly groves</td>
              <td>Tiny marine planktons (dinoflagellates) emit cold blue light via chemical luciferin reaction</td>
            </tr>
            <tr>
              <td><strong>Valley of Flowers</strong></td>
              <td>Uttarakhand (Himalayas)</td>
              <td>High-altitude alpine meadow blooming with hundreds of rare wildflower species each monsoon</td>
            </tr>
            <tr>
              <td><strong>Lonar Crater Lake</strong></td>
              <td>Maharashtra</td>
              <td>Formed ~50,000 years ago by a hyper-velocity meteorite crashing into basalt rock</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Eco-Tourism Responsibility</span>
          <p>Spectacular wonders survive only when visitors practice <strong>leave-no-trace</strong> habits—avoiding plastic litter, staying on trails, and respecting indigenous conservation wisdom.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Living Root Bridges Outlast Steel</span>
          <p><strong>Question:</strong> Why are Meghalaya's living root bridges superior to wooden or iron bridges in heavy monsoon valleys?</p>
          <p><strong>Answer:</strong> Dead timber rots and iron rusts quickly in Meghalaya's extreme humidity, whereas living rubber-fig roots keep growing thicker, interlocking tighter, and thriving for 500+ years!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Informational Text Features</span>
          <p><strong>Question:</strong> How do headings, captions, and factual comparisons help readers in non-fiction like <em>"Spectacular Wonders"</em>?</p>
          <p><strong>Answer:</strong> They organize diverse locations clearly, connect visual marvels to underlying scientific explanations, and make key facts easy to recall.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Superlative Adjectives)</span>
          <p><strong>Prompt:</strong> Complete with accurate adjective degrees: <em>The Valley of Flowers is one of the _____ (colourful) alpine valleys, and Lonar is among the _____ (rare) basalt craters.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">most colourful</span> ... <span class="note-formula">rarest</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember that <strong>bioluminescence</strong> is natural light produced by living organisms (like fireflies or plankton)—not artificial electric lamps!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Indian state is famous for its centuries-old Living Root Bridges (Jingkieng Jri) grown from rubber-fig tree roots?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rajasthan" },
            { id: "b", text: "Meghalaya" },
            { id: "c", text: "Punjab" },
            { id: "d", text: "Goa" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Khasi and Jaintia communities in Meghalaya guide aerial Ficus elastica roots across streams to grow living, self-strengthening bridges.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What causes coastal sea water or fireflies to glow naturally in the dark?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bioluminescence—a biochemical light reaction in living organisms" },
            { id: "b", text: "Underwater neon cables" },
            { id: "c", text: "Boiling lava on beaches" },
            { id: "d", text: "Static from plastic bottles" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Bioluminescence occurs when organisms like dinoflagellates or fireflies convert chemical energy into cold visible light.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Unlike concrete or timber bridges, living root bridges weaken rapidly during monsoon rains and collapse within 10 years.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Living root bridges actually thrive in monsoon moisture and grow stronger over centuries.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about natural wonders featured in Unit 3:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "They show harmony between human ingenuity and nature's laws" },
            { id: "b", text: "Bioluminescent beaches glow due to microscopic marine organisms" },
            { id: "c", text: "Responsible tourism helps protect fragile ecosystems" },
            { id: "d", text: "Littering plastic helps rare alpine flowers grow faster" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true; plastic waste harms ecosystems (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Indian geological marvel in Maharashtra was carved ~50,000 years ago by a hyper-velocity meteorite striking basalt rock?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Valley of Flowers" },
            { id: "b", text: "Lonar Crater Lake" },
            { id: "c", text: "Cherrapunji Root Bridge" },
            { id: "d", text: "Loktak Floating Lake" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Lonar Crater Lake in Maharashtra is one of Earth's rarest impact craters formed in volcanic basalt rock by a meteorite.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Complete the sentence with grammatically correct superlative adjective forms: 'The Valley of Flowers is one of the _____ alpine valleys, and Lonar is among the _____ basalt craters.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "more colourful ... rarer" },
            { id: "b", text: "colourfullest ... most rare" },
            { id: "c", text: "most colourful ... rarest" },
            { id: "d", text: "most colourfuller ... rare" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Multi-syllable adjectives ('colourful') take 'most' in the superlative ('most colourful'), while short adjectives like 'rare' take '-st' ('rarest').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do Khasi and Jaintia communities' Living Root Bridges (Ficus elastica) outperform cut-timber and iron bridges in Meghalaya's heavy-rainfall valleys?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because iron dissolves in sunlight" },
            { id: "b", text: "Because dead timber grows taller every monsoon" },
            { id: "c", text: "Because Ficus elastica roots are coated in plastic" },
            { id: "d", text: "Because dead timber rots and iron rusts quickly in extreme humidity, whereas living aerial fig roots grow thicker, interlock tighter, and endure 500+ years" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Guided over decades across mountain streams, living rubber-fig roots gain strength with age and thrive in intense monsoon humidity.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Bioluminescence along coastal shores occurs because marine planktons (dinoflagellates) emit cold blue light via a chemical luciferin reaction rather than burning heat.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bioluminescence is cold biochemical light generated inside living organisms such as dinoflagellates and fireflies.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about non-fiction literacy and conservation in 'Spectacular Wonders':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Headings, captions, and comparison tables help organize scientific travel facts clearly" },
            { id: "b", text: "Leave-no-trace tourism avoids plastic litter and respects indigenous conservation wisdom" },
            { id: "c", text: "The Valley of Flowers lies in the coastal deserts of Gujarat" },
            { id: "d", text: "Indigenous engineering like Jingkieng Jri works sustainably with local ecology" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are accurate; the Valley of Flowers is a high-altitude Himalayan meadow in Uttarakhand (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Cherry Tree",
      description:
        "Unit 4 (Environment) — Ruskin Bond's beloved story of young Rakesh planting a cherry seed in Mussoorie and watching it survive goats, monsoon, and a sickle to blossom.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Summary</h2>
        <p><strong>"The Cherry Tree"</strong> by <strong>Ruskin Bond</strong> opens Unit 4, <em>Environment</em>. Six-year-old <strong>Rakesh</strong> eats sweet sour cherries walking up the bazaar in Mussoorie and—on his grandfather's advice—presses the last seed into a corner of the garden. Over several years, the tiny sapling survives a hungry goat, a grass-cutter's sharp scythe, and freezing Himalayan winters before blossoming into pink flowers and attracting bees and birds.</p>

        <h2>2. Growth Milestones & Symbolism</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Threat / Event</th>
              <th>Lesson Learned</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Seed Planting (Age 6)</td>
              <td>Grandfather says: <em>"Nothing is lucky if you put it away. Put it in the earth!"</em></td>
              <td>Potential blooms only through action and care</td>
            </tr>
            <tr>
              <td>Setback 1</td>
              <td>A stray goat eats every tender leaf off the young sapling</td>
              <td>Resilience—the cherry tree refuses to die</td>
            </tr>
            <tr>
              <td>Setback 2</td>
              <td>A woman cutting monsoon grass accidentally slices the stem in two</td>
              <td>Life bounces back with fresh side shoots when roots stay strong</td>
            </tr>
            <tr>
              <td>Blossom &amp; Fruit</td>
              <td>Pink blossoms appear; praying mantis, bees, and birds visit; Rakesh feels like the Creator</td>
              <td>Silent wonder of nurturing life in harmony with nature</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Grandfather's Wisdom & Bond's Ending</span>
          <p>Lying beneath the dappled cherry shade, Rakesh whispers: <em>"Is this what it feels to be God?"</em>—marvelling how one tiny seed pressed into soil multiplied into shelter, beauty, nectar, and joy.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Patience vs Instant Gratification</span>
          <p><strong>Question:</strong> Why did Grandfather warn Rakesh not to keep the cherry seed just as a "lucky charm" in his pocket?</p>
          <p><strong>Answer:</strong> Grandfather taught that luck comes from useful action—planting, watering, sheltering with pebbles, and patiently caring for living things rather than superstitious hoarding.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Ecological Web Around One Tree</span>
          <p><strong>Question:</strong> How did one small cherry tree enrich the garden ecosystem?</p>
          <p><strong>Answer:</strong> Soon it hosted a green praying mantis, nectar-sipping bees, bulbuls, and scarlet minivets—proving a single tree creates a whole miniature habitat.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Gerund vs Participle)</span>
          <p><strong>Prompt:</strong> Distinguish the <em>-ing</em> words: (a) <em><span class="note-formula">Planting</span> trees brings joy</em> vs (b) <em>The <span class="note-formula">blooming</span> tree attracted bees</em>.</p>
          <p><strong>Solution:</strong> (a) <strong>Gerund</strong> (verbal noun acting as subject); (b) <strong>Present Participle</strong> (adjective modifying <em>tree</em>).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember the two near-fatal threats to Rakesh's tree: <strong>the goat</strong> and <strong>the grass-cutter's scythe</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Why did Rakesh plant the cherry seed in the corner of his grandfather's garden?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Grandfather advised him that a seed brings luck only when put to use in the earth" },
            { id: "b", text: "He wanted to hide it from his teacher" },
            { id: "c", text: "Cherries were banned in the bazaar" },
            { id: "d", text: "He mistook it for a pebble" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Grandfather told Rakesh, 'Nothing is lucky if you put it away. If you want luck, you must put it to some use.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which two accidents nearly destroyed Rakesh's young cherry plant before it matured?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A forest fire and a bulldozer" },
            { id: "b", text: "A goat eating its leaves and a grass-cutter's scythe slicing its stem" },
            { id: "c", text: "An earthquake and lightning" },
            { id: "d", text: "A flock of crows uprooting it" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "First a goat nibbled off its leaves, and later a woman cutting tall monsoon grass accidentally cut the stem in two.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When the first cherry appeared on the tree, Rakesh found it sweet and delicious like bazaar cherries.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Rakesh spat the first sour cherry out—Grandfather laughed that next year's cherries would be sweeter, while birds loved them right away.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Ruskin Bond's 'The Cherry Tree':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rakesh circled the sapling with pebbles for protection and privacy" },
            { id: "b", text: "Bees, birds, and insects soon made the blooming tree their home" },
            { id: "c", text: "The story celebrates patience, ecological care, and resilience" },
            { id: "d", text: "Grandfather cut the tree down once it grew taller than Rakesh" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) happen in the story; Grandfather deeply loved the tree and rested in its shade (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which Himalayan town does Ruskin Bond set 'The Cherry Tree', and how old was Rakesh when he pressed the cherry seed into the garden soil?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shimla; ten years old" },
            { id: "b", text: "Mussoorie; six years old" },
            { id: "c", text: "Darjeeling; twelve years old" },
            { id: "d", text: "Nainital; four years old" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Six-year-old Rakesh walks home from the Mussoorie bazaar eating cherries before planting the final seed in his grandfather's garden.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify the grammatical role of the '-ing' words in: (1) 'Planting trees brings joy.' and (2) 'The blooming tree attracted bees.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both are present continuous main verbs" },
            { id: "b", text: "(1) Present participle adjective; (2) Gerund noun" },
            { id: "c", text: "(1) Gerund (verbal noun acting as subject); (2) Present participle (adjective modifying 'tree')" },
            { id: "d", text: "Both are abstract adverbs" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Planting' acts as a noun subject (gerund), while 'blooming' modifies the noun 'tree' (present participle).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Lying beneath the dappled cherry shade at the end of the story, why does Rakesh whisper, \"Is this what it feels to be God?\"",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because he wanted to sell the garden timber for wealth" },
            { id: "b", text: "Because he felt superior to his classmates in Mussoorie" },
            { id: "c", text: "Because Grandfather promised to crown him mayor" },
            { id: "d", text: "Because he marvelled how one tiny seed he pressed into soil had survived setbacks to multiply into shade, blossoms, fruit, and a living habitat for insects and birds" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rakesh experiences quiet awe at having nurtured a tiny seed into a miniature ecosystem hosting a praying mantis, bees, bulbuls, and scarlet minivets.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When Rakesh showed him the cherry seed, Grandfather advised him to wrap it in silk and keep it in his pocket as a lucky charm.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Grandfather told Rakesh: 'Nothing is lucky if you put it away. If you want luck, you must put it to some use—plant it in the earth!'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true ecological and literary insights from 'The Cherry Tree':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Even after a monsoon grass-cutter's scythe sliced the stem, strong roots sent up fresh side shoots" },
            { id: "b", text: "One single cherry tree enriched the garden biodiversity with praying mantises, bees, bulbuls, and minivets" },
            { id: "c", text: "In 'The blooming tree', 'blooming' functions as a finite past-tense main verb" },
            { id: "d", text: "Though its very first cherry tasted sour, Rakesh cherished the tree deeply" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are true; 'blooming' is a present participle adjective modifying 'tree', not a finite main verb (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Harvest Hymn",
      description:
        "Unit 4 (Environment) — Musical celebratory poem by Sarojini Naidu offering gratitude to Surya, Varuna, Prithvi, and the Divine for abundant harvests.",
      htmlContent: `
        <h2>1. Learning Objectives & Poet Context</h2>
        <p>Written by <strong>Sarojini Naidu</strong> ("The Nightingale of India"), <strong>"Harvest Hymn"</strong> is a chorus of joyful Indian villagers—men and women together—lifting golden sheaves, garlands, and brass cymbals in thanksgiving to the natural forces that nurture crops: <strong>Surya</strong> (Sun), <strong>Varuna</strong> (Rain/Water), <strong>Prithvi</strong> (Earth), and the Supreme Creator.</p>

        <h2>2. Voices, Offerings & Imagery</h2>
        <table>
          <thead>
            <tr>
              <th>Element Honoured</th>
              <th>Gift Provided to Crops</th>
              <th>Villagers' Offering</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Lord of the Lotus (Surya)</strong></td>
              <td>Golden sunlight ripening grain</td>
              <td>Garlands of marigold &amp; saffron</td>
            </tr>
            <tr>
              <td><strong>Lord of the Rainbow (Varuna)</strong></td>
              <td>Monsoon rain &amp; gentle dew</td>
              <td>Songs of gratitude with flutes &amp; cymbals</td>
            </tr>
            <tr>
              <td><strong>Queen of the Gourd / Mother Earth (Prithvi)</strong></td>
              <td>Fertile soil cradling every seed</td>
              <td>Fresh sheaves of corn, rice, and fruits</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Craft: Choral Structure & Imagery</span>
          <p>Structured as alternating stanzas sung by <strong>Men's Voices</strong>, <strong>Women's Voices</strong>, and <strong>All</strong>, the poem captures India's harvest festivals (like Pongal, Baisakhi, Makar Sankranti, Onam) in vibrant musical rhythm.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Gratitude Toward Nature</span>
          <p><strong>Question:</strong> Why do the villagers thank the sun, rain, and earth before celebrating their own hard labour?</p>
          <p><strong>Answer:</strong> Farming is a partnership with nature—without sunshine, timely rain, and fertile soil, human toil alone cannot sprout a single seed. Thanksgiving keeps communities humble and respectful toward the environment.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Alliteration & Musicality</span>
          <p><strong>Question:</strong> How does Sarojini Naidu make the poem sound like a festival song?</p>
          <p><strong>Answer:</strong> Through vivid sound words (<em>cymbals, tabors, flutes</em>), rich alliteration, rhythmic refrains (<em>"We bring thee..."</em>), and alternating chorus voices.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Archaic Pronouns in Hymns)</span>
          <p><strong>Prompt:</strong> Explain the older poetic pronouns <em>Thee, Thou, Thy, Thine</em> used in hymns.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Thou</span> = You (subject); <span class="note-formula">Thee</span> = You (object); <span class="note-formula">Thy / Thine</span> = Your / Yours.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember Sarojini Naidu's title: <strong>The Nightingale of India</strong>, famous for lyrical English verse rooted in Indian culture.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who composed the lyrical poem 'Harvest Hymn'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Toru Dutt" },
            { id: "b", text: "Sarojini Naidu" },
            { id: "c", text: "Kamala Das" },
            { id: "d", text: "Ruskin Bond" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sarojini Naidu, celebrated as the Nightingale of India, wrote 'Harvest Hymn'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which natural forces are praised in 'Harvest Hymn' for nourishing the farmers' crops?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Factories and highways" },
            { id: "b", text: "The Sun (Surya), Rain/Water (Varuna), and Mother Earth (Prithvi)" },
            { id: "c", text: "Volcanoes and glaciers" },
            { id: "d", text: "City streetlights" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The hymn offers thanks to sunlight, monsoon rains, and fertile Earth for the golden harvest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In older poetic English used in hymns, 'Thee' and 'Thy' mean 'You' (object) and 'Your' respectively.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. 'Thou' is subject, 'Thee' is object, and 'Thy/Thine' are possessive forms.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL features present in 'Harvest Hymn':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Choral voices of men, women, and the whole community" },
            { id: "b", text: "Offerings of garlands, fruit, sheaves of corn, and music" },
            { id: "c", text: "A mood of reverence, joy, and ecological gratitude" },
            { id: "d", text: "Bitter complaints about farming being useless" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) characterize Naidu's celebratory hymn; there is no bitterness in the poem (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Sarojini Naidu's 'Harvest Hymn', what poetic epithets address Surya (Sun) and Varuna (Rain/Water) respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'Lord of the Mountains' and 'King of Steel'" },
            { id: "b", text: "'Lord of the Lotus' (Surya) and 'Lord of the Rainbow' (Varuna)" },
            { id: "c", text: "'Queen of Oceans' and 'Master of Snow'" },
            { id: "d", text: "'Ruler of Thunderbolts' and 'Spirit of Winds'" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Naidu invokes Surya as 'Lord of the Lotus' (giving golden sunlight) and Varuna as 'Lord of the Rainbow' (bringing rain and gentle dew).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which combination of poetic techniques makes 'Harvest Hymn' sound like an authentic Indian festival song?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Silent prose footnotes and dry statistics" },
            { id: "b", text: "Unrhymed monologue from a single speaker" },
            { id: "c", text: "Alternating chorus voices (Men's, Women's, All), sound words (cymbals, tabors, flutes), alliteration, and rhythmic refrains ('We bring thee...')" },
            { id: "d", text: "Strict scientific equations and medical terminology" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Musical instrumentation, refrains, alliteration, and choral alternation turn the lyric into a communal harvest celebration.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do the villagers in 'Harvest Hymn' offer gratitude to Surya, Varuna, and Prithvi before celebrating their own hard work?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because they did not actually sow or harvest any fields" },
            { id: "b", text: "Because village elders forbade people from singing about crops" },
            { id: "c", text: "Because they wished to stop farming permanently after one season" },
            { id: "d", text: "Because agriculture is a humble partnership with nature—without sunlight, timely rain, and fertile earth, human toil alone cannot sprout a single seed" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Gratitude toward ecological forces reminds communities that prosperity depends on respecting nature's rhythm.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In older poetic English used in hymns, 'Thou' means 'Your' (possessive), while 'Thy' is the subject pronoun meaning 'You'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is the reverse: 'Thou' is the subject pronoun ('You'), 'Thee' is the object pronoun ('You'), and 'Thy/Thine' mean 'Your/Yours'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate cultural and literary facts about Sarojini Naidu's 'Harvest Hymn':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sarojini Naidu was widely known as 'The Nightingale of India'" },
            { id: "b", text: "The poem echoes India's real harvest festivals such as Pongal, Baisakhi, Makar Sankranti, and Onam" },
            { id: "c", text: "The hymn is a sombre funeral dirge mourning a failed monsoon" },
            { id: "d", text: "Mother Earth (Prithvi) is praised for nurturing seeds into corn, rice, and fruit" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are true; 'Harvest Hymn' is a joyful thanksgiving celebration, not a funeral dirge (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Waiting for the Rain",
      description:
        "Unit 4 (Environment) — Touching story by Kamakshi Balasubramanian about Velu, an Indian farmer enduring prolonged drought, learning why nature follows its own patient rhythm.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><strong>"Waiting for the Rain"</strong> by <strong>Kamakshi Balasubramanian</strong> portrays the quiet dignity and anxiety of <strong>Velu</strong>, a hardworking small farmer whose fields lie cracked and parched as monsoon clouds pass without raining. Walking toward a nearby town to find temporary work, Velu encounters a wise elderly woman sitting beneath a dry tree—who reminds him that the earth, like a tired worker, sometimes needs rest before bursting back into green.</p>

        <h2>2. Drought Reality & Emotional Journey</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Velu's Experience</th>
              <th>Symbolic Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Parched Fields</strong></td>
              <td>Soil baked hard; skies clear and merciless; neighbours migrate to town</td>
              <td>Dependence of Indian rain-fed agriculture on monsoons</td>
            </tr>
            <tr>
              <td><strong>Encounter on the Road</strong></td>
              <td>Meets a calm old woman smiling under a dusty shade tree</td>
              <td>Patience and harmony with natural cycles</td>
            </tr>
            <tr>
              <td><strong>The Shift of Perspective</strong></td>
              <td>The woman compares resting soil to resting limbs; cool breeze brings first raindrops!</td>
              <td>Hope returns alongside respect for earth's recovery</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Dignity of the Indian Farmer</span>
          <p>Unlike city dwellers who view rain merely as traffic inconvenience, farmers look at every dark cloud with prayer and hope—because their family's livelihood and the nation's food rest on each drop.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Velu Felt Restless</span>
          <p><strong>Question:</strong> Why couldn't Velu sit idle at home waiting for the rain like some neighbours?</p>
          <p><strong>Answer:</strong> Velu loved working the soil and felt anxious watching his cracked fields turn barren; he set off to look for work and understand why the skies stayed empty.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — The Old Woman's Analogy</span>
          <p><strong>Question:</strong> How did the elderly woman help Velu see the dry spell differently?</p>
          <p><strong>Answer:</strong> She reminded him that just as humans need rest after seasons of hard labour, the earth too rests briefly before yielding fresh crops—urging patience rather than despair.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Phrasal Verbs & Adjectives)</span>
          <p><strong>Prompt:</strong> Replace the underlined phrase with a vivid single word: <em>The land had become <u>completely dry and cracked due to lack of water</u>.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">parched</span> / <span class="note-formula">arid</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Connect this story with <em>Harvest Hymn</em>: together they show both sides of agricultural life—anxious waiting for rain and joyful thanksgiving at harvest!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who is the central farmer character in Kamakshi Balasubramanian's 'Waiting for the Rain'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rakesh" },
            { id: "b", text: "Velu" },
            { id: "c", text: "Anand" },
            { id: "d", text: "Suraj" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Velu is the hardworking farmer anxious over failing rains and cracked fields.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What wise comparison did the elderly woman offer Velu about the dry, unplanted earth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "That farming should be abandoned forever" },
            { id: "b", text: "That like a tired worker, the land too sometimes rests before yielding again" },
            { id: "c", text: "That rivers never return after summer" },
            { id: "d", text: "That rain only falls in big cities" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "She comforted Velu by comparing the fallow dry earth to a tired body taking a brief rest before renewing its energy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the story, Velu eagerly welcomes drought because he dislikes working in the fields.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Velu deeply loves farming and feels anxious seeing his land parched and idle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL themes explored in 'Waiting for the Rain':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The anxiety and resilience of small rain-fed farmers" },
            { id: "b", text: "Patience and respect for nature's seasonal rhythms" },
            { id: "c", text: "Hope returning with the first cool monsoon breeze and raindrops" },
            { id: "d", text: "Mocking traditional agricultural wisdom" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) capture the story's compassion and ecological insight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Velu set out walking toward the nearby town during the prolonged drought in 'Waiting for the Rain'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To open a luxury restaurant in the city" },
            { id: "b", text: "Because he could not sit idle watching his cracked fields lie barren and wanted to look for temporary work" },
            { id: "c", text: "To visit an amusement park with friends" },
            { id: "d", text: "Because his family ordered him never to farm again" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Velu loved working the soil and felt deeply restless watching clouds pass without rain, prompting him to seek temporary work in town.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the single most accurate word to replace the underlined phrase: 'The farmland had become completely dry and cracked due to lack of water.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "waterlogged" },
            { id: "b", text: "abundant" },
            { id: "c", text: "parched" },
            { id: "d", text: "lush" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Parched' (or 'arid') precisely describes soil dried and cracked from severe drought.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Unlike city dwellers who often view rain merely as traffic inconvenience, Velu watches every dark cloud with prayer and deep longing. Reason (R): For small rain-fed farmers, timely monsoon drops sustain both their family's livelihood and the nation's food supply.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is not the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The story contrasts urban annoyance at rain with the quiet dignity and life-or-death dependence of small Indian farmers on the monsoon.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "At the end of 'Waiting for the Rain', the sky stays completely cloudless and Velu sells his farm permanently.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. After the wise woman's comforting words, a cool breeze brings the first welcome raindrops and restores Velu's hope.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true insights connecting 'Waiting for the Rain' with Unit 4 (Environment):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kamakshi Balasubramanian honours the quiet dignity and perseverance of Indian farmers" },
            { id: "b", text: "The elderly woman resting beneath a dusty tree compares resting soil to resting limbs after labour" },
            { id: "c", text: "The elderly woman advises Velu to chop down every shade tree on his road" },
            { id: "d", text: "Paired with 'Harvest Hymn', the story presents both anxious waiting for rain and joyful harvest gratitude" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are true; the old woman teaches patience and harmony with nature, never destroying shade trees (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Feathered Friend",
      description:
        "Unit 5 (Science and Curiosity) — Classic science-fiction story by Arthur C. Clarke aboard a space station where Claribel the canary saves the crew from silent air-purifier failure.",
      htmlContent: `
        <h2>1. Learning Objectives & Sci-Fi Context</h2>
        <p>Written by legendary sci-fi author <strong>Arthur C. Clarke</strong>, <strong>"Feathered Friend"</strong> launches Unit 5, <em>Science and Curiosity</em>. Aboard an orbital space station, technician <strong>Sven Olsen</strong> secretly brings a tiny yellow canary named <strong>Claribel</strong> as a pet. Even though space regulations ban pets, Claribel adapts effortlessly to zero-gravity flight—and one morning saves every astronaut's life when high-tech electronic air alarms fail!</p>

        <h2>2. Science Fact Behind the Fiction</h2>
        <table>
          <thead>
            <tr>
              <th>Scientific Concept</th>
              <th>How It Appears in Story</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Microgravity (Zero-G)</strong></td>
              <td>Claribel folds her wings and glides effortlessly through station air without tiring</td>
            </tr>
            <tr>
              <td><strong>"Canary in a Coal Mine"</strong></td>
              <td>Historically, miners carried canaries underground because birds' rapid metabolism reacts faster to toxic gas (CO/low <span class="note-formula">O<sub>2</sub></span>) than humans</td>
            </tr>
            <tr>
              <td><strong>Redundancy in Engineering</strong></td>
              <td>A single frozen valve disabled the electronic alarm—proving living nature can back up complex machinery</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How Claribel Saved the Crew</span>
          <p>When the narrator wakes with a splitting headache and finds Claribel unconscious, reviving her with an oxygen bottle restores her chirp—alerting the crew to check the air scrubber before lethal suffocation strikes!</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why No One Reported Claribel</span>
          <p><strong>Question:</strong> Why did the space station crew hide Claribel instead of sending her back to Earth?</p>
          <p><strong>Answer:</strong> Life aboard a cramped orbital station was lonely and mechanical; Claribel's cheerful singing and graceful zero-gravity loops boosted everyone's morale—and she weighed almost nothing!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — High Tech vs Living Instinct</span>
          <p><strong>Question:</strong> Why didn't the half-million-dollar alarm warn the astronauts?</p>
          <p><strong>Answer:</strong> An eclipse froze part of the air purifier, and a single hidden circuit failure left the secondary alarm silent—showing why even advanced systems need biological/backup checks.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Adverb Clauses of Time)</span>
          <p><strong>Prompt:</strong> Identify the time clause in: <em>"When Claribel fainted again, we suddenly realized the air was contaminated."</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">When Claribel fainted again</span> (subordinate adverb clause of time modifying <em>realized</em>).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Know the historical idiom <strong>"a canary in a coal mine"</strong>—an early warning signal of invisible danger!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What kind of bird was Claribel in Arthur C. Clarke's 'Feathered Friend'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A parrot" },
            { id: "b", text: "A yellow canary" },
            { id: "c", text: "A pigeon" },
            { id: "d", text: "An eagle" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sven Olsen brought a tiny yellow canary named Claribel onto the space station.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Claribel unintentionally save the space station crew from suffocation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She repaired the broken circuit with her beak" },
            { id: "b", text: "She fainted from contaminated air before humans noticed, alerting them to check the frozen purifier" },
            { id: "c", text: "She flew back to Earth for help" },
            { id: "d", text: "She pecked the captain's helmet" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Like a canary in a coal mine, Claribel collapsed due to rising toxic gases/low oxygen while the electronic alarm failed, prompting the crew to discover the frozen purifier.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In zero gravity aboard the space station, Claribel struggled terribly and could not fly at all.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Claribel adapted effortlessly, hovering and looping smoothly in weightlessness with minimal effort.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about 'Feathered Friend':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is a science-fiction story by Arthur C. Clarke" },
            { id: "b", text: "Sven Olsen smuggled Claribel aboard despite rules against pets" },
            { id: "c", text: "An oxygen bottle temporarily revived Claribel before the real air fault was fixed" },
            { id: "d", text: "Electronic machines proved 100% infallible without needing backup" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) happen in the story; the failure of the expensive alarm showed technology isn't infallible (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the historical idiom 'a canary in a coal mine'—which inspired Claribel's life-saving role—mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A decorative birdcage hung inside luxury hotels" },
            { id: "b", text: "An early warning signal of invisible danger, since birds react faster to toxic gases than humans" },
            { id: "c", text: "A tool for digging coal underground" },
            { id: "d", text: "A radio code for turning off station lights" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Historically, miners carried canaries into tunnels because a bird's rapid metabolism reacts quickly to carbon monoxide or low oxygen, giving early warning.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify the subordinate clause and its function in: 'When Claribel fainted again, we suddenly realized the air was contaminated.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'the air was contaminated' — adjective clause modifying 'Claribel'" },
            { id: "b", text: "'we suddenly realized' — prepositional phrase" },
            { id: "c", text: "'When Claribel fainted again' — adverb clause of time modifying 'realized'" },
            { id: "d", text: "'When Claribel' — gerund phrase acting as object" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Introduced by subordinating conjunction 'When', 'When Claribel fainted again' answers 'when did we realize?', making it an adverb clause of time.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What technical fault disabled the space station's half-million-dollar alarm system in 'Feathered Friend', and what engineering lesson does it illustrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Claribel chewed through the alarm wire; pets should never travel" },
            { id: "b", text: "The crew forgot to pay their electricity bill; solar panels are weak" },
            { id: "c", text: "The station ran out of fuel completely; astronauts need bigger rockets" },
            { id: "d", text: "An eclipse froze part of the air purifier while a hidden single-circuit fault silenced the alarm—proving complex engineering benefits from independent backups" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Even expensive automated electronics can fail due to unanticipated edge cases (an eclipse freeze + circuit fault), highlighting the value of redundancy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Space station rules officially encouraged pets, which is why Sven Olsen openly registered Claribel on the crew manifest.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Regulations banned pets aboard the station, so Sven smuggled Claribel in secretly and the crew kept her hidden because she cheered everyone up.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true scientific and narrative details from Arthur C. Clarke's 'Feathered Friend':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Claribel folded her wings and glided gracefully in microgravity without getting exhausted" },
            { id: "b", text: "The narrator woke up with a splitting headache before noticing Claribel unconscious" },
            { id: "c", text: "Claribel's massive body weight threatened to drag the orbital station down to Earth" },
            { id: "d", text: "Claribel's cheerful singing boosted crew morale in the lonely, mechanical orbital station" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are true; Claribel weighed almost nothing, which was another reason her secret presence caused no weight issue (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Magnifying Glass",
      description:
        "Unit 5 (Science and Curiosity) — Wondrous lyric poem by Walter de la Mare celebrating how a simple convex lens reveals whole hidden universes in moss, dew, and insects.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><strong>"Magnifying Glass"</strong> by English poet <strong>Walter de la Mare</strong> bridges poetry and optics! Through a simple handheld magnifying glass (a convex lens), an ordinary patch of moss transforms into a dense forest, a tiny drop of water shines like a crystal sphere, and a fly's wing gleams like stained glass—proving that scientific curiosity turns everyday corners into magic.</p>

        <h2>2. Ordinary vs Magnified World</h2>
        <table>
          <thead>
            <tr>
              <th>Everyday Object</th>
              <th>Appearance Under the Lens</th>
              <th>Poetic Device</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tiny patch of moss</td>
              <td>Towering miniature jungle / forest of spires</td>
              <td><strong>Metaphor</strong></td>
            </tr>
            <tr>
              <td>Dewdrop / raindrop</td>
              <td>Sparkling jewel / tiny luminous universe</td>
              <td><strong>Simile &amp; Visual Imagery</strong></td>
            </tr>
            <tr>
              <td>Spider / Beetle / Chalk grain</td>
              <td>Intricate scales, faceted eyes, and crystal architecture</td>
              <td>Sensory wonder &amp; curiosity</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Science Link: How a Magnifying Glass Works</span>
          <p>A magnifying glass is a <strong>convex lens</strong> (thicker at the centre). When held closer than its focal length to an object, it bends light rays to create a <strong>virtual, upright, magnified image</strong> for your eye!</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Shifting Scale of Wonder</span>
          <p><strong>Question:</strong> Why does the poet feel he needs no expensive telescope or fairy tale to witness magic?</p>
          <p><strong>Answer:</strong> With just a simple pocket magnifying glass, a child can discover astonishing beauty, symmetry, and miniature wildlife right in a square inch of backyard garden.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Connecting Poetry & Observation</span>
          <p><strong>Question:</strong> What habit do both great poets and great scientists share, as shown in this poem?</p>
          <p><strong>Answer:</strong> Paying close, patient attention to details most people walk past without noticing!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Compound Adjectives)</span>
          <p><strong>Prompt:</strong> Form vivid compound adjectives like <em>jewel-bright</em> or <em>crystal-clear</em> to describe what you see under a lens.</p>
          <p><strong>Solution:</strong> <span class="note-formula">needle-sharp</span> thorns, <span class="note-formula">emerald-green</span> moss, <span class="note-formula">silver-winged</span> fly.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember: a magnifying glass uses a <strong>convex lens</strong> (converging lens), not a concave mirror!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What optical instrument inspires wonder and reveals miniature worlds in Walter de la Mare's poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A periscope" },
            { id: "b", text: "A magnifying glass (convex lens)" },
            { id: "c", text: "A kaleidoscope" },
            { id: "d", text: "A radar dish" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The poem celebrates how a simple handheld magnifying glass uncovers astonishing detail in tiny natural objects.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statement best captures the main theme of 'Magnifying Glass'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Small ordinary things contain extraordinary hidden beauty when observed closely" },
            { id: "b", text: "Only giant planets are worth studying" },
            { id: "c", text: "Insects should always be feared" },
            { id: "d", text: "Glass tools ruin imagination" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Closer observation reveals marvels inside moss, drops of water, and tiny creatures.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In optics, a magnifying glass is made using a convex lens held close to the object.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. A convex lens held within its focal length produces an enlarged, upright virtual image.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL elements celebrated in 'Magnifying Glass':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tiny patches of moss appearing like miniature forests" },
            { id: "b", text: "Scientific curiosity paired with poetic imagination" },
            { id: "c", text: "Discovering wonder in droplets, insects, and blades of grass" },
            { id: "d", text: "Needing a rocket to see anything interesting" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) highlight backyard micro-discovery; no rocket is needed (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Walter de la Mare's poem 'Magnifying Glass', what do an ordinary patch of moss and a tiny dewdrop transform into beneath the lens?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A barren desert and a lump of coal" },
            { id: "b", text: "A towering miniature forest/jungle and a sparkling crystal jewel or tiny universe" },
            { id: "c", text: "A brick wall and a metal coin" },
            { id: "d", text: "An empty mirror and a dark shadow" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Through metaphor and visual imagery, moss becomes a jungle of spires and a single drop of water gleams like a luminous world.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which set consists entirely of vivid compound adjectives well suited to describing magnified scenes in 'Magnifying Glass'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "quickly, silently, softly" },
            { id: "b", text: "moss, beetle, droplet" },
            { id: "c", text: "jewel-bright, crystal-clear, emerald-green, silver-winged" },
            { id: "d", text: "under, beside, through" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Hyphenated compound adjectives like 'jewel-bright', 'crystal-clear', 'emerald-green', and 'silver-winged' compress rich sensory detail into single modifiers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Holding a pocket magnifying glass closer than its focal length to an insect's wing shows the eye an upright, enlarged image. Reason (R): A convex (converging) lens bends light rays from a nearby object inside its focal length to produce a virtual, erect, magnified image.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is not the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Poetry and physics unite here: a convex lens held within its focal length produces the enlarged upright virtual image celebrated in the poem.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Walter de la Mare insists that true natural magic can only be glimpsed through expensive astronomical observatories, never in a backyard garden.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The poem celebrates how a simple handheld magnifying glass reveals astonishing beauty right in a square inch of backyard grass and moss.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true literary and scientific points connecting poetry and optics in 'Magnifying Glass':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Great poets and great scientists both practice close, patient observation of details others overlook" },
            { id: "b", text: "A magnifying glass uses a convex lens that is thicker at the centre than at its edges" },
            { id: "c", text: "A magnifying glass relies on a diverging concave mirror to shrink images" },
            { id: "d", text: "Under magnification, a fly's wing gleams like stained glass with intricate scales" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are true; a magnifying glass is a converging convex lens, NOT a concave mirror (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Bibha Chowdhuri: The Beam of Light That Lit the Path for Women in Indian Science",
      description:
        "Unit 5 (Science and Curiosity) — Inspiring biography of pioneering Indian particle physicist Dr. Bibha Chowdhuri, who discovered pi-mesons using photographic plates in Darjeeling.",
      htmlContent: `
        <h2>1. Learning Objectives & Scientific Legacy</h2>
        <p>Before particle accelerators existed, a brilliant young woman physicist from Kolkata—<strong>Dr. Bibha Chowdhuri</strong> (1913–1991)—trekked high into the misty Himalayas (Sandakphu &amp; Darjeeling) in the 1940s with her mentor <strong>D.M. Bose</strong> to capture invisible subatomic <strong>cosmic rays</strong> on special photographic emulsions. She was the first Indian woman to earn a PhD in physics from Manchester University (under Nobel Laureate Patrick Blackett), discovered <strong>muons / pi-mesons</strong>, and later had a star (<strong>HD 86081 — "Bibha"</strong>) named in her honour by the International Astronomical Union!</p>

        <h2>2. Milestones of Dr. Bibha Chowdhuri</h2>
        <table>
          <thead>
            <tr>
              <th>Milestone</th>
              <th>Scientific / Historical Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Cosmic-Ray Experiments (1940–42)</strong></td>
              <td>Used Ilford halftone photographic plates at Darjeeling &amp; Sandakphu; measured meson masses accurately</td>
            </tr>
            <tr>
              <td><strong>Manchester PhD (1945–49)</strong></td>
              <td>Researched extensive air showers under Patrick Blackett; joined <strong>TIFR</strong> (invited by Homi Bhabha) &amp; <strong>PRL</strong> (Vikram Sarabhai)</td>
            </tr>
            <tr>
              <td><strong>Kolar Gold Fields (KGF)</strong></td>
              <td>Conducted deep-underground high-energy muon &amp; neutrino experiments in India</td>
            </tr>
            <tr>
              <td><strong>Star 'Bibha' (2019)</strong></td>
              <td>IAU named yellow-white dwarf star HD 86081 "Bibha" ("beam of light") in her honour!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Bibha Chowdhuri's Story Matters Today</span>
          <p>Despite overcoming wartime shortages (lack of thick photographic emulsions that delayed Nobel recognition) and working quietly without seeking fame, Bibha Chowdhuri opened doors for generations of Indian women in physics, TIFR, PRL, and space research.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — How She Detected Invisible Particles</span>
          <p><strong>Question:</strong> Why did Bibha Chowdhuri climb high mountains in Darjeeling to expose photographic plates?</p>
          <p><strong>Answer:</strong> Primary <strong>cosmic rays</strong> from outer space interact strongly high in Earth's atmosphere; mountain altitudes let researchers record fresh subatomic particle tracks on sensitive emulsions before they decay.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Meaning of 'Bibha'</span>
          <p><strong>Question:</strong> Why is the IAU star name <em>"Bibha"</em> symbolically fitting for Dr. Chowdhuri?</p>
          <p><strong>Answer:</strong> In Bengali/Sanskrit, <em>Bibha</em> means <strong>"beam of light"</strong>—perfectly reflecting both her cosmic-ray discoveries and the path she illuminated for Indian women in STEM.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Grammar (Biographical Time Connectors)</span>
          <p><strong>Prompt:</strong> Combine smoothly: <em>She earned her doctorate in Manchester. She returned to India to join TIFR.</em></p>
          <p><strong>Solution:</strong> <span class="note-formula">After earning her doctorate in Manchester, she returned to India to join TIFR.</span></p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember her key research institutes: <strong>Bose Institute (Kolkata)</strong>, <strong>University of Manchester</strong>, <strong>TIFR (Mumbai)</strong>, and <strong>PRL (Ahmedabad)</strong>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Bibha Chowdhuri — Women in Indian Science Revision Card",
          description: "Quick facts on her cosmic-ray research, TIFR/PRL contributions, and Star Bibha.",
          htmlContent: `
            <h2>Bibha Chowdhuri Quick Card</h2>
            <ul>
              <li><strong>Field:</strong> High-energy cosmic-ray &amp; particle physics (mesons).</li>
              <li><strong>Collaborators/Mentors:</strong> D.M. Bose, Patrick Blackett, Homi J. Bhabha, Vikram Sarabhai.</li>
              <li><strong>Star Named After Her:</strong> HD 86081 (<em>Bibha</em>, meaning "beam of light").</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which branch of physics did Dr. Bibha Chowdhuri pioneer in India using photographic plates in the Himalayas?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Marine biology" },
            { id: "b", text: "Cosmic rays and subatomic particle physics (mesons)" },
            { id: "c", text: "Agricultural soil chemistry" },
            { id: "d", text: "Steam engine metallurgy" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Working with D.M. Bose at high altitudes in Darjeeling, Bibha Chowdhuri studied cosmic rays and identified pi-mesons.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 2019, what cosmic honour did the International Astronomical Union (IAU) bestow in memory of Dr. Bibha Chowdhuri?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Named star HD 86081 'Bibha', meaning 'beam of light'" },
            { id: "b", text: "Named Jupiter's moon after her" },
            { id: "c", text: "Built a telescope on Mars" },
            { id: "d", text: "Renamed the Milky Way" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The IAU named yellow-white dwarf star HD 86081 'Bibha' ('beam of light') alongside its exoplanet 'Santamasa'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Dr. Bibha Chowdhuri worked closely at premier Indian research institutions founded by Homi Bhabha (TIFR) and Vikram Sarabhai (PRL).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Homi Bhabha recruited her to TIFR as its first woman researcher, and she later worked at PRL under Vikram Sarabhai.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Dr. Bibha Chowdhuri's inspiring career:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "She conducted high-altitude cosmic-ray experiments in Darjeeling and Sandakphu" },
            { id: "b", text: "She earned her PhD in physics from the University of Manchester" },
            { id: "c", text: "She paved the way for future generations of Indian women scientists" },
            { id: "d", text: "She discouraged girls from studying physics and mathematics" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) accurately honour her life and achievements.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Working with her mentor D.M. Bose in the 1940s, what detector technique did Dr. Bibha Chowdhuri use at Sandakphu and Darjeeling to capture subatomic cosmic-ray tracks?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Giant superconducting particle colliders" },
            { id: "b", text: "Special Ilford halftone photographic emulsions (plates) exposed at high mountain altitudes" },
            { id: "c", text: "Submarine sonar arrays" },
            { id: "d", text: "Infrared space telescopes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Long before modern particle accelerators existed, Bibha Chowdhuri and D.M. Bose used sensitive photographic emulsion plates to record tracks of mesons.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Combine the biographical sentences smoothly using an accurate time connector: 'She earned her doctorate in Manchester. She returned to India to join TIFR.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Before earning her doctorate in Manchester, she returned to India to join TIFR." },
            { id: "b", text: "Unless earning her doctorate in Manchester, she returned to India to join TIFR." },
            { id: "c", text: "After earning her doctorate in Manchester, she returned to India to join TIFR." },
            { id: "d", text: "Although earning her doctorate in Manchester, she returned to India to join TIFR." },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'After earning her doctorate in Manchester...' preserves the exact chronological sequence of her Manchester PhD (1945–49) followed by TIFR.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Dr. Bibha Chowdhuri trek to high Himalayan peaks like Sandakphu to expose photographic plates, and what wartime hurdle delayed global recognition of her meson discovery?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mountain tops have stronger gravity; she misplaced her notebooks on a train" },
            { id: "b", text: "Cosmic rays only strike India during summer; electricity failed in Kolkata" },
            { id: "c", text: "Photographic plates freeze at sea level; she refused to publish in English" },
            { id: "d", text: "Primary cosmic rays interact high in the atmosphere so mountain altitudes capture fresh tracks before decay; wartime shortages blocked access to thicker, more sensitive emulsions" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Higher altitudes maximize cosmic-ray track density before particles decay, while WWII supply shortages prevented obtaining thicker emulsions needed for even sharper measurements.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Under Nobel Laureate Patrick Blackett at Manchester, Dr. Bibha Chowdhuri researched extensive air showers, and later conducted deep-underground muon and neutrino experiments at the Kolar Gold Fields (KGF).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. From Himalayan peaks to Manchester and the deep underground Kolar Gold Fields, she contributed across frontiers of particle physics.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate milestones of Dr. Bibha Chowdhuri's life and legacy:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In Bengali and Sanskrit, 'Bibha' means 'beam of light', symbolizing both cosmic rays and her trailblazing path for women" },
            { id: "b", text: "She was the first Indian woman to earn a PhD in physics from Manchester University" },
            { id: "c", text: "She refused to collaborate with Bose Institute, TIFR, or PRL throughout her career" },
            { id: "d", text: "In 2019, the International Astronomical Union named yellow-white dwarf star HD 86081 'Bibha' in her honour" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (d) are true historical milestones; she researched at Bose Institute (Kolkata), TIFR (Mumbai), and PRL (Ahmedabad) (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
