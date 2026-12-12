import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS1_EVS: SeedSubjectSpec = {
  name: "EVS",
  description:
    "Our World & Surroundings (Class 1 EVS) — Discovering my body, hygiene, healthy food, water, clothes, family, plants, animals, transport, and the sky.",
  books: [
    {
      title: "Class 1 Our World & Surroundings — Complete EVS Activity & Habits Guide",
      author: "EduPulse Primary EVS Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete Class 1 EVS reference guide covering all 10 chapters with sense organs, hygiene checklists, food & water rules, plant & animal tables, transport, and sky observations.",
      fileName: "class1-evs-our-world-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Myself, Health, Food, Water & Clothes (Ch. 1 - 5)",
          lines: [
            "1. Our Body: Head, eyes, ears, nose, mouth, hands, legs; 5 Sense Organs (Eyes-see, Ears-hear, Nose-smell, Tongue-taste, Skin-feel).",
            "2. Care of Body Parts: Brush teeth twice daily, bathe every day, trim nails, wash hands before eating, sleep 9-10 hours.",
            "3. Our Food: Energy-giving foods (rice, roti), body-building (dal, milk), protective (fruits, vegetables); never waste food.",
            "4. Water: Uses (drinking, cooking, bathing, watering plants); sources (rain, river, well, tap); save every drop.",
            "5. Our Clothes: Cotton in summer (cool), woollen in winter (warm), raincoat/gumboots in monsoon; clean uniform.",
          ],
        },
        {
          heading: "Part II: Family, Nature, Transport & Sky (Ch. 6 - 10)",
          lines: [
            "6. My Family: Small (nuclear) and large (joint) families; helping elders, sharing chores, celebrating festivals.",
            "7. Plants around Us: Parts of a plant (root, stem, leaf, flower, fruit); trees, shrubs, herbs, climbers; plants need air, water, sunlight.",
            "8. Animals around Us: Domestic/pet animals (cow, dog, cat), wild animals (lion, tiger, elephant), birds, insects, water animals.",
            "9. Means of Transport: Land (bicycle, bus, train), Water (boat, ship), Air (aeroplane, helicopter); road safety rules.",
            "10. The Sky Around Us: Sun (daytime heat & light), Moon & Stars (night), Clouds & Rain, Rainbow (7 colours).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 1 EVS — Unit Test 1 (Body, Health, Food, Water & Clothes)",
      description:
        "Covers Chapters 1 to 5: Our Body, Care of Body Parts, Our Food, Water, and Our Clothes.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Our Body",
        "Care of Body Parts",
        "Our Food",
        "Water",
        "Our Clothes",
      ],
    },
    {
      title: "Class 1 EVS — Unit Test 2 (Family, Plants, Animals, Transport & Sky)",
      description:
        "Covers Chapters 6 to 10: My Family, Plants around Us, Animals around Us, Means of Transport, and The Sky Around Us.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "My Family",
        "Plants around Us",
        "Animals around Us",
        "Means of Transport",
        "The Sky Around Us",
      ],
    },
  ],
  chapters: [
    {
      title: "Our Body",
      description:
        "Ch. 1 — Exploring external body parts, what each part helps us do, and the five wonderful sense organs.",
      htmlContent: `
        <h2>1. Learning Objectives & Knowing Our Body</h2>
        <p>Our body is like an amazing living machine! Every part has a special name and a special job. In <strong>Our Body</strong>, we learn the names of our body parts and meet our <strong>5 Sense Organs</strong> that help us know the world around us.</p>
        <ul>
          <li>Identify body parts: head, hair, eyes, ears, nose, mouth, neck, shoulders, arms, hands, fingers, legs, knees, feet, and toes.</li>
          <li>Name the <strong>5 Sense Organs</strong> and what each one senses.</li>
        </ul>

        <h2>2. The Five Sense Organs Table</h2>
        <table>
          <thead>
            <tr>
              <th>Sense Organ</th>
              <th>Sense / Job</th>
              <th>What It Helps Us Notice</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Eyes</strong> (2)</td><td>Sight (Seeing)</td><td>Colours, shapes, reading books, rainbows</td></tr>
            <tr><td><strong>Ears</strong> (2)</td><td>Hearing</td><td>Music, birds chirping, teacher's voice</td></tr>
            <tr><td><strong>Nose</strong> (1)</td><td>Smell</td><td>Sweet rose, tasty food aroma, fresh air</td></tr>
            <tr><td><strong>Tongue</strong> (1)</td><td>Taste</td><td>Sweet mango, sour lemon, salty snacks</td></tr>
            <tr><td><strong>Skin</strong> (All over body)</td><td>Touch / Feel</td><td>Hot tea, cold ice, soft cotton, rough stone</td></tr>
          </tbody>
        </table>

        <h2>3. Hands & Legs Team Up!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Parts and Actions</span>
          <ul>
            <li><strong>Hands &amp; Fingers:</strong> Writing, drawing, holding a spoon, clapping, waving.</li>
            <li><strong>Legs &amp; Feet:</strong> Walking, running, jumping, kicking a ball, cycling.</li>
            <li><strong>Teeth &amp; Mouth:</strong> Chewing food properly and speaking clearly.</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Guess the Sense Organ</span>
          <p><strong>Question:</strong> You close your eyes and know right away that a slice of lemon is sour and an ice cube is cold. Which two sense organs helped you?</p>
          <p><strong>Answer:</strong> Your <strong>tongue</strong> tasted that the lemon is sour, and your <strong>skin</strong> (on your fingers) felt that the ice cube is cold!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Counting Fingers and Toes</span>
          <p><strong>Question:</strong> How many fingers do we have on both hands together, and how many toes on both feet?</p>
          <p><strong>Answer:</strong> 5 + 5 = <strong>10 fingers</strong> (including thumbs) on two hands, and 5 + 5 = <strong>10 toes</strong> on two feet.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Choosing the Right Body Part</span>
          <p><strong>Question:</strong> Which sense organ warns us if milk is too hot before we drink it, or helps us hear a school bell?</p>
          <p><strong>Answer:</strong> Our <strong>skin</strong> (touch) tells us if the cup is hot, and our <strong>ears</strong> hear the school bell.</p>
        </div>

        <h2>5. Common Mistakes & Safety Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Protect Your Sense Organs!</span>
          <ul>
            <li><strong>Skin</strong> is also a sense organ—not just eyes, ears, nose, and tongue!</li>
            <li>Never put sharp pencils or fingers inside your ears, nose, or eyes.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Our Body — 5 Sense Organs Quick Chart",
          description: "Quick memory sheet for the 5 sense organs and their senses.",
          htmlContent: `
            <h2>5 Sense Organs Summary</h2>
            <p><span class="note-formula">Eyes = See</span> | <span class="note-formula">Ears = Hear</span> | <span class="note-formula">Nose = Smell</span> | <span class="note-formula">Tongue = Taste</span> | <span class="note-formula">Skin = Feel</span></p>
          `,
        },
      ],
      questions: [
        {
          text: "How many sense organs do we have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Three" },
            { id: "b", text: "Four" },
            { id: "c", text: "Five" },
            { id: "d", text: "Seven" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We have 5 sense organs: eyes, ears, nose, tongue, and skin.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sense organ tells us whether a gulab jamun is sweet or a lemon is sour?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ears" },
            { id: "b", text: "Tongue" },
            { id: "c", text: "Nose" },
            { id: "d", text: "Skin" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The tongue has taste buds that help us taste sweet, sour, salty, and bitter foods.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Our skin helps us feel if something is hot, cold, soft, or rough.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Skin is our sense organ of touch and covers our entire body.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL that are part of our 5 sense organs:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Eyes" },
            { id: "b", text: "Nose" },
            { id: "c", text: "Knees" },
            { id: "d", text: "Ears" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Eyes, nose, and ears are sense organs. Knees help us bend our legs, not sense the world.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many fingers (including thumbs) do we have on both hands altogether?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "10" },
            { id: "c", text: "8" },
            { id: "d", text: "20" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "We have 5 fingers on one hand and 5 fingers on the other hand, so 5 + 5 = 10 fingers altogether.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sense organ helps us hear the school bell ring and birds chirping outside?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ears" },
            { id: "b", text: "Tongue" },
            { id: "c", text: "Eyes" },
            { id: "d", text: "Nose" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Our two ears are our sense organs of hearing and help us listen to bells, music, and voices.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Riya closes her eyes and touches a cold ice cube, then smells a sweet rose. Which TWO sense organs did she use?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Skin and Nose" },
            { id: "b", text: "Eyes and Ears" },
            { id: "c", text: "Tongue and Ears" },
            { id: "d", text: "Nose and Tongue" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Her skin felt that the ice cube was cold (touch), and her nose smelled the sweet rose (smell).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Our teeth and mouth help us chew food properly and speak clearly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Teeth chew food into tiny pieces and our mouth and tongue help us speak clearly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL actions that we do mostly with our LEGS and FEET:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Running in a park" },
            { id: "b", text: "Kicking a football" },
            { id: "c", text: "Jumping over a puddle" },
            { id: "d", text: "Writing with a pencil" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Running, kicking, and jumping are done using our legs and feet, while writing is done with our hands and fingers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Care of Body Parts",
      description:
        "Ch. 2 — Daily personal hygiene habits, brushing, bathing, handwashing, trimming nails, and keeping germs away.",
      htmlContent: `
        <h2>1. Learning Objectives & Cleanliness Is Health</h2>
        <p>Keeping our body clean chases away tiny invisible <strong>germs</strong> that can make us fall sick! In <strong>Care of Body Parts</strong>, we build joyful daily hygiene habits that keep us fresh, bright, and strong.</p>
        <ul>
          <li>Follow morning and night cleanliness routines.</li>
          <li>Use the right cleaning items: toothbrush, soap, clean towel, comb, and nail cutter.</li>
          <li>Remember when to wash hands with soap and water.</li>
        </ul>

        <h2>2. Good Daily Hygiene Habits Table</h2>
        <table>
          <thead>
            <tr>
              <th>Body Part</th>
              <th>How to Care for It</th>
              <th>What We Use</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Teeth &amp; Mouth</strong></td><td>Brush twice daily (morning &amp; night); rinse mouth after eating</td><td>Soft toothbrush &amp; toothpaste</td></tr>
            <tr><td><strong>Skin &amp; Body</strong></td><td>Bathe every day and wear fresh, clean clothes</td><td>Soap, clean water, clean towel</td></tr>
            <tr><td><strong>Hands</strong></td><td>Wash before meals, after using the toilet, and after play</td><td>Soap and running water (20 sec)</td></tr>
            <tr><td><strong>Nails</strong></td><td>Keep nails short and clean; never bite nails</td><td>Nail cutter (with an elder's help)</td></tr>
            <tr><td><strong>Hair</strong></td><td>Wash regularly and comb neatly</td><td>Shampoo / oil and clean comb</td></tr>
            <tr><td><strong>Eyes &amp; Ears</strong></td><td>Wash eyes gently with clean water; never read in dim light</td><td>Clean soft cloth / water</td></tr>
          </tbody>
        </table>

        <h2>3. Five Magic Times to Wash Hands</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Wash Hands With Soap...</span>
          <ol>
            <li><strong>Before</strong> eating breakfast, lunch, snacks, or dinner.</li>
            <li><strong>After</strong> using the toilet.</li>
            <li><strong>After</strong> playing outdoors or touching pets.</li>
            <li><strong>After</strong> coughing, sneezing, or blowing your nose.</li>
            <li><strong>When</strong> you come home from school or the market.</li>
          </ol>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Healthy Teeth</span>
          <p><strong>Question:</strong> Aarav loves eating sweets at night, and sometimes forgets to brush before sleeping. What could happen to his teeth?</p>
          <p><strong>Answer:</strong> Tiny germs in food stuck on his teeth can cause <strong>toothache and cavities</strong>! So he must always brush his teeth before going to bed.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Trimming Long Nails</span>
          <p><strong>Question:</strong> Why should we keep our fingernails trimmed short and clean?</p>
          <p><strong>Answer:</strong> Dirt and germs hide under long nails and can enter our stomach when we eat food with our hands.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Coughing &amp; Sneezing Etiquette</span>
          <p><strong>Question:</strong> What should you do if you feel a sneeze coming in the classroom?</p>
          <p><strong>Answer:</strong> Cover your mouth and nose with a <strong>clean handkerchief, tissue, or your bent elbow</strong> so germs do not spread to friends, then wash your hands!</p>
        </div>

        <h2>5. Common Mistakes & Good Habit Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Do These!</span>
          <ul>
            <li>Never share your personal <strong>toothbrush, comb, or handkerchief</strong> with others.</li>
            <li>Never bite your nails or rub your eyes with dirty hands.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "How many times should we brush our teeth every day?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Once a week" },
            { id: "b", text: "Twice a day (morning and night)" },
            { id: "c", text: "Once a month" },
            { id: "d", text: "Only on Sundays" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Brushing twice a day—after waking up and before sleeping—keeps teeth clean and cavity-free.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What should we use to keep our nails short so dirt does not hide under them?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Our teeth" },
            { id: "b", text: "A nail cutter (with an elder's help)" },
            { id: "c", text: "A sharp stone" },
            { id: "d", text: "A pencil" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Nails should be trimmed neatly using a nail cutter with an adult's help, never bitten with teeth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "We should wash our hands with soap after using the toilet and before eating food.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Washing hands with soap removes harmful germs and keeps us healthy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL good personal hygiene habits:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Taking a bath every day" },
            { id: "b", text: "Covering mouth with a tissue when sneezing" },
            { id: "c", text: "Biting fingernails" },
            { id: "d", text: "Wearing clean clothes" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Daily bathing, covering sneezes, and wearing clean clothes are good habits. Biting nails spreads germs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which items should we use to wash our hands properly for 20 seconds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Soap and clean running water" },
            { id: "b", text: "Only dry mud" },
            { id: "c", text: "Toothpaste and a comb" },
            { id: "d", text: "Paper glue" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Washing hands with soap and clean running water removes tiny invisible germs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is reading a storybook in very dim, dark light harmful for us?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It strains and hurts our eyes" },
            { id: "b", text: "It makes our nails grow longer" },
            { id: "c", text: "It causes cavities in teeth" },
            { id: "d", text: "It tangles our hair" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Reading in bright, comfortable light protects our eyes from strain.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aarav eats sweet laddoos before bed and sleeps without brushing his teeth. What can happen over time?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Germs on the stuck sugar can cause cavities and toothache" },
            { id: "b", text: "His teeth will become extra shiny" },
            { id: "c", text: "His hair will get combed automatically" },
            { id: "d", text: "His fingernails will stay clean" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sweet food stuck on teeth feeds germs that harm teeth and cause cavities and pain—that is why brushing at night is essential!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "We should wash our hair regularly and comb it neatly with a clean comb.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Washing and combing hair keeps our scalp clean, neat, and free from dust.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL magic times when you MUST wash your hands with soap and water:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Before eating breakfast or lunch" },
            { id: "b", text: "After playing outdoors or touching pets" },
            { id: "c", text: "After coughing or sneezing" },
            { id: "d", text: "Only once a month" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Always wash hands before eating, after outdoor play/touching pets, and after coughing or sneezing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Our Food",
      description:
        "Ch. 3 — Why we need food, sources of food (plants & animals), balanced healthy meals, and good eating habits.",
      htmlContent: `
        <h2>1. Learning Objectives & Why We Need Food</h2>
        <p>Every living thing needs <strong>food</strong> to stay alive! Healthy food gives us <strong>energy</strong> to run and study, helps our body <strong>grow tall and strong</strong>, and <strong>protects</strong> us from falling ill.</p>
        <ul>
          <li>Know where our food comes from: <strong>Plants</strong> vs <strong>Animals</strong>.</li>
          <li>Sort foods into energy-giving, body-building, and protective foods.</li>
          <li>Practice good eating manners and avoid wasting food.</li>
        </ul>

        <h2>2. Where Does Our Food Come From?</h2>
        <table>
          <thead>
            <tr>
              <th>Food Source</th>
              <th>What We Get</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>From Plants</strong></td><td>Fruits, vegetables, grains, pulses, nuts</td><td>Mango, spinach, rice, wheat, rajma, almonds</td></tr>
            <tr><td><strong>From Animals</strong></td><td>Milk, curd, butter, paneer, eggs, honey</td><td>Cow/buffalo milk, honey from bees</td></tr>
          </tbody>
        </table>

        <h2>3. The Three Food Helpers</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">A Balanced Plate Has All Three!</span>
          <ul>
            <li><strong>Energy-Giving Foods:</strong> Rice, wheat roti, potato, jaggery give us energy to play and study.</li>
            <li><strong>Body-Building Foods:</strong> Milk, dal (pulses), paneer, chana, eggs help our muscles and bones grow.</li>
            <li><strong>Protective Foods:</strong> Fresh fruits and green vegetables protect us from colds and diseases!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Sorting Plant &amp; Animal Foods</span>
          <p><strong>Question:</strong> Sort these into <strong>Plant food</strong> or <strong>Animal food</strong>: <em>apple, milk, carrot, honey, wheat roti</em>.</p>
          <p><strong>Answer:</strong><br/>
          &bull; <strong>From Plants:</strong> apple, carrot, wheat roti.<br/>
          &bull; <strong>From Animals:</strong> milk (cow/buffalo), honey (honeybees).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Healthy Drink Choice</span>
          <p><strong>Question:</strong> Which drink is better for growing children every day: <em>a glass of fresh milk / nimbu-pani</em> or <em>a sugary bottle of cola</em>?</p>
          <p><strong>Answer:</strong> <strong>Fresh milk or nimbu-pani</strong>! Milk builds strong bones and teeth, whereas sugary cola has no vitamins and harms teeth.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Good Eating Manners</span>
          <p><strong>Question:</strong> Why should we chew our food slowly and well instead of gulping it down fast?</p>
          <p><strong>Answer:</strong> Chewing food properly makes it easy for our stomach to digest and keeps our tummy happy!</p>
        </div>

        <h2>5. Golden Food Habits & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Healthy Plate Habits</span>
          <ul>
            <li>Eat at fixed meal times—<strong>Breakfast, Lunch, and Dinner</strong>.</li>
            <li>Drink plenty of clean water and wash fruits before eating.</li>
            <li>Always eat clean, freshly cooked covered food; avoid uncovered street food where flies sit.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of these foods comes from ANIMALS?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rice" },
            { id: "b", text: "Milk" },
            { id: "c", text: "Apple" },
            { id: "d", text: "Spinach" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We get milk from cows, buffaloes, and goats. Rice, apples, and spinach come from plants.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do we need fresh fruits and green vegetables every day?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They protect us from falling sick." },
            { id: "b", text: "They spoil our teeth." },
            { id: "c", text: "They are made of plastic." },
            { id: "d", text: "They stop us from sleeping." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Fruits and vegetables are protective foods full of vitamins and minerals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "We should leave food unfinished on our plate and throw it in the bin.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Food is precious! Take only as much as you can eat and never waste food.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL foods that we get from PLANTS:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wheat" },
            { id: "b", text: "Mango" },
            { id: "c", text: "Paneer" },
            { id: "d", text: "Peas" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Wheat, mango, and peas come from plants. Paneer is made from milk (an animal product).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sweet golden food do we get from honeybees?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Honey" },
            { id: "b", text: "Rice" },
            { id: "c", text: "Spinach" },
            { id: "d", text: "Almonds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Honey is an animal-source food made by honeybees from flower nectar.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should we chew our food slowly and properly before swallowing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It helps our stomach digest the food easily" },
            { id: "b", text: "It turns vegetables into cola" },
            { id: "c", text: "It makes us skip breakfast" },
            { id: "d", text: "It keeps our plate dirty" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Chewing well breaks food into small bits so our stomach can digest it smoothly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On Kabir's balanced lunch plate, he has rice (energy-giving) and spinach sabzi (protective). Which food should he add as a BODY-BUILDING food?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dal (pulses) or paneer" },
            { id: "b", text: "Sugary cola" },
            { id: "c", text: "Potato chips" },
            { id: "d", text: "White sugar candy" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Dal (pulses), chana, milk, paneer, and eggs are body-building foods that help muscles and bones grow strong.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Energy-giving foods like rice, wheat roti, and potatoes give us strength to play and study.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Grains like rice and wheat, along with potatoes and jaggery, give our body energy.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL foods that come from ANIMALS:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Milk" },
            { id: "b", text: "Eggs" },
            { id: "c", text: "Butter" },
            { id: "d", text: "Rajma (kidney beans)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Milk, eggs, and butter come from animals; rajma is a pulse that comes from plants.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Water",
      description:
        "Ch. 4 — Uses of water, natural sources of water, clean drinking water, and saving every precious drop.",
      htmlContent: `
        <h2>1. Learning Objectives & Precious Water</h2>
        <p>Take a sip of cool water when you feel thirsty—how refreshing it feels! <strong>Water</strong> is needed by humans, animals, and plants every single day to live. Without water, nothing on Earth can survive.</p>
        <ul>
          <li>List the daily <strong>uses of water</strong> at home and school.</li>
          <li>Name natural and man-made <strong>sources of water</strong>.</li>
          <li>Practice smart ways to keep water clean and <strong>save water</strong>.</li>
        </ul>

        <h2>2. Uses & Sources of Water Table</h2>
        <table>
          <thead>
            <tr>
              <th>Uses of Water</th>
              <th>Sources of Water</th>
              <th>Who Needs Water?</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Drinking &amp; cooking food</td><td><strong>Rain</strong> (main natural source!)</td><td>People (6-8 glasses/day)</td></tr>
            <tr><td>Bathing, brushing &amp; washing clothes</td><td>Rivers, lakes, ponds</td><td>Fish &amp; water animals (live in water!)</td></tr>
            <tr><td>Watering garden plants &amp; crops</td><td>Wells, handpumps, tube wells</td><td>Plants &amp; trees (roots drink water)</td></tr>
            <tr><td>Putting out fires</td><td>Taps &amp; water tanks at home</td><td>Birds &amp; animals (drinking &amp; bathing)</td></tr>
          </tbody>
        </table>

        <h2>3. Clean Water vs Dirty Water</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Drink Safe, Clean Water!</span>
          <ul>
            <li>Pure water has <strong>no colour, no smell, and no taste</strong>.</li>
            <li>Dirty water contains germs that can cause stomach ache and illness.</li>
            <li>Always store drinking water in a <strong>clean covered vessel</strong> and boil or filter water if needed!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Saving Water at Home</span>
          <p><strong>Question:</strong> Riya leaves the tap running while brushing her teeth for 2 minutes. How can she save water?</p>
          <p><strong>Answer:</strong> She should <strong>turn off the tap</strong> while brushing and use a mug of water to rinse! Also, turning off dripping taps saves buckets of water every day.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Main Source of Fresh Water</span>
          <p><strong>Question:</strong> How do rivers, ponds, and lakes fill up naturally during the monsoon?</p>
          <p><strong>Answer:</strong> Through <strong>Rain</strong>! Rain is the main natural source of fresh water on Earth.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Reusing Water Smartly</span>
          <p><strong>Question:</strong> Suppose some clean water is left in your school water bottle at the end of the day. Should you throw it down the sink or pour it into a flower pot?</p>
          <p><strong>Answer:</strong> Pour it onto a <strong>potted plant or garden</strong> so the plant gets a drink and zero water is wasted!</p>
        </div>

        <h2>5. Common Mistakes & Water Pledge</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Save Every Drop!</span>
          <ul>
            <li>Do not throw garbage or plastic wrappers into rivers, ponds, or lakes.</li>
            <li>Use a bucket and mug instead of a hose pipe for watering or washing cycles.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the MAIN natural source of fresh water on Earth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rain" },
            { id: "b", text: "Plastic bottles" },
            { id: "c", text: "Tap pipes" },
            { id: "d", text: "Roads" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Rain fills rivers, ponds, lakes, and underground water, making it the main natural source of water.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What should you do with the tap while brushing your teeth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Leave it running fast" },
            { id: "b", text: "Close it until you need to rinse" },
            { id: "c", text: "Splash water on the mirror" },
            { id: "d", text: "Break the tap" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Closing the tap while brushing saves litres of clean water every day.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Drinking dirty, uncovered water can make us fall sick.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Uncovered or dirty water may have dust and germs, so we should always drink clean, covered water.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL living things that need water to stay alive:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Human beings" },
            { id: "b", text: "Plants and trees" },
            { id: "c", text: "Animals and birds" },
            { id: "d", text: "Wooden chairs" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Humans, plants, and animals are living things and need water. A wooden chair is non-living.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does pure, clean drinking water look, smell, and taste?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "No colour, no smell, and no taste" },
            { id: "b", text: "Muddy brown with a bad smell" },
            { id: "c", text: "Bright green and salty" },
            { id: "d", text: "Dark black and bitter" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Pure water is completely clear and has no colour, no smell, and no taste.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which part of a plant drinks up water from the soil?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Roots" },
            { id: "b", text: "Flowers" },
            { id: "c", text: "Seeds" },
            { id: "d", text: "Fruits" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Plants absorb water from the soil through their underground roots.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At the end of school, Meera sees some clean drinking water left in her bottle. What is the SMARTEST way to avoid wasting it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pour it onto a thirsty garden plant or flower pot" },
            { id: "b", text: "Dump it onto the classroom floor" },
            { id: "c", text: "Splash it on her friends' books" },
            { id: "d", text: "Throw it in the dry paper dustbin" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Pouring leftover bottle water onto a potted plant reuses water wisely and helps the plant grow!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Always store drinking water in a clean, covered container so dust and insects stay out.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Keeping drinking water covered prevents germs, dust, and mosquitoes from getting in.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL everyday uses of water at home:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cooking food and drinking" },
            { id: "b", text: "Bathing and washing clothes" },
            { id: "c", text: "Watering garden plants" },
            { id: "d", text: "Charging a laptop battery" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "We use water for drinking, cooking, bathing, washing, and watering plants. Electrical devices use electricity, never water!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Our Clothes",
      description:
        "Ch. 5 — Why we wear clothes, seasonal outfits (cotton, woollen, raincoat), school uniforms, and keeping clothes neat.",
      htmlContent: `
        <h2>1. Learning Objectives & Why We Wear Clothes</h2>
        <p>Clothes cover our body and keep us safe from <strong>heat, cold, rain, wind, dust,</strong> and insect bites! We also wear special clothes for school, play, bedtime, and happy festivals.</p>
        <ul>
          <li>Match clothes to the three main seasons: <strong>Summer, Winter,</strong> and <strong>Rainy</strong>.</li>
          <li>Know where cotton and wool come from.</li>
          <li>Recognise uniforms and traditional Indian festive clothes.</li>
        </ul>

        <h2>2. Clothes for Every Season Table</h2>
        <table>
          <thead>
            <tr>
              <th>Season</th>
              <th>Clothes We Wear</th>
              <th>Material &amp; Source</th>
              <th>Why We Choose Them</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Summer</strong> (Hot)</td>
              <td>T-shirt, cotton frock, shorts, kurta</td>
              <td><strong>Cotton</strong> (from cotton plant)</td>
              <td>Soft, light, lets air in and absorbs sweat</td>
            </tr>
            <tr>
              <td><strong>Winter</strong> (Cold)</td>
              <td>Sweater, jacket, woollen cap, muffler, socks</td>
              <td><strong>Wool</strong> (from sheep!)</td>
              <td>Traps body warmth and blocks cold wind</td>
            </tr>
            <tr>
              <td><strong>Rainy / Monsoon</strong></td>
              <td>Raincoat, gumboots (with umbrella)</td>
              <td><strong>Waterproof rubber / plastic</strong></td>
              <td>Keeps water out so clothes stay dry</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Uniforms & Special Clothes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Clothes Tell Us About People's Work!</span>
          <ul>
            <li>Students wear a <strong>school uniform</strong> so everyone looks neat and united.</li>
            <li>Doctors wear white coats; police officers, firefighters, and pilots wear special uniforms so we can spot them quickly when we need help!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Where Do Cotton and Wool Come From?</span>
          <p><strong>Question:</strong> Cotton comes from a ______, and wool comes from a ______.</p>
          <p><strong>Answer:</strong> Cotton comes from the <strong>cotton plant</strong>, and wool comes from the soft fleece of a <strong>sheep</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Choosing Clothes for a Trip</span>
          <p><strong>Question:</strong> Meera is going to visit snowy hills in December. Should she pack cotton shorts or a woollen sweater and gloves?</p>
          <p><strong>Answer:</strong> She should pack a <strong>woollen sweater, jacket, cap, and gloves</strong> to keep warm in the cold snow!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Taking Care of Your Uniform</span>
          <p><strong>Question:</strong> What should you do with your school uniform as soon as you get home?</p>
          <p><strong>Answer:</strong> Change into play clothes and hang or fold your uniform neatly so it stays clean and ready for tomorrow.</p>
        </div>

        <h2>5. Common Mistakes & Care Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Good Habit Tip</span>
          <p>Always wear <strong>clean, dry clothes</strong>. Damp socks or dirty clothes can cause skin itching—keep your cupboard neat and folded!</p>
        </div>
      `,
      questions: [
        {
          text: "From which animal do we get wool to make warm sweaters?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cow" },
            { id: "b", text: "Sheep" },
            { id: "c", text: "Hen" },
            { id: "d", text: "Frog" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sheep grow thick hair (fleece) which is sheared and spun into warm woollen yarn.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What kind of clothes keep us cool and comfortable in hot summer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Light cotton clothes" },
            { id: "b", text: "Heavy woollen coats" },
            { id: "c", text: "Thick leather jackets" },
            { id: "d", text: "Fur caps" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Light cotton clothes let air pass through and absorb sweat, keeping us cool in summer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A raincoat is made of waterproof material so rain cannot soak our clothes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Raincoats and gumboots are waterproof and keep us dry in the rain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL items we wear in the WINTER season:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Woollen sweater" },
            { id: "b", text: "Muffler" },
            { id: "c", text: "Woollen cap" },
            { id: "d", text: "Gumboots for swimming" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Sweaters, mufflers, and woollen caps keep us warm in winter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where do we get cotton from to weave soft summer clothes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The cotton plant" },
            { id: "b", text: "A sheep" },
            { id: "c", text: "A fish" },
            { id: "d", text: "A plastic bottle" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Cotton grows on the cotton plant, and wool comes from sheep.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who wears a crisp white coat as a uniform so patients can spot them easily in a hospital?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A doctor" },
            { id: "b", text: "A farmer" },
            { id: "c", text: "A footballer" },
            { id: "d", text: "A swimmer" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Doctors wear white coats as their professional uniform at clinics and hospitals.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Meera is travelling to snowy mountains in December. Which bag should she pack?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Woollen sweater, jacket, woollen cap, and gloves" },
            { id: "b", text: "Sleeveless cotton vests and beach shorts" },
            { id: "c", text: "Only plastic gumboots and thin cotton frocks" },
            { id: "d", text: "Paper hats and thin silk scarves only" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Snowy mountains are freezing cold, so warm woollen clothes like sweaters, jackets, caps, and gloves trap body warmth.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "As soon as we return from school, we should hang or fold our school uniform neatly and change into play clothes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Changing out of our uniform and folding or hanging it neatly keeps it clean and crisp for the next school day.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL reasons why humans wear clothes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "To protect our body from heat, cold, and rain" },
            { id: "b", text: "To guard against dust and insect bites" },
            { id: "c", text: "To look neat at school and festivals" },
            { id: "d", text: "To replace eating healthy breakfast" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Clothes protect us from weather, dust, and insect bites and keep us neat; they do not replace food.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "My Family",
      description:
        "Ch. 6 — Understanding family members, small (nuclear) and joint families, sharing work at home, and loving our elders.",
      htmlContent: `
        <h2>1. Learning Objectives & Who Makes a Family?</h2>
        <p>Home is where our <strong>family</strong> lives together, cares for one another, and shares joys! Some families are small, while others are big with grandparents, aunts, uncles, and cousins living together.</p>
        <ul>
          <li>Know the difference between a <strong>Small (Nuclear) Family</strong> and a <strong>Joint Family</strong>.</li>
          <li>Name family relationships (parents, siblings, grandparents, uncles, aunts, cousins).</li>
          <li>Find little ways children can help at home.</li>
        </ul>

        <h2>2. Types of Families Table</h2>
        <table>
          <thead>
            <tr>
              <th>Family Type</th>
              <th>Who Lives Together?</th>
              <th>Special Joy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Small (Nuclear) Family</strong></td>
              <td>Mother, Father, and 1 or 2 children</td>
              <td>Quiet, cosy home where everyone pitches in</td>
            </tr>
            <tr>
              <td><strong>Large / Joint Family</strong></td>
              <td>Grandparents, Parents, Uncles, Aunts, Cousins &amp; Children</td>
              <td>Lots of cousins to play with &amp; stories from Dada-Dadi!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Family Relationships & Helping at Home</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Can Class 1 Kids Help Their Family?</span>
          <ul>
            <li>Put away your toys, school shoes, and books in their proper place.</li>
            <li>Water a potted plant or help lay spoons on the dining table.</li>
            <li>Fetch a glass of water for Dada-Dadi and listen politely when elders speak!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Identifying Family Type</span>
          <p><strong>Question:</strong> Kabir lives with his mother, father, and baby sister. What type of family is Kabir's family?</p>
          <p><strong>Answer:</strong> A <strong>small (nuclear) family</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Who Are Cousins?</span>
          <p><strong>Question:</strong> What do you call the children of your Chacha-Chachi or Mama-Mami?</p>
          <p><strong>Answer:</strong> They are your <strong>cousins</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Sharing Home Chores</span>
          <p><strong>Question:</strong> Should only Mother do all the cleaning and cooking, or should everyone in the family help?</p>
          <p><strong>Answer:</strong> <strong>Everyone should help!</strong> When parents and children share work together, chores finish quickly and everyone gets time to play and smile together.</p>
        </div>

        <h2>5. Values & Good Manners Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Golden Family Rule</span>
          <p>Greet elders politely every morning, celebrate festivals and birthdays together, and always speak kindly to your brothers, sisters, and grandparents.</p>
        </div>
      `,
      questions: [
        {
          text: "A family with only parents and their children living together is called a:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Small (Nuclear) family" },
            { id: "b", text: "Joint family" },
            { id: "c", text: "School class" },
            { id: "d", text: "Neighbourhood" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Parents and their children living together form a small (nuclear) family.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who are your father's mother and father?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Uncle and Aunt" },
            { id: "b", text: "Grandparents (Dadi and Dada)" },
            { id: "c", text: "Cousins" },
            { id: "d", text: "Neighbours" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Your father's parents are your paternal grandparents (Dada and Dadi).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Children can help their family by putting their toys and books neatly in place.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Keeping toys, shoes, and books tidy is a wonderful way for children to help at home.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL members you might find living together in a large JOINT family:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Grandparents" },
            { id: "b", text: "Uncles and Aunts" },
            { id: "c", text: "Cousins" },
            { id: "d", text: "Wild tigers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A joint family includes grandparents, parents, uncles, aunts, and cousins living together.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What do you call the children of your Chacha-Chachi or Mama-Mami?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cousins" },
            { id: "b", text: "Grandparents" },
            { id: "c", text: "Neighbours" },
            { id: "d", text: "Parents" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The children of your uncles and aunts are your cousins!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who is a 'sibling' in your family?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Your own brother or sister" },
            { id: "b", text: "Your grandfather" },
            { id: "c", text: "Your school bus driver" },
            { id: "d", text: "Your uncle's friend" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Your brothers and sisters are called your siblings.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Kabir lives in a home with his mother, father, and baby sister only, while Riya lives with her parents, Dada-Dadi, Chacha-Chachi, and two cousins. Which statement is TRUE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kabir has a small (nuclear) family and Riya has a joint family" },
            { id: "b", text: "Both Kabir and Riya live in joint families" },
            { id: "c", text: "Riya has a small nuclear family and Kabir has a joint family" },
            { id: "d", text: "Neither family has any elders or children" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Parents with 1 or 2 children make a small (nuclear) family; living with grandparents, uncles, aunts, and cousins makes a joint family.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Only Mother should do all the cleaning and tidying at home while everyone else watches.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Everyone in the family should share chores kindly so work finishes fast and everyone feels loved!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL polite and helpful things Class 1 children can do for their family at home:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Greet Dada-Dadi and parents politely every morning" },
            { id: "b", text: "Put school shoes and toys back in place" },
            { id: "c", text: "Water a small potted plant or pass spoons at dinner" },
            { id: "d", text: "Throw books all over the sofa" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Greeting elders, putting things away, and helping with small chores show care and respect in a family.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Plants around Us",
      description:
        "Ch. 7 — Types of plants (trees, shrubs, herbs, climbers), main parts of a plant, what plants need, and why plants are our green friends.",
      htmlContent: `
        <h2>1. Learning Objectives & Green Friends All Around</h2>
        <p>Look out of your window—tall neem and mango trees, rose bushes, soft mint herbs, and climbing money plants! Plants make our Earth green, clean our air, and give us food, shade, and flowers.</p>
        <ul>
          <li>Identify <strong>Trees, Shrubs, Herbs,</strong> and <strong>Climbers</strong>.</li>
          <li>Name the main <strong>parts of a plant</strong>: root, stem, leaf, flower, fruit, and seed.</li>
          <li>Know what a plant needs to grow healthy and tall.</li>
        </ul>

        <h2>2. Types of Plants & Plant Parts Table</h2>
        <table>
          <thead>
            <tr>
              <th>Type / Part</th>
              <th>How It Looks</th>
              <th>Examples / Job</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Trees</strong></td><td>Big, tall, thick woody trunk</td><td>Mango, Banyan, Neem, Coconut</td></tr>
            <tr><td><strong>Shrubs</strong></td><td>Medium bushy plants, thin woody stems</td><td>Rose, Tulsi, Hibiscus</td></tr>
            <tr><td><strong>Herbs</strong></td><td>Very small plants with soft green stems</td><td>Mint (pudina), Coriander, Spinach</td></tr>
            <tr><td><strong>Climbers</strong></td><td>Weak stems; need support to climb up</td><td>Money plant, Grapevine, Pea plant</td></tr>
            <tr><td><strong>Root</strong></td><td>Grows underground in soil</td><td>Holds plant tight; drinks water from soil</td></tr>
            <tr><td><strong>Leaf</strong></td><td>Usually green flat blade</td><td>Makes food for the plant using sunlight!</td></tr>
          </tbody>
        </table>

        <h2>3. What Does a Seed Need to Grow?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Needs of Every Plant</span>
          <p>A tiny seed wakes up and grows into a healthy plant when it gets: <span class="note-formula">Soil + Water + Air + Sunlight</span>!</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Tree vs Herb</span>
          <p><strong>Question:</strong> Is a <strong>banyan</strong> a tree or a herb? What about <strong>coriander (dhania)</strong>?</p>
          <p><strong>Answer:</strong> A <strong>banyan</strong> is a giant <strong>tree</strong> with a thick woody trunk. <strong>Coriander</strong> has a tiny soft green stem, so it is a <strong>herb</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Are Leaves Called the Plant's Kitchen?</span>
          <p><strong>Question:</strong> Which part of the plant makes food using sunlight, water, and air?</p>
          <p><strong>Answer:</strong> The green <strong>leaves</strong> make food for the whole plant!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Caring for a Potted Plant</span>
          <p><strong>Question:</strong> What will happen if you keep a rose plant inside a dark closed cupboard with no water?</p>
          <p><strong>Answer:</strong> Without <strong>sunlight, fresh air, and water</strong>, the plant will droop and dry up!</p>
        </div>

        <h2>5. Common Mistakes & Kindness to Plants</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Love Our Green Friends!</span>
          <ul>
            <li>Never pluck flowers or break branches unnecessarily—let flowers stay on plants for bees and butterflies!</li>
            <li>Remember: <strong>Roots</strong> grow <em>down</em> under the soil, while the <strong>stem</strong> grows <em>up</em> toward the sun.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which part of a plant grows under the soil and absorbs water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Flower" },
            { id: "b", text: "Root" },
            { id: "c", text: "Leaf" },
            { id: "d", text: "Fruit" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Roots grow below the ground, anchor the plant firmly, and take in water and minerals from the soil.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Big, tall plants with a thick, strong woody trunk (like mango and neem) are called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Herbs" },
            { id: "b", text: "Climbers" },
            { id: "c", text: "Trees" },
            { id: "d", text: "Creepers" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Tall, strong plants with a thick woody trunk are called trees.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Green plants need sunlight, water, and air to grow properly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Plants use sunlight, air, and water (along with nutrients from soil) to make food and grow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL items that we get from plants:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Fruits and vegetables" },
            { id: "b", text: "Fresh oxygen to breathe" },
            { id: "c", text: "Wood and shade" },
            { id: "d", text: "Cow's milk" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Plants give us fruits, vegetables, oxygen, wood, and cool shade. Milk comes from animals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of a plant is usually green and makes food using sunlight, water, and air?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Leaf" },
            { id: "b", text: "Root" },
            { id: "c", text: "Seed" },
            { id: "d", text: "Dry bark" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Green leaves are called the 'kitchen' of the plant because they make food using sunlight!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What type of plant is a Money Plant or Grapevine that has weak stems and needs support to grow upward?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Climber" },
            { id: "b", text: "Tree" },
            { id: "c", text: "Shrub" },
            { id: "d", text: "Rock" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Plants with weak stems that climb up walls, sticks, or trellises are called climbers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Riya planted a bean seed in good soil, watered it well, and then locked the pot inside a pitch-dark closed cupboard. Why did the plant droop and look pale?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It did not get sunlight and fresh air inside the closed cupboard" },
            { id: "b", text: "Seeds hate soil and water" },
            { id: "c", text: "Plants only grow inside dark cupboards" },
            { id: "d", text: "The pot had too much sunlight" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Every green plant needs four things to grow healthy: soil, water, fresh air, and sunlight.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Mint (pudina) and coriander (dhania) are tiny plants with soft green stems called herbs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Very small plants with soft green stems like mint, coriander, and spinach are called herbs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL examples of SHRUBS (medium bushy plants with thin woody stems):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rose" },
            { id: "b", text: "Tulsi" },
            { id: "c", text: "Hibiscus" },
            { id: "d", text: "Banyan tree" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Rose, Tulsi, and Hibiscus are bushy shrubs. A Banyan is a huge tree with a thick trunk.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Animals around Us",
      description:
        "Ch. 8 — Domestic, pet, wild, water animals, birds, and insects; their homes, food, and how we should care for animals.",
      htmlContent: `
        <h2>1. Learning Objectives & Meet the Animal Kingdom</h2>
        <p>Our world is shared with wonderful creatures big and small—playful puppies, gentle cows, roaring lions, colourful butterflies, and swimming fish! In <strong>Animals around Us</strong>, we sort animals by where they live and how they help us.</p>
        <ul>
          <li>Tell apart <strong>Pet &amp; Domestic Animals</strong> from <strong>Wild Animals</strong>.</li>
          <li>Identify <strong>Birds</strong> (feathers, beak, 2 legs) and <strong>Insects</strong> (tiny, 6 legs).</li>
          <li>Know animal homes and kindness rules.</li>
        </ul>

        <h2>2. Animal Groups & Homes Table</h2>
        <table>
          <thead>
            <tr>
              <th>Group</th>
              <th>Where They Live</th>
              <th>Examples &amp; Homes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Pet Animals</strong></td><td>With us at home for company</td><td>Dog (kennel), Cat, Parrot, Goldfish</td></tr>
            <tr><td><strong>Domestic / Farm Animals</strong></td><td>On farms; help us with milk, wool, work</td><td>Cow (shed), Horse (stable), Sheep, Hen (coop)</td></tr>
            <tr><td><strong>Wild Animals</strong></td><td>Free in forests / jungles</td><td>Lion (den), Tiger, Elephant, Giraffe, Monkey</td></tr>
            <tr><td><strong>Water Animals</strong></td><td>Rivers, lakes, seas</td><td>Fish, Whale, Dolphin, Octopus</td></tr>
            <tr><td><strong>Birds &amp; Insects</strong></td><td>Trees, sky, gardens</td><td>Sparrow, Peacock (nest) | Ant, Bee (hive), Butterfly</td></tr>
          </tbody>
        </table>

        <h2>3. Birds vs Insects Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Spot a Bird or an Insect</span>
          <ul>
            <li><strong>Birds:</strong> Have <strong>feathers</strong>, a <strong>beak</strong>, <strong>two wings</strong>, and <strong>two legs</strong>. (Note: Ostrich and penguin are birds that cannot fly!)</li>
            <li><strong>Insects:</strong> Are very small creatures that always have <strong>6 legs</strong> (ants, houseflies, honeybees, butterflies).</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Sorting Wild and Domestic Animals</span>
          <p><strong>Question:</strong> Group these into <strong>Domestic/Pet</strong> or <strong>Wild</strong>: <em>cow, tiger, goat, zebra, dog, giraffe</em>.</p>
          <p><strong>Answer:</strong><br/>
          &bull; <strong>Domestic / Pet:</strong> cow, goat, dog.<br/>
          &bull; <strong>Wild:</strong> tiger, zebra, giraffe.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Matching Animal Homes</span>
          <p><strong>Question:</strong> Where does a <em>honeybee</em> live? Where does a <em>lion</em> live?</p>
          <p><strong>Answer:</strong> A honeybee lives in a <strong>hive (beehive)</strong>, and a lion lives in a <strong>den</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Animals That Live Both on Land and in Water</span>
          <p><strong>Question:</strong> Name two animals that can live comfortably both in water and on land.</p>
          <p><strong>Answer:</strong> <strong>Frog</strong> and <strong>crocodile</strong> (or turtle)!</p>
        </div>

        <h2>5. Kindness Tip & Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Be Gentle &amp; Careful!</span>
          <ul>
            <li>Never throw stones at stray dogs, birds, or nests—leave a bowl of clean water for birds in summer!</li>
            <li>Note: A spider has 8 legs (not 6), while true <strong>insects</strong> like ants and butterflies have <strong>6 legs</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of these is a WILD animal that lives in the forest?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cow" },
            { id: "b", text: "Tiger" },
            { id: "c", text: "Sheep" },
            { id: "d", text: "Hen" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A tiger lives wild in the forest. Cows, sheep, and hens are domestic farm animals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many legs do insects like ants and butterflies have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 legs" },
            { id: "b", text: "4 legs" },
            { id: "c", text: "6 legs" },
            { id: "d", text: "10 legs" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "All insects have 6 legs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A fish breathes under water and cannot live out on dry land.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Fish use gills to breathe oxygen in water and must stay in water to survive.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL animals that give us useful things like milk or wool:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cow (milk)" },
            { id: "b", text: "Sheep (wool)" },
            { id: "c", text: "Goat (milk)" },
            { id: "d", text: "Mosquito" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cows and goats give us milk, and sheep give us wool. Mosquitoes are pests that spread diseases.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the homes of a Lion and a Honeybee called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Den and Hive" },
            { id: "b", text: "Kennel and Stable" },
            { id: "c", text: "Coop and Shed" },
            { id: "d", text: "Pond and Nest" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A lion lives in a den in the forest, and honeybees live together in a hive (beehive).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which animal can live comfortably BOTH on land AND in water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Frog" },
            { id: "b", text: "Giraffe" },
            { id: "c", text: "Sparrow" },
            { id: "d", text: "Horse" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Frogs, crocodiles, and turtles can live both in water and on land!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statement correctly tells the difference between a BIRD and an INSECT?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A bird has feathers, a beak, and 2 legs; an insect has 6 legs and no feathers" },
            { id: "b", text: "A bird has 6 legs and an insect has 2 legs and a beak" },
            { id: "c", text: "All birds have 8 legs and live only underground" },
            { id: "d", text: "Insects have thick fur and drink milk from a bowl" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Birds always have feathers, a beak, 2 wings, and 2 legs, while insects are tiny creatures with 6 legs.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "An ostrich and a penguin are birds even though they cannot fly high in the sky.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Both ostriches and penguins have feathers, beaks, wings, and 2 legs, so they are flightless birds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL WILD animals that live freely in a forest or jungle:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Zebra" },
            { id: "b", text: "Giraffe" },
            { id: "c", text: "Elephant" },
            { id: "d", text: "Pet Goldfish" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Zebras, giraffes, and wild elephants live in forests/grasslands. A pet goldfish is kept in an aquarium at home.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Means of Transport",
      description:
        "Ch. 9 — Land, water, and air transport vehicles, fastest vs slowest travel, and essential road & traffic-light safety rules.",
      htmlContent: `
        <h2>1. Learning Objectives & How We Travel</h2>
        <p>How do you come to school, visit your grandparents in another city, or cross a wide river? We use <strong>Means of Transport</strong>! Vehicles move on <strong>land</strong>, float on <strong>water</strong>, or fly in the <strong>air</strong>.</p>
        <ul>
          <li>Group vehicles into <strong>Land, Water,</strong> and <strong>Air Transport</strong>.</li>
          <li>Compare slow and fast vehicles (bicycle vs aeroplane).</li>
          <li>Follow the <strong>3 Traffic Light rules</strong> and pedestrian safety!</li>
        </ul>

        <h2>2. Land, Water & Air Transport Table</h2>
        <table>
          <thead>
            <tr>
              <th>Mode</th>
              <th>Where It Moves</th>
              <th>Vehicle Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Land Transport</strong></td><td>Roads and railway tracks</td><td>Bicycle, auto-rickshaw, car, bus, scooter, train, metro</td></tr>
            <tr><td><strong>Water Transport</strong></td><td>Rivers, lakes, oceans</td><td>Boat, ship, steamer, ferry</td></tr>
            <tr><td><strong>Air Transport</strong></td><td>High in the sky</td><td>Aeroplane, helicopter (Fastest mode!)</td></tr>
          </tbody>
        </table>

        <h2>3. Traffic Light & Road Safety Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Know Your Traffic Lights!</span>
          <ul>
            <li><strong>RED Light:</strong> Means <strong>STOP!</strong></li>
            <li><strong>YELLOW Light:</strong> Means <strong>WAIT / GET READY!</strong></li>
            <li><strong>GREEN Light:</strong> Means <strong>GO!</strong></li>
            <li><strong>Crossing the Road:</strong> Always walk on the footpath, use the <strong>zebra crossing</strong>, hold an elder's hand, and look <em>Right &rarr; Left &rarr; Right</em> before crossing!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Choosing the Fastest Transport</span>
          <p><strong>Question:</strong> Riya wants to travel quickly from Delhi to London across oceans and mountains. Which vehicle should she take: <em>a bicycle, a bus, or an aeroplane</em>?</p>
          <p><strong>Answer:</strong> An <strong>aeroplane</strong>! Air transport is the fastest way to travel long distances across countries and oceans.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Counting Wheels</span>
          <p><strong>Question:</strong> Which land vehicle has <strong>2 wheels</strong>, which has <strong>3 wheels</strong>, and which runs on <strong>iron tracks</strong>?</p>
          <p><strong>Answer:</strong> Bicycle/scooter = <strong>2 wheels</strong> | Auto-rickshaw = <strong>3 wheels</strong> | Train = runs on <strong>railway tracks</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Eco-Friendly Travel</span>
          <p><strong>Question:</strong> When visiting a nearby park just 2 streets away, why is walking or riding a bicycle better than taking a car?</p>
          <p><strong>Answer:</strong> Walking and cycling produce <strong>no smoke</strong> (keep air clean!) and keep our body healthy and strong.</p>
        </div>

        <h2>5. Road Safety Rules Never to Break</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Stay Safe on Roads!</span>
          <ul>
            <li>Never play football or run after kites on a busy road.</li>
            <li>Never lean your head or hands out of a moving bus or car window.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which is the FASTEST means of transport for travelling very long distances?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bullock cart" },
            { id: "b", text: "Bicycle" },
            { id: "c", text: "Aeroplane" },
            { id: "d", text: "Boat" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An aeroplane flies high in the sky at very high speed, making air transport the fastest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the RED traffic light tell vehicles to do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Go fast" },
            { id: "b", text: "Stop" },
            { id: "c", text: "Turn around" },
            { id: "d", text: "Honk loudly" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Red means STOP, Yellow means WAIT/GET READY, and Green means GO.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A ship and a boat are examples of water transport.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ships and boats travel on water (rivers, lakes, and oceans).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL vehicles that belong to LAND transport:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bus" },
            { id: "b", text: "Train" },
            { id: "c", text: "Helicopter" },
            { id: "d", text: "Bicycle" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Bus, train, and bicycle move on land (roads or rails). A helicopter moves in the air.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which vehicle runs on iron railway tracks to carry hundreds of passengers between cities?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Train" },
            { id: "b", text: "Auto-rickshaw" },
            { id: "c", text: "Helicopter" },
            { id: "d", text: "Motorboat" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Trains and metros run on special iron railway tracks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the YELLOW traffic light tell drivers to do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wait / Get ready" },
            { id: "b", text: "Drive as fast as possible" },
            { id: "c", text: "Park on the zebra crossing" },
            { id: "d", text: "Turn off car headlights at night" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yellow means WAIT or GET READY, Red means STOP, and Green means GO.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Kabir wants to visit a small park just two streets away from home. Why is walking or cycling BETTER than taking a car?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It keeps the air clean with no smoke and makes his body strong" },
            { id: "b", text: "Bicycles fly in the sky faster than aeroplanes" },
            { id: "c", text: "Cars cannot move on roads" },
            { id: "d", text: "Walking uses petrol from a tank" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "For short distances, walking and cycling are eco-friendly (no smoke pollution) and great exercise!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When crossing a busy road, children should always walk on the zebra crossing while holding an elder's hand.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Using the zebra crossing, holding an elder's hand, and looking Right -> Left -> Right keeps us safe on roads.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL vehicles that travel in the AIR:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Aeroplane" },
            { id: "b", text: "Helicopter" },
            { id: "c", text: "Hot air balloon" },
            { id: "d", text: "Steamer ship" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Aeroplanes, helicopters, and hot air balloons fly in the air; a steamer ship moves on water.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Sky Around Us",
      description:
        "Ch. 10 — Observing the day sky (Sun, clouds, rainbow) and night sky (Moon, stars), sunrise and sunset directions, and sky wonders.",
      htmlContent: `
        <h2>1. Learning Objectives & Looking Up at the Sky</h2>
        <p>Step outside during the day and look up—you see a bright blue sky with a glowing golden <strong>Sun</strong> and fluffy white <strong>clouds</strong>. Step outside at night—the sky turns dark velvet, sparkling with the silvery <strong>Moon</strong> and twinkling <strong>stars</strong>!</p>
        <ul>
          <li>Compare what we see in the <strong>Day Sky</strong> vs the <strong>Night Sky</strong>.</li>
          <li>Know where the Sun rises (<strong>East</strong>) and sets (<strong>West</strong>).</li>
          <li>Understand clouds, rain, and the 7-colour rainbow.</li>
        </ul>

        <h2>2. Day Sky vs Night Sky Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Sky Feature</th>
              <th>Day Sky</th>
              <th>Night Sky</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Main Light</strong></td><td><strong>Sun</strong> (gives heat and bright light)</td><td><strong>Moon &amp; Stars</strong> (cool silvery glow)</td></tr>
            <tr><td><strong>Sky Colour</strong></td><td>Bright blue (grey when cloudy)</td><td>Dark blue / black</td></tr>
            <tr><td><strong>Other Sights</strong></td><td>White/dark clouds, birds flying, rainbow after rain</td><td>Twinkling stars, glowing moon of changing shapes</td></tr>
          </tbody>
        </table>

        <h2>3. Sun, Moon & Rainbow Facts</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sky Wonders Made Simple</span>
          <ul>
            <li><strong>The Sun:</strong> Is a huge hot ball of fire! It rises in the <strong>East</strong> every morning and sets in the <strong>West</strong> every evening.</li>
            <li><strong>Why Can't We See Stars in the Daytime?</strong> The stars are still in the sky, but the Sun's bright daylight hides their faint twinkle!</li>
            <li><strong>The Moon:</strong> Changes shape every night—sometimes a thin crescent, sometimes a big round <strong>Full Moon</strong>!</li>
            <li><strong>Clouds &amp; Rainbow:</strong> Clouds carry tiny water droplets that fall as rain; sunlight shining through rain makes a 7-colour <strong>rainbow</strong>!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Morning Sunrise Direction</span>
          <p><strong>Question:</strong> If you wake up early and face the rising Sun, which direction are you looking toward?</p>
          <p><strong>Answer:</strong> You are looking toward the <strong>East</strong>! Behind your back is the <strong>West</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Where Do Stars Go During the Day?</span>
          <p><strong>Question:</strong> Do stars fly away somewhere when morning comes?</p>
          <p><strong>Answer:</strong> <strong>No!</strong> Stars stay in the sky all day too, just like we cannot see a tiny torch in bright noon sunshine—the Sun is simply too bright for us to see them until night returns.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Why Is the Sun Important?</span>
          <p><strong>Question:</strong> Name two ways the Sun helps every living thing on Earth.</p>
          <p><strong>Answer:</strong> 1. It gives us <strong>light</strong> to see during the day and <strong>warmth</strong> so Earth does not freeze. 2. Green <strong>plants</strong> need sunlight to make food!</p>
        </div>

        <h2>5. Eye Safety & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Look Straight at the Sun!</span>
          <p>The Sun is extremely bright—looking directly at the Sun can hurt your eyes! Always protect your eyes and enjoy its light safely.</p>
        </div>
      `,
      questions: [
        {
          text: "In which direction does the Sun rise every morning?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "West" },
            { id: "b", text: "North" },
            { id: "c", text: "East" },
            { id: "d", text: "South" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The Sun always rises in the East and sets in the West.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why can we NOT see stars in the sky during daytime?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Stars go to sleep under the ocean." },
            { id: "b", text: "The bright light of the Sun hides their faint light." },
            { id: "c", text: "Clouds eat the stars." },
            { id: "d", text: "Stars only exist at night." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Stars are always in space, but during the day, the bright sunlight makes them invisible to us.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The Sun gives us both heat and light.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sunlight provides light so we can see and warmth so life can survive on Earth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL things we normally see in the NIGHT sky:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Moon" },
            { id: "b", text: "Twinkling stars" },
            { id: "c", text: "Bright daytime rainbow" },
            { id: "d", text: "Dark velvet sky" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "At night we see the Moon, twinkling stars, and a dark sky. Rainbows appear during daytime when sunlight hits raindrops.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which direction does the Sun set every evening?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "West" },
            { id: "b", text: "East" },
            { id: "c", text: "North" },
            { id: "d", text: "South" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Sun rises in the East in the morning and sets in the West in the evening.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are fluffy clouds in the sky made of that later fall down as rain?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tiny water droplets" },
            { id: "b", text: "Cotton balls from trees" },
            { id: "c", text: "White chalk powder" },
            { id: "d", text: "Pieces of paper" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Clouds hold millions of tiny water droplets that join together and fall as refreshing rain!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If you wake up at sunrise and stand facing the rising Sun in front of you, which direction is directly BEHIND your back?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "West" },
            { id: "b", text: "East" },
            { id: "c", text: "Up in the clouds" },
            { id: "d", text: "Underground" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Because the rising Sun is in the East, facing East means the opposite direction—West—is right behind your back!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Moon always stays the exact same round circle shape on every single night of the month.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Moon appears to change shape every night—sometimes a thin crescent, sometimes half, and sometimes a big round Full Moon!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sights we usually see in the DAYTIME sky:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bright shining Sun" },
            { id: "b", text: "White or dark rain clouds" },
            { id: "c", text: "A 7-colour rainbow after rain" },
            { id: "d", text: "Thousands of twinkling stars in a black sky" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "During daytime we see the Sun, clouds, birds, and sometimes a rainbow after rain. Twinkling stars in a dark sky appear at night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
