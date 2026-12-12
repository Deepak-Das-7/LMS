import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS4_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Santoor (NCERT Class 4) — Stories, poems, road safety, Louis Braille, traditional Indian sports, travelogues, and structured English grammar across all 12 chapters.",
  books: [
    {
      title: "Class 4 Santoor — Complete English Grammar, Reading & Vocabulary Handbook",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable PDF guide summarizing all 12 chapters of Class 4 Santoor, word meanings, parts of speech, tenses, degrees of comparison, punctuation, and comprehension tips.",
      fileName: "class4-santoor-english-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Units 1 & 2: My Land & My Beautiful World (Ch. 1 - 6)",
          lines: [
            "1. Together We Can: Teamwork, unity, subject-verb agreement, rhyming couplets.",
            "2. The Tinkling Bells: Honesty, kindness, sound words (onomatopoeia), singular/plural.",
            "3. Be Smart, Be Safe: Traffic lights, zebra crossing, helmet & seatbelt safety, imperative sentences.",
            "4. One Thing at a Time: Focus & time management, adverbs of manner, rhyming schemes.",
            "5. The Old Stag: Aesop/Jataka wisdom on gratitude & caring for the old, collective nouns (herd of deer).",
            "6. Braille: Louis Braille's raised 6-dot tactile script helping visually impaired readers, biographies.",
          ],
        },
        {
          heading: "Units 3 & 4: Fun with Games & Up High (Ch. 7 - 12)",
          lines: [
            "7. Fit Body, Fit Mind, Fit Nation: Fitness, yoga, balanced routine, degrees of adjectives (fit, fitter, fittest).",
            "8. The Lagori Champions: Traditional seven-stones game, sportsmanship, past continuous tense.",
            "9. Hekko: Traditional Naga folk game of Nagaland (human chain vs tiger), teamwork & heritage.",
            "10. The Swing: R. L. Stevenson's joyful poem of flying high on a swing, prepositions of movement.",
            "11. A Journey to the Magical Mountains: Himalayan trek, nature appreciation, descriptive adjectives.",
            "12. Maheshwar: Historic town on the Narmada River, Rani Ahilyabai Holkar, Maheshwari weaves.",
          ],
        },
        {
          heading: "Core Class 4 Grammar Reference",
          lines: [
            "Parts of Speech: Noun, Pronoun, Verb, Adjective, Adverb (-ly words like neatly, safely), Preposition.",
            "Tenses: Simple Present (daily habits), Simple Past (walked, wrote), Future (will travel).",
            "Degrees of Comparison: Positive (tall), Comparative (taller), Superlative (tallest).",
            "Collective Nouns: A herd of deer, a flock of birds, a team of players, a bunch of keys.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 4 English — Santoor Units 1 & 2 Assessment (Ch. 1–6)",
      description:
        "Comprehensive test covering Together We Can, The Tinkling Bells, Be Smart Be Safe, One Thing at a Time, The Old Stag, and Braille.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Together We Can",
        "The Tinkling Bells",
        "Be Smart, Be Safe",
        "One Thing at a Time",
        "The Old Stag",
        "Braille",
      ],
    },
    {
      title: "Class 4 English — Santoor Units 3 & 4 Assessment (Ch. 7–12)",
      description:
        "Comprehensive test covering Fit Body Fit Mind Fit Nation, The Lagori Champions, Hekko, The Swing, A Journey to the Magical Mountains, and Maheshwar.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Fit Body, Fit Mind, Fit Nation",
        "The Lagori Champions",
        "Hekko",
        "The Swing",
        "A Journey to the Magical Mountains",
        "Maheshwar",
      ],
    },
  ],
  chapters: [
    {
      title: "Together We Can",
      description:
        "Unit 1 – My Land. Uplifting poem about teamwork, standing united, and accomplishing big goals together.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><em>Together We Can</em> opens Class 4 <em>Santoor</em> with a spirited message: a single stick snaps easily, a single raindrop disappears—but when friends stand shoulder to shoulder, share ideas, and encourage one another, even giant challenges become possible!</p>
        <ul>
          <li>Understand the power of <strong>cooperation, empathy, and teamwork</strong>.</li>
          <li>Master <strong>pronoun-verb agreement</strong> (<em>we are, they can, he works</em>).</li>
          <li>Spot <strong>rhyming pairs</strong> and <strong>synonyms</strong> (same-meaning words).</li>
        </ul>

        <h2>2. Vocabulary & Synonyms Table</h2>
        <table>
          <thead>
            <tr>
              <th>Word</th>
              <th>Meaning</th>
              <th>Synonym (Similar Word)</th>
              <th>Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">United</span></td>
              <td>Joined together as one</td>
              <td>Together / Combined</td>
              <td>United friends win every relay race.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Achieve</span></td>
              <td>Succeed in doing something</td>
              <td>Accomplish / Reach</td>
              <td>Together we can achieve great things.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Encourage</span></td>
              <td>Give hope and confidence</td>
              <td>Support / Cheer</td>
              <td>Good teammates encourage each other.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Obstacle</span></td>
              <td>Something blocking the way</td>
              <td>Hurdle / Difficulty</td>
              <td>Teamwork helps cross any obstacle.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Spotlight — Subject-Verb Agreement</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Matching Subject with Verb</span>
          <ul>
            <li>Singular (<strong>He / She / It / One friend</strong>): takes verb with <strong>-s</strong> or <strong>is / has</strong> &rarr; <em>She <strong>helps</strong> her partner.</em></li>
            <li>Plural (<strong>We / They / Friends</strong>): takes base verb or <strong>are / have</strong> &rarr; <em>We <strong>help</strong> each other.</em></li>
          </ul>
        </div>

        <h2>4. Solved Textual & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Poem Comprehension</span>
          <p><strong>Question:</strong> Why can a team solve a hard problem faster than one person working alone?</p>
          <p><strong>Solution:</strong> Each member brings different ideas and skills, and sharing the workload prevents anyone from getting tired or stuck.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Choose 'is' or 'are' / 'has' or 'have'</span>
          <p><strong>Question:</strong> (a) Together we ____ stronger. (b) Meera ____ a bright idea. (c) The students ____ planted ten saplings.</p>
          <p><strong>Solution:</strong> (a) <strong>are</strong> (with 'we'), (b) <strong>has</strong> (one person), (c) <strong>have</strong> (plural 'students').</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Real-Life Teamwork</span>
          <p><strong>Question:</strong> Give two examples where teamwork is essential in school.</p>
          <p><strong>Solution:</strong> 1. Decorating the classroom bulletin board together. 2. Playing team sports like kho-kho, cricket, or lagori.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for 'We' and 'You'!</span>
          <p>Even when speaking to one person, <strong>you</strong> always uses <strong>are / have</strong> (never <em>you is</em>): say <em>"You are a great teammate"</em> and <em>"We are ready"</em>.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the central message of the poem 'Together We Can'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Competing unfairly to beat classmates" },
            { id: "b", text: "Cooperation and teamwork help us achieve big goals" },
            { id: "c", text: "Refusing to share ideas with friends" },
            { id: "d", text: "Working completely alone always" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem highlights unity, cooperation, and encouraging one another.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the grammatically correct sentence:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "We is painting a wall together." },
            { id: "b", text: "We are painting a wall together." },
            { id: "c", text: "We has painting a wall together." },
            { id: "d", text: "We am painting a wall together." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The plural pronoun 'We' pairs with 'are'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'Achieve' and 'accomplish' are synonyms (words with similar meanings).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Both 'achieve' and 'accomplish' mean succeeding in completing a goal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits of a good team member:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Listening to others' ideas" },
            { id: "b", text: "Helping a friend who is struggling" },
            { id: "c", text: "Sharing credit fairly" },
            { id: "d", text: "Blaming others when things go wrong" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Good teammates listen, help, and share credit; blaming others breaks teamwork.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is a synonym (similar-meaning word) for 'encourage'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Support" },
            { id: "b", text: "Discourage" },
            { id: "c", text: "Obstacle" },
            { id: "d", text: "Ignore" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "To encourage someone means to support or cheer them on with hope and confidence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct verb to complete the sentence: 'Meera ____ a bright idea for our class wall.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "have" },
            { id: "b", text: "has" },
            { id: "c", text: "are" },
            { id: "d", text: "were" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Meera' is a singular noun, so it takes the singular verb 'has'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which vocabulary word from the chapter completes this sentence: 'Teamwork helps friends cross every ____ on their path'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "obstacle" },
            { id: "b", text: "synonym" },
            { id: "c", text: "pronoun" },
            { id: "d", text: "couplet" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An obstacle is a hurdle or difficulty blocking the way, which teamwork helps overcome.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Even when speaking to just one person, the pronoun 'you' always takes 'are' or 'have' (never 'you is').",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! In English grammar, 'you' always pairs with plural verb forms like 'you are' and 'you have'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sentences that show correct subject-verb agreement:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "She helps her partner." },
            { id: "b", text: "The students have planted ten saplings." },
            { id: "c", text: "You are a great teammate." },
            { id: "d", text: "Together we is stronger." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'She helps', 'students have', and 'You are' are grammatically correct; 'we' must pair with 'are', not 'is'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Tinkling Bells",
      description:
        "Unit 1 – My Land. Story about Chinna, small bells for his goat/pet, honesty, and caring for others.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><em>The Tinkling Bells</em> tells the sweet story of <strong>Chinna</strong>, who loves the gentle <em>tinkle-tinkle</em> sound of little brass bells. When Chinna gets extra change by mistake—or buys tinkling bells and realizes the value of truth and care—the story reminds us how honesty makes our heart light and joyful.</p>
        <ul>
          <li>Appreciate <strong>honesty, truthfulness, and caring for animals</strong>.</li>
          <li>Recognize <strong>sound words (onomatopoeia)</strong> like <em>tinkling, ringing, rustling, chirping</em>.</li>
          <li>Practice using <strong>apostrophe for possession</strong> (<em>Chinna's bells, goat's neck</em>).</li>
        </ul>

        <h2>2. Sound Words & Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Sound Word</th>
              <th>What Makes This Sound?</th>
              <th>Example Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Tinkling</span></td>
              <td>Tiny brass/glass bells</td>
              <td>The tinkling bells jingled as the kid ran.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Rustling</span></td>
              <td>Dry leaves moving in breeze</td>
              <td>Leaves made a soft rustling sound.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Chirping</span></td>
              <td>Little sparrows / birds</td>
              <td>Birds were chirping on the neem branch.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Pattering</span></td>
              <td>Raindrops on roof or tiny feet</td>
              <td>We heard rain pattering outside.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus — Possessive Apostrophe (’s)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Showing Ownership with ’s</span>
          <p>To show that something belongs to a person or animal, add <span class="note-formula">’s</span>: <strong>Chinna’s</strong> pocket, <strong>grandfather’s</strong> smile, <strong>the shopkeeper’s</strong> counter.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Moral & Character Reflection</span>
          <p><strong>Question:</strong> Why did returning extra money or speaking the truth make Chinna feel proud?</p>
          <p><strong>Solution:</strong> Honesty builds trust with elders and shopkeepers, and it gives a clean, happy conscience—no secret fear of getting caught!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Using Sound Words</span>
          <p><strong>Question:</strong> Match the sound: (a) Bees ____ (b) Bells ____ (c) Thunder ____.</p>
          <p><strong>Solution:</strong> (a) <strong>buzz</strong>, (b) <strong>tinkle / jingle</strong>, (c) <strong>rumbles / roars</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Rewrite Using Apostrophe (’s)</span>
          <p><strong>Question:</strong> Rewrite: <em>"the bells belonging to Chinna"</em> and <em>"the shop belonging to Chacha"</em>.</p>
          <p><strong>Solution:</strong> <strong>Chinna’s bells</strong>; <strong>Chacha’s shop</strong>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Plural '-s' vs Possessive '’s'</span>
          <p>Two bells = <strong>bells</strong> (no apostrophe!). Something belonging to one bell (like the sound of a bell) = <strong>bell’s</strong> sound.</p>
        </div>
      `,
      questions: [
        {
          text: "Which word describes the light, pleasant ringing sound made by small bells?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Roaring" },
            { id: "b", text: "Tinkling" },
            { id: "c", text: "Growling" },
            { id: "d", text: "Thundering" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Small bells make a gentle 'tinkling' sound.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How do we correctly show that the bag belongs to Chinna?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chinnas bag" },
            { id: "b", text: "Chinna’s bag" },
            { id: "c", text: "Chinna bags" },
            { id: "d", text: "Chinna’ bag’s" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Add apostrophe + s ('s) to a singular noun to show possession: Chinna’s bag.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In English, 'two bells' needs an apostrophe like 'two bell’s'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Simple plurals like 'two bells' never take an apostrophe; apostrophes show ownership or contractions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sound words (onomatopoeia):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tinkle" },
            { id: "b", text: "Buzz" },
            { id: "c", text: "Rustle" },
            { id: "d", text: "Table" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Tinkle, buzz, and rustle imitate sounds; 'table' is a naming word for furniture.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sound word describes dry leaves moving softly in a breeze?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rustling" },
            { id: "b", text: "Pattering" },
            { id: "c", text: "Chirping" },
            { id: "d", text: "Buzzing" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Dry leaves moving in the wind make a soft rustling sound.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Rewrite 'the shop belonging to Chacha' correctly using a possessive apostrophe:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chacha’s shop" },
            { id: "b", text: "Chachas shop’s" },
            { id: "c", text: "Chacha shop’s" },
            { id: "d", text: "Chachas’s shop" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adding ’s to the singular name Chacha gives 'Chacha’s shop'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did speaking the truth and returning extra change make Chinna feel proud?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Honesty builds trust with elders and gives a clean, happy conscience" },
            { id: "b", text: "The shopkeeper gave him a free bicycle" },
            { id: "c", text: "He wanted to hide the bells in his pocket" },
            { id: "d", text: "No one noticed what happened at the counter" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Honesty earns respect and trust while keeping our heart light and free of secret guilt.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'Chirping' is a sound word used for little sparrows and birds on a tree branch.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Birds make a chirping sound, just as rain makes a pattering sound.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL phrases that use the possessive apostrophe (’s) correctly:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Chinna’s bells" },
            { id: "b", text: "grandfather’s smile" },
            { id: "c", text: "the shopkeeper’s counter" },
            { id: "d", text: "five bell’s on a string" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Singular nouns take ’s to show ownership; plural 'five bells' should not have an apostrophe.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Be Smart, Be Safe",
      description:
        "Unit 1 – My Land. Essential life-skills lesson on road safety rules, traffic signals, zebra crossings, helmets, and safe travel.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Every day we walk, cycle, or ride to school on busy roads. <em>Be Smart, Be Safe</em> teaches lifesaving <strong>traffic rules</strong>, road signs, and smart habits that keep pedestrians, cyclists, and passengers safe!</p>
        <ul>
          <li>Know the meaning of <strong>Red, Yellow/Amber,</strong> and <strong>Green</strong> traffic lights.</li>
          <li>Cross roads safely using <strong>zebra crossings</strong> and footpaths.</li>
          <li>Practice <strong>imperative sentences</strong> (rule/command sentences) and <strong>modals</strong> (<em>must, should</em>).</li>
        </ul>

        <h2>2. Traffic Signals & Road Safety Table</h2>
        <table>
          <thead>
            <tr>
              <th>Signal / Sign</th>
              <th>Colour / Shape</th>
              <th>What It Tells Us</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Red Light</span></td>
              <td>Red</td>
              <td><strong>STOP</strong> behind the stop line</td>
            </tr>
            <tr>
              <td><span class="note-formula">Yellow / Amber Light</span></td>
              <td>Yellow</td>
              <td><strong>SLOW DOWN &amp; WAIT</strong> — signal is about to change</td>
            </tr>
            <tr>
              <td><span class="note-formula">Green Light</span></td>
              <td>Green</td>
              <td><strong>GO</strong> carefully after checking the road is clear</td>
            </tr>
            <tr>
              <td><span class="note-formula">Zebra Crossing</span></td>
              <td>Black &amp; white stripes on road</td>
              <td>Safe path for pedestrians to walk across</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Look Right, Look Left, Look Right Again!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four-Step Safe Crossing Rule</span>
          <ol>
            <li>Walk only on the <strong>footpath / pavement</strong>.</li>
            <li>Stop at the <strong>zebra crossing</strong> or pedestrian signal.</li>
            <li>Look <strong>Right</strong>, look <strong>Left</strong>, and look <strong>Right again</strong> until all vehicles stop.</li>
            <li>Walk steadily across—never run or play with a ball on the road!</li>
          </ol>
        </div>

        <h2>4. Solved Textual & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Protective Gear</span>
          <p><strong>Question:</strong> Why must riders on two-wheelers wear helmets and car passengers wear seatbelts?</p>
          <p><strong>Solution:</strong> A <strong>helmet</strong> protects the head and brain during a fall, and a <strong>seatbelt</strong> prevents passengers from being thrown forward during sudden braking.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Grammar: Writing Safety Rules (Imperative Sentences)</span>
          <p><strong>Question:</strong> Frame two clear safety rules beginning with an action verb.</p>
          <p><strong>Solution:</strong> 1. <em><strong>Walk</strong> on the footpath.</em> 2. <em><strong>Wait</strong> for the pedestrian green man before crossing.</em></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — School Bus Safety</span>
          <p><strong>Question:</strong> Mention two rules to follow while riding a school bus.</p>
          <p><strong>Solution:</strong> 1. Stand in a queue while boarding and wait until the bus stops completely. 2. Never put hands or head outside the bus window.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Use Headphones While Crossing!</span>
          <p>Listening to loud music or looking down at a phone while walking near traffic prevents you from hearing horns or approaching vehicles.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Be Smart, Be Safe — Road Safety Poster Checklist",
          description: "Quick safety checklist for pedestrians, cyclists, and bus riders.",
          htmlContent: `
            <h2>Road Safety Pocket Checklist</h2>
            <ul>
              <li><strong>Red = Stop</strong> | <strong>Yellow = Wait / Slow</strong> | <strong>Green = Go</strong></li>
              <li>Use <strong>zebra crossings</strong>, <strong>helmets</strong> on bicycles/scooters, and <strong>seatbelts</strong> in cars.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What does the YELLOW (amber) traffic light tell drivers to do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Speed up as fast as possible" },
            { id: "b", text: "Slow down and get ready to stop" },
            { id: "c", text: "Turn off headlights" },
            { id: "d", text: "Park in the middle of the road" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Yellow warns that the signal is about to turn red, so vehicles should slow down and prepare to stop.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where should pedestrians walk across a busy city street?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Anywhere while running fast" },
            { id: "b", text: "At the zebra crossing / footbridge when traffic stops" },
            { id: "c", text: "Behind a reversing bus" },
            { id: "d", text: "Along the middle divider" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Zebra crossings and pedestrian bridges/signals are marked safe zones for crossing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "It is safe to lean your head and hands out of a moving school bus window.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Putting hands or head outside a moving vehicle is extremely dangerous.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL smart road-safety habits:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wearing a helmet while cycling" },
            { id: "b", text: "Fastening your seatbelt in a car" },
            { id: "c", text: "Looking right, left, and right again before crossing" },
            { id: "d", text: "Playing cricket on a busy main road" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Helmets, seatbelts, and looking both ways protect lives; never play games on roads.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the RED traffic light tell drivers to do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "STOP behind the stop line" },
            { id: "b", text: "Honk loudly and drive faster" },
            { id: "c", text: "Turn left without looking" },
            { id: "d", text: "Drive onto the footpath" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A Red traffic signal commands all vehicles to stop behind the stop line.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which option is an imperative sentence (a clear safety rule starting with an action verb)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wait for the pedestrian green man before crossing." },
            { id: "b", text: "The traffic signal is near our school gate." },
            { id: "c", text: "How bright the yellow light looks!" },
            { id: "d", text: "Why is the school bus stopping?" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Imperative sentences give instructions or rules and begin with a base action verb like 'Wait' or 'Walk'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should pedestrians NEVER wear headphones with loud music while crossing a road?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Loud music prevents you from hearing horns or approaching vehicles" },
            { id: "b", text: "Headphones turn traffic lights yellow" },
            { id: "c", text: "Zebra crossings fade away when music plays" },
            { id: "d", text: "Buses cannot stop for pedestrians wearing headphones" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Stay alert with both eyes and ears near traffic—headphones block vital warning sounds.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Pedestrians should walk on the footpath or pavement instead of walking in the middle of the road.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Footpaths are built specifically to keep pedestrians safely separated from moving vehicles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about road and school-bus safety:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Stand in a queue and wait until the school bus stops completely before boarding" },
            { id: "b", text: "A helmet protects a two-wheeler rider's head and brain during a fall" },
            { id: "c", text: "A seatbelt prevents car passengers from being thrown forward during sudden braking" },
            { id: "d", text: "Playing with a ball on the road is safe if you run quickly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Queuing, helmets, and seatbelts protect travellers; never play with a ball on or near roads.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "One Thing at a Time",
      description:
        "Unit 2 – My Beautiful World. Classic poem encouraging full focus on one task at a time and working wholeheartedly.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><em>One Thing at a Time</em> teaches a golden secret for success and peace of mind: <em>"Work while you work, play while you play!"</em> Trying to do five things at once creates mistakes and stress, whereas giving full attention to one job makes it neat, fast, and joyful.</p>
        <ul>
          <li>Understand the value of <strong>focus, discipline, and balanced time</strong>.</li>
          <li>Identify <strong>adverbs of manner</strong> (words ending in <span class="note-formula">-ly</span> telling <em>how</em> an action is done).</li>
          <li>Explore rhyme and rhythm in poetry.</li>
        </ul>

        <h2>2. Grammar Focus — Adverbs of Manner (-ly)</h2>
        <table>
          <thead>
            <tr>
              <th>Adjective</th>
              <th>Adverb (+ ly)</th>
              <th>Meaning / Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">neat</span></td>
              <td>neatly</td>
              <td>Write your homework <strong>neatly</strong>.</td>
            </tr>
            <tr>
              <td><span class="note-formula">cheerful</span></td>
              <td>cheerfully</td>
              <td>Do every chore <strong>cheerfully</strong>.</td>
            </tr>
            <tr>
              <td><span class="note-formula">careful</span></td>
              <td>carefully</td>
              <td>Check each sum <strong>carefully</strong>.</td>
            </tr>
            <tr>
              <td><span class="note-formula">happy</span></td>
              <td>happily</td>
              <td>Play with friends <strong>happily</strong>. (y &rarr; i + ly)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Core Message</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Work While You Work, Play While You Play</span>
          <p>Things done by halves are never done right! Focus on homework during study time so that during playtime your mind is completely free to enjoy games.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Poem Meaning</span>
          <p><strong>Question:</strong> What does the line <em>"All that you do, do with your might"</em> mean?</p>
          <p><strong>Solution:</strong> <em>Might</em> means full strength and effort. It means whatever task we take up, we should give our very best effort instead of doing it lazily.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Form Adverbs from Adjectives</span>
          <p><strong>Question:</strong> Change into adverbs: <em>slow, quiet, easy, bright</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">slowly</span>, <span class="note-formula">quietly</span>, <span class="note-formula">easily</span> (y &rarr; ily), <span class="note-formula">brightly</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Rhyming Words from the Poem</span>
          <p><strong>Question:</strong> Pair the rhymes: <em>play / might / well / way / right / tell</em>.</p>
          <p><strong>Solution:</strong> <strong>play &ndash; way</strong>, <strong>might &ndash; right</strong>, <strong>well &ndash; tell</strong>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Spelling '-ly' After 'y' or 'l'</span>
          <p>In <em>careful + ly</em>, keep both l's: <strong>carefully</strong>! In <em>happy + ly</em>, change <em>y</em> to <em>i</em>: <strong>happily</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "What does 'One Thing at a Time' advise us to do during study time vs playtime?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Watch TV while solving math sums" },
            { id: "b", text: "Work wholeheartedly while working, and play happily while playing" },
            { id: "c", text: "Do tasks halfway and leave them unfinished" },
            { id: "d", text: "Avoid playing games completely" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Giving full focus to one activity at a time makes both study and play enjoyable and effective.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word is the correct adverb formed from 'happy'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "happyly" },
            { id: "b", text: "happily" },
            { id: "c", text: "happier" },
            { id: "d", text: "happiness" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When adding -ly to a consonant + y adjective like 'happy', change y to i -> happily.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The poem says things done 'by halves' are always done best.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem clearly warns: 'Things done by halves are never done right.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL words that are adverbs of manner:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Neatly" },
            { id: "b", text: "Carefully" },
            { id: "c", text: "Cheerfully" },
            { id: "d", text: "Notebook" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Neatly, carefully, and cheerfully describe how an action is done; 'notebook' is a noun.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the poem line 'All that you do, do with your might', what does the word 'might' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Full strength and best effort" },
            { id: "b", text: "Laziness and delay" },
            { id: "c", text: "Quiet sleep" },
            { id: "d", text: "Tiny mistake" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Might' means full power, strength, and wholehearted effort.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word is the correctly spelled adverb formed from 'careful'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "carefuly" },
            { id: "b", text: "carefully" },
            { id: "c", text: "carefulily" },
            { id: "d", text: "caringly" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When adding -ly to 'careful', keep both l's: careful + ly = carefully.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which pair of words from the poem rhymes with 'might' and 'well' respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "right and tell" },
            { id: "b", text: "play and way" },
            { id: "c", text: "time and half" },
            { id: "d", text: "work and rest" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Might' rhymes with 'right', and 'well' rhymes with 'tell'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When changing the adjective 'easy' into an adverb of manner, we change 'y' to 'i' and add '-ly' to form 'easily'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Consonant + y adjectives change y to i before -ly: easy -> easily, happy -> happily.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correctly spelled adverbs of manner:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "neatly" },
            { id: "b", text: "quietly" },
            { id: "c", text: "brightly" },
            { id: "d", text: "slowlly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Neatly, quietly, and brightly are spelled correctly; 'slow + ly' is 'slowly' with one l.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Old Stag",
      description:
        "Unit 2 – My Beautiful World. Touching story about an ageing stag, thoughtless young deer, and how gratitude/kindness saves the day.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><em>The Old Stag</em> tells of a kind, wise old stag who lives in a lush forest. When he grows weak and falls ill, his fellow deer visit him daily—but while eating all the grass around his resting spot, they accidentally strip away the food right within his reach! Fortunately, through kindness and care from true friends who bring tender leaves back to him, the old stag regains his strength.</p>
        <ul>
          <li>Reflect on <strong>empathy, gratitude, and caring for elders</strong> who are unwell or weak.</li>
          <li>Learn <strong>collective nouns</strong> (<em>a herd of deer, a flock of birds</em>).</li>
          <li>Practice <strong>simple past tense</strong> verbs in storytelling.</li>
        </ul>

        <h2>2. Collective Nouns & Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Collective Noun</th>
              <th>Group It Names</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">A herd of</span></td>
              <td>Deer, elephants, cows</td>
              <td>A <strong>herd of deer</strong> grazed in the meadow.</td>
            </tr>
            <tr>
              <td><span class="note-formula">A flock of</span></td>
              <td>Birds, sheep</td>
              <td>A <strong>flock of birds</strong> flew over the trees.</td>
            </tr>
            <tr>
              <td><span class="note-formula">A pack of</span></td>
              <td>Wolves, hounds</td>
              <td>A <strong>pack of wolves</strong> ran through the forest.</td>
            </tr>
            <tr>
              <td><span class="note-formula">A swarm of</span></td>
              <td>Bees, ants</td>
              <td>A <strong>swarm of bees</strong> buzzed near the hive.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Story Moral — Think Before Acting</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">True Care Means Being Thoughtful</span>
          <p>Visiting a sick friend or elder is wonderful, but we must think carefully so our visit brings them comfort and help—not extra trouble!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Did the Old Stag Grow Hungry?</span>
          <p><strong>Question:</strong> Even though many deer visited the sick old stag out of affection, what problem did they accidentally cause?</p>
          <p><strong>Solution:</strong> Each visitor nibbled the soft grass near the old stag's resting place until no grass remained within his weak reach!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Collective Nouns Match</span>
          <p><strong>Question:</strong> Fill the blanks: (a) A ____ of elephants. (b) A ____ of bees. (c) A ____ of birds.</p>
          <p><strong>Solution:</strong> (a) <strong>herd</strong>, (b) <strong>swarm</strong>, (c) <strong>flock</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Simple Past Verbs</span>
          <p><strong>Question:</strong> Give past forms of: <em>grow, eat, fall, bring</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">grow &rarr; grew</span>, <span class="note-formula">eat &rarr; ate</span>, <span class="note-formula">fall &rarr; fell</span>, <span class="note-formula">bring &rarr; brought</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Plural of 'Deer'</span>
          <p>Never write <em>"deers"</em>! One <strong>deer</strong> and ten <strong>deer</strong> have the exact same spelling.</p>
        </div>
      `,
      questions: [
        {
          text: "What is a group of deer or elephants called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A swarm" },
            { id: "b", text: "A herd" },
            { id: "c", text: "A bunch" },
            { id: "d", text: "A library" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The collective noun for deer, cows, and elephants is 'herd'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What accidental problem did the visiting deer create for the weak old stag?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They ate up all the grass near him so he could not reach food" },
            { id: "b", text: "They built him a wooden house" },
            { id: "c", text: "They brought him too many mangoes" },
            { id: "d", text: "They chased him into a river" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Thoughtlessly grazing right around his spot left no grass within the weak stag's reach.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The correct plural of 'deer' is 'deers'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Deer' stays 'deer' in both singular and plural (one deer, five deer).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct past-tense verbs:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "grow -> grew" },
            { id: "b", text: "eat -> ate" },
            { id: "c", text: "bring -> brought" },
            { id: "d", text: "fall -> falled" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Grew, ate, and brought are correct irregular past forms; the past tense of 'fall' is 'fell'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which collective noun is used for a group of bees or ants?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A swarm" },
            { id: "b", text: "A pack" },
            { id: "c", text: "A flock" },
            { id: "d", text: "A herd" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A group of bees or ants is called a swarm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Fill in the blank with the right collective noun: 'A ____ of birds flew gracefully over the trees.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "flock" },
            { id: "b", text: "pack" },
            { id: "c", text: "swarm" },
            { id: "d", text: "bunch" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Flock' is the collective noun used for birds and sheep.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How did true, thoughtful friends help the weak old stag regain his strength?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They brought fresh, tender leaves directly to him" },
            { id: "b", text: "They pushed him out of the meadow" },
            { id: "c", text: "They ate all the grass around him" },
            { id: "d", text: "They told him never to eat leaves again" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True care means being thoughtful: kind friends carried tender leaves back so the sick stag could eat and recover.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The simple past tense of the verb 'fall' is 'fell'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 'Fall' is an irregular verb whose past tense is 'fell'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct collective noun matches:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A herd of elephants" },
            { id: "b", text: "A pack of wolves" },
            { id: "c", text: "A flock of sheep" },
            { id: "d", text: "A swarm of deer" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Elephants form a herd, wolves form a pack, and sheep form a flock; deer form a herd (not a swarm).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Braille",
      description:
        "Unit 2 – My Beautiful World. Inspiring biography of Louis Braille, who invented the 6-dot tactile reading and writing system for visually impaired people.",
      htmlContent: `
        <h2>1. Learning Objectives & Biography Overview</h2>
        <p>How do people who cannot see with their eyes read books, take exams, and write stories? Through <strong>Braille</strong>—a brilliant system of raised dots read by touching gently with the fingertips! Chapter 6 tells the inspiring life story of <strong>Louis Braille</strong> (born in France in 1809), who lost his eyesight in a childhood accident at age three yet invented the <strong>6-dot Braille script</strong> at just fifteen years old!</p>
        <ul>
          <li>Understand how <strong>Louis Braille</strong> turned a personal challenge into a gift for millions worldwide.</li>
          <li>Learn how the <strong>6-dot Braille cell</strong> works through touch (tactile sense).</li>
          <li>Practice <strong>prepositions</strong> and <strong>respectful, inclusive language</strong>.</li>
        </ul>

        <h2>2. Key Facts & Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Meaning / Role</th>
              <th>Key Detail</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Louis Braille</span></td>
              <td>French inventor &amp; teacher (1809–1852)</td>
              <td>Developed Braille system at age 15</td>
            </tr>
            <tr>
              <td><span class="note-formula">Braille Cell</span></td>
              <td>Grid of up to <strong>6 raised dots</strong> (2 columns &times; 3 rows)</td>
              <td>Different dot combinations stand for letters, numbers, and music!</td>
            </tr>
            <tr>
              <td><span class="note-formula">Stylus &amp; Slate</span></td>
              <td>Tools for writing Braille by hand</td>
              <td>Punches raised dots onto thick paper</td>
            </tr>
            <tr>
              <td><span class="note-formula">Tactile</span></td>
              <td>Read or sensed through touch</td>
              <td>Found on elevator buttons, currency notes, and books</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Did You Know? — Braille Around Us Today</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Where Can You Spot Raised Dots?</span>
          <p>Look closely at modern <strong>lift/elevator buttons</strong>, <strong>Indian rupee currency notes</strong> (raised lines/shapes on the edges), and medicine boxes—many include tactile markings so visually impaired citizens can identify floors and values independently!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Reading Comprehension</span>
          <p><strong>Question:</strong> Why did young Louis Braille find old embossed books difficult to read, and how did he improve them?</p>
          <p><strong>Solution:</strong> Old raised-letter books were huge, heavy, and very slow to trace with fingers. Inspired by a soldier's dot code, Louis created a compact <strong>6-dot cell</strong> that fit right under one fingertip—making reading and writing fast!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Grammar: Prefix 'un-' and 'in-' (Opposites)</span>
          <p><strong>Question:</strong> Make opposites using <em>un-</em> or <em>in-</em>: <em>able, visible, happy, correct</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">unable</span>, <span class="note-formula">invisible</span>, <span class="note-formula">unhappy</span>, <span class="note-formula">incorrect</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Inclusion & Empathy</span>
          <p><strong>Question:</strong> How can a school make a visually impaired student feel welcome?</p>
          <p><strong>Solution:</strong> Keep walkways clear of bags/obstacles, speak clearly when handing over items, offer Braille or audio books, and include them in games and group discussions.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">How Many Dots in a Standard Braille Cell?</span>
          <p>A standard Braille cell uses <strong>6 dots</strong> (arranged in 2 columns of 3 dots each), NOT 10 or 12 dots!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Braille — Louis Braille Biography & 6-Dot Quick Card",
          description: "Quick reference on Louis Braille, 6-dot tactile cells, and inclusive habits.",
          htmlContent: `
            <h2>Braille Quick Facts</h2>
            <ul>
              <li><strong>Inventor:</strong> Louis Braille (France, age 15)</li>
              <li><strong>Structure:</strong> 6 raised dots (2 &times; 3 grid) read with fingertips.</li>
              <li><strong>Modern Uses:</strong> Books, lift buttons, currency notes, Braille keyboards.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "How many dots form a standard Braille cell?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 dots" },
            { id: "b", text: "4 dots" },
            { id: "c", text: "6 dots" },
            { id: "d", text: "12 dots" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Louis Braille designed a compact 6-dot grid (2 columns × 3 rows) that fits neatly under a fingertip.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who invented the Braille script?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thomas Edison" },
            { id: "b", text: "Louis Braille" },
            { id: "c", text: "Rabindranath Tagore" },
            { id: "d", text: "Albert Einstein" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Louis Braille invented the Braille script when he was just fifteen years old.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Braille books are read by feeling raised dots with fingertips.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Braille is a tactile system read through the sense of touch.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL everyday places where tactile markings or Braille help people:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Elevator / lift buttons" },
            { id: "b", text: "Braille storybooks and textbooks" },
            { id: "c", text: "Raised marks on Indian currency notes" },
            { id: "d", text: "Flat glass mirrors with no texture" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Lifts, Braille books, and currency notes feature raised tactile cues for accessibility.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How old was Louis Braille when he invented the 6-dot Braille script?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fifteen years old" },
            { id: "b", text: "Three years old" },
            { id: "c", text: "Forty years old" },
            { id: "d", text: "Seventy years old" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Louis Braille lost his sight at age three and invented his 6-dot Braille script when he was only 15 years old.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which two traditional tools are used to punch raised Braille dots onto thick paper by hand?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Stylus and Slate" },
            { id: "b", text: "Compass and Divider" },
            { id: "c", text: "Paintbrush and Palette" },
            { id: "d", text: "Hammer and Nail" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Writers use a pointed stylus and a guide called a slate to emboss raised dots onto paper.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using the prefixes 'un-' or 'in-', which option shows the correct opposites of 'able', 'visible', and 'correct'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "unable, invisible, incorrect" },
            { id: "b", text: "inable, unvisible, uncorrect" },
            { id: "c", text: "unable, unvisible, incorrect" },
            { id: "d", text: "inable, invisible, uncorrect" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The correct opposites are unable (un-), invisible (in-), and incorrect (in-).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A standard Braille cell is arranged as 2 columns by 3 rows of raised dots.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! The 2 × 3 grid of 6 raised dots fits comfortably beneath a single fingertip.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL thoughtful ways a school can welcome and support a visually impaired student:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keeping classroom walkways clear of bags and obstacles" },
            { id: "b", text: "Offering Braille books or audio learning materials" },
            { id: "c", text: "Speaking clearly when handing over items and including them in games" },
            { id: "d", text: "Removing raised markings from school lift buttons" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Clear pathways, Braille/audio resources, and respectful communication create an inclusive classroom.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Fit Body, Fit Mind, Fit Nation",
      description:
        "Unit 3 – Fun with Games. Energetic lesson/poem connecting daily exercise, yoga, nutritious food, and mental alertness.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Overview</h2>
        <p><em>Fit Body, Fit Mind, Fit Nation</em> begins <strong>Unit 3 (Fun with Games)</strong> by reminding us that healthy, active children grow into a strong, cheerful nation! Running, skipping, yoga, balanced meals, and calm thinking keep both our <strong>body</strong> and <strong>mind</strong> sharp.</p>
        <ul>
          <li>Connect physical activity, healthy food, and calm mindset with overall fitness.</li>
          <li>Master <strong>Degrees of Comparison of Adjectives</strong> (<em>fit, fitter, fittest</em>).</li>
        </ul>

        <h2>2. Degrees of Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Positive (1 item)</th>
              <th>Comparative (Comparing 2: +er)</th>
              <th>Superlative (Best among 3+: +est)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">fit</span></td>
              <td>fitter</td>
              <td>fittest</td>
            </tr>
            <tr>
              <td><span class="note-formula">strong</span></td>
              <td>stronger</td>
              <td>strongest</td>
            </tr>
            <tr>
              <td><span class="note-formula">fast</span></td>
              <td>faster</td>
              <td>fastest</td>
            </tr>
            <tr>
              <td><span class="note-formula">healthy</span></td>
              <td>healthier</td>
              <td>healthiest (y &rarr; ier / iest)</td>
            </tr>
            <tr>
              <td><span class="note-formula">good</span></td>
              <td>better</td>
              <td>best (irregular!)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Three Pillars of Fitness</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Body + Mind + Habits</span>
          <ul>
            <li><strong>Fit Body:</strong> Stretching, yoga, cycling, running, and drinking plenty of water.</li>
            <li><strong>Fit Mind:</strong> Reading, puzzles, deep breathing, and kindness.</li>
            <li><strong>Fit Nation:</strong> Clean surroundings and active citizens helping one another.</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Fill Correct Degree of Adjective</span>
          <p><strong>Question:</strong> (a) An apple is ____ than candy. (healthy) (b) Kabir is the ____ runner in Class 4. (fast)</p>
          <p><strong>Solution:</strong> (a) <strong>healthier</strong> (comparing two: apple vs candy), (b) <strong>fastest</strong> (comparing across the whole class).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Yoga & Breathing</span>
          <p><strong>Question:</strong> How does morning stretching or Surya Namaskar help students before class?</p>
          <p><strong>Solution:</strong> It wakes up sleepy muscles, improves posture and blood flow, and helps us concentrate better in lessons.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Irregular Comparison</span>
          <p><strong>Question:</strong> Correct the sentence: <em>"Fresh fruit is gooder than chips."</em></p>
          <p><strong>Solution:</strong> Say <em>"Fresh fruit is <strong>better</strong> than chips."</em> ('Good' becomes <em>better</em>, never <em>gooder</em>!)</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Use 'than' with Comparative (-er) &amp; 'the' with Superlative (-est)</span>
          <p>Say <em>"stronger <strong>than</strong>"</em> and <em>"<strong>the</strong> strongest"</em>!</p>
        </div>
      `,
      questions: [
        {
          text: "What are the comparative and superlative forms of 'healthy'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "healthier, healthiest" },
            { id: "b", text: "more healthy, healthyst" },
            { id: "c", text: "healthy, healthying" },
            { id: "d", text: "good, best" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adjectives ending in consonant + y change y to i before -er and -est: healthier, healthiest.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the right word: 'Drinking clean water is ____ than drinking sugary soda.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "gooder" },
            { id: "b", text: "better" },
            { id: "c", text: "bestest" },
            { id: "d", text: "most good" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The comparative form of 'good' is 'better' (irregular adjective).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Fitness only means having big muscles; sleep and calm thinking do not matter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True fitness combines a healthy active body, nutritious food, sound sleep, and a peaceful, focused mind.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL activities that promote a fit body and fit mind:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Morning yoga or outdoor sports" },
            { id: "b", text: "Eating seasonal fruits and home-cooked meals" },
            { id: "c", text: "Reading books and solving puzzles" },
            { id: "d", text: "Skipping sleep to watch screens all night" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Outdoor sports, balanced meals, and reading/puzzles keep body and mind strong.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Complete the sentence with the correct superlative adjective: 'Kabir is the ____ runner in Class 4.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "fast" },
            { id: "b", text: "faster" },
            { id: "c", text: "fastest" },
            { id: "d", text: "fastly" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When comparing Kabir against the entire class (3 or more people), use the superlative 'fastest'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which words usually pair with Comparative (-er) and Superlative (-est) adjectives in sentences?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'than' with comparative (-er), and 'the' with superlative (-est)" },
            { id: "b", text: "'the' with comparative (-er), and 'than' with superlative (-est)" },
            { id: "c", text: "'from' with both comparative and superlative" },
            { id: "d", text: "'because' with comparative and 'but' with superlative" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We say 'stronger than' when comparing two items and 'the strongest' when picking the top among three or more.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does morning stretching or Surya Namaskar help students before lessons begin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It wakes up muscles, improves posture and blood flow, and helps us concentrate" },
            { id: "b", text: "It makes students sleepy during maths period" },
            { id: "c", text: "It replaces the need to eat lunch or drink water" },
            { id: "d", text: "It only exercises the eyeballs" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Morning stretching and yoga activate muscles, improve blood circulation, and sharpen mental focus.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The superlative degree of 'good' is 'best', never 'goodest'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 'Good' is an irregular adjective: good (positive), better (comparative), best (superlative).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct Positive – Comparative – Superlative adjective sets:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "fit – fitter – fittest" },
            { id: "b", text: "strong – stronger – strongest" },
            { id: "c", text: "good – better – best" },
            { id: "d", text: "healthy – more healthy – healthyest" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Fit/fitter/fittest, strong/stronger/strongest, and good/better/best are accurate. 'Healthy' becomes 'healthier / healthiest'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Lagori Champions",
      description:
        "Unit 3 – Fun with Games. Lively story about traditional Indian seven-stones game (Lagori / Pitthu), team strategy, and fair play.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><em>The Lagori Champions</em> brings an exciting neighbourhood match of <strong>Lagori</strong> (also called <em>Pitthu</em> or <em>Seven Stones</em>) right onto the page! Two teams compete: one team tries to knock down a stack of seven flat stones with a soft ball and rebuild it while dodging throws, while the other team tries to tag them out before the tower is rebuilt.</p>
        <ul>
          <li>Learn how traditional Indian street games build agility, quick thinking, and unity.</li>
          <li>Practice <strong>Past Continuous Tense</strong> (<em>was throwing, were stacking</em>).</li>
          <li>Explore sports vocabulary: <em>target, stack, dodge, champion, referee</em>.</li>
        </ul>

        <h2>2. Grammar Focus — Past Continuous Tense</h2>
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Helping Verb</th>
              <th>Action (-ing)</th>
              <th>Complete Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>I / He / She / Prakash</td>
              <td><span class="note-formula">was</span></td>
              <td>aiming</td>
              <td>Prakash <strong>was aiming</strong> carefully at the stones.</td>
            </tr>
            <tr>
              <td>We / You / They / Players</td>
              <td><span class="note-formula">were</span></td>
              <td>cheering</td>
              <td>All friends <strong>were cheering</strong> loudly!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. How Lagori Is Played</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Seven Stones Rules</span>
          <p>Seven flat stones are piled largest-at-bottom to smallest-at-top. The striker knocks down the pile, then their team rushes to restack all seven stones while shouting <strong>"Lagori!"</strong> before opponents tag them below the waist with the soft ball.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Story Teamwork</span>
          <p><strong>Question:</strong> Why did Prakash and his teammates succeed in winning the Lagori match?</p>
          <p><strong>Solution:</strong> They did not argue! One player distracted the defenders while another swiftly stacked the stones in largest-to-smallest order, trusting each other completely.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Fill 'was' or 'were'</span>
          <p><strong>Question:</strong> (a) Ravi ____ stacking the flat stones. (b) The defenders ____ passing the ball quickly.</p>
          <p><strong>Solution:</strong> (a) <strong>was</strong> (singular subject), (b) <strong>were</strong> (plural subject).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Regional Names of Seven Stones</span>
          <p><strong>Question:</strong> Why does Lagori cost almost nothing to play?</p>
          <p><strong>Solution:</strong> You only need seven flat stones and a soft rubber/cloth ball—making it an inclusive game every child can enjoy without expensive gear!</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Safety in Lagori</span>
          <p>Always use a soft ball and tag gently below the shoulders—never aim hard throws at anyone's face!</p>
        </div>
      `,
      questions: [
        {
          text: "How many flat stones are stacked in a traditional game of Lagori (Pitthu)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Three" },
            { id: "b", text: "Five" },
            { id: "c", text: "Seven" },
            { id: "d", text: "Twelve" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Lagori (Seven Stones) uses a pile of seven flat stones stacked largest to smallest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Fill in the blank: 'The children ____ shouting happily when the tower stood upright.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "was" },
            { id: "b", text: "were" },
            { id: "c", text: "is" },
            { id: "d", text: "am" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'The children' is plural, and 'shouting' is past continuous, so use 'were'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Lagori requires expensive electronic equipment to play.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Lagori only needs seven flat stones and a soft ball.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL values demonstrated by the Lagori champions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Quick teamwork and trust" },
            { id: "b", text: "Following game rules fairly" },
            { id: "c", text: "Encouraging teammates" },
            { id: "d", text: "Throwing stones at players" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Teamwork, fairness, and encouragement make sports fun and safe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is another traditional name for the game of Lagori?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pitthu (Seven Stones)" },
            { id: "b", text: "Chess" },
            { id: "c", text: "Ludo" },
            { id: "d", text: "Carrom" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Lagori is popularly known as Pitthu or Seven Stones across India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In what order must players stack the seven flat stones in Lagori?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Largest stone at the bottom to smallest stone at the top" },
            { id: "b", text: "Smallest stone at the bottom to largest stone at the top" },
            { id: "c", text: "Only two stones side by side" },
            { id: "d", text: "Hidden inside a cardboard box" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Placing the largest flat stone at the base up to the smallest on top makes the 7-stone tower stable.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the sentence written correctly in the Past Continuous Tense:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Prakash was aiming carefully at the stones." },
            { id: "b", text: "Prakash is aiming carefully at the stones tomorrow." },
            { id: "c", text: "Prakash were aim carefully at the stones." },
            { id: "d", text: "Prakash aimed was carefully at the stones." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Past Continuous uses 'was/were + verb-ing'. Singular 'Prakash' takes 'was aiming'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "To play Lagori safely, defenders should tag opponents gently below the shoulders with a soft ball and never throw hard at anyone's face.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Using a soft ball and tagging gently below the shoulders keeps the game safe and fair.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sentences that correctly use 'was' or 'were' in the Past Continuous Tense:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ravi was stacking the flat stones." },
            { id: "b", text: "All friends were cheering loudly!" },
            { id: "c", text: "The defenders were passing the ball quickly." },
            { id: "d", text: "Prakash were running toward the pile." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Singular 'Ravi' takes 'was', and plural 'friends' and 'defenders' take 'were'. 'Prakash' needs 'was', not 'were'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Hekko",
      description:
        "Unit 3 – Fun with Games. Traditional folk game from Nagaland (Aami vs Aakho) teaching unity, quick reflexes, and cultural heritage.",
      htmlContent: `
        <h2>1. Learning Objectives & Cultural Overview</h2>
        <p><em>Hekko</em> introduces us to a vibrant traditional folk game from <strong>Nagaland</strong> in North-East India! Played by two groups—<strong>Aami</strong> (the human chain) and <strong>Aakho</strong> (the tiger)—it dramatizes how humans protect their group through unity, strategy, and quick movement while having tremendous fun.</p>
        <ul>
          <li>Appreciate cultural diversity and indigenous games of North-East India.</li>
          <li>Learn <strong>vocabulary of movement &amp; strategy</strong> (<em>chain, circle, capture, rescue, shield</em>).</li>
          <li>Practice <strong>prepositions of place</strong> (<em>inside, outside, around, between</em>).</li>
        </ul>

        <h2>2. Game Roles & Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Term from Hekko</th>
              <th>Meaning / Role</th>
              <th>Key Lesson</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Aami</span></td>
              <td>The group of players forming a protective human circle/chain</td>
              <td>Staying linked tightly protects members</td>
            </tr>
            <tr>
              <td><span class="note-formula">Aakho</span></td>
              <td>The tiger team trying to push or catch players out</td>
              <td>Agility and clever timing</td>
            </tr>
            <tr>
              <td><span class="note-formula">Hekko!</span></td>
              <td>Victory / challenge call in the Naga language</td>
              <td>Shared cultural pride</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Cultural Heritage</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Learn Games from Different States?</span>
          <p>Just like Kabaddi, Kho-Kho, and Lagori, <strong>Hekko</strong> from Nagaland shows how traditional outdoor games build strength, friendship, and community spirit without screens!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Origin & Strategy</span>
          <p><strong>Question:</strong> Which Indian state is the traditional game <em>Hekko</em> from, and what two groups play it?</p>
          <p><strong>Solution:</strong> <em>Hekko</em> comes from <strong>Nagaland</strong>. It is played between the <strong>Aami</strong> (humans holding a circle) and the <strong>Aakho</strong> (tigers).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Prepositions Practice</span>
          <p><strong>Question:</strong> Fill in <em>inside, around, between</em>: (a) Players stood ____ a big circle. (b) The leader stayed safely ____ the ring. (c) No gap was left ____ two friends.</p>
          <p><strong>Solution:</strong> (a) <strong>around</strong> (or in), (b) <strong>inside</strong>, (c) <strong>between</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Teamwork Lesson</span>
          <p><strong>Question:</strong> What happens in Hekko if players in the Aami chain let go of each other's hands?</p>
          <p><strong>Solution:</strong> A gap opens up, making it easy for the Aakho (tiger) to break through! Holding fast together keeps everyone safe.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Pronunciation &amp; Word Check</span>
          <p>Remember: <strong>between</strong> is usually used for <em>two</em> people/things, while <strong>among</strong> is used for <em>three or more</em>!</p>
        </div>
      `,
      questions: [
        {
          text: "Hekko is a traditional outdoor folk game from which state of India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nagaland" },
            { id: "b", text: "Kerala" },
            { id: "c", text: "Gujarat" },
            { id: "d", text: "Goa" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Hekko is a well-known traditional game from Nagaland.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the game of Hekko, what do the 'Aakho' players represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Trees" },
            { id: "b", text: "Tigers" },
            { id: "c", text: "Boats" },
            { id: "d", text: "Clouds" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Aami represents the human circle, while Aakho represents the tiger team.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Holding hands firmly in a chain makes the Aami team harder to break through.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Unity and strong grip keep the protective ring intact.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are true about Hekko:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It builds physical fitness and quick reflexes." },
            { id: "b", text: "It teaches teamwork and alertness." },
            { id: "c", text: "It is part of Naga cultural heritage." },
            { id: "d", text: "It is played silently on a chessboard." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Hekko is an active outdoor Naga team game requiring alertness, strength, and coordination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the traditional game of Hekko, who are the 'Aami' players?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The group of players forming a protective human circle or chain" },
            { id: "b", text: "The referees holding whistles" },
            { id: "c", text: "The tiger team trying to break the circle" },
            { id: "d", text: "Spectators sitting indoors" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In Hekko, Aami is the human chain/circle protecting its members from Aakho (the tigers).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct preposition to complete the sentence: 'The leader stayed safely ____ the protective ring.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "inside" },
            { id: "b", text: "between" },
            { id: "c", text: "underneath" },
            { id: "d", text: "above" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Inside' shows the leader is within the closed human circle.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When should you use 'between' instead of 'among' in English grammar?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Use 'between' for two people or things, and 'among' for three or more" },
            { id: "b", text: "Use 'between' for three or more, and 'among' for two" },
            { id: "c", text: "Use 'between' only for animals and 'among' only for plants" },
            { id: "d", text: "Both words are only used for past-tense verbs" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Between' usually connects two items (e.g., between two friends), whereas 'among' refers to three or more.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Hekko, if players in the Aami chain let go of each other's hands, a gap opens up making it easy for the Aakho to break through.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Holding fast together keeps the protective circle strong.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL traditional outdoor Indian games mentioned in the chapter that build fitness and community spirit without screens:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hekko" },
            { id: "b", text: "Lagori (Pitthu)" },
            { id: "c", text: "Kabaddi and Kho-Kho" },
            { id: "d", text: "Solo mobile phone gaming" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Hekko, Lagori, Kabaddi, and Kho-Kho are active traditional Indian outdoor games.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Swing",
      description:
        "Unit 4 – Up High. Famous poem by Robert Louis Stevenson capturing the sheer thrill of soaring high on a garden swing.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><em>The Swing</em>, written by the celebrated Scottish poet <strong>Robert Louis Stevenson</strong>, begins <strong>Unit 4 (Up High)</strong>! Going up in the air on a swing feels like flying like a bird—suddenly you can see over garden walls to rivers, trees, cattle, green fields, and rooftops far below!</p>
        <ul>
          <li>Enjoy sensory imagery of flying high and looking down at the countryside.</li>
          <li>Identify <strong>rhyming scheme (ABAB)</strong> and <strong>opposite pairs</strong> (<em>up/down, high/low, wide/narrow</em>).</li>
        </ul>

        <h2>2. Imagery & Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Line / Phrase</th>
              <th>Meaning / Sight Seen</th>
              <th>Opposite Word</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Up in the air</span></td>
              <td>Soaring high as the swing rises</td>
              <td>Down on the ground</td>
            </tr>
            <tr>
              <td><span class="note-formula">Pleasantest thing</span></td>
              <td>Most enjoyable activity</td>
              <td>Unpleasant / Boring</td>
            </tr>
            <tr>
              <td><span class="note-formula">Countryside</span></td>
              <td>Open fields, farms, and villages outside cities</td>
              <td>City / Town</td>
            </tr>
            <tr>
              <td><span class="note-formula">Roof so brown</span></td>
              <td>Tiled rooftop seen from high above</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Poetic Feature — Alternating Rhyme</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Spotting the Rhyme Pattern</span>
          <p>Look at the ending words of stanza 1:<br/>
          Line 1: <em>swing</em> (A) &bull; Line 2: <em>blue</em> (B) &bull; Line 3: <em>thing</em> (A) &bull; Line 4: <em>do</em> (B)<br/>
          Notice how Line 1 rhymes with Line 3 (<strong>swing / thing</strong>) and Line 2 rhymes with Line 4 (<strong>blue / do</strong>)!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — What Can the Child See?</span>
          <p><strong>Question:</strong> Name four things the child sees when the swing goes high over the garden wall.</p>
          <p><strong>Solution:</strong> The child sees <strong>rivers, trees, cattle (cows),</strong> and the <strong>green garden &amp; brown roof</strong> across the countryside.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Superlative Adjective (-est)</span>
          <p><strong>Question:</strong> What does <em>"pleasantest"</em> mean, and how is it formed?</p>
          <p><strong>Solution:</strong> <em>Pleasant + est = pleasantest</em>, meaning the <strong>most pleasant</strong> or most enjoyable thing a child can ever do!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Prepositions of Movement</span>
          <p><strong>Question:</strong> Fill in <em>over, up, down</em>: The swing goes ____ into the air, looks ____ the wall, and comes ____ again.</p>
          <p><strong>Solution:</strong> <strong>up</strong>, <strong>over</strong>, <strong>down</strong>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember the Poet!</span>
          <p><em>The Swing</em> was written by <strong>Robert Louis Stevenson</strong> (also author of <em>Treasure Island</em>).</p>
        </div>
      `,
      questions: [
        {
          text: "Who wrote the famous poem 'The Swing'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "William Wordsworth" },
            { id: "b", text: "Robert Louis Stevenson" },
            { id: "c", text: "Sarojini Naidu" },
            { id: "d", text: "Ruskin Bond" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Robert Louis Stevenson wrote 'The Swing' in his collection 'A Child's Garden of Verses'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the poem 'The Swing', which word rhymes with 'blue'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "swing" },
            { id: "b", text: "wall" },
            { id: "c", text: "do" },
            { id: "d", text: "brown" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Blue' and 'do' end with the same /-u:/ sound.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When flying high on the swing, the child can see rivers, trees, and cattle over the wall.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem describes seeing rivers, trees, cattle, and the countryside far and wide.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL opposite pairs related to 'The Swing':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "up – down" },
            { id: "b", text: "high – low" },
            { id: "c", text: "wide – narrow" },
            { id: "d", text: "blue – sky" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Up/down, high/low, and wide/narrow are antonyms; blue and sky are adjective and noun.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 'The Swing', what does the word 'countryside' refer to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Open fields, farms, and villages outside busy cities" },
            { id: "b", text: "A crowded underground train station" },
            { id: "c", text: "The inside of a school classroom" },
            { id: "d", text: "A shopping mall" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Countryside refers to open green fields, farms, trees, and villages outside cities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the superlative word 'pleasantest' mean in the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The most pleasant or enjoyable" },
            { id: "b", text: "The most frightening" },
            { id: "c", text: "Slightly tiring" },
            { id: "d", text: "Very noisy" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Pleasant + est = pleasantest, meaning the most enjoyable thing a child can do.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Look at the ending words of the first stanza: 'swing, blue, thing, do'. What is this alternating rhyme scheme called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ABAB" },
            { id: "b", text: "AAAA" },
            { id: "c", text: "AABB" },
            { id: "d", text: "ABCD" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Line 1 rhymes with Line 3 (swing/thing = A) and Line 2 rhymes with Line 4 (blue/do = B), forming an ABAB pattern.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'The swing goes up into the air and looks over the wall', 'up' and 'over' are prepositions of movement.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Words like up, down, and over show direction and movement.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sights the child sees from high up on the swing in the poem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rivers and trees" },
            { id: "b", text: "Cattle grazing in the fields" },
            { id: "c", text: "The green garden and brown roof" },
            { id: "d", text: "Subway trains underground" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "From the swing, the child sees rivers, trees, cattle, the green garden, and the brown roof.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Journey to the Magical Mountains",
      description:
        "Unit 4 – Up High. Vivid story/travelogue of Minam and her family climbing snowy mountain trails, observing peaks, yaks, and streams.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p><em>A Journey to the Magical Mountains</em> follows young <strong>Minam</strong> as she travels high up into the majestic snowy mountains! Along winding trails lined with tall pine trees, prayer flags, roaring icy streams, and fluffy yaks, she learns how mountains shape rivers, clouds, and the lives of mountain communities.</p>
        <ul>
          <li>Discover mountain geography: <em>peaks, valleys, glaciers, pine forests, yaks</em>.</li>
          <li>Use <strong>vivid describing words (adjectives)</strong> for landscapes and weather.</li>
          <li>Understand why we must keep mountain trails <strong>plastic-free</strong>.</li>
        </ul>

        <h2>2. Mountain Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Word</th>
              <th>Meaning</th>
              <th>Example Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Peak</span></td>
              <td>The pointed top of a mountain</td>
              <td>Snow sparkled on the highest peak.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Valley</span></td>
              <td>Low land nestled between hills or mountains</td>
              <td>Green villages lay peacefully in the valley.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Trek</span></td>
              <td>A long, adventurous walk in nature</td>
              <td>Minam packed sturdy shoes for her mountain trek.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Yak</span></td>
              <td>Long-haired mountain animal adapted to extreme cold</td>
              <td>Yaks carry heavy loads on steep snowy paths.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Responsible Mountain Travel</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Leave Only Footprints!</span>
          <p>Mountains supply fresh river water for millions of people in the plains. Travellers must carry back all empty snack wrappers and bottles instead of littering trails or streams.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — How Do Mountain Animals Survive Cold?</span>
          <p><strong>Question:</strong> Why do yaks and mountain goats have thick furry coats?</p>
          <p><strong>Solution:</strong> Their thick fur traps body heat like a warm blanket, protecting them from freezing mountain winds and snow.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Descriptive Adjectives</span>
          <p><strong>Question:</strong> Pick three describing words suitable for a mountain scene: <em>snowy, winding, crisp</em>.</p>
          <p><strong>Solution:</strong> <em><strong>snowy</strong> peaks, <strong>winding</strong> trail, <strong>crisp</strong> morning air</em>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Packing Smartly</span>
          <p><strong>Question:</strong> Name three essentials for a safe mountain trip.</p>
          <p><strong>Solution:</strong> Warm woollen jacket/gloves, comfortable grip walking shoes, and a reusable water bottle + first-aid kit.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Peak vs Peek!</span>
          <p><strong>P-e-a-k</strong> means the top of a mountain! <strong>P-e-e-k</strong> means taking a quick secret look. Watch the spelling!</p>
        </div>
      `,
      questions: [
        {
          text: "What is the low green land lying between two high mountains called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Peak" },
            { id: "b", text: "Valley" },
            { id: "c", text: "Island" },
            { id: "d", text: "Desert" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A valley is the low-lying area between mountains or hills, often with a river flowing through it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct spelling for the pointed top of a mountain:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Peek" },
            { id: "b", text: "Peak" },
            { id: "c", text: "Peke" },
            { id: "d", text: "Peck" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Peak' means mountain summit; 'peek' means to look quickly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Yaks have thick shaggy coats to protect themselves from freezing mountain weather.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Thick fur insulates yaks against bitter cold at high altitudes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL responsible habits while visiting mountains:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Carrying back your own empty wrappers and bottles" },
            { id: "b", text: "Staying on marked trails with elders" },
            { id: "c", text: "Respecting local plants and animals" },
            { id: "d", text: "Throwing plastic into cold mountain streams" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Packing out litter, staying on paths, and protecting nature keep mountains clean.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word means a long, adventurous walk in nature along hills or mountains?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Trek" },
            { id: "b", text: "Nap" },
            { id: "c", text: "Sail" },
            { id: "d", text: "Dive" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A trek is a long, adventurous walk on mountain trails and natural paths.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the right word: 'From behind the pine tree, Minam took a quick ____ at the fluffy yak.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "peek" },
            { id: "b", text: "peak" },
            { id: "c", text: "peck" },
            { id: "d", text: "peke" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Peek' (p-e-e-k) means taking a quick look, while 'peak' (p-e-a-k) is the pointed top of a mountain.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is keeping mountain trails and streams plastic-free important even for people living far away in the plains?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mountains supply fresh river water that flows down to millions of people in the plains" },
            { id: "b", text: "Plastic bags make yaks grow taller" },
            { id: "c", text: "Mountain streams flow upward into space" },
            { id: "d", text: "Plains receive water only from ocean waves" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Snow-fed mountain streams form major rivers that supply fresh water to towns and farms in the plains.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Thick furry coats trap body heat and protect yaks and mountain goats from freezing mountain winds.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Thick fur acts like a warm blanket in high-altitude cold.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL descriptive adjectives suitable for describing a mountain landscape:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "snowy" },
            { id: "b", text: "winding" },
            { id: "c", text: "crisp" },
            { id: "d", text: "quickly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Snowy (peaks), winding (trail), and crisp (air) are descriptive adjectives; 'quickly' is an adverb.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Maheshwar",
      description:
        "Unit 4 – Up High. Heritage chapter on historic Maheshwar on the banks of the Narmada River, Queen Ahilyabai Holkar, fort architecture, and Maheshwari sarees.",
      htmlContent: `
        <h2>1. Learning Objectives & Heritage Overview</h2>
        <p>Our final Class 4 English chapter visits <strong>Maheshwar</strong>, a serene historic town in <strong>Madhya Pradesh</strong> standing beside the mighty <strong>Narmada River</strong>! Famous for the grand <strong>Ahilya Fort</strong> built by the wise ruler <strong>Devi Ahilyabai Holkar</strong> and world-renowned handwoven <strong>Maheshwari sarees</strong>, Maheshwar blends history, river beauty, and living Indian crafts.</p>
        <ul>
          <li>Learn about <strong>Devi Ahilyabai Holkar</strong>, the Narmada ghats, and Maheshwari weaving.</li>
          <li>Use <strong>Proper Nouns</strong> (<em>Maheshwar, Narmada, Madhya Pradesh, Ahilyabai</em>) with capital letters.</li>
          <li>Practice summarizing informational passages.</li>
        </ul>

        <h2>2. Heritage & Grammar Table</h2>
        <table>
          <thead>
            <tr>
              <th>Proper Noun</th>
              <th>Category</th>
              <th>Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Maheshwar</span></td>
              <td>Historic Town</td>
              <td>Located on the northern bank of the Narmada in Madhya Pradesh</td>
            </tr>
            <tr>
              <td><span class="note-formula">Narmada</span></td>
              <td>Major Indian River</td>
              <td>Flows westward beside stone ghats and temples</td>
            </tr>
            <tr>
              <td><span class="note-formula">Devi Ahilyabai Holkar</span></td>
              <td>Historical Ruler</td>
              <td>Encouraged weavers, built stone ghats, schools, and dharamshalas</td>
            </tr>
            <tr>
              <td><span class="note-formula">Maheshwari Sarees</span></td>
              <td>Handloom Craft</td>
              <td>Light, reversible-border silk/cotton textiles woven on handlooms</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Spotlight — Proper Nouns vs Common Nouns</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Capitalize Proper Nouns!</span>
          <ul>
            <li><strong>Common Noun:</strong> <em>town, river, fort, queen</em> (starts with lowercase letter).</li>
            <li><strong>Proper Noun:</strong> <em><strong>M</strong>aheshwar, <strong>N</strong>armada, <strong>A</strong>hilya <strong>F</strong>ort</em> (always starts with a <strong>CAPITAL</strong> letter!).</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Historical Contribution</span>
          <p><strong>Question:</strong> Why do people still remember Devi Ahilyabai Holkar warmly in Maheshwar?</p>
          <p><strong>Solution:</strong> She was a fair, caring ruler who welcomed master weavers to settle in Maheshwar, supported handloom artisans, and built beautiful ghats and rest houses for pilgrims and travellers.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Capitalize Proper Nouns</span>
          <p><strong>Question:</strong> Rewrite correctly: <em>"aarav visited maheshwar near the narmada river in madhya pradesh."</em></p>
          <p><strong>Solution:</strong> <em><strong>Aarav</strong> visited <strong>Maheshwar</strong> near the <strong>Narmada</strong> river in <strong>Madhya Pradesh</strong>.</em></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Handloom Craft Value</span>
          <p><strong>Question:</strong> What makes Maheshwari fabric special?</p>
          <p><strong>Solution:</strong> Weavers design borders inspired by the stone carvings and waves of the Narmada on traditional handlooms, creating light, elegant cotton-silk cloth.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check Capital Letters on Place Names</span>
          <p>States and rivers made of two words capitalize <strong>both</strong> words: <strong>Madhya Pradesh</strong>, <strong>Narmada River</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "On the banks of which river is the historic town of Maheshwar situated?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ganga" },
            { id: "b", text: "Narmada" },
            { id: "c", text: "Kaveri" },
            { id: "d", text: "Yamuna" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Maheshwar stands beside the Narmada River in Madhya Pradesh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which famous ruler encouraged handloom weaving and built the stone ghats at Maheshwar?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Devi Ahilyabai Holkar" },
            { id: "b", text: "Emperor Ashoka" },
            { id: "c", text: "Akbar" },
            { id: "d", text: "Tipu Sultan" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Queen Ahilyabai Holkar ruled from Maheshwar and nurtured its handloom weaving heritage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Proper nouns like 'Maheshwar' and 'Narmada' should always begin with a capital letter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Specific names of people, towns, states, and rivers are proper nouns and must be capitalized.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL proper nouns from the options below:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Madhya Pradesh" },
            { id: "b", text: "Ahilyabai Holkar" },
            { id: "c", text: "Narmada" },
            { id: "d", text: "river" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Madhya Pradesh, Ahilyabai Holkar, and Narmada are specific proper nouns; 'river' is a common noun.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which Indian state is the historic town of Maheshwar located?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Madhya Pradesh" },
            { id: "b", text: "Rajasthan" },
            { id: "c", text: "Assam" },
            { id: "d", text: "Tamil Nadu" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Maheshwar is situated on the northern bank of the Narmada River in Madhya Pradesh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What famous handloom craft from Maheshwar features light cotton-silk fabric and borders inspired by stone carvings?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Maheshwari sarees" },
            { id: "b", text: "Bamboo raincoats" },
            { id: "c", text: "Woollen yak blankets" },
            { id: "d", text: "Plastic mats" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Maheshwari sarees are world-renowned handloom textiles with reversible borders inspired by Ahilya Fort carvings and river waves.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sentence uses capital letters correctly for ALL Proper Nouns?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Aarav visited Maheshwar near the Narmada river in Madhya Pradesh." },
            { id: "b", text: "aarav visited Maheshwar near the narmada river in Madhya pradesh." },
            { id: "c", text: "Aarav visited maheshwar near the Narmada river in madhya Pradesh." },
            { id: "d", text: "Aarav visited Maheshwar near the Narmada River in madhya pradesh." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "All specific names—Aarav, Maheshwar, Narmada, and both words of Madhya Pradesh—must begin with capital letters.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Words like 'town', 'river', 'fort', and 'queen' are Common Nouns and start with lowercase letters inside a sentence.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! General naming words are common nouns, whereas specific names like Maheshwar or Ahilyabai are proper nouns.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL contributions of Devi Ahilyabai Holkar highlighted in the chapter:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Welcoming and supporting master handloom weavers in Maheshwar" },
            { id: "b", text: "Building grand stone ghats along the Narmada" },
            { id: "c", text: "Building schools and dharamshalas for travellers and pilgrims" },
            { id: "d", text: "Closing down all weaving looms in Madhya Pradesh" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Queen Ahilyabai Holkar nurtured handloom weavers and built ghats, schools, and rest houses for public welfare.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
