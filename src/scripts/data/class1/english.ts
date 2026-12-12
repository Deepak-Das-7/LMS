import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS1_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Mridang (NCERT Class 1) — Foundational English literacy featuring rhymes, picture stories, phonics, sight words, greetings, seasons, food, and joyful speaking & reading activities.",
  books: [
    {
      title: "Class 1 Mridang — Phonics, Sight Words & Story Companion",
      author: "EduPulse Primary English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete Class 1 Mridang handbook covering all 9 chapters with phonics sounds, word-meaning tables, sight words, picture talk guides, and oral Q&A.",
      fileName: "class1-mridang-companion.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1 & 2: My Family, Me & Life Around Us (Ch. 1 - 5)",
          lines: [
            "1. Two Little Hands: Body parts (hands, legs, eyes, ears, nose, mouth) and action words (clap, tap, hop, walk, see, hear).",
            "   Phonics Focus: Short 'a' (clap, tap, hand) and 't'/'h' initial sounds.",
            "2. Greetings: Polite daily expressions - Good morning, Good afternoon, Good evening, Good night, Please, Thank you, Sorry.",
            "3. Picture Time: Naming objects, animals, and actions in a scene; using 'This is a...' and 'I can see...'.",
            "4. The Cap-seller and the Monkeys: Story sequencing (beginning, middle, end), opposites (clever/silly, happy/sad, up/down).",
            "5. A Farm: Farm animals and their sounds (cow-moo, hen-cluck, duck-quack, dog-bark, sheep-baa, cat-meow).",
          ],
        },
        {
          heading: "Unit 3 & 4: Food, Seasons & Colours (Ch. 6 - 9)",
          lines: [
            "6. Fun with Pictures: Describing shapes, colours, and daily scenes using naming words (nouns) and describing words (adjectives).",
            "7. The Food We Eat: Healthy foods (fruits, vegetables, milk, roti, dal, rice), meal times (breakfast, lunch, dinner), good eating habits.",
            "8. The Four Seasons: Summer (hot, mango, fan), Rainy/Monsoon (clouds, umbrella, paper boats), Autumn/Winter (cool, sweater, woollen cap), Spring (flowers, butterflies).",
            "9. Anandi's Rainbow: Seven colours of the rainbow (VIBGYOR - Violet, Indigo, Blue, Green, Yellow, Orange, Red) and kindness.",
          ],
        },
        {
          heading: "Class 1 Essential Sight Words & Rhyming Families",
          lines: [
            "Sight Words: I, am, you, we, he, she, it, is, are, the, a, an, this, that, my, your, in, on, under, and, can, see, look, big, little.",
            "Word Families: -at (cat, bat, hat, mat, rat), -ap (cap, tap, clap, map), -un (sun, fun, run, bun), -op (hop, top, mop).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 1 English — Mridang Units 1 & 2 Assessment",
      description:
        "Unit assessment covering Two Little Hands, Greetings, Picture Time, The Cap-seller and the Monkeys, and A Farm.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Two Little Hands",
        "Greetings",
        "Picture Time",
        "The Cap-seller and the Monkeys",
        "A Farm",
      ],
    },
    {
      title: "Class 1 English — Mridang Units 3 & 4 Assessment",
      description:
        "Unit assessment covering Fun with Pictures, The Food We Eat, The Four Seasons, and Anandi’s Rainbow.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Fun with Pictures",
        "The Food We Eat",
        "The Four Seasons",
        "Anandi’s Rainbow",
      ],
    },
  ],
  chapters: [
    {
      title: "Two Little Hands",
      description:
        "Unit 1 — Poem introducing body parts, action words, phonics sounds, and gratitude for what our body helps us do.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p>Welcome to <strong>Mridang</strong> Chapter 1! In this joyful action rhyme, we sing about our wonderful body parts and the many helpful things they do every day—clapping, tapping, walking, seeing, hearing, and smelling.</p>
        <ul>
          <li>Recognise and name key <strong>body parts</strong>: hands, legs, eyes, ears, nose, and mouth.</li>
          <li>Match each body part with its <strong>action word (verb)</strong>.</li>
          <li>Read simple <strong>-ap</strong> and <strong>-op</strong> rhyming words aloud.</li>
        </ul>

        <h2>2. Poem Recitation & Core Idea</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Lines from the Poem</span>
          <p><em>"Two little hands go clap, clap, clap.<br/>
          Two little legs go tap, tap, tap.<br/>
          Two little eyes are open wide.<br/>
          One little head goes side to side."</em></p>
          <p>Every part of our body works together like a team. We use our eyes to see the bright world, our ears to listen to music and elders, and our hands to work, share, and play safely.</p>
        </div>

        <h2>3. Body Parts, Actions & Phonics Table</h2>
        <table>
          <thead>
            <tr>
              <th>Body Part</th>
              <th>How Many?</th>
              <th>What It Does (Action)</th>
              <th>Rhyme / Sound Clue</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hands</td>
              <td>2 (Two)</td>
              <td>Clap, hold, write, wave</td>
              <td><span class="note-formula">clap - tap - cap</span></td>
            </tr>
            <tr>
              <td>Legs / Feet</td>
              <td>2 (Two)</td>
              <td>Tap, walk, run, hop</td>
              <td><span class="note-formula">hop - top - mop</span></td>
            </tr>
            <tr>
              <td>Eyes</td>
              <td>2 (Two)</td>
              <td>See, look, blink, read</td>
              <td>Starts with <span class="note-formula">/e/</span> as in egg</td>
            </tr>
            <tr>
              <td>Ears</td>
              <td>2 (Two)</td>
              <td>Hear, listen</td>
              <td>Starts with <span class="note-formula">/ee/</span> sound</td>
            </tr>
            <tr>
              <td>Nose</td>
              <td>1 (One)</td>
              <td>Smell, breathe</td>
              <td><span class="note-formula">nose - rose</span></td>
            </tr>
            <tr>
              <td>Mouth / Head</td>
              <td>1 (One)</td>
              <td>Speak, eat, smile / nod</td>
              <td><span class="note-formula">head - red - bed</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples & Picture Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Matching Body Parts to Actions</span>
          <p><strong>Question:</strong> Fill in the blanks using <em>see</em>, <em>clap</em>, or <em>smell</em>:<br/>
          (a) I ______ with my hands.<br/>
          (b) I ______ a flower with my nose.<br/>
          (c) I ______ a rainbow with my eyes.</p>
          <p><strong>Answer:</strong><br/>
          (a) I <strong>clap</strong> with my hands.<br/>
          (b) I <strong>smell</strong> a flower with my nose.<br/>
          (c) I <strong>see</strong> a rainbow with my eyes.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Phonics Rhyming Chain</span>
          <p><strong>Question:</strong> Find two words that rhyme with <strong>clap</strong> and two words that rhyme with <strong>hop</strong>.</p>
          <p><strong>Answer:</strong><br/>
          &bull; Words rhyming with <strong>clap</strong> (-ap family): <strong>tap</strong>, <strong>cap</strong>, <strong>map</strong>.<br/>
          &bull; Words rhyming with <strong>hop</strong> (-op family): <strong>top</strong>, <strong>mop</strong>, <strong>pop</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — One or Two? (Singular vs Plural)</span>
          <p><strong>Question:</strong> Add <strong>-s</strong> when there is more than one: <em>1 hand &rarr; 2 ______</em>, <em>1 eye &rarr; 2 ______</em>, <em>1 nose &rarr; 1 ______</em>.</p>
          <p><strong>Answer:</strong> 2 <strong>hands</strong>, 2 <strong>eyes</strong>, and 1 <strong>nose</strong> (no -s because we have only one nose!).</p>
        </div>

        <h2>5. Healthy Habits, Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember &amp; Avoid Mistakes</span>
          <ul>
            <li>Do not confuse <strong>eyes</strong> (used to see) with <strong>ears</strong> (used to hear).</li>
            <li>Keep your hands clean by washing them with soap before eating and after playing.</li>
            <li>Say <strong>two hands</strong> (with an <em>-s</em> at the end), not "two hand".</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Two Little Hands — Phonics & Sight Word Sheet",
          description: "Quick practice sheet for -ap/-op word families and body-part spellings.",
          htmlContent: `
            <h2>Phonics &amp; Action Word Sheet</h2>
            <ul>
              <li><strong>Sight Words:</strong> <span class="note-formula">two</span>, <span class="note-formula">one</span>, <span class="note-formula">little</span>, <span class="note-formula">my</span>, <span class="note-formula">open</span>, <span class="note-formula">wide</span></li>
              <li><strong>-ap Family:</strong> clap, tap, cap, lap, map, nap</li>
              <li><strong>-op Family:</strong> hop, top, mop, pop</li>
              <li><strong>Action Game:</strong> Teacher says "Clap!" &rarr; students clap twice; "Tap!" &rarr; students tap feet twice.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What do the two little hands do in the poem 'Two Little Hands'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Clap, clap, clap" },
            { id: "b", text: "Bark, bark, bark" },
            { id: "c", text: "Fly, fly, fly" },
            { id: "d", text: "Swim, swim, swim" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In the rhyme, two little hands go 'clap, clap, clap' while two little legs go 'tap, tap, tap'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of our body helps us smell a flower?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ears" },
            { id: "b", text: "Nose" },
            { id: "c", text: "Feet" },
            { id: "d", text: "Hands" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We use our nose to smell flowers and breathe air. Ears are for hearing and hands are for holding.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "We have two eyes and one nose.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Humans have two eyes to see and one nose in the middle of the face.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL words that rhyme with 'clap':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "tap" },
            { id: "b", text: "cap" },
            { id: "c", text: "dog" },
            { id: "d", text: "map" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'tap', 'cap', and 'map' all end with the -ap sound just like 'clap'. 'dog' ends with -og.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the poem 'Two Little Hands', how does the one little head move?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Up and up" },
            { id: "b", text: "Side to side" },
            { id: "c", text: "Round and fast" },
            { id: "d", text: "Hop and jump" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In the poem 'Two Little Hands', the line says 'One little head goes side to side.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which body part helps you listen to your teacher's story and sweet music?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ears" },
            { id: "b", text: "Nose" },
            { id: "c", text: "Feet" },
            { id: "d", text: "Hands" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Our two ears help us hear sounds, stories, and music clearly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the set of words that ALL belong to the '-op' rhyming family just like 'hop':",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "top, mop, pop" },
            { id: "b", text: "cap, tap, map" },
            { id: "c", text: "red, bed, fed" },
            { id: "d", text: "sun, bun, run" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'top', 'mop', and 'pop' all end with the -op sound, so they rhyme with 'hop'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the rhyme 'Two Little Hands', our two little legs go 'tap, tap, tap'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! The poem says 'Two little hands go clap, clap, clap. Two little legs go tap, tap, tap.'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL action words (things our body parts help us do):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Clap" },
            { id: "b", text: "See" },
            { id: "c", text: "Smell" },
            { id: "d", text: "Table" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Clap, see, and smell are actions we do with our hands, eyes, and nose. 'Table' is a thing (naming word).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Greetings",
      description:
        "Unit 1 — Learning polite everyday greetings, magic words like 'Please' and 'Thank you', and time-of-day wishes.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Greetings Matter</h2>
        <p>Greetings are warm, polite words we say when we meet someone, ask for help, or leave. Using polite words makes our home, classroom, and playground happy and respectful places!</p>
        <ul>
          <li>Use the right greeting for <strong>morning, afternoon, evening,</strong> and <strong>night</strong>.</li>
          <li>Practice the magic polite words: <strong>Please</strong>, <strong>Thank you</strong>, <strong>Sorry</strong>, and <strong>Excuse me</strong>.</li>
          <li>Introduce yourself politely: <em>"Hello! My name is..."</em></li>
        </ul>

        <h2>2. Time-of-Day Greetings & Magic Words</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Four Golden Magic Words</span>
          <ul>
            <li><strong>Please:</strong> Say this when you ask for something (e.g., <em>"Please give me a pencil."</em>).</li>
            <li><strong>Thank you:</strong> Say this when someone helps you or gives you something.</li>
            <li><strong>Sorry:</strong> Say this if you bump into someone or make a mistake.</li>
            <li><strong>Excuse me:</strong> Say this politely when you need someone's attention or want to walk past.</li>
          </ul>
        </div>

        <h2>3. Complete Greetings Chart</h2>
        <table>
          <thead>
            <tr>
              <th>Time / Situation</th>
              <th>Greeting to Say</th>
              <th>Example Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Early Morning (Wake up to 12 noon)</td>
              <td><span class="note-formula">Good morning!</span></td>
              <td>"Good morning, Ma'am!"</td>
            </tr>
            <tr>
              <td>Afternoon (12 noon to 4 PM)</td>
              <td><span class="note-formula">Good afternoon!</span></td>
              <td>"Good afternoon, Dada ji."</td>
            </tr>
            <tr>
              <td>Evening (4 PM to sunset/night)</td>
              <td><span class="note-formula">Good evening!</span></td>
              <td>"Good evening, friends!"</td>
            </tr>
            <tr>
              <td>Bedtime (Going to sleep)</td>
              <td><span class="note-formula">Good night!</span></td>
              <td>"Good night, Mummy and Papa."</td>
            </tr>
            <tr>
              <td>Meeting a friend</td>
              <td><span class="note-formula">Hello! / Namaste!</span></td>
              <td>"Hello! How are you?"</td>
            </tr>
            <tr>
              <td>Leaving school or a friend</td>
              <td><span class="note-formula">Goodbye! / Bye!</span></td>
              <td>"Goodbye! See you tomorrow."</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Conversation & Dialogue Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Choosing the Right Greeting</span>
          <p><strong>Situation:</strong> Riya enters her classroom at 8:30 AM and sees her teacher. What should she say?</p>
          <p><strong>Answer:</strong> Because 8:30 AM is in the morning (before 12 noon), Riya should smile and say, <strong>"Good morning, Teacher!"</strong></p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Using Magic Words in Class</span>
          <p><strong>Situation:</strong> Aarav drops his eraser. His friend Kabir picks it up and gives it back to him. What should Aarav say?</p>
          <p><strong>Answer:</strong> Aarav should say, <strong>"Thank you, Kabir!"</strong> And Kabir can reply, <strong>"You are welcome!"</strong></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Polite Self-Introduction</span>
          <p><strong>Question:</strong> Complete this conversation:<br/>
          <em>Meera:</em> "Hello! ______ name is Meera. What is ______ name?"<br/>
          <em>Dev:</em> "Hello Meera! My name is Dev. Nice to meet you!"</p>
          <p><strong>Answer:</strong> First blank: <strong>My</strong>; Second blank: <strong>your</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Good Manners Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Mix Up Good Evening and Good Night!</span>
          <ul>
            <li>We say <strong>Good evening</strong> when we <em>meet</em> someone in the evening, even if it is dark outside.</li>
            <li>We say <strong>Good night</strong> only when we are <em>parting</em> at night or going to bed to sleep.</li>
            <li>Always look at the person and smile warmly when you greet them.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What do you say to your parents right before going to sleep at bedtime?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Good morning" },
            { id: "b", text: "Good afternoon" },
            { id: "c", text: "Good night" },
            { id: "d", text: "Good noon" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We say 'Good night' at bedtime when going to sleep. 'Good morning' is used in the morning.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which magic word should you say when someone gives you a gift or helps you?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thank you" },
            { id: "b", text: "Goodbye" },
            { id: "c", text: "Good morning" },
            { id: "d", text: "Look out" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Saying 'Thank you' shows gratitude whenever someone helps us or gives us something.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "We should say 'Sorry' if we accidentally bump into a classmate.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Saying 'Sorry' shows care and good manners when we make a mistake or accidentally hurt someone.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL polite words or greetings you can use at school:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Please" },
            { id: "b", text: "Thank you" },
            { id: "c", text: "Good morning" },
            { id: "d", text: "Go away" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'Please', 'Thank you', and 'Good morning' are polite greetings and magic words. 'Go away' is rude.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Riya enters her classroom at 8:30 in the morning and sees her teacher. What should she say?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Good morning, Ma'am!" },
            { id: "b", text: "Good night, Ma'am!" },
            { id: "c", text: "Good afternoon, Ma'am!" },
            { id: "d", text: "Goodbye, Ma'am!" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Before 12 noon (in the morning), we greet teachers and elders with 'Good morning!'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which polite phrase should you say when you want to ask your friend for a crayon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Please pass me a crayon." },
            { id: "b", text: "Give it to me right now!" },
            { id: "c", text: "Good night!" },
            { id: "d", text: "Sorry, no!" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Saying 'Please' when asking for something shows kindness and good manners.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At 5:00 PM in the park, Meera meets her friend Kabir, and before going home she waves bye. Which pair of greetings fits FIRST and LAST?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Good evening! -> Goodbye!" },
            { id: "b", text: "Good morning! -> Good night!" },
            { id: "c", text: "Good night! -> Good afternoon!" },
            { id: "d", text: "Sorry! -> Excuse me!" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "At 5:00 PM (evening), we greet friends with 'Good evening!', and when leaving we say 'Goodbye!'",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "We say 'Excuse me' politely when we need someone's attention or want to walk past gently.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! 'Excuse me' is one of the four golden magic words used to get attention or pass by politely.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL greetings that match the right time of day:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "8:00 AM -> Good morning" },
            { id: "b", text: "2:00 PM -> Good afternoon" },
            { id: "c", text: "5:30 PM -> Good evening" },
            { id: "d", text: "9:00 AM -> Good night" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Morning (8 AM) is Good morning, afternoon (2 PM) is Good afternoon, and evening (5:30 PM) is Good evening. Good night is for bedtime!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Picture Time",
      description:
        "Unit 1 — Picture reading, naming objects and animals, action sentences, and building observation skills.",
      htmlContent: `
        <h2>1. Learning Objectives & Picture Reading</h2>
        <p>Pictures tell wonderful stories even before we read big sentences! In <strong>Picture Time</strong>, we look closely at a colourful scene, name the people, animals, and things we see, and describe what everyone is doing.</p>
        <ul>
          <li>Observe details carefully: <em>Who is in the picture? What are they doing? How many are there?</em></li>
          <li>Speak in complete short sentences using <span class="note-formula">I see...</span> and <span class="note-formula">There is / There are...</span></li>
          <li>Sort words into <strong>Naming Words (Nouns)</strong> and <strong>Action Words (Verbs)</strong>.</li>
        </ul>

        <h2>2. Sentence Starters for Describing a Picture</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Talk About Any Picture</span>
          <ol>
            <li><strong>Step 1 (Name):</strong> Say what you see &rarr; <em>"I see a bright yellow sun and three green trees."</em></li>
            <li><strong>Step 2 (Action):</strong> Say what is happening &rarr; <em>"A boy is flying a kite. Two birds are flying in the sky."</em></li>
            <li><strong>Step 3 (Position):</strong> Use place words (<em>in, on, under</em>) &rarr; <em>"The cat is sleeping under the tree."</em></li>
          </ol>
        </div>

        <h2>3. Picture Vocabulary: Naming Words vs Action Words</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Picture Words</th>
              <th>Sample Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Animals &amp; Birds</td>
              <td>cat, dog, bird, butterfly, duck, frog</td>
              <td>"A brown dog is running."</td>
            </tr>
            <tr>
              <td>Nature &amp; Sky</td>
              <td>sun, cloud, tree, flower, grass, pond</td>
              <td>"Pink flowers grow near the pond."</td>
            </tr>
            <tr>
              <td>Toys &amp; Objects</td>
              <td>ball, kite, swing, bicycle, book</td>
              <td>"The girl is riding a red bicycle."</td>
            </tr>
            <tr>
              <td>Action Words</td>
              <td>playing, reading, swinging, flying, sitting</td>
              <td>"Children are playing together."</td>
            </tr>
            <tr>
              <td>Position Words</td>
              <td>in, on, under, near, behind</td>
              <td>"The ball is on the grass."</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples — Look &amp; Answer</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Counting &amp; Naming in a Park Scene</span>
          <p><strong>Scene Description:</strong> In a park picture, there are 2 ducks in a pond, 1 girl on a swing, and 3 yellow butterflies on flowers.</p>
          <p><strong>Question:</strong> Where are the ducks? How many butterflies can you count?</p>
          <p><strong>Answer:</strong> The 2 ducks are <strong>in</strong> the pond. There are <strong>3</strong> yellow butterflies on the flowers.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Choosing 'is' or 'are'</span>
          <p><strong>Question:</strong> Fill in <strong>is</strong> (for one) or <strong>are</strong> (for many):<br/>
          (a) One bird ______ sitting on the branch.<br/>
          (b) Four children ______ playing with a ball.</p>
          <p><strong>Answer:</strong><br/>
          (a) One bird <strong>is</strong> sitting on the branch. (1 bird &rarr; is)<br/>
          (b) Four children <strong>are</strong> playing with a ball. (more than 1 &rarr; are)</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Position Words (In, On, Under)</span>
          <p><strong>Question:</strong> A puppy is resting in the shade beneath a big bench. Should we say the puppy is <em>on</em> the bench or <em>under</em> the bench?</p>
          <p><strong>Answer:</strong> The puppy is <strong>under</strong> the bench, because it is beneath the bench in the shade.</p>
        </div>

        <h2>5. Common Mistakes & Observation Checklist</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Tips for Neat Picture Description</span>
          <ul>
            <li>Always speak in a <strong>full sentence</strong> (say <em>"I see a tree"</em> instead of just <em>"tree"</em>).</li>
            <li>Use <strong>is</strong> for one thing and <strong>are</strong> for two or more things.</li>
            <li>Check the difference between <strong>on</strong> (top of) and <strong>under</strong> (below).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which sentence correctly uses 'is' or 'are'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Two boys is playing." },
            { id: "b", text: "One cat are sleeping." },
            { id: "c", text: "Three birds are flying." },
            { id: "d", text: "Many flowers is blooming." },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We use 'are' for more than one (plural), so 'Three birds are flying' is correct.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a book is kept on top of a table, which word shows its position?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Under" },
            { id: "b", text: "On" },
            { id: "c", text: "Behind" },
            { id: "d", text: "Inside" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When something rests on top of a surface, we say it is 'on' the table.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A naming word tells us the name of a person, place, animal, or thing.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Words like 'boy', 'park', 'dog', and 'ball' are naming words (nouns).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL action words (things you can do in a park):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Running" },
            { id: "b", text: "Swinging" },
            { id: "c", text: "Chair" },
            { id: "d", text: "Jumping" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Running, swinging, and jumping are actions. 'Chair' is a naming word (thing).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the correct sentence using 'is' or 'are' for ONE cute puppy:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "One brown puppy is playing." },
            { id: "b", text: "One brown puppy are playing." },
            { id: "c", text: "One brown puppies is playing." },
            { id: "d", text: "One brown puppy am playing." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "We use 'is' when talking about one person, animal, or thing, so 'One brown puppy is playing.' is right.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a park picture, a cat is sleeping directly beneath a shady tree. Which position word completes: 'The cat is ____ the tree.'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "under" },
            { id: "b", text: "in" },
            { id: "c", text: "above" },
            { id: "d", text: "between" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "When an animal or thing is beneath something else, we use the position word 'under'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Look at this picture description: 'Two ducks swim in a pond while bright pink flowers grow nearby.' Which option lists ONE naming word and ONE action word from the sentence?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Naming: ducks | Action: swim" },
            { id: "b", text: "Naming: pink | Action: bright" },
            { id: "c", text: "Naming: in | Action: two" },
            { id: "d", text: "Naming: swim | Action: pond" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'Ducks' names an animal (naming word/noun), and 'swim' tells what they are doing (action word/verb).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Position words like 'in', 'on', 'under', and 'near' help us tell where things are in a picture.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Words like in, on, under, near, and behind show the exact place or position of people and objects.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL naming words (nouns) you might spot in a park picture:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Butterfly" },
            { id: "b", text: "Swing" },
            { id: "c", text: "Pond" },
            { id: "d", text: "Flying" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Butterfly (animal), Swing (thing), and Pond (place/thing) are naming words. 'Flying' is an action word.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Cap-seller and the Monkeys",
      description:
        "Unit 2 — Classic folktale about a clever cap-seller, playful monkeys who copy him, story sequencing, and opposites.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p>This beloved Indian folktale teaches us how <strong>staying calm</strong> and <strong>thinking smartly</strong> helps us solve tricky problems! When playful monkeys steal all of a cap-seller's caps, he uses a clever trick instead of getting angry.</p>
        <ul>
          <li>Retell the story in order: <strong>Beginning &rarr; Middle &rarr; End</strong>.</li>
          <li>Learn new vocabulary words and <strong>opposites</strong> (antonyms).</li>
          <li>Understand the moral: <em>Wisdom and calm thinking win over anger.</em></li>
        </ul>

        <h2>2. Story Summary — Scene by Scene</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How the Story Unfolds</span>
          <ol>
            <li><strong>Beginning:</strong> A cap-seller walked through a village selling colourful caps carried in a basket. Feeling tired on a hot day, he sat under a shady tree and fell asleep.</li>
            <li><strong>Middle:</strong> Curious monkeys sitting on the branches climbed down, opened his basket, and each monkey put a cap on its head! When the cap-seller woke up, his basket was empty. He looked up and saw the monkeys wearing his caps.</li>
            <li><strong>Problem:</strong> The cap-seller shook his fist and shouted, and the monkeys copied him—shaking their fists and chattering back!</li>
            <li><strong>Climax &amp; End:</strong> Remembering that monkeys love to imitate (copy), the clever cap-seller took off his own cap and threw it on the ground. Immediately, all the monkeys threw their caps down too! He happily collected every cap and went on his way.</li>
          </ol>
        </div>

        <h2>3. Vocabulary & Opposites Table</h2>
        <table>
          <thead>
            <tr>
              <th>Story Word</th>
              <th>Simple Meaning</th>
              <th>Opposite Word</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Clever</span></td>
              <td>Smart and quick-thinking</td>
              <td>Foolish / Silly</td>
            </tr>
            <tr>
              <td><span class="note-formula">Asleep</span></td>
              <td>Sleeping</td>
              <td>Awake</td>
            </tr>
            <tr>
              <td><span class="note-formula">Empty</span></td>
              <td>Having nothing inside</td>
              <td>Full</td>
            </tr>
            <tr>
              <td><span class="note-formula">Up</span></td>
              <td>In a higher place (on the tree)</td>
              <td>Down</td>
            </tr>
            <tr>
              <td><span class="note-formula">Happy</span></td>
              <td>Feeling joyful</td>
              <td>Sad</td>
            </tr>
            <tr>
              <td><span class="note-formula">Imitate / Copy</span></td>
              <td>Do the exact same action as someone else</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Story Comprehension Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Why Did the Monkeys Take the Caps?</span>
          <p><strong>Question:</strong> Where was the cap-seller sleeping, and what did the monkeys do while he slept?</p>
          <p><strong>Answer:</strong> The cap-seller was sleeping under a shady tree. While he slept, the monkeys climbed down quietly, took the caps from his basket, and put them on their heads.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — The Clever Trick</span>
          <p><strong>Question:</strong> How did the cap-seller get all his caps back without climbing the tree?</p>
          <p><strong>Answer:</strong> He noticed that the monkeys copied everything he did. So he took off his own cap and threw it onto the ground. Seeing him, the monkeys copied him and threw their caps down too!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — One &amp; Many (Plurals)</span>
          <p><strong>Question:</strong> Write the plural (more than one) for: <em>cap, monkey, tree, basket</em>.</p>
          <p><strong>Answer:</strong> <strong>caps</strong>, <strong>monkeys</strong>, <strong>trees</strong>, <strong>baskets</strong>.</p>
        </div>

        <h2>5. Moral & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Moral of the Story &amp; Exam Tip</span>
          <p><strong>Moral:</strong> Never lose your temper when you face a problem. Stay calm, observe carefully, and use your intelligence!</p>
          <p><strong>Spelling Check:</strong> Notice that <em>monkey</em> ends with <strong>-ey</strong>, so its plural is <strong>monkeys</strong> (simply add <em>-s</em>).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Cap-seller and the Monkeys — Story Sequence & Moral Card",
          description: "Quick 4-step story sequence and opposites revision sheet.",
          htmlContent: `
            <h2>4-Step Story Sequence</h2>
            <ol>
              <li>Cap-seller sleeps under a tree with a basket full of caps.</li>
              <li>Monkeys take the caps and climb up the tree.</li>
              <li>Cap-seller notices the monkeys copy his actions.</li>
              <li>He throws his cap down &rarr; monkeys copy &rarr; he collects all caps!</li>
            </ol>
            <p><strong>Key Opposites:</strong> full &harr; empty | asleep &harr; awake | up &harr; down | happy &harr; sad</p>
          `,
        },
      ],
      questions: [
        {
          text: "Where did the cap-seller sit and fall asleep?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inside a bus" },
            { id: "b", text: "Under a shady tree" },
            { id: "c", text: "On a boat" },
            { id: "d", text: "In a shop" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Feeling tired on a hot day, the cap-seller sat down under a shady tree and fell asleep.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the monkeys throw their caps onto the ground?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They did not like the colours." },
            { id: "b", text: "They copied the cap-seller when he threw his own cap down." },
            { id: "c", text: "The wind blew all the caps off." },
            { id: "d", text: "A lion chased them away." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Monkeys love to imitate. When the clever cap-seller threw his own cap down, the monkeys copied him.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The opposite of 'empty' is 'full'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When a basket has nothing in it, it is empty; when it is packed with caps, it is full.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are true about the cap-seller:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He carried colourful caps in a basket." },
            { id: "b", text: "He climbed to the top of the tree to catch the monkeys." },
            { id: "c", text: "He used a clever trick to get his caps back." },
            { id: "d", text: "He collected all his caps happily at the end." },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "He carried caps in a basket, tricked the monkeys by throwing his cap down, and collected them happily. He did NOT climb the tree.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What did the cap-seller carry his colourful caps in?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A basket" },
            { id: "b", text: "A bucket" },
            { id: "c", text: "A suitcase" },
            { id: "d", text: "A teapot" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The cap-seller walked through the village carrying his colourful caps in a basket.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the story, what does the word 'imitate' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To copy someone's actions" },
            { id: "b", text: "To fall fast asleep" },
            { id: "c", text: "To climb a tall mountain" },
            { id: "d", text: "To buy new shoes" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Imitate means doing the exact same action as someone else—just as the monkeys copied the cap-seller!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Arrange these events from 'The Cap-seller and the Monkeys' in the RIGHT story order: (1) Monkeys put on the caps, (2) Cap-seller throws his own cap down, (3) Cap-seller sleeps under a tree.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 -> 1 -> 2" },
            { id: "b", text: "1 -> 2 -> 3" },
            { id: "c", text: "2 -> 3 -> 1" },
            { id: "d", text: "3 -> 2 -> 1" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "First the cap-seller fell asleep under the tree (3), then the monkeys took and wore the caps (1), and finally the cap-seller threw his cap down so they copied him (2).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The cap-seller got his caps back by shouting louder and throwing stones at the monkeys.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "No! Shouting did not work because the monkeys just chattered back. He stayed calm and used a clever trick by throwing his own cap down.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct OPPOSITE word pairs from the story:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Asleep <-> Awake" },
            { id: "b", text: "Happy <-> Sad" },
            { id: "c", text: "Up <-> Down" },
            { id: "d", text: "Clever <-> Smart" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Asleep/Awake, Happy/Sad, and Up/Down are opposites. 'Clever' and 'Smart' have similar meanings, not opposite meanings.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Farm",
      description:
        "Unit 2 — Exploring life on a farm, domestic animals, their sounds, young ones, and what they give us.",
      htmlContent: `
        <h2>1. Learning Objectives & Visiting a Farm</h2>
        <p>A <strong>farm</strong> is a cheerful place in the countryside where farmers grow crops and look after helpful animals. In this chapter, we meet friendly farm animals, listen to the sounds they make, and learn how they help us every day.</p>
        <ul>
          <li>Identify common <strong>farm animals</strong> and birds.</li>
          <li>Match each animal with its <strong>sound</strong> and its <strong>baby (young one)</strong>.</li>
          <li>Respect and care kindly for all animals.</li>
        </ul>

        <h2>2. Farm Animals, Sounds & Babies Table</h2>
        <table>
          <thead>
            <tr>
              <th>Animal / Bird</th>
              <th>Sound It Makes</th>
              <th>Name of Its Baby</th>
              <th>How It Helps Us / Lives</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Cow</strong></td>
              <td><span class="note-formula">Moo</span></td>
              <td>Calf</td>
              <td>Gives us healthy milk; lives in a shed</td>
            </tr>
            <tr>
              <td><strong>Hen</strong></td>
              <td><span class="note-formula">Cluck</span></td>
              <td>Chick</td>
              <td>Lays eggs; lives in a coop</td>
            </tr>
            <tr>
              <td><strong>Duck</strong></td>
              <td><span class="note-formula">Quack</span></td>
              <td>Duckling</td>
              <td>Swims in the farm pond</td>
            </tr>
            <tr>
              <td><strong>Dog</strong></td>
              <td><span class="note-formula">Bark / Woof</span></td>
              <td>Puppy</td>
              <td>Guards the farm; lives in a kennel</td>
            </tr>
            <tr>
              <td><strong>Cat</strong></td>
              <td><span class="note-formula">Meow</span></td>
              <td>Kitten</td>
              <td>Chases away mice</td>
            </tr>
            <tr>
              <td><strong>Sheep</strong></td>
              <td><span class="note-formula">Baa</span></td>
              <td>Lamb</td>
              <td>Gives us soft wool for sweaters</td>
            </tr>
            <tr>
              <td><strong>Horse</strong></td>
              <td><span class="note-formula">Neigh</span></td>
              <td>Foal</td>
              <td>Helps pull carts; lives in a stable</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Vowel & Sound Words from the Farm</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Phonics on the Farm</span>
          <p>Say these farm words aloud and listen to the middle vowel sound:</p>
          <ul>
            <li><strong>Short 'e' (-en):</strong> h<strong>e</strong>n, p<strong>e</strong>n, t<strong>e</strong>n, m<strong>e</strong>n</li>
            <li><strong>Short 'i' (-ig):</strong> p<strong>i</strong>g, b<strong>i</strong>g, d<strong>i</strong>g</li>
            <li><strong>Short 'o' (-og):</strong> d<strong>o</strong>g, fr<strong>o</strong>g, l<strong>o</strong>g</li>
            <li><strong>Short 'u' (-uck):</strong> d<strong>u</strong>ck, cl<strong>u</strong>ck, tr<strong>u</strong>ck</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Who Says What? (Riddles)</span>
          <p><strong>Riddle (a):</strong> "I swim in a pond and say <em>quack-quack</em>. Who am I?"<br/>
          <strong>Riddle (b):</strong> "I give you wool to make warm winter sweaters and say <em>baa-baa</em>. Who am I?"</p>
          <p><strong>Answer:</strong> (a) A <strong>duck</strong>. (b) A <strong>sheep</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Matching Mothers and Babies</span>
          <p><strong>Question:</strong> Match the mother animal to its baby: <em>Cow, Dog, Cat, Hen</em> with <em>Kitten, Chick, Calf, Puppy</em>.</p>
          <p><strong>Answer:</strong><br/>
          &bull; Cow &rarr; <strong>Calf</strong><br/>
          &bull; Dog &rarr; <strong>Puppy</strong><br/>
          &bull; Cat &rarr; <strong>Kitten</strong><br/>
          &bull; Hen &rarr; <strong>Chick</strong></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Farm vs Wild Animals</span>
          <p><strong>Question:</strong> Circle the animal that does NOT live on a farm: <em>cow, hen, lion, sheep</em>.</p>
          <p><strong>Answer:</strong> <strong>Lion</strong>! A lion is a wild animal that lives in a forest/jungle, whereas cows, hens, and sheep are farm/domestic animals.</p>
        </div>

        <h2>5. Common Mistakes & Kindness Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out &amp; Be Kind!</span>
          <ul>
            <li>Do not mix up <strong>chick</strong> (baby hen) with <strong>duckling</strong> (baby duck).</li>
            <li>Animals feel pain and hunger just like us—never tease them, and always give pets clean water and food.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which sound does a cow make?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Quack" },
            { id: "b", text: "Moo" },
            { id: "c", text: "Cluck" },
            { id: "d", text: "Meow" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A cow says 'Moo'. Ducks say 'Quack', hens say 'Cluck', and cats say 'Meow'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the baby of a dog called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kitten" },
            { id: "b", text: "Calf" },
            { id: "c", text: "Puppy" },
            { id: "d", text: "Lamb" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A baby dog is a puppy. A kitten is a baby cat, a calf is a baby cow, and a lamb is a baby sheep.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A lion is a farm animal that gives us milk.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A lion is a wild animal living in the forest, not a farm animal. Cows, buffaloes, and goats give us milk.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL animals you would normally see on a farm:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cow" },
            { id: "b", text: "Hen" },
            { id: "c", text: "Shark" },
            { id: "d", text: "Sheep" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cows, hens, and sheep live on farms. A shark lives in the ocean.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which farm animal gives us soft wool to knit warm winter sweaters?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sheep" },
            { id: "b", text: "Duck" },
            { id: "c", text: "Horse" },
            { id: "d", text: "Hen" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Sheep grow thick wool on their body, which is used to make warm woollen sweaters and caps.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the baby of a hen called, and where does a hen live on the farm?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chick, in a coop" },
            { id: "b", text: "Calf, in a shed" },
            { id: "c", text: "Foal, in a stable" },
            { id: "d", text: "Kitten, in a kennel" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A baby hen is called a chick, and hens live safely in a coop.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Read the riddle: 'I live in a stable, help pull carts, have a baby called a foal, and say Neigh!' Who am I?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Horse" },
            { id: "b", text: "Cow" },
            { id: "c", text: "Sheep" },
            { id: "d", text: "Duck" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A horse lives in a stable, makes the 'Neigh' sound, and its young one is called a foal.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A baby duck is called a duckling and loves to swim in the farm pond.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! A duck's baby is called a duckling, and ducks swim happily in ponds saying 'quack-quack'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL words that have the short 'e' (-en) sound just like 'hen':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "pen" },
            { id: "b", text: "ten" },
            { id: "c", text: "men" },
            { id: "d", text: "pig" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'pen', 'ten', and 'men' belong to the short 'e' (-en) phonics family just like 'hen'. 'pig' has the short 'i' sound.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fun with Pictures",
      description:
        "Unit 3 — Picture comprehension, describing colours, shapes, fruits, and writing simple sentences using 'This/That' and describing words.",
      htmlContent: `
        <h2>1. Learning Objectives & Picture Fun</h2>
        <p>In Unit 3, <strong>Fun with Pictures</strong> invites us to enjoy vibrant drawings of fruits, vegetables, kites, and everyday objects. We learn how to use <strong>describing words (adjectives)</strong> like <em>red, sweet, round, tall,</em> and <em>happy</em> to make our sentences colourful!</p>
        <ul>
          <li>Use <strong>This is</strong> (for something near) and <strong>That is</strong> (for something far).</li>
          <li>Add <strong>colour, size, and shape</strong> words before naming words.</li>
          <li>Spot differences and match pictures with their correct words.</li>
        </ul>

        <h2>2. Using 'This' and 'That' + Describing Words</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Near vs Far Rule</span>
          <ul>
            <li><strong>This is a...</strong> &rarr; Use when you can touch or hold something <strong>near</strong> you. <em>("This is a red apple in my hand.")</em></li>
            <li><strong>That is a...</strong> &rarr; Use when you point to something <strong>far</strong> from you. <em>("That is a tall coconut tree across the road.")</em></li>
            <li><strong>Describing Words:</strong> Always put the describing word <em>before</em> the naming word &rarr; <span class="note-formula">a yellow mango</span>, <span class="note-formula">a round ball</span>.</li>
          </ul>
        </div>

        <h2>3. Colour, Shape & Describing Words Table</h2>
        <table>
          <thead>
            <tr>
              <th>Object / Fruit</th>
              <th>Colour Word</th>
              <th>Shape / Taste / Size</th>
              <th>Complete Phrase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Apple</td>
              <td>Red</td>
              <td>Sweet, round</td>
              <td><span class="note-formula">a sweet red apple</span></td>
            </tr>
            <tr>
              <td>Banana</td>
              <td>Yellow</td>
              <td>Long, soft</td>
              <td><span class="note-formula">a long yellow banana</span></td>
            </tr>
            <tr>
              <td>Grapes</td>
              <td>Green / Purple</td>
              <td>Small, juicy</td>
              <td><span class="note-formula">small green grapes</span></td>
            </tr>
            <tr>
              <td>Sun</td>
              <td>Bright yellow</td>
              <td>Round, hot</td>
              <td><span class="note-formula">the bright round sun</span></td>
            </tr>
            <tr>
              <td>Kite</td>
              <td>Blue / Orange</td>
              <td>Diamond-shaped</td>
              <td><span class="note-formula">a colourful flying kite</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — 'This' or 'That'?</span>
          <p><strong>Question:</strong> You are holding a pencil in your hand, and you see an aeroplane high in the sky. Fill in <em>This</em> or <em>That</em>:<br/>
          (a) ______ is my pencil.<br/>
          (b) ______ is an aeroplane.</p>
          <p><strong>Answer:</strong> (a) <strong>This</strong> is my pencil (near). (b) <strong>That</strong> is an aeroplane (far).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Adding a Describing Word</span>
          <p><strong>Question:</strong> Make these sentences more colourful by adding a describing word:<br/>
          (a) I have a ______ ball.<br/>
          (b) Look at the ______ elephant!</p>
          <p><strong>Answer:</strong><br/>
          (a) I have a <strong>round</strong> (or <strong>blue</strong>) ball.<br/>
          (b) Look at the <strong>big</strong> (or <strong>grey</strong>) elephant!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Using 'a' or 'an'</span>
          <p><strong>Question:</strong> Put <strong>an</strong> before words starting with vowel sounds (a, e, i, o, u), and <strong>a</strong> before others: <em>___ apple, ___ mango, ___ umbrella, ___ kite</em>.</p>
          <p><strong>Answer:</strong> <strong>an</strong> apple, <strong>a</strong> mango, <strong>an</strong> umbrella, <strong>a</strong> kite.</p>
        </div>

        <h2>5. Common Mistakes & Quick Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <ul>
            <li>Say <em>"a green leaf"</em>, NOT <em>"a leaf green"</em>—in English, the describing word comes first.</li>
            <li>Use <strong>an</strong> before vowel sounds like <em>apple, egg, ice-cream, orange, umbrella</em>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which sentence should you say when pointing to a star high up in the night sky?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "This is a star." },
            { id: "b", text: "That is a star." },
            { id: "c", text: "These is a star." },
            { id: "d", text: "Those is a star." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Because the star is far away in the sky, we use 'That is a star.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct article for '___ orange':",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "a" },
            { id: "b", text: "an" },
            { id: "c", text: "two" },
            { id: "d", text: "these" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Orange' begins with the vowel sound 'o', so we say 'an orange'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 'a yellow banana', the word 'yellow' is a describing word.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Yellow' tells us the colour of the banana, so it is a describing word (adjective).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL words that need 'an' before them:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "apple" },
            { id: "b", text: "umbrella" },
            { id: "c", text: "banana" },
            { id: "d", text: "egg" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'apple', 'umbrella', and 'egg' start with vowel sounds (a, u, e), so they take 'an'. 'banana' takes 'a'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "You are holding a red pencil right in your hand. Which sentence is best?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "This is my red pencil." },
            { id: "b", text: "That is my red pencil." },
            { id: "c", text: "These is my red pencil." },
            { id: "d", text: "Those is my red pencil." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "We use 'This is' when pointing to one thing that is close to us or in our hand.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which describing word best tells the SHAPE of a flying kite?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Diamond-shaped" },
            { id: "b", text: "Salty" },
            { id: "c", text: "Loud" },
            { id: "d", text: "Sleepy" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A classic kite has four sides shaped like a diamond, so 'diamond-shaped' describes its shape.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the sentence where the describing word AND article ('a'/'an') are BOTH used correctly:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "I see an orange kite flying far away." },
            { id: "b", text: "I see a orange kite flying far away." },
            { id: "c", text: "I see an yellow mango in my hand." },
            { id: "d", text: "I see a apple red on the plate." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'Orange' begins with a vowel sound ('o'), so it needs 'an', and the describing word 'orange' comes right before the naming word 'kite'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "We put a describing word (like 'sweet' or 'red') before a naming word (like 'apple') to make sentences colourful.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Phrases like 'a sweet red apple' put the describing words before the naming word.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL phrases that correctly describe fruits or sky objects:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "a long yellow banana" },
            { id: "b", text: "small green grapes" },
            { id: "c", text: "the bright round sun" },
            { id: "d", text: "a blue round carrot" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A long yellow banana, small green grapes, and the bright round sun match real colours and shapes; carrots are orange and long, not blue and round.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Food We Eat",
      description:
        "Unit 3 — Exploring healthy Indian and everyday foods, meal times, fruits and vegetables, and sharing food with kindness.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Theme</h2>
        <p>Food gives us energy to run, study, play, and grow tall and strong! In <strong>The Food We Eat</strong>, children talk happily about the tasty lunches in their tiffin boxes—rotis, dal, rice, idli, paratha, fruits, and vegetables—and learn why eating healthy food and sharing is wonderful.</p>
        <ul>
          <li>Name everyday <strong>healthy foods</strong>, fruits, and vegetables.</li>
          <li>Identify the three main meals of the day: <strong>Breakfast, Lunch,</strong> and <strong>Dinner</strong>.</li>
          <li>Practice good table and hygiene habits.</li>
        </ul>

        <h2>2. Meal Times & Healthy Food Groups</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Our Three Daily Meals</span>
          <ul>
            <li><strong>Breakfast (Morning):</strong> Milk, porridge, poha, idli, or bread-butter gives us energy to start school!</li>
            <li><strong>Lunch (Afternoon):</strong> Roti, dal, rice, curd, and green vegetables keep us strong.</li>
            <li><strong>Dinner (Night):</strong> Light, warm home-cooked food before bedtime helps us sleep well.</li>
          </ul>
        </div>

        <h2>3. Healthy Food vs Junk Food Table</h2>
        <table>
          <thead>
            <tr>
              <th>Food Group</th>
              <th>Examples</th>
              <th>Why We Need It</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Fruits &amp; Vegetables</strong></td>
              <td>Apple, banana, mango, carrot, spinach, peas</td>
              <td>Protects us from falling sick (vitamins!)</td>
            </tr>
            <tr>
              <td><strong>Grains &amp; Pulses</strong></td>
              <td>Roti, rice, idli, dosa, dal, chana</td>
              <td>Gives energy to play and grow</td>
            </tr>
            <tr>
              <td><strong>Milk &amp; Dairy</strong></td>
              <td>Milk, curd (dahi), paneer, buttermilk</td>
              <td>Makes our bones and teeth strong</td>
            </tr>
            <tr>
              <td><strong>Eat Only Sometimes</strong></td>
              <td>Chips, cola, extra sweets, fried snacks</td>
              <td>Too much sugar or oil can harm teeth &amp; tummy</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples & Language Practice</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — I Like / I Do Not Like</span>
          <p><strong>Question:</strong> Write two sentences about healthy foods you like using <em>"I like to eat..."</em>.</p>
          <p><strong>Answer:</strong><br/>
          1. <em>"I like to eat sweet mangoes and crunchy carrots."</em><br/>
          2. <em>"I like to eat hot dal and rice for lunch."</em></p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Sorting Fruits and Vegetables</span>
          <p><strong>Question:</strong> Put these into <strong>Fruits</strong> or <strong>Vegetables</strong>: <em>potato, banana, spinach, papaya, brinjal, guava</em>.</p>
          <p><strong>Answer:</strong><br/>
          &bull; <strong>Fruits:</strong> banana, papaya, guava.<br/>
          &bull; <strong>Vegetables:</strong> potato, spinach, brinjal.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Good Habits Around Food</span>
          <p><strong>Question:</strong> Ananya takes 4 puris on her plate when she can only eat 2. What should she do instead?</p>
          <p><strong>Answer:</strong> She should take only 2 puris first so food is <strong>never wasted</strong>, and ask for more later only if she is still hungry.</p>
        </div>

        <h2>5. Golden Food Rules & Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Healthy Tiffin Checklist</span>
          <ul>
            <li>Always <strong>wash your hands</strong> with soap and water before and after eating.</li>
            <li>Wash raw fruits like apples and grapes before biting into them.</li>
            <li>Chew your food slowly and <strong>never waste food</strong> on your plate.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the meal we eat in the morning before going to school called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dinner" },
            { id: "b", text: "Lunch" },
            { id: "c", text: "Breakfast" },
            { id: "d", text: "Midnight snack" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Breakfast is the morning meal, lunch is eaten in the afternoon, and dinner at night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which food helps make our bones and teeth strong?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Milk and curd" },
            { id: "b", text: "Salty chips" },
            { id: "c", text: "Cola drink" },
            { id: "d", text: "Candy" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Milk, curd, and paneer are rich in calcium, which makes bones and teeth strong.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "We should wash our hands with soap and water before eating food.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Washing hands removes dirt and germs so they do not enter our tummy with food.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL healthy foods you can bring in your school tiffin:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Idli and chutney" },
            { id: "b", text: "Fresh apple slices" },
            { id: "c", text: "Roti and vegetable sabzi" },
            { id: "d", text: "Fizzy soda bottle" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Idli, fresh fruit, and roti-sabzi are nutritious home foods. Fizzy soda has too much sugar and is not healthy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which meal do we eat in the afternoon (around lunchtime at school or home)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lunch" },
            { id: "b", text: "Breakfast" },
            { id: "c", text: "Dinner" },
            { id: "d", text: "Bedtime snack" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Breakfast is in the morning, Lunch is eaten in the afternoon, and Dinner is eaten at night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which food group protects us from falling sick because it is rich in vitamins?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fruits and Vegetables" },
            { id: "b", text: "Fizzy Cola Drinks" },
            { id: "c", text: "Salty Chips" },
            { id: "d", text: "Candy Bars" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Fresh fruits and green vegetables give us important vitamins that protect our body from sickness.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rohan forgot his tiffin box at home. His friend Kabir has two parathas and an apple. What shows the BEST friendship and food habit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kabir washes his hands and happily shares half his lunch with Rohan" },
            { id: "b", text: "Kabir hides his tiffin under the desk" },
            { id: "c", text: "Kabir throws away the extra food in the dustbin" },
            { id: "d", text: "Both skip eating and drink fizzy cola instead" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sharing food kindly with friends who need it—after washing hands—is a wonderful value taught in 'The Food We Eat'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Eating too many chips, sweets, and fizzy drinks every day is bad for our teeth and tummy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Junk foods have too much sugar, salt, or oil and should only be eaten very rarely.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL foods that belong to the VEGETABLES group (not fruits):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Spinach" },
            { id: "b", text: "Brinjal" },
            { id: "c", text: "Potato" },
            { id: "d", text: "Guava" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Spinach, brinjal, and potato are vegetables, whereas guava is a fruit.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Four Seasons",
      description:
        "Unit 4 — Poem and picture story exploring Spring, Summer, Monsoon (Rainy), and Winter seasons, clothes, and seasonal nature.",
      htmlContent: `
        <h2>1. Learning Objectives & Exploring Seasons</h2>
        <p>Does the weather stay the same all year? No! Nature changes its clothes through the year—sometimes it is sunny and hot, sometimes clouds pour rain, sometimes flowers bloom, and sometimes cold winds blow. In <strong>The Four Seasons</strong>, we sing about <strong>Spring, Summer, Monsoon (Rainy),</strong> and <strong>Winter</strong>!</p>
        <ul>
          <li>Name the four seasons and describe their weather.</li>
          <li>Match each season with the <strong>clothes we wear</strong> and <strong>things we enjoy</strong>.</li>
          <li>Recite rhyming pairs from the poem.</li>
        </ul>

        <h2>2. Poem Highlights & Season Feelings</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Spring, Summer, Monsoon, Winter</span>
          <ul>
            <li><strong>Spring:</strong> Flowers bloom everywhere, butterflies dance, and the breeze feels gentle and pleasant.</li>
            <li><strong>Summer:</strong> The sun shines brightly! Days are hot, and we enjoy mangoes, watermelon, cotton clothes, and cool fans.</li>
            <li><strong>Monsoon (Rainy):</strong> Dark clouds gather, raindrops fall pit-a-pat, peacocks dance, and children float paper boats!</li>
            <li><strong>Winter:</strong> Cool winds blow, nights are chilly, and we snuggle in woollen sweaters, caps, and warm blankets.</li>
          </ul>
        </div>

        <h2>3. Complete Four Seasons Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Season</th>
              <th>Weather</th>
              <th>What We Wear / Use</th>
              <th>Seasonal Fun &amp; Foods</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Spring</strong></td>
              <td>Mild, pleasant, breezy</td>
              <td>Light clothes</td>
              <td>Colourful flowers, butterflies, Holi</td>
            </tr>
            <tr>
              <td><strong>Summer</strong></td>
              <td>Hot and sunny</td>
              <td>Light cotton clothes, sun cap</td>
              <td>Mango, watermelon, nimbu-pani</td>
            </tr>
            <tr>
              <td><strong>Monsoon (Rainy)</strong></td>
              <td>Cloudy and wet</td>
              <td>Raincoat, umbrella, gumboots</td>
              <td>Paper boats, rainbows, frogs croaking</td>
            </tr>
            <tr>
              <td><strong>Winter</strong></td>
              <td>Cold and foggy</td>
              <td>Woollen sweater, muffler, socks</td>
              <td>Warm soup, gajar halwa, basking in sun</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Packing Your Bag for the Season</span>
          <p><strong>Question:</strong> It is pouring heavily outside and dark clouds cover the sky. Which two items will keep you dry on your way to school: <em>sweater, umbrella, raincoat, sunglasses</em>?</p>
          <p><strong>Answer:</strong> An <strong>umbrella</strong> and a <strong>raincoat</strong>! They protect us from getting wet in the rainy (monsoon) season.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Rhyming Words Around Weather</span>
          <p><strong>Question:</strong> Match each weather word with a rhyming word: <em>sun, rain, hot, cold</em> with <em>gold, fun, pot, train</em>.</p>
          <p><strong>Answer:</strong> sun &harr; <strong>fun</strong> | rain &harr; <strong>train</strong> | hot &harr; <strong>pot</strong> | cold &harr; <strong>gold</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Choosing Clothes Correctly</span>
          <p><strong>Question:</strong> Why do we wear cotton clothes in summer and woollen clothes in winter?</p>
          <p><strong>Answer:</strong> Cotton clothes are thin and airy, so they keep our body cool in summer. Woollen clothes trap body heat and keep us warm in winter.</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid This Mix-Up!</span>
          <ul>
            <li><strong>Monsoon</strong> is another name for the <strong>rainy season</strong>.</li>
            <li>Do not wear a thick woollen sweater in hot summer or thin sleeveless clothes in freezing winter.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which season brings dark clouds, rain, and colourful umbrellas?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Summer" },
            { id: "b", text: "Winter" },
            { id: "c", text: "Monsoon (Rainy)" },
            { id: "d", text: "Spring" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Dark clouds and rainfall happen during the Monsoon (rainy) season, when we use umbrellas and raincoats.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What kind of clothes keep us warm during the winter season?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Woollen sweaters and caps" },
            { id: "b", text: "Thin cotton T-shirts" },
            { id: "c", text: "Raincoats" },
            { id: "d", text: "Paper hats" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Woollen sweaters, jackets, and caps keep our body warm in cold winter weather.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the spring season, flowers bloom and butterflies fly in gardens.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Spring has pleasant weather when trees grow fresh leaves, flowers bloom, and butterflies appear.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL things that belong to the summer season:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bright hot sun" },
            { id: "b", text: "Juicy mangoes" },
            { id: "c", text: "Light cotton clothes" },
            { id: "d", text: "Heavy woollen blankets" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Bright sun, sweet mangoes, and cotton clothes belong to summer. Woollen blankets are used in winter.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In which season do children love making colourful paper boats to float in rain puddles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monsoon (Rainy)" },
            { id: "b", text: "Winter" },
            { id: "c", text: "Summer" },
            { id: "d", text: "Spring" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "During the Monsoon (rainy) season, raindrops fill puddles where children float paper boats and peacocks dance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What kind of clothes feel cool, soft, and comfortable on hot summer days?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Light cotton clothes" },
            { id: "b", text: "Heavy woollen coats" },
            { id: "c", text: "Thick fur mufflers" },
            { id: "d", text: "Plastic raincoats" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Light cotton clothes let air pass through and soak up sweat, keeping us cool in summer.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Look at the four clues: 'Foggy mornings, woollen muffler, warm gajar halwa, and basking in the gentle sun.' Which season are these clues describing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Winter" },
            { id: "b", text: "Summer" },
            { id: "c", text: "Monsoon" },
            { id: "d", text: "Spring" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Fog, woollen mufflers, warm gajar halwa, and sitting in the mild sun are classic signs of the Winter season.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The weather stays sunny and hot during every single month of the year.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Weather changes across the four seasons—Spring, Summer, Monsoon (Rainy), and Winter!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL things that belong to the MONSOON (Rainy) season:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Umbrella" },
            { id: "b", text: "Raincoat and gumboots" },
            { id: "c", text: "Dark rain clouds" },
            { id: "d", text: "Woollen blanket" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Umbrellas, raincoats, gumboots, and dark clouds belong to the Monsoon season; woollen blankets keep us warm in Winter.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Anandi’s Rainbow",
      description:
        "Unit 4 — Heartwarming story about Anandi painting her garden with rainbow colours, the seven colours of a rainbow, and caring for plants.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Introduction</h2>
        <p>Have you ever looked out of the window right after a rain shower and spotted a glowing arch of seven colours in the sky? That is a <strong>rainbow</strong>! In <strong>Anandi’s Rainbow</strong>, a little girl named Anandi sees a giant rainbow outside and excitedly paints her garden flowers with all its colours—saving yellow for the bright sun!</p>
        <ul>
          <li>Recall the story of <strong>Anandi</strong> and her pet cat <strong>Milli</strong>.</li>
          <li>Name the <strong>seven colours of a rainbow</strong> in order (<span class="note-formula">VIBGYOR</span>).</li>
          <li>Use colour words creatively in sentences.</li>
        </ul>

        <h2>2. Story Summary & Character Traits</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">What Happens in the Story?</span>
          <ol>
            <li><strong>The Rainy Morning:</strong> It was raining outside. Anandi was fast asleep, dreaming of rainbows!</li>
            <li><strong>A Big Bright Rainbow:</strong> When she woke up and looked out of her window, the rain had stopped and a huge bright rainbow stretched across the clear blue sky.</li>
            <li><strong>Painting the Garden:</strong> Anandi ran outside with her favourite cat <strong>Milli</strong>. Anandi loved to draw and paint, so she painted the white flowers in her garden with the rainbow's colours—violet, indigo, blue, green, orange, and red!</li>
            <li><strong>Leaving Yellow for the Sun:</strong> Why did she leave out yellow? So the sun could look bright and gay! Soon the sun shone brightly in all its golden glory.</li>
          </ol>
        </div>

        <h2>3. The Seven Rainbow Colours (VIBGYOR)</h2>
        <table>
          <thead>
            <tr>
              <th>Letter</th>
              <th>Rainbow Colour</th>
              <th>Where We See It in Nature</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">V</span></td>
              <td><strong>Violet</strong></td>
              <td>Brinjal, purple flowers</td>
            </tr>
            <tr>
              <td><span class="note-formula">I</span></td>
              <td><strong>Indigo</strong></td>
              <td>Deep twilight blue-violet sky</td>
            </tr>
            <tr>
              <td><span class="note-formula">B</span></td>
              <td><strong>Blue</strong></td>
              <td>Clear daytime sky, bluebell flowers</td>
            </tr>
            <tr>
              <td><span class="note-formula">G</span></td>
              <td><strong>Green</strong></td>
              <td>Leaves, grass, parrots</td>
            </tr>
            <tr>
              <td><span class="note-formula">Y</span></td>
              <td><strong>Yellow</strong></td>
              <td>Sun, sunflower, ripe banana</td>
            </tr>
            <tr>
              <td><span class="note-formula">O</span></td>
              <td><strong>Orange</strong></td>
              <td>Oranges, marigold flowers, carrots</td>
            </tr>
            <tr>
              <td><span class="note-formula">R</span></td>
              <td><strong>Red</strong></td>
              <td>Roses, apples, ripe tomatoes</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Who Went Outside with Anandi?</span>
          <p><strong>Question:</strong> What was the name of Anandi's pet cat, and where did they go after waking up?</p>
          <p><strong>Answer:</strong> Anandi's pet cat was named <strong>Milli</strong>. They ran out into the garden to look at the rainbow and paint the flowers.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Was Yellow Saved?</span>
          <p><strong>Question:</strong> Which rainbow colour did Anandi leave out while painting the flowers, and why?</p>
          <p><strong>Answer:</strong> She left out <strong>yellow</strong> so that the <strong>sun</strong> could look bright and golden in the sky.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — When Do We See a Rainbow?</span>
          <p><strong>Question:</strong> Can we see a rainbow at midnight in total darkness? Why or why not?</p>
          <p><strong>Answer:</strong> <strong>No!</strong> A rainbow appears in the daytime when <strong>sunlight</strong> shines through tiny <strong>raindrops</strong> in the sky right after or during rain.</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember VIBGYOR!</span>
          <ul>
            <li>A rainbow always has <strong>7 colours</strong>—remember the magic word <span class="note-formula">V-I-B-G-Y-O-R</span>.</li>
            <li>Wait until both <strong>sunlight</strong> and <strong>raindrops</strong> are present to spot a real rainbow in the sky!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Anandi’s Rainbow — 7 Colours & Spelling Sheet",
          description: "Quick memory trick (VIBGYOR) and story character facts.",
          htmlContent: `
            <h2>Rainbow Memory Trick: V-I-B-G-Y-O-R</h2>
            <p><strong>7 Colours:</strong> Violet, Indigo, Blue, Green, Yellow, Orange, Red.</p>
            <p><strong>Story Facts:</strong> Main girl = <strong>Anandi</strong> | Pet cat = <strong>Milli</strong> | Saved colour = <strong>Yellow</strong> (for the Sun).</p>
          `,
        },
      ],
      questions: [
        {
          text: "How many colours are there in a rainbow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Five" },
            { id: "b", text: "Six" },
            { id: "c", text: "Seven" },
            { id: "d", text: "Ten" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A rainbow has 7 colours: Violet, Indigo, Blue, Green, Yellow, Orange, and Red (VIBGYOR).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which colour did Anandi save for the sun instead of painting the flowers with it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Blue" },
            { id: "b", text: "Yellow" },
            { id: "c", text: "Red" },
            { id: "d", text: "Green" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Anandi left yellow out so the sun could shine bright and golden.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Milli was the name of Anandi's favourite pet cat.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In the story, Anandi ran outside to the garden with her favourite cat named Milli.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL colours that are part of a rainbow (VIBGYOR):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Violet" },
            { id: "b", text: "Green" },
            { id: "c", text: "Black" },
            { id: "d", text: "Orange" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Violet, Green, and Orange are part of VIBGYOR. Black is not a rainbow colour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was Anandi doing when she saw the giant bright rainbow outside her window?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She had just woken up from dreaming about rainbows" },
            { id: "b", text: "She was swimming in a pond" },
            { id: "c", text: "She was flying an aeroplane" },
            { id: "d", text: "She was sleeping at midnight" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Anandi was asleep dreaming of rainbows; when she woke up after the rain stopped, she looked out of her window and saw a real rainbow!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What did Anandi paint in her garden using the rainbow's colours?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The white flowers" },
            { id: "b", text: "The garden gate" },
            { id: "c", text: "Her cat Milli's tail" },
            { id: "d", text: "Her school shoes" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Anandi loved to draw and paint, so she painted the white flowers in her garden with the colours of the rainbow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the word clue 'VIBGYOR', which rainbow colour stands for 'I' and comes right between Violet and Blue?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Indigo" },
            { id: "b", text: "Ivory" },
            { id: "c", text: "Ice-white" },
            { id: "d", text: "Ink-black" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "In VIBGYOR (Violet, Indigo, Blue, Green, Yellow, Orange, Red), 'I' stands for Indigo—a deep blue-violet colour.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A rainbow usually appears in the sky during or right after a rain shower when the sun shines.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Sunlight shining through tiny raindrops in the sky creates a colourful rainbow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements from the story 'Anandi’s Rainbow':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Anandi loved to draw and paint" },
            { id: "b", text: "Anandi saved yellow so the sun would look bright" },
            { id: "c", text: "Milli ran outside to the garden with Anandi" },
            { id: "d", text: "A rainbow has ten colours" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Anandi loved painting, saved yellow for the sun, and went out with her cat Milli. A rainbow has 7 colours, not 10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
