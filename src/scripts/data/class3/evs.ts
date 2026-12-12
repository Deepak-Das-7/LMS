import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS3_EVS: SeedSubjectSpec = {
  name: "EVS",
  description:
    "Our Wondrous World (NCERT Class 3) — Environmental Studies covering family & community, festivals, plants & animals, water conservation, healthy food, materials, crafts, and waste management across all 12 chapters.",
  books: [
    {
      title: "Class 3 Our Wondrous World — Complete EVS Concept & Activity Handbook",
      author: "EduPulse Environmental Studies Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable study guide summarizing all 12 chapters of Class 3 Our Wondrous World with comparison tables, science observations, water-saving tips, and Reduce-Reuse-Recycle charts.",
      fileName: "class3-our-wondrous-world-evs-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1 & 2: Our Families, Communities & Life Around Us (Ch. 1 - 6)",
          lines: [
            "1. Family and Friends: Nuclear vs joint families, sharing chores, caring for elders & pets.",
            "2. Going to the Mela: Community helpers, rides, stalls, map reading, staying safe in crowds.",
            "3. Celebrating Festivals: Harvest, seasonal & national festivals across India (Diwali, Eid, Pongal, Onam, Bihu).",
            "4. Getting to Know Plants: Herbs, shrubs, trees, climbers, creepers; root, stem, leaf, flower, fruit.",
            "5. Plants and Animals Live Together: Habitats (pond, soil, tree) and mutual interdependence.",
            "6. Living in Harmony: Respecting birds, insects, domestic & wild animals, and sharing green spaces.",
          ],
        },
        {
          heading: "Unit 3 & 4: Gifts of Nature & Things Around Us (Ch. 7 - 12)",
          lines: [
            "7. Water - A Precious Gift: Sources (rain, river, well), storing water cleanly, saving every drop.",
            "8. Food We Eat: Seasonal fruits/vegetables, balanced meals, grains & pulses from different regions.",
            "9. Staying Healthy and Happy: Hygiene, handwashing, exercise, sleep, screen balance, safe play.",
            "10. This World of Things: Natural vs human-made materials (wood, clay, metal, glass, plastic, fabric).",
            "11. Making Things: Pottery wheel & kiln, weaving cloth, baking bricks for houses.",
            "12. Taking Charge of Waste: Wet (green bin/compost) vs dry recyclable waste (blue bin); Reduce, Reuse, Recycle.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 3 EVS — Our Wondrous World Term I Assessment (Ch. 1–6)",
      description:
        "Assessment covering Family & Friends, Going to the Mela, Festivals, Plants, and Living in Harmony.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Family and Friends",
        "Going to the Mela",
        "Celebrating Festivals",
        "Getting to Know Plants",
        "Plants and Animals Live Together",
        "Living in Harmony",
      ],
    },
    {
      title: "Class 3 EVS — Our Wondrous World Term II Assessment (Ch. 7–12)",
      description:
        "Assessment covering Water, Food, Health & Hygiene, Materials, Making Things, and Waste Management.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Water – A Precious Gift",
        "Food We Eat",
        "Staying Healthy and Happy",
        "This World of Things",
        "Making Things",
        "Taking Charge of Waste",
      ],
    },
  ],
  chapters: [
    {
      title: "Family and Friends",
      description:
        "Ch. 1 — Exploring relationships in nuclear and joint families, sharing work at home, and caring for neighbours and pets.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Our <strong>family</strong> is our very first school! Whether small or big, every family shares love, care, stories, festivals, and daily chores. Beyond home, helpful <strong>friends and neighbours</strong> make our neighbourhood warm and safe.</p>
        <ul>
          <li>Understand different family structures (<strong>nuclear</strong> and <strong>joint</strong> families).</li>
          <li>Recognize how sharing household work helps everyone feel happy.</li>
          <li>Show care and respect for grandparents, younger siblings, and pets.</li>
        </ul>

        <h2>2. Family Types & Relationships Table</h2>
        <table>
          <thead>
            <tr>
              <th>Family Type</th>
              <th>Who Lives Together</th>
              <th>Special Joy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Nuclear (Small) Family</span></td>
              <td>Parents and their child/children</td>
              <td>Quiet, close-knit daily routine</td>
            </tr>
            <tr>
              <td><span class="note-formula">Joint (Big) Family</span></td>
              <td>Grandparents, parents, uncles, aunts, cousins</td>
              <td>Grandparents' stories, big celebrations, helping hands</td>
            </tr>
            <tr>
              <td><span class="note-formula">Extended Family</span></td>
              <td>Relatives living in nearby towns/cities</td>
              <td>Fun reunions during holidays and weddings</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Helping at Home</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">No Work Is Only for Boys or Only for Girls!</span>
          <p>Cooking, watering plants, folding clothes, laying the dining table, and helping elders are shared responsibilities for <strong>every</strong> family member.</p>
        </div>

        <h2>4. Solved Observation & Activity Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Activity 1 — Reading a Family Tree</span>
          <p><strong>Question:</strong> Who are your <em>maternal</em> grandparents vs <em>paternal</em> grandparents?</p>
          <p><strong>Solution:</strong> Your mother's parents (Nana and Nani) are your <strong>maternal grandparents</strong>. Your father's parents (Dada and Dadi) are your <strong>paternal grandparents</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Activity 2 — How a Child Can Help Elders</span>
          <p><strong>Question:</strong> List three ways a Class 3 student can help grandparents at home.</p>
          <p><strong>Solution:</strong> 1. Fetch water or spectacles politely. 2. Read the newspaper or stories aloud together. 3. Walk carefully beside them in the park.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Activity 3 — Neighbourhood Friendships</span>
          <p><strong>Question:</strong> Why are friendly neighbours important?</p>
          <p><strong>Solution:</strong> Neighbours celebrate festivals with us, lend a helping hand during emergencies, and make our street safe and welcoming.</p>
        </div>

        <h2>5. Quick Summary & Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Value</span>
          <p>Listening patiently to family members and saying <em>"Please"</em>, <em>"Sorry"</em>, and <em>"Thank you"</em> builds lifelong respect.</p>
        </div>
      `,
      questions: [
        {
          text: "A family where grandparents, parents, uncles, aunts, and cousins live together in the same home is called a:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nuclear family" },
            { id: "b", text: "Joint family" },
            { id: "c", text: "Solo family" },
            { id: "d", text: "School club" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A joint family brings multiple generations—grandparents, aunts, uncles, and cousins—under one roof.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Your mother's parents are known as your maternal grandparents (Nana and Nani).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Maternal relates to mother's side (Nana/Nani); paternal relates to father's side (Dada/Dadi).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL helpful habits that make a home happy:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keeping toys and books neatly in place" },
            { id: "b", text: "Watering household plants" },
            { id: "c", text: "Sharing chores equally among all family members" },
            { id: "d", text: "Leaving dirty shoes on the bed" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Tidying up, watering plants, and sharing chores keep the family happy and organized.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who usually celebrates festivals with us right outside our home and helps in emergencies?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Strangers on TV" },
            { id: "b", text: "Our neighbours" },
            { id: "c", text: "Wild animals" },
            { id: "d", text: "Tourists" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Kind neighbours live nearby, share joy, and stand by us in times of need.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is a small family where parents and their children live together called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Joint family" },
            { id: "b", text: "Nuclear family" },
            { id: "c", text: "Extended neighbourhood" },
            { id: "d", text: "School team" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A nuclear family consists of parents and their child or children living together.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who are your paternal grandparents?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Your mother's parents (Nana and Nani)" },
            { id: "b", text: "Your father's parents (Dada and Dadi)" },
            { id: "c", text: "Your neighbours next door" },
            { id: "d", text: "Your mother's younger brother and sister" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Paternal grandparents are your father's parents (Dada and Dadi), while maternal grandparents are your mother's parents (Nana and Nani).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statement is TRUE about household chores like cooking, folding clothes, and watering plants?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They are only meant for girls and mothers" },
            { id: "b", text: "They are only meant for grandparents" },
            { id: "c", text: "No chore belongs only to boys or girls; every family member can share them" },
            { id: "d", text: "Children should never help with small chores at home" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Cooking, tidying, laying the table, and watering plants are shared responsibilities for every family member.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Extended family members are relatives who may live in nearby towns or cities and join us during holidays and weddings.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Relatives living in other homes or cities form our extended family and gather for joyful celebrations.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL kind ways a Class 3 student can help grandparents at home:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Fetch water or spectacles politely" },
            { id: "b", text: "Read the newspaper or stories aloud together" },
            { id: "c", text: "Walk carefully beside them in the park" },
            { id: "d", text: "Shout impatiently when they ask a question" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Helping with water/spectacles, reading together, and walking patiently beside elders show love and respect.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Going to the Mela",
      description:
        "Ch. 2 — Exploring community fairs (melas), local artisans, helpers, directions/maps, and crowd safety rules.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>A <strong>mela (fair)</strong> is a vibrant community gathering filled with puppet shows, swings, craft stalls, sweet shops, and folk music! In Chapter 2, we explore who works behind the scenes to run a safe, joyful mela, how to read simple <strong>map symbols</strong>, and how to stay safe in crowded places.</p>
        <ul>
          <li>Identify people who help at a mela: <em>potters, sweet-makers, police officers, cleaners, first-aid nurses</em>.</li>
          <li>Use cardinal directions (<strong>North, South, East, West</strong>) and landmark clues on a map.</li>
          <li>Practice crowd safety and what to do if separated from elders.</li>
        </ul>

        <h2>2. Community Helpers & Safety at the Mela</h2>
        <table>
          <thead>
            <tr>
              <th>Person / Booth</th>
              <th>Role at the Mela</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Police &amp; Volunteers</span></td>
              <td>Guide traffic, maintain order, reunite lost children with parents</td>
            </tr>
            <tr>
              <td><span class="note-formula">First-Aid / Medical Booth</span></td>
              <td>Treat small cuts, heat tiredness, or sudden illness</td>
            </tr>
            <tr>
              <td><span class="note-formula">Sanitation Workers</span></td>
              <td>Empty dustbins and keep the fairground clean</td>
            </tr>
            <tr>
              <td><span class="note-formula">Artisans &amp; Vendors</span></td>
              <td>Make and sell earthen pots, wooden toys, bangles, and snacks</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Crowd Safety Golden Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">If You Ever Lose Sight of Your Family in a Crowd</span>
          <ol>
            <li><strong>Stop</strong> right where you are—do NOT wander away or leave the fairground.</li>
            <li>Never go with an unknown stranger offering rides or sweets.</li>
            <li>Look for a <strong>uniformed police officer</strong> or the <strong>"May I Help You" Lost &amp; Found booth</strong>.</li>
            <li>Know your parents' <strong>full names and phone number</strong> by heart!</li>
          </ol>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Reading Directions</span>
          <p><strong>Question:</strong> If you stand facing the rising Sun in the morning, which direction is in front, behind, to your left, and to your right?</p>
          <p><strong>Solution:</strong> Facing sunrise = <strong>East</strong> in front; <strong>West</strong> behind you; <strong>North</strong> to your left; <strong>South</strong> to your right!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Cleanliness at Public Places</span>
          <p><strong>Question:</strong> Where should you throw empty paper plates or water cups at a mela?</p>
          <p><strong>Solution:</strong> Always place litter inside the nearest <strong>dustbin</strong> so flies and foul smells do not spoil the fair.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Supporting Local Artisans</span>
          <p><strong>Question:</strong> Why is buying clay diyas or handloom toys at a mela helpful?</p>
          <p><strong>Solution:</strong> It supports traditional craftspeople and their families directly while encouraging eco-friendly handmade products.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember Your Emergency Contact!</span>
          <p>Every student should memorize at least one parent's 10-digit mobile number and home address for safety during outings.</p>
        </div>
      `,
      questions: [
        {
          text: "If you face the rising Sun in the morning, which direction is directly behind you?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "South" },
            { id: "c", text: "West" },
            { id: "d", text: "East" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The Sun rises in the East, so facing East puts West directly behind you.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which booth at a mela helps treat minor cuts or sudden illness?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Giant Wheel stall" },
            { id: "b", text: "First-Aid / Medical booth" },
            { id: "c", text: "Bangle stall" },
            { id: "d", text: "Puppet stage" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The First-Aid booth provides bandages, water, and emergency medical help.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If you get separated from your parents at a busy fair, you should ask a uniformed police officer or Help Desk for assistance.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Police officers and the Help Desk / Lost-and-Found booth can safely contact and reunite you with your family.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL safe and responsible habits at a mela:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Holding an elder's hand in crowded spots" },
            { id: "b", text: "Throwing wrappers into dustbins" },
            { id: "c", text: "Memorizing a parent's phone number" },
            { id: "d", text: "Running outside the fairground alone" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Staying with elders, using dustbins, and knowing a parent's phone number keep you safe and clean.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If you stand facing the rising Sun in the morning (East), which direction is to your LEFT?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "South" },
            { id: "b", text: "North" },
            { id: "c", text: "West" },
            { id: "d", text: "East" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Facing East puts West behind you, North to your left, and South to your right.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which helpers keep a mela clean by emptying dustbins and clearing litter from paths?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Puppeteers" },
            { id: "b", text: "Sanitation workers" },
            { id: "c", text: "Bangle sellers" },
            { id: "d", text: "Ticket collectors" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sanitation workers keep the fairground clean and hygienic by emptying dustbins and sweeping walkways.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is buying handmade clay diyas or wooden toys from local artisans at a mela helpful?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It closes down traditional village crafts" },
            { id: "b", text: "It supports artisans' families directly and encourages eco-friendly products" },
            { id: "c", text: "It increases plastic waste on the fairground" },
            { id: "d", text: "It stops police from guiding traffic" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Buying traditional crafts directly supports artisans' livelihoods and promotes natural, eco-friendly items.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If you get separated from your family in a busy mela, you should run outside the fairground alone to find your way home.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Stop right where you are, never leave the fairground or go with strangers, and ask a uniformed police officer or Help Desk.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL people or booths that help keep a mela safe, healthy, and clean:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Police officers and volunteers" },
            { id: "b", text: "First-Aid / Medical booth" },
            { id: "c", text: "Sanitation workers" },
            { id: "d", text: "People throwing plates onto the ground" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Police, First-Aid nurses, and sanitation workers keep visitors safe, treated, and in clean surroundings.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Celebrating Festivals",
      description:
        "Ch. 3 — Harvest, seasonal, and national festivals of India (Diwali, Eid, Holi, Pongal, Onam, Bihu, Independence Day, Republic Day).",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>India is a land of joyful festivals! Across every state, families clean and decorate homes, prepare special traditional sweets, wear festive clothes, and share happiness with neighbours. Festivals unite people of different languages and regions.</p>
        <ul>
          <li>Classify festivals into <strong>Harvest / Seasonal</strong>, <strong>Religious / Cultural</strong>, and <strong>National</strong> festivals.</li>
          <li>Link festivals with traditional foods, regions, and eco-friendly celebrations.</li>
        </ul>

        <h2>2. Festivals of India Table</h2>
        <table>
          <thead>
            <tr>
              <th>Festival</th>
              <th>Type / Season</th>
              <th>State / Region</th>
              <th>Special Tradition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Pongal</span></td>
              <td>Harvest (January)</td>
              <td>Tamil Nadu</td>
              <td>Boiling fresh rice with jaggery in clay pots; kolam art</td>
            </tr>
            <tr>
              <td><span class="note-formula">Bihu (Magh / Bohag)</span></td>
              <td>Harvest &amp; New Year</td>
              <td>Assam</td>
              <td>Bihu folk dance, pitha sweets, bonfires (Meji)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Onam</span></td>
              <td>Harvest (Aug–Sep)</td>
              <td>Kerala</td>
              <td>Flower rangoli (Pookkalam), snake-boat race, Onam Sadya</td>
            </tr>
            <tr>
              <td><span class="note-formula">Diwali &amp; Eid-ul-Fitr</span></td>
              <td>Cultural / Joyous</td>
              <td>All over India</td>
              <td>Earthen diyas &amp; rangoli (Diwali); sewaiyan &amp; sharing (Eid)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Republic Day &amp; Independence Day</span></td>
              <td>National Festivals</td>
              <td>All over India</td>
              <td>26 January &amp; 15 August — National Flag hoisting &amp; anthem</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Eco-Friendly Celebrations</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Celebrate Gently with Nature!</span>
          <p>Use <strong>natural flower petals or rice flour</strong> for rangoli/pookkalam, <strong>herbal colours</strong> on Holi, and <strong>earthen diyas</strong> instead of noisy, smoky firecrackers that frighten pets and pollute the air.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Harvest Festivals</span>
          <p><strong>Question:</strong> Why are Pongal, Baisakhi, Lohri, Onam, and Bihu called <em>harvest festivals</em>?</p>
          <p><strong>Solution:</strong> They are celebrated when farmers harvest ripe crops (rice, wheat, sugarcane) to thank nature, the sun, and rain for abundant food.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — India's Three National Festivals</span>
          <p><strong>Question:</strong> Name the three National Festivals celebrated across every school in India and their dates.</p>
          <p><strong>Solution:</strong> 1. <strong>Republic Day</strong> (26 January), 2. <strong>Independence Day</strong> (15 August), and 3. <strong>Gandhi Jayanti</strong> (2 October).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Sharing During Festivals</span>
          <p><strong>Question:</strong> How can you make festivals brighter for helpers or people in need?</p>
          <p><strong>Solution:</strong> By sharing homemade sweets, warm clothes, or greetings kindly with watchmen, sanitation workers, and neighbours.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">15 August vs 26 January</span>
          <p>India became independent on <strong>15 August 1947</strong> (Independence Day), and adopted its Constitution as a Republic on <strong>26 January 1950</strong> (Republic Day).</p>
        </div>
      `,
      questions: [
        {
          text: "Which harvest festival of Kerala is famous for Pookkalam (flower rangoli) and snake-boat races?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lohri" },
            { id: "b", text: "Onam" },
            { id: "c", text: "Bihu" },
            { id: "d", text: "Holi" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Onam is Kerala's major harvest festival known for Pookkalam, Vallam Kali (boat races), and Onam Sadya.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Bihu is a famous harvest and cultural festival celebrated in Assam.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Assam celebrates Magh Bihu, Bohag Bihu, and Kati Bihu across the farming year.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL National Festivals celebrated across India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Independence Day (15 August)" },
            { id: "b", text: "Republic Day (26 January)" },
            { id: "c", text: "Gandhi Jayanti (2 October)" },
            { id: "d", text: "Pongal (Tamil Nadu)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Independence Day, Republic Day, and Gandhi Jayanti are India's three National Festivals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which way of celebrating Diwali is safest and cleanest for birds, pets, and air?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bursting loud smoky firecrackers" },
            { id: "b", text: "Lighting earthen diyas and making flower rangoli" },
            { id: "c", text: "Burning plastic wrappers" },
            { id: "d", text: "Littering the street" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Earthen diyas and natural rangoli spread beauty without smoke or frightening loud noise.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which Indian state is Pongal celebrated by boiling fresh rice with jaggery in clay pots and drawing kolam art?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Assam" },
            { id: "b", text: "Tamil Nadu" },
            { id: "c", text: "Punjab" },
            { id: "d", text: "Rajasthan" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Pongal is Tamil Nadu's famous harvest festival celebrated in January with kolam designs and sweet Pongal rice.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are Pongal, Onam, Bihu, and Lohri called 'harvest festivals'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They are celebrated only in big factories" },
            { id: "b", text: "They celebrate the gathering of ripe crops and thank nature, the sun, and rain" },
            { id: "c", text: "They are celebrated when all trees lose their leaves" },
            { id: "d", text: "They happen only once every ten years" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Harvest festivals mark the joyful gathering of ripe crops like rice, wheat, and sugarcane.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On which historic date did India adopt its Constitution and become a Republic (Republic Day)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15 August 1947" },
            { id: "b", text: "26 January 1950" },
            { id: "c", text: "2 October 1950" },
            { id: "d", text: "14 November 1947" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "India became independent on 15 August 1947 and adopted its Constitution on 26 January 1950 (Republic Day).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Gandhi Jayanti on 2 October is a regional festival celebrated in only one state of India.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Gandhi Jayanti (2 October) is one of India's three National Festivals celebrated across the whole country.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL eco-friendly ways to celebrate festivals gently with nature:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Making rangoli or Pookkalam with natural flower petals and rice flour" },
            { id: "b", text: "Using natural herbal colours during Holi" },
            { id: "c", text: "Lighting earthen diyas instead of bursting noisy smoky crackers" },
            { id: "d", text: "Burning plastic bags on the street" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Flower rangoli, herbal colours, and earthen diyas protect air quality, pets, and birds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Getting to Know Plants",
      description:
        "Ch. 4 — Observing types of plants (trees, shrubs, herbs, climbers, creepers), leaf shapes/textures, and parts of a plant.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Step outside into a garden or schoolyard and look at the green world around you! Some plants stand tall with thick wooden trunks, while others have soft green stems, climb up walls, or creep along the soil. Chapter 4 helps us become young botanists observing <strong>plant types and plant parts</strong>.</p>
        <ul>
          <li>Classify plants into <strong>Trees, Shrubs, Herbs, Climbers,</strong> and <strong>Creepers</strong>.</li>
          <li>Identify the 5 main parts of a plant: <strong>Root, Stem, Leaf, Flower, Fruit/Seed</strong>.</li>
          <li>Notice differences in leaf size, edge, smell (tulsi, mint, curry leaves), and bark texture.</li>
        </ul>

        <h2>2. Plant Classification Table</h2>
        <table>
          <thead>
            <tr>
              <th>Plant Type</th>
              <th>Stem &amp; Height</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Trees</span></td>
              <td>Tall, thick, hard woody trunk</td>
              <td>Banyan, Mango, Neem, Coconut</td>
            </tr>
            <tr>
              <td><span class="note-formula">Shrubs</span></td>
              <td>Medium height, bushy, thin woody stems near base</td>
              <td>Rose, Hibiscus, Tulsi, Bougainvillea</td>
            </tr>
            <tr>
              <td><span class="note-formula">Herbs</span></td>
              <td>Short, soft, green, tender stems</td>
              <td>Mint (Pudina), Coriander, Spinach, Grass</td>
            </tr>
            <tr>
              <td><span class="note-formula">Climbers</span></td>
              <td>Weak stem; needs support (stick/wall) to grow upward</td>
              <td>Money plant, Pea, Grapevine, Bitter gourd</td>
            </tr>
            <tr>
              <td><span class="note-formula">Creepers</span></td>
              <td>Weak stem; spreads along the ground (often heavy fruits)</td>
              <td>Pumpkin, Watermelon, Muskmelon</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Parts of a Plant & Their Jobs</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Every Plant Part Helps</span>
          <ul>
            <li><strong>Roots:</strong> Anchor the plant in soil and absorb water &amp; minerals.</li>
            <li><strong>Stem:</strong> Supports leaves/flowers and carries water upward like a pipeline.</li>
            <li><strong>Leaves:</strong> Green "kitchens" that make food using sunlight, air, and water.</li>
            <li><strong>Flowers &amp; Fruits:</strong> Produce seeds so new baby plants can grow!</li>
          </ul>
        </div>

        <h2>4. Solved Observation Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Climber vs Creeper</span>
          <p><strong>Question:</strong> Why do pumpkin and watermelon plants creep along the ground instead of climbing up a thin stick?</p>
          <p><strong>Solution:</strong> Their stems are weak AND their fruits are very heavy! A thin support could not hold a heavy watermelon, so they spread safely along the ground as <strong>creepers</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Identifying Plants by Smell</span>
          <p><strong>Question:</strong> Name three plants whose leaves can be identified even with eyes closed by rubbing and smelling gently.</p>
          <p><strong>Solution:</strong> <strong>Tulsi</strong>, <strong>Mint (Pudina)</strong>, and <strong>Curry leaves (Kadi Patta)</strong> (or Coriander/Neem).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Bark Rubbing Activity</span>
          <p><strong>Question:</strong> Are all tree trunks equally smooth or rough?</p>
          <p><strong>Solution:</strong> No! A neem or mango tree has rough, cracked brown bark, whereas a guava or eucalyptus trunk feels much smoother.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Pluck Living Leaves & Flowers!</span>
          <p>When making a leaf scrapbook, collect <strong>fallen leaves</strong> from the ground—never tear healthy leaves or flowers off living plants.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Getting to Know Plants — Plant Types & Parts Pocket Chart",
          description: "Quick reference for trees, shrubs, herbs, climbers, creepers, and plant parts.",
          htmlContent: `
            <h2>Plants Quick Chart</h2>
            <ul>
              <li><strong>Tree:</strong> Mango, Neem | <strong>Shrub:</strong> Rose, Hibiscus | <strong>Herb:</strong> Mint, Coriander</li>
              <li><strong>Climber:</strong> Money plant, Pea | <strong>Creeper:</strong> Pumpkin, Watermelon</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which type of plant has a soft, green stem and stays quite short?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tree" },
            { id: "b", text: "Herb" },
            { id: "c", text: "Shrub" },
            { id: "d", text: "Banyan" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Herbs like mint, coriander, and spinach have short, soft green stems.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of a plant absorbs water from the soil and holds the plant firmly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Flower" },
            { id: "b", text: "Leaf" },
            { id: "c", text: "Root" },
            { id: "d", text: "Fruit" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Roots grow underground, anchor the plant, and take in water and minerals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A money plant is a climber that needs support to grow upward.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Money plants have weak stems with small tendrils/roots that climb up sticks, walls, or trellises.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL examples of tall trees with thick woody trunks:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Banyan" },
            { id: "b", text: "Neem" },
            { id: "c", text: "Mango" },
            { id: "d", text: "Spinach" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Banyan, Neem, and Mango are trees; Spinach is a small soft-stemmed herb.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of a plant acts like its green 'kitchen', making food using sunlight, air, and water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Root" },
            { id: "b", text: "Leaf" },
            { id: "c", text: "Bark" },
            { id: "d", text: "Seed" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Green leaves use sunlight, air, and water to prepare food for the entire plant.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of plant is medium-sized, bushy, and has thin woody stems branching near its base (like rose and hibiscus)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Herb" },
            { id: "b", text: "Shrub" },
            { id: "c", text: "Creeper" },
            { id: "d", text: "Tree" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Shrubs such as rose, hibiscus, and tulsi are medium-sized bushy plants with thin woody stems near the ground.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do pumpkin and watermelon plants spread along the ground as creepers instead of climbing up a thin stick?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because they hate sunlight" },
            { id: "b", text: "Because their stems are weak and their fruits are too heavy for a thin support" },
            { id: "c", text: "Because they have thick wooden trunks like banyan trees" },
            { id: "d", text: "Because they grow only underwater" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Creepers have weak stems AND very heavy fruits like pumpkins and watermelons that rest safely on the ground.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When making a leaf scrapbook, you should collect fallen leaves from the ground rather than plucking healthy leaves off living plants.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Using fallen leaves protects living plants while letting you study leaf shapes and veins.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL plants whose leaves can be recognized easily by their gentle smell when rubbed:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tulsi" },
            { id: "b", text: "Mint (Pudina)" },
            { id: "c", text: "Curry leaves (Kadi Patta)" },
            { id: "d", text: "A plastic paper flower" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Tulsi, Mint, and Curry leaves have distinct natural aromas.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Plants and Animals Live Together",
      description:
        "Ch. 5 — Exploring habitats (trees, ponds, soil), interdependence between plants and animals, pollination, and seed dispersal.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Look closely at a single old banyan or mango tree—it is like an entire apartment building! Birds build nests in branches, squirrels scamper along bark, ants march up the trunk, butterflies drink nectar from flowers, and earthworms loosen the soil underneath. Plants and animals <strong>depend on each other</strong> to survive!</p>
        <ul>
          <li>Understand what a <strong>habitat</strong> is (home in nature: tree, pond, grassland, soil).</li>
          <li>Discover how plants help animals AND how animals help plants in return.</li>
        </ul>

        <h2>2. Mutual Interdependence Table</h2>
        <table>
          <thead>
            <tr>
              <th>How Plants Help Animals</th>
              <th>How Animals Help Plants</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Provide food (leaves, fruits, seeds, nectar)</td>
              <td>Bees &amp; butterflies carry pollen (<strong>pollination</strong>) so fruits form</td>
            </tr>
            <tr>
              <td>Provide shelter (nests on branches, burrows under roots)</td>
              <td>Birds &amp; monkeys scatter seeds to new places (<strong>seed dispersal</strong>)</td>
            </tr>
            <tr>
              <td>Release fresh oxygen and give cool shade</td>
              <td>Earthworms loosen soil &amp; animal dung acts as natural manure</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Who Lives Where? — Habitats</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Water, Land, and Both!</span>
          <ul>
            <li><strong>Water (Aquatic):</strong> Fish, lotus, water lily.</li>
            <li><strong>Land (Terrestrial):</strong> Elephant, camel, mango tree, deer.</li>
            <li><strong>Both Water &amp; Land:</strong> Frog, turtle, crocodile, duck.</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Earthworm, the Farmer's Friend</span>
          <p><strong>Question:</strong> Why are earthworms helpful to garden plants?</p>
          <p><strong>Solution:</strong> Earthworms dig tiny tunnels in the soil, letting air and rainwater reach plant roots easily and turning dead leaves into rich natural compost.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Food Chain Connection</span>
          <p><strong>Question:</strong> What would happen to birds and squirrels if all trees in a park were cut down?</p>
          <p><strong>Solution:</strong> They would lose their nests, fruits, seeds, shade, and protection, forcing them to fly away or starve.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Bees & Flowers</span>
          <p><strong>Question:</strong> Why do bright flowers attract bees and butterflies?</p>
          <p><strong>Solution:</strong> Flowers offer sweet <strong>nectar</strong>; as insects sip nectar, yellow pollen sticks to their legs and transfers to other flowers, helping plants grow fruits and seeds!</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Insects Are Helpers Too!</span>
          <p>Not all insects are pests—honeybees, butterflies, and ladybugs are vital helpers in growing fruits and vegetables.</p>
        </div>
      `,
      questions: [
        {
          text: "How do honeybees and butterflies help flowering plants?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By cutting down their roots" },
            { id: "b", text: "By carrying pollen between flowers so fruits and seeds can form" },
            { id: "c", text: "By blocking sunlight" },
            { id: "d", text: "By eating all the soil" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Bees and butterflies pollinate flowers while drinking sweet nectar, helping plants produce fruits and seeds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which animal can live comfortably both on land and in water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Giraffe" },
            { id: "b", text: "Frog" },
            { id: "c", text: "Camel" },
            { id: "d", text: "Sparrow" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Frogs are amphibians that live in ponds as well as on moist land.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Animals depend on plants, but plants never benefit from animals.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Plants also depend on animals for pollination, seed dispersal, soil aeration (earthworms), and natural manure.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL ways a tree helps animals living around it:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Gives shade from hot sun" },
            { id: "b", text: "Provides fruits, leaves, and seeds as food" },
            { id: "c", text: "Offers safe branches for nests" },
            { id: "d", text: "Makes plastic toys" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Trees offer food, shelter, shade, and oxygen to birds, insects, and mammals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the natural home in nature where a plant or animal lives (such as a pond, tree, or soil) called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Traffic" },
            { id: "b", text: "Habitat" },
            { id: "c", text: "Kiln" },
            { id: "d", text: "Basket" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A habitat is an organism's natural home that provides food, water, air, and shelter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are earthworms called the 'farmer's friend' in soil?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They eat all the tree trunks" },
            { id: "b", text: "They dig tiny tunnels that let air and rainwater reach roots and turn dead leaves into compost" },
            { id: "c", text: "They chase away honeybees" },
            { id: "d", text: "They turn soil into hard plastic" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Earthworms loosen soil for air and water and enrich it with natural compost.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do birds and monkeys help trees spread to new places (seed dispersal)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By chopping branches down" },
            { id: "b", text: "By carrying and dropping fruit seeds far away from the parent tree" },
            { id: "c", text: "By blocking sunlight from leaves" },
            { id: "d", text: "By drinking all the pond water" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When birds and monkeys eat fruits and drop seeds elsewhere, new trees can sprout in fresh places.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Lotus and water lily are terrestrial plants that grow only in dry sandy deserts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Lotus and water lily are aquatic plants that grow in water (ponds and lakes).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL animals that can live comfortably in BOTH water and on land:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Frog" },
            { id: "b", text: "Turtle" },
            { id: "c", text: "Duck" },
            { id: "d", text: "Camel" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Frogs, turtles, and ducks move easily in ponds as well as on land; camels live on dry land/deserts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Living in Harmony",
      description:
        "Ch. 6 — Showing kindness and respect to all animals, domestic vs wild animals, animal homes, and caring for stray/community animals.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Earth belongs not only to humans, but also to stray dogs, street cows, sparrows, squirrels, frogs, and wild tigers! <em>Living in Harmony</em> teaches how to observe animals gently without teasing them, recognize their unique homes, and care for domestic and community animals safely.</p>
        <ul>
          <li>Distinguish <strong>domestic / pet animals</strong> from <strong>wild animals</strong>.</li>
          <li>Match animals with their natural or human-built homes and food habits (herbivore, carnivore, omnivore).</li>
          <li>Practice kindness and safe behaviour around animals.</li>
        </ul>

        <h2>2. Animals, Food & Homes Table</h2>
        <table>
          <thead>
            <tr>
              <th>Animal</th>
              <th>Category</th>
              <th>Food Habit</th>
              <th>Home / Shelter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Cow / Buffalo</span></td>
              <td>Domestic (Farm)</td>
              <td>Herbivore (grass, hay)</td>
              <td>Shed</td>
            </tr>
            <tr>
              <td><span class="note-formula">Horse</span></td>
              <td>Domestic</td>
              <td>Herbivore (gram, grass)</td>
              <td>Stable</td>
            </tr>
            <tr>
              <td><span class="note-formula">Lion / Tiger</span></td>
              <td>Wild</td>
              <td>Carnivore (meat)</td>
              <td>Den / Forest</td>
            </tr>
            <tr>
              <td><span class="note-formula">Honeybee</span></td>
              <td>Wild / Social Insect</td>
              <td>Nectar</td>
              <td>Beehive</td>
            </tr>
            <tr>
              <td><span class="note-formula">Crow / Bear</span></td>
              <td>Wild / Community</td>
              <td>Omnivore (plants &amp; small animals)</td>
              <td>Nest / Cave</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Caring Without Harming</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules of Kindness</span>
          <ul>
            <li>Never throw stones at street dogs, cats, or monkeys, and never disturb nests.</li>
            <li>Keep clean water bowls outside in summer for thirsty birds and animals.</li>
            <li>Treat injured animals gently with an adult's help or call a veterinary doctor.</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Domestic vs Wild</span>
          <p><strong>Question:</strong> Sort into Domestic and Wild: <em>Goat, Leopard, Hen, Elephant, Sheep, Zebra</em>.</p>
          <p><strong>Solution:</strong> <strong>Domestic:</strong> Goat, Hen, Sheep (kept on farms for milk, eggs, wool). <strong>Wild:</strong> Leopard, Elephant, Zebra (live freely in forests/grasslands).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Why Should We Not Keep Wild Birds in Small Cages?</span>
          <p><strong>Question:</strong> Why are birds happier in trees than in tiny cages?</p>
          <p><strong>Solution:</strong> Birds are meant to fly freely across the sky, build nests, and live with their flock—locking them in small cages takes away their freedom and natural joy.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Unwanted Guests at Home</span>
          <p><strong>Question:</strong> How can we prevent ants or mosquitoes without spraying harsh poisons indoors?</p>
          <p><strong>Solution:</strong> Keep food tightly covered, wipe sweet spills cleanly, empty stagnant water in flowerpots/coolers (stops mosquitoes), and use mosquito nets.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Safety First Around Unknown Animals</span>
          <p>Be kind from a safe distance! Never touch an unfamiliar dog while it is eating or sleeping, and never poke a beehive.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the shelter built for horses called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kennel" },
            { id: "b", text: "Stable" },
            { id: "c", text: "Coop" },
            { id: "d", text: "Hive" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Horses are kept in a stable, dogs in a kennel, and hens in a coop.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Animals that eat only plants, grass, leaves, and fruits are called herbivores.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Herbivores (like cows, deer, and goats) eat only plant food.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL kind actions that help live in harmony with animals and birds:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Putting a clean bowl of water outside in hot summer" },
            { id: "b", text: "Leaving bird nests undisturbed" },
            { id: "c", text: "Taking a sick pet to a vet" },
            { id: "d", text: "Teasing stray puppies" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Providing water, protecting nests, and seeking vet care show compassion; teasing animals is cruel and unsafe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How can we stop mosquitoes from breeding near our house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Leave open buckets of stagnant rainwater" },
            { id: "b", text: "Empty and clean standing water in coolers, pots, and tyres" },
            { id: "c", text: "Never sweep the courtyard" },
            { id: "d", text: "Throw food scraps in puddles" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Mosquitoes lay eggs in still (stagnant) water, so keeping surroundings dry stops them from breeding.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Wild animals like lions and tigers that eat meat are called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Herbivores" },
            { id: "b", text: "Carnivores" },
            { id: "c", text: "Creepers" },
            { id: "d", text: "Pollinators" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Carnivores eat meat (like lions and tigers), whereas herbivores eat only plants.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which animal is an OMNIVORE that eats both plant foods and small animals or insects?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cow" },
            { id: "b", text: "Crow" },
            { id: "c", text: "Goat" },
            { id: "d", text: "Horse" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Crows and bears are omnivores—they eat both plant-based foods and small animals.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should we NOT keep wild birds locked inside tiny decorative cages?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because birds cannot breathe fresh air outside cages" },
            { id: "b", text: "Because birds belong in open skies and trees where they fly freely and live with their flock" },
            { id: "c", text: "Because wild birds forget how to eat seeds in trees" },
            { id: "d", text: "Because cages make birds grow too huge" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Locking wild birds in small cages takes away their freedom to fly, build nests, and live naturally.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "It is safe to walk up and pet an unfamiliar street dog while it is busy eating or sleeping.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Always be kind from a safe distance and never disturb an unfamiliar animal while it is eating or sleeping.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL domestic farm animals that provide milk, eggs, or wool:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cow" },
            { id: "b", text: "Hen" },
            { id: "c", text: "Sheep" },
            { id: "d", text: "Wild leopard" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cows, hens, and sheep are domestic farm animals; leopards are wild forest animals.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Water – A Precious Gift",
      description:
        "Ch. 7 — Sources of water, the natural water cycle (rain), storing drinking water safely, rainwater harvesting, and saving every drop.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Every living being—humans, plants, birds, and animals—needs <strong>water</strong> to stay alive! Although oceans cover most of Earth, ocean water is salty, so fresh drinking water from <strong>rain, rivers, lakes, ponds, wells, and springs</strong> is very precious and must never be wasted.</p>
        <ul>
          <li>Identify natural and human-made <strong>sources of water</strong>.</li>
          <li>Understand how <strong>rain</strong> replenishes rivers, lakes, and underground water.</li>
          <li>Practice smart ways to <strong>store water cleanly</strong> and <strong>save water</strong> every day.</li>
        </ul>

        <h2>2. Water Sources & Uses Table</h2>
        <table>
          <thead>
            <tr>
              <th>Water Source</th>
              <th>Type</th>
              <th>Key Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Rain</span></td>
              <td>Main natural source of fresh water</td>
              <td>Fills rivers, ponds, lakes, and soaks into groundwater</td>
            </tr>
            <tr>
              <td><span class="note-formula">Rivers, Lakes, Ponds</span></td>
              <td>Surface water</td>
              <td>Must be filtered/boiled before drinking</td>
            </tr>
            <tr>
              <td><span class="note-formula">Wells, Handpumps, Tubewells</span></td>
              <td>Underground water</td>
              <td>Draws water stored deep beneath soil and rocks</td>
            </tr>
            <tr>
              <td><span class="note-formula">Oceans &amp; Seas</span></td>
              <td>Saltwater</td>
              <td>Too salty to drink or water crops directly</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Rainwater Harvesting & Clean Storage</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Catch Rain Where It Falls!</span>
          <p><strong>Rainwater harvesting</strong> collects clean rain from rooftops through pipes into tanks or underground pits so it can be reused for gardening, cleaning, and recharging wells! Always store drinking water in <strong>covered clean vessels</strong> and use a long-handled ladle instead of dipping fingers.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Saving Water at Home</span>
          <p><strong>Question:</strong> List three simple habits to save water every day.</p>
          <p><strong>Solution:</strong> 1. Turn off the tap while brushing teeth. 2. Use a bucket and mug instead of a running hosepipe to wash vehicles or plants. 3. Repair dripping taps right away (one dripping tap wastes litres daily!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Reusing Water Safely</span>
          <p><strong>Question:</strong> How can water used to wash fruits and vegetables be reused?</p>
          <p><strong>Solution:</strong> Collect it in a bowl and pour it onto potted plants or the kitchen garden!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Safe Drinking Water</span>
          <p><strong>Question:</strong> Why should we boil or filter pond/river water before drinking?</p>
          <p><strong>Solution:</strong> Open water can hold invisible germs and dirt; boiling or filtering kills germs and makes water safe for our stomach.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Dip Hands in Drinking Pots!</span>
          <p>Always pour drinking water or use a clean long-handled ladle (<em>karchi</em>) so germs from hands do not contaminate the whole pot.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Water – A Precious Gift — Save Every Drop Checklist",
          description: "Quick revision sheet for water sources, clean storage, and rainwater harvesting.",
          htmlContent: `
            <h2>Save Water Checklist</h2>
            <ul>
              <li><strong>Main Fresh Source:</strong> Rainwater.</li>
              <li><strong>Reusing Water:</strong> Fruit-wash water &rarr; plants; RO reject water &rarr; mopping/flushing.</li>
              <li><strong>Safe Storage:</strong> Covered container + ladle; clean vessels regularly.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which is the main natural source of fresh water on Earth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Salty oceans" },
            { id: "b", text: "Rain" },
            { id: "c", text: "Plastic pipes" },
            { id: "d", text: "Swimming pools" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Rain is the primary natural source of fresh water that refills rivers, lakes, ponds, and groundwater.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Collecting rooftop rainwater in tanks or pits for later use is called rainwater harvesting.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Rainwater harvesting captures rain before it runs off into drains so we can reuse it and recharge groundwater.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that help save water:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Closing the tap while brushing teeth" },
            { id: "b", text: "Fixing leaking taps quickly" },
            { id: "c", text: "Watering plants with water used to wash vegetables" },
            { id: "d", text: "Leaving the shower running while playing" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Closing taps, repairing leaks, and reusing vegetable-wash water save many litres daily.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is ocean water NOT suitable for drinking directly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It is too cold" },
            { id: "b", text: "It contains a large amount of dissolved salt" },
            { id: "c", text: "It is always boiling hot" },
            { id: "d", text: "It has no liquid in it" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Seas and oceans contain salty water, which cannot quench thirst or water farm crops directly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which water source draws underground water stored deep beneath soil and rocks?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ocean wave" },
            { id: "b", text: "Well or handpump" },
            { id: "c", text: "Rain cloud" },
            { id: "d", text: "Waterfall" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Wells, handpumps, and tubewells bring underground water up to the surface.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should open pond or river water be boiled or filtered before drinking?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To turn it into salty seawater" },
            { id: "b", text: "To remove dirt and kill invisible germs so it is safe for our stomach" },
            { id: "c", text: "To make it evaporate completely" },
            { id: "d", text: "To change its colour to bright blue" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Open surface water can carry mud and invisible germs; boiling or filtering makes it safe to drink.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the cleanest way to take drinking water from a covered earthen pot (matka)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dip your bare fingers deep inside the pot" },
            { id: "b", text: "Use a clean long-handled ladle (karchi) or tap/pour cleanly" },
            { id: "c", text: "Leave the pot uncovered all day" },
            { id: "d", text: "Scoop it with an unwashed cup" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Using a clean long-handled ladle prevents germs on hands from contaminating the drinking water.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Water used to wash fruits and vegetables must always be thrown down the sink because it can never be reused.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Clean fruit- and vegetable-wash water can be collected in a bowl and used to water potted plants or a garden.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL natural sources of FRESH water:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rain" },
            { id: "b", text: "Freshwater rivers and lakes" },
            { id: "c", text: "Underground wells" },
            { id: "d", text: "Salty oceans" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Rain, rivers, lakes, and wells provide fresh water, while ocean water is salty.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Food We Eat",
      description:
        "Ch. 8 — Food groups (energy-giving, body-building, protective), regional Indian dishes, seasonal eating, and respecting farmers.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>From hot idli-sambar in the south and makki-di-roti in the north to dhokla in the west and pitha in the east, India's food plate is wonderfully diverse! Chapter 8 teaches how different foods help our body grow, play, and fight sickness—and why fresh, seasonal, home-cooked meals are best.</p>
        <ul>
          <li>Group foods into <strong>Energy-giving, Body-building,</strong> and <strong>Protective</strong> foods.</li>
          <li>Discover what crops grow in different seasons and regions of India.</li>
          <li>Avoid junk food overload and food wastage.</li>
        </ul>

        <h2>2. Three Food Groups Table</h2>
        <table>
          <thead>
            <tr>
              <th>Food Group</th>
              <th>What It Does for Our Body</th>
              <th>Common Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Energy-Giving Foods</span></td>
              <td>Give energy to run, study, and play</td>
              <td>Rice, wheat chapati, millets (ragi, bajra, jowar), potato, ghee</td>
            </tr>
            <tr>
              <td><span class="note-formula">Body-Building Foods</span></td>
              <td>Help grow tall and build strong muscles &amp; bones</td>
              <td>Dal (pulses), milk, curd, paneer, eggs, fish, nuts</td>
            </tr>
            <tr>
              <td><span class="note-formula">Protective Foods</span></td>
              <td>Protect from illness &amp; keep skin/eyes healthy</td>
              <td>Fresh green vegetables, carrots, amla, orange, seasonal fruits</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Balanced Meal (Thali) & Millets</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Eat a Rainbow Plate &amp; Millets?</span>
          <p>A <strong>balanced meal</strong> combines grains (chapati/rice/millets), dal/curd, and colourful vegetables + salad! Nutritious traditional millets like <strong>ragi, jowar, and bajra</strong> grow with less water and give long-lasting strength.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Planning a Balanced Lunchbox</span>
          <p><strong>Question:</strong> Compare two tiffins: Tiffin A has <em>chips and cola</em>; Tiffin B has <em>vegetable paratha, curd, and a guava</em>. Which is healthier and why?</p>
          <p><strong>Solution:</strong> <strong>Tiffin B</strong> is a balanced meal! Wheat paratha gives energy, curd builds strong bones, and vegetables + guava provide vitamins and fibre. Tiffin A has excess salt, oil, and sugar with very little nutrition.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Food Journey from Farm to Plate</span>
          <p><strong>Question:</strong> Put in order: <em>Cooking rotis / Harvesting wheat / Grinding into flour / Sowing seeds</em>.</p>
          <p><strong>Solution:</strong> 1. Sowing seeds &rarr; 2. Harvesting wheat &rarr; 3. Grinding into flour &rarr; 4. Cooking rotis.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Eating Seasonal Fruits</span>
          <p><strong>Question:</strong> Give two examples each of summer and winter seasonal fruits in India.</p>
          <p><strong>Solution:</strong> <strong>Summer:</strong> Mango, Watermelon. <strong>Winter:</strong> Orange, Guava (or Strawberry/Amla).</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Washing Before Eating!</span>
          <p>Always wash raw fruits and salad vegetables thoroughly with clean water before eating, and wash your hands with soap before every meal.</p>
        </div>
      `,
      questions: [
        {
          text: "Which foods are rich in protein and help build strong muscles and bones (body-building foods)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pulses (dal)" },
            { id: "b", text: "Milk and curd" },
            { id: "c", text: "Paneer and eggs" },
            { id: "d", text: "Fizzy cold drinks" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Pulses, milk, curd, paneer, and eggs are body-building foods rich in proteins.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Fresh fruits and green leafy vegetables are called protective foods because they help protect us from falling sick.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Fruits and vegetables contain vital vitamins and minerals that boost immunity and keep us healthy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of these is a nutritious Indian millet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ragi" },
            { id: "b", text: "Candy floss" },
            { id: "c", text: "Potato chips" },
            { id: "d", text: "Chewing gum" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ragi (finger millet), along with jowar and bajra, is a healthy traditional grain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the best habit to prevent food wastage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fill the plate completely and throw away leftovers" },
            { id: "b", text: "Take only as much food on your plate as you can finish" },
            { id: "c", text: "Eat only sweets and skip meals" },
            { id: "d", text: "Never wash fruits before eating" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Taking smaller portions and taking seconds only if still hungry prevents wasting food.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Foods like rice, wheat chapati, and potatoes that help us run, study, and play belong to which food group?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Energy-giving foods" },
            { id: "b", text: "Plastic foods" },
            { id: "c", text: "Salty junk foods" },
            { id: "d", text: "Non-food materials" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Grains, millets, potatoes, and ghee are energy-giving foods that fuel our daily work and play.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which order shows the TRUE journey of wheat roti from farm to plate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cooking rotis -> Grinding into flour -> Sowing seeds -> Harvesting wheat" },
            { id: "b", text: "Sowing seeds -> Harvesting wheat -> Grinding into flour -> Cooking rotis" },
            { id: "c", text: "Grinding into flour -> Sowing seeds -> Cooking rotis -> Harvesting wheat" },
            { id: "d", text: "Harvesting wheat -> Sowing seeds -> Cooking rotis -> Grinding into flour" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "First farmers sow seeds, then harvest ripe wheat, millers grind it into flour, and finally dough is cooked into rotis.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is a lunchbox with vegetable paratha, curd, and a guava healthier than chips and cola?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because cola has more vitamins than guava" },
            { id: "b", text: "Because paratha, curd, and guava form a balanced meal with energy, protein, vitamins, and fibre" },
            { id: "c", text: "Because chips build stronger bones than curd" },
            { id: "d", text: "Because guavas contain zero nutrients" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Paratha gives energy, curd provides protein/calcium, and vegetables + guava give protective vitamins and fibre.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Traditional Indian millets such as ragi, jowar, and bajra need huge amounts of water and give very little nutrition.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Millets like ragi, jowar, and bajra grow well with less water and give long-lasting strength and nutrition.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL items that belong in a healthy, balanced Indian meal (thali):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Whole-wheat chapati, rice, or millet" },
            { id: "b", text: "Dal (pulses) or curd" },
            { id: "c", text: "Seasonal cooked vegetables and fresh salad" },
            { id: "d", text: "Fizzy sugary soda" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A balanced thali combines energy-giving grains, body-building dal/curd, and protective vegetables/fruits.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Staying Healthy and Happy",
      description:
        "Ch. 9 — Daily personal hygiene, dental care, physical exercise, sound sleep, emotional well-being, and digital/screen balance.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Being healthy means much more than not having a fever—it means feeling energetic, clean, strong, and cheerful in both <strong>body and mind</strong>! Chapter 9 explores daily hygiene routines, outdoor play, good posture, rest, and balanced screen habits.</p>
        <ul>
          <li>Follow clean personal habits: handwashing, brushing twice daily, bathing, trimming nails.</li>
          <li>Balance study, outdoor play, restful sleep, and limited screen time.</li>
          <li>Practice simple ways to calm angry or worried feelings.</li>
        </ul>

        <h2>2. Healthy Daily Habits Table</h2>
        <table>
          <thead>
            <tr>
              <th>Habit Area</th>
              <th>Healthy Practice</th>
              <th>Why It Matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Handwashing</span></td>
              <td>Wash with soap for 20 sec before meals &amp; after toilet/play</td>
              <td>Removes invisible germs that cause stomach bugs</td>
            </tr>
            <tr>
              <td><span class="note-formula">Oral Care</span></td>
              <td>Brush teeth morning &amp; before bed; rinse after sweets</td>
              <td>Prevents tooth decay and cavities</td>
            </tr>
            <tr>
              <td><span class="note-formula">Sleep &amp; Posture</span></td>
              <td>Sleep 9–10 hours; sit upright while reading</td>
              <td>Helps brain grow sharp and keeps spine strong</td>
            </tr>
            <tr>
              <td><span class="note-formula">Play &amp; Screen Time</span></td>
              <td>Play outdoors daily; keep screens (TV/phone) limited</td>
              <td>Protects eyesight and builds fitness &amp; friendships</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Healthy Mind & Happiness</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Taking Care of Feelings</span>
          <p>Whenever you feel upset or tired: take <strong>five slow deep breaths</strong>, drink a glass of water, talk openly to parents or teachers, or draw/play outside!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Brush at Night Too?</span>
          <p><strong>Question:</strong> Why is brushing teeth before sleeping just as important as brushing in the morning?</p>
          <p><strong>Solution:</strong> Tiny bits of food left between teeth after dinner feed germs overnight, which make acids that cause tooth decay. Brushing before bed removes food particles and keeps teeth strong!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Coughing & Sneezing Etiquette</span>
          <p><strong>Question:</strong> What should you do when you feel a sneeze or cough coming?</p>
          <p><strong>Solution:</strong> Cover your nose and mouth with a handkerchief or the inside of your bent elbow (not bare hands!), then wash hands with soap.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Choosing After-School Activities</span>
          <p><strong>Question:</strong> Compare watching 3 hours of mobile cartoons vs playing tag for 1 hour + reading/drawing. Which keeps you happier and fitter?</p>
          <p><strong>Solution:</strong> Playing tag and drawing exercise your muscles, give fresh air, rest your eyes from bright screens, and help you sleep soundly at night.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Water vs Soap</span>
          <p>Rinsing hands quickly with plain water alone does not wash away sticky oil and germs—always rub gently with <strong>soap</strong> between fingers and under nails!</p>
        </div>
      `,
      questions: [
        {
          text: "When you cough or sneeze without a handkerchief, what is the safest way to cover your mouth and nose?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Do not cover at all" },
            { id: "b", text: "Cover with the inside of your bent elbow" },
            { id: "c", text: "Cough directly onto your friend's book" },
            { id: "d", text: "Use your bare palms and wipe on clothes" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sneezing into a tissue or your bent elbow stops droplets from spreading germs via hands.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Brushing teeth only in the morning is enough, even after eating sweets at night.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Brushing twice a day—especially before bedtime—clears away food and sugar before germs damage teeth overnight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that keep both body and mind healthy:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Washing hands with soap before eating" },
            { id: "b", text: "Playing outdoors in fresh air" },
            { id: "c", text: "Getting 9–10 hours of sleep every night" },
            { id: "d", text: "Staring at a phone late into the night" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Soap handwashing, outdoor exercise, and adequate sleep support immunity, growth, and mood.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How long should you wash your hands with soap to clean germs properly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 second" },
            { id: "b", text: "At least 20 seconds" },
            { id: "c", text: "Without water" },
            { id: "d", text: "Only once a week" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Scrubbing palms, backs of hands, fingers, and thumbs with soap for at least 20 seconds removes germs thoroughly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many hours of sound sleep should a growing Class 3 child get every night?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 to 3 hours" },
            { id: "b", text: "9 to 10 hours" },
            { id: "c", text: "18 hours" },
            { id: "d", text: "Zero hours" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Getting 9 to 10 hours of sleep helps our body grow, stay energetic, and keep the brain sharp.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is a calm, healthy habit when you feel upset, angry, or worried?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shout loudly and break toys" },
            { id: "b", text: "Take five slow deep breaths, drink water, and talk to parents or teachers" },
            { id: "c", text: "Skip dinner and stay awake all night" },
            { id: "d", text: "Stare at mobile cartoons for four hours" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Deep breathing, drinking water, talking to trusted adults, or playing/drawing helps calm our mind safely.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is brushing your teeth BEFORE going to sleep at night so important?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because toothpaste makes you fall asleep in two seconds" },
            { id: "b", text: "Because leftover food feeds germs overnight, creating acids that cause tooth decay" },
            { id: "c", text: "Because morning brushing removes only yesterday's breakfast" },
            { id: "d", text: "Because teeth only grow at midnight" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Brushing before bed clears away food particles and sugars so germs cannot produce tooth-damaging acids overnight.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Rinsing hands quickly with plain water alone washes away sticky oil and germs just as well as washing with soap.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Plain water does not remove sticky oil and germs; always rub thoroughly with soap for at least 20 seconds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL good daily habits for physical health and posture:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sitting upright while reading or studying" },
            { id: "b", text: "Keeping fingernails trimmed and clean" },
            { id: "c", text: "Rinsing your mouth after eating sweets" },
            { id: "d", text: "Playing mobile games late into the night" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Good sitting posture, clean trimmed nails, and rinsing after sweets protect our spine, hygiene, and teeth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "This World of Things",
      description:
        "Ch. 10 — Classifying natural and human-made materials (wood, clay, metal, glass, cloth, rubber, plastic) and their properties.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Look around your classroom: a wooden desk, a steel water bottle, a cotton shirt, a glass windowpane, a rubber eraser, and a clay flowerpot! Every object is made of one or more <strong>materials</strong> chosen because of their special properties (hard, soft, transparent, waterproof, or bendy).</p>
        <ul>
          <li>Tell <strong>natural materials</strong> (from plants, animals, Earth) apart from <strong>human-made materials</strong>.</li>
          <li>Match materials to their properties: <em>hard/soft, transparent/opaque, waterproof</em>.</li>
        </ul>

        <h2>2. Materials & Properties Table</h2>
        <table>
          <thead>
            <tr>
              <th>Material</th>
              <th>Source</th>
              <th>Key Properties</th>
              <th>Common Objects</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Wood</span></td>
              <td>Natural (Trees)</td>
              <td>Hard, strong, floats on water</td>
              <td>Chair, pencil, cricket bat, boat</td>
            </tr>
            <tr>
              <td><span class="note-formula">Metal (Iron / Steel / Copper)</span></td>
              <td>Natural ores (processed)</td>
              <td>Very hard, shiny, conducts heat well</td>
              <td>Cooking vessel, spoon, key, bell</td>
            </tr>
            <tr>
              <td><span class="note-formula">Glass</span></td>
              <td>Human-made (from sand)</td>
              <td><strong>Transparent</strong> (see-through), smooth, breaks easily</td>
              <td>Windowpane, spectacles, bulb</td>
            </tr>
            <tr>
              <td><span class="note-formula">Cotton / Wool</span></td>
              <td>Natural (Cotton plant / Sheep)</td>
              <td>Soft, breathable, absorbs water</td>
              <td>T-shirt, towel, winter sweater</td>
            </tr>
            <tr>
              <td><span class="note-formula">Rubber / Plastic</span></td>
              <td>Tree latex / Petroleum</td>
              <td>Flexible, waterproof</td>
              <td>Raincoat, eraser, tyre, bucket</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Why Right Material Matters!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Matching Material to Job</span>
          <p>Imagine a <strong>paper umbrella</strong> in heavy rain, or a <strong>glass cricket bat</strong>, or a <strong>wooden frying pan</strong> on gas! Choosing the right material makes objects safe, useful, and durable.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Transparent vs Opaque</span>
          <p><strong>Question:</strong> Why are spectacle lenses and classroom windows made of glass instead of wood?</p>
          <p><strong>Solution:</strong> Glass is <strong>transparent</strong>—it lets sunlight and images pass clearly through it, whereas wood is <strong>opaque</strong> and blocks light.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — One Object, Many Materials</span>
          <p><strong>Question:</strong> Name at least two different materials used to make a <em>school bag</em> or a <em>bicycle</em>.</p>
          <p><strong>Solution:</strong> A bicycle uses <strong>metal</strong> (steel frame/chain), <strong>rubber</strong> (tyres/grips), and <strong>plastic/leather</strong> (seat &amp; reflectors).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Natural vs Human-Made</span>
          <p><strong>Question:</strong> Classify: <em>clay, wool, nylon, bamboo, glass</em>.</p>
          <p><strong>Solution:</strong> <strong>Natural:</strong> clay, wool, bamboo. <strong>Human-made:</strong> nylon, glass.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Paper Comes from Trees!</span>
          <p>Even though notebooks are made in factories, the raw material comes from <strong>wood/bamboo pulp</strong>—that is why saving paper saves trees!</p>
        </div>
      `,
      questions: [
        {
          text: "Why is glass used for making windowpanes and spectacle lenses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because glass is soft like cotton" },
            { id: "b", text: "Because glass is transparent and lets light pass through" },
            { id: "c", text: "Because glass never breaks" },
            { id: "d", text: "Because glass absorbs rainwater" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Glass is transparent, allowing us to see clearly through windows and lenses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which natural material comes from sheep and keeps us warm in winter?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plastic" },
            { id: "b", text: "Wool" },
            { id: "c", text: "Glass" },
            { id: "d", text: "Iron" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Wool is a natural fibre obtained from sheep fleece, used to knit warm sweaters and shawls.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A cooking pan made of paper would work safely over a kitchen stove.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Paper catches fire easily and gets soggy; cooking pans are made from heat-resistant metals like steel, iron, or aluminium.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL materials that come directly from plants or animals (natural origin):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cotton" },
            { id: "b", text: "Wood" },
            { id: "c", text: "Wool" },
            { id: "d", text: "Polyester plastic" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cotton and wood come from plants, and wool comes from animals; polyester is synthetic/human-made.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which natural material from trees is hard, floats on water, and is used to make desks, pencils, and boats?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wood" },
            { id: "b", text: "Glass" },
            { id: "c", text: "Iron" },
            { id: "d", text: "Nylon" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Wood comes from trees, is strong yet light enough to float on water, and is widely used for furniture and boats.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are raincoats and bicycle tyres made from rubber or waterproof plastic instead of cotton cloth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because cotton is too heavy to carry" },
            { id: "b", text: "Because rubber and plastic are flexible and waterproof, while cotton soaks up water" },
            { id: "c", text: "Because rubber melts in rain" },
            { id: "d", text: "Because cotton is transparent like glass" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Rubber and plastic keep water out and bend easily, making them ideal for raincoats and tyres.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Even though notebooks are manufactured in factories, why does saving paper help protect trees?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because notebooks are made from melted glass" },
            { id: "b", text: "Because the raw pulp used to make paper comes from wood and bamboo trees" },
            { id: "c", text: "Because paper grows directly on apple branches" },
            { id: "d", text: "Because old paper turns into metal nails" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Paper is produced from wood and bamboo pulp, so reducing and recycling paper saves living trees.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A bicycle is built out of only one single material—iron—including its tyres and seat.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! One object often combines many materials: a bicycle uses metal (frame), rubber (tyres/grips), and plastic/leather (seat).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL materials that are OPAQUE (they block light so you cannot see through them):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wood" },
            { id: "b", text: "Iron metal" },
            { id: "c", text: "Baked clay brick" },
            { id: "d", text: "Clear window glass" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Wood, iron, and clay brick are opaque; clear window glass is transparent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Making Things",
      description:
        "Ch. 11 — Craftsmanship and making everyday things: pottery (clay, wheel, kiln), baking bricks, weaving fabric, and artisan tools.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Have you ever watched a <strong>potter</strong> turn a lump of wet mud on a spinning wheel into a graceful <em>matka</em> (water pot), or seen how soft mud bricks become rock-hard in a <strong>kiln (bhatti)</strong>? Chapter 11 celebrates how human skill and simple tools transform raw materials into useful everyday items!</p>
        <ul>
          <li>Trace the steps of <strong>pottery making</strong> from wet clay to baked earthen pots.</li>
          <li>Understand how <strong>bricks</strong> are moulded and baked for building strong houses.</li>
          <li>Appreciate <strong>weaving</strong> (warp and weft threads) and local Indian crafts.</li>
        </ul>

        <h2>2. Crafts, Tools & Processes Table</h2>
        <table>
          <thead>
            <tr>
              <th>Craft / Product</th>
              <th>Raw Material</th>
              <th>Key Tool &amp; Process</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Pottery (Matka, Diya, Kulhad)</span></td>
              <td>Fine moist clay</td>
              <td>Shaped on <strong>potter's wheel (chaak)</strong> &rarr; dried &rarr; baked in a <strong>kiln (awa)</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">Bricks</span></td>
              <td>Clay + water</td>
              <td>Pressed into rectangular moulds &rarr; sun-dried &rarr; baked red-hard in a <strong>brick kiln</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">Cloth Weaving</span></td>
              <td>Cotton / silk / wool yarn</td>
              <td>Interlacing threads up-and-down on a <strong>handloom</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">Basket Making</span></td>
              <td>Bamboo strips / reeds</td>
              <td>Split thinly, soaked, and plaited into sturdy baskets</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Why Bake Clay Pots in a Kiln?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Wet Clay vs Baked Terracotta</span>
          <p>Unbaked sun-dried clay pots soften and dissolve if filled with water! Baking them in intense heat inside a <strong>kiln</strong> turns clay into hard, durable <strong>terracotta</strong> that holds water safely and keeps drinking water naturally cool!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Sequence of Making a Clay Pot</span>
          <p><strong>Question:</strong> Arrange the pottery steps in order: <em>Bake in a kiln / Knead wet clay / Dry in sunlight / Shape on potter's wheel</em>.</p>
          <p><strong>Solution:</strong> 1. Knead wet clay &rarr; 2. Shape on potter's wheel &rarr; 3. Dry in sunlight &rarr; 4. Bake in a kiln.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Natural Cooler (Matka)</span>
          <p><strong>Question:</strong> Why does water stored in an earthen <em>matka</em> feel cool in summer without electricity?</p>
          <p><strong>Solution:</strong> Baked clay pots have tiny invisible pores. Tiny drops of water seep to the outside and evaporate, taking away heat and cooling the water inside!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Simple Weaving Activity</span>
          <p><strong>Question:</strong> How can Class 3 students practice weaving with paper?</p>
          <p><strong>Solution:</strong> By weaving coloured paper strips alternately <em>over and under</em> slit paper sheets to create a checkerboard mat—just like threads on a loom!</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Rush Wet Clay into High Fire!</span>
          <p>Pots must first dry slowly in shade/sunlight before baking in a kiln; otherwise trapped moisture turns to steam and cracks the pot.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the oven or furnace used to bake clay pots and bricks hard called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fridge" },
            { id: "b", text: "Kiln" },
            { id: "c", text: "Loom" },
            { id: "d", text: "Sieve" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A kiln heats dried clay pots and bricks until they turn hard and strong.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which tool does a weaver use to interlace threads into cloth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Potter's wheel" },
            { id: "b", text: "Handloom" },
            { id: "c", text: "Hammer" },
            { id: "d", text: "Trowel" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A handloom (or loom) weaves vertical and horizontal yarns together to form fabric.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An unbaked mud pot can hold water for weeks without turning soft or breaking.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Unbaked clay softens back into mud when soaked; baking in a kiln makes it strong and water-resistant.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL items made by potters using baked clay:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Earthen water pot (Matka)" },
            { id: "b", text: "Diwali diya" },
            { id: "c", text: "Tea cup (Kulhad)" },
            { id: "d", text: "Glass mirror" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Matkas, diyas, and kulhads are traditional terracotta/baked clay crafts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the spinning wheel used by a potter to shape wet clay into round pots called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Handloom" },
            { id: "b", text: "Potter's wheel (chaak)" },
            { id: "c", text: "Brick mould" },
            { id: "d", text: "Compass" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A potter shapes soft wet clay smoothly on a spinning potter's wheel (chaak).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sequence shows the CORRECT order of making an earthen clay pot?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bake in a kiln -> Knead wet clay -> Shape on wheel -> Dry in sunlight" },
            { id: "b", text: "Knead wet clay -> Shape on potter's wheel -> Dry in sunlight -> Bake in a kiln" },
            { id: "c", text: "Dry in sunlight -> Bake in a kiln -> Knead wet clay -> Shape on wheel" },
            { id: "d", text: "Shape on wheel -> Bake in a kiln -> Knead wet clay -> Dry in sunlight" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Clay is first kneaded, shaped on the wheel, dried slowly in sun/shade, and finally baked hard in a kiln.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does drinking water stored inside a baked earthen matka feel naturally cool in summer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because clay has electric wires hidden inside" },
            { id: "b", text: "Because tiny pores let small water drops seep out and evaporate, carrying heat away" },
            { id: "c", text: "Because baked clay turns water into ice cubes" },
            { id: "d", text: "Because matkas only work in snowy winter" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Water seeps through microscopic pores in terracotta and evaporates from the outer wall, cooling the water inside.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Freshly shaped wet clay pots should be placed straight into a roaring kiln fire without drying first so they bake faster.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Wet pots must dry slowly first; otherwise trapped water turns to steam and cracks the pot in the kiln.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL raw materials used by artisans to weave cloth or plait sturdy baskets:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cotton or silk yarn" },
            { id: "b", text: "Thin bamboo strips" },
            { id: "c", text: "Natural reeds" },
            { id: "d", text: "Broken glass pieces" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Weavers use cotton, silk, or wool yarn on a handloom, and basket makers plait bamboo strips and reeds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Taking Charge of Waste",
      description:
        "Ch. 12 — Waste segregation (Green bin wet/biodegradable vs Blue bin dry/recyclable), composting, and the 3Rs (Reduce, Reuse, Recycle).",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Every day our homes and schools produce peelings, wrappers, old notebooks, and plastic bottles. If thrown carelessly on roads or drains, waste clogs waterways and harms animals! Chapter 12 empowers us to become <strong>Eco-Champions</strong> using <strong>waste separation</strong> and the <strong>3Rs</strong>.</p>
        <ul>
          <li>Separate waste into <strong>Wet (Biodegradable)</strong> and <strong>Dry (Recyclable)</strong> bins.</li>
          <li>Practice the <strong>3Rs: Reduce, Reuse, Recycle</strong>.</li>
          <li>Learn how kitchen peels and dry leaves turn into rich <strong>compost</strong> for plants.</li>
        </ul>

        <h2>2. Green Bin vs Blue Bin Guide Table</h2>
        <table>
          <thead>
            <tr>
              <th>Bin Colour &amp; Type</th>
              <th>What Goes Inside</th>
              <th>What Happens Next</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Green Bin (Wet / Biodegradable Waste)</span></td>
              <td>Fruit &amp; vegetable peels, leftover food, dry leaves, flowers</td>
              <td>Rots naturally into <strong>compost</strong> (plant food)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Blue Bin (Dry / Recyclable Waste)</span></td>
              <td>Clean paper, cardboard, metal cans, glass bottles, clean plastic</td>
              <td>Sent to recycling centres to make new paper/bottles</td>
            </tr>
          </tbody>
        </table>

        <h2>3. The 3Rs — Reduce, Reuse, Recycle</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Practice the 3Rs Every Day</span>
          <ul>
            <li><strong>REDUCE:</strong> Use less! Carry a cloth bag instead of taking new plastic carry bags.</li>
            <li><strong>REUSE:</strong> Use again! Turn old glass jars into pencil holders or write on blank backs of used sheets.</li>
            <li><strong>RECYCLE:</strong> Convert old newspapers and scrap metal into fresh products at a factory.</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Sorting Classroom & Kitchen Waste</span>
          <p><strong>Question:</strong> Sort into Green Bin or Blue Bin: <em>banana peel, old newspaper, plastic bottle, fallen dry leaves, cardboard box</em>.</p>
          <p><strong>Solution:</strong> <strong>Green Bin (Wet):</strong> banana peel, fallen dry leaves. <strong>Blue Bin (Dry):</strong> old newspaper, plastic bottle, cardboard box.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Best Order of the 3Rs</span>
          <p><strong>Question:</strong> Why is <em>Reduce</em> even better than <em>Recycle</em>?</p>
          <p><strong>Solution:</strong> Recycling still uses factory water and electricity, whereas <strong>reducing</strong> (not creating unnecessary plastic waste in the first place) saves resources completely!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Protecting Street Animals</span>
          <p><strong>Question:</strong> Why should we never throw food wrapped inside tied plastic bags onto streets?</p>
          <p><strong>Solution:</strong> Hungry cows and dogs smell the food and swallow the plastic bag along with it, which makes them dangerously sick.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Mix Wet Food with Dry Paper!</span>
          <p>Once wet food stains dry newspapers or cardboard, they can no longer be recycled cleanly—keep Green and Blue bins separate!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Taking Charge of Waste — 3Rs & Bin Colour Sheet",
          description: "Quick student guide to Green/Blue waste segregation and eco-friendly habits.",
          htmlContent: `
            <h2>Waste Management Quick Sheet</h2>
            <ul>
              <li><strong>Green Bin:</strong> Wet / Kitchen peels / Garden leaves &rarr; Compost!</li>
              <li><strong>Blue Bin:</strong> Dry / Paper, Cardboard, Metal, Plastic &rarr; Recycle!</li>
              <li><strong>3Rs:</strong> <strong>R</strong>educe &bull; <strong>R</strong>euse &bull; <strong>R</strong>ecycle</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which dustbin should you put banana peels and dry garden leaves into?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Blue bin (Dry waste)" },
            { id: "b", text: "Green bin (Wet / Biodegradable waste)" },
            { id: "c", text: "Drain pipe" },
            { id: "d", text: "School desk" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Fruit peels and dry leaves are biodegradable wet waste that belong in the Green bin for composting.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using an empty jam jar to store pencils and crayons is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Reusing" },
            { id: "b", text: "Wasting" },
            { id: "c", text: "Littering" },
            { id: "d", text: "Burning" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Giving an old item a new useful purpose at home is 'Reuse'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Plastic bags rot quickly in soil within two days just like vegetable peels.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Vegetable peels rot naturally into compost, whereas plastic does not decompose easily and pollutes soil for hundreds of years.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL items that belong in the Blue (Dry / Recyclable) bin:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Old newspapers" },
            { id: "b", text: "Cardboard shoebox" },
            { id: "c", text: "Clean plastic bottle" },
            { id: "d", text: "Leftover cooked rice" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Dry paper, cardboard, and clean plastic belong in the Blue bin; leftover food belongs in the Green bin.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does wet biodegradable waste (fruit peels, vegetable scraps, and dry leaves) in a Green bin naturally turn into?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plastic bags" },
            { id: "b", text: "Rich compost (natural plant food)" },
            { id: "c", text: "Metal cans" },
            { id: "d", text: "Glass bottles" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Biodegradable kitchen and garden waste decomposes into nutrient-rich compost that helps plants grow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Carrying your own cloth bag to the market instead of taking new plastic bags every time is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Reduce" },
            { id: "b", text: "Recycle" },
            { id: "c", text: "Composting" },
            { id: "d", text: "Littering" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Choosing a reusable cloth bag cuts down the amount of new plastic waste created—that is 'Reduce'!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should we NEVER throw leftover food wrapped inside tied plastic bags onto roads?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because plastic bags melt in moonlight" },
            { id: "b", text: "Because hungry stray cows and dogs smell the food and swallow the plastic bag, making them seriously sick" },
            { id: "c", text: "Because plastic turns food into compost in one hour" },
            { id: "d", text: "Because stray animals untie every knot safely" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Stray animals cannot unwrap plastic bags and swallow the plastic along with the food, causing severe illness.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Mixing wet leftover curry with dry newspapers inside the same dustbin makes it easier to recycle the newspapers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Once wet food stains paper or cardboard, it can no longer be recycled cleanly—always keep Green and Blue bins separate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL items that belong in the GREEN (Wet / Biodegradable) bin:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Banana and orange peels" },
            { id: "b", text: "Fallen dry garden leaves" },
            { id: "c", text: "Leftover cooked vegetables" },
            { id: "d", text: "Clean glass juice bottle" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Fruit peels, dry leaves, and leftover food are biodegradable wet waste for the Green bin; a clean glass bottle goes in the Blue bin.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
