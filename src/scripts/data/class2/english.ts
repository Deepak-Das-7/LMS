import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS2_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Mridang (NCERT Class 2) — All 13 chapters across 5 units building fluent reading, phonics blends, grammar (nouns, verbs, prepositions, opposites), comprehension, and creative expression.",
  books: [
    {
      title: "Class 2 Mridang — Grammar, Phonics & Story Companion",
      author: "EduPulse Primary English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete Class 2 Mridang handbook covering all 13 chapters with vocabulary tables, grammar rules (a/an, plurals, prepositions, action words), story morals, and solved Q&A.",
      fileName: "class2-mridang-companion.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Units 1 & 2: Fun with Friends & Welcome to My World (Ch. 1 - 6)",
          lines: [
            "1. My Bicycle: Parts of a bicycle (handle, bell, pedal, wheel, seat), safety helmet, sound words (tring-tring).",
            "2. Picture Reading: Describing playground actions using present continuous verbs (-ing: swinging, sliding, skipping).",
            "3. It is Fun: Action rhyme comparing children's movements with animals (leap like frog, climb like monkey, swim like fish).",
            "4. Seeing without Seeing: Empathy, Braille script, and how our other senses (touch, hearing, smell) help us.",
            "5. Come Back Soon: Transport poem (bus, train, boat, plane, rocket) and rhyming pairs.",
            "6. Between Home and School: Little Ravi's journey via lane, paddy field, mango grove, and canal; path & prepositions.",
          ],
        },
        {
          heading: "Units 3, 4 & 5: Going Places, Life Around Us & Harmony (Ch. 7 - 13)",
          lines: [
            "7. This is My Town: Sequencing from town -> street -> house -> room -> bed; big-to-small spatial nesting.",
            "8. A Show of Clouds: Shapes in floating clouds (bear, ship, elephant), imagination, and weather words.",
            "9. My Name: Pride in one's name, fly's search for its lost name, Capital Letter rule for Proper Nouns.",
            "10. The Crow: Self-acceptance story of a crow who tried peacock feathers and realised black feathers suit him best.",
            "11. The Smart Monkey: Anju & Farida's picnic, smart monkey returning the bag in exchange for a banana, cleanliness (dustbin).",
            "12. Little Drops of Water: Tiny drops make the mighty ocean; value of small daily efforts and kindness.",
            "13. We are all Indians: Unity in diversity - different states, languages, foods, and festivals united as one India.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 2 English — Mridang Units 1 & 2 Test (Ch. 1 - 6)",
      description:
        "Assessment covering My Bicycle, Picture Reading, It is Fun, Seeing without Seeing, Come Back Soon, and Between Home and School.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "My Bicycle",
        "Picture Reading",
        "It is Fun",
        "Seeing without Seeing",
        "Come Back Soon",
        "Between Home and School",
      ],
    },
    {
      title: "Class 2 English — Mridang Units 3, 4 & 5 Test (Ch. 7 - 13)",
      description:
        "Assessment covering This is My Town, A Show of Clouds, My Name, The Crow, The Smart Monkey, Little Drops of Water, and We are all Indians.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "This is My Town",
        "A Show of Clouds",
        "My Name",
        "The Crow",
        "The Smart Monkey",
        "Little Drops of Water",
        "We are all Indians",
      ],
    },
  ],
  chapters: [
    {
      title: "My Bicycle",
      description:
        "Unit 1 — Poem about a cheerful red bicycle, its parts (pedal, bell, carrier, seat, wheels), sound words, and cycling safety.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p>Ring, ring—<em>"Tring, tring!"</em> Welcome to Class 2 <strong>Mridang</strong>! In <strong>My Bicycle</strong>, a child excitedly describes a bright red bicycle, its shiny bell, smooth pedals, and little basket, and shares why wearing a helmet keeps every ride safe and joyful.</p>
        <ul>
          <li>Name the main <strong>parts of a bicycle</strong>.</li>
          <li>Recognise <strong>sound words</strong> (<em>tring-tring</em>) and <strong>rhyming pairs</strong>.</li>
          <li>Use <strong>a / an</strong> and describing words correctly.</li>
        </ul>

        <h2>2. Poem Highlights & Parts of a Bicycle</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Red Bicycle Ride</span>
          <p>The child rides a red bicycle fast and slow! The bicycle has a little <strong>bell</strong> that goes <em>"tring, tring"</em> to warn friends on the path, a black <strong>seat</strong>, two round <strong>wheels</strong>, <strong>pedals</strong> to push with the feet, a front <strong>basket</strong>, and a rear <strong>carrier</strong>.</p>
        </div>

        <h2>3. Bicycle Parts & Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Word / Part</th>
              <th>What It Does</th>
              <th>Sample Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Handlebar</strong></td><td>Helps steer left or right</td><td>Hold the handlebar with both hands.</td></tr>
            <tr><td><strong>Bell</strong></td><td>Makes a <em>tring-tring</em> sound</td><td>Ring the bell to warn walkers.</td></tr>
            <tr><td><strong>Pedals</strong></td><td>Pushed by feet to turn wheels</td><td>Push the pedals to move forward.</td></tr>
            <tr><td><strong>Brakes</strong></td><td>Stops the bicycle safely</td><td>Press the brakes slowly to stop.</td></tr>
            <tr><td><strong>Helmet</strong></td><td>Hard cap protecting the head</td><td>Always wear a helmet while riding!</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — 'a' or 'an' Before Naming Words</span>
          <p><strong>Question:</strong> Fill in <strong>a</strong> or <strong>an</strong>:<br/>
          (a) I have ______ red bicycle.<br/>
          (b) Wait, I saw ______ elephant near the park.<br/>
          (c) Wear ______ orange helmet.</p>
          <p><strong>Answer:</strong> (a) <strong>a</strong> red bicycle (consonant 'r'); (b) <strong>an</strong> elephant (vowel 'e'); (c) <strong>an</strong> orange helmet (vowel 'o').</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Rhyming Words from the Poem</span>
          <p><strong>Question:</strong> Find one rhyming word for each: <em>red, bell, seat, slow</em>.</p>
          <p><strong>Answer:</strong> red &harr; <strong>bed</strong> | bell &harr; <strong>tell</strong> | seat &harr; <strong>neat</strong> | slow &harr; <strong>go</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Opposites</span>
          <p><strong>Question:</strong> Write the opposite of <em>fast</em>, <em>big</em>, and <em>happy</em>.</p>
          <p><strong>Answer:</strong> fast &harr; <strong>slow</strong> | big &harr; <strong>small</strong> | happy &harr; <strong>sad</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Safety Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Ride Safely!</span>
          <ul>
            <li>Never ride a bicycle on a busy highway or without a helmet and shoes.</li>
            <li>Remember: <em>bicycle</em> has <strong>two</strong> wheels (<em>bi</em> = two, <em>cycle</em> = wheel)!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "My Bicycle — Parts & Safety Flashcard",
          description: "Quick spelling and safety checklist for bicycle parts.",
          htmlContent: `
            <h2>Bicycle Parts Checklist</h2>
            <p><span class="note-formula">Handlebar</span> | <span class="note-formula">Bell</span> | <span class="note-formula">Basket</span> | <span class="note-formula">Seat</span> | <span class="note-formula">Pedal</span> | <span class="note-formula">Wheels</span> | <span class="note-formula">Brakes</span></p>
            <p><strong>Safety Gear:</strong> Always wear a helmet and check tyres before riding.</p>
          `,
        },
      ],
      questions: [
        {
          text: "What sound does the bicycle bell make in the poem 'My Bicycle'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ding-dong" },
            { id: "b", text: "Tring-tring" },
            { id: "c", text: "Vroom-vroom" },
            { id: "d", text: "Chuk-chuk" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In the poem, the bicycle bell goes 'tring, tring' to alert others.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of a bicycle do you push with your feet to make it move?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pedals" },
            { id: "b", text: "Bell" },
            { id: "c", text: "Basket" },
            { id: "d", text: "Mirror" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We push the pedals with our feet to turn the chain and wheels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Wearing a helmet protects our head if we fall off a bicycle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A helmet acts as a strong shield for our head while cycling.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about parts of a bicycle:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A bicycle has two round wheels." },
            { id: "b", text: "Brakes help stop the bicycle." },
            { id: "c", text: "The handlebar helps steer left or right." },
            { id: "d", text: "A bicycle flies with two large wings." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A bicycle has two wheels, brakes, and a handlebar; it moves on land, not with wings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of a bicycle do you press slowly to stop it safely?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Brakes" },
            { id: "b", text: "Bell" },
            { id: "c", text: "Carrier" },
            { id: "d", text: "Seat" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Pressing the brakes slowly slows down the wheels and stops the bicycle safely.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose 'a' or 'an' to complete the sentence: 'I always wear ______ orange helmet while riding.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "a" },
            { id: "b", text: "an" },
            { id: "c", text: "two" },
            { id: "d", text: "many" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'orange' starts with the vowel sound 'o', so we use 'an' before 'orange helmet'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the 'bi' part of the word 'bicycle' tell us about the vehicle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It is painted red" },
            { id: "b", text: "It has two wheels" },
            { id: "c", text: "It can fly in the sky" },
            { id: "d", text: "It has four pedals" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'bi' means two and 'cycle' means wheel, so a bicycle is a two-wheeled vehicle.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the poem 'My Bicycle', the word 'seat' rhymes with 'neat'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 'seat' and 'neat' end with the same '-eat' sound, so they are rhyming words.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL pairs that correctly match a word from 'My Bicycle' with its opposite:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "fast — slow" },
            { id: "b", text: "big — small" },
            { id: "c", text: "happy — sad" },
            { id: "d", text: "red — round" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Fast/slow, big/small, and happy/sad are opposite pairs. Red is a colour and round is a shape, not opposites.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Picture Reading",
      description:
        "Unit 1 — Observing a lively playground scene, forming '-ing' action sentences, and counting friends playing together.",
      htmlContent: `
        <h2>1. Learning Objectives & Reading a Playground Picture</h2>
        <p>In <strong>Picture Reading</strong>, we visit a cheerful park full of children playing together! By looking carefully at every corner of a scene, we learn to describe actions using <strong>is / are + -ing words</strong> (present continuous tense).</p>
        <ul>
          <li>Describe what people are doing right now using <span class="note-formula">is/are + verb-ing</span>.</li>
          <li>Notice details: how many children, which games, and who is helping whom.</li>
          <li>Talk about fair play and sharing turns on swings and slides.</li>
        </ul>

        <h2>2. Grammar Focus: Action Words Ending in '-ing'</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">One Person vs Many People</span>
          <ul>
            <li><strong>One person (He / She / A girl):</strong> Use <span class="note-formula">is + action-ing</span> &rarr; <em>"A girl <strong>is swinging</strong> high."</em></li>
            <li><strong>Two or more (They / Children):</strong> Use <span class="note-formula">are + action-ing</span> &rarr; <em>"Two boys <strong>are playing</strong> on the seesaw."</em></li>
          </ul>
        </div>

        <h2>3. Playground Actions & Spelling Table</h2>
        <table>
          <thead>
            <tr>
              <th>Base Action Word</th>
              <th>-ing Form</th>
              <th>Playground Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Swing</td><td><span class="note-formula">swinging</span></td><td>Riya is swinging on the swing.</td></tr>
            <tr><td>Slide (drop 'e')</td><td><span class="note-formula">sliding</span></td><td>Kabir is sliding down the slide.</td></tr>
            <tr><td>Skip (double 'p')</td><td><span class="note-formula">skipping</span></td><td>Meera is skipping with a rope.</td></tr>
            <tr><td>Climb</td><td><span class="note-formula">climbing</span></td><td>Arjun is climbing the ladder.</td></tr>
            <tr><td>Run (double 'n')</td><td><span class="note-formula">running</span></td><td>The puppy is running happily.</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Completing Action Sentences</span>
          <p><strong>Question:</strong> Fill in <strong>is</strong> or <strong>are</strong>:<br/>
          (a) Three children ______ playing hopscotch.<br/>
          (b) One boy ______ kicking a football.</p>
          <p><strong>Answer:</strong> (a) Three children <strong>are</strong> playing hopscotch. (b) One boy <strong>is</strong> kicking a football.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Adding '-ing' Correctly</span>
          <p><strong>Question:</strong> Add <strong>-ing</strong> to <em>jump, hop, ride</em>.</p>
          <p><strong>Answer:</strong> jump &rarr; <strong>jumping</strong> | hop &rarr; <strong>hopping</strong> (double 'p') | ride &rarr; <strong>riding</strong> (drop silent 'e').</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Good Playground Manners</span>
          <p><strong>Question:</strong> Two friends want to use the same slide at once. What is the safest thing to do?</p>
          <p><strong>Answer:</strong> Wait at the ladder and <strong>take turns one by one</strong> without pushing!</p>
        </div>

        <h2>5. Common Mistakes & Spelling Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Those '-ing' Spellings!</span>
          <ul>
            <li>When a word ends in silent <strong>-e</strong> (like <em>slide, ride, write</em>), drop the <strong>e</strong> before adding <em>-ing</em>: <span class="note-formula">sliding, riding, writing</span>.</li>
            <li>Never write <em>"The children is playing"</em>—always say <strong>"The children are playing"</strong>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which sentence describes a girl on a swing correctly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She are swinging." },
            { id: "b", text: "She is swinging." },
            { id: "c", text: "She am swinging." },
            { id: "d", text: "She were swing." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "For one girl ('She'), we use 'is' followed by the -ing verb: 'She is swinging.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct '-ing' spelling for the word 'slide'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "slideing" },
            { id: "b", text: "sliding" },
            { id: "c", text: "slidding" },
            { id: "d", text: "slyding" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When a verb ends in silent 'e' (slide), we drop the 'e' before adding -ing -> sliding.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Waiting for our turn on the slide keeps everyone safe in the playground.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Taking turns prevents pushing and falls on slides and swings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sentences that correctly use 'is' or 'are':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two boys are running." },
            { id: "b", text: "A dog is barking." },
            { id: "c", text: "Three girls are skipping." },
            { id: "d", text: "Five birds is flying." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'Two boys', 'Three girls' take 'are', and 'A dog' takes 'is'. 'Five birds' should use 'are', not 'is'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Fill in the blank with 'is' or 'are': 'Three children ______ playing hopscotch in the park.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "is" },
            { id: "b", text: "are" },
            { id: "c", text: "am" },
            { id: "d", text: "was" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Three children' means more than one person (plural), so we use 'are': 'Three children are playing hopscotch.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct '-ing' spelling for the action word 'run'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "runing" },
            { id: "b", text: "running" },
            { id: "c", text: "runeng" },
            { id: "d", text: "ruunning" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "For short words like 'run', we double the final 'n' before adding '-ing' to spell 'running'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sentence uses BOTH 'is/are' and the '-ing' spelling correctly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The children is playing near the swing." },
            { id: "b", text: "Kabir is slideing down the slide." },
            { id: "c", text: "Meera is skipping with a rope." },
            { id: "d", text: "Two boys is kicking a football." },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Meera' is one person (uses 'is') and 'skip' doubles 'p' to become 'skipping'. The other options have grammar or spelling errors.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When adding '-ing' to 'ride', we drop the silent 'e' at the end to write 'riding'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Words ending in a silent 'e' (like ride, slide, write) drop the 'e' before adding '-ing'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL action words that double their last letter when adding '-ing':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "skip -> skipping" },
            { id: "b", text: "run -> running" },
            { id: "c", text: "hop -> hopping" },
            { id: "d", text: "climb -> climbming" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Skip, run, and hop double their final consonant before '-ing'. 'Climb' simply becomes 'climbing' without doubling.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "It is Fun",
      description:
        "Unit 2 — Lively action poem comparing joyful movements with animals (leap like a lamb, climb like a cat, swim like a fish).",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Joy</h2>
        <p>Imagine leaping like a little lamb, climbing like a monkey, or swimming like a shiny fish! In the poem <strong>It is Fun</strong>, children pretend to move like different animals and discover how much fun imagination and movement can be.</p>
        <ul>
          <li>Match animals with their special <strong>movements (action verbs)</strong>.</li>
          <li>Use the comparison pattern <span class="note-formula">...like a...</span> to describe actions.</li>
          <li>Recite rhyming couplets with actions and expression.</li>
        </ul>

        <h2>2. Poem Lines & Animal Movements</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Let's Move Like Nature!</span>
          <p><em>"It is fun to be this, it is fun to be that,<br/>
          To leap like a lamb, to climb like a cat,<br/>
          To hop like a frog, to swim like a fish,<br/>
          To trot like a horse, to fly like a bird!"</em></p>
        </div>

        <h2>3. Animal Movements & Rhymes Table</h2>
        <table>
          <thead>
            <tr>
              <th>Animal</th>
              <th>Action Word (Movement)</th>
              <th>Fun Phrase</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Lamb</strong></td><td>Leap (jump high)</td><td>Leap like a lamb</td></tr>
            <tr><td><strong>Cat / Monkey</strong></td><td>Climb</td><td>Climb like a cat</td></tr>
            <tr><td><strong>Frog</strong></td><td>Hop</td><td>Hop like a frog</td></tr>
            <tr><td><strong>Fish</strong></td><td>Swim</td><td>Swim like a fish</td></tr>
            <tr><td><strong>Horse</strong></td><td>Trot / Gallop</td><td>Trot like a horse</td></tr>
            <tr><td><strong>Bird</strong></td><td>Fly</td><td>Fly like a bird</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Matching Animal &amp; Action</span>
          <p><strong>Question:</strong> Fill in the blanks with <em>hop, swim, fly</em>:<br/>
          (a) It is fun to ______ like a fish.<br/>
          (b) It is fun to ______ like a frog.<br/>
          (c) It is fun to ______ like a bird.</p>
          <p><strong>Answer:</strong> (a) <strong>swim</strong>, (b) <strong>hop</strong>, (c) <strong>fly</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Creating Your Own "Like a..." Line</span>
          <p><strong>Question:</strong> Write one new fun line using a <strong>duck</strong> or a <strong>rabbit</strong>.</p>
          <p><strong>Answer:</strong> <em>"It is fun to waddle like a duck!"</em> or <em>"It is fun to jump like a rabbit!"</em></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Rhyming Pair Check</span>
          <p><strong>Question:</strong> Which two words rhyme in: <em>"It is fun to be this, it is fun to be that, to leap like a lamb, to climb like a cat"</em>?</p>
          <p><strong>Answer:</strong> <strong>that</strong> and <strong>cat</strong>!</p>
        </div>

        <h2>5. Common Mistakes & Word Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Silent Letter Alert!</span>
          <ul>
            <li>In <strong>lamb</strong> and <strong>climb</strong>, the final letter <strong>b</strong> is <em>silent</em>! Say <em>/lam/</em> and <em>/klime/</em>.</li>
            <li>Fish swim in water; frogs hop on land and swim in water.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which animal does the poem say we can 'leap like'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A lamb" },
            { id: "b", text: "A snail" },
            { id: "c", text: "A turtle" },
            { id: "d", text: "A worm" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem says 'To leap like a lamb, to climb like a cat.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does a horse move in the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Swims" },
            { id: "b", text: "Trots" },
            { id: "c", text: "Crawls" },
            { id: "d", text: "Flies" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A horse trots with a rhythmic clip-clop step.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the word 'climb', the letter 'b' at the end is silent.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Just like 'lamb' and 'comb', the final 'b' in 'climb' is not pronounced.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct animal-to-action pairs:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Frog — Hop" },
            { id: "b", text: "Fish — Swim" },
            { id: "c", text: "Bird — Fly" },
            { id: "d", text: "Elephant — Fly with wings" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Frogs hop, fish swim, and birds fly. Elephants walk and do not have wings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which animal in the poem 'It is Fun' can climb just like a monkey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cat" },
            { id: "b", text: "Fish" },
            { id: "c", text: "Frog" },
            { id: "d", text: "Horse" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem says 'to climb like a cat'—cats are great climbers!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the lines 'It is fun to be this, it is fun to be that, / To leap like a lamb, to climb like a cat', which two words rhyme?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "fun and lamb" },
            { id: "b", text: "that and cat" },
            { id: "c", text: "this and climb" },
            { id: "d", text: "leap and fun" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'that' and 'cat' end with the same '-at' sound, making them a rhyming pair.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Complete this new 'like a...' comparison line naturally: 'It is fun to waddle like a ______.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "fish" },
            { id: "b", text: "duck" },
            { id: "c", text: "horse" },
            { id: "d", text: "lamb" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ducks walk with a side-to-side rocking step called waddling, so 'waddle like a duck' matches best.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the word 'lamb', the letter 'b' at the end is silent when we say it aloud.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Just like 'climb', the final 'b' in 'lamb' is silent—we pronounce it /lam/.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL words from the poem that are action words (movements):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "leap" },
            { id: "b", text: "climb" },
            { id: "c", text: "trot" },
            { id: "d", text: "lamb" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Leap, climb, and trot describe actions/movements. 'Lamb' is a naming word (animal).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Seeing without Seeing",
      description:
        "Unit 2 — Story about Onshangla who plays a blindfold guessing game with her father, sensory awareness, Braille, and empathy.",
      htmlContent: `
        <h2>1. Learning Objectives & Exploring Our Other Senses</h2>
        <p>Close your eyes for five seconds. Can you still tell if someone claps behind you, or if you are holding a smooth apple or a rough pineapple? In <strong>Seeing without Seeing</strong>, little <strong>Onshangla</strong> learns from her father (<em>Baba</em>) how our ears, nose, tongue, and hands can "see" even when our eyes are closed!</p>
        <ul>
          <li>Understand how people with <strong>visual impairment</strong> read (<strong>Braille</strong>) and navigate with a white cane.</li>
          <li>Practice using <strong>touch, hearing, smell, and taste</strong> carefully.</li>
          <li>Build kindness, respect, and helpfulness toward everyone.</li>
        </ul>

        <h2>2. Story Summary — Onshangla's Blindfold Game</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Onshangla "Saw" Without Her Eyes</span>
          <p>Onshangla was worried about how people who cannot see manage daily life. Her Baba gently tied a scarf over her eyes and played a guessing game! By listening closely, Onshangla heard the water boiling and sparrows chirping; by smelling, she knew there was fresh guava; by touching, she recognised smooth and rough shapes! She realised how wonderful all five senses are.</p>
        </div>

        <h2>3. Senses & Helpful Tools Table</h2>
        <table>
          <thead>
            <tr>
              <th>Sense Used</th>
              <th>What You Can Recognise Eyes-Closed</th>
              <th>Special Word</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Touch (Hands/Skin)</strong></td><td>Smooth glass, rough bark, cold ice, round ball</td><td>Texture (<span class="note-formula">soft / hard / rough</span>)</td></tr>
            <tr><td><strong>Hearing (Ears)</strong></td><td>Friend's voice, footsteps, rain, ringing bell</td><td>Sound (<span class="note-formula">loud / soft</span>)</td></tr>
            <tr><td><strong>Smell (Nose)</strong></td><td>Rose flower, ripe mango, soap, fresh rain</td><td>Aroma / Scent</td></tr>
            <tr><td><strong>Braille Script</strong></td><td>Raised dots read by touching with fingertips</td><td>Invented by <strong>Louis Braille</strong></td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Touch &amp; Smell Guessing Game</span>
          <p><strong>Question:</strong> Blindfolded, Riya touches something curved and smooth, and smells a sweet fruity smell. Is it a <em>banana</em> or a <em>brick</em>?</p>
          <p><strong>Answer:</strong> A <strong>banana</strong>! A brick feels hard and rough and has no fruity smell.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — How Does Braille Help?</span>
          <p><strong>Question:</strong> How can someone who cannot see read a storybook?</p>
          <p><strong>Answer:</strong> They can read books printed in <strong>Braille</strong> (with raised dots felt by fingertips) or listen to <strong>audio books</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Being a Thoughtful Friend</span>
          <p><strong>Question:</strong> If a classmate with low vision walks into the corridor, how can you be helpful and polite?</p>
          <p><strong>Answer:</strong> Greet them warmly by saying your name, keep schoolbags neatly out of the walkway so nobody trips, and offer your arm only after asking politely!</p>
        </div>

        <h2>5. Empathy & Respect Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Kindness Always!</span>
          <p>Never make fun of anyone who uses glasses, a hearing aid, a wheelchair, or a white cane. Everyone has unique strengths and talents!</p>
        </div>
      `,
      questions: [
        {
          text: "Which sense did Onshangla NOT use when she played the blindfold game?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sight (Eyes)" },
            { id: "b", text: "Hearing (Ears)" },
            { id: "c", text: "Smell (Nose)" },
            { id: "d", text: "Touch (Hands)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Because her eyes were covered with a blindfold, she used hearing, smell, and touch instead of sight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the special raised-dot system used by people with blindness to read by touch?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Braille" },
            { id: "b", text: "Chalk" },
            { id: "c", text: "Morse lamp" },
            { id: "d", text: "Paintbrush" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Braille uses patterns of raised dots on paper so readers can feel letters with their fingertips.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "We can identify a ringing bell even with our eyes closed using our sense of hearing.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Our ears hear sounds clearly even when our eyes are closed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL polite ways to help someone who cannot see well:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keep bags off the walkway so paths are clear" },
            { id: "b", text: "Say your name when greeting them" },
            { id: "c", text: "Ask politely before offering help" },
            { id: "d", text: "Push them suddenly without speaking" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Keeping walkways clear, introducing yourself by name, and asking politely are respectful and helpful.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Onshangla tell there was fresh guava nearby even with her eyes closed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By listening to the ceiling fan" },
            { id: "b", text: "By using her sense of smell" },
            { id: "c", text: "By looking under the scarf" },
            { id: "d", text: "By counting her fingers" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Onshangla smelled the sweet aroma of fresh guava using her nose (sense of smell).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who invented the raised-dot Braille system so people with blindness can read by touch?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Louis Braille" },
            { id: "b", text: "Rabindranath Tagore" },
            { id: "c", text: "Isaac Newton" },
            { id: "d", text: "Alexander Bell" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Louis Braille invented the Braille script of raised dots that can be felt with fingertips.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Blindfolded, Riya touches something curved and smooth, and smells a sweet fruity scent. What is she most likely holding?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A rough brick" },
            { id: "b", text: "A banana" },
            { id: "c", text: "A wooden ruler" },
            { id: "d", text: "A stone pebble" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A banana feels curved and smooth and has a sweet fruity smell, unlike a hard rough brick or ruler.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A person who cannot see well uses a white cane to feel the path ahead safely while walking.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! A white cane helps visually impaired people detect steps, obstacles, and paths safely.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL things you can recognise using your sense of TOUCH alone when your eyes are closed:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A cold ice cube" },
            { id: "b", text: "Rough tree bark" },
            { id: "c", text: "A smooth round ball" },
            { id: "d", text: "The colour of a rainbow in a painting" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Our hands and skin feel temperature (cold), texture (rough/smooth), and shape (round). Colours on a flat painting can only be seen with eyes.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Come Back Soon",
      description:
        "Unit 3 — Poem celebrating exciting journeys by bus, train, boat, plane, and rocket, plus rhyming and transport vocabulary.",
      htmlContent: `
        <h2>1. Learning Objectives & Travel Poem</h2>
        <p>Pack your little bag! Whether you take a red bus down the street, a chugging train across bridges, a sailing boat on waves, or a zooming rocket to the moon—<strong>Come Back Soon</strong> reminds us how thrilling travel is, and how sweet it is to return home!</p>
        <ul>
          <li>Name different vehicles for land, water, air, and space travel.</li>
          <li>Spot rhyming words and action verbs in the poem.</li>
          <li>Use travel phrases: <span class="note-formula">take a bus</span>, <span class="note-formula">sail a boat</span>, <span class="note-formula">fly in a plane</span>.</li>
        </ul>

        <h2>2. Poem Journeys & Rhyming Table</h2>
        <table>
          <thead>
            <tr>
              <th>Vehicle</th>
              <th>Where It Travels</th>
              <th>Poem Rhyme / Sound Clue</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Bus / Car</strong></td><td>On roads</td><td>bus &harr; us</td></tr>
            <tr><td><strong>Train</strong></td><td>On railway tracks</td><td>train &harr; rain / plane</td></tr>
            <tr><td><strong>Boat</strong></td><td>On water (river / sea)</td><td>boat &harr; coat / float</td></tr>
            <tr><td><strong>Plane</strong></td><td>High in the sky</td><td>plane &harr; train</td></tr>
            <tr><td><strong>Rocket</strong></td><td>Into outer space</td><td>zooming up to the moon!</td></tr>
          </tbody>
        </table>

        <h2>3. Travel Grammar: 'By' vs 'On Foot'</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Do You Come to School?</span>
          <ul>
            <li>Use <strong>by</strong> before vehicles: <em>"I go to school <strong>by</strong> bus."</em> / <em>"We travelled <strong>by</strong> train."</em></li>
            <li>When you walk without a vehicle, say: <em>"I walk to school <strong>on foot</strong>."</em></li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Choosing the Right Vehicle</span>
          <p><strong>Question:</strong> Fill in <em>boat, rocket, train</em>:<br/>
          (a) Astronauts fly to space in a ______.<br/>
          (b) We cross a river in a ______.<br/>
          (c) Many coaches run together on iron tracks as a ______.</p>
          <p><strong>Answer:</strong> (a) <strong>rocket</strong>, (b) <strong>boat</strong>, (c) <strong>train</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Opposite Words in Travel</span>
          <p><strong>Question:</strong> Write opposites for: <em>go, near, fast, soon</em>.</p>
          <p><strong>Answer:</strong> go &harr; <strong>come</strong> | near &harr; <strong>far</strong> | fast &harr; <strong>slow</strong> | soon &harr; <strong>late</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Rhyming Match</span>
          <p><strong>Question:</strong> Match <em>soon, boat, ride</em> with <em>coat, moon, slide</em>.</p>
          <p><strong>Answer:</strong> soon &harr; <strong>moon</strong> | boat &harr; <strong>coat</strong> | ride &harr; <strong>slide</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Travel Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Grammar Tip!</span>
          <p>Say <em>"I go by bicycle"</em> or <em>"I walk on foot"</em>—never say "by foot" or "on bus"!</p>
        </div>
      `,
      questions: [
        {
          text: "Which vehicle takes astronauts high into outer space?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rocket" },
            { id: "b", text: "Boat" },
            { id: "c", text: "Bicycle" },
            { id: "d", text: "Bus" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A rocket blasts off into outer space beyond Earth's sky.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word rhymes with 'soon'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Train" },
            { id: "b", text: "Moon" },
            { id: "c", text: "Boat" },
            { id: "d", text: "Car" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Soon' and 'Moon' share the same '-oon' ending sound.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When we walk to school without any vehicle, we say we go 'on foot'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In English, we say 'by bus / by train' for vehicles and 'on foot' when walking.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL vehicles mentioned for travelling in the poem 'Come Back Soon':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bus" },
            { id: "b", text: "Train" },
            { id: "c", text: "Plane" },
            { id: "d", text: "Rocket" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "All four—bus, train, plane, and rocket (plus boat)—carry us on exciting journeys before we come back soon!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence uses travel grammar correctly when you walk to school without any vehicle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "I go to school by foot." },
            { id: "b", text: "I walk to school on foot." },
            { id: "c", text: "I sail to school on foot." },
            { id: "d", text: "I fly to school by foot." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We use 'by' before vehicles (by bus, by train), and 'on foot' when walking.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word from the poem rhymes with 'train'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "boat" },
            { id: "b", text: "rain" },
            { id: "c", text: "soon" },
            { id: "d", text: "bus" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'train' and 'rain' end with the same '-ain' sound, so they rhyme.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which pair of words are OPPOSITES in meaning?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "near and far" },
            { id: "b", text: "boat and float" },
            { id: "c", text: "bus and van" },
            { id: "d", text: "soon and moon" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'near' means close by and 'far' means at a great distance, so they are opposites.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "We say 'We travelled by train' when talking about taking a journey on a train.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! We use 'by' before the name of a transport vehicle (by bus, by train, by boat).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL vehicles that travel on LAND:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bus" },
            { id: "b", text: "Train" },
            { id: "c", text: "Bicycle" },
            { id: "d", text: "Boat" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Buses, trains, and bicycles travel on land (roads or tracks), whereas a boat sails on water.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Between Home and School",
      description:
        "Unit 3 — Story of Ravi and his friend walking through lanes, paddy fields, mango groves, and canals to reach school.",
      htmlContent: `
        <h2>1. Learning Objectives & Ravi's Walk to School</h2>
        <p>Every morning, little <strong>Ravi</strong> and his friend walk happily from their village home to school. Along the way, they pass a main road, a green <strong>paddy field</strong>, a shady <strong>mango grove</strong>, and a wooden plank over a little <strong>canal</strong>! What landmarks do <em>you</em> pass between home and school?</p>
        <ul>
          <li>Trace a path in sequence using landmarks.</li>
          <li>Use <strong>prepositions of place</strong>: <em>through, across, over, between, along</em>.</li>
          <li>Learn nature &amp; countryside vocabulary (<em>grove, paddy field, canal, bicycle</em>).</li>
        </ul>

        <h2>2. Ravi's Route Map (In Order)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Home Gate to School Bell!</span>
          <ol>
            <li><strong>Step 1:</strong> Step out of the home lane onto the <strong>main road</strong>.</li>
            <li><strong>Step 2:</strong> Walk <strong>through</strong> the lush green <strong>paddy fields</strong>.</li>
            <li><strong>Step 3:</strong> Pass <strong>under</strong> the cool <strong>mango grove</strong> (group of mango trees).</li>
            <li><strong>Step 4:</strong> Jump and cross <strong>over</strong> the small water <strong>canal</strong>.</li>
            <li><strong>Step 5:</strong> Reach the school gate right before the bell rings!</li>
          </ol>
        </div>

        <h2>3. Vocabulary & Prepositions Table</h2>
        <table>
          <thead>
            <tr>
              <th>Word</th>
              <th>Meaning</th>
              <th>Example Phrase</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Paddy field</strong></td><td>Field where rice grows</td><td>Walk beside the green paddy field.</td></tr>
            <tr><td><strong>Mango grove</strong></td><td>A small group of mango trees</td><td>Rest in the shady mango grove.</td></tr>
            <tr><td><strong>Canal</strong></td><td>A narrow water channel for farms</td><td>Jump across the canal.</td></tr>
            <tr><td><strong>Between</strong></td><td>In the middle of two things</td><td>The path lies <strong>between</strong> two trees.</td></tr>
            <tr><td><strong>Through</strong></td><td>Going in one side and out the other</td><td>Walk <strong>through</strong> the garden gate.</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Tracing Ravi's Landmarks</span>
          <p><strong>Question:</strong> Which three natural places did Ravi pass on his way to school?</p>
          <p><strong>Answer:</strong> He passed green <strong>paddy fields</strong>, a <strong>mango grove</strong>, and a little <strong>canal</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Choosing 'Between', 'Over', or 'Through'</span>
          <p><strong>Question:</strong> Fill in the blanks:<br/>
          (a) The cat jumped ______ the puddle.<br/>
          (b) The school stands ______ the post office and the park.</p>
          <p><strong>Answer:</strong> (a) <strong>over</strong>; (b) <strong>between</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Adding '-es' for Plurals</span>
          <p><strong>Question:</strong> Write plurals for: <em>mango, branch, bus, field</em>.</p>
          <p><strong>Answer:</strong> mango &rarr; <strong>mangoes</strong> | branch &rarr; <strong>branches</strong> | bus &rarr; <strong>buses</strong> | field &rarr; <strong>fields</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Safety Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Safe Walking Rules</span>
          <ul>
            <li>Never walk alone near deep canals or busy roads without an older companion.</li>
            <li>Remember: <strong>between</strong> is used for <em>two</em> landmarks (between A and B).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What grows in a paddy field?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rice" },
            { id: "b", text: "Apples" },
            { id: "c", text: "Bananas" },
            { id: "d", text: "Coconuts" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Paddy fields are water-filled fields where rice crops grow.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is a 'mango grove'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A single mango seed" },
            { id: "b", text: "A group of mango trees growing together" },
            { id: "c", text: "A glass of mango juice" },
            { id: "d", text: "A mango basket" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A grove is a small group of trees growing close together.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Ravi walked through lanes, paddy fields, and a mango grove to reach his school.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ravi enjoyed the scenic walk past paddy fields, a mango grove, and a canal on his way to school.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct plural spellings:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Buses" },
            { id: "b", text: "Mangoes" },
            { id: "c", text: "Branches" },
            { id: "d", text: "Boxs" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Words ending in -s, -o, -ch take -es -> buses, mangoes, branches. 'Box' becomes 'boxes', not 'boxs'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On his way to school, how did Ravi cross over the little water canal?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "In a rocket" },
            { id: "b", text: "Over a wooden plank" },
            { id: "c", text: "Inside a submarine" },
            { id: "d", text: "On an elephant" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ravi and his friend crossed over the little canal using a wooden plank placed across it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct word to fill in the blank: 'The school stands ______ the post office and the park.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "between" },
            { id: "b", text: "under" },
            { id: "c", text: "inside" },
            { id: "d", text: "above" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We use 'between' when something is in the middle of two landmarks (the post office and the park).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sentence uses the preposition 'through' correctly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "We walked through the green paddy fields." },
            { id: "b", text: "The book is lying through the table." },
            { id: "c", text: "The bird sat through the roof." },
            { id: "d", text: "The school is through two trees." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Through' means going in one side and out the other of an area or opening, like walking through paddy fields or a gate.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The plural form of 'mango' is spelled 'mangoes'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! We add '-es' to 'mango' to form the plural 'mangoes'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL landmarks that Ravi passed on his walk between home and school:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A main road" },
            { id: "b", text: "Green paddy fields" },
            { id: "c", text: "A shady mango grove" },
            { id: "d", text: "A snowy mountain airport" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Ravi walked along lanes onto the main road, through paddy fields, under a mango grove, and over a canal to reach school.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "This is My Town",
      description:
        "Unit 3 — Poem zooming in from town to street, house, room, and bed—exploring nesting spaces, 'sh' phonics, and address awareness.",
      htmlContent: `
        <h2>1. Learning Objectives & Zooming In to My Home</h2>
        <p>Start big and zoom right in! In <strong>This is My Town</strong>, a child guides us step by step: inside my <strong>town</strong> is my <strong>street</strong>, on my street is my <strong>house</strong>, inside my house is my <strong>room</strong>, and in my room is my cosy <strong>bed</strong> with a basket of flowers!</p>
        <ul>
          <li>Order places from <strong>largest to smallest</strong> (and smallest to largest).</li>
          <li>Read words with the <span class="note-formula">sh</span> blend (<em>she, shoe, shop, shiny, shell</em>).</li>
          <li>Know your own home address (house number, street, town/city).</li>
        </ul>

        <h2>2. Big-to-Small Nesting Ladder</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Follow the Path Inward!</span>
          <p><span class="note-formula">Country &rarr; Town/City &rarr; Street &rarr; House &rarr; Room &rarr; Bed</span></p>
          <p>Each smaller place sits comfortably inside the bigger place—just like nesting dolls!</p>
        </div>

        <h2>3. Phonics 'sh' Blend & Place Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Place / Blend Word</th>
              <th>Meaning / Sound</th>
              <th>More Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Town</strong></td><td>A place with houses, shops, schools, roads</td><td>city, village, town</td></tr>
            <tr><td><strong>Street</strong></td><td>A road with houses on both sides</td><td>lane, road, street</td></tr>
            <tr><td><strong>Room</strong></td><td>Part of a house with walls and door</td><td>bedroom, kitchen, classroom</td></tr>
            <tr><td><strong>sh- sound</strong></td><td>Quiet "shhh" blend at start or end</td><td><strong>sh</strong>op, <strong>sh</strong>oe, <strong>sh</strong>iny, fi<strong>sh</strong>, di<strong>sh</strong></td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Ordering Big to Small</span>
          <p><strong>Question:</strong> Arrange these from BIGGEST to SMALLEST: <em>house, bed, town, room, street</em>.</p>
          <p><strong>Answer:</strong> <strong>town &rarr; street &rarr; house &rarr; room &rarr; bed</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Spotting 'sh' Words</span>
          <p><strong>Question:</strong> Circle the words that contain the <strong>sh</strong> sound: <em>shell, cat, brush, sun, ship</em>.</p>
          <p><strong>Answer:</strong> <strong>shell</strong>, <strong>brush</strong>, and <strong>ship</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Why Should You Know Your Address?</span>
          <p><strong>Question:</strong> What details make up your home address?</p>
          <p><strong>Answer:</strong> Your <strong>House/Flat number, Street/Colony name, Town/City,</strong> and <strong>PIN code</strong> (plus parents' phone number for safety)!</p>
        </div>

        <h2>5. Common Mistakes & Safety Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <ul>
            <li>A <strong>street</strong> is bigger than a single <strong>house</strong>, and a <strong>town</strong> has many streets inside it.</li>
            <li>Memorise your home address and one parent's phone number carefully!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In the poem 'This is My Town', what is inside the house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A whole town" },
            { id: "b", text: "A room" },
            { id: "c", text: "A highway" },
            { id: "d", text: "A railway station" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Inside the town is a street, on the street is a house, and inside the house is a room.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which list is arranged from SMALLEST to LARGEST?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Town, Street, House, Room" },
            { id: "b", text: "Room, House, Street, Town" },
            { id: "c", text: "House, Town, Room, Street" },
            { id: "d", text: "Street, Room, Town, House" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A room is inside a house, a house is on a street, and a street is inside a town.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The words 'ship', 'shell', and 'fish' all have the 'sh' sound.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'ship' and 'shell' begin with 'sh', and 'fish' ends with 'sh'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL things that are usually part of a home address:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "House number" },
            { id: "b", text: "Street or Colony name" },
            { id: "c", text: "Town or City name" },
            { id: "d", text: "Your favourite ice-cream flavour" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A home address needs your house number, street/colony, and town/city (with PIN code).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the poem 'This is My Town', what cosy item sits inside the child's room?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A train" },
            { id: "b", text: "A bed (with a basket of flowers)" },
            { id: "c", text: "A whole street" },
            { id: "d", text: "A supermarket" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Zooming inward in the poem: town -> street -> house -> room -> cosy bed with a basket of flowers!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which list is arranged correctly from BIGGEST to SMALLEST?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "bed -> room -> house -> street -> town" },
            { id: "b", text: "town -> street -> house -> room -> bed" },
            { id: "c", text: "street -> town -> house -> bed -> room" },
            { id: "d", text: "house -> room -> town -> street -> bed" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A town holds streets, a street has houses, a house has rooms, and a room holds a bed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which word has the 'sh' sound at the END of the word instead of at the beginning?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "shoe" },
            { id: "b", text: "shiny" },
            { id: "c", text: "brush" },
            { id: "d", text: "shell" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'shoe', 'shiny', and 'shell' begin with 'sh', while 'brush' ends with the 'sh' sound.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A single street is bigger than an entire town because a street holds many towns.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! A town is much bigger and contains many streets inside it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL words that contain the 'sh' blend sound:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "shell" },
            { id: "b", text: "shop" },
            { id: "c", text: "fish" },
            { id: "d", text: "cat" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Shell, shop, and fish all contain the 'sh' sound; 'cat' does not.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "A Show of Clouds",
      description:
        "Unit 4 — Poem about watching fluffy white clouds change into bears, elephants, ships, and castles in the sky.",
      htmlContent: `
        <h2>1. Learning Objectives & Cloud-Watching</h2>
        <p>Lie back on soft green grass on a breezy day and look up at the sky! White fluffy clouds drift slowly and look just like shapes of animals, ships, or fairy castles! In <strong>A Show of Clouds</strong>, children delight in this magical sky theatre.</p>
        <ul>
          <li>Imagine shapes in clouds and describe them with creative words.</li>
          <li>Learn <strong>weather and sky words</strong>: <em>floating, drifting, fluffy, storm, breeze</em>.</li>
          <li>Understand why dark grey clouds bring <strong>rain</strong>.</li>
        </ul>

        <h2>2. What Shapes Do Clouds Make?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sky Shapes in the Poem</span>
          <p>As the gentle wind pushes the clouds across the blue sky, one big cloud looks like a <strong>white bear</strong>, another looks like a <strong>sailing ship</strong>, and another looks like an <strong>elephant</strong> marching! Because clouds are made of tiny drifting water droplets, they keep changing shape every minute.</p>
        </div>

        <h2>3. Cloud & Describing Words Table</h2>
        <table>
          <thead>
            <tr>
              <th>Cloud / Sky Word</th>
              <th>Meaning</th>
              <th>Opposite / Partner</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Fluffy</strong></td><td>Soft and light like cotton</td><td>Hard / Flat</td></tr>
            <tr><td><strong>Drifting / Floating</strong></td><td>Moving gently in the air</td><td>Sinking / Still</td></tr>
            <tr><td><strong>White clouds</strong></td><td>Light clouds on a sunny breezy day</td><td><strong>Dark grey clouds</strong> (bring rain!)</td></tr>
            <tr><td><strong>High</strong></td><td>Far up in the sky</td><td>Low</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Simile Fun ("Like a...")</span>
          <p><strong>Question:</strong> Complete these imaginative cloud sentences:<br/>
          (a) The round fluffy cloud looks like a ______.<br/>
          (b) The long stretched cloud looks like a ______.</p>
          <p><strong>Answer:</strong> (a) <strong>white rabbit / cotton ball</strong>; (b) <strong>train / sleeping crocodile</strong>!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — White Clouds vs Dark Clouds</span>
          <p><strong>Question:</strong> What is the difference between light white clouds and thick dark clouds?</p>
          <p><strong>Answer:</strong> Light white clouds float peacefully on sunny days, while thick dark clouds are full of heavy water droplets and bring <strong>rain</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Adding Describing Words</span>
          <p><strong>Question:</strong> Pick the describing word in: <em>"Soft white clouds float in the blue sky."</em></p>
          <p><strong>Answer:</strong> <strong>Soft</strong>, <strong>white</strong> (describing <em>clouds</em>), and <strong>blue</strong> (describing <em>sky</em>).</p>
        </div>

        <h2>5. Common Mistakes & Curiosity Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Fun Fact!</span>
          <p>Clouds are <strong>not</strong> made of real cotton candy—they are made of millions of tiny droplets of water (or ice crystals) floating together in the sky!</p>
        </div>
      `,
      questions: [
        {
          text: "What pushes the clouds across the sky so they seem to change shapes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The wind" },
            { id: "b", text: "Bicycles" },
            { id: "c", text: "Trees" },
            { id: "d", text: "Trains" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Moving air (wind) blows the clouds gently across the sky and reshapes them.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What kind of clouds usually bring rain?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thick dark grey clouds" },
            { id: "b", text: "Tiny pink clouds" },
            { id: "c", text: "No clouds at all" },
            { id: "d", text: "Paper clouds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Thick dark grey clouds hold lots of water droplets that fall as rain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Clouds stay frozen in one single shape all day and never move.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Clouds keep drifting with the wind and slowly changing shapes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL describing words (adjectives) from the sentence 'Fluffy white clouds sail across the bright blue sky':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Fluffy" },
            { id: "b", text: "White" },
            { id: "c", text: "Blue" },
            { id: "d", text: "Sail" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Fluffy, white, and blue describe clouds and sky. 'Sail' is an action word (verb).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What are clouds in the sky actually made of?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Real cotton candy" },
            { id: "b", text: "Millions of tiny water droplets or ice crystals" },
            { id: "c", text: "White paper sheets" },
            { id: "d", text: "Woollen blankets" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Clouds look fluffy like cotton, but they are made of millions of tiny floating water droplets or ice crystals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which animal shapes do children imagine in the drifting clouds in this lesson?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only a house" },
            { id: "b", text: "A white bear and a marching elephant" },
            { id: "c", text: "A wooden desk" },
            { id: "d", text: "A bicycle wheel" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Children see shapes of animals like a white bear, a marching elephant, and a sailing ship in the clouds!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which word is the OPPOSITE of 'fluffy' as used to describe soft clouds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "soft" },
            { id: "b", text: "light" },
            { id: "c", text: "hard" },
            { id: "d", text: "white" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Fluffy' means soft and light like cotton; its opposite is 'hard' (or flat).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Light white clouds float peacefully on sunny breezy days, while thick dark grey clouds bring rain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Thick dark clouds hold heavy water droplets and bring rain.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL words related to clouds and sky weather from this lesson:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "fluffy" },
            { id: "b", text: "drifting" },
            { id: "c", text: "breeze" },
            { id: "d", text: "keyboard" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Fluffy, drifting, and breeze are sky and cloud words; keyboard is a computer device.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "My Name",
      description:
        "Unit 4 — Humorous story of a little fly who forgets its own name, Proper Nouns (capital letters), and pride in our unique names.",
      htmlContent: `
        <h2>1. Learning Objectives & Story of the Forgetful Fly</h2>
        <p>Every person, pet, and place has a special <strong>name</strong>! In the funny story <strong>My Name</strong>, a little fly wakes up and suddenly forgets its own name! It asks an ant, a tree, a cow, a grass blade, and a leaf—until a floating leaf helps it remember: <em>"I am a FLY!"</em></p>
        <ul>
          <li>Retell the sequence of characters the fly met.</li>
          <li>Learn the <strong>Capital Letter Rule</strong> for special names (<strong>Proper Nouns</strong>).</li>
          <li>Discover the meaning and spelling of your own name!</li>
        </ul>

        <h2>2. Story Chain — Who Did the Fly Ask?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Search for the Forgotten Name</span>
          <p>The forgetful fly flew from friend to friend asking, <em>"Do you know my name?"</em> First it asked the <strong>ant</strong>, then the <strong>tree</strong>, then the <strong>cow</strong>, then the <strong>grass</strong>! At last, when it saw a leaf <strong>flying</strong> in the wind, the word <em>"fly!"</em> popped back into its head, and it buzzed happily away!</p>
        </div>

        <h2>3. Grammar Rule: Common Names vs Special Names (Proper Nouns)</h2>
        <table>
          <thead>
            <tr>
              <th>Common Naming Word (Small Letter)</th>
              <th>Special Name / Proper Noun (CAPITAL Letter!)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>boy / girl</td><td><strong>A</strong>arav / <strong>M</strong>eera / <strong>R</strong>iya</td></tr>
            <tr><td>city / town</td><td><strong>D</strong>elhi / <strong>M</strong>umbai / <strong>J</strong>aipur</td></tr>
            <tr><td>day / month</td><td><strong>M</strong>onday / <strong>J</strong>anuary</td></tr>
            <tr><td>pet dog / cat</td><td><strong>B</strong>runo / <strong>M</strong>illi</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Fixing Capital Letters</span>
          <p><strong>Question:</strong> Rewrite this sentence using capital letters properly:<br/>
          <em>"my friend kabir lives in pune."</em></p>
          <p><strong>Answer:</strong> <em>"<strong>M</strong>y friend <strong>K</strong>abir lives in <strong>P</strong>une."</em> (Start of sentence + special names of person and city!)</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Two Meanings of 'Fly'</span>
          <p><strong>Question:</strong> Notice how the word <strong>fly</strong> has two meanings! Make two sentences showing both meanings.</p>
          <p><strong>Answer:</strong><br/>
          1. (Insect / Noun): <em>"A tiny <strong>fly</strong> sat on the leaf."</em><br/>
          2. (Action / Verb): <em>"Birds <strong>fly</strong> high in the sky."</em></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Introducing Your Name</span>
          <p><strong>Question:</strong> Answer politely: <em>"Hello! What is your name?"</em></p>
          <p><strong>Answer:</strong> <em>"Hello! My name is ______."</em> (Always begin your name with a capital letter!)</p>
        </div>

        <h2>5. Common Mistakes & Writing Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Capital Letter Checklist</span>
          <ul>
            <li>Always write the word <strong>I</strong> as a capital letter when talking about yourself!</li>
            <li>Special names of people, cities, days, and festivals always start with a <strong>Capital Letter</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What did the little insect in 'My Name' forget?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "How to eat" },
            { id: "b", text: "Its own name" },
            { id: "c", text: "Its shoes" },
            { id: "d", text: "Its homework" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The little fly forgot its own name and asked the ant, tree, cow, and grass until it remembered!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence uses Capital Letters correctly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "i live in delhi with ananya." },
            { id: "b", text: "I live in Delhi with Ananya." },
            { id: "c", text: "I live in delhi with ananya." },
            { id: "d", text: "i live in Delhi with ananya." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'I', 'Delhi' (city name), and 'Ananya' (person's name) must all begin with capital letters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The word 'fly' can be both an insect and an action word.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'A fly' is an insect, while 'to fly' is an action word (what birds and planes do).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL special names (Proper Nouns) that MUST always begin with a capital letter:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rohan" },
            { id: "b", text: "Monday" },
            { id: "c", text: "Mumbai" },
            { id: "d", text: "pencil" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Rohan (person), Monday (day), and Mumbai (city) are proper nouns. 'pencil' is a common noun.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the story 'My Name', whom did the forgetful fly ask FIRST when searching for its name?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The cow" },
            { id: "b", text: "The ant" },
            { id: "c", text: "The grass" },
            { id: "d", text: "The tree" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The fly first asked the ant, then the tree, then the cow, and then the grass!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What did the fly see moving in the wind that suddenly helped it remember 'I am a FLY!'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A floating leaf" },
            { id: "b", text: "A sleeping cat" },
            { id: "c", text: "A stone" },
            { id: "d", text: "A bicycle" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Seeing a leaf flying in the wind made the word 'fly!' pop right back into the insect's head.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sentence fixes ALL the capital letter mistakes in 'my friend kabir lives in pune.'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "My friend kabir lives in pune." },
            { id: "b", text: "my friend Kabir lives in Pune." },
            { id: "c", text: "My friend Kabir lives in Pune." },
            { id: "d", text: "My Friend Kabir Lives In Pune." },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We capitalise the first word of a sentence ('My') and proper nouns for a person ('Kabir') and city ('Pune').",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When writing about yourself, the word 'I' should always be written as a capital letter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! The pronoun 'I' is always capitalised anywhere in a sentence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL Common Naming Words (common nouns) that do NOT need a capital letter in the middle of a sentence:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "boy" },
            { id: "b", text: "city" },
            { id: "c", text: "tree" },
            { id: "d", text: "Jaipur" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'boy', 'city', and 'tree' are common nouns. 'Jaipur' is a special name of a city (proper noun) and must start with a capital letter.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Crow",
      description:
        "Unit 4 — Poem/fable about a crow wishing for colourful feathers like a peacock, learning self-love and accepting who we are.",
      htmlContent: `
        <h2>1. Learning Objectives & The Crow's Lesson</h2>
        <p>Have you ever wished to look like someone else? In <strong>The Crow</strong>, a black crow wishes he had bright colourful feathers like a peacock! He sticks peacock feathers onto himself—only to realise that his own shiny black feathers are strong, light, and best for him. Let's learn the joy of <strong>self-acceptance</strong>!</p>
        <ul>
          <li>Understand the story's moral: <em>Be proud of who you are!</em></li>
          <li>Compare birds and their features (feathers, beaks, colours, calls).</li>
          <li>Practice rhyming pairs and past-tense verbs.</li>
        </ul>

        <h2>2. Story Summary & Moral</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Black Feathers Are Wonderful Too!</span>
          <p>The crow saw a gorgeous peacock dancing and felt sad about his plain black feathers. He collected fallen peacock feathers and stuck them on his tail! But when he tried to walk and fly, the heavy feathers got in his way and the other birds laughed. Taking them off, the crow saw that his own sleek black feathers let him soar high in the sky—and he loved himself again!</p>
        </div>

        <h2>3. Bird Features & Vocabulary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Bird</th>
              <th>Feather Colour</th>
              <th>Sound / Call</th>
              <th>Special Feature</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Crow</strong></td><td>Shiny black</td><td><em>Caw-caw</em></td><td>Clever, strong flier</td></tr>
            <tr><td><strong>Peacock</strong></td><td>Blue, green &amp; gold</td><td><em>Mew / Scream</em></td><td>Dances with wide fan tail; India's National Bird</td></tr>
            <tr><td><strong>Parrot</strong></td><td>Bright green</td><td><em>Squawk / Mimics words</em></td><td>Curved red beak</td></tr>
            <tr><td><strong>Pigeon / Dove</strong></td><td>Grey or white</td><td><em>Coo-coo</em></td><td>Gentle bird</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Comprehension Check</span>
          <p><strong>Question:</strong> Why did the crow take off the peacock feathers at the end?</p>
          <p><strong>Answer:</strong> They felt heavy and awkward, and he realised his own sleek black feathers suited him best and helped him fly freely!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Opposites</span>
          <p><strong>Question:</strong> Write opposites for: <em>black, heavy, sad, beautiful</em>.</p>
          <p><strong>Answer:</strong> black &harr; <strong>white</strong> | heavy &harr; <strong>light</strong> | sad &harr; <strong>happy</strong> | beautiful &harr; <strong>ugly</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Rhyming Words</span>
          <p><strong>Question:</strong> Find rhymes for <em>crow</em> and <em>black</em>.</p>
          <p><strong>Answer:</strong> crow &harr; <strong>grow, blow, slow</strong> | black &harr; <strong>back, track, pack</strong>.</p>
        </div>

        <h2>5. Moral & Character Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Golden Thought</span>
          <p>Every person and every creature is special in their own way. Never feel jealous of others—celebrate your own talents!</p>
        </div>
      `,
      questions: [
        {
          text: "Whose colourful feathers did the crow wish to have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A duck's" },
            { id: "b", text: "A peacock's" },
            { id: "c", text: "An owl's" },
            { id: "d", text: "A sparrow's" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The crow admired the bright blue-green feathers of a peacock.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the main lesson (moral) of 'The Crow'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Always copy others." },
            { id: "b", text: "Be happy and proud of who you are." },
            { id: "c", text: "Never learn to fly." },
            { id: "d", text: "Only colourful birds are smart." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The story teaches self-acceptance: our own gifts and natural qualities are best for us.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A crow makes a 'caw-caw' sound.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Crows call out with a loud 'caw-caw'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true facts about birds in this lesson:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The crow has black feathers." },
            { id: "b", text: "The peacock is India's national bird." },
            { id: "c", text: "Birds use feathers and wings to fly." },
            { id: "d", text: "Peacock feathers made the crow fly twice as fast." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Crows have black feathers, the peacock is India's national bird, and wings/feathers help birds fly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did the other birds laugh at the crow when he stuck peacock feathers onto his tail?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He sang a funny song" },
            { id: "b", text: "The heavy feathers got in his way when he tried to walk and fly" },
            { id: "c", text: "He dropped an apple" },
            { id: "d", text: "He wore a red helmet" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The peacock feathers were too heavy and awkward for the crow, making it hard for him to walk and fly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word is the OPPOSITE of 'heavy'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "sad" },
            { id: "b", text: "light" },
            { id: "c", text: "black" },
            { id: "d", text: "wide" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The opposite of 'heavy' is 'light'—the crow's own feathers were light and great for flying.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which bird has bright green feathers, a curved red beak, and can mimic human words?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Crow" },
            { id: "b", text: "Pigeon" },
            { id: "c", text: "Parrot" },
            { id: "d", text: "Peacock" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A parrot has bright green feathers, a curved red beak, and is famous for mimicking words.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "At the end of the story, the crow took off the peacock feathers and loved his own sleek black feathers again.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! The crow realised his own black feathers helped him soar high in the sky and accepted himself happily.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL words that rhyme with 'crow':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "grow" },
            { id: "b", text: "blow" },
            { id: "c", text: "slow" },
            { id: "d", text: "black" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Grow, blow, and slow end with the same '-ow' sound as 'crow'. 'Black' rhymes with 'back' or 'pack'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Smart Monkey",
      description:
        "Unit 4 — Story of Anju and Farida's picnic, a clever monkey who returns their bag for a banana, and keeping public places clean.",
      htmlContent: `
        <h2>1. Learning Objectives & Picnic in the Park</h2>
        <p><strong>Anju</strong> and <strong>Farida</strong> went to the market, bought tasty snacks, and sat down in a park for a picnic! Suddenly, a cheeky monkey snatched Farida's bag and climbed up a tree! How did Anju get the bag back? By offering the monkey a sweet <strong>banana</strong>—and notice how the monkey even threw the banana peel into a <strong>dustbin</strong>!</p>
        <ul>
          <li>Understand story events and clever problem-solving.</li>
          <li>Practice using <strong>a / an / the</strong> and past-tense action words (<em>went, sat, climbed, threw</em>).</li>
          <li>Learn why throwing litter in a <strong>dustbin</strong> keeps parks clean for everyone.</li>
        </ul>

        <h2>2. Story Flow & Good Habits</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">A Smart Deal &amp; A Clean Park!</span>
          <ol>
            <li><strong>Problem:</strong> A monkey grabbed Farida's shopping bag and sat high on a branch.</li>
            <li><strong>Smart Idea:</strong> Anju saw a banana in her hand and held it out politely. The monkey loved bananas!</li>
            <li><strong>Happy Exchange:</strong> The monkey dropped the bag safely, took the banana, peeled it, ate it—and dropped the peel straight into the park <strong>dustbin</strong>!</li>
          </ol>
        </div>

        <h2>3. Vocabulary & Past Tense Table</h2>
        <table>
          <thead>
            <tr>
              <th>Present (Today)</th>
              <th>Past (Yesterday)</th>
              <th>Meaning / Story Clue</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Go</td><td><span class="note-formula">Went</span></td><td>Anju and Farida went to the market.</td></tr>
            <tr><td>Buy</td><td><span class="note-formula">Bought</span></td><td>They bought apples, bananas, and groundnuts.</td></tr>
            <tr><td>Climb</td><td><span class="note-formula">Climbed</span></td><td>The monkey climbed up the tree.</td></tr>
            <tr><td>Throw</td><td><span class="note-formula">Threw</span></td><td>The smart monkey threw the peel in the dustbin!</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Why Was the Monkey Called "Smart"?</span>
          <p><strong>Question:</strong> Give two reasons why the monkey in the story is called smart.</p>
          <p><strong>Answer:</strong> 1. He traded the bag for his favourite banana. 2. He threw the banana peel neatly into the <strong>dustbin</strong> instead of littering the park!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Choosing Present vs Past</span>
          <p><strong>Question:</strong> Yesterday, Anju ______ (go / went) to the park and ______ (eat / ate) peanuts.</p>
          <p><strong>Answer:</strong> Yesterday, Anju <strong>went</strong> to the park and <strong>ate</strong> peanuts.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Cleanliness Rule</span>
          <p><strong>Question:</strong> If you finish a banana or biscuit wrapper at a picnic and there is no dustbin right next to you, what should you do?</p>
          <p><strong>Answer:</strong> Keep the peel/wrapper in a small bag until you find a <strong>dustbin</strong>—never throw it on the grass or road!</p>
        </div>

        <h2>5. Safety & Cleanliness Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Swachh Park Pledge!</span>
          <p>Throwing banana peels on a footpath can make someone slip and fall! Always drop peels and wrappers into a dustbin.</p>
        </div>
      `,
      questions: [
        {
          text: "What fruit did Anju offer the monkey to get Farida's bag back?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A watermelon" },
            { id: "b", text: "A banana" },
            { id: "c", text: "A lemon" },
            { id: "d", text: "A coconut" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Anju held out a banana, and the monkey dropped the bag to take the banana.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What smart and clean habit did the monkey show after eating the banana?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He threw the peel into the dustbin." },
            { id: "b", text: "He threw the peel on a slide." },
            { id: "c", text: "He hid the peel in a shoe." },
            { id: "d", text: "He threw it into a pond." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The smart monkey put the banana peel neatly inside the dustbin!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The past tense of 'go' is 'went'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Go' (present) changes to 'went' (past), e.g., 'Yesterday we went to the park.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL good habits to follow during a picnic in a park:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Throw wrappers and peels in the dustbin" },
            { id: "b", text: "Share snacks kindly with friends" },
            { id: "c", text: "Wash hands before eating" },
            { id: "d", text: "Pluck all flowers from the garden" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Using dustbins, sharing snacks, and washing hands are great picnic habits. Never pluck garden flowers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Whose shopping bag did the cheeky monkey snatch and carry up a tree?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Onshangla's bag" },
            { id: "b", text: "Farida's bag" },
            { id: "c", text: "Ravi's schoolbag" },
            { id: "d", text: "Baba's bag" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When Anju and Farida sat down in the park, the monkey snatched Farida's bag and climbed a tree.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct past-tense word: 'Yesterday, Anju and Farida ______ apples, bananas, and groundnuts at the market.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "buy" },
            { id: "b", text: "bought" },
            { id: "c", text: "buys" },
            { id: "d", text: "buying" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Yesterday' shows past time, and the past tense of 'buy' is 'bought'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If you finish a banana in a park and cannot see a dustbin nearby, what is the cleanest and safest thing to do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Drop the peel on the footpath" },
            { id: "b", text: "Hide the peel under a bench" },
            { id: "c", text: "Keep the peel in a small bag until you find a dustbin" },
            { id: "d", text: "Throw the peel into the grass" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Banana peels on paths can make someone slip and fall, so we should keep litter in a bag until we reach a dustbin.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The past tense of the action word 'throw' is 'threw'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Today we throw; yesterday the smart monkey threw the peel into the dustbin.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL pairs that correctly match a Present Tense verb to its Past Tense verb:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "go — went" },
            { id: "b", text: "climb — climbed" },
            { id: "c", text: "buy — bought" },
            { id: "d", text: "eat — eated" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Go -> went, climb -> climbed, and buy -> bought are correct. The past tense of 'eat' is 'ate', not 'eated'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Little Drops of Water",
      description:
        "Unit 5 — Classic poem showing how tiny drops of water make the mighty ocean and small acts of kindness make our world peaceful.",
      htmlContent: `
        <h2>1. Learning Objectives & Power of Small Things</h2>
        <p>Can one tiny drop of water fill a bucket? No! But millions of tiny raindrops together fill mighty rivers and huge oceans! In <strong>Little Drops of Water</strong>, we learn that <strong>small daily good deeds</strong>—a kind word, helping a friend, saving a coin, reading one page a day—add up to something wonderful!</p>
        <ul>
          <li>Recite the poem and explain its big message.</li>
          <li>Learn opposites: <em>little / mighty, drops / ocean, grains / land</em>.</li>
          <li>Practice using <strong>of</strong> phrases (<span class="note-formula">drops of water</span>, <span class="note-formula">grains of sand</span>).</li>
        </ul>

        <h2>2. Poem Meaning — Little Things Build Big Worlds!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Lines &amp; Message</span>
          <p><em>"Little drops of water, little grains of sand,<br/>
          Make the mighty ocean and the pleasant land.<br/>
          Little deeds of kindness, little words of love,<br/>
          Make our earth an Eden, like the heaven above."</em></p>
          <ul>
            <li>Tiny <strong>water drops</strong> &rarr; Mighty <strong>ocean</strong></li>
            <li>Tiny <strong>grains of sand</strong> &rarr; Pleasant <strong>land / beaches</strong></li>
            <li>Little <strong>deeds of kindness</strong> &amp; <strong>words of love</strong> &rarr; Happy, peaceful <strong>Earth</strong>!</li>
          </ul>
        </div>

        <h2>3. Vocabulary & Word-Pair Table</h2>
        <table>
          <thead>
            <tr>
              <th>Poem Word</th>
              <th>Simple Meaning</th>
              <th>Partner / Opposite</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Mighty</strong></td><td>Huge, very powerful</td><td>Tiny / Weak</td></tr>
            <tr><td><strong>Ocean</strong></td><td>Vast body of salty water</td><td>Drop / Puddle</td></tr>
            <tr><td><strong>Pleasant</strong></td><td>Nice, cheerful, enjoyable</td><td>Unpleasant</td></tr>
            <tr><td><strong>Deeds</strong></td><td>Actions, things we do</td><td>Kind deeds = helpful actions</td></tr>
            <tr><td><strong>Grains</strong></td><td>Tiny specks (of sand or rice)</td><td>Desert / Beach</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Matching Small to Big</span>
          <p><strong>Question:</strong> Complete these poem pairs:<br/>
          (a) Little drops of water make the ______.<br/>
          (b) Little grains of sand make the ______.</p>
          <p><strong>Answer:</strong> (a) <strong>mighty ocean</strong>; (b) <strong>pleasant land</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Little Deeds of Kindness</span>
          <p><strong>Question:</strong> Name three "little deeds of kindness" a Class 2 student can do today!</p>
          <p><strong>Answer:</strong><br/>
          1. Sharing an eraser or pencil with a classmate.<br/>
          2. Saying "Thank you" and "Sorry" politely.<br/>
          3. Putting water in a bowl for thirsty birds.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Rhyming Pairs</span>
          <p><strong>Question:</strong> Find rhymes for <em>sand</em> and <em>love</em> from the poem.</p>
          <p><strong>Answer:</strong> sand &harr; <strong>land</strong> | love &harr; <strong>above</strong>.</p>
        </div>

        <h2>5. Moral & Daily Habit Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Think You Are "Too Small" to Help!</span>
          <p>Even saving 1 mug of water a day or picking up 1 wrapper keeps our planet cleaner. Small good habits done every day make you a superhero!</p>
        </div>
      `,
      questions: [
        {
          text: "According to the poem, what do little drops of water join together to make?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A desert" },
            { id: "b", text: "The mighty ocean" },
            { id: "c", text: "A mountain" },
            { id: "d", text: "A forest" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem teaches that little drops of water make the mighty ocean.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the word 'mighty' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Very tiny" },
            { id: "b", text: "Very huge and powerful" },
            { id: "c", text: "Very quiet" },
            { id: "d", text: "Very dry" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Mighty' means very strong, huge, and powerful (like a mighty ocean).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Little deeds of kindness and words of love make our world happy and peaceful.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Small acts of kindness every day build a caring, peaceful world.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL rhyming pairs from the poem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "sand — land" },
            { id: "b", text: "love — above" },
            { id: "c", text: "water — ocean" },
            { id: "d", text: "kindness — sweet" },
          ],
          correctAnswers: ["a", "b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'sand/land' and 'love/above' rhyme. 'water/ocean' and 'kindness/sweet' do not rhyme.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to the poem, what do 'little grains of sand' join together to make?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The pleasant land" },
            { id: "b", text: "A rainy cloud" },
            { id: "c", text: "A busy road" },
            { id: "d", text: "A wooden bridge" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The poem says: 'Little drops of water, little grains of sand, / Make the mighty ocean and the pleasant land.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word in the poem is the OPPOSITE of 'unpleasant' and means 'nice, cheerful, and enjoyable'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "tiny" },
            { id: "b", text: "pleasant" },
            { id: "c", text: "salty" },
            { id: "d", text: "weak" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Pleasant' means nice, cheerful, and enjoyable; its opposite is 'unpleasant'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which action is an example of a 'little deed of kindness' a Class 2 student can do every day?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Leaving taps running after washing hands" },
            { id: "b", text: "Sharing an eraser with a classmate and putting water in a bowl for thirsty birds" },
            { id: "c", text: "Tearing pages from a notebook" },
            { id: "d", text: "Shouting when waiting in line" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Small, caring acts like sharing stationery and giving water to birds are true 'little deeds of kindness'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the poem, the word 'Eden' is used to describe a happy, peaceful, heaven-like Earth.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Little deeds of kindness and words of love make our Earth an Eden, like the heaven above.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL phrases from the poem that show how small things build a wonderful world:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Little drops of water" },
            { id: "b", text: "Little grains of sand" },
            { id: "c", text: "Little deeds of kindness" },
            { id: "d", text: "Little piles of plastic litter" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "The poem celebrates little drops of water, little grains of sand, and little deeds of kindness (plus little words of love).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "We are all Indians",
      description:
        "Unit 5 — Celebrating India's unity in diversity: children from Assam, Punjab, Gujarat, Kerala, Manipur, and Kashmir sharing languages, foods, dances, and friendship.",
      htmlContent: `
        <h2>1. Learning Objectives & Many States, One Home!</h2>
        <p>India is a vast, colourful country with 28 states and 8 union territories! From snowy northern hills to sunny southern beaches, people speak different languages, wear colourful dresses, dance different folk dances, and cook yummy regional foods—yet we are all proud <strong>Indians</strong> living together as one big family!</p>
        <ul>
          <li>Appreciate India's <strong>Unity in Diversity</strong>.</li>
          <li>Learn about Indian states, languages, traditional foods, and art forms.</li>
          <li>Use <strong>I am from...</strong> and <strong>I speak...</strong> sentences politely.</li>
        </ul>

        <h2>2. Meet Children Across India Table</h2>
        <table>
          <thead>
            <tr>
              <th>State / Region</th>
              <th>Language(s)</th>
              <th>Famous Food / Art / Festival</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Punjab</strong></td><td>Punjabi</td><td>Makki ki roti &amp; sarson saag; Bhangra dance</td></tr>
            <tr><td><strong>Gujarat</strong></td><td>Gujarati</td><td>Dhokla, thepla; Garba &amp; Dandiya</td></tr>
            <tr><td><strong>Assam</strong></td><td>Assamese</td><td>Pitha; Bihu festival &amp; dance</td></tr>
            <tr><td><strong>Kerala</strong></td><td>Malayalam</td><td>Idiyappam, appam, sadhya; Onam boat race</td></tr>
            <tr><td><strong>Maharashtra</strong></td><td>Marathi</td><td>Puran poli, modak; Ganeshotsav</td></tr>
            <tr><td><strong>West Bengal</strong></td><td>Bengali</td><td>Rosogolla, sandesh; Durga Puja</td></tr>
          </tbody>
        </table>

        <h2>3. Unity in Diversity</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Different Outside, One Family Inside!</span>
          <p>Just as a garden looks loveliest when red roses, yellow marigolds, and white jasmines bloom together, India shines brightest because people of every state, language, and culture respect and celebrate with one another!</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Matching State &amp; Language</span>
          <p><strong>Question:</strong> Match the state to its language: <em>Gujarat, Punjab, Kerala</em> with <em>Malayalam, Gujarati, Punjabi</em>.</p>
          <p><strong>Answer:</strong> Gujarat &rarr; <strong>Gujarati</strong> | Punjab &rarr; <strong>Punjabi</strong> | Kerala &rarr; <strong>Malayalam</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Making Sentences About Yourself</span>
          <p><strong>Question:</strong> Complete these lines about yourself:<br/>
          <em>"My name is ______. I live in ______. We celebrate ______ together."</em></p>
          <p><strong>Answer:</strong> Sample: <em>"My name is <strong>Riya</strong>. I live in <strong>India</strong>. We celebrate <strong>Diwali, Eid, Christmas, and Onam</strong> together."</em></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Being Welcoming to New Friends</span>
          <p><strong>Question:</strong> A new student from another state joins your class and speaks a different language at home. How should you welcome them?</p>
          <p><strong>Answer:</strong> Smile, include them in games at recess, learn a friendly greeting in their language (like <em>Vanakkam</em> or <em>Nomoshkar</em>), and share kindness!</p>
        </div>

        <h2>5. Values & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">National Unity Reminder</span>
          <p>Remember India's National Flag (<strong>Tiranga</strong>), National Anthem (<strong>Jana Gana Mana</strong>), and that every state's culture makes India proud!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "We are all Indians — States, Languages & Festivals Sheet",
          description: "Quick revision chart of Indian states, languages, and festivals.",
          htmlContent: `
            <h2>Unity in Diversity Quick Chart</h2>
            <ul>
              <li><strong>Assam:</strong> Assamese &bull; Bihu</li>
              <li><strong>Punjab:</strong> Punjabi &bull; Bhangra / Baisakhi</li>
              <li><strong>Gujarat:</strong> Gujarati &bull; Garba</li>
              <li><strong>Kerala:</strong> Malayalam &bull; Onam</li>
              <li><strong>Maharashtra:</strong> Marathi &bull; Ganeshotsav</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What does 'Unity in Diversity' mean in 'We are all Indians'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Everyone must eat the exact same food." },
            { id: "b", text: "People with different languages and cultures live together in harmony as one nation." },
            { id: "c", text: "Only one state has festivals." },
            { id: "d", text: "Friends cannot speak different languages." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Unity in Diversity means we celebrate our different languages, dresses, and foods while standing united as Indians.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Bihu is a joyful harvest festival and folk dance of which Indian state?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Assam" },
            { id: "b", text: "Gujarat" },
            { id: "c", text: "Kerala" },
            { id: "d", text: "Rajasthan" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Bihu is celebrated warmly across Assam with folk dances and pitha sweets.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "People in different states of India speak different languages and celebrate many festivals.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "India is rich with many languages, cuisines, folk dances, and colourful festivals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct state-to-language pairs:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Punjab — Punjabi" },
            { id: "b", text: "Maharashtra — Marathi" },
            { id: "c", text: "Gujarat — Gujarati" },
            { id: "d", text: "Kerala — French" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Punjab speaks Punjabi, Maharashtra speaks Marathi, and Gujarat speaks Gujarati. Kerala's language is Malayalam.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Garba and Dandiya are colourful folk dances from which Indian state?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Punjab" },
            { id: "b", text: "Gujarat" },
            { id: "c", text: "Assam" },
            { id: "d", text: "Kerala" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Garba and Dandiya are famous folk dances of Gujarat, along with tasty snacks like dhokla and thepla.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which joyful festival of Kerala features snake-boat races and a traditional sadhya feast?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bihu" },
            { id: "b", text: "Onam" },
            { id: "c", text: "Bhangra" },
            { id: "d", text: "Garba" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Onam is a famous festival of Kerala celebrated with boat races and a feast called sadhya.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A new classmate from West Bengal joins your school. Which friendly greeting and famous sweet belong to their culture?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nomoshkar and Rosogolla" },
            { id: "b", text: "Bhangra and Dhokla" },
            { id: "c", text: "Garba and Appam" },
            { id: "d", text: "Pitha and Modak" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In West Bengal, people greet warmly with 'Nomoshkar' and enjoy sweets like Rosogolla and Sandesh during Durga Puja.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "India's National Flag is called the Tiranga, and our National Anthem is 'Jana Gana Mana'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! The Tiranga and Jana Gana Mana are proud symbols uniting all Indians across every state.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL pairs that correctly match an Indian state to its famous food or festival:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Punjab — Makki ki roti & Bhangra" },
            { id: "b", text: "Maharashtra — Modak & Ganeshotsav" },
            { id: "c", text: "Assam — Pitha & Bihu" },
            { id: "d", text: "Gujarat — Onam boat race" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Punjab (Bhangra), Maharashtra (Modak/Ganeshotsav), and Assam (Pitha/Bihu) match correctly. Onam boat races are celebrated in Kerala.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
