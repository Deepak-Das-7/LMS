import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS3_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Santoor (NCERT Class 3) — Complete reading, poetry appreciation, phonics, vocabulary, and foundational English grammar across all 12 chapters.",
  books: [
    {
      title: "Class 3 Santoor — Complete English Grammar & Vocabulary Handbook",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable study companion covering chapter summaries, key word meanings, rhyming patterns, naming words, describing words, action words, and grammar rules across all 12 chapters of Class 3 Santoor.",
      fileName: "class3-santoor-english-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1 & 2: Fun with Friends & Toys and Games (Ch. 1 - 6)",
          lines: [
            "1. Colours: Nature colours, rhyming words (blue/true, green/seen), naming words (nouns).",
            "2. Badal and Moti: Caring for pets, loyalty, past-tense action words (verbs), pronouns (he, she, it).",
            "3. Best Friends: Teamwork among Circle, Square, Triangle, and Rectangle; shape adjectives.",
            "4. Out in the Garden: Action words (skipping, swinging, running, playing) and -ing forms.",
            "5. Talking Toys: Toy shop vocabulary, singular and plural nouns (-s, -es), polite conversation.",
            "6. Paper Boats: Rabindranath Tagore's poem/prose inspiration, floating vs sinking, prepositions (in, on, under).",
          ],
        },
        {
          heading: "Unit 3 & 4: Good Food & The Sky (Ch. 7 - 12)",
          lines: [
            "7. The Big Laddoo: Sharing food joyfully, describing words (adjectives of size and taste).",
            "8. Thank God: Gratitude for crops, seasons, and hard work of farmers; opposite words (antonyms).",
            "9. Madhu's Wish: Golden touch lesson, kindness matters more than greed, articles (a, an, the).",
            "10. Night: Quiet beauty of moon and stars, rhyming pairs, comparing day and night activities.",
            "11. Chanda Mama Counts the Stars: Story of curiosity and counting; question words (who, what, how many).",
            "12. Chandrayaan: India's Moon mission, ISRO scientists, curiosity about space, compound words (spacecraft, moonlight).",
          ],
        },
        {
          heading: "Core Class 3 Grammar Quick Reference",
          lines: [
            "Nouns (Naming Words): Person (Badal), Place (garden), Animal (Moti), Thing (boat).",
            "Pronouns: I, you, he, she, it, we, they replace nouns to avoid repetition.",
            "Adjectives (Describing Words): big laddoo, blue sky, little boat, bright star.",
            "Verbs (Action Words): run, jump, float, count, shine, share. Add -ing for ongoing actions.",
            "Articles: Use 'a' before consonant sounds (a boat), 'an' before vowel sounds (an ant, an apple).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 3 English — Santoor Units 1 & 2 Assessment",
      description:
        "Unit test covering Colours, Badal and Moti, Best Friends, Out in the Garden, Talking Toys, and Paper Boats.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Colours",
        "Badal and Moti",
        "Best Friends",
        "Out in the Garden",
        "Talking Toys",
        "Paper Boats",
      ],
    },
    {
      title: "Class 3 English — Santoor Units 3 & 4 Assessment",
      description:
        "Unit test covering The Big Laddoo, Thank God, Madhu’s Wish, Night, Chanda Mama Counts the Stars, and Chandrayaan.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "The Big Laddoo",
        "Thank God",
        "Madhu’s Wish",
        "Night",
        "Chanda Mama Counts the Stars",
        "Chandrayaan",
      ],
    },
  ],
  chapters: [
    {
      title: "Colours",
      description:
        "Unit 1 – Fun with Friends. Poem celebrating colours in everyday objects, nature, and crayons.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><em>Colours</em> is the joyful opening poem of <strong>Unit 1 (Fun with Friends)</strong> in NCERT <em>Santoor</em>. It invites young readers to observe how different friends hold different coloured crayons and paint the world around them—blue sky, green trees, red apples, yellow sun, and bright rainbows.</p>
        <ul>
          <li>Appreciate how sharing crayons helps everyone create a brighter picture together.</li>
          <li>Identify <strong>naming words (nouns)</strong> and <strong>describing words (adjectives)</strong> for colours.</li>
          <li>Recognize <strong>rhyming pairs</strong> and read poetry with rhythm and expression.</li>
        </ul>

        <h2>2. Key Theme & Poem Highlights</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Theme — Sharing & Togetherness</span>
          <p>Even if each child has only a few crayons, when friends share their red, yellow, blue, and green crayons, everyone gets every colour needed to paint a complete rainbow.</p>
        </div>

        <h2>3. Vocabulary & Colour-Object Table</h2>
        <table>
          <thead>
            <tr>
              <th>Word / Colour</th>
              <th>Meaning / Use</th>
              <th>Example from Nature</th>
              <th>Grammar Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Blue</span></td>
              <td>Colour of a clear daytime sky</td>
              <td>Blue sky, blue ocean</td>
              <td>Adjective (Describing word)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Green</span></td>
              <td>Colour of fresh leaves and grass</td>
              <td>Green leaves, green parrot</td>
              <td>Adjective</td>
            </tr>
            <tr>
              <td><span class="note-formula">Yellow</span></td>
              <td>Bright colour like sunlight</td>
              <td>Yellow sunflower, banana</td>
              <td>Adjective</td>
            </tr>
            <tr>
              <td><span class="note-formula">Crayon</span></td>
              <td>Coloured wax stick for drawing</td>
              <td>A box of crayons</td>
              <td>Noun (Naming word)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Share</span></td>
              <td>Let others use what you have</td>
              <td>Friends share crayons</td>
              <td>Verb (Action word)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Grammar Focus & Solved Textual Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Naming Words vs Describing Words</span>
          <p><strong>Question:</strong> Separate the describing word (colour) and naming word (object) in: <em>"A yellow mango"</em> and <em>"A green leaf"</em>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>In <em>"A yellow mango"</em>: <strong>yellow</strong> describes the colour (Adjective), and <strong>mango</strong> names the fruit (Noun).</li>
            <li>In <em>"A green leaf"</em>: <strong>green</strong> is the describing word (Adjective), and <strong>leaf</strong> is the naming word (Noun).</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Finding Rhyming Words</span>
          <p><strong>Question:</strong> Write one rhyming word each for: <em>red</em>, <em>blue</em>, <em>green</em>, and <em>sun</em>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>red</strong> &rarr; bed / said / fed</li>
            <li><strong>blue</strong> &rarr; true / glue / shoe</li>
            <li><strong>green</strong> &rarr; seen / queen / clean</li>
            <li><strong>sun</strong> &rarr; fun / run / bun</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Comprehension Check</span>
          <p><strong>Question:</strong> Why are the friends happy even when they do not have all the colours in their own hands?</p>
          <p><strong>Solution:</strong> Because they <strong>share</strong> their crayons with one another! Sharing turns a few crayons into a full set of colours for everyone.</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Spelling & Grammar Tip</span>
          <ul>
            <li>Check spellings carefully: <strong>c-r-a-y-o-n</strong>, <strong>y-e-l-l-o-w</strong>, <strong>p-u-r-p-l-e</strong>, <strong>o-r-a-n-g-e</strong>.</li>
            <li>In sentences, the colour word usually comes <em>before</em> the naming word: say <em>"a red rose"</em>, not <em>"a rose red"</em>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Colours — Grammar & Rhyming Pocket Sheet",
          description: "Quick revision sheet for colour adjectives, nouns, and rhyming words.",
          htmlContent: `
            <h2>Colours: Quick Revision</h2>
            <ul>
              <li><strong>Formula:</strong> <span class="note-formula">Article (a/an) + Colour (Adjective) + Object (Noun)</span> &rarr; <em>a blue kite</em>, <em>an orange ball</em>.</li>
              <li><strong>Rainbow Order (VIBGYOR):</strong> Violet, Indigo, Blue, Green, Yellow, Orange, Red.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which colour is the clear daytime sky described as in 'Colours'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Green" },
            { id: "b", text: "Blue" },
            { id: "c", text: "Brown" },
            { id: "d", text: "Black" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A clear daytime sky appears blue, while green is the colour of leaves and grass.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the phrase 'a yellow sunflower', the word 'yellow' is a naming word (noun).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Yellow' tells us about the sunflower, so it is a describing word (adjective). 'Sunflower' is the naming word (noun).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following word pairs rhyme with each other?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "blue – true" },
            { id: "b", text: "red – bed" },
            { id: "c", text: "green – yellow" },
            { id: "d", text: "sun – fun" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Blue/true, red/bed, and sun/fun end with matching sounds. Green and yellow do not rhyme.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What lesson does the poem 'Colours' teach friends when drawing together?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hide your crayons from others" },
            { id: "b", text: "Draw only with black pencils" },
            { id: "c", text: "Share crayons so everyone has every colour" },
            { id: "d", text: "Never draw outside the classroom" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem highlights sharing crayons among friends so all can enjoy every colour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In grammar, what kind of word is 'crayon'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A naming word (noun)" },
            { id: "b", text: "An action word (verb)" },
            { id: "c", text: "A joining word (conjunction)" },
            { id: "d", text: "A question word" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A crayon is an object (a coloured wax stick), so 'crayon' is a naming word (noun).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which phrase places the colour word (adjective) and naming word (noun) in the RIGHT English order?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "a rose red" },
            { id: "b", text: "a red rose" },
            { id: "c", text: "rose a red" },
            { id: "d", text: "red a rose" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In English, the describing colour word comes before the naming word: 'a red rose'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the rainbow colour order VIBGYOR, which colour does the letter 'I' stand for?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ivory" },
            { id: "b", text: "Indigo" },
            { id: "c", text: "Ice" },
            { id: "d", text: "Iris" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "VIBGYOR stands for Violet, Indigo, Blue, Green, Yellow, Orange, and Red.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the sentence 'Friends share crayons', the word 'share' is an action word (verb).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 'Share' tells us what the friends do, so it is an action word (verb).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL phrases that follow the pattern 'a/an + colour + object' correctly:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "a blue kite" },
            { id: "b", text: "an orange ball" },
            { id: "c", text: "a yellow mango" },
            { id: "d", text: "an red apple" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'Blue' and 'yellow' start with consonant sounds (use 'a'); 'orange' starts with a vowel sound (use 'an'). 'An red apple' is incorrect.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Badal and Moti",
      description:
        "Unit 1 – Fun with Friends. Heartwarming story of a boy named Badal, his mother, and his loyal pet puppy Moti.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Introduction</h2>
        <p><em>Badal and Moti</em> tells the touching story of a boy named <strong>Badal</strong> who finds a shivering puppy during heavy rain and brings it home. With his mother's permission, Badal names the puppy <strong>Moti</strong>, feeds him, and cares for him—and Moti soon returns that love by saving Badal when he slips into a deep pit.</p>
        <ul>
          <li>Understand empathy and kindness toward animals.</li>
          <li>Learn <strong>pronouns</strong> (<em>he, she, it, they</em>) and simple past-tense verbs.</li>
          <li>Answer reading comprehension questions using clues from the story.</li>
        </ul>

        <h2>2. Story Flow & Key Moral</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Plot Summary</span>
          <p>1. Badal finds a wet puppy shivering near a tree in the rain.<br/>
          2. His mother welcomes the puppy into the house and feeds it warm milk and bread.<br/>
          3. Badal names the puppy <strong>Moti</strong>; they play together every day.<br/>
          4. One evening, Badal slips into a muddy pit while walking back. Moti barks loudly and leads Badal's mother to rescue him!</p>
        </div>

        <h2>3. Vocabulary & Grammar Table</h2>
        <table>
          <thead>
            <tr>
              <th>New Word</th>
              <th>Meaning</th>
              <th>Opposite / Related Word</th>
              <th>Sentence Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Shivering</span></td>
              <td>Shaking slightly from cold or fear</td>
              <td>Warm / Steady</td>
              <td>The puppy was shivering in the rain.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Loyal</span></td>
              <td>Always faithful and caring</td>
              <td>Unfaithful</td>
              <td>Moti was a loyal friend to Badal.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Pit</span></td>
              <td>A deep hole in the ground</td>
              <td>Mound / Hill</td>
              <td>Badal slipped into a muddy pit.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Slip</span></td>
              <td>Lose balance on a wet surface</td>
              <td>Slipped (past tense)</td>
              <td>Be careful not to slip on wet grass.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Questions & Grammar Practice</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Story Comprehension</span>
          <p><strong>Question:</strong> How did Moti help Badal when Badal fell into the pit?</p>
          <p><strong>Solution:</strong> Moti followed Badal's scent, stood near the pit barking loudly, and ran back to alert Badal's mother and neighbours so they could pull Badal out safely.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Using Pronouns Correctly</span>
          <p><strong>Question:</strong> Replace the underlined nouns with <em>he, she,</em> or <em>it</em>: (a) <u>Badal</u> loves dogs. (b) <u>Mother</u> gave warm milk. (c) <u>The puppy</u> wagged its tail.</p>
          <p><strong>Solution:</strong> (a) <strong>He</strong> loves dogs. (b) <strong>She</strong> gave warm milk. (c) <strong>It</strong> wagged its tail.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Past Tense Action Words</span>
          <p><strong>Question:</strong> Change to past tense: <em>find, bark, slip, save</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">find &rarr; found</span>, <span class="note-formula">bark &rarr; barked</span>, <span class="note-formula">slip &rarr; slipped</span>, <span class="note-formula">save &rarr; saved</span>.</p>
        </div>

        <h2>5. Caution & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistake</span>
          <p>Remember that <strong>find</strong> does NOT become <em>finded</em> in past tense! Its correct past form is <strong>found</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Where did Badal first find the puppy Moti?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inside a classroom" },
            { id: "b", text: "Shivering outside in the rain" },
            { id: "c", text: "At a railway station" },
            { id: "d", text: "On a boat" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Badal found the tiny wet puppy shivering in the rain and brought him home.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Moti ran away and left Badal alone when Badal slipped into a pit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Moti barked and brought help from Badal's mother to rescue Badal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pronoun correctly replaces 'Badal's mother' in: 'Badal's mother smiled kindly'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He" },
            { id: "b", text: "It" },
            { id: "c", text: "She" },
            { id: "d", text: "They" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'She' is the pronoun used for one female person.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about caring for pets shown in the story:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Giving food and warm shelter" },
            { id: "b", text: "Showing kindness and patience" },
            { id: "c", text: "Leaving pets out in heavy rain" },
            { id: "d", text: "Playing and spending time with them" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Badal and his mother sheltered, fed, loved, and played with Moti; they never left him out in the rain.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the word 'shivering' mean in 'Badal and Moti'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sleeping deeply" },
            { id: "b", text: "Shaking slightly from cold or fear" },
            { id: "c", text: "Running very fast" },
            { id: "d", text: "Barking joyfully" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The wet puppy was shivering—shaking lightly because he was cold in the rain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the correct past-tense forms of 'find' and 'slip'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "finded and sliped" },
            { id: "b", text: "found and slipped" },
            { id: "c", text: "founds and slips" },
            { id: "d", text: "finding and slipping" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Find' changes irregularly to 'found', and 'slip' doubles the 'p' to become 'slipped'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Moti bark loudly near the muddy pit instead of staying quiet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because he wanted to chase a butterfly" },
            { id: "b", text: "To alert Badal's mother and neighbours so they could rescue Badal" },
            { id: "c", text: "Because he forgot the way back home" },
            { id: "d", text: "To scare away Badal's friends" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Moti followed Badal's scent to the pit and barked loudly to lead Badal's mother and neighbours to save him.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'The puppy wagged its tail', the pronoun 'It' can correctly replace 'The puppy'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! We use 'it' as a pronoun for a single animal or thing ('It wagged its tail').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sentences that use the RIGHT past-tense action word:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Badal found a shivering puppy in the rain." },
            { id: "b", text: "Moti barked loudly near the muddy pit." },
            { id: "c", text: "Badal's mother saved him safely." },
            { id: "d", text: "Badal finded a puppy under a tree." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'Found', 'barked', and 'saved' are correct past-tense forms; 'finded' is incorrect.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Best Friends",
      description:
        "Unit 1 – Fun with Friends. Story where Circle, Square, Triangle, and Rectangle quarrel and learn teamwork.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><em>Best Friends</em> brings four geometric shapes—<strong>Circle, Square, Triangle, and Rectangle</strong>—to life! Each shape boasts that it is the best, until a wise friend helps them see that when they join together, they can build houses, trees, trains, and rockets.</p>
        <ul>
          <li>Connect English reading with everyday 2D shapes.</li>
          <li>Learn <strong>comparing words</strong> (<em>best, better, round, straight, sharp</em>) and dialogue punctuation.</li>
          <li>Understand why cooperation is stronger than pride.</li>
        </ul>

        <h2>2. Shape Characters & Strengths Table</h2>
        <table>
          <thead>
            <tr>
              <th>Shape Friend</th>
              <th>What It Boasted About</th>
              <th>Real-Life Objects</th>
              <th>Role in Teamwork</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Circle</span></td>
              <td>Smooth and round, no sharp corners</td>
              <td>Sun, wheel, roti, coin</td>
              <td>Forms wheels &amp; sun</td>
            </tr>
            <tr>
              <td><span class="note-formula">Square</span></td>
              <td>Four equal straight sides</td>
              <td>Chessboard, window, slice of bread</td>
              <td>Forms strong walls of a house</td>
            </tr>
            <tr>
              <td><span class="note-formula">Triangle</span></td>
              <td>Three sides and pointed top</td>
              <td>Samosa, mountain peak, tent</td>
              <td>Forms roofs &amp; pine trees</td>
            </tr>
            <tr>
              <td><span class="note-formula">Rectangle</span></td>
              <td>Two long and two short sides</td>
              <td>Door, notebook, blackboard</td>
              <td>Forms doors &amp; train coaches</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Core Moral & Dialogue Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Did They Stop Arguing?</span>
          <p>A wise star/bird reminded them that <strong>alone</strong> they are only simple lines and curves, but <strong>together</strong> they can create wonderful pictures! Everyone has unique strengths.</p>
        </div>

        <h2>4. Solved Textual & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Building a Picture Together</span>
          <p><strong>Question:</strong> Which shapes would you combine to draw a hut with a door and a sun in the sky?</p>
          <p><strong>Solution:</strong> Use a <strong>Triangle</strong> for the slanted roof, a <strong>Square</strong> for the walls, a <strong>Rectangle</strong> for the tall door, and a <strong>Circle</strong> for the bright sun.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Opposites (Antonyms)</span>
          <p><strong>Question:</strong> Match each word from the lesson with its opposite: <em>best, friend, sharp, together</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">best &harr; worst</span>, <span class="note-formula">friend &harr; enemy</span>, <span class="note-formula">sharp &harr; blunt/smooth</span>, <span class="note-formula">together &harr; alone</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Using 'is' vs 'are'</span>
          <p><strong>Question:</strong> Fill in <em>is</em> or <em>are</em>: (a) Circle ____ round. (b) All four shapes ____ best friends.</p>
          <p><strong>Solution:</strong> (a) Circle <strong>is</strong> round (one shape = singular). (b) All four shapes <strong>are</strong> best friends (many shapes = plural).</p>
        </div>

        <h2>5. Common Mistakes to Watch</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Square vs Rectangle</span>
          <p>Do not confuse a square with a rectangle! A <strong>square</strong> has all 4 sides <em>equal</em>, whereas a <strong>rectangle</strong> has opposite sides equal (two longer, two shorter).</p>
        </div>
      `,
      questions: [
        {
          text: "Which four characters are friends in the story 'Best Friends'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lion, Tiger, Deer, and Fox" },
            { id: "b", text: "Circle, Square, Triangle, and Rectangle" },
            { id: "c", text: "Red, Blue, Green, and Yellow" },
            { id: "d", text: "Sun, Moon, Star, and Cloud" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The four characters are geometric shapes: Circle, Square, Triangle, and Rectangle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which shape has three sides and looks like a pointed roof?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Circle" },
            { id: "b", text: "Square" },
            { id: "c", text: "Triangle" },
            { id: "d", text: "Oval" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A triangle has three sides and three corners, making it ideal for roofs or tents.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A circle has four straight corners.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A circle is completely round and has no corners or straight sides.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct lessons from 'Best Friends':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Every friend has special qualities." },
            { id: "b", text: "Working together creates wonderful results." },
            { id: "c", text: "Boasting makes friendships stronger." },
            { id: "d", text: "We should respect differences." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "The story teaches respect, recognizing everyone's strengths, and teamwork—not boasting.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which shape friend has four EQUAL straight sides and forms strong walls of a house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Circle" },
            { id: "b", text: "Square" },
            { id: "c", text: "Triangle" },
            { id: "d", text: "Oval" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A square has four equal straight sides and four corners, ideal for house walls and windows.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the opposites (antonyms) of 'together' and 'sharp'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "alone and blunt/smooth" },
            { id: "b", text: "friends and pointed" },
            { id: "c", text: "team and straight" },
            { id: "d", text: "happy and bright" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The opposite of 'together' is 'alone', and the opposite of 'sharp' is 'blunt' or 'smooth'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sentence uses 'is' and 'are' CORRECTLY?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Circle are round, and all four shapes is best friends." },
            { id: "b", text: "Circle is round, and all four shapes are best friends." },
            { id: "c", text: "All four shapes is best friends." },
            { id: "d", text: "Triangle are three-sided." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Use 'is' with a singular noun (Circle) and 'are' with a plural noun (all four shapes).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A square and a rectangle are identical because both always have four equal sides.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! A square has all 4 sides equal, whereas a rectangle has opposite sides equal (two longer and two shorter).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL real-life objects that have a RECTANGLE shape:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A classroom door" },
            { id: "b", text: "A notebook" },
            { id: "c", text: "A blackboard" },
            { id: "d", text: "A round coin" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A door, notebook, and blackboard are rectangles (two long sides and two short sides); a coin is a circle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Out in the Garden",
      description:
        "Unit 2 – Toys and Games. Energetic poem about children running, jumping, swinging, and playing games outdoors.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><em>Out in the Garden</em> begins <strong>Unit 2 (Toys and Games)</strong> with cheerful energy! Children go out in the fresh air to run, skip, hop, slide, swing, and play hide-and-seek together.</p>
        <ul>
          <li>Identify outdoor action words (<strong>verbs</strong>) and their <span class="note-formula">-ing</span> continuous forms.</li>
          <li>Discover the value of outdoor play for physical fitness and joy.</li>
          <li>Practice framing short sentences describing what friends are doing right now.</li>
        </ul>

        <h2>2. Action Words (Verbs) Table</h2>
        <table>
          <thead>
            <tr>
              <th>Base Verb</th>
              <th>Continuous Form (-ing)</th>
              <th>Past Form</th>
              <th>Example Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">run</span></td>
              <td>running</td>
              <td>ran</td>
              <td>Meera is running across the lawn.</td>
            </tr>
            <tr>
              <td><span class="note-formula">skip</span></td>
              <td>skipping</td>
              <td>skipped</td>
              <td>Two friends are skipping with a rope.</td>
            </tr>
            <tr>
              <td><span class="note-formula">swing</span></td>
              <td>swinging</td>
              <td>swung</td>
              <td>Rohan is swinging high under the tree.</td>
            </tr>
            <tr>
              <td><span class="note-formula">slide</span></td>
              <td>sliding</td>
              <td>slid</td>
              <td>Children are sliding down happily.</td>
            </tr>
            <tr>
              <td><span class="note-formula">bounce</span></td>
              <td>bouncing</td>
              <td>bounced</td>
              <td>Aman is bouncing a big red ball.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Spelling Rule for Adding -ing</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Add -ing Correctly</span>
          <ul>
            <li><strong>Short word ending in single vowel + consonant:</strong> Double the last letter! <span class="note-formula">run &rarr; running</span>, <span class="note-formula">hop &rarr; hopping</span>, <span class="note-formula">skip &rarr; skipping</span>.</li>
            <li><strong>Word ending in silent 'e':</strong> Drop the 'e' before adding -ing! <span class="note-formula">slide &rarr; sliding</span>, <span class="note-formula">bounce &rarr; bouncing</span>.</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Complete with Action Words</span>
          <p><strong>Question:</strong> Fill in the blanks using <em>swinging, throwing, kicking</em>: (a) Kabir is ____ a football. (b) Sara is ____ a ball to her friend. (c) Anu is ____ on the park swing.</p>
          <p><strong>Solution:</strong> (a) <strong>kicking</strong>, (b) <strong>throwing</strong>, (c) <strong>swinging</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Indoor vs Outdoor Games</span>
          <p><strong>Question:</strong> Sort these games: <em>Hopscotch, Chess, Kho-Kho, Ludo</em>.</p>
          <p><strong>Solution:</strong> <strong>Outdoor games:</strong> Hopscotch, Kho-Kho (played in open spaces/gardens). <strong>Indoor games:</strong> Chess, Ludo.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Safety in the Garden</span>
          <p><strong>Question:</strong> Write two safety rules children should follow while playing in a park.</p>
          <p><strong>Solution:</strong> 1. Wait for your turn on the slide and swing without pushing anyone. 2. Do not pluck flowers or litter the grass.</p>
        </div>

        <h2>5. Common Mistakes & Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Spelling Caution</span>
          <p>Watch out for <strong>skipping</strong> (double 'p') and <strong>sliding</strong> (no 'e' before -ing).</p>
        </div>
      `,
      questions: [
        {
          text: "Which word is an action word (verb) from 'Out in the Garden'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bench" },
            { id: "b", text: "Hopping" },
            { id: "c", text: "Grass" },
            { id: "d", text: "Swing-set" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Hopping describes an action, whereas bench, grass, and swing-set are naming words (nouns).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct -ing spelling of 'skip'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "skiping" },
            { id: "b", text: "skipping" },
            { id: "c", text: "skipeing" },
            { id: "d", text: "skipng" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In short CVC words like 'skip', double the final consonant 'p' before adding -ing: skipping.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Playing outdoors in a garden helps children stay active and healthy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Running, jumping, and playing in open fresh air build strength and keep children healthy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL activities children enjoy in the garden:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bouncing a ball" },
            { id: "b", text: "Sliding down a slide" },
            { id: "c", text: "Skipping with a rope" },
            { id: "d", text: "Pushing friends off the swing" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Bouncing, sliding, and skipping are safe fun games; pushing others is unsafe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the correct past forms of the action words 'run' and 'swing'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "runned and swinged" },
            { id: "b", text: "ran and swung" },
            { id: "c", text: "running and swinging" },
            { id: "d", text: "runs and swings" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The irregular past form of 'run' is 'ran', and the past form of 'swing' is 'swung'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct -ing spelling of 'slide' and 'bounce'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "slideing and bounceing" },
            { id: "b", text: "sliding and bouncing" },
            { id: "c", text: "slidding and bounccing" },
            { id: "d", text: "slideng and bounceng" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "For words ending in a silent 'e' (slide, bounce), drop the 'e' before adding -ing: sliding, bouncing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which game is played OUTDOORS in an open garden or playground rather than indoors on a board?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chess" },
            { id: "b", text: "Ludo" },
            { id: "c", text: "Kho-Kho" },
            { id: "d", text: "Snakes and Ladders" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Kho-Kho and Hopscotch are energetic outdoor games played in open spaces, while Chess and Ludo are indoor board games.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When adding '-ing' to the short action word 'hop', you write 'hoping' with a single 'p'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! 'hop' doubles the final 'p' to become 'hopping' ('hoping' comes from 'hope').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL good safety and nature-care rules while playing in a park:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wait for your turn on the slide and swing" },
            { id: "b", text: "Do not pluck garden flowers" },
            { id: "c", text: "Put wrappers in a dustbin instead of littering the grass" },
            { id: "d", text: "Push friends off the swing to go faster" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Taking turns, protecting flowers, and keeping the park clean are safe, responsible habits.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Talking Toys",
      description:
        "Unit 2 – Toys and Games. Story set in a lively toy shop featuring traditional Indian toys and singular/plural rules.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><em>Talking Toys</em> takes us inside a colourful toy shop full of traditional and modern Indian toys—wooden horses, spinning tops (<em>lattu</em>), clay dolls (<em>Channapatna</em> and <em>Kondapalli</em> toys), toy trains, and stuffed elephants! When the shop closes at night, the toys come alive and talk excitedly about which child will take them home.</p>
        <ul>
          <li>Learn names of traditional Indian toys and handmade crafts.</li>
          <li>Master <strong>Singular and Plural Nouns</strong> (<span class="note-formula">-s, -es, -ies</span>).</li>
          <li>Use polite expressions like <em>"Please", "Thank you",</em> and <em>"May I see..."</em>.</li>
        </ul>

        <h2>2. Singular & Plural Rules Table</h2>
        <table>
          <thead>
            <tr>
              <th>Rule</th>
              <th>Singular (One)</th>
              <th>Plural (Many)</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Add <span class="note-formula">-s</span></td>
              <td>doll, top, kite</td>
              <td>dolls, tops, kites</td>
              <td>Three wooden tops</td>
            </tr>
            <tr>
              <td>Add <span class="note-formula">-es</span> (after s, sh, ch, x, o)</td>
              <td>box, bus, watch</td>
              <td>boxes, buses, watches</td>
              <td>Two toy boxes</td>
            </tr>
            <tr>
              <td>Change <span class="note-formula">-y</span> to <span class="note-formula">-ies</span></td>
              <td>pony, baby, story</td>
              <td>ponies, babies, stories</td>
              <td>Five bedtime stories</td>
            </tr>
            <tr>
              <td>Irregular Plural</td>
              <td>child, foot, tooth</td>
              <td>children, feet, teeth</td>
              <td>Happy children playing</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Cultural Connection — Traditional Indian Toys</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Eco-Friendly Crafts</span>
          <p>Traditional toys like <strong>wooden tops (lattu)</strong>, <strong>Channapatna lacquer toys</strong> (Karnataka), and <strong>clay whistles</strong> are made from wood, clay, and natural vegetable colours instead of harmful plastic.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Write Plurals</span>
          <p><strong>Question:</strong> Change to plural: <em>toy, box, child, balloon</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">toy &rarr; toys</span> (vowel before y, so just add -s), <span class="note-formula">box &rarr; boxes</span>, <span class="note-formula">child &rarr; children</span>, <span class="note-formula">balloon &rarr; balloons</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Polite Shop Dialogue</span>
          <p><strong>Question:</strong> How should a child ask the shopkeeper for a wooden train politely?</p>
          <p><strong>Solution:</strong> <em>"Excuse me, Uncle. May I please see that wooden toy train? Thank you!"</em></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Describing Toys</span>
          <p><strong>Question:</strong> Add one describing word for each toy: <em>____ drum</em>, <em>____ doll</em>, <em>____ top</em>.</p>
          <p><strong>Solution:</strong> <strong>noisy</strong> drum, <strong>smiling</strong> doll, <strong>spinning</strong> top.</p>
        </div>

        <h2>5. Common Mistakes to Avoid</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch the 'y' Rule!</span>
          <p>Why is <em>toy</em> &rarr; <strong>toys</strong> (not <em>toies</em>), while <em>pony</em> &rarr; <strong>ponies</strong>? Because in <em>toy</em>, a vowel (<strong>o</strong>) comes before <em>y</em>, so simply add <strong>-s</strong>. In <em>pony</em>, a consonant (<strong>n</strong>) comes before <em>y</em>, so change <em>y</em> to <strong>-ies</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "What is the correct plural form of 'box'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "boxs" },
            { id: "b", text: "boxes" },
            { id: "c", text: "boxies" },
            { id: "d", text: "boxen" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Words ending in x, s, ch, or sh take -es in the plural: box -> boxes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The correct plural of 'toy' is 'toies'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Because a vowel ('o') comes before 'y' in 'toy', we simply add -s to make 'toys'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of these are traditional eco-friendly toys?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wooden spinning top (lattu)" },
            { id: "b", text: "Clay doll" },
            { id: "c", text: "Channapatna wooden horse" },
            { id: "d", text: "Battery-powered broken plastic gun" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Wooden tops, clay dolls, and Channapatna wooden toys are traditional eco-friendly Indian toys.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the plural of 'child'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "childs" },
            { id: "b", text: "childes" },
            { id: "c", text: "children" },
            { id: "d", text: "childies" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Child' has an irregular plural form: 'children'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Indian state is famous for colourful traditional Channapatna wooden lacquer toys?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Karnataka" },
            { id: "b", text: "Punjab" },
            { id: "c", text: "Sikkim" },
            { id: "d", text: "Goa" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Channapatna wooden toys come from Karnataka and are coloured using natural vegetable dyes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the correct plural forms of 'pony' and 'story'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ponys and storys" },
            { id: "b", text: "ponies and stories" },
            { id: "c", text: "ponyies and storyies" },
            { id: "d", text: "pones and stores" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When a consonant comes before 'y' (pony, story), change 'y' to '-ies': ponies, stories.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sentence is the MOST polite way for a child to ask a shopkeeper to show a toy train?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Give me that train right now!" },
            { id: "b", text: "Excuse me, Uncle. May I please see that wooden toy train? Thank you!" },
            { id: "c", text: "Hey, throw the train over here." },
            { id: "d", text: "I want toys and I won't wait." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Polite expressions like 'Excuse me', 'May I please...', and 'Thank you' show good manners.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Traditional toys like wooden spinning tops (lattu) and clay whistles are made from natural materials instead of harmful plastic.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Traditional Indian toys are crafted from wood, clay, and natural vegetable colours.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL singular-to-plural pairs that correctly add '-es':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "box -> boxes" },
            { id: "b", text: "bus -> buses" },
            { id: "c", text: "watch -> watches" },
            { id: "d", text: "kite -> kitees" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Nouns ending in x, s, sh, or ch add '-es' (boxes, buses, watches). 'Kite' simply adds '-s' to become 'kites'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Paper Boats",
      description:
        "Unit 2 – Toys and Games. Story and activity inspired by floating paper boats on rainwater streams and writing one's name.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><em>Paper Boats</em> captures the magic of monsoon puddles and streams. A child folds sheets of paper into boats, writes her name and village on them, places little shiuli/garden flowers inside, and floats them down a running stream hoping someone in a faraway land will find them.</p>
        <ul>
          <li>Follow step-by-step instructions to fold a paper boat.</li>
          <li>Learn <strong>position words (prepositions)</strong>: <em>in, on, under, across, into</em>.</li>
          <li>Observe which objects <strong>float</strong> vs <strong>sink</strong> in water.</li>
        </ul>

        <h2>2. Position Words (Prepositions) Table</h2>
        <table>
          <thead>
            <tr>
              <th>Preposition</th>
              <th>Meaning / Position</th>
              <th>Example Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">on</span></td>
              <td>Touching the top surface</td>
              <td>The paper boat floats <strong>on</strong> the water.</td>
            </tr>
            <tr>
              <td><span class="note-formula">in</span></td>
              <td>Inside a space or container</td>
              <td>She placed tiny flowers <strong>in</strong> the boat.</td>
            </tr>
            <tr>
              <td><span class="note-formula">under</span></td>
              <td>Directly below something</td>
              <td>Fish swim <strong>under</strong> the wooden bridge.</td>
            </tr>
            <tr>
              <td><span class="note-formula">across</span></td>
              <td>From one side to the other</td>
              <td>The stream flows <strong>across</strong> the meadow.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Paper Boat Craft & Science Link</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Fold a Paper Boat (Sequence Words)</span>
          <p><strong>First,</strong> fold a rectangular sheet in half. <strong>Next,</strong> fold the top two corners inward into a triangle. <strong>Then,</strong> fold up the bottom flaps on both sides and open the centre into a square. <strong>Finally,</strong> pull the outer triangles gently apart to reveal your boat!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Choose the Correct Preposition</span>
          <p><strong>Question:</strong> Fill in with <em>in, on, under</em>: (a) A frog sat ____ a green leaf. (b) Coins sink ____ a bucket of water. (c) A cat slept ____ the table.</p>
          <p><strong>Solution:</strong> (a) <strong>on</strong>, (b) <strong>in</strong>, (c) <strong>under</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Float or Sink Test</span>
          <p><strong>Question:</strong> Predict whether a <em>dry leaf, iron nail, paper boat,</em> and <em>stone</em> will float or sink.</p>
          <p><strong>Solution:</strong> <strong>Float:</strong> dry leaf, paper boat. <strong>Sink:</strong> iron nail, stone.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Sequence Words</span>
          <p><strong>Question:</strong> Put these steps in order: <em>Float the boat in a puddle / Fold the paper neatly / Write your name on the boat</em>.</p>
          <p><strong>Solution:</strong> 1. Fold the paper neatly. 2. Write your name on the boat. 3. Float the boat in a puddle.</p>
        </div>

        <h2>5. Common Mistakes & Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <p>Use <strong>on</strong> when something rests on water's surface (<em>floats on water</em>) and <strong>into</strong> when showing movement entering water (<em>dropped into the stream</em>).</p>
        </div>
      `,
      questions: [
        {
          text: "Where do children write their names in the 'Paper Boats' lesson?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "On a blackboard" },
            { id: "b", text: "On the paper boats they float" },
            { id: "c", text: "On tree trunks" },
            { id: "d", text: "On heavy stones" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "They write their names and village on the paper boats hoping someone far away reads them.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct preposition: 'The boat is sailing ____ the stream.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "under" },
            { id: "b", text: "on" },
            { id: "c", text: "between" },
            { id: "d", text: "behind" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A boat moves along the top surface of water, so we say 'sailing on the stream'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A heavy stone floats easily on water just like a paper boat.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A stone is heavy and dense, so it sinks to the bottom, whereas a light paper boat floats.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sequence words used to explain steps in order:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "First" },
            { id: "b", text: "Next" },
            { id: "c", text: "Finally" },
            { id: "d", text: "Yesterday" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "First, Next, Then, and Finally show the step-by-step order of instructions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the right preposition: 'A tired cat slept ____ the table.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "into" },
            { id: "b", text: "under" },
            { id: "c", text: "across" },
            { id: "d", text: "between" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Under' means directly below something, so the cat slept under the table.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of these objects will SINK to the bottom when placed in a bucket of water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A dry leaf" },
            { id: "b", text: "A folded paper boat" },
            { id: "c", text: "An iron nail" },
            { id: "d", text: "A small feather" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An iron nail is heavy and dense, so it sinks in water, whereas a dry leaf, feather, and paper boat float.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which order of steps is CORRECT when making and floating a paper boat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Float the boat -> Fold the paper -> Write your name" },
            { id: "b", text: "Fold the paper neatly -> Write your name on the boat -> Float it in a puddle" },
            { id: "c", text: "Write your name in water -> Tear the paper -> Fold the puddle" },
            { id: "d", text: "Put stones in the paper -> Throw it away -> Fold" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "First fold the paper into a boat, next write your name on it, and finally float it in water.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "We use the preposition 'into' to show movement entering water, as in 'She dropped a flower into the stream.'",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 'On' shows resting on the surface, while 'into' shows movement entering inside.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL items that normally FLOAT on water:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A dry leaf" },
            { id: "b", text: "A folded paper boat" },
            { id: "c", text: "A light wooden twig" },
            { id: "d", text: "A heavy stone" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Dry leaves, paper boats, and light twigs float on water, while a heavy stone sinks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Big Laddoo",
      description:
        "Unit 3 – Good Food. Humorous poem imagining a giant laddoo shared by everyone in the village.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><em>The Big Laddoo</em> opens <strong>Unit 3 (Good Food)</strong> with an imaginative rhyme! Imagine if all the little laddoos in the world became one <strong>big laddoo</strong>, and all the children became one big child, and the sea became a bowl of milk—how joyful sharing food would be!</p>
        <ul>
          <li>Enjoy exaggeration and playful imagery in poetry.</li>
          <li>Learn <strong>describing words (adjectives)</strong> for food: taste, size, shape, and texture.</li>
          <li>Identify <strong>compound words</strong> and rhyming patterns.</li>
        </ul>

        <h2>2. Describing Food — Adjectives Table</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Describing Words</th>
              <th>Food Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Taste</span></td>
              <td>sweet, sour, salty, spicy, tangy</td>
              <td>Sweet laddoo, tangy tamarind</td>
            </tr>
            <tr>
              <td><span class="note-formula">Size &amp; Shape</span></td>
              <td>big, tiny, round, flat, oval</td>
              <td>Big round laddoo, flat chapati</td>
            </tr>
            <tr>
              <td><span class="note-formula">Texture</span></td>
              <td>soft, crunchy, crispy, juicy</td>
              <td>Soft idli, crunchy papad</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Key Idea</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Joy of Sharing Food</span>
          <p>Food tastes even sweeter when shared with family, friends, and neighbours during festivals and meals.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Pick the Describing Words</span>
          <p><strong>Question:</strong> Underline the adjectives: <em>"Grandmother made ten sweet, round laddoos on Diwali."</em></p>
          <p><strong>Solution:</strong> <strong>ten</strong> (number), <strong>sweet</strong> (taste), and <strong>round</strong> (shape) describe the noun <em>laddoos</em>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Singular & Plural Sweets</span>
          <p><strong>Question:</strong> Write plurals of: <em>laddoo, jalebi, mango, glass</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">laddoo &rarr; laddoos</span>, <span class="note-formula">jalebi &rarr; jalebis</span>, <span class="note-formula">mango &rarr; mangoes</span>, <span class="note-formula">glass &rarr; glasses</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Healthy vs Occasional Treats</span>
          <p><strong>Question:</strong> Why should we enjoy sweets like laddoos in small portions alongside fruits and grains?</p>
          <p><strong>Solution:</strong> Sweets give quick energy, while fruits, vegetables, pulses, and grains give vitamins and strength to grow healthy and protect our teeth.</p>
        </div>

        <h2>5. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Plural Watch: 'mango' vs 'laddoo'</span>
          <p><em>Mango</em> becomes <strong>mangoes</strong> (with -es), whereas <em>laddoo</em> becomes <strong>laddoos</strong> (just -s after double o).</p>
        </div>
      `,
      questions: [
        {
          text: "Which words best describe a laddoo?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sweet" },
            { id: "b", text: "Round" },
            { id: "c", text: "Bitter" },
            { id: "d", text: "Tasty" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A laddoo is round, sweet, and tasty—never bitter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 'The Big Laddoo', the word 'big' is an action word (verb).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Big' describes the size of the laddoo, so it is a describing word (adjective).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the plural of 'mango'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "mangos" },
            { id: "b", text: "mangoes" },
            { id: "c", text: "mangies" },
            { id: "d", text: "mangoen" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Mango ends in a consonant + o, so its standard plural is 'mangoes'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which value does sharing 'The Big Laddoo' highlight?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Eating alone in secret" },
            { id: "b", text: "Wasting leftover sweets" },
            { id: "c", text: "Sharing food joyfully with everyone" },
            { id: "d", text: "Throwing food into the sea" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The playful poem imagines everyone enjoying one giant treat together.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 'Grandmother made ten sweet, round laddoos', which describing word tells us the SHAPE of the laddoos?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ten" },
            { id: "b", text: "sweet" },
            { id: "c", text: "round" },
            { id: "d", text: "made" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Ten' tells the number, 'sweet' tells the taste, and 'round' describes the shape.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the correct plural forms of 'laddoo' and 'glass'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "laddooes and glasss" },
            { id: "b", text: "laddoos and glasses" },
            { id: "c", text: "laddoo and glassies" },
            { id: "d", text: "laddies and glassen" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Laddoo' takes -s after double 'o' (laddoos), and 'glass' ends in -ss so it takes -es (glasses).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should we enjoy sweets like laddoos in small portions alongside fruits, vegetables, and grains?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because sweets contain more vitamins than fresh vegetables" },
            { id: "b", text: "Because fruits, pulses, and grains give vitamins and strength to grow and protect teeth" },
            { id: "c", text: "Because eating only sweets makes bones grow fastest" },
            { id: "d", text: "Because grains have no energy at all" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sweets give quick energy as occasional treats, while fruits, vegetables, pulses, and grains give vital nutrients and protect teeth.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Words like 'soft', 'crunchy', and 'crispy' are adjectives that describe the texture of food.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Soft idli, crunchy papad, and crispy dosa use texture describing words.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL adjectives that describe the TASTE of food:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "sweet" },
            { id: "b", text: "sour" },
            { id: "c", text: "tangy" },
            { id: "d", text: "oval" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Sweet, sour, and tangy describe taste; 'oval' describes shape.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Thank God",
      description:
        "Unit 3 – Good Food. Story about a farmer and his wife learning to be grateful for whatever nature provides.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Summary</h2>
        <p><em>Thank God</em> tells the witty story of a farmer who grows huge watermelons and grapes. When he visits the king's palace carrying fruit as a gift, he watches the king get angry and realizes why small berries grow on tall trees while big pumpkins and watermelons grow on vines along the ground!</p>
        <ul>
          <li>Understand gratitude and why nature's design is wise.</li>
          <li>Learn <strong>opposite words (antonyms)</strong> and <strong>articles (a, an, the)</strong>.</li>
          <li>Respect the hard work of farmers who grow our food.</li>
        </ul>

        <h2>2. Vocabulary & Antonyms Table</h2>
        <table>
          <thead>
            <tr>
              <th>Word</th>
              <th>Meaning</th>
              <th>Opposite (Antonym)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Thankful / Grateful</span></td>
              <td>Feeling happy and saying thanks for what we have</td>
              <td>Ungrateful</td>
            </tr>
            <tr>
              <td><span class="note-formula">Huge</span></td>
              <td>Very big in size</td>
              <td>Tiny</td>
            </tr>
            <tr>
              <td><span class="note-formula">Ripe</span></td>
              <td>Ready to eat (sweet and mature)</td>
              <td>Unripe / Raw</td>
            </tr>
            <tr>
              <td><span class="note-formula">Wise</span></td>
              <td>Having good judgment and knowledge</td>
              <td>Foolish</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus — Articles (a, an, the)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Using 'a', 'an', and 'the'</span>
          <ul>
            <li><strong>a:</strong> Before singular nouns starting with a consonant sound (<span class="note-formula">a watermelon, a farmer, a grape</span>).</li>
            <li><strong>an:</strong> Before singular nouns starting with a vowel sound a, e, i, o, u (<span class="note-formula">an apple, an orange, an honest farmer</span>).</li>
            <li><strong>the:</strong> For a specific person, thing, or unique object (<span class="note-formula">the king, the sun, the Earth</span>).</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Story Wisdom</span>
          <p><strong>Question:</strong> Why did the farmer say "Thank God" when grapes fell on him instead of watermelons?</p>
          <p><strong>Solution:</strong> Because if heavy watermelons grew on tall trees instead of vines on the ground, a falling watermelon could have hurt him badly! Small grapes on vines/trees are much safer.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Fill in 'a', 'an', or 'the'</span>
          <p><strong>Question:</strong> (a) ____ farmer carried ____ basket of grapes. (b) Look at ____ bright sun. (c) She ate ____ orange.</p>
          <p><strong>Solution:</strong> (a) <strong>A</strong> farmer carried <strong>a</strong> basket of grapes. (b) Look at <strong>the</strong> bright sun. (c) She ate <strong>an</strong> orange.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Farmers & Food</span>
          <p><strong>Question:</strong> Why should we never waste food on our plate?</p>
          <p><strong>Solution:</strong> Farmers work hard in sun and rain for months to grow every grain, fruit, and vegetable. Not wasting food shows gratitude to farmers and nature.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Sound Matters for 'an'</span>
          <p>Always listen to the <em>starting sound</em>, not just the first letter! We say <strong>an hour</strong> (silent 'h', starts with vowel sound 'our') and <strong>a uniform</strong> (starts with 'yu' consonant sound).</p>
        </div>
      `,
      questions: [
        {
          text: "What fruits did the farmer grow in the story 'Thank God'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Watermelons" },
            { id: "b", text: "Grapes" },
            { id: "c", text: "Chocolates" },
            { id: "d", text: "Ice creams" },
          ],
          correctAnswers: ["a", "b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "The farmer grew watermelons and grapes on his farm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct article: 'The farmer gave ____ orange to his friend.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "a" },
            { id: "b", text: "an" },
            { id: "c", text: "the" },
            { id: "d", text: "two" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Orange' begins with a vowel sound, so we use 'an orange'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Watermelons grow high on tall coconut trees.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Watermelons are heavy fruits that grow on creepers along the ground.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the opposite (antonym) of 'unripe'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "tiny" },
            { id: "b", text: "ripe" },
            { id: "c", text: "sour" },
            { id: "d", text: "foolish" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Unripe means raw/not ready to eat; its opposite is ripe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the opposites (antonyms) of 'huge' and 'wise'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "big and smart" },
            { id: "b", text: "tiny and foolish" },
            { id: "c", text: "ripe and sweet" },
            { id: "d", text: "grateful and kind" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The opposite of 'huge' (very big) is 'tiny', and the opposite of 'wise' is 'foolish'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the farmer say 'Thank God' when small grapes fell on him instead of heavy watermelons?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because he did not like eating watermelons" },
            { id: "b", text: "Because if heavy watermelons grew high on tall trees, a falling one could hurt him badly" },
            { id: "c", text: "Because grapes are heavier than pumpkins" },
            { id: "d", text: "Because he wanted to climb a coconut tree" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The farmer realized nature is wise: heavy watermelons grow safely on ground vines while small grapes grow higher up.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sentence uses 'a', 'an', and 'the' CORRECTLY based on starting sounds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "We waited for a hour to see an uniform parade under a bright sun." },
            { id: "b", text: "We waited for an hour to see a uniform parade under the bright sun." },
            { id: "c", text: "We waited for an uniform parade for a hour." },
            { id: "d", text: "Look at an bright sun in a sky." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Hour' starts with a silent 'h' and vowel sound ('an hour'); 'uniform' starts with a 'yu' consonant sound ('a uniform'); and 'the bright sun' is unique.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "You should choose 'a' or 'an' by looking only at the first letter's spelling, never by listening to the starting sound.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Always listen to the starting sound—that is why we say 'an hour' and 'a uniform'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL good reasons why we should never waste food on our plate:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Farmers work hard in sun and rain for months to grow crops" },
            { id: "b", text: "Growing food uses precious soil, water, and care" },
            { id: "c", text: "Finishing our food shows gratitude to farmers and nature" },
            { id: "d", text: "Wasting food helps farmers grow sweeter fruits" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Not wasting food honours the hard work of farmers and respects nature's gifts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Madhu’s Wish",
      description:
        "Unit 3 – Good Food. Folk-style tale teaching that fresh food, water, and kindness are more precious than gold.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><em>Madhu’s Wish</em> tells of Madhu, a man who loved tasty food but received a strange boon from a magical tree—whatever he touched turned into <strong>gold</strong>! Soon, even his favourite laddoo, banana, and glass of water turned into hard, inedible gold. Hungry and thirsty, Madhu begged to undo the wish and learned that food, water, and love matter far more than gold.</p>
        <ul>
          <li>Understand the difference between greed and real human needs.</li>
          <li>Practice <strong>Wh- question words</strong> (<em>Who, What, Where, Why, When</em>).</li>
          <li>Use conjunctions <strong>and / but</strong> to join simple sentences.</li>
        </ul>

        <h2>2. Vocabulary & Question Words Table</h2>
        <table>
          <thead>
            <tr>
              <th>Question Word</th>
              <th>What It Asks About</th>
              <th>Example from Madhu's Wish</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Who</span></td>
              <td>Person</td>
              <td><strong>Who</strong> made the wish? (Madhu)</td>
            </tr>
            <tr>
              <td><span class="note-formula">What</span></td>
              <td>Thing or event</td>
              <td><strong>What</strong> happened to his water? (It turned to gold)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Where</span></td>
              <td>Place</td>
              <td><strong>Where</strong> did he sit to rest? (Under a tree)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Why</span></td>
              <td>Reason</td>
              <td><strong>Why</strong> did Madhu cry? (He could not eat or drink!)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Joining Sentences with 'and' vs 'but'</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Conjunction Rule</span>
          <ul>
            <li>Use <strong>and</strong> to add two similar ideas: <em>Madhu was hungry <strong>and</strong> thirsty.</em></li>
            <li>Use <strong>but</strong> to show a contrast or surprise: <em>He had plenty of gold, <strong>but</strong> he could not eat anything.</em></li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Cause & Effect</span>
          <p><strong>Question:</strong> Why did Madhu's happiness turn into sorrow?</p>
          <p><strong>Solution:</strong> At first he was thrilled to turn stones and leaves into gold. However, when his water and food also became solid gold, he could not drink or eat, so he became miserable.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Fill in 'and' or 'but'</span>
          <p><strong>Question:</strong> (a) Madhu loved sweets ____ fruits. (b) The plate was full of gold, ____ Madhu stayed hungry.</p>
          <p><strong>Solution:</strong> (a) <strong>and</strong> (both are things he loved). (b) <strong>but</strong> (shows contrast between having gold and being hungry).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Frame a Question</span>
          <p><strong>Question:</strong> Frame a question whose answer is: <em>"Madhu sat under a shady tree."</em></p>
          <p><strong>Solution:</strong> <em>Where did Madhu sit?</em></p>
        </div>

        <h2>5. Moral & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Takeaway</span>
          <p>Gold cannot quench thirst or satisfy hunger. Always value clean water, nourishing food, and kindness over greed.</p>
        </div>
      `,
      questions: [
        {
          text: "What happened whenever Madhu touched his food or water after his wish was granted?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It disappeared into air" },
            { id: "b", text: "It turned into hard gold" },
            { id: "c", text: "It doubled in size" },
            { id: "d", text: "It froze into ice" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Because of his greedy wish, everything Madhu touched—even food and water—turned into gold.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct joining word: 'Madhu had lots of gold, ____ he could not drink a drop of water.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "and" },
            { id: "b", text: "or" },
            { id: "c", text: "but" },
            { id: "d", text: "because" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'But' joins two contrasting ideas: having wealth vs not being able to drink water.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Madhu refused to undo his wish because he loved gold more than water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Madhu quickly realized his mistake and begged for his wish to be taken back so he could eat and drink.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are Wh- question words?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Who" },
            { id: "b", text: "Where" },
            { id: "c", text: "Why" },
            { id: "d", text: "Gold" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Who, Where, and Why are question words; 'Gold' is a noun.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Wh- question word asks about a PERSON?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Where" },
            { id: "b", text: "When" },
            { id: "c", text: "Who" },
            { id: "d", text: "Why" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Who' asks about a person (e.g., Who made the wish? Madhu).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the right joining word: 'Madhu loved sweets ____ juicy fruits.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "but" },
            { id: "b", text: "and" },
            { id: "c", text: "why" },
            { id: "d", text: "who" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'And' joins two similar things that Madhu loved.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which question correctly matches the answer: 'Madhu sat under a shady tree.'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Who sat under gold?" },
            { id: "b", text: "Where did Madhu sit?" },
            { id: "c", text: "What colour was the tree?" },
            { id: "d", text: "How many trees sat down?" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Under a shady tree' is a place, so the matching question begins with 'Where': 'Where did Madhu sit?'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "We use the joining word 'but' when we want to show a contrast or surprise between two ideas.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! For example: 'The plate was full of gold, but Madhu stayed hungry.'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL things that Madhu learned are far more precious than gold:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Clean drinking water" },
            { id: "b", text: "Fresh nourishing food" },
            { id: "c", text: "Kindness and love" },
            { id: "d", text: "Turning every banana into solid metal" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Gold cannot satisfy hunger or thirst; clean water, fresh food, and kindness are truly priceless.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Night",
      description:
        "Unit 4 – The Sky. Gentle poem comparing the busy sunny day with the calm, starry night.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><em>Night</em> opens <strong>Unit 4 (The Sky)</strong> by painting a peaceful picture of evening and nightfall. When the sun sets behind the hills, birds return to their nests, flowers fold their petals, and the silver moon and twinkling stars shine softly in the dark sky.</p>
        <ul>
          <li>Contrast daytime and nighttime sights and sounds.</li>
          <li>Identify <strong>rhyming words</strong> and gentle <strong>describing words</strong>.</li>
          <li>Practice using <strong>prepositions of time</strong> (<em>at night, in the morning</em>).</li>
        </ul>

        <h2>2. Day vs Night Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Daytime</th>
              <th>Nighttime</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Sky</span></td>
              <td>Bright sun, blue sky, white clouds</td>
              <td>Silver moon, twinkling stars, dark sky</td>
            </tr>
            <tr>
              <td><span class="note-formula">Living Things</span></td>
              <td>Birds chirp, bees buzz, children play</td>
              <td>Birds rest in nests, owls &amp; bats wake up</td>
            </tr>
            <tr>
              <td><span class="note-formula">Time Phrase</span></td>
              <td><strong>in</strong> the morning / afternoon</td>
              <td><strong>at</strong> night / midnight</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Poetic Imagery</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Does Night Feel Peaceful?</span>
          <p>Night gives every tired person, plant, and animal time to rest and recover so they wake up fresh at sunrise.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Rhyming Words</span>
          <p><strong>Question:</strong> Give two rhyming words for <em>night</em> and <em>star</em>.</p>
          <p><strong>Solution:</strong> <strong>night</strong> &rarr; bright, light, sight. <strong>star</strong> &rarr; far, car, jar.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Prepositions of Time</span>
          <p><strong>Question:</strong> Fill in <em>in</em> or <em>at</em>: (a) Stars twinkle ____ night. (b) The sun rises ____ the morning.</p>
          <p><strong>Solution:</strong> (a) <strong>at</strong> night, (b) <strong>in</strong> the morning.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Word Building</span>
          <p><strong>Question:</strong> Join two words to make compound words: <em>moon + light</em>, <em>sun + set</em>, <em>bed + time</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">moonlight</span>, <span class="note-formula">sunset</span>, <span class="note-formula">bedtime</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Time Phrase Rule</span>
          <p>Always say <strong>"at night"</strong> (not "in night"), whereas we say <strong>"in the morning"</strong> and <strong>"in the evening"</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which celestial objects shine in the sky during 'Night'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Moon" },
            { id: "b", text: "Twinkling stars" },
            { id: "c", text: "A rainbow at midnight" },
            { id: "d", text: "Noonday bright sunlight" },
          ],
          correctAnswers: ["a", "b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "At night we see the moon and twinkling stars in the sky.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct phrase: 'Owls come out to hunt ____.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "in night" },
            { id: "b", text: "at night" },
            { id: "c", text: "on night" },
            { id: "d", text: "under night" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The correct English preposition with 'night' is 'at night'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'Night' and 'bright' are rhyming words.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Both 'night' and 'bright' end with the same /-ait/ sound.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the compound word formed by combining 'moon' and 'light'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "lightmoon" },
            { id: "b", text: "moonlight" },
            { id: "c", text: "moonsun" },
            { id: "d", text: "daylight" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Moon + light = moonlight (the soft light coming from the moon).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which animals wake up at night while daytime birds rest in their nests?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Owls and bats" },
            { id: "b", text: "Butterflies and honeybees" },
            { id: "c", text: "Peacocks and hens" },
            { id: "d", text: "Cows and goats" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Owls and bats are active at night, whereas most songbirds and honeybees rest after sunset.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Fill in the prepositions of time: 'The sun rises ____ the morning, and stars shine ____ night.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "at, in" },
            { id: "b", text: "in, at" },
            { id: "c", text: "on, under" },
            { id: "d", text: "under, in" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We say 'in the morning' / 'in the evening', and 'at night'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which group contains ONLY compound words formed by joining two smaller words?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "moonlight, sunset, bedtime" },
            { id: "b", text: "star, dark, cloud" },
            { id: "c", text: "night, owl, rest" },
            { id: "d", text: "bright, soft, cool" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Moon+light, sun+set, and bed+time are compound words made by joining two complete words.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The words 'star' and 'far' form a rhyming pair.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 'Star' and 'far' share the same ending sound (along with 'car' and 'jar').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL peaceful nighttime sights or events described in the lesson 'Night':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A silver moon glowing softly" },
            { id: "b", text: "Flowers folding their petals to rest" },
            { id: "c", text: "Daytime birds resting in their nests" },
            { id: "d", text: "Hot afternoon sunlight beating down" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "At night, the silver moon shines, flowers fold their petals, and birds rest in their nests.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Chanda Mama Counts the Stars",
      description:
        "Unit 4 – The Sky. Charming story of the Moon trying to count all the stars and seeking help from the Sun.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><em>Chanda Mama Counts the Stars</em> is an endearing story about the Moon (fondly called <strong>Chanda Mama</strong>) who tries to count the twinkling stars every night—one, two, three... but every time clouds pass or he yawns, he loses count! Finally, the wise <strong>Sun</strong> helps Chanda Mama learn that there are countless stars, more than anyone can count on fingers.</p>
        <ul>
          <li>Explore curiosity, observation of the night sky, and patience.</li>
          <li>Learn <strong>number words</strong>, <strong>collective phrases</strong>, and <strong>exclamation marks (!)</strong>.</li>
          <li>Distinguish between things that are easy to count vs <em>countless</em>.</li>
        </ul>

        <h2>2. Key Vocabulary & Grammar Table</h2>
        <table>
          <thead>
            <tr>
              <th>Word / Phrase</th>
              <th>Meaning</th>
              <th>Example Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Countless</span></td>
              <td>Too many to count</td>
              <td>There are countless stars in space.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Twinkle</span></td>
              <td>Shine with a flickering light</td>
              <td>Little stars twinkle above the roof.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Yawn</span></td>
              <td>Open mouth wide when sleepy</td>
              <td>Chanda Mama began to yawn at dawn.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Disappear</span></td>
              <td>Go out of sight</td>
              <td>Stars disappear from view when the sun rises.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Punctuation Spotlight — Full Stop, Question Mark & Exclamation Mark</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Ending a Sentence Correctly</span>
          <ul>
            <li><strong>Full stop (.):</strong> Ends a statement. <em>Chanda Mama looks at the sky.</em></li>
            <li><strong>Question mark (?):</strong> Ends a question. <em>How many stars can you see?</em></li>
            <li><strong>Exclamation mark (!):</strong> Shows wonder or surprise. <em>How bright the moon is!</em></li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Story Understanding</span>
          <p><strong>Question:</strong> Why could Chanda Mama not finish counting the stars?</p>
          <p><strong>Solution:</strong> Because there are millions of stars, some hide behind drifting clouds, and daytime arrives before he can count even a tiny part of the sky!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Add Correct Punctuation</span>
          <p><strong>Question:</strong> Add <strong>.</strong>, <strong>?</strong>, or <strong>!</strong>: (a) Can you count the stars__ (b) What a lovely full moon__ (c) The sun rises in the east__</p>
          <p><strong>Solution:</strong> (a) <strong>?</strong> (question), (b) <strong>!</strong> (wonder), (c) <strong>.</strong> (statement).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Countable vs Countless</span>
          <p><strong>Question:</strong> Group into easy to count vs countless: <em>pencils in a box, stars in the sky, grains of sand on a beach, chairs in a room</em>.</p>
          <p><strong>Solution:</strong> <strong>Easy to count:</strong> pencils in a box, chairs in a room. <strong>Countless:</strong> stars in the sky, grains of sand on a beach.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Stars Disappear Forever During Daytime?</span>
          <p>No! Stars are still in the sky during the day, but the bright sunlight makes them too faint for our eyes to see.</p>
        </div>
      `,
      questions: [
        {
          text: "Who does Chanda Mama ask for help when he loses count of the stars?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Ocean" },
            { id: "b", text: "The Sun" },
            { id: "c", text: "A Paper Boat" },
            { id: "d", text: "A Mountain" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Chanda Mama turns to the wise Sun, who explains how countless the stars are.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the word 'countless' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Zero in number" },
            { id: "b", text: "Exactly ten" },
            { id: "c", text: "Too many to count" },
            { id: "d", text: "Very small" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The suffix '-less' means 'without'; countless means so many that they cannot be counted.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During the daytime, all stars leave space and go somewhere else.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Stars remain in space all day; we simply cannot see them because of the Sun's bright light.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sentences end with the RIGHT punctuation mark?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Where did the clouds go?" },
            { id: "b", text: "How bright the stars look!" },
            { id: "c", text: "Chanda Mama smiled happily." },
            { id: "d", text: "Who is shining in the sky." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "(a) is a question (?), (b) expresses wonder (!), and (c) is a statement (.). (d) is a question, so it needs '?'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the word 'twinkle' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fall down to the ground" },
            { id: "b", text: "Shine with a flickering light" },
            { id: "c", text: "Disappear forever" },
            { id: "d", text: "Make a loud thunder sound" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Stars twinkle—meaning they shine with a gentle, flickering light in the sky.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which punctuation mark should end 'What a lovely full moon__' to express wonder?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Comma (,)" },
            { id: "b", text: "Exclamation mark (!)" },
            { id: "c", text: "Question mark (?)" },
            { id: "d", text: "Full stop (.)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An exclamation mark (!) is used at the end of a sentence showing surprise, joy, or wonder.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why could Chanda Mama never finish counting all the stars in the sky?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because there are only five stars in total" },
            { id: "b", text: "Because there are millions of stars, clouds drift across, and daytime arrives before he finishes" },
            { id: "c", text: "Because he did not know numbers 1, 2, and 3" },
            { id: "d", text: "Because stars only appear once a year" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "There are countless stars in space, passing clouds hide some, and morning arrives before anyone can count them all.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Grains of sand on a beach and stars in the night sky are both examples of things that are countless.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Both are far too numerous for us to count one by one.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL things that are EASY to count:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pencils inside a pencil box" },
            { id: "b", text: "Chairs in a classroom" },
            { id: "c", text: "Books in a school bag" },
            { id: "d", text: "Stars in the entire universe" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Pencils in a box, chairs in a room, and books in a bag are small, countable sets; stars in the sky are countless.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Chandrayaan",
      description:
        "Unit 4 – The Sky. Inspiring story of Rani learning about India's historic Chandrayaan Moon missions and ISRO scientists.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p><em>Chandrayaan</em> celebrates India's proud space achievements! A curious young girl named <strong>Rani</strong> asks questions about how rockets fly to the Moon. Her friend's aunt <strong>Nandini</strong>, a scientist at <strong>ISRO (Indian Space Research Organisation)</strong>, explains how <strong>Chandrayaan</strong> (literally <em>"Moon vehicle"</em> in Sanskrit/Hindi) travelled across space to land near the Moon's south pole!</p>
        <ul>
          <li>Learn space vocabulary: <em>rocket, spacecraft, astronaut, Moon, scientist, crater</em>.</li>
          <li>Understand how curiosity and teamwork power scientific discovery.</li>
          <li>Practice <strong>compound words</strong> and <strong>framing questions</strong> like a young scientist.</li>
        </ul>

        <h2>2. Space Vocabulary & Compound Words Table</h2>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Meaning</th>
              <th>Word Parts / Note</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Chandrayaan</span></td>
              <td>Moon craft / Moon vehicle</td>
              <td><em>Chandra</em> (Moon) + <em>Yaan</em> (Vehicle)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Spacecraft</span></td>
              <td>A vehicle built to travel in space</td>
              <td><em>space</em> + <em>craft</em></td>
            </tr>
            <tr>
              <td><span class="note-formula">Rocket</span></td>
              <td>Powerful engine that launches a spacecraft</td>
              <td>Lifts off from launchpad</td>
            </tr>
            <tr>
              <td><span class="note-formula">Scientist</span></td>
              <td>A person who studies and tests how things work</td>
              <td>ISRO engineers &amp; researchers</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Did You Know? — India on the Moon</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Chandrayaan-3 Milestone</span>
          <p>In August 2023, India's <strong>Chandrayaan-3</strong> lander (<em>Vikram</em>) and rover (<em>Pragyan</em>) made a soft landing near the Moon's south pole, making India the first country in the world to land near the lunar south pole!</p>
        </div>

        <h2>4. Solved Textual & Grammar Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Reading Comprehension</span>
          <p><strong>Question:</strong> Who helped Rani understand how Chandrayaan reached the Moon?</p>
          <p><strong>Solution:</strong> Her friend Pratik's aunt, <strong>Nandini</strong>, who worked as a scientist on the Chandrayaan project.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Compound Words</span>
          <p><strong>Question:</strong> Make three space-related compound words using: <em>sun, moon, space, light, ship, shine</em>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">sunlight</span>, <span class="note-formula">moonshine</span>, <span class="note-formula">spaceship</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Asking Curious Questions</span>
          <p><strong>Question:</strong> Write two questions you would ask an ISRO scientist.</p>
          <p><strong>Solution:</strong> 1. <em>How many days does a rocket take to reach the Moon?</em> 2. <em>What does the rover Pragyan study on the Moon's surface?</em></p>
        </div>

        <h2>5. Common Mistake & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Spacecraft vs Aeroplane</span>
          <p>Aeroplanes fly inside Earth's air (atmosphere), whereas rockets and spacecraft carry their own fuel and oxygen to travel through airless outer space to the Moon.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chandrayaan — Space Vocabulary & ISRO Facts Sheet",
          description: "Quick study card for Chandrayaan word roots, ISRO milestones, and compound words.",
          htmlContent: `
            <h2>Chandrayaan Quick Sheet</h2>
            <ul>
              <li><strong>Meaning:</strong> <span class="note-formula">Chandra (Moon) + Yaan (Vehicle)</span></li>
              <li><strong>Agency:</strong> ISRO (Indian Space Research Organisation)</li>
              <li><strong>Compound Words:</strong> spacecraft, sunlight, moonlight, starlight, spaceship.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What does the word 'Chandrayaan' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ocean ship" },
            { id: "b", text: "Moon vehicle / Moon craft" },
            { id: "c", text: "Mountain train" },
            { id: "d", text: "Sun clock" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Chandra means Moon and Yaan means vehicle or craft.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Rani learned about the Chandrayaan mission from a scientist aunt named Nandini.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In the Santoor chapter 'Chandrayaan', Nandini Aunty explains India's Moon mission to Rani and Pratik.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about space and Chandrayaan:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "ISRO stands for Indian Space Research Organisation." },
            { id: "b", text: "A rocket launches a spacecraft toward the Moon." },
            { id: "c", text: "'Spacecraft' is a compound word." },
            { id: "d", text: "Aeroplanes can easily fly all the way to the Moon." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "ISRO launched Chandrayaan using rockets and spacecraft; aeroplanes need air to fly and cannot reach the Moon.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which quality helps Rani become curious about science and the Moon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Asking thoughtful questions" },
            { id: "b", text: "Never reading books" },
            { id: "c", text: "Ignoring the night sky" },
            { id: "d", text: "Giving up easily" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Asking 'how' and 'why' questions is the first step of scientific discovery!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What were the names of Chandrayaan-3's lander and rover that landed on the Moon in August 2023?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lander Vikram and rover Pragyan" },
            { id: "b", text: "Lander Surya and rover Ganga" },
            { id: "c", text: "Lander Rani and rover Moti" },
            { id: "d", text: "Lander Aryabhata and rover Neel" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Chandrayaan-3's lander was named Vikram and its rover was named Pragyan.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Near which region of the Moon did India's Chandrayaan-3 make a historic soft landing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Moon's equator" },
            { id: "b", text: "The Moon's south pole" },
            { id: "c", text: "The middle of the Pacific Ocean" },
            { id: "d", text: "The Moon's north pole" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "India became the first country in the world to land near the Moon's south pole with Chandrayaan-3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why can an aeroplane NOT fly all the way to the Moon like a rocket and spacecraft?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because aeroplanes are painted white instead of silver" },
            { id: "b", text: "Because aeroplanes need Earth's air to fly, while rockets carry fuel and oxygen through airless space" },
            { id: "c", text: "Because the Moon has too many clouds for aeroplanes" },
            { id: "d", text: "Because aeroplanes have no seats for scientists" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Aeroplanes rely on air (atmosphere) for lift and engines, whereas outer space has no air, so rockets carry their own fuel and oxygen.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The word 'spaceship' is a compound word made by joining 'space' and 'ship'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Joining 'space' + 'ship' creates the compound word 'spaceship'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL compound words related to space and sky:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "sunlight" },
            { id: "b", text: "moonshine" },
            { id: "c", text: "starlight" },
            { id: "d", text: "rocket" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Sunlight (sun+light), moonshine (moon+shine), and starlight (star+light) are compound words; 'rocket' is a single root word.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
