import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS2_EVS: SeedSubjectSpec = {
  name: "EVS",
  description:
    "Environmental Studies (Class 2) — All 13 chapters covering identity, family, good habits, air/water/food/shelter, clothes, houses, neighbourhood services, nature, directions, time, transport, communication, and the wheel.",
  books: [
    {
      title: "Class 2 Environmental Studies — Complete Life & Surroundings Handbook",
      author: "EduPulse Primary EVS Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete Class 2 EVS companion covering all 13 chapters with family trees, health & posture habits, house types, community helpers, cardinal directions, clocks, transport, communication, and the wheel.",
      fileName: "class2-evs-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Myself, Family, Health & Basic Needs (Ch. 1 - 6)",
          lines: [
            "1. Get to Know Me: Personal identity, hobbies, growth from baby to child, and respecting unique abilities.",
            "2. Our Family: Nuclear, joint & single-parent families, family tree, maternal & paternal relatives.",
            "3. Good Habits: Cleanliness, good posture, exercise, polite manners, and screen-time balance.",
            "4. Air, Water, Food and Shelter: Four basic needs for survival; clean air, safe water, balanced diet, shelter.",
            "5. Clothes: Natural fibres (cotton, wool, silk) vs synthetic fibres (nylon, polyester); seasonal & festive wear.",
            "6. Houses: Kutcha (mud/straw) vs Pucca (brick/cement) houses; special houses (igloo, houseboat, tent, stilt house).",
          ],
        },
        {
          heading: "Part II: Community, Nature, Directions, Time & Technology (Ch. 7 - 13)",
          lines: [
            "7. Services in the Neighbourhood: School, hospital, post office, bank, police station, fire station, market.",
            "8. World Around Me: Landforms (hills, plains, valleys, deserts), water bodies, plants & animals in harmony.",
            "9. Understanding Directions: North, South, East, West; compass needle; reading simple neighbourhood maps.",
            "10. Time: Morning, noon, evening, night; hours, minutes, seconds; reading clock & calendar.",
            "11. Means of Transport: Land, water, air vehicles; fuel vs eco-friendly transport; traffic signs.",
            "12. Means of Communication: Letters, telephone, smartphone, newspaper, radio, television, internet.",
            "13. The Invention of the Wheel: Early sledges & log rollers -> wooden wheel -> spoked wheel -> modern tyres & gears.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 2 EVS — Unit Test 1 (Myself, Family, Needs, Clothes & Houses)",
      description:
        "Covers Chapters 1 to 6: Identity, Family, Good Habits, Basic Needs, Clothes, and Houses.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Get to Know Me",
        "Our Family",
        "Good Habits",
        "Air, Water, Food and Shelter",
        "Clothes",
        "Houses",
      ],
    },
    {
      title: "Class 2 EVS — Unit Test 2 (Neighbourhood, Earth, Directions, Time & Inventions)",
      description:
        "Covers Chapters 7 to 13: Neighbourhood Services, World Around Me, Directions, Time, Transport, Communication, and The Wheel.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Services in the Neighbourhood",
        "World Around Me",
        "Understanding Directions",
        "Time",
        "Means of Transport",
        "Means of Communication",
        "The Invention of the Wheel",
      ],
    },
  ],
  chapters: [
    {
      title: "Get to Know Me",
      description:
        "Ch. 1 — Exploring personal identity, hobbies, likes/dislikes, how we grow and change, and appreciating differences.",
      htmlContent: `
        <h2>1. Learning Objectives & Who Am I?</h2>
        <p>There is nobody in the whole world quite like <strong>YOU</strong>! Even twins have different fingerprints and favourite stories. In <strong>Get to Know Me</strong>, we celebrate our name, birthday, hobbies, talents, and how we grow every year from a tiny baby into a smart Class 2 student!</p>
        <ul>
          <li>Share personal details safely: name, age, birthday, school, and hobbies.</li>
          <li>Observe how our height, weight, and skills grow as we get older.</li>
          <li>Respect that every friend has different likes and talents.</li>
        </ul>

        <h2>2. My Identity Card & Growth Table</h2>
        <table>
          <thead>
            <tr>
              <th>Stage of Growth</th>
              <th>What You Could Do</th>
              <th>Who Helps You</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Baby (Infant)</strong></td><td>Drink milk, cry, crawl, smile</td><td>Parents &amp; elders do everything</td></tr>
            <tr><td><strong>Toddler (2–4 yrs)</strong></td><td>Walk, run, speak short sentences</td><td>Needs help dressing &amp; eating</td></tr>
            <tr><td><strong>Child (Class 2)</strong></td><td>Read books, ride a bicycle, tie shoelaces, help at home</td><td>Learns independently with guidance</td></tr>
          </tbody>
        </table>

        <h2>3. Hobbies & Unique Talents</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">What Is a Hobby?</span>
          <p>A <strong>hobby</strong> is an activity you love doing in your free time for fun—like drawing, singing, gardening, reading storybooks, playing chess, or cycling! Having a hobby keeps your mind cheerful and creative.</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Introducing Yourself Clearly</span>
          <p><strong>Question:</strong> Write 3 sentences introducing yourself to a new classmate.</p>
          <p><strong>Answer:</strong> <em>"Hello! My name is Aarav and I am 7 years old. I study in Class 2. My favourite hobby is painting animals and riding my bicycle!"</em></p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Safe vs Private Information</span>
          <p><strong>Question:</strong> Is it safe to share your home address and parents' phone number with a complete stranger online or on the street?</p>
          <p><strong>Answer:</strong> <strong>No!</strong> Share personal contact details only with trusted adults (parents, teachers, or school ID card), never with strangers.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Respecting Differences</span>
          <p><strong>Question:</strong> Your best friend loves cricket while you love drawing. Can you still be great friends?</p>
          <p><strong>Answer:</strong> <strong>Yes!</strong> Different hobbies make friendships even more interesting because we can learn new games and skills from each other.</p>
        </div>

        <h2>5. Common Mistakes & Safety Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Safety Reminder</span>
          <p>Always memorise your parents' full names and one mobile phone number in case you ever get separated in a crowded place.</p>
        </div>
      `,
      questions: [
        {
          text: "What do we call an activity you enjoy doing in your free time, such as painting or gardening?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A hobby" },
            { id: "b", text: "A punishment" },
            { id: "c", text: "An illness" },
            { id: "d", text: "A traffic rule" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A hobby is a pleasant activity you choose to do in your free time.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of your body has patterns that are completely unique to only you?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fingerprints" },
            { id: "b", text: "Shoes" },
            { id: "c", text: "School bag" },
            { id: "d", text: "Uniform" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Every single person in the world has unique fingerprint swirls.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "As we grow from a baby to a Class 2 child, we learn to do more tasks on our own.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Growth brings new abilities like walking, reading, writing, and dressing ourselves.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL details that belong on your school Identity Card (ID card):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Your full name" },
            { id: "b", text: "Class and section" },
            { id: "c", text: "Parent's contact number" },
            { id: "d", text: "Neighbour's grocery bill" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A school ID card lists your name, class/section, school name, and parent's emergency phone number.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At which stage of growth can a child usually read books, ride a bicycle, and tie shoelaces with only a little guidance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Baby (Infant)" },
            { id: "b", text: "Child (Class 2)" },
            { id: "c", text: "Newborn" },
            { id: "d", text: "Toddler (1 year old)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "As we grow from a baby to a Class 2 child, we gain the strength and skills to read, ride a bicycle, and tie shoelaces.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should you NOT share your home address or parents' phone number with a stranger on the street or online?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because numbers are too hard to remember" },
            { id: "b", text: "For safety—personal contact details should only be shared with trusted adults" },
            { id: "c", text: "Because strangers prefer hobbies" },
            { id: "d", text: "Because addresses change every hour" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "For personal safety, keep your home address and parents' phone number private and share them only with trusted adults like parents or teachers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Your best friend loves playing chess while you love gardening. What does this show about good friendships?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "You cannot be friends unless you have identical hobbies" },
            { id: "b", text: "Friends can enjoy different hobbies and learn new skills from each other" },
            { id: "c", text: "One friend must give up their hobby forever" },
            { id: "d", text: "Only twins can be friends" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Everyone is unique with different likes and talents, and different hobbies make friendships richer because we learn from each other.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Identical twins always have the exact same fingerprint patterns.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Even identical twins have completely unique fingerprints—there is nobody else in the world quite like you.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL tasks that a tiny baby (infant) usually CANNOT do on their own:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tie shoelaces" },
            { id: "b", text: "Ride a bicycle" },
            { id: "c", text: "Read a storybook" },
            { id: "d", text: "Smile or cry" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Babies smile, cry, drink milk, and crawl, while reading, cycling, and tying shoelaces are skills learned as a growing child.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Our Family",
      description:
        "Ch. 2 — Family structures (nuclear, joint, single-parent), family tree, maternal vs paternal relatives, and caring for elders.",
      htmlContent: `
        <h2>1. Learning Objectives & Family Bonds</h2>
        <p>A <strong>family</strong> is our first school of love, care, and sharing! In Class 2, we explore the branches of a <strong>Family Tree</strong>, understand <em>paternal</em> (father's side) vs <em>maternal</em> (mother's side) relatives, and appreciate every family type.</p>
        <ul>
          <li>Identify <strong>Nuclear</strong>, <strong>Joint</strong>, and <strong>Single-Parent</strong> families.</li>
          <li>Name paternal and maternal relatives accurately.</li>
          <li>Respect elders and share responsibilities at home.</li>
        </ul>

        <h2>2. Family Relationships Table</h2>
        <table>
          <thead>
            <tr>
              <th>Relationship</th>
              <th>Father's Side (Paternal)</th>
              <th>Mother's Side (Maternal)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Grandparents</strong></td><td>Dada ji (Grandfather) &amp; Dadi ji (Grandmother)</td><td>Nana ji (Grandfather) &amp; Nani ji (Grandmother)</td></tr>
            <tr><td><strong>Uncle &amp; Aunt</strong></td><td>Chacha-Chachi / Tau-Tai / Bua-Fufa</td><td>Mama-Mami / Mausi-Mausa</td></tr>
            <tr><td><strong>Brother / Sister</strong></td><td colspan="2">Real brothers &amp; sisters = <strong>Siblings</strong> | Uncle/Aunt's children = <strong>Cousins</strong></td></tr>
          </tbody>
        </table>

        <h2>3. Types of Families</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Every Family Is Special!</span>
          <ul>
            <li><strong>Nuclear (Small) Family:</strong> Parents and their children living together.</li>
            <li><strong>Joint (Large) Family:</strong> Grandparents, parents, uncles, aunts, and cousins sharing one home.</li>
            <li><strong>Single-Parent Family:</strong> Children living happily with either mother or father.</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Maternal vs Paternal Relatives</span>
          <p><strong>Question:</strong> Who is your <strong>Mama ji</strong>, and who is your <strong>Chacha ji</strong>?</p>
          <p><strong>Answer:</strong> <strong>Mama ji</strong> is your mother's brother (maternal uncle), and <strong>Chacha ji</strong> is your father's younger brother (paternal uncle).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Reading a Family Tree</span>
          <p><strong>Question:</strong> On a family tree, who sits at the top—<em>grandparents</em> or <em>grandchildren</em>?</p>
          <p><strong>Answer:</strong> <strong>Grandparents</strong> (the oldest generation) sit at the top, followed by parents/uncles/aunts in the middle, and children/cousins at the bottom!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Family Traditions</span>
          <p><strong>Question:</strong> Name two occasions when extended family members gather together joyfully.</p>
          <p><strong>Answer:</strong> Festivals (like Diwali, Eid, Onam, Christmas), weddings, and grandparents' birthdays!</p>
        </div>

        <h2>5. Values & Family Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Care &amp; Respect</span>
          <p>Spend time listening to your grandparents' childhood stories—they hold wisdom, love, and family history!</p>
        </div>
      `,
      questions: [
        {
          text: "What do we call the children of our uncle and aunt?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Neighbours" },
            { id: "b", text: "Cousins" },
            { id: "c", text: "Parents" },
            { id: "d", text: "Classmates" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Your uncle and aunt's children are your cousins.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Your mother's mother and father are your:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Maternal grandparents (Nani and Nana)" },
            { id: "b", text: "Paternal grandparents (Dadi and Dada)" },
            { id: "c", text: "Cousins" },
            { id: "d", text: "Siblings" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Relatives on your mother's side are maternal relatives (Nana and Nani).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Brothers and sisters who have the same parents are called siblings.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Siblings are your own brothers and sisters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that make a family happy and strong:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Helping each other with daily work" },
            { id: "b", text: "Caring for grandparents and younger siblings" },
            { id: "c", text: "Celebrating festivals and meals together" },
            { id: "d", text: "Never talking politely at home" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Helping, caring for elders/younger kids, and celebrating together strengthen family bonds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What do we call a large family where grandparents, parents, uncles, aunts, and cousins all live together in one home?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nuclear family" },
            { id: "b", text: "Joint family" },
            { id: "c", text: "Single-parent family" },
            { id: "d", text: "Neighbourhood family" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A Joint family is a large family where grandparents, parents, uncles, aunts, and cousins share one home.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who is your 'Mama ji'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Your father's younger brother" },
            { id: "b", text: "Your mother's brother (maternal uncle)" },
            { id: "c", text: "Your father's father" },
            { id: "d", text: "Your aunt's daughter" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Mama ji is your mother's brother (maternal uncle), whereas Chacha ji is your father's younger brother.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a Family Tree diagram, which generation sits at the very TOP?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Grandchildren and cousins" },
            { id: "b", text: "Grandparents (the oldest generation)" },
            { id: "c", text: "School friends" },
            { id: "d", text: "Only pets" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Grandparents sit at the top of a Family Tree, followed by parents/uncles/aunts in the middle, and children/cousins below.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A nuclear family consists of parents and their children living together.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! A nuclear (small) family has parents and their children living together.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL relatives who belong to your father's side (paternal relatives):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Dada ji and Dadi ji" },
            { id: "b", text: "Chacha ji and Chachi ji" },
            { id: "c", text: "Bua ji and Fufa ji" },
            { id: "d", text: "Nana ji and Nani ji" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Dada-Dadi, Chacha-Chachi, and Bua-Fufa are paternal (father's side) relatives. Nana-Nani are maternal (mother's side) grandparents.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Good Habits",
      description:
        "Ch. 3 — Personal hygiene, good sitting/standing posture, outdoor exercise, adequate sleep, polite manners, and healthy screen habits.",
      htmlContent: `
        <h2>1. Learning Objectives & Building Super Habits</h2>
        <p>Good habits are like invisible superpowers—they keep your body energetic, your mind sharp, and your friends happy around you! Let's check our hygiene, posture, exercise, and politeness checklist.</p>
        <ul>
          <li>Practice daily <strong>cleanliness</strong> and <strong>good posture</strong> (sitting/standing straight).</li>
          <li>Balance study, outdoor play, and <strong>9–10 hours of sleep</strong>.</li>
          <li>Use polite magic words and keep shared spaces clean.</li>
        </ul>

        <h2>2. Complete Good Habits vs Bad Habits Table</h2>
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Good Habit (Do!)</th>
              <th>Bad Habit (Avoid!)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Cleanliness</strong></td><td>Brush twice daily; bathe; trim nails; wash hands</td><td>Biting nails; skipping bath; eating with dirty hands</td></tr>
            <tr><td><strong>Posture</strong></td><td>Sit &amp; stand straight with shoulders relaxed</td><td>Slouching or bending over books while reading</td></tr>
            <tr><td><strong>Health &amp; Play</strong></td><td>Play outdoors daily; drink water; sleep early</td><td>Watching mobile/TV for hours; sleeping late</td></tr>
            <tr><td><strong>Manners</strong></td><td>Say Please, Thank you, Sorry; wait in a queue</td><td>Pushing in lines; shouting; littering</td></tr>
          </tbody>
        </table>

        <h2>3. Why Does Posture Matter?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sit Tall Like a Tree!</span>
          <p>Sitting with a curved, slouched back tires your spine and hurts your neck and eyes. Keep your back straight against the chair, feet flat on the floor, and hold books at a comfortable distance in bright light!</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Healthy Eyes While Reading</span>
          <p><strong>Question:</strong> Should you read a storybook while lying down in a dim room or sitting straight in good light?</p>
          <p><strong>Answer:</strong> <strong>Sitting straight in good, bright light</strong>—reading in dim light strains and tires your eyes.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Queue Etiquette</span>
          <p><strong>Question:</strong> At the school water tap or bus stop, everyone wants to go first. What is the right habit?</p>
          <p><strong>Answer:</strong> Stand neatly in a <strong>queue (line)</strong> and wait patiently for your turn without pushing!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Sleep &amp; Screen Time</span>
          <p><strong>Question:</strong> Why is playing outdoors better than staring at a phone screen before bedtime?</p>
          <p><strong>Answer:</strong> Outdoor play makes muscles strong, gives fresh air, and helps you fall into a deep, restful sleep at night!</p>
        </div>

        <h2>5. Daily Habit Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Healthy Body = Happy Mind!</span>
          <p>Remember: <strong>"Early to bed and early to rise, makes a child healthy, wealthy, and wise!"</strong></p>
        </div>
      `,
      questions: [
        {
          text: "What is the proper way to sit while studying at a desk?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Slouched sideways with nose touching the page" },
            { id: "b", text: "With a straight back in bright light" },
            { id: "c", text: "Lying flat in the dark" },
            { id: "d", text: "Standing on one leg on the chair" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sitting straight with good light protects both your spine and your eyesight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What should students do when boarding the school bus or drinking water at a tap?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Push everyone aside" },
            { id: "b", text: "Stand neatly in a queue and wait for their turn" },
            { id: "c", text: "Run and shout loudly" },
            { id: "d", text: "Jump through the window" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Waiting patiently in a queue is polite and prevents accidents.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Getting 9 to 10 hours of sleep each night helps children grow strong and stay alert at school.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Restful sleep recharges the brain and helps the body grow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that keep us healthy and polite:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Playing outdoor games every day" },
            { id: "b", text: "Washing hands with soap before eating" },
            { id: "c", text: "Saying Thank you and Please" },
            { id: "d", text: "Throwing wrappers on the classroom floor" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Outdoor play, handwashing, and polite words are great habits; littering is a bad habit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the healthiest way to read a storybook at home?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lying down in a dark room" },
            { id: "b", text: "Sitting straight in good, bright light" },
            { id: "c", text: "Holding the book two inches from your nose" },
            { id: "d", text: "Slouching sideways on a sofa" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sitting straight with good, bright light protects both your spine posture and your eyes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should we avoid sitting with a curved, slouched back while studying?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It tires your spine and strains your neck and eyes" },
            { id: "b", text: "It makes the chair disappear" },
            { id: "c", text: "It erases pencil marks" },
            { id: "d", text: "It turns bright light into dark" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Slouching tires your back muscles and strains your neck and eyes, whereas sitting tall keeps your body comfortable.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is playing outdoors in the evening better than watching a phone screen right before bedtime?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Outdoor play builds strong muscles, gives fresh air, and helps you sleep deeply" },
            { id: "b", text: "Phone screens make you jump higher" },
            { id: "c", text: "Outdoor play lets you skip bathing forever" },
            { id: "d", text: "Watching screens for hours makes eyes sharper" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Outdoor games exercise your body in fresh air and help you fall into a healthy, restful sleep at night.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Biting your nails and eating lunch with unwashed hands are healthy daily habits.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Biting nails and eating with dirty hands pass germs into our body. Always trim nails and wash hands with soap.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL polite 'magic words' we should use every day:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Please" },
            { id: "b", text: "Thank you" },
            { id: "c", text: "Sorry" },
            { id: "d", text: "Push" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Please, Thank you, and Sorry are polite magic words that make everyone around us feel respected.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Air, Water, Food and Shelter",
      description:
        "Ch. 4 — Understanding the four basic needs of all living beings, keeping air and water clean, balanced food, and shelter.",
      htmlContent: `
        <h2>1. Learning Objectives & Our Four Basic Needs</h2>
        <p>Toys and video games are nice to have, but can we live without them? Yes! What are the things we <strong>cannot live without</strong>? All living things—people, animals, and plants—need <strong>Air, Water, Food,</strong> and <strong>Shelter</strong>!</p>
        <ul>
          <li>Explain why <strong>Air, Water, Food,</strong> and <strong>Shelter</strong> are basic needs.</li>
          <li>Learn how to keep air fresh and drinking water safe.</li>
          <li>Identify the three food groups on a healthy plate.</li>
        </ul>

        <h2>2. The Four Basic Needs Table</h2>
        <table>
          <thead>
            <tr>
              <th>Basic Need</th>
              <th>Why We Need It</th>
              <th>How to Protect It</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Air</strong></td><td>We breathe oxygen every second to live</td><td>Plant more trees; avoid burning plastic/crackers</td></tr>
            <tr><td><strong>Water</strong></td><td>Helps digest food, cools body, cleans</td><td>Boil/filter drinking water; never waste or pollute rivers</td></tr>
            <tr><td><strong>Food</strong></td><td>Gives energy, builds muscles, fights illness</td><td>Eat fresh balanced meals; never waste food</td></tr>
            <tr><td><strong>Shelter</strong></td><td>Protects us from heat, cold, rain, wild animals</td><td>Keep our home clean, airy, and sunlit</td></tr>
          </tbody>
        </table>

        <h2>3. Special Fact: Plants Need Shelter?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Living Things &amp; Their Homes!</span>
          <p>Human beings live in houses; birds build <strong>nests</strong>; rabbits dig <strong>burrows</strong>; lions rest in <strong>dens</strong>; and trees themselves act as shelter for squirrels, owls, and monkeys!</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Identifying a Basic Need</span>
          <p><strong>Question:</strong> Which of these is a <strong>basic need</strong> rather than just a want: <em>clean drinking water</em> or <em>a remote-control car</em>?</p>
          <p><strong>Answer:</strong> <strong>Clean drinking water</strong> is a basic need because we cannot survive without water!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Should Windows Be Open for Fresh Air?</span>
          <p><strong>Question:</strong> Why do good houses have windows that let sunlight and fresh air enter?</p>
          <p><strong>Answer:</strong> Fresh air gives us clean oxygen to breathe, and sunlight naturally kills harmful germs inside rooms!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Safe Drinking Water</span>
          <p><strong>Question:</strong> Name two easy ways to make tap or well water safe for drinking at home.</p>
          <p><strong>Answer:</strong> <strong>Boiling</strong> the water (and cooling it) or using a clean <strong>water filter / purifier</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Eco Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Care for Earth's Gifts!</span>
          <p>Remember: Smoke from factories and too many cars pollutes <strong>air</strong>, while garbage pollutes <strong>water</strong>. Walk or cycle short distances and plant trees!</p>
        </div>
      `,
      questions: [
        {
          text: "Which of the following are the FOUR basic needs of human beings to survive?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Toys, television, cake, and shoes" },
            { id: "b", text: "Air, water, food, and shelter" },
            { id: "c", text: "Bicycles, phones, gold, and balloons" },
            { id: "d", text: "Pencils, erasers, glue, and paper" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Air, water, food, and shelter are the four essential basic needs for survival.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What do green trees give us that keeps our air fresh and helps us breathe?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Oxygen" },
            { id: "b", text: "Plastic" },
            { id: "c", text: "Black smoke" },
            { id: "d", text: "Dust" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Plants release fresh oxygen gas, which humans and animals breathe to live.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Boiling or filtering water helps remove germs and makes it safe to drink.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Boiling kills harmful germs in water, making it safe to drink.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL actions that help keep our AIR and WATER clean:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Planting more trees" },
            { id: "b", text: "Never throwing garbage into rivers or ponds" },
            { id: "c", text: "Walking or cycling for short trips" },
            { id: "d", text: "Burning plastic waste on the street" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Planting trees, keeping rivers trash-free, and cycling reduce pollution. Burning plastic releases toxic smoke.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should good houses have open windows that let in fresh air and morning sunlight?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To let mosquitoes sleep indoors" },
            { id: "b", text: "Fresh air gives us clean oxygen to breathe and sunlight kills harmful germs" },
            { id: "c", text: "To make the walls dirty" },
            { id: "d", text: "To blow away furniture" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sunlight naturally kills germs inside rooms, and fresh air supplies clean oxygen for breathing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pair correctly matches an animal with its natural shelter?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bird — nest; Rabbit — burrow" },
            { id: "b", text: "Lion — nest; Bird — burrow" },
            { id: "c", text: "Rabbit — den; Lion — river" },
            { id: "d", text: "Squirrel — underground ocean" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Birds build nests, rabbits dig burrows, and lions rest in dens.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of these is a BASIC NEED for human survival rather than just a want?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A remote-control racing car" },
            { id: "b", text: "Clean drinking water" },
            { id: "c", text: "A video game console" },
            { id: "d", text: "A plastic party trumpet" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We can live happily without toys or video games, but no living being can survive without clean water, air, food, and shelter.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A green tree itself acts as a natural shelter for squirrels, owls, and monkeys.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Many birds and animals live safely among tree branches and hollows.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL pairs that correctly match a Basic Need with why living beings need it:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Food — gives energy and builds muscles" },
            { id: "b", text: "Water — helps digest food and cools the body" },
            { id: "c", text: "Shelter — protects us from heat, cold, rain, and wild animals" },
            { id: "d", text: "Video games — give oxygen to breathe" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Food gives energy, water cools the body and aids digestion, and shelter protects us from harsh weather. Video games are not a basic need.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Clothes",
      description:
        "Ch. 5 — Natural fibres (cotton, wool, silk, jute) vs synthetic fibres, traditional Indian dresses, uniforms, and caring for clothes.",
      htmlContent: `
        <h2>1. Learning Objectives & Stories Behind Our Clothes</h2>
        <p>Touch your cotton T-shirt and then a woollen sweater—they feel so different! Clothes are woven from threads called <strong>fibres</strong>. Some fibres come from <strong>plants</strong> or <strong>animals</strong> (Natural Fibres), while others are made by humans in factories (Synthetic Fibres).</p>
        <ul>
          <li>Identify <strong>natural fibres</strong>: Cotton, Jute (plants) and Wool, Silk (animals).</li>
          <li>Know traditional Indian dresses across states and special uniforms.</li>
        </ul>

        <h2>2. Fibres & Fabrics Table</h2>
        <table>
          <thead>
            <tr>
              <th>Fibre</th>
              <th>Where Does It Come From?</th>
              <th>Season / Use</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Cotton</strong></td><td>Cotton plant (cotton pods)</td><td>Summer — cool, soft, airy</td></tr>
            <tr><td><strong>Wool</strong></td><td>Sheep's thick hair (fleece)</td><td>Winter — warm sweaters, shawls, caps</td></tr>
            <tr><td><strong>Silk</strong></td><td>Silkworm's cocoon!</td><td>Festivals &amp; weddings — smooth, shiny</td></tr>
            <tr><td><strong>Nylon / Polyester</strong></td><td>Man-made in factories</td><td>Raincoats, umbrellas, sports jerseys (dries fast!)</td></tr>
          </tbody>
        </table>

        <h2>3. Traditional Dresses & Uniforms</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Clothes Around India &amp; Work Uniforms</span>
          <ul>
            <li>Traditional Indian outfits include <strong>Saree, Salwar-Kameez, Kurta-Pajama, Dhoti, Lehnga-Choli,</strong> and <strong>Mundu</strong>.</li>
            <li>Special protective uniforms: <strong>Firefighters</strong> wear fire-resistant coats; <strong>Astronauts</strong> wear spacesuits; <strong>Doctors</strong> wear clean white aprons!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Plant vs Animal Fibres</span>
          <p><strong>Question:</strong> Which two natural fibres come from <strong>animals</strong>: <em>cotton, wool, silk, jute</em>?</p>
          <p><strong>Answer:</strong> <strong>Wool</strong> (from sheep) and <strong>Silk</strong> (from silkworms)! Cotton and jute come from plants.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Are Raincoats Made of Plastic/Nylon?</span>
          <p><strong>Question:</strong> Why don't we make raincoats out of thick cotton?</p>
          <p><strong>Answer:</strong> Cotton soaks up water and gets wet, whereas waterproof plastic or nylon lets raindrops slide right off!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Caring for Woollen Sweaters</span>
          <p><strong>Question:</strong> How should winter woollen clothes be stored when summer arrives?</p>
          <p><strong>Answer:</strong> Wash and dry them well in sunlight, then fold and store them neatly in a closed box (often with dried neem leaves to keep insects away)!</p>
        </div>

        <h2>5. Common Mistakes & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <p><strong>Silk</strong> is an <em>animal</em> fibre produced by the silkworm—not a plant fibre!</p>
        </div>
      `,
      questions: [
        {
          text: "Which insect spins fine threads around itself to give us shiny SILK?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Silkworm" },
            { id: "b", text: "Honeybee" },
            { id: "c", text: "Mosquito" },
            { id: "d", text: "Ant" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Silkworms spin cocoons made of natural silk thread.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Cotton fibre is obtained from:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cotton plants" },
            { id: "b", text: "Sheep" },
            { id: "c", text: "Cows" },
            { id: "d", text: "Rocks" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Soft white cotton bolls grow on the cotton plant.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Woollen clothes trap body heat and keep us warm during winter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Wool is fluffy and traps warm air close to our body.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL natural fibres (coming from plants or animals):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cotton" },
            { id: "b", text: "Wool" },
            { id: "c", text: "Silk" },
            { id: "d", text: "Plastic" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cotton (plant), wool (sheep), and silk (silkworm) are natural fibres. Plastic is man-made.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which natural fibre is cool, soft, and airy, making it the best choice for hot summer clothes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wool" },
            { id: "b", text: "Cotton" },
            { id: "c", text: "Nylon raincoat" },
            { id: "d", text: "Heavy fur" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Cotton comes from cotton plant pods and lets air pass easily while absorbing sweat, keeping us cool in summer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are raincoats and umbrellas made of nylon or waterproof plastic instead of thick cotton?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cotton absorbs water and gets soaked, while nylon/plastic is waterproof" },
            { id: "b", text: "Plastic keeps you warm like a sweater" },
            { id: "c", text: "Cotton turns into wool in rain" },
            { id: "d", text: "Nylon grows on cotton plants" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Waterproof man-made fibres like nylon let raindrops slide off and dry quickly without soaking you.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How should woollen sweaters be cared for and stored when summer arrives?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Leave them damp in a dark corner" },
            { id: "b", text: "Wash and dry them well in sunlight, then store neatly in a closed box with dried neem leaves" },
            { id: "c", text: "Throw them away every March" },
            { id: "d", text: "Soak them in water all summer" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Washing, drying in sunlight, and storing in a closed box with dried neem leaves protects woollen clothes from insects and dampness.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Jute is a natural plant fibre, whereas Nylon and Polyester are man-made synthetic fibres.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Jute and cotton come from plants, whereas nylon and polyester are made by humans in factories.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL traditional Indian dresses mentioned in this lesson:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Saree" },
            { id: "b", text: "Kurta-Pajama" },
            { id: "c", text: "Lehnga-Choli" },
            { id: "d", text: "Astronaut spacesuit" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Saree, Kurta-Pajama, and Lehnga-Choli (along with Salwar-Kameez, Dhoti, and Mundu) are traditional Indian outfits. A spacesuit is a special protective uniform.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Houses",
      description:
        "Ch. 6 — Kutcha vs Pucca houses, special shelters (igloo, houseboat, tent, caravan, stilt house), and people who build our homes.",
      htmlContent: `
        <h2>1. Learning Objectives & Homes Around the World</h2>
        <p>Why do houses in snowy mountains have sloping roofs, while houses in deserts have thick flat mud walls? Because people build <strong>houses</strong> using local materials suited to their weather! Let's explore <strong>Kutcha</strong>, <strong>Pucca</strong>, and <strong>Special Houses</strong>.</p>
        <ul>
          <li>Compare <strong>Kutcha houses</strong> and <strong>Pucca houses</strong>.</li>
          <li>Identify special homes: <strong>Igloo, Tent, Houseboat, Caravan, Stilt House</strong>.</li>
          <li>Thank the helpers who build a house (architect, mason, carpenter, plumber, electrician).</li>
        </ul>

        <h2>2. Types of Houses Table</h2>
        <table>
          <thead>
            <tr>
              <th>House Type</th>
              <th>Built With</th>
              <th>Where Seen / Special Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Kutcha House</strong> (Hut)</td><td>Mud, straw, bamboo, dry leaves</td><td>Villages; cool in summer, less strong in storms</td></tr>
            <tr><td><strong>Pucca House</strong> (Bungalow / Flat)</td><td>Bricks, cement, steel, concrete, glass</td><td>Towns &amp; cities; very strong and long-lasting</td></tr>
            <tr><td><strong>Igloo</strong></td><td>Blocks of hard snow/ice</td><td>Very cold snowy polar regions</td></tr>
            <tr><td><strong>Stilt House</strong></td><td>Bamboo/wood raised high on poles</td><td>Heavy-rainfall / flood areas (like Assam)</td></tr>
            <tr><td><strong>Houseboat</strong></td><td>Wood floating on water</td><td>Lakes &amp; backwaters (Kashmir's Dal Lake, Kerala)</td></tr>
            <tr><td><strong>Tent / Caravan</strong></td><td>Canvas cloth / House on wheels</td><td>Camping, scouts, travellers who move often</td></tr>
          </tbody>
        </table>

        <h2>3. Who Helps Build a House?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Team of House Builders</span>
          <ul>
            <li><strong>Architect:</strong> Draws the plan/map of the house.</li>
            <li><strong>Mason:</strong> Lays bricks and cement walls.</li>
            <li><strong>Carpenter:</strong> Makes wooden doors, windows, and cupboards.</li>
            <li><strong>Plumber:</strong> Fits water pipes and taps.</li>
            <li><strong>Electrician:</strong> Fixes wires, switches, lights, and fans.</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Why Do Mountain Houses Have Sloping Roofs?</span>
          <p><strong>Question:</strong> Houses in places with heavy rain or snowfall have sloping roofs instead of flat roofs. Why?</p>
          <p><strong>Answer:</strong> Sloping roofs let rainwater and heavy snow <strong>slide right off easily</strong> so they do not collect on the roof and cause leaks!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Matching Builder to Job</span>
          <p><strong>Question:</strong> Your kitchen tap is leaking and a wooden door hinge is loose. Whom should your parents call?</p>
          <p><strong>Answer:</strong> Call a <strong>Plumber</strong> to fix the leaking tap and a <strong>Carpenter</strong> to repair the wooden door!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Temporary vs Permanent Houses</span>
          <p><strong>Question:</strong> Why are a <em>tent</em> and a <em>caravan</em> called temporary/movable houses?</p>
          <p><strong>Answer:</strong> A tent can be folded and carried anywhere, and a caravan has wheels so it can drive from place to place!</p>
        </div>

        <h2>5. Clean Home Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">What Makes a Good House?</span>
          <p>A good house does not have to be huge—it should be <strong>clean, well-lit, airy</strong> (with wire mesh to keep mosquitoes out), and have clean drinking water and toilets.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Houses — Special Homes & Builders Quick Sheet",
          description: "Quick match chart for special house types and house-building helpers.",
          htmlContent: `
            <h2>Special Houses &amp; Helpers</h2>
            <ul>
              <li><strong>Igloo:</strong> Snow | <strong>Houseboat:</strong> Water | <strong>Stilt House:</strong> Raised on poles | <strong>Tent:</strong> Canvas</li>
              <li><strong>Mason:</strong> Bricks | <strong>Carpenter:</strong> Wood | <strong>Plumber:</strong> Pipes | <strong>Electrician:</strong> Lights/Wires</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A house made of bricks, cement, and iron rods that lasts for many years is called a:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kutcha house" },
            { id: "b", text: "Pucca house" },
            { id: "c", text: "Tent" },
            { id: "d", text: "Igloo" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Pucca houses are strong permanent buildings made of bricks, cement, steel, and concrete.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who fits and repairs water pipes and taps in our house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Carpenter" },
            { id: "b", text: "Plumber" },
            { id: "c", text: "Painter" },
            { id: "d", text: "Mason" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A plumber installs and repairs water pipes, taps, and sinks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An igloo is a dome-shaped house built from blocks of snow and ice.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In very cold snowy regions, igloos are built with compact snow blocks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL houses that are movable or built for special places:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Houseboat (floats on lakes)" },
            { id: "b", text: "Tent (foldable cloth shelter)" },
            { id: "c", text: "Caravan (house on wheels)" },
            { id: "d", text: "Skyscraper apartment tower" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Houseboats, tents, and caravans are special/movable shelters. Skyscrapers are fixed pucca buildings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which special house is built of bamboo or wood raised high on poles in heavy-rainfall areas like Assam?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Igloo" },
            { id: "b", text: "Stilt house" },
            { id: "c", text: "Caravan" },
            { id: "d", text: "Tent" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Stilt houses are raised high on wooden or bamboo poles to stay safe above floodwater and heavy rain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do houses in snowy mountains and heavy-rain areas have sloping roofs instead of flat roofs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "So rainwater and heavy snow slide off easily without collecting or leaking" },
            { id: "b", text: "So cars can park on the roof" },
            { id: "c", text: "Because bricks cannot stand straight" },
            { id: "d", text: "To block all sunlight" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sloping roofs shed rainwater and snow smoothly so heavy loads do not pile up or leak into the house.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A wooden door hinge in your house is loose and a bedroom fan switch needs repair. Which two helpers should your parents call?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plumber and Postman" },
            { id: "b", text: "Carpenter and Electrician" },
            { id: "c", text: "Architect and Baker" },
            { id: "d", text: "Mason and Doctor" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A Carpenter repairs wooden doors/windows, and an Electrician fixes switches, wires, lights, and fans.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A caravan is a movable house on wheels, while a houseboat floats on lakes and backwaters.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Caravans travel on roads with wheels, and houseboats float on lakes like Kashmir's Dal Lake and Kerala's backwaters.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL materials commonly used to build a strong Pucca house:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bricks" },
            { id: "b", text: "Cement" },
            { id: "c", text: "Steel and concrete" },
            { id: "d", text: "Dry straw leaves" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Pucca houses are built with bricks, cement, concrete, steel, and glass. Mud and dry straw are used for kutcha huts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Services in the Neighbourhood",
      description:
        "Ch. 7 — Essential places in our neighbourhood (school, hospital, post office, bank, police station, fire station, market) and community helpers.",
      htmlContent: `
        <h2>1. Learning Objectives & Our Helpful Neighbourhood</h2>
        <p>The area and families living near our house form our <strong>neighbourhood</strong>! Every good neighbourhood has important public places and kind <strong>community helpers</strong> who keep us healthy, educated, safe, and supplied with daily needs.</p>
        <ul>
          <li>Identify important <strong>neighbourhood services</strong> and what each provides.</li>
          <li>Know emergency helpline numbers in India (<span class="note-formula">112</span>).</li>
          <li>Be polite and grateful to all community helpers!</li>
        </ul>

        <h2>2. Neighbourhood Places & Helpers Table</h2>
        <table>
          <thead>
            <tr>
              <th>Neighbourhood Place</th>
              <th>Community Helper(s)</th>
              <th>How They Help Us</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>School</strong></td><td>Teacher, Principal</td><td>Helps us learn to read, write, count, and grow</td></tr>
            <tr><td><strong>Hospital / Clinic</strong></td><td>Doctor, Nurse</td><td>Cares for sick/injured people and gives vaccines</td></tr>
            <tr><td><strong>Police Station</strong></td><td>Police Officer</td><td>Protects us, catches thieves, manages traffic</td></tr>
            <tr><td><strong>Fire Station</strong></td><td>Firefighter</td><td>Puts out fires and rescues people using fire engines</td></tr>
            <tr><td><strong>Post Office</strong></td><td>Postman / Postwoman</td><td>Sells stamps; delivers letters and parcels</td></tr>
            <tr><td><strong>Bank</strong></td><td>Bank Staff</td><td>Keeps money and valuables safe</td></tr>
            <tr><td><strong>Market / Grocery</strong></td><td>Shopkeeper, Greengrocer</td><td>Sells fresh fruits, vegetables, milk, and notebooks</td></tr>
          </tbody>
        </table>

        <h2>3. Emergency Helpers & Clean Neighbourhood</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Quick Help Numbers in India</span>
          <ul>
            <li><strong>All-in-One Emergency:</strong> <span class="note-formula">112</span></li>
            <li><strong>Police:</strong> <span class="note-formula">100</span> | <strong>Fire:</strong> <span class="note-formula">101</span> | <strong>Ambulance:</strong> <span class="note-formula">102 / 108</span></li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Where Should We Go?</span>
          <p><strong>Question:</strong> Where do you go to (a) post a birthday card with a stamp, (b) get medicine when you have a fever, (c) keep savings safely?</p>
          <p><strong>Answer:</strong> (a) <strong>Post Office</strong>, (b) <strong>Hospital / Clinic</strong>, (c) <strong>Bank</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Thanking Our Helpers</span>
          <p><strong>Question:</strong> Why are sanitation workers (sweepers/cleaners) among the most important helpers in our neighbourhood?</p>
          <p><strong>Answer:</strong> Because they clean our streets and collect garbage every day so our neighbourhood stays clean, smell-free, and free from diseases!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Being a Good Neighbour</span>
          <p><strong>Question:</strong> Mention two ways children can be good neighbours.</p>
          <p><strong>Answer:</strong> Keep shared parks and corridors clean, and speak softly without disturbing sick or elderly neighbours!</p>
        </div>

        <h2>5. Respect & Safety Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Always Treat Every Worker With Respect!</span>
          <p>Every honest job—doctor, teacher, cleaner, postman, guard, or shopkeeper—helps our community run smoothly. Always greet them kindly and say "Thank you"!</p>
        </div>
      `,
      questions: [
        {
          text: "Where do you go to buy postage stamps and send letters or parcels?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fire station" },
            { id: "b", text: "Post office" },
            { id: "c", text: "Hospital" },
            { id: "d", text: "Police station" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A post office handles letters, postcards, stamps, and parcels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which brave helpers arrive in a bright red truck with ladders and water hoses to put out fires?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Firefighters" },
            { id: "b", text: "Tailors" },
            { id: "c", text: "Shopkeepers" },
            { id: "d", text: "Postmen" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Firefighters from the fire station put out fires and rescue people.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A bank keeps our money and valuables safe.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Banks safeguard people's money and allow deposits and withdrawals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL important neighbourhood places and their correct services:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hospital — Doctors and nurses treat sick people" },
            { id: "b", text: "School — Teachers help children learn" },
            { id: "c", text: "Police station — Police maintain safety and order" },
            { id: "d", text: "Market — Rockets are launched to the Moon" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Hospitals treat patients, schools educate children, and police stations maintain law and safety.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which All-in-One Emergency Helpline number can people dial in India for urgent help?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "112" },
            { id: "b", text: "999" },
            { id: "c", text: "505" },
            { id: "d", text: "123" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "112 is India's all-in-one emergency helpline number (alongside 100 for Police, 101 for Fire, and 102/108 for Ambulance).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are sanitation workers (sweepers and cleaners) among the most important helpers in our neighbourhood?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They paint buses red" },
            { id: "b", text: "They clean our streets and collect garbage daily so our neighbourhood stays healthy and disease-free" },
            { id: "c", text: "They sell postage stamps" },
            { id: "d", text: "They teach maths at school" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sanitation workers keep our streets clean and waste-free every day, protecting the whole neighbourhood from germs and foul smells.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which set correctly matches three daily needs to their neighbourhood places or helpers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fresh vegetables -> Market; Vaccine -> Hospital; Traffic safety -> Police Officer" },
            { id: "b", text: "Fresh vegetables -> Post Office; Vaccine -> Bank; Traffic safety -> Shopkeeper" },
            { id: "c", text: "Savings -> Fire Station; Letters -> School; Fever medicine -> Market" },
            { id: "d", text: "Fire rescue -> Bank; Postage stamps -> Hospital; Study -> Police Station" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We buy fresh vegetables at the market, get vaccines at a hospital/clinic, and police officers manage traffic and keep us safe.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Only doctors and teachers deserve respect; other community helpers like sweepers and guards do not matter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Every honest community worker—doctor, teacher, cleaner, postman, guard, or shopkeeper—helps our neighbourhood run smoothly and deserves respect.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL ways children can be good, polite neighbours:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keep shared parks and corridors clean" },
            { id: "b", text: "Speak softly without disturbing sick or elderly neighbours" },
            { id: "c", text: "Greet community helpers politely and say 'Thank you'" },
            { id: "d", text: "Throw chocolate wrappers onto the street" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Keeping shared areas clean, being considerate of neighbours, and thanking helpers make a happy, caring neighbourhood.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "World Around Me",
      description:
        "Ch. 8 — Exploring Earth's landforms (plains, hills, mountains, valleys, deserts, islands) and water bodies (rivers, lakes, seas, oceans) plus caring for nature.",
      htmlContent: `
        <h2>1. Learning Objectives & Our Beautiful Planet Earth</h2>
        <p>Our planet <strong>Earth</strong> looks like a glowing blue-and-green marble from space! About <strong>three-fourths (most)</strong> of Earth is covered with <strong>water</strong>, and the remaining part is <strong>land</strong> shaped into flat plains, tall mountains, deep valleys, and sandy deserts!</p>
        <ul>
          <li>Name Earth's main <strong>landforms</strong>: Plain, Hill, Mountain, Valley, Desert, Island.</li>
          <li>Name Earth's <strong>water bodies</strong>: Pond, Lake, River, Sea, Ocean.</li>
          <li>Explain why Earth needs clean land, clean water, and green trees.</li>
        </ul>

        <h2>2. Landforms & Water Bodies Table</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>What It Looks Like</th>
              <th>Interesting Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Plain</strong></td><td>Flat, level stretch of land</td><td>Best for farming, houses, and roads</td></tr>
            <tr><td><strong>Hill &amp; Mountain</strong></td><td>High land; mountains are very tall with peaks</td><td>High mountain tops (like the Himalayas) stay snow-covered!</td></tr>
            <tr><td><strong>Valley</strong></td><td>Low green land between two hills/mountains</td><td>Rivers often flow through valleys</td></tr>
            <tr><td><strong>Desert</strong></td><td>Dry sandy land with very little rain</td><td>Cactus plants and camels live well here</td></tr>
            <tr><td><strong>Island</strong></td><td>Piece of land surrounded by water on all sides</td><td>Andaman &amp; Lakshadweep are Indian islands!</td></tr>
            <tr><td><strong>River vs Ocean</strong></td><td>Flowing fresh water vs huge salty water body</td><td>Rivers flow down from mountains into the sea/ocean</td></tr>
          </tbody>
        </table>

        <h2>3. Living & Non-Living World</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Living vs Non-Living Around Us</span>
          <ul>
            <li><strong>Living Things:</strong> Breathe, grow, eat/drink, move, and have young ones (humans, animals, birds, plants).</li>
            <li><strong>Non-Living Things:</strong> Do not breathe, grow, or eat (rocks, water, mountains, books, bicycles).</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Identifying Landforms</span>
          <p><strong>Question:</strong> Which landform is flat and great for growing wheat and rice? Which one is surrounded by water on all sides?</p>
          <p><strong>Answer:</strong> A <strong>Plain</strong> is flat and fertile for farming; an <strong>Island</strong> is surrounded by water on all sides!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Fresh Water vs Salty Water</span>
          <p><strong>Question:</strong> Can we drink salty ocean water straight from the sea? Which water bodies hold fresh water?</p>
          <p><strong>Answer:</strong> <strong>No</strong>, ocean/sea water is too salty to drink! <strong>Rivers, lakes, ponds, and rain</strong> provide fresh water.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Living or Non-Living?</span>
          <p><strong>Question:</strong> Is a <strong>rose plant</strong> living or non-living? Why?</p>
          <p><strong>Answer:</strong> A rose plant is <strong>Living</strong> because it needs water, air, and sunlight, grows taller, and produces flowers and seeds!</p>
        </div>

        <h2>5. Earth Care Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Protect Mother Earth!</span>
          <p>Reduce plastic bags, reuse cloth bags, and plant saplings so our hills, plains, and oceans remain healthy and clean.</p>
        </div>
      `,
      questions: [
        {
          text: "What do we call a low area of land lying between two hills or mountains?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Valley" },
            { id: "b", text: "Desert" },
            { id: "c", text: "Ocean" },
            { id: "d", text: "Island" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A valley is the low land nestled between two hills or mountains.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which huge, dry, sandy area receives very little rainfall and has cactus plants and camels?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Desert" },
            { id: "b", text: "Pond" },
            { id: "c", text: "Island" },
            { id: "d", text: "Glacier" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A desert is hot/dry and sandy with very scanty rain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A piece of land surrounded by water on all four sides is called an island.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An island has water all around it, unlike a plain or valley.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL things that are LIVING things:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mango tree" },
            { id: "b", text: "Sparrow" },
            { id: "c", text: "Puppy" },
            { id: "d", text: "Pebble" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Mango trees, sparrows, and puppies grow, breathe, and need food/water. A pebble is non-living.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "About how much of planet Earth's surface is covered with water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Almost none" },
            { id: "b", text: "About three-fourths (most of Earth)" },
            { id: "c", text: "Only one tiny pond" },
            { id: "d", text: "Exactly one-tenth" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "About three-fourths of Earth is covered with water, which is why Earth looks like a blue marble from space!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which landform is a flat, level stretch of land that is best for farming, houses, and roads?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plain" },
            { id: "b", text: "Mountain peak" },
            { id: "c", text: "Ocean" },
            { id: "d", text: "Snowy glacier" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Plains are flat, fertile stretches of land ideal for growing crops like wheat and rice and building roads and homes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Can we drink ocean water straight from the sea? Why or why not?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Yes, it tastes sweet like juice" },
            { id: "b", text: "No, ocean water is too salty; rivers, lakes, ponds, and rain provide fresh water" },
            { id: "c", text: "No, ocean water is made of solid sand" },
            { id: "d", text: "Yes, only during winter" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sea and ocean water is very salty and unsafe to drink directly; fresh water comes from rain, rivers, lakes, and ponds.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Andaman and Lakshadweep are famous examples of Indian islands surrounded by water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Both Andaman & Nicobar and Lakshadweep are island groups surrounded by sea water.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL things that are NON-LIVING things:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rocks" },
            { id: "b", text: "Water" },
            { id: "c", text: "Bicycles" },
            { id: "d", text: "A rose plant" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Rocks, water, and bicycles do not breathe, grow, or need food. A rose plant is a living thing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Understanding Directions",
      description:
        "Ch. 9 — Relative directions (left, right, front, back), the four cardinal directions (North, South, East, West), compass, and simple maps.",
      htmlContent: `
        <h2>1. Learning Objectives & Finding Your Way</h2>
        <p>Imagine guiding a friend to your house or reading a treasure map! First we use <strong>left, right, straight,</strong> and <strong>behind</strong>. Even better, we use the four fixed <strong>Cardinal Directions</strong>—<strong>North, South, East,</strong> and <strong>West</strong>—which never change even when we turn around!</p>
        <ul>
          <li>Use <strong>Left, Right, Front, Back</strong> accurately.</li>
          <li>Find <strong>North, South, East, West</strong> using the morning Sun or a <strong>magnetic compass</strong>.</li>
          <li>Read directions on a simple wall map (<span class="note-formula">Top = North</span>).</li>
        </ul>

        <h2>2. Sunrise Rule & Map Compass Table</h2>
        <table>
          <thead>
            <tr>
              <th>Direction</th>
              <th>Sunrise Trick (Facing Morning Sun)</th>
              <th>Position on a Printed Map</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>East (E)</strong></td><td>Straight in <strong>front</strong> of you (Sun rises!)</td><td><strong>Right</strong> side of the map</td></tr>
            <tr><td><strong>West (W)</strong></td><td>Directly <strong>behind</strong> you (Sun sets!)</td><td><strong>Left</strong> side of the map</td></tr>
            <tr><td><strong>North (N)</strong></td><td>To your <strong>left</strong> hand</td><td><strong>Top</strong> of the map</td></tr>
            <tr><td><strong>South (S)</strong></td><td>To your <strong>right</strong> hand</td><td><strong>Bottom</strong> of the map</td></tr>
          </tbody>
        </table>

        <h2>3. What Is a Compass?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sailors' &amp; Explorers' Best Friend</span>
          <p>Even on a cloudy day when you cannot see the Sun, a <strong>Magnetic Compass</strong> shows directions! Its little painted needle always turns to point toward <strong>North</strong>—helping pilots, ship captains, and hikers never get lost.</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Morning Sun Check</span>
          <p><strong>Question:</strong> It is 7:00 AM. Riya faces the rising Sun in the East. Which direction is toward her <strong>left</strong> arm, and which is <strong>behind</strong> her?</p>
          <p><strong>Answer:</strong> Toward her left arm is <strong>North</strong>, and behind her is <strong>West</strong>!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Reading a Simple Map</span>
          <p><strong>Question:</strong> On a classroom map of your neighbourhood, the park is drawn at the <strong>top</strong> and the school gate at the <strong>bottom</strong>. Which direction is the park from the school gate?</p>
          <p><strong>Answer:</strong> <strong>North</strong>! On maps, top always shows North and bottom shows South.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Left vs Right Turn</span>
          <p><strong>Question:</strong> Which hand do most people write with, and how can you remember Left vs Right quickly?</p>
          <p><strong>Answer:</strong> Hold both hands up with thumbs pointing inward: your <strong>Left</strong> thumb and index finger form the capital letter <strong>"L"</strong> (for <strong>L</strong>eft)!</p>
        </div>

        <h2>5. Common Mistakes & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Map vs Real Ground!</span>
          <p>On a flat map hung on a wall, <strong>North is UP</strong>, <strong>South is DOWN</strong>, <strong>East is RIGHT</strong>, and <strong>West is LEFT</strong> (remember <em>"N-E-W-S"</em>!). Do not swap East and West on a map!</p>
        </div>
      `,
      questions: [
        {
          text: "Which instrument has a magnetic needle that always points North to help travellers find directions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thermometer" },
            { id: "b", text: "Compass" },
            { id: "c", text: "Ruler" },
            { id: "d", text: "Clock" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A magnetic compass always points North so explorers can identify all four directions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a standard map, which direction is shown at the TOP?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "South" },
            { id: "b", text: "East" },
            { id: "c", text: "West" },
            { id: "d", text: "North" },
          ],
          correctAnswers: ["d"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Standard maps always place North at the top, South at the bottom, East to the right, and West to the left.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Sun sets in the West every evening.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The Sun rises in the East and sets in the West.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL four Cardinal Directions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "South" },
            { id: "c", text: "East" },
            { id: "d", text: "West" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "North, South, East, and West are the four cardinal (main) directions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At 7:00 AM, Riya stands facing the rising morning Sun in the East. Which direction is directly behind her?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "West" },
            { id: "c", text: "South" },
            { id: "d", text: "East" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When you face East (the rising Sun), West is always directly behind your back.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When you face the rising morning Sun (East), which direction lies toward your LEFT hand?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "South" },
            { id: "c", text: "West" },
            { id: "d", text: "East" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Facing East: Front = East, Back = West, Left hand = North, Right hand = South.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a classroom map of your neighbourhood, the park is drawn at the TOP and the school gate is at the BOTTOM. Which direction is the park from the school gate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "South" },
            { id: "b", text: "East" },
            { id: "c", text: "North" },
            { id: "d", text: "West" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "On a standard map, Top is North and Bottom is South, so moving toward the top means moving North.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "On a flat wall map, East is shown on the RIGHT side and West is shown on the LEFT side.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Remember North = Up, South = Down, East = Right, and West = Left on printed maps.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL situations where a magnetic compass is especially helpful:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Finding directions on a cloudy day when the Sun is hidden" },
            { id: "b", text: "Guiding ship captains across the ocean" },
            { id: "c", text: "Helping hikers find North in a forest" },
            { id: "d", text: "Measuring the temperature of hot soup" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A magnetic compass always points North and helps travellers on cloudy days, at sea, or in forests. It does not measure temperature.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Time",
      description:
        "Ch. 10 — Units of time (seconds, minutes, hours, days, weeks, months, year), reading clocks (o'clock & half-past), and a.m. vs p.m.",
      htmlContent: `
        <h2>1. Learning Objectives & Tick-Tock Goes the Clock!</h2>
        <p>Whether catching the school bus at 7:30 AM or watching your favourite cartoon at 5:00 PM, <strong>Time</strong> keeps our whole day organized! In this chapter, we connect <strong>seconds, minutes, hours, days,</strong> and <strong>years</strong>, and learn to read clocks cleanly.</p>
        <ul>
          <li>Know key time conversions (<span class="note-formula">60 sec = 1 min</span>, <span class="note-formula">60 min = 1 hr</span>, <span class="note-formula">24 hrs = 1 day</span>).</li>
          <li>Read <strong>o'clock</strong> and <strong>half-past</strong> times on a clock face.</li>
          <li>Tell the difference between <strong>a.m.</strong> (morning) and <strong>p.m.</strong> (afternoon/evening/night).</li>
        </ul>

        <h2>2. Time Units Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Time Unit</th>
              <th>Equals</th>
              <th>What Takes About This Time?</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>1 Minute</strong></td><td><span class="note-formula">60 Seconds</span></td><td>Washing hands thoroughly or tying shoelaces</td></tr>
            <tr><td><strong>1 Hour</strong></td><td><span class="note-formula">60 Minutes</span></td><td>Watching a full movie (~2 hrs) or an evening play session</td></tr>
            <tr><td><strong>1 Day</strong></td><td><span class="note-formula">24 Hours</span></td><td>One full day and night cycle</td></tr>
            <tr><td><strong>1 Week</strong></td><td><span class="note-formula">7 Days</span></td><td>Monday to Sunday</td></tr>
            <tr><td><strong>1 Year</strong></td><td><span class="note-formula">12 Months (365 Days)</span></td><td>From one birthday to your next birthday! (366 in Leap Year)</td></tr>
          </tbody>
        </table>

        <h2>3. Reading O'Clock & Half-Past + a.m. vs p.m.</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Clock &amp; Day Rules</span>
          <ul>
            <li><strong>O'Clock:</strong> Long minute hand on <strong>12</strong> &rarr; read short hour hand (e.g., <span class="note-formula">3:00</span>).</li>
            <li><strong>Half-Past:</strong> Long minute hand halfway down on <strong>6</strong> (30 minutes!) &rarr; short hand halfway past the hour (e.g., <span class="note-formula">3:30</span> = half past 3).</li>
            <li><strong>a.m.:</strong> Midnight (12:00) to 12:00 Noon (morning school hours!).</li>
            <li><strong>p.m.:</strong> 12:00 Noon to Midnight (lunch, evening play, dinner, bedtime!).</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Morning vs Evening Time</span>
          <p><strong>Question:</strong> Should you write <strong>a.m.</strong> or <strong>p.m.</strong> for: (a) Waking up at 6:30 for school, (b) Eating dinner at 8:00 at night?</p>
          <p><strong>Answer:</strong> (a) <strong>6:30 a.m.</strong> (morning), (b) <strong>8:00 p.m.</strong> (night).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Half-Past Time</span>
          <p><strong>Question:</strong> On a clock, the minute hand points to <strong>6</strong> and the hour hand is halfway between <strong>10</strong> and <strong>11</strong>. What time is it?</p>
          <p><strong>Answer:</strong> It is <strong>10:30</strong> (half past 10)!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Minutes in Two Hours</span>
          <p><strong>Question:</strong> If 1 hour = 60 minutes, how many minutes are in <strong>2 hours</strong>?</p>
          <p><strong>Answer:</strong> <span class="note-formula">60 + 60 = 120 minutes</span>!</p>
        </div>

        <h2>5. Common Mistakes & Punctuality Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Value Time!</span>
          <p>When the minute hand is at 6 (half past 10), the hour hand has already moved past 10 toward 11—so read the smaller number <strong>10</strong> (10:30), NOT 11:30!</p>
        </div>
      `,
      questions: [
        {
          text: "How many hours are there in one full day (day and night together)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 hours" },
            { id: "b", text: "24 hours" },
            { id: "c", text: "60 hours" },
            { id: "d", text: "7 hours" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "One full day and night cycle has 24 hours (12 hours a.m. + 12 hours p.m.).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When you eat dinner at 8 o'clock at night, how do we write the time?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8:00 a.m." },
            { id: "b", text: "8:00 p.m." },
            { id: "c", text: "8:30 a.m." },
            { id: "d", text: "12:00 a.m." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Times from 12 noon to 12 midnight use p.m., so 8 o'clock at night is 8:00 p.m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "There are 60 minutes in 1 hour.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 hour = 60 minutes, and 1 minute = 60 seconds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true time facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1 minute = 60 seconds" },
            { id: "b", text: "1 week = 7 days" },
            { id: "c", text: "1 normal year = 365 days" },
            { id: "d", text: "1 hour = 10 minutes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "60 sec = 1 min, 7 days = 1 week, and 365 days = 1 year. 1 hour has 60 minutes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many months and days are there in one normal year (not a leap year)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 months and 300 days" },
            { id: "b", text: "12 months and 365 days" },
            { id: "c", text: "7 months and 24 days" },
            { id: "d", text: "12 months and 60 days" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "One normal year has 12 months and 365 days (366 days in a leap year).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a clock, the long minute hand points to 6 and the short hour hand is halfway between 10 and 11. What time is it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11:30" },
            { id: "b", text: "10:30 (half past 10)" },
            { id: "c", text: "6:10" },
            { id: "d", text: "10:00" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When the minute hand is at 6 (30 minutes) and the hour hand is past 10 toward 11, we read the smaller hour: 10:30.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If 1 hour equals 60 minutes, how many minutes are there in 2 hours?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "90 minutes" },
            { id: "b", text: "100 minutes" },
            { id: "c", text: "120 minutes" },
            { id: "d", text: "200 minutes" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "60 minutes + 60 minutes = 120 minutes in 2 hours.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "We write 'a.m.' for morning times between midnight (12:00) and 12:00 noon, such as waking up at 6:30 a.m.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Morning hours from midnight to noon use a.m., and afternoon to midnight hours use p.m.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL activities that usually happen during p.m. hours (between 12:00 noon and midnight):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Playing in the park at 5:00 p.m." },
            { id: "b", text: "Eating dinner at 8:00 p.m." },
            { id: "c", text: "Going to sleep at 9:30 p.m." },
            { id: "d", text: "Catching the morning school bus at 7:30 a.m." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Evening play (5:00), dinner (8:00), and bedtime (9:30) occur in the p.m. hours; catching the morning school bus at 7:30 is a.m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Means of Transport",
      description:
        "Ch. 11 — Land, water, and air transport, special emergency vehicles (ambulance, fire engine), fuels, and traffic safety rules.",
      htmlContent: `
        <h2>1. Learning Objectives & Moving People and Goods</h2>
        <p>From sleek metro trains underground to cargo ships crossing oceans and rescue helicopters flying to snowy hills, <strong>Means of Transport</strong> connect cities, villages, and countries! Let's also learn about <strong>special emergency vehicles</strong> and clean fuels.</p>
        <ul>
          <li>Classify Land, Water, and Air vehicles (passenger &amp; goods).</li>
          <li>Recognise special vehicles: <strong>Ambulance, Fire Engine, Police Van, Tractor</strong>.</li>
          <li>Understand fuels (petrol, diesel, CNG, electricity) vs zero-smoke cycling/walking.</li>
        </ul>

        <h2>2. Special & Everyday Vehicles Table</h2>
        <table>
          <thead>
            <tr>
              <th>Vehicle</th>
              <th>Mode</th>
              <th>Special Purpose / Fuel</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Ambulance</strong></td><td>Land (Road)</td><td>Carries sick or injured patients fast to hospital (has siren!)</td></tr>
            <tr><td><strong>Fire Engine</strong></td><td>Land (Road)</td><td>Carries water tanks, hoses, and ladders to fight fires</td></tr>
            <tr><td><strong>Metro / Electric Train</strong></td><td>Land (Tracks)</td><td>Carries hundreds of people quickly using electricity</td></tr>
            <tr><td><strong>Cargo Ship / Submarine</strong></td><td>Water</td><td>Ships carry heavy goods across seas; submarines go under water</td></tr>
            <tr><td><strong>Helicopter</strong></td><td>Air</td><td>Can land on small rooftops/hills for rescue</td></tr>
          </tbody>
        </table>

        <h2>3. Golden Road & Vehicle Safety</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Give Way to Sirens!</span>
          <ul>
            <li>When you hear an <strong>ambulance</strong> or <strong>fire engine</strong> siren, vehicles must pull to the side immediately to give them a clear path!</li>
            <li>Always fasten your <strong>seatbelt</strong> in a car and wear a <strong>helmet</strong> on a scooter/bicycle.</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Rescuing People in Floods or Mountains</span>
          <p><strong>Question:</strong> During a flood where roads are underwater and there is no airport runway, which air vehicle can hover and rescue stranded people?</p>
          <p><strong>Answer:</strong> A <strong>Helicopter</strong>! Unlike an aeroplane, a helicopter does not need a long runway and can hover in place.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Eco-Friendly Fuels</span>
          <p><strong>Question:</strong> Why are <strong>electric buses</strong> and <strong>bicycles</strong> cleaner than old smoke-blowing trucks?</p>
          <p><strong>Answer:</strong> Electric buses and bicycles do not burn petrol or diesel, so they keep city air clean and healthy!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Reading Traffic Lights &amp; Zebra Crossing</span>
          <p><strong>Question:</strong> What do the black-and-white stripes painted across a road mean?</p>
          <p><strong>Answer:</strong> That is a <strong>Zebra Crossing</strong>—the safe marked path where pedestrians cross the road when traffic stops!</p>
        </div>

        <h2>5. Common Mistakes & Safety Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Do This!</span>
          <p>Never get on or off a moving bus—wait until the vehicle comes to a complete stop!</p>
        </div>
      `,
      questions: [
        {
          text: "Which special vehicle carries patients quickly to a hospital during an emergency?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ambulance" },
            { id: "b", text: "Tractor" },
            { id: "c", text: "Cargo ship" },
            { id: "d", text: "Bulldozer" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An ambulance has medical equipment and a siren to take patients swiftly to a hospital.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which air vehicle can hover in one place and land without needing a long airport runway?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Helicopter" },
            { id: "b", text: "Submarine" },
            { id: "c", text: "Express train" },
            { id: "d", text: "Ferry boat" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Helicopters use spinning overhead blades to lift off vertically and hover, making them great for rescues.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "We should always wear a seatbelt when sitting inside a moving car.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Seatbelts protect passengers from sudden stops or bumps.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL vehicles that are eco-friendly (produce little or no smoke):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bicycle" },
            { id: "b", text: "Electric metro train" },
            { id: "c", text: "Sailboat pushed by wind" },
            { id: "d", text: "Old diesel truck blowing thick black smoke" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Bicycles, electric metros, and wind-powered sailboats do not release smoky exhaust fumes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the black-and-white stripes painted across a road where pedestrians cross safely called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Railway track" },
            { id: "b", text: "Zebra Crossing" },
            { id: "c", text: "Airport runway" },
            { id: "d", text: "Water canal" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The black-and-white stripes on a road form a Zebra Crossing, where walkers cross safely when traffic stops.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which special water vehicle can travel completely underwater beneath the sea?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cargo ship" },
            { id: "b", text: "Submarine" },
            { id: "c", text: "Rowboat" },
            { id: "d", text: "Tractor" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A submarine is built to dive and travel underwater beneath the ocean surface.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When drivers hear an ambulance or fire engine siren behind them, what is the golden road rule they must follow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Race ahead of the ambulance" },
            { id: "b", text: "Pull to the side immediately to give the emergency vehicle a clear path" },
            { id: "c", text: "Park in the middle of the road" },
            { id: "d", text: "Honk loudly at the fire engine" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Emergency vehicles carry patients or rush to put out fires, so all traffic must move aside immediately to let them pass.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "It is safe to jump on or off a moving school bus before it comes to a complete stop.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Never get on or off a moving bus—always wait until the vehicle stops completely.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL special emergency or community service vehicles mentioned in this lesson:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ambulance" },
            { id: "b", text: "Fire Engine" },
            { id: "c", text: "Police Van" },
            { id: "d", text: "Toy skateboard" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Ambulances, Fire Engines, and Police Vans (as well as Tractors) are special-purpose vehicles; a toy skateboard is not.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Means of Communication",
      description:
        "Ch. 12 — Personal vs mass communication (letters, telephone, smartphone, email, newspaper, radio, television) and safe usage.",
      htmlContent: `
        <h2>1. Learning Objectives & Sharing Messages</h2>
        <p>When you want to wish your grandmother on her birthday in another city, how do you send your love? You might call her on a <strong>telephone</strong>, send a <strong>letter</strong>, or video-chat! Sharing thoughts, news, and messages with others is called <strong>Communication</strong>.</p>
        <ul>
          <li>Compare <strong>Personal Communication</strong> (1-to-1) and <strong>Mass Communication</strong> (1-to-many).</li>
          <li>Trace how messages travelled from pigeons and letters to smartphones and the internet!</li>
          <li>Use phones and screens safely with elders' guidance.</li>
        </ul>

        <h2>2. Personal vs Mass Communication Table</h2>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Means / Tool</th>
              <th>How It Works</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Personal (1-to-1)</strong></td><td>Postcard / Letter</td><td>Written on paper, stamped, posted in a red letterbox</td></tr>
            <tr><td><strong>Personal (Instant)</strong></td><td>Telephone / Smartphone / Email</td><td>Talk live by voice/video or send instant text/email</td></tr>
            <tr><td><strong>Mass (1-to-Many)</strong></td><td>Newspaper &amp; Magazine</td><td>Printed news read by thousands every morning</td></tr>
            <tr><td><strong>Mass (Audio/Video)</strong></td><td>Radio &amp; Television (TV)</td><td>Broadcasts news, weather alerts, music, &amp; cartoons to millions</td></tr>
          </tbody>
        </table>

        <h2>3. Story of Communication Through Time</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Drumbeats &amp; Pigeons to Satellites!</span>
          <p>Long ago, people sent messages via runners, drumbeats, or trained <strong>carrier pigeons</strong>! Then came <strong>letters &amp; postal service</strong>, followed by the <strong>telephone</strong> (invented by Alexander Graham Bell), radio, TV, and today's fast <strong>internet &amp; smartphones</strong>.</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Personal vs Mass Communication</span>
          <p><strong>Question:</strong> Is a <strong>television news broadcast</strong> an example of Personal or Mass communication?</p>
          <p><strong>Answer:</strong> <strong>Mass communication</strong>, because millions of people in different homes can watch the exact same message at the same time!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Journey of a Letter</span>
          <p><strong>Question:</strong> Put these steps of sending a letter in order: <em>(a) Postman delivers letter, (b) Drop letter in red postbox, (c) Write letter and stick stamp</em>.</p>
          <p><strong>Answer:</strong> 1. Write letter &amp; stick stamp &rarr; 2. Drop in red postbox &rarr; 3. Post office sorts &amp; postman delivers!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Fastest Urgent Message</span>
          <p><strong>Question:</strong> You need to tell your father an urgent message right now while he is at work. Which is faster: sending a postcard or making a phone call?</p>
          <p><strong>Answer:</strong> Making a <strong>phone call</strong>! A postcard takes days to travel, while a phone call connects in seconds.</p>
        </div>

        <h2>5. Smart Screen & Politeness Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Be Safe &amp; Polite!</span>
          <p>Always speak politely on the telephone, never talk to unknown callers or click unknown links without a parent, and keep PIN codes on postal letters accurate so mail reaches the right home!</p>
        </div>
      `,
      questions: [
        {
          text: "Which of these is a means of MASS communication that reaches millions of viewers at once?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A personal postcard" },
            { id: "b", text: "Television" },
            { id: "c", text: "A phone call to your aunt" },
            { id: "d", text: "A birthday card for one friend" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Television (along with radio and newspapers) broadcasts information to millions of people at once.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What do we stick on an envelope or letter before dropping it into a postbox?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A postage stamp" },
            { id: "b", text: "A leaf" },
            { id: "c", text: "A coin" },
            { id: "d", text: "A button" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A postage stamp pays for the postal delivery of a letter or parcel.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Sending a written letter by post is faster than making a telephone call.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A telephone call is instant (seconds), whereas a posted letter takes one or more days.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL means of communication:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Newspaper" },
            { id: "b", text: "Radio" },
            { id: "c", text: "Telephone" },
            { id: "d", text: "Frying pan" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Newspapers, radios, and telephones all share news or messages. A frying pan is a cooking utensil.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who invented the telephone, making it possible to talk live by voice across long distances?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Louis Braille" },
            { id: "b", text: "Alexander Graham Bell" },
            { id: "c", text: "Rabindranath Tagore" },
            { id: "d", text: "Marco Polo" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Alexander Graham Bell invented the telephone, transforming how people communicate instantly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Long ago, before phones and the internet, which trained bird was sometimes used to carry written messages?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Penguin" },
            { id: "b", text: "Carrier pigeon" },
            { id: "c", text: "Ostrich" },
            { id: "d", text: "Peacock" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In ancient times, people sent messages via runners, drumbeats, and trained carrier pigeons!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the correct order of steps for sending a birthday letter by post?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Drop in red postbox -> Write letter -> Stick stamp" },
            { id: "b", text: "Write letter with PIN code & stick stamp -> Drop in red postbox -> Postman delivers letter" },
            { id: "c", text: "Postman delivers letter -> Write letter -> Drop in red postbox" },
            { id: "d", text: "Stick stamp on postbox -> Wait for radio news" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "First write the letter with the address and PIN code and stick a stamp, then drop it in a red postbox so the post office sorts and delivers it.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Talking to unknown callers or clicking unknown links on a smartphone without a parent's guidance is unsafe.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Children should always use phones and the internet safely with parents' guidance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL examples of MASS communication (reaching thousands or millions of people at once):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Newspaper" },
            { id: "b", text: "Radio" },
            { id: "c", text: "Television" },
            { id: "d", text: "A personal postcard sent only to Grandma" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Newspapers, radio, and television broadcast news and shows to huge audiences (1-to-many). A postcard to Grandma is personal communication (1-to-1).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Invention of the Wheel",
      description:
        "Ch. 13 — How early humans invented the wheel from rolling logs, potter's wheel, carts, and how wheels power modern vehicles and machines.",
      htmlContent: `
        <h2>1. Learning Objectives & The Greatest Invention!</h2>
        <p>Imagine a world with <strong>no wheels</strong>—no bicycles, no cars, no trains, no rolling suitcases, no potter's wheel, not even fan bearings or clock gears! Long ago, early humans had to drag heavy loads on flat wooden sledges! Let's discover how noticing rolling round tree logs sparked <strong>The Invention of the Wheel</strong>!</p>
        <ul>
          <li>Understand how early humans moved heavy loads before the wheel.</li>
          <li>Trace the journey: <strong>Rolling Logs &rarr; Wooden Slice Wheel &rarr; Spoked Wheel &rarr; Rubber Tyre Wheel</strong>.</li>
          <li>Spot wheels used beyond vehicles (potter's wheel, spinning wheel, pulleys, gears).</li>
        </ul>

        <h2>2. Timeline: Evolution of the Wheel Table</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>How It Looked</th>
              <th>What Changed!</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>1. Early Sledge</strong></td><td>Flat wooden plank dragged on ground</td><td>Very hard work—high friction!</td></tr>
            <tr><td><strong>2. Log Rollers</strong></td><td>Round tree trunks placed under loads</td><td>Heavy load rolled easily!</td></tr>
            <tr><td><strong>3. Solid Wooden Wheel</strong></td><td>Round slices cut from tree trunks + axle</td><td>First carts &amp; potter's wheel (making clay pots!)</td></tr>
            <tr><td><strong>4. Spoked Wheel</strong></td><td>Thin rim + light wooden spokes</td><td>Much lighter and faster for chariots &amp; carts</td></tr>
            <tr><td><strong>5. Rubber Tyre Wheel</strong></td><td>Metal wheel + air-filled rubber tyre</td><td>Smooth, fast, comfortable cars, buses &amp; bicycles!</td></tr>
          </tbody>
        </table>

        <h2>3. Wheels Everywhere (Not Just on Roads!)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Hidden Wheels Help Us Every Day</span>
          <ul>
            <li><strong>Potter's Wheel:</strong> Spins wet clay smoothly to shape round diyas, matkas, and flower pots!</li>
            <li><strong>Pulley Wheel:</strong> Helps pull heavy buckets of water easily from a well.</li>
            <li><strong>Suitcase &amp; Wheelchair Wheels:</strong> Make carrying luggage and moving around effortless.</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Why Is a Round Wheel Better Than a Square Block?</span>
          <p><strong>Question:</strong> Why are wheels always round (circular) and never square or triangular?</p>
          <p><strong>Answer:</strong> A round circle has a smooth curved edge with no corners, so it <strong>rolls smoothly</strong> at the exact same height without bumping up and down!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Were Spokes Added to Wooden Wheels?</span>
          <p><strong>Question:</strong> Why did people replace solid heavy wooden discs with <strong>spoked wheels</strong>?</p>
          <p><strong>Answer:</strong> Solid wood was very heavy. Removing extra wood and using strong thin <strong>spokes</strong> made the wheel much <strong>lighter and faster</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Spotting Wheels at Home</span>
          <p><strong>Question:</strong> Name two things inside a house or garden (not cars!) that use wheels.</p>
          <p><strong>Answer:</strong> A <strong>rolling suitcase</strong>, a <strong>wheelbarrow</strong>, a <strong>bicycle</strong>, or a <strong>roller skate</strong>!</p>
        </div>

        <h2>5. Wonder & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Think Like an Inventor!</span>
          <p>Early humans invented the wheel simply by <strong>observing nature</strong> (round logs rolling downhill). Keep asking <em>"Why?"</em> and <em>"How can we make this easier?"</em>—you might invent something amazing too!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Invention of the Wheel — 5-Stage Evolution Sheet",
          description: "Quick timeline from sledges and log rollers to rubber-tyre wheels.",
          htmlContent: `
            <h2>Wheel Timeline</h2>
            <p><span class="note-formula">1. Sledge</span> &rarr; <span class="note-formula">2. Log Rollers</span> &rarr; <span class="note-formula">3. Solid Wooden Disc</span> &rarr; <span class="note-formula">4. Light Spoked Wheel</span> &rarr; <span class="note-formula">5. Rubber Tyre Wheel</span></p>
          `,
        },
      ],
      questions: [
        {
          text: "What did early humans notice rolling easily downhill before inventing the wooden wheel?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Round tree logs" },
            { id: "b", text: "Flat bricks" },
            { id: "c", text: "Square boxes" },
            { id: "d", text: "Rubber tyres" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Observing round tree logs rolling smoothly gave early humans the idea to place logs under loads and cut round wooden wheels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which craftsperson uses a spinning wheel to shape wet clay into pots and matkas?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Potter" },
            { id: "b", text: "Tailor" },
            { id: "c", text: "Pilot" },
            { id: "d", text: "Postman" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A potter uses a spinning potter's wheel to shape clay into pots, diyas, and pitchers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Adding spokes to a wooden wheel made it lighter and faster than a solid wooden disc.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Spoked wheels kept strength while removing heavy solid wood, letting carts move faster.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL everyday objects that use wheels to move or spin:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bicycle" },
            { id: "b", text: "Potter's wheel" },
            { id: "c", text: "Rolling travel suitcase" },
            { id: "d", text: "Pillow" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Bicycles, potter's wheels, and rolling suitcases all use wheels. A pillow does not have wheels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Before wheels were invented, what did early humans use to drag heavy loads across the ground?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Aeroplanes" },
            { id: "b", text: "Flat wooden sledges" },
            { id: "c", text: "Rubber tyres" },
            { id: "d", text: "Electric trains" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Long ago, early humans dragged heavy loads on flat wooden sledges, which required very hard work until they discovered rolling logs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are wheels always round (circular) and never square?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Square wood cannot be cut" },
            { id: "b", text: "A round circle has a smooth curved edge with no corners, so it rolls smoothly without bumping" },
            { id: "c", text: "Round wheels float in the air" },
            { id: "d", text: "Squares are too colourful" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A circular edge stays at the exact same height from the centre as it turns, allowing smooth rolling without bumps.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which simple wheel machine helps people pull heavy buckets of water easily up from a well?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A pulley wheel" },
            { id: "b", text: "A square sledge" },
            { id: "c", text: "A rubber eraser" },
            { id: "d", text: "A wooden door" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A pulley uses a grooved wheel and rope to lift heavy buckets of water with much less effort.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Solid wooden disc wheels were much lighter and faster than spoked wheels.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Solid wooden discs were very heavy; removing extra wood and adding thin spokes made wheels much lighter and faster.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL real stages in the evolution of the wheel:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Round tree log rollers placed under heavy loads" },
            { id: "b", text: "Solid wooden slice wheels joined with an axle" },
            { id: "c", text: "Spoked wheels and modern air-filled rubber tyres" },
            { id: "d", text: "Square stone cubes attached to carts" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Wheels evolved from log rollers -> solid wooden wheels -> spoked wheels -> modern metal wheels with rubber tyres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
