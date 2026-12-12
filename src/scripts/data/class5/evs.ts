import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS5_EVS: SeedSubjectSpec = {
  name: "EVS",
  description:
    "Our Wondrous World (NCERT NCF-SE 2025–26) — Exploring water, rivers, health, inclusive schools, Indian diversity, unique habitats, materials, textiles, Earth's wonders, and sustainable living across 10 chapters.",
  books: [
    {
      title: "Class 5 Our Wondrous World — Complete EVS Study & Activity Guide",
      author: "EduPulse EVS & Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF guide summarizing water cycle & conservation, river ecosystems, nutrition & hygiene, Indian diversity, materials & fibres, space/Earth systems, and eco-citizenship across all 10 chapters of Class 5 Our Wondrous World.",
      fileName: "class5-our-wondrous-world-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1 - 3: Water, Health & Community (Ch. 1 - 5)",
          lines: [
            "1. Water - The Essence of Life: Freshwater scarcity, water cycle (evaporation, condensation, precipitation), traditional stepwells & rainwater harvesting.",
            "2. Journey of a River: Source (glacier/spring), upper/middle/lower courses, tributaries, delta, and preventing river pollution.",
            "3. Health and Well-being: Balanced diet (carbohydrates, proteins, fats, vitamins, minerals), clean water, sleep, exercise, and hygiene.",
            "4. Our School: A Happy Place: Accessibility, teamwork, waste segregation (green/blue bins), and empathy in school communities.",
            "5. Incredible India: Our Vibrant Country: Physical regions (Himalayas, Plains, Desert, Plateau, Coasts, Islands), languages, festivals, and unity in diversity.",
          ],
        },
        {
          heading: "Unit 4 - 5: Habitats, Materials, Fibres & Planet Earth (Ch. 6 - 10)",
          lines: [
            "6. Some Unique Places: Living root bridges (Meghalaya), houseboats (Kashmir/Kerala), stilt houses, deserts, and cold plateaus.",
            "7. Things Around Us: Natural vs human-made materials; states of matter, sinking/floating, solubility, and biodegradable vs non-biodegradable waste.",
            "8. Clothes: How Things Are Made: Natural fibres (cotton, wool, silk, jute) vs synthetic fibres (nylon, polyester); spinning, weaving, handloom.",
            "9. Our Amazing Planet: Rotation (day/night), revolution (seasons), atmosphere, biosphere, and why Earth supports life.",
            "10. Earth: Our Shared Home: Reduce-Reuse-Recycle (3Rs), biodiversity protection, clean energy, and shared planetary stewardship.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 5 EVS — Our Wondrous World Term I Assessment (Ch. 1 to 5)",
      description:
        "Unit test covering Water, Journey of a River, Health and Well-being, Our School, and Incredible India.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Water – The Essence of Life",
        "Journey of a River",
        "Health and Well-being",
        "Our School: A Happy Place",
        "Incredible India: Our Vibrant Country",
      ],
    },
    {
      title: "Class 5 EVS — Our Wondrous World Term II Assessment (Ch. 6 to 10)",
      description:
        "Unit test covering Unique Places, Things Around Us, Clothes & Fibres, Our Amazing Planet, and Earth: Our Shared Home.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Some Unique Places",
        "Things Around Us",
        "Clothes: How Things Are Made",
        "Our Amazing Planet",
        "Earth: Our Shared Home",
      ],
    },
  ],
  chapters: [
    {
      title: "Water – The Essence of Life",
      description:
        "Our Wondrous World Ch. 1 — Freshwater sources, the water cycle, traditional water harvesting, and conservation.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Earth is called the <strong>Blue Planet</strong> because about 71% of its surface is covered with water—yet <strong>over 97%</strong> is salty ocean water! Only a tiny fraction is accessible freshwater in rivers, lakes, and groundwater. Chapter 1 explores why every living being depends on water and how we can conserve it.</p>

        <h2>2. The Water Cycle & Traditional Conservation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Stages of the Water Cycle</span>
          <ol>
            <li><strong>Evaporation:</strong> Sun heats water in oceans, rivers, and lakes into invisible water vapour.</li>
            <li><strong>Condensation:</strong> Rising vapour cools high in the sky into tiny droplets forming clouds.</li>
            <li><strong>Precipitation:</strong> Heavy cloud droplets fall back as rain, snow, or hail.</li>
            <li><strong>Collection & Infiltration:</strong> Rain refills rivers/ponds and seeps underground to recharge aquifers.</li>
          </ol>
        </div>

        <table>
          <thead>
            <tr>
              <th>Traditional Indian System</th>
              <th>Region / Form</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Baori / Stepwell</td>
              <td>Rajasthan, Gujarat, Delhi</td>
              <td>Deep stone steps reaching cool underground water</td>
            </tr>
            <tr>
              <td>Tanka / Kund</td>
              <td>Thar Desert (Rajasthan)</td>
              <td>Covered underground cistern storing rooftop rainwater</td>
            </tr>
            <tr>
              <td>Johad / Pond</td>
              <td>Community earthen check-dams</td>
              <td>Captures monsoon runoff and raises groundwater table</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Inquiry Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Checking Water Wastage</span>
          <p><strong>Problem:</strong> A dripping tap wastes <span class="note-formula">15 mL</span> of water every minute. How much water is wasted in 1 hour (60 minutes)?</p>
          <p><strong>Solution:</strong> <span class="note-formula">15 &times; 60 = 900 mL</span> (nearly 1 full litre wasted per hour, or over 21 litres a day!). Fixing washers immediately saves thousands of litres.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Why Concrete Pavements Lower Groundwater</span>
          <p><strong>Question:</strong> Why do wells dry up faster in cities covered completely in concrete roads?</p>
          <p><strong>Answer:</strong> Concrete blocks rainwater from seeping into the soil (infiltration), so rainwater rushes into drains instead of recharging underground water tables.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Safe Drinking Water</span>
          <p><strong>Question:</strong> How can we make muddy water safe for drinking at home?</p>
          <p><strong>Answer:</strong> First let mud settle (sedimentation) and pour/filter the clear water, then <strong>boil</strong> it (or use a certified purifier) to kill invisible germs.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <p>Water is the only common substance found naturally on Earth in all three states: <strong>solid (ice), liquid (water), and gas (water vapour)</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which process turns liquid water from oceans and lakes into water vapour due to the Sun's heat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Condensation" },
            { id: "b", text: "Evaporation" },
            { id: "c", text: "Precipitation" },
            { id: "d", text: "Freezing" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Evaporation is the change of liquid water into water vapour when heated by the Sun.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Most of the water on Earth (about 97%) is salty ocean water, not directly fit for drinking.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "About 97% of Earth's water is saline ocean water; less than 3% is freshwater, much of it frozen in glaciers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are traditional deep wells with stone steps built to reach groundwater in Rajasthan and Gujarat called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Aqueducts" },
            { id: "b", text: "Baoris (Stepwells)" },
            { id: "c", text: "Canals" },
            { id: "d", text: "Geysers" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Baoris or stepwells allow people to walk down steps to fetch groundwater year-round.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL effective ways to conserve water in daily life:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Repairing leaking taps promptly" },
            { id: "b", text: "Collecting rooftop rainwater in tanks" },
            { id: "c", text: "Using a bucket instead of a running hose to wash vehicles" },
            { id: "d", text: "Leaving the tap open while brushing teeth" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Fixing leaks, harvesting rainwater, and using buckets save large volumes of freshwater.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which stage of the water cycle cools rising water vapour high in the sky into tiny droplets that form clouds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Evaporation" },
            { id: "b", text: "Condensation" },
            { id: "c", text: "Sedimentation" },
            { id: "d", text: "Infiltration" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Condensation turns warm rising water vapour back into tiny liquid droplets when it cools high in the sky, forming clouds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A dripping tap wastes 15 mL of water every minute. How much water is wasted in 1 hour (60 minutes)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "75 mL" },
            { id: "b", text: "450 mL" },
            { id: "c", text: "900 mL" },
            { id: "d", text: "1,500 mL" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "15 mL per minute x 60 minutes = 900 mL (nearly 1 full litre) wasted in just one hour!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do wells dry up faster in cities covered completely with concrete roads and pavements?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Concrete attracts extra rain clouds away from wells" },
            { id: "b", text: "Concrete blocks rainwater from seeping into the soil (infiltration) to recharge underground aquifers" },
            { id: "c", text: "Concrete turns freshwater into salty ocean water" },
            { id: "d", text: "Wells evaporate faster when surrounded by trees" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "When soil is sealed by concrete, rainwater runs off into drains instead of soaking underground to refill aquifers and wells.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Water is the only common substance found naturally on Earth in all three states: solid (ice), liquid (water), and gas (water vapour).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Water exists naturally across Earth's surface and sky as solid ice/snow, liquid water, and gaseous water vapour.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about traditional Indian water systems and making muddy water safe to drink:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A Tanka / Kund in the Thar Desert is a covered underground cistern storing rooftop rainwater" },
            { id: "b", text: "Johads are community earthen check-dams that capture monsoon runoff and raise groundwater levels" },
            { id: "c", text: "Sedimentation, filtering, and boiling muddy water help remove dirt and kill invisible germs" },
            { id: "d", text: "Precipitation means water turning into invisible vapour under sunlight" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Tankas, Johads, and sedimentation + filtration + boiling are accurate; Precipitation is rain/snow/hail falling from clouds (Evaporation turns liquid into vapour).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Journey of a River",
      description:
        "Our Wondrous World Ch. 2 — From mountain glacier source to valley, plains, tributaries, delta, and keeping rivers clean.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Have you traced a river on a map from a snowy mountain peak all the way to the sea? <strong>"Journey of a River"</strong> follows a river's life story—how it starts as a fast mountain stream, joins <strong>tributaries</strong>, deposits rich fertile silt across plains, supports wildlife and towns, and meets the ocean.</p>

        <h2>2. Stages of a River's Journey</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Landform & Speed</th>
              <th>Key Features</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Source / Upper Course</strong></td>
              <td>High mountains; steep &amp; very fast</td>
              <td>Born from melting glaciers or springs; carves V-shaped valleys &amp; waterfalls</td>
            </tr>
            <tr>
              <td><strong>2. Middle Course (Plains)</strong></td>
              <td>Flat plains; wider &amp; slower</td>
              <td>Forms gentle bends (<strong>meanders</strong>); tributaries join; fertile alluvial soil for farming</td>
            </tr>
            <tr>
              <td><strong>3. Mouth / Lower Course</strong></td>
              <td>Meets sea/ocean; slowest</td>
              <td>Splits into branches depositing sand/silt to form a fan-shaped <strong>delta</strong> (e.g., Sundarbans)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Environmental Cases</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — How Clean Mountain Water Turns Polluted</span>
          <p><strong>Question:</strong> Why is river water crystal clear near its mountain source, yet often dark and unsafe near big cities?</p>
          <p><strong>Answer:</strong> Near the mountains, there are few factories or drains. As the river flows past towns and factories, untreated sewage, chemical dyes, soap runoff, and plastic waste get dumped in, harming fish and drinking water.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Tributary vs Distributary</span>
          <p><strong>Comparison:</strong> A <strong>Tributary</strong> is a smaller stream that flows <em>into</em> a main river (like the Yamuna joining the Ganga). A <strong>Distributary</strong> branches <em>away</em> from a main river near its delta before reaching the sea.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Why River Plains Have Dense Settlements</span>
          <p><strong>Question:</strong> Why did ancient Indian civilizations and modern cities grow beside rivers?</p>
          <p><strong>Answer:</strong> Rivers provide year-round water for drinking and irrigation, deposit fertile silt for crops, and offer easy boat transport.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Terms</span>
          <p>Remember: <strong>Source</strong> = where a river begins; <strong>Mouth</strong> = where it meets a sea/lake; <strong>Delta</strong> = triangular silt deposit at the mouth.</p>
        </div>
      `,
      questions: [
        {
          text: "What is a smaller river or stream that flows into and joins a larger main river called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Delta" },
            { id: "b", text: "Tributary" },
            { id: "c", text: "Glacier" },
            { id: "d", text: "Estuary" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A tributary is a smaller river/stream that feeds water into a larger main river (for example, Yamuna is a tributary of the Ganga).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A river flows fastest in the flat plains near the ocean rather than down steep mountains.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Rivers flow fastest down steep mountain slopes in their upper course and slow down across flat plains.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the fan-shaped landform created when a river deposits fertile silt before entering the sea?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Waterfall" },
            { id: "b", text: "Delta" },
            { id: "c", text: "Plateau" },
            { id: "d", text: "Dune" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "As a river slows near the sea, it drops silt and splits into channels forming a fertile delta.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL actions that protect river ecosystems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Treating sewage and factory wastewater before release" },
            { id: "b", text: "Banning single-use plastics near riverbanks" },
            { id: "c", text: "Planting trees along riverbanks to prevent soil erosion" },
            { id: "d", text: "Washing vehicles and dumping garbage directly into rivers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Wastewater treatment, reducing plastics, and riverbank trees keep rivers healthy and unpolluted.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the beginning point of a river—such as a melting mountain glacier or spring—called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Delta" },
            { id: "b", text: "The Source" },
            { id: "c", text: "The Mouth" },
            { id: "d", text: "A Meander" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The place where a river begins is its Source; where it meets a sea or ocean is its Mouth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In its middle course across flat plains, a river widens and curves into gentle winding bends. What are these bends called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Waterfalls" },
            { id: "b", text: "Glaciers" },
            { id: "c", text: "Meanders" },
            { id: "d", text: "Springs" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "As rivers slow down on flat plains, they curve gracefully from side to side forming bends called meanders.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does a 'Distributary' differ from a 'Tributary'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A tributary flows INTO a main river, whereas a distributary branches AWAY from a main river near its delta" },
            { id: "b", text: "A distributary always flows uphill toward glaciers" },
            { id: "c", text: "Both are names for waterfalls in the upper course" },
            { id: "d", text: "A tributary is saltwater while a distributary is frozen ice" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Tributaries (like the Yamuna joining the Ganga) add water to a main river; distributaries split off near the river's mouth/delta before entering the sea.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "River water is often crystal clear near its mountain source, but becomes polluted near big cities due to untreated sewage, chemical dyes, and plastic waste.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Fewer factories and drains exist in high mountains, whereas urban runoff, factory chemicals, and plastics pollute rivers downstream.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about river landforms and human settlements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In the steep upper course, a fast river carves V-shaped valleys and waterfalls" },
            { id: "b", text: "Rivers deposit fertile alluvial silt across plains, supporting rich farming" },
            { id: "c", text: "Ancient civilizations and modern towns grew beside rivers for drinking water, irrigation, and boat transport" },
            { id: "d", text: "The Sundarbans delta forms at the snowy mountain peak where a river starts" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "V-shaped valleys/waterfalls occur in the upper course, alluvial silt enriches plains, and rivers support settlements; the Sundarbans delta lies at the lower mouth meeting the Bay of Bengal.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Health and Well-being",
      description:
        "Our Wondrous World Ch. 3 — Balanced diet, nutrients, hygiene, physical activity, sleep, and mental well-being.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>True health is more than simply not being sick—it means having energy to learn, play, grow strong, and feel happy! <strong>"Health and Well-being"</strong> explores balanced nutrition, clean habits, daily movement, and rest.</p>

        <h2>2. Five Key Nutrients in a Balanced Diet</h2>
        <table>
          <thead>
            <tr>
              <th>Nutrient</th>
              <th>Role in the Body</th>
              <th>Healthy Indian Food Sources</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Carbohydrates</strong></td>
              <td>Quick daily energy</td>
              <td>Rice, wheat roti, millets (ragi, bajra), potatoes</td>
            </tr>
            <tr>
              <td><strong>Proteins</strong></td>
              <td>Body-building &amp; tissue repair</td>
              <td>Dal (pulses), chana, paneer, milk, curd, eggs</td>
            </tr>
            <tr>
              <td><strong>Fats</strong></td>
              <td>Stored energy &amp; warmth (in moderation)</td>
              <td>Nuts, groundnuts, sesame seeds, ghee, mustard oil</td>
            </tr>
            <tr>
              <td><strong>Vitamins &amp; Minerals</strong></td>
              <td>Immunity &amp; strong bones/eyes/blood</td>
              <td>Fresh seasonal fruits, spinach, carrots, amla</td>
            </tr>
            <tr>
              <td><strong>Water &amp; Roughage (Fibre)</strong></td>
              <td>Smooth digestion &amp; temperature balance</td>
              <td>Drinking water, salads, whole grains, guavas</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Health Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Designing a Balanced Thali</span>
          <p><strong>Problem:</strong> A child eats only plain white rice and chips every day. What is missing and how can the meal be improved?</p>
          <p><strong>Solution:</strong> The meal has mostly carbohydrates and excess salt/oil, lacking <strong>proteins, vitamins, minerals, and fibre</strong>. Adding a bowl of <em>dal/curd</em>, a <em>green vegetable</em>, and a <em>fresh fruit/salad</em> turns it into a balanced meal!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Hygiene & Handwashing</span>
          <p><strong>Question:</strong> Why should we wash hands with soap for at least 20 seconds before meals and after using the toilet?</p>
          <p><strong>Answer:</strong> Soap breaks down grease and removes invisible germs (bacteria and viruses) that cause stomach infections, diarrhoea, and colds.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Sleep & Screen Balance</span>
          <p><strong>Question:</strong> How many hours of sleep does a 10-year-old student need, and why?</p>
          <p><strong>Answer:</strong> About <strong>9–10 hours</strong> of restful sleep each night, because growth hormones work during deep sleep and the brain organizes everything learned during the day.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Millets ("Shree Anna")</span>
          <p>Traditional grains like <strong>jowar, bajra, and ragi</strong> are rich in fibre, iron, and calcium while needing very little water to grow!</p>
        </div>
      `,
      questions: [
        {
          text: "Which nutrients are known as 'body-building foods' because they help muscles grow and repair tissues?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Proteins" },
            { id: "b", text: "Sugars" },
            { id: "c", text: "Saturated oils" },
            { id: "d", text: "Food dyes" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Proteins (found in pulses, milk, paneer, nuts, and eggs) build and repair body tissues.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Eating only packaged chips and sugary drinks every day provides a complete balanced diet.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Packaged junk food lacks essential proteins, vitamins, minerals, and fibre needed for healthy growth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which vitamin-rich food group helps protect our body against infections and keeps eyes and skin healthy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fresh fruits and leafy vegetables" },
            { id: "b", text: "Carbonated soft drinks" },
            { id: "c", text: "Plain white sugar" },
            { id: "d", text: "Fried snacks" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Fresh fruits and colourful vegetables supply vital vitamins and minerals that boost immunity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that support complete physical and mental well-being:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Washing hands with soap before eating" },
            { id: "b", text: "Playing outdoor games or exercising daily" },
            { id: "c", text: "Getting 9-10 hours of sleep every night" },
            { id: "d", text: "Skipping breakfast regularly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Hygiene, physical exercise, and adequate sleep keep body and mind energetic and healthy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which nutrients—found in rice, wheat roti, millets, and potatoes—give our body quick daily energy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Carbohydrates" },
            { id: "b", text: "Proteins" },
            { id: "c", text: "Roughage only" },
            { id: "d", text: "Minerals only" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Carbohydrates are energy-giving nutrients found in grains like rice, wheat, ragi, and bajra as well as potatoes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many hours of restful sleep does a 10-year-old student need each night for growth and brain memory?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3–4 hours" },
            { id: "b", text: "5–6 hours" },
            { id: "c", text: "9–10 hours" },
            { id: "d", text: "15–16 hours" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Growing 10-year-olds need about 9–10 hours of sleep every night so growth hormones work and the brain organises daily learning.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A child eats only plain white rice and salty potato chips every day. What is missing, and how should this meal be improved?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It lacks carbohydrates; add sugary soda" },
            { id: "b", text: "It lacks proteins, vitamins, minerals, and fibre; add dal or curd, a green vegetable, and fresh fruit or salad" },
            { id: "c", text: "It lacks salt and oil; add extra fried snacks" },
            { id: "d", text: "It is already a complete balanced diet" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Rice and chips supply mainly carbohydrates plus excess salt/oil; adding dal/curd (protein), green vegetables (vitamins/minerals), and fruit/salad (vitamins/fibre) makes a balanced thali.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Washing hands with soap for at least 20 seconds before meals and after using the toilet removes invisible germs that cause stomach infections and colds.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Soap breaks down grease and washes away disease-causing bacteria and viruses from hands.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate facts about nutrients and traditional Indian millets ('Shree Anna'):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Millets like jowar, bajra, and ragi are rich in fibre, iron, and calcium while needing very little water to grow" },
            { id: "b", text: "Healthy fats from nuts, groundnuts, and sesame seeds provide stored energy and warmth when eaten in moderation" },
            { id: "c", text: "Water and roughage (fibre) keep digestion smooth and help regulate body temperature" },
            { id: "d", text: "Eating deep-fried chips daily is the best way to build muscle protein" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Millets, moderate healthy fats, and water/roughage support strong health; pulses (dal), paneer, milk, curd, and eggs—not chips—provide body-building protein.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Our School: A Happy Place",
      description:
        "Our Wondrous World Ch. 4 — Inclusive schools, accessibility, teamwork, waste segregation, and caring school communities.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>A school is far more than brick classrooms—it is a shared community of learners, teachers, helpers, gardens, and libraries. <strong>"Our School: A Happy Place"</strong> invites students to observe how teamwork, kindness, accessibility for all, and eco-friendly habits make school welcoming for everyone.</p>

        <h2>2. Building an Inclusive & Green School</h2>
        <table>
          <thead>
            <tr>
              <th>School Pillar</th>
              <th>What It Means</th>
              <th>Student Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Inclusivity &amp; Accessibility</strong></td>
              <td>Every child—including peers using wheelchairs, crutches, or Braille—can participate fully</td>
              <td>Keep ramps clear, speak kindly, never tease or exclude anyone</td>
            </tr>
            <tr>
              <td><strong>Waste Segregation</strong></td>
              <td>Separating wet organic waste (Green bin) from dry recyclables (Blue bin)</td>
              <td>Compost fallen leaves/peels; recycle clean paper and bottles</td>
            </tr>
            <tr>
              <td><strong>Shared Responsibility</strong></td>
              <td>Respecting school staff, library books, desks, and toilets</td>
              <td>Turn off lights/fans when leaving; keep corridors clean</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & School Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Wet vs Dry Waste Sorting</span>
          <p><strong>Problem:</strong> Sort into Green Bin (biodegradable/wet) or Blue Bin (dry/recyclable): <em>banana peel, used notebook paper, plastic water bottle, dry garden leaves</em>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>Green Bin (Compostable):</strong> banana peel, dry garden leaves.</li>
            <li><strong>Blue Bin (Recyclable):</strong> used notebook paper, plastic water bottle.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Making Classrooms Accessible</span>
          <p><strong>Question:</strong> Why do modern schools build gentle ramps with handrails beside stairs?</p>
          <p><strong>Answer:</strong> Ramps ensure students or visitors using wheelchairs, walkers, or recovering from injuries can enter classrooms, libraries, and playgrounds safely and independently.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Resolving Playground Disagreements</span>
          <p><strong>Question:</strong> Two groups want to use the same cricket pitch during lunch break. How can they solve it fairly?</p>
          <p><strong>Answer:</strong> Either combine into larger friendly teams or agree on alternating days/halves of the break—showing cooperation and fairness.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Green vs Blue Bin</span>
          <p><strong>Green = Wet / Biodegradable</strong> (food scraps, leaves) &rarr; becomes compost! <strong>Blue = Dry / Recyclable</strong> (paper, clean plastic, metal, glass).</p>
        </div>
      `,
      questions: [
        {
          text: "Which dustbin colour is generally used for wet, biodegradable waste like fruit peels and garden leaves?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Blue bin" },
            { id: "b", text: "Green bin" },
            { id: "c", text: "Red bin" },
            { id: "d", text: "Black bin" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Green bins collect wet/biodegradable waste that can be turned into compost; Blue bins collect dry recyclables.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Building ramps beside stairs helps make schools accessible and welcoming for students using wheelchairs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ramps and handrails ensure equal, safe access for everyone in the school community.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What useful material can be made in a school garden pit from fallen leaves and fruit peels?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plastic" },
            { id: "b", text: "Natural compost (manure)" },
            { id: "c", text: "Cement" },
            { id: "d", text: "Glass" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Organic waste decomposes into nutrient-rich compost that helps school plants grow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that make our school a happy, eco-friendly place:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Switching off fans and lights before leaving an empty classroom" },
            { id: "b", text: "Including every classmate kindly in games and group work" },
            { id: "c", text: "Separating dry paper waste from wet food waste" },
            { id: "d", text: "Scribbling on school desks and tearing library pages" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Saving electricity, kindness/inclusivity, and waste segregation make schools clean, green, and joyful.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which dustbin colour is used for dry, recyclable waste such as used notebook paper and clean plastic bottles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Green bin" },
            { id: "b", text: "Blue bin" },
            { id: "c", text: "Yellow bin" },
            { id: "d", text: "Brown bin" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Blue bin collects dry recyclable items (paper, clean plastic, glass, metal), while the Green bin collects wet biodegradable waste.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two groups of students want to use the same cricket pitch during lunch break. Which solution shows fairness and cooperation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shouting louder until the other group leaves" },
            { id: "b", text: "Combining into friendly mixed teams or sharing alternating halves of the break" },
            { id: "c", text: "Hiding the cricket bat so nobody can play" },
            { id: "d", text: "Refusing to speak to the other class" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Combining into teams or taking fair turns demonstrates teamwork, inclusion, and peaceful conflict resolution.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which pair of items belongs strictly in the Blue (dry/recyclable) bin rather than the Green (wet/compostable) bin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Banana peel and dry garden leaves" },
            { id: "b", text: "Used notebook paper and a clean plastic water bottle" },
            { id: "c", text: "Leftover vegetable peels and fallen flowers" },
            { id: "d", text: "Apple core and dry grass clippings" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Used notebook paper and clean plastic bottles are dry recyclables for the Blue bin, whereas peels, leaves, and food scraps go in the Green compost bin.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Leaving lights and ceiling fans running inside an empty classroom helps keep a school eco-friendly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Turning off lights and fans whenever leaving an empty room saves electricity and shows shared responsibility.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL actions that build an inclusive, caring, and eco-friendly school:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keeping ramps clear so peers using wheelchairs or crutches can enter rooms safely" },
            { id: "b", text: "Respecting school helpers, library books, desks, and shared washrooms" },
            { id: "c", text: "Sorting fruit peels and dry leaves into the Green bin to make garden compost" },
            { id: "d", text: "Excluding classmates who learn using Braille or assistive devices" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Accessibility, respect for people and property, and composting wet waste make schools joyful and green; every child deserves kindness and full inclusion.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Incredible India: Our Vibrant Country",
      description:
        "Our Wondrous World Ch. 5 — India's diverse landforms, states, languages, cuisines, dance forms, festivals, and national symbols.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>From the snow-capped Himalayas in the north to sunlit Kanyakumari in the south, and from Gujarat's deserts to lush Arunachal Pradesh in the east, India is a land of breathtaking variety. <strong>"Incredible India: Our Vibrant Country"</strong> celebrates our landforms, states, festivals, foods, and unity in diversity.</p>

        <h2>2. India's Major Physical Regions</h2>
        <table>
          <thead>
            <tr>
              <th>Region</th>
              <th>Key Features</th>
              <th>Example States / UTs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Northern Mountains (Himalayas)</td>
              <td>Snowy peaks, cold valleys, birthplaces of major rivers</td>
              <td>Ladakh, Himachal Pradesh, Uttarakhand, Sikkim, Arunachal Pradesh</td>
            </tr>
            <tr>
              <td>Northern Plains</td>
              <td>Flat fertile river plains (Ganga–Brahmaputra–Indus)</td>
              <td>Punjab, Haryana, Uttar Pradesh, Bihar, West Bengal, Assam</td>
            </tr>
            <tr>
              <td>Great Indian Desert (Thar)</td>
              <td>Sandy dunes, hot days, scarce rainfall</td>
              <td>Western Rajasthan</td>
            </tr>
            <tr>
              <td>Peninsular Plateau &amp; Coasts</td>
              <td>Mineral-rich Deccan Plateau, Western &amp; Eastern Ghats, long coastline</td>
              <td>Maharashtra, Karnataka, Telangana, Odisha, Tamil Nadu, Kerala</td>
            </tr>
            <tr>
              <td>Islands</td>
              <td>Coral reefs &amp; tropical forests in Arabian Sea &amp; Bay of Bengal</td>
              <td>Lakshadweep; Andaman &amp; Nicobar Islands</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Cultural Connections</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Unity in Diversity Through Harvest Festivals</span>
          <p><strong>Question:</strong> Why do different Indian states celebrate harvest festivals at the same time of year under different names?</p>
          <p><strong>Answer:</strong> All regions depend on farming and seasons! For example, mid-January brings <strong>Makar Sankranti</strong> (North/West), <strong>Pongal</strong> (Tamil Nadu), <strong>Lohri</strong> (Punjab), and <strong>Magh Bihu</strong> (Assam)—celebrating the same gratitude for food and sunshine in diverse cultural styles.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Food & Geography Link</span>
          <p><strong>Question:</strong> Why is rice and coconut popular in coastal Kerala, while bajra (pearl millet) roti is traditional in Rajasthan?</p>
          <p><strong>Answer:</strong> Local climate shapes food! Heavy coastal rain grows rice and coconut palms abundantly, whereas dry sandy soils of Rajasthan suit drought-hardy millets like bajra.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — National Symbols</span>
          <p>National Flower: <strong>Lotus</strong> | National Bird: <strong>Indian Peacock</strong> | National Animal: <strong>Royal Bengal Tiger</strong> | National Anthem: <em>Jana Gana Mana</em>.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Two Island Groups of India</span>
          <p><strong>Lakshadweep</strong> lies in the <strong>Arabian Sea</strong> (west), while <strong>Andaman &amp; Nicobar Islands</strong> lie in the <strong>Bay of Bengal</strong> (east).</p>
        </div>
      `,
      questions: [
        {
          text: "Which island group of India is located in the Arabian Sea?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Andaman and Nicobar Islands" },
            { id: "b", text: "Lakshadweep" },
            { id: "c", text: "Majuli" },
            { id: "d", text: "Sriharikota" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Lakshadweep lies in the Arabian Sea to the southwest of India, while Andaman & Nicobar lie in the Bay of Bengal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Traditional foods in different Indian regions depend closely on local climate, soil, and crops grown there.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Rice and fish/coconut dominate rainy coasts, while millets like bajra thrive in drier regions like Rajasthan.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which harvest festival is celebrated in Tamil Nadu with freshly boiled sweet rice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pongal" },
            { id: "b", text: "Lohri" },
            { id: "c", text: "Bihu" },
            { id: "d", text: "Onam" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Pongal is Tamil Nadu's famous four-day harvest festival thanking nature and the Sun.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL Indian states/UTs that lie in the Himalayan mountain region:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Himachal Pradesh" },
            { id: "b", text: "Uttarakhand" },
            { id: "c", text: "Sikkim" },
            { id: "d", text: "Kerala" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Himachal Pradesh, Uttarakhand, and Sikkim lie in the Himalayas; Kerala is a coastal southern state.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Indian island group lies in the Bay of Bengal to the east of mainland India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lakshadweep" },
            { id: "b", text: "Andaman and Nicobar Islands" },
            { id: "c", text: "Thar Islands" },
            { id: "d", text: "Deccan Islands" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Andaman and Nicobar Islands lie in the Bay of Bengal (east), whereas Lakshadweep lies in the Arabian Sea (west).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is rice and coconut popular in coastal Kerala, whereas bajra (pearl millet) roti is traditional in Rajasthan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Heavy coastal rains suit rice and coconut palms, while dry sandy Rajasthan soil suits drought-hardy millets like bajra" },
            { id: "b", text: "Rajasthan has too many oceans for rice" },
            { id: "c", text: "Kerala receives zero monsoon rainfall" },
            { id: "d", text: "Bajra only grows underwater" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Regional food habits grow naturally from local climate, rainfall, and soil conditions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In mid-January, harvest festivals are celebrated across India under different names. Magh Bihu is celebrated in ______, and Lohri is celebrated in ______.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kerala ... Gujarat" },
            { id: "b", text: "Assam ... Punjab" },
            { id: "c", text: "Rajasthan ... Tamil Nadu" },
            { id: "d", text: "Odisha ... Ladakh" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Mid-January brings Magh Bihu in Assam, Lohri in Punjab, Pongal in Tamil Nadu, and Makar Sankranti in North/West India.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "India's Peninsular Plateau (Deccan Plateau) lies between the Western and Eastern Ghats and is rich in minerals.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! The Deccan Plateau is bordered by the Western and Eastern Ghats and holds rich mineral deposits.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate facts about India's National Symbols and physical regions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "National Bird: Indian Peacock; National Animal: Royal Bengal Tiger" },
            { id: "b", text: "National Flower: Lotus; National Anthem: Jana Gana Mana" },
            { id: "c", text: "The Northern Plains are fertile plains formed by the Ganga, Brahmaputra, and Indus river systems" },
            { id: "d", text: "The Great Indian Desert (Thar) is located in snowy Ladakh" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "National symbols and the fertile Northern Plains match accurately; the Thar Desert lies in western Rajasthan, while Ladakh is a cold mountain region.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Some Unique Places",
      description:
        "Our Wondrous World Ch. 6 — Adapting homes and lifestyles to unique environments: living root bridges, stilt houses, deserts, cold plateaus, and houseboats.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Humans are remarkably creative! Across extreme rainfall forests, icy mountain plateaus, flood-prone plains, and hot deserts, Indian communities have designed clever homes and bridges in harmony with local nature. <strong>"Some Unique Places"</strong> explores these living adaptations.</p>

        <h2>2. Unique Habitats & Human Adaptations</h2>
        <table>
          <thead>
            <tr>
              <th>Unique Feature / Home</th>
              <th>Place / Region</th>
              <th>Why Built This Way</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Living Root Bridges (Jingkieng Jri)</strong></td>
              <td>Meghalaya (Khasi &amp; Jaintia Hills)</td>
              <td>Guided roots of rubber fig trees grow stronger over decades and resist heavy monsoon floods!</td>
            </tr>
            <tr>
              <td><strong>Chang Ghar (Stilt Houses)</strong></td>
              <td>Assam &amp; flood-prone Northeast</td>
              <td>Raised on bamboo/wooden stilts to stay dry during river floods and keep insects/snakes out</td>
            </tr>
            <tr>
              <td><strong>Houseboats (Shikara / Kettuvallam)</strong></td>
              <td>Dal Lake (Kashmir) &amp; Kerala Backwaters</td>
              <td>Floating wooden homes suited to life on calm lakes and backwaters</td>
            </tr>
            <tr>
              <td><strong>Thick Mud &amp; Stone Houses</strong></td>
              <td>Ladakh (cold desert) / Thar (hot desert)</td>
              <td>Thick mud walls insulate against extreme heat in deserts and freezing cold in Ladakh</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Inquiry Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Living Root Bridges Outlast Iron Bridges</span>
          <p><strong>Question:</strong> Why did people in Meghalaya's wet hills train tree roots into bridges instead of using wooden planks?</p>
          <p><strong>Answer:</strong> Meghalaya receives some of the heaviest rainfall on Earth, which quickly rots cut wooden planks. Living tree roots keep growing thicker and stronger year after year without rotting!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Sloping Roofs vs Flat Roofs</span>
          <p><strong>Comparison:</strong> Houses in snowy Himachal/Kashmir or rainy Assam have <strong>sloping roofs</strong> so snow and rain slide right off. Houses in dry Rajasthan/Ladakh often have <strong>flat roofs</strong> used for drying chillies, grains, and apricots in the sun.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Eco-Friendly Local Materials</span>
          <p><strong>Question:</strong> Why is building with local bamboo, stone, and mud environmentally smart?</p>
          <p><strong>Answer:</strong> Local materials require less transport fuel, blend naturally with climate needs, and cause far less pollution than heavy concrete.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <p><strong>Meghalaya</strong> is famous for <strong>Living Root Bridges</strong>; <strong>Assam</strong> uses bamboo <strong>stilt houses</strong>; <strong>Dal Lake (J&amp;K)</strong> and <strong>Kerala</strong> are famous for <strong>houseboats</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "In which Indian state are famous 'Living Root Bridges' grown from aerial tree roots?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rajasthan" },
            { id: "b", text: "Meghalaya" },
            { id: "c", text: "Gujarat" },
            { id: "d", text: "Haryana" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Khasi and Jaintia communities in Meghalaya weave living roots of Ficus elastica trees across monsoon streams.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Houses in heavy-rain and snowy mountain areas usually have sloping roofs so water and snow slide off easily.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Sloping roofs prevent heavy snow or rainwater from collecting and damaging the roof.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are houses built on raised bamboo stilts in flood-prone areas of Assam?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To touch the clouds" },
            { id: "b", text: "To protect the living floor from floodwaters and dampness" },
            { id: "c", text: "To store snow on the floor" },
            { id: "d", text: "Because bamboo cannot touch mud" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Raising houses on stilts keeps people and belongings dry above seasonal floodwater and away from damp soil.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct shelter-to-place matches:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Living root bridges -> Meghalaya" },
            { id: "b", text: "Houseboats -> Kashmir and Kerala" },
            { id: "c", text: "Bamboo stilt houses -> Assam" },
            { id: "d", text: "Igloos -> Thar Desert" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Root bridges (Meghalaya), houseboats (Kashmir/Kerala), and stilt houses (Assam) match India's regions; igloos are snow shelters of polar Arctic regions, not the Thar Desert.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Where are famous floating wooden houseboats like Shikaras and Kettuvallams found in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dal Lake (Kashmir) and Kerala Backwaters" },
            { id: "b", text: "Thar Desert sand dunes" },
            { id: "c", text: "High Ladakh mountain glaciers" },
            { id: "d", text: "Rajasthan stepwells" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Shikaras/houseboats float on Dal Lake in Kashmir, and traditional Kettuvallam houseboats glide along Kerala's backwaters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do traditional houses in both hot deserts (Thar) and cold deserts (Ladakh) feature thick mud and stone walls?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thick mud and stone walls insulate against extreme heat in hot deserts and freezing cold in Ladakh" },
            { id: "b", text: "To make the houses float during monsoon floods" },
            { id: "c", text: "Because trees grow faster inside stone walls" },
            { id: "d", text: "To attract heavy snowfall indoors" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Thick earthen and stone walls act as natural thermal insulation against harsh desert temperatures—both scorching heat and bitter cold.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did communities in Meghalaya's Khasi and Jaintia Hills train living rubber-fig tree roots into bridges instead of using cut wooden planks?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Extreme rainfall quickly rots cut wood, whereas living tree roots grow thicker and stronger over decades" },
            { id: "b", text: "Living roots can be folded into a backpack" },
            { id: "c", text: "Meghalaya receives no rainfall at all" },
            { id: "d", text: "Wooden planks melt in sunlight" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In one of Earth's rainiest regions, cut timber decays rapidly, while living Jingkieng Jri root bridges strengthen naturally year after year.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In dry regions like Rajasthan and Ladakh, flat house roofs are often used for drying chillies, grains, and apricots in the sun.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Unlike rainy or snowy regions that need sloping roofs, dry sunny regions make practical use of flat roofs for sun-drying food.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about India's unique shelters and eco-friendly local materials:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Chang Ghar stilt houses in Assam stay dry above river floods and keep insects and snakes out" },
            { id: "b", text: "Building with local bamboo, mud, and stone saves transport fuel and suits the local climate" },
            { id: "c", text: "Sloping roofs in Himachal, Kashmir, and Assam help rain and snow slide right off" },
            { id: "d", text: "Bamboo stilt houses are mainly built to survive blizzards in Antarctica" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Assam's Chang Ghar stilts, eco-friendly local materials, and sloping roofs in rainy/snowy regions show smart human adaptation to local nature.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Things Around Us",
      description:
        "Our Wondrous World Ch. 7 — Properties of materials (floating/sinking, solubility, transparency), natural vs human-made, and waste sorting.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Look around your room: a steel spoon, a wooden pencil, a glass window, and a rubber eraser. Why isn't a cooking pan made of paper, or a window made of wood? <strong>"Things Around Us"</strong> helps us test and classify materials by their properties!</p>

        <h2>2. Properties of Everyday Materials</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Meaning</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Solubility</strong></td>
              <td>Whether a substance dissolves completely in water</td>
              <td><strong>Soluble:</strong> salt, sugar | <strong>Insoluble:</strong> sand, chalk powder, oil</td>
            </tr>
            <tr>
              <td><strong>Floating vs Sinking</strong></td>
              <td>Staying on water surface vs dropping to the bottom</td>
              <td><strong>Floats:</strong> dry wood, leaf, empty sealed plastic bottle | <strong>Sinks:</strong> iron nail, stone, coin</td>
            </tr>
            <tr>
              <td><strong>Transparency</strong></td>
              <td>How much light passes through</td>
              <td><strong>Transparent:</strong> clear glass | <strong>Translucent:</strong> butter paper | <strong>Opaque:</strong> wood, steel</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Simple Experiments</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Can an Iron Ship Float When an Iron Nail Sinks?</span>
          <p><strong>Explanation:</strong> A solid iron nail is dense and compact, so it sinks. A ship is shaped like a huge hollow bowl filled mostly with air, making its overall average density lighter than water so it floats!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Testing Solubility</span>
          <p><strong>Problem:</strong> Aarav stirs sugar, sand, and lemon juice separately in three glasses of water. Which ones dissolve?</p>
          <p><strong>Solution:</strong> <strong>Sugar</strong> and <strong>lemon juice</strong> dissolve completely (soluble), forming clear mixtures. <strong>Sand</strong> settles at the bottom (insoluble).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Biodegradable vs Non-Biodegradable</span>
          <p><strong>Comparison:</strong> Vegetable peels, cotton cloth, and paper rot naturally in soil (<strong>biodegradable</strong>). Plastic bags and glass bottles stay unchanged for centuries (<strong>non-biodegradable</strong>) and should be reduced/recycled.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Immiscible Liquids</span>
          <p>Cooking oil does NOT dissolve in water—it floats as a separate top layer!</p>
        </div>
      `,
      questions: [
        {
          text: "Which of the following substances dissolves completely in water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "River sand" },
            { id: "b", text: "Cooking oil" },
            { id: "c", text: "Common salt" },
            { id: "d", text: "Sawdust" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Common salt and sugar are soluble in water; sand, oil, and sawdust do not dissolve.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Clear glass is an opaque material because no light can pass through it.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Clear glass lets light pass through freely, making it transparent (wood and metal are opaque).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which material is biodegradable (rots naturally in soil through tiny decomposers)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plastic wrapper" },
            { id: "b", text: "Vegetable peels" },
            { id: "c", text: "Glass bottle" },
            { id: "d", text: "Aluminium foil" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Organic plant matter like vegetable peels breaks down naturally in soil; plastic, glass, and metal do not.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL items that float on plain water:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A dry wooden block" },
            { id: "b", text: "An empty capped plastic bottle" },
            { id: "c", text: "A dry leaf" },
            { id: "d", text: "An iron key" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Dry wood, air-filled capped plastic bottles, and dry leaves float, while heavy iron keys sink.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word describes a material like butter paper that lets ONLY some light pass through it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Transparent" },
            { id: "b", text: "Translucent" },
            { id: "c", text: "Opaque" },
            { id: "d", text: "Soluble" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Clear glass is transparent (all light passes), butter paper is translucent (partial light passes), and wood or steel is opaque (blocks light).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What happens when you stir cooking oil into a glass of plain water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The oil dissolves completely to make a clear solution" },
            { id: "b", text: "The oil does not dissolve and floats as a separate layer on top of the water" },
            { id: "c", text: "The oil sinks to the bottom like sand" },
            { id: "d", text: "The oil turns the water into solid ice" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Cooking oil is an immiscible liquid—it does not dissolve in water and floats above it as a separate top layer.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why can a huge ship made of iron float on the ocean while a tiny solid iron nail sinks immediately?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ocean water has no gravity" },
            { id: "b", text: "A ship is shaped like a giant hollow bowl filled mostly with air, making its overall average density lighter than water" },
            { id: "c", text: "Iron nails are made of soluble sugar" },
            { id: "d", text: "Ships are pushed up by underwater magnets" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A solid iron nail is dense and compact, so it sinks; a ship encloses a huge volume of air inside its hull, lowering its overall density below water.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Plastic carry bags and glass bottles are biodegradable and rot completely in garden soil within a few weeks.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Plastic bags and glass are non-biodegradable and remain unchanged for centuries, whereas vegetable peels, cotton, and paper rot naturally.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true observations from testing everyday materials:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sugar and lemon juice are soluble and dissolve completely in water" },
            { id: "b", text: "Sand and chalk powder are insoluble in water" },
            { id: "c", text: "Wood and steel are opaque materials that block light" },
            { id: "d", text: "A solid stone and an iron coin float easily on plain water" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sugar/lemon juice dissolve, sand/chalk powder do not, and wood/steel are opaque; a stone and iron coin are denser than water and sink.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Clothes: How Things Are Made",
      description:
        "Our Wondrous World Ch. 8 — Natural fibres (cotton, wool, silk, jute) vs synthetic fibres, spinning, weaving, handlooms, and regional textiles.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Before a cotton shirt or a woollen sweater reaches your wardrobe, it begins as a plant boll or an animal fleece! <strong>"Clothes: How Things Are Made"</strong> traces how raw <strong>fibres</strong> are spun into <strong>yarn</strong> and woven or knitted into comfortable <strong>fabrics</strong>.</p>

        <h2>2. Natural vs Synthetic Fibres</h2>
        <table>
          <thead>
            <tr>
              <th>Fibre</th>
              <th>Category &amp; Source</th>
              <th>Best Season / Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Cotton</strong></td>
              <td>Plant fibre (cotton plant bolls)</td>
              <td>Hot summers—absorbs sweat &amp; lets air pass</td>
            </tr>
            <tr>
              <td><strong>Jute</strong></td>
              <td>Plant fibre (stem of jute plant)</td>
              <td>Strong sacks, ropes, eco-friendly carry bags, mats</td>
            </tr>
            <tr>
              <td><strong>Wool</strong></td>
              <td>Animal fibre (fleece of sheep, yak, Angora goat)</td>
              <td>Cold winters—traps warm body air</td>
            </tr>
            <tr>
              <td><strong>Silk</strong></td>
              <td>Animal fibre (cocoon of silkworm)</td>
              <td>Smooth, shiny festive garments (e.g. Banarasi, Kanjeevaram)</td>
            </tr>
            <tr>
              <td><strong>Nylon / Polyester</strong></td>
              <td>Human-made (synthetic, from petroleum)</td>
              <td>Raincoats, umbrellas, quick-dry sportswear</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Textile Process</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Fibre &rarr; Yarn &rarr; Fabric</span>
          <p><strong>Question:</strong> Arrange the steps of making cotton cloth in order: <em>Weaving, Ginning, Spinning</em>.</p>
          <p><strong>Answer:</strong> (1) <strong>Ginning</strong> (separating cotton fibres from seeds) &rarr; (2) <strong>Spinning</strong> (twisting fibres into yarn using a charkha/spindle) &rarr; (3) <strong>Weaving</strong> (interlacing two sets of yarns on a loom to form fabric).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Why Cotton in Summer & Wool in Winter?</span>
          <p><strong>Explanation:</strong> Cotton breathes well and absorbs perspiration to cool the skin. Fluffy wool fibres trap pockets of still air, which acts as an insulator keeping body heat inside!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Safety Around Kitchen Fire</span>
          <p><strong>Question:</strong> Why is wearing cotton safer than synthetic polyester near a stove or fireworks?</p>
          <p><strong>Answer:</strong> Synthetic fabrics melt and stick to the skin when heated, whereas natural cotton does not melt.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Weaving vs Knitting</span>
          <p><strong>Weaving</strong> uses two sets of threads crossing over and under (like a mat on a loom). <strong>Knitting</strong> uses a single continuous yarn looped with needles (like a woollen sweater).</p>
        </div>
      `,
      questions: [
        {
          text: "What is the process of twisting raw fibres into long threads (yarn) called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Weaving" },
            { id: "b", text: "Spinning" },
            { id: "c", text: "Dyeing" },
            { id: "d", text: "Ironing" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Spinning twists short loose fibres together into continuous yarn, traditionally using a takli or charkha.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Silk and wool are natural fibres obtained from animals.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Wool comes from sheep/yak/goat fleece and silk comes from silkworm cocoons, so both are natural animal fibres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is cotton preferred over polyester during hot Indian summers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cotton absorbs sweat and lets air circulate" },
            { id: "b", text: "Cotton is heavier and traps more heat" },
            { id: "c", text: "Cotton melts in sunlight" },
            { id: "d", text: "Cotton repels all water like plastic" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Cotton is breathable and absorbs moisture, helping the body stay cool in hot weather.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL natural plant fibres:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cotton" },
            { id: "b", text: "Jute" },
            { id: "c", text: "Linen (flax)" },
            { id: "d", text: "Nylon" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Cotton, jute, and linen come from plants; nylon is a synthetic fibre made in factories.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "From which part of a silkworm's life cycle is natural silk fibre obtained?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The leaves eaten by the caterpillar" },
            { id: "b", text: "The cocoon spun by the silkworm" },
            { id: "c", text: "The wings of the adult moth" },
            { id: "d", text: "The stem of a cotton plant" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Silk is an animal fibre unwound from the smooth cocoon spun by a silkworm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Arrange the three steps of turning raw cotton bolls into woven cotton cloth in the right order:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Weaving -> Ginning -> Spinning" },
            { id: "b", text: "Ginning -> Spinning -> Weaving" },
            { id: "c", text: "Spinning -> Weaving -> Ginning" },
            { id: "d", text: "Ginning -> Weaving -> Spinning" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "First Ginning separates fibres from seeds; then Spinning twists fibres into yarn; finally Weaving interlaces yarns into fabric on a loom.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is wearing natural cotton clothes much safer than wearing synthetic polyester near a kitchen stove or fireworks?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Synthetic polyester melts and sticks painfully to the skin when heated, whereas natural cotton does not melt" },
            { id: "b", text: "Cotton is fireproof metal" },
            { id: "c", text: "Polyester freezes near flames" },
            { id: "d", text: "Cotton dissolves in air" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Synthetic fibres made from petroleum melt at high heat and cling to skin, making natural cotton far safer around open flames.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Weaving uses a single continuous yarn looped with two knitting needles, while knitting uses two sets of threads crossing on a loom.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! It is the reverse: Weaving interlaces two sets of threads on a loom, whereas Knitting loops a single continuous yarn with needles.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about natural and synthetic fibres:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Fluffy wool fibres trap pockets of still air that insulate and keep body heat inside during winter" },
            { id: "b", text: "Jute comes from the stem of the jute plant and is used for strong sacks, ropes, and carry bags" },
            { id: "c", text: "Nylon and polyester are synthetic fibres made from petroleum, used in raincoats and quick-dry sportswear" },
            { id: "d", text: "Ginning means painting patterns on finished silk sarees" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Wool insulation, jute stem fibre, and synthetic petroleum fibres are accurate; ginning is separating cotton fibres from seeds.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Our Amazing Planet",
      description:
        "Our Wondrous World Ch. 9 — Earth in the Solar System, rotation (day & night), revolution (seasons), atmosphere, and life-supporting conditions.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Out of all the planets orbiting our Sun, Earth is the only known world teeming with forests, liquid oceans, birds, and human civilizations. <strong>"Our Amazing Planet"</strong> explains what makes Earth special and how its two motions create day, night, and the cycle of seasons.</p>

        <h2>2. Earth's Motions & Life-Supporting Spheres</h2>
        <table>
          <thead>
            <tr>
              <th>Motion / Feature</th>
              <th>Duration / Description</th>
              <th>Effect on Earth</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rotation</strong></td>
              <td>Earth spins on its tilted axis once every <strong>24 hours</strong> (West &rarr; East)</td>
              <td>Causes <strong>Day and Night</strong>; Sun appears to rise in the East</td>
            </tr>
            <tr>
              <td><strong>Revolution</strong></td>
              <td>Earth orbits the Sun once in <strong>365&frac14; days</strong> (1 year)</td>
              <td>Combined with axial tilt, causes <strong>Seasons</strong></td>
            </tr>
            <tr>
              <td><strong>Atmosphere</strong></td>
              <td>Blanket of air (Nitrogen 78%, Oxygen 21%, CO<sub>2</sub>, vapour)</td>
              <td>Provides breath, traps gentle warmth, blocks harmful UV rays &amp; meteors</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Space Concepts</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Is There Day in India When It Is Night in the USA?</span>
          <p><strong>Explanation:</strong> Earth is a round sphere and only half of it faces the Sun at any moment. Because India and the USA are on opposite sides of the globe, when Earth rotates India into sunlight, the USA turns into Earth's shadow (night).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Leap Year Connection</span>
          <p><strong>Problem:</strong> Why does February have 29 days once every 4 years?</p>
          <p><strong>Solution:</strong> One full revolution takes <span class="note-formula">365 days and about 6 hours (1/4 day)</span>. Over 4 years, <span class="note-formula">4 &times; 6 hours = 24 hours = 1 extra day</span>, added as February 29 in a Leap Year!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Goldilocks Zone</span>
          <p><strong>Question:</strong> What three things make Earth able to support life?</p>
          <p><strong>Answer:</strong> (1) Just-right distance from the Sun (liquid water doesn't all boil or freeze); (2) breathable oxygen-rich atmosphere; (3) fertile soil and ozone protection.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Don't Confuse Rotation & Revolution!</span>
          <p><strong>Rotation</strong> = spinning on its own axis (24 hrs &rarr; Day &amp; Night). <strong>Revolution</strong> = orbiting the Sun (365&frac14; days &rarr; Year &amp; Seasons).</p>
        </div>
      `,
      questions: [
        {
          text: "Which motion of the Earth causes Day and Night?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rotation of Earth on its axis" },
            { id: "b", text: "Revolution around the Sun" },
            { id: "c", text: "Movement of the Moon" },
            { id: "d", text: "Blowing of ocean winds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Earth spins (rotates) on its axis once every 24 hours, bringing different sides into sunlight and shadow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Earth takes approximately 365 and a quarter days to complete one revolution around the Sun.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "One revolution takes 365¼ days; the extra ¼ day adds up to 1 full leap day every 4 years.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which gas makes up about 21% of Earth's atmosphere and is essential for breathing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Helium" },
            { id: "b", text: "Oxygen" },
            { id: "c", text: "Carbon monoxide" },
            { id: "d", text: "Argon" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Air contains ~78% nitrogen and ~21% oxygen, which humans and animals breathe to survive.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL conditions that make Earth uniquely suited for life:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Presence of liquid water" },
            { id: "b", text: "Protective breathable atmosphere" },
            { id: "c", text: "Moderate temperature at a safe distance from the Sun" },
            { id: "d", text: "Surface temperatures hot enough to melt rock everywhere" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Liquid water, an oxygen-rich protective atmosphere, and moderate temperatures sustain Earth's rich biosphere.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which gas makes up the largest share—about 78%—of Earth's atmosphere?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Oxygen" },
            { id: "b", text: "Nitrogen" },
            { id: "c", text: "Carbon dioxide" },
            { id: "d", text: "Water vapour" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Earth's atmosphere consists of about 78% Nitrogen, 21% Oxygen, and ~1% carbon dioxide, argon, and water vapour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is it daytime in India at the exact same moment it is nighttime in the USA?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Sun switches itself off over the USA every night" },
            { id: "b", text: "Because Earth is spherical and rotates, when India faces the Sun, the opposite side including the USA lies in Earth's shadow" },
            { id: "c", text: "Because the USA orbits a different Sun" },
            { id: "d", text: "Because clouds block the Sun for 12 hours every day" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Only half of spherical Earth faces the Sun at any instant; as Earth rotates, opposite sides experience day and night alternately.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does Earth's revolution time of 365 days and about 6 hours (365¼ days) produce a Leap Year once every 4 years?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Over 4 years, 4 x 6 hours = 24 hours = 1 extra day, added as February 29" },
            { id: "b", text: "Earth stops rotating for 24 hours every 4 years" },
            { id: "c", text: "February always has 30 days in odd years" },
            { id: "d", text: "The Moon adds an extra hour to every day" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Collecting the extra ~6 hours each year for 4 years adds up to 24 hours (1 full day), creating February 29 in a Leap Year.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Earth rotates on its axis from East to West, which makes the Sun appear to rise in the West.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Earth rotates from West to East once every 24 hours, which is why the Sun appears to rise in the East and set in the West.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Earth's atmosphere and orbital motions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The atmosphere shields Earth from harmful UV rays and burning meteors while trapping gentle warmth" },
            { id: "b", text: "Earth's axial tilt combined with its revolution around the Sun causes the cycle of seasons" },
            { id: "c", text: "Earth's just-right distance from the Sun allows water to stay liquid across oceans and rivers" },
            { id: "d", text: "One full rotation of Earth on its own axis takes 365 days" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Atmospheric protection, tilted revolution for seasons, and liquid water sustain life; Rotation takes 24 hours (Revolution takes 365¼ days).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Earth: Our Shared Home",
      description:
        "Our Wondrous World Ch. 10 — Environmental stewardship, 3Rs (Reduce, Reuse, Recycle), clean energy, biodiversity, and caring for our shared planet.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Earth belongs not only to humans today—we share this home with forests, rivers, insects, tigers, whales, and future generations of children. <strong>"Earth: Our Shared Home"</strong> brings everything together into practical action: protecting biodiversity, cutting waste with the <strong>3Rs</strong>, and choosing clean energy.</p>

        <h2>2. The 3Rs & Sustainable Choices</h2>
        <table>
          <thead>
            <tr>
              <th>Principle</th>
              <th>Meaning</th>
              <th>Everyday Student Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Reduce</strong></td>
              <td>Buy and use less in the first place (most powerful!)</td>
              <td>Carry a cloth bag; refuse plastic straws; print on both sides</td>
            </tr>
            <tr>
              <td><strong>2. Reuse</strong></td>
              <td>Use items again before throwing them away</td>
              <td>Use steel tiffins &amp; refillable bottles; repurpose glass jars; pass outgrown books</td>
            </tr>
            <tr>
              <td><strong>3. Recycle</strong></td>
              <td>Process old paper, glass, metal, and clean plastic into new items</td>
              <td>Place clean dry recyclables in the Blue Bin or hand to kabadiwala</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Eco-Citizenship</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Renewable vs Fossil Energy</span>
          <p><strong>Comparison:</strong> Burning <strong>coal and petrol</strong> (fossil fuels) releases smoke and greenhouse gases and will eventually run out. <strong>Solar panels, wind turbines, and flowing water</strong> provide clean renewable energy without polluting the sky.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Why Every Species Matters (Food Webs)</span>
          <p><strong>Question:</strong> Why does protecting bees and sparrows matter to human farmers?</p>
          <p><strong>Answer:</strong> Bees pollinate fruit and vegetable flowers so crops grow; sparrows eat harmful crop-eating insects! Every creature plays a role in nature's balance.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Green Habits Checklist</span>
          <p>Plant native trees, walk or cycle short distances, save electricity and water, compost kitchen waste, and respect all living creatures.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Best Order of the 3Rs</span>
          <p><strong>Reduce</strong> comes first because preventing waste altogether saves the most energy and resources!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Earth: Our Shared Home — 3Rs & Eco-Action Sheet",
          description: "Quick revision sheet for Reduce-Reuse-Recycle, renewable energy, and biodiversity.",
          htmlContent: `
            <h2>Planet Stewardship Quick Sheet</h2>
            <ul>
              <li><strong>3Rs:</strong> Reduce (use less), Reuse (use again), Recycle (make into new products).</li>
              <li><strong>Clean Renewable Energy:</strong> Solar, Wind, Hydro (water).</li>
              <li><strong>Biodiversity:</strong> Every plant, pollinator, and animal keeps ecosystems balanced.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the 3Rs means using less and avoiding unnecessary single-use items in the first place?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Reduce" },
            { id: "b", text: "Recycle" },
            { id: "c", text: "Replace" },
            { id: "d", text: "Remove" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Reduce means minimizing consumption and preventing waste before it is created.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Bees and butterflies help farmers by pollinating flowers so fruits and seeds can grow.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Pollinators are essential for reproducing most flowering plants and food crops.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which energy source is clean and renewable (does not run out or pollute the air while generating electricity)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Coal" },
            { id: "b", text: "Diesel" },
            { id: "c", text: "Solar energy" },
            { id: "d", text: "Petrol" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Solar energy from sunlight is renewable and clean; coal, diesel, and petrol are non-renewable fossil fuels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL eco-friendly habits that help protect Earth, our shared home:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Carrying a reusable cloth bag when shopping" },
            { id: "b", text: "Planting native trees and caring for saplings" },
            { id: "c", text: "Refilling a steel water bottle instead of buying plastic bottles" },
            { id: "d", text: "Burning plastic waste in open yards" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Reusable bags/bottles and planting trees help Earth; burning plastic releases toxic fumes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Among the 3Rs (Reduce, Reuse, Recycle), which principle comes FIRST as the most effective because it prevents waste from being made at all?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Reduce" },
            { id: "b", text: "Reuse" },
            { id: "c", text: "Recycle" },
            { id: "d", text: "Repaint" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Reduce comes first because avoiding unnecessary items altogether saves the most raw materials and energy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which everyday student habit best demonstrates the 'Reuse' principle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Buying a new disposable plastic bottle every afternoon" },
            { id: "b", text: "Using steel tiffins, refillable bottles, and passing outgrown textbooks to younger students" },
            { id: "c", text: "Burning old notebooks in the backyard" },
            { id: "d", text: "Throwing glass jars into a pond" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Reusing durable items like steel tiffins, refillable bottles, glass jars, and textbooks extends their life and cuts waste.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is protecting small creatures like bees and sparrows directly important to human farmers and our food supply?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bees pollinate fruit and vegetable flowers so crops grow, and sparrows eat harmful crop-damaging insects" },
            { id: "b", text: "Bees dig underground wells for farmers" },
            { id: "c", text: "Sparrows weave cotton into shirts" },
            { id: "d", text: "They turn fossil fuels into solar panels" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Every species plays a role in nature's food web: bees pollinate crops and sparrows control insect pests naturally.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Burning coal and petrol (fossil fuels) is a clean, renewable way to generate electricity that never runs out or pollutes the air.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Coal and petrol are non-renewable fossil fuels that release smoke and greenhouse gases; solar, wind, and flowing water provide clean renewable energy.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL responsible eco-citizenship actions that help care for Earth:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Placing clean dry paper, glass, and metal in the Blue Bin or handing them to a kabadiwala to recycle" },
            { id: "b", text: "Printing or writing on both sides of paper and carrying a cloth shopping bag" },
            { id: "c", text: "Planting native trees, composting kitchen waste, and walking or cycling short distances" },
            { id: "d", text: "Dumping single-use plastic straws into nearby rivers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Recycling dry materials, reducing paper/plastic waste, planting native trees, and cycling/walking help protect Earth's shared ecosystems.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
