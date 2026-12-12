import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS4_EVS: SeedSubjectSpec = {
  name: "EVS",
  description:
    "Our Wondrous World (NCERT Class 4) — Environmental Studies covering communities, neighbourhood services, biodiversity trails, animal & plant life cycles, nutrition, hygiene, simple machines & forces, crafts/materials, landforms & climates, and our sky across all 10 chapters.",
  books: [
    {
      title: "Class 4 Our Wondrous World — Complete EVS Concept & Activity Handbook",
      author: "EduPulse Environmental Studies Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable PDF handbook summarizing all 10 chapters of Class 4 Our Wondrous World with comparison tables, science explanations, simple machines, landforms, and sky/astronomy facts.",
      fileName: "class4-our-wondrous-world-evs-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1 & 2: Community, Nature & Growth (Ch. 1 - 5)",
          lines: [
            "1. Living Together: Community cooperation, public spaces, inclusion, Van Mahotsav.",
            "2. Exploring Our Neighbourhood: Essential services (post office, bank, hospital, fire station, market), map reading.",
            "3. Nature Trail: Biodiversity, animal adaptations (camouflage, beaks, claws), food chains, national parks.",
            "4. Growing Up with Nature: Seed germination (water, air, warmth), animal life cycles (butterfly, frog), growth.",
            "5. Food for Health: Nutrients (Carbohydrates, Proteins, Fats, Vitamins & Minerals), hydration, spoilage & preservation.",
          ],
        },
        {
          heading: "Unit 3 & 4: Health, Technology, Earth & Sky (Ch. 6 - 10)",
          lines: [
            "6. Happy and Healthy Living: Physical & mental wellbeing, clean water/sanitation, first aid, good touch/safe habits.",
            "7. How Things Work: Push & pull forces, friction, wheels, levers, pulleys, gears, and simple electrical circuits.",
            "8. How Things are Made: Raw materials -> finished goods (cotton -> fabric, paper making, pottery, metal tools).",
            "9. Different Lands, Different Lives: Mountains, plains, deserts, coastal islands - houses, clothes, food & adaptations.",
            "10. Our Sky: Sun, Earth's rotation (day/night), Moon phases (New Moon to Full Moon), constellations & planets.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 4 EVS — Our Wondrous World Term I Assessment (Ch. 1–5)",
      description:
        "Term I assessment covering Living Together, Neighbourhood Services, Nature Trail, Growing Up with Nature, and Food for Health.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Living Together",
        "Exploring Our Neighbourhood",
        "Nature Trail",
        "Growing Up with Nature",
        "Food for Health",
      ],
    },
    {
      title: "Class 4 EVS — Our Wondrous World Term II Assessment (Ch. 6–10)",
      description:
        "Term II assessment covering Healthy Living, How Things Work, How Things are Made, Different Lands, and Our Sky.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Happy and Healthy Living",
        "How Things Work",
        "How Things are Made",
        "Different Lands, Different Lives",
        "Our Sky",
      ],
    },
  ],
  chapters: [
    {
      title: "Living Together",
      description:
        "Ch. 1 — Community cooperation, shared public spaces (parks, libraries, water taps), Van Mahotsav, and helping everyone feel included.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Just like honeybees in a hive or ants in a colony, humans live in communities where people depend on one another every day! <em>Living Together</em> shows how neighbours cooperate during festivals (like <strong>Van Mahotsav</strong>), maintain clean parks and shared spaces, and support elders or differently abled residents.</p>
        <ul>
          <li>Appreciate community cooperation and shared public property.</li>
          <li>Understand how <strong>inclusive design</strong> (ramps, tactile paths) helps everyone.</li>
          <li>Recognize environmental teamwork like <strong>Van Mahotsav</strong> (tree-planting festival).</li>
        </ul>

        <h2>2. Shared Spaces & Community Responsibilities Table</h2>
        <table>
          <thead>
            <tr>
              <th>Shared Public Space</th>
              <th>Who Uses It</th>
              <th>Our Shared Duty</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Neighbourhood Park</span></td>
              <td>Children, elders, joggers, birds</td>
              <td>Do not pluck flowers; use dustbins; wait turns on swings</td>
            </tr>
            <tr>
              <td><span class="note-formula">Public Library / School</span></td>
              <td>Students, teachers, readers</td>
              <td>Keep silence, handle books with clean hands, return on time</td>
            </tr>
            <tr>
              <td><span class="note-formula">Streets &amp; Footpaths</span></td>
              <td>Pedestrians, wheelchair users, cyclists</td>
              <td>Avoid parking or dumping garbage on footpaths; keep ramps clear</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Inclusive Community</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Making Spaces Friendly for Everyone</span>
          <p>Adding a smooth <strong>ramp</strong> alongside stairs helps wheelchair users, elderly grandparents, and parents pushing baby strollers move safely and independently!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Van Mahotsav Teamwork</span>
          <p><strong>Question:</strong> What is <em>Van Mahotsav</em>, and why do communities celebrate it together in July?</p>
          <p><strong>Solution:</strong> Van Mahotsav ("Festival of Trees") is India's annual tree-planting drive held during the monsoon in July because rainwater helps newly planted saplings take root and survive!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Teamwork in Nature</span>
          <p><strong>Question:</strong> Give one example of animals living and working together in a community.</p>
          <p><strong>Solution:</strong> <strong>Honeybees</strong> work together in a hive—worker bees collect nectar, build wax honeycombs, guard the hive, and feed young larvae!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Resolving Neighbourhood Conflicts</span>
          <p><strong>Question:</strong> Two groups of children want to use the same small park—one for badminton and one for elders walking. How can they live together happily?</p>
          <p><strong>Solution:</strong> Divide spaces or timings politely (e.g., walking on the outer paved track while games stay in the centre lawn, or fixing evening play hours).</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Public Property Is OUR Property!</span>
          <p>Park benches, streetlamps, and buses belong to everyone—scratching or damaging them harms our own community.</p>
        </div>
      `,
      questions: [
        {
          text: "Why are smooth ramps built next to stairs in modern schools, parks, and buildings?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To make buildings taller" },
            { id: "b", text: "So wheelchair users, elders, and strollers can enter safely and independently" },
            { id: "c", text: "To park cars inside classrooms" },
            { id: "d", text: "To block rainwater" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ramps make public spaces accessible and inclusive for wheelchair users and senior citizens.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During which month is Van Mahotsav (tree-planting week) celebrated across India to take advantage of monsoon rains?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "January" },
            { id: "b", text: "July" },
            { id: "c", text: "December" },
            { id: "d", text: "May" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Van Mahotsav is celebrated in the first week of July when monsoon moisture helps saplings grow.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Honeybees and ants are examples of insects that live and cooperate in organized communities.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Both honeybees and ants divide tasks such as building homes, gathering food, and protecting the young.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL good habits for living happily in a neighbourhood:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keeping park benches and walls clean" },
            { id: "b", text: "Greeting and helping elderly neighbours" },
            { id: "c", text: "Planting and watering saplings together" },
            { id: "d", text: "Blocking footpaths with garbage bags" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cleanliness, kindness to elders, and planting trees strengthen community harmony.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do communities in India plant saplings during the monsoon rains in July (Van Mahotsav)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monsoon rainwater helps newly planted saplings take root and survive" },
            { id: "b", text: "Tree leaves only grow in the month of July" },
            { id: "c", text: "Monsoon wind turns saplings into wooden benches" },
            { id: "d", text: "Schools are closed for the entire month of July" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Consistent monsoon moisture helps young roots settle into the soil without drying out.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How do honeybees cooperate inside a hive as a community?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Worker bees collect nectar, build wax honeycombs, guard the hive, and feed larvae together" },
            { id: "b", text: "Each honeybee lives completely alone on a separate flower" },
            { id: "c", text: "Honeybees steal honey from ant colonies every morning" },
            { id: "d", text: "Only one bee works while all others sleep all year" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Honeybees divide hive jobs—gathering nectar, building combs, guarding, and raising young—showing natural teamwork.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two groups want to use the same small park—children for badminton and elders for walking. What is the best way to resolve this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Divide spaces or timings politely, such as elders walking on the outer paved track while games stay in the centre lawn" },
            { id: "b", text: "Ban elders from entering the park completely" },
            { id: "c", text: "Break the park benches so no one can sit" },
            { id: "d", text: "Shout loudly until the other group leaves" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sharing public spaces politely by setting clear zones or timings helps everyone live together happily.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Public property such as park benches, streetlamps, and buses belongs to everyone, so damaging them harms our own community.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Shared public property serves the entire neighbourhood and must be cared for by all citizens.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL examples of responsible behaviour in shared public places:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Using dustbins and not plucking flowers in a neighbourhood park" },
            { id: "b", text: "Handling public library books with clean hands and returning them on time" },
            { id: "c", text: "Keeping footpaths and wheelchair ramps clear of parked vehicles and garbage" },
            { id: "d", text: "Scratching names onto bus seats and park benches" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Caring for parks, libraries, and clear ramps/footpaths respects everyone in the community.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Exploring Our Neighbourhood",
      description:
        "Ch. 2 — Neighbourhood landmarks and essential services (hospital, post office, bank, fire station, police station), emergency numbers, and simple map reading.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Step outside your front door and look around your neighbourhood! From schools, grocery shops, and post offices to hospitals, banks, and fire stations, a network of essential services keeps daily life running smoothly. Chapter 2 helps us understand these services, read <strong>neighbourhood map symbols</strong>, and remember key <strong>emergency helplines</strong>.</p>
        <ul>
          <li>Identify important <strong>neighbourhood places and community helpers</strong>.</li>
          <li>Read a simple neighbourhood <strong>map legend (key)</strong> and compass directions.</li>
          <li>Memorize emergency helpline numbers in India (<span class="note-formula">112 / 100 / 101 / 102 or 108</span>).</li>
        </ul>

        <h2>2. Neighbourhood Services & Emergency Numbers Table</h2>
        <table>
          <thead>
            <tr>
              <th>Neighbourhood Place</th>
              <th>Service Provided</th>
              <th>Key Helpers / Emergency No.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Hospital / Clinic</span></td>
              <td>Treats sick &amp; injured people; vaccinations</td>
              <td>Doctors, nurses, ambulance (<strong>108 / 102</strong>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Fire Station</span></td>
              <td>Puts out fires and rescues trapped people/animals</td>
              <td>Firefighters, fire engine (<strong>101</strong>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Police Station</span></td>
              <td>Maintains law, safety, and traffic order</td>
              <td>Police officers (<strong>100 / 112</strong>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Post Office</span></td>
              <td>Sends letters, parcels, stamps, speed post</td>
              <td>Postman / Postwoman, PIN code sorting</td>
            </tr>
            <tr>
              <td><span class="note-formula">Bank</span></td>
              <td>Keeps money &amp; valuables safe; ATMs</td>
              <td>Bank staff, passbooks</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Map Skills — Compass Rose & Symbols</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Read Any Neighbourhood Map</span>
          <ul>
            <li><strong>Top of a map = North (N)</strong>, Bottom = <strong>South (S)</strong>, Right = <strong>East (E)</strong>, Left = <strong>West (W)</strong>.</li>
            <li>A <strong>Map Key / Legend</strong> explains what tiny symbols mean (for example, a Red Cross &#10010; = Hospital, an envelope = Post Office).</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Choosing the Right Emergency Service</span>
          <p><strong>Question:</strong> Which emergency service should an adult call if (a) smoke and flames appear in a shop, or (b) someone faints and needs urgent hospital care?</p>
          <p><strong>Solution:</strong> (a) <strong>Fire Station (101 / 112)</strong>. (b) <strong>Ambulance / Medical Emergency (108 / 102 / 112)</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Reading Landmarks on a Map</span>
          <p><strong>Question:</strong> On a map, the Post Office is directly <em>above</em> the School, and the Park is to the <em>right</em> of the School. Which directions are they from the School?</p>
          <p><strong>Solution:</strong> Top = <strong>North</strong>, so the Post Office is <strong>North</strong> of the School; Right = <strong>East</strong>, so the Park is <strong>East</strong> of the School.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Sending a Letter Safely</span>
          <p><strong>Question:</strong> Name three items needed on an envelope before posting a letter in a red letterbox.</p>
          <p><strong>Solution:</strong> 1. Receiver's full name &amp; house/street address, 2. Correct <strong>6-digit PIN code</strong>, and 3. Required <strong>postage stamp</strong>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">All-in-One National Emergency Number: 112</span>
          <p>In India, <strong>112</strong> connects you immediately to Police, Fire, or Ambulance in any emergency—never make prank calls to emergency numbers!</p>
        </div>
      `,
      questions: [
        {
          text: "Which emergency number in India connects to Fire Brigade services?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "101" },
            { id: "b", text: "500" },
            { id: "c", text: "9999" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "101 is the fire service number (and 112 is India's unified emergency helpline).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a standard map, which direction is always shown toward the RIGHT side?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "South" },
            { id: "c", text: "East" },
            { id: "d", text: "West" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Standard maps put North at the top, South at the bottom, East on the right, and West on the left.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A red cross (+) symbol on a neighbourhood map usually marks a hospital or clinic.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The red cross is a widely recognized symbol for medical clinics, first aid, and hospitals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL services provided by a Post Office:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Selling postage stamps and postcards" },
            { id: "b", text: "Delivering letters and parcels" },
            { id: "c", text: "Speed Post and savings accounts" },
            { id: "d", text: "Putting out house fires with water hoses" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Post offices handle stamps, letters, parcels, speed post, and postal savings; fire stations handle fires.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which all-in-one national emergency helpline number in India connects you immediately to Police, Fire, or Ambulance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "112" },
            { id: "b", text: "222" },
            { id: "c", text: "555" },
            { id: "d", text: "808" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "112 is India's unified emergency helpline connecting callers to Police, Fire, and Ambulance services.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a standard neighbourhood map, the Post Office is drawn directly ABOVE the School. Which direction is the Post Office from the School?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "South" },
            { id: "c", text: "East" },
            { id: "d", text: "West" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "On a standard map, the top is North, bottom is South, right is East, and left is West.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What three items are needed on an envelope before posting a letter in a red letterbox?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Receiver's full name & address, correct 6-digit PIN code, and required postage stamp" },
            { id: "b", text: "Only the sender's favourite colour and a drawing" },
            { id: "c", text: "A hospital passbook and a bank ATM card" },
            { id: "d", text: "Only a phone number without any address or stamp" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Postal staff sort letters accurately using the receiver's full address, 6-digit PIN code, and valid postage stamp.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Making prank calls to emergency numbers like 101, 108, or 112 is harmless fun.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Prank calls block emergency lines and delay real help for people in danger.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct matches between neighbourhood places and their services:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bank — keeps money and valuables safe and provides ATMs" },
            { id: "b", text: "Hospital / Clinic — treats sick or injured people and gives vaccinations" },
            { id: "c", text: "Police Station — maintains law, safety, and traffic order" },
            { id: "d", text: "Fire Station — delivers birthday postcards and stamps" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Banks safeguard money, hospitals treat patients, and police protect law and order; post offices deliver mail.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Nature Trail",
      description:
        "Ch. 3 — Biodiversity on a nature walk: bird beaks & feet adaptations, camouflage, food chains, and protecting wildlife habitats.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Go on a quiet <strong>Nature Trail</strong> through a forest park or meadow and observe how amazingly every animal and plant fits its home! Why does a woodpecker have a sharp chisel beak while a duck has a flat webbed bill? How does a green caterpillar hide on a green leaf? Chapter 3 explores <strong>biodiversity, adaptations, camouflage,</strong> and <strong>food chains</strong>.</p>
        <ul>
          <li>Match bird <strong>beaks and feet</strong> to their food and habitat.</li>
          <li>Understand <strong>camouflage</strong> (blending into surroundings to stay safe).</li>
          <li>Trace simple <strong>food chains</strong> starting from green plants and the Sun.</li>
        </ul>

        <h2>2. Bird & Animal Adaptations Table</h2>
        <table>
          <thead>
            <tr>
              <th>Bird / Animal</th>
              <th>Special Adaptation</th>
              <th>How It Helps</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Duck</span></td>
              <td>Broad flat beak + webbed feet</td>
              <td>Strains mud/water for food; paddles like oars in ponds</td>
            </tr>
            <tr>
              <td><span class="note-formula">Eagle / Hawk</span></td>
              <td>Strong hooked beak + sharp talons</td>
              <td>Tears meat and grips prey tightly</td>
            </tr>
            <tr>
              <td><span class="note-formula">Sparrow / Pigeon</span></td>
              <td>Short, hard cone-shaped beak</td>
              <td>Cracks seeds and grains easily</td>
            </tr>
            <tr>
              <td><span class="note-formula">Chameleon / Leaf Insect</span></td>
              <td><strong>Camouflage</strong> (colour &amp; shape matching)</td>
              <td>Hides from predators among leaves and bark</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Simple Food Chain</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Energy Flows from the Sun &rarr; Plants &rarr; Animals</span>
          <p><span class="note-formula">Sunlight &rarr; Green Grass (Producer) &rarr; Grasshopper &rarr; Frog &rarr; Snake &rarr; Eagle</span><br/>
          Notice that every food chain begins with <strong>green plants</strong> making food using sunlight!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Bird Foot Detective</span>
          <p><strong>Question:</strong> You find muddy footprints with skin stretched between three toes near a pond. Which kind of bird walked there?</p>
          <p><strong>Solution:</strong> A swimming water bird like a <strong>duck</strong> or <strong>swan</strong>! Those are <strong>webbed feet</strong> built for paddling in water.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Why Camouflage Matters</span>
          <p><strong>Question:</strong> Why are tiger stripes useful in tall dry grass?</p>
          <p><strong>Solution:</strong> The tiger's orange-and-black stripes blend into shadows and tall golden grass, helping it sneak quietly while hunting (camouflage).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Protecting Wildlife</span>
          <p><strong>Question:</strong> What is a National Park or Wildlife Sanctuary?</p>
          <p><strong>Solution:</strong> A protected forest area (like Jim Corbett or Kaziranga) where cutting trees and hunting wild animals are strictly forbidden so biodiversity thrives.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Respect Silence on a Nature Trail!</span>
          <p>Loud shouting and bright flash photography scare birds and wild animals away—walk quietly, listen to birdcalls, and leave no litter behind.</p>
        </div>
      `,
      questions: [
        {
          text: "Why do ducks have webbed feet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To dig deep underground burrows" },
            { id: "b", text: "To paddle smoothly in water like oars" },
            { id: "c", text: "To climb smooth glass walls" },
            { id: "d", text: "To crack hard nuts" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Skin stretched between the toes creates webbed paddles that help ducks swim efficiently.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the ability of an animal (like a chameleon or stick insect) to blend into its surroundings called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Germination" },
            { id: "b", text: "Camouflage" },
            { id: "c", text: "Evaporation" },
            { id: "d", text: "Hibernation" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Camouflage helps animals match colours or patterns of leaves, bark, or sand to stay hidden.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Every natural food chain starts with green plants (producers) that capture sunlight.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Green plants make food using sunlight, water, and air, forming the base of all land food chains.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true matches between bird beaks and their feeding habits:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Eagle — sharp hooked beak for tearing meat" },
            { id: "b", text: "Sparrow — short hard beak for cracking seeds" },
            { id: "c", text: "Sunbird / Hummingbird — long thin beak for sipping nectar" },
            { id: "d", text: "Woodpecker — broad flat spoon beak for swimming" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Eagles have hooked beaks, sparrows have seed-cracking beaks, and sunbirds have long slender beaks; woodpeckers have chisel-like beaks to peck tree bark.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the food chain 'Sunlight -> Green Grass -> Grasshopper -> Frog -> Snake -> Eagle', what role does Green Grass play?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Producer (makes food using sunlight)" },
            { id: "b", text: "Top hunter" },
            { id: "c", text: "Decomposer" },
            { id: "d", text: "Insect predator" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Green plants are producers because they capture sunlight to make food at the start of the food chain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are orange-and-black stripes useful to a tiger moving through tall dry grass?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They provide camouflage by blending into shadows and tall golden grass" },
            { id: "b", text: "They help the tiger fly over trees" },
            { id: "c", text: "They make the tiger glow brightly in complete darkness" },
            { id: "d", text: "They attract mosquitoes away from ponds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A tiger's stripes break up its outline among shadows and tall grass, helping it stay hidden while hunting.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the main purpose of a National Park or Wildlife Sanctuary such as Jim Corbett or Kaziranga?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A protected forest area where cutting trees and hunting wild animals are strictly forbidden so biodiversity thrives" },
            { id: "b", text: "A noisy shopping complex built inside a city" },
            { id: "c", text: "A parking lot for heavy trucks" },
            { id: "d", text: "A place where tourists feed plastic snacks to wild deer" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "National Parks and Wildlife Sanctuaries protect natural habitats from tree cutting and poaching.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Shouting loudly and using bright flash photography on a nature trail helps shy birds feel calm and come closer.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Loud noise and camera flashes frighten wildlife; walk quietly and leave no litter on nature trails.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about animal adaptations and biodiversity:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ducks use broad flat beaks to strain mud and water for food" },
            { id: "b", text: "Eagles use sharp talons to grip prey tightly" },
            { id: "c", text: "A leaf insect blends in with leaves to hide from predators" },
            { id: "d", text: "Woodpeckers have webbed feet for deep-sea swimming" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Flat duck bills, eagle talons, and leaf-insect camouflage are real adaptations; woodpeckers cling to tree trunks rather than swim.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Growing Up with Nature",
      description:
        "Ch. 4 — Seed germination experiments, growth stages of plants, and life cycles of insects & frogs (metamorphosis vs egg-laying & mammals).",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>How does a tiny dry kidney bean (<em>rajma</em>) or moong seed burst into a green leafy seedling? And how does a crawling caterpillar turn into a colourful butterfly? Chapter 4 investigates <strong>growth and life cycles</strong> in plants and animals!</p>
        <ul>
          <li>Test what seeds need to sprout (<strong>germination</strong>): <strong>water, air,</strong> and <strong>warmth</strong>.</li>
          <li>Trace the <strong>4-stage butterfly life cycle</strong> and <strong>frog life cycle</strong>.</li>
          <li>Compare animals that <strong>lay eggs</strong> with mammals that <strong>give birth to live babies</strong>.</li>
        </ul>

        <h2>2. Life Cycles & Growth Table</h2>
        <table>
          <thead>
            <tr>
              <th>Organism</th>
              <th>Stages of Growth</th>
              <th>Special Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Seed Plant (Moong / Bean)</span></td>
              <td>Seed &rarr; Tiny root &amp; shoot &rarr; Seedling &rarr; Adult plant with flowers &amp; seeds</td>
              <td>Early seedling gets stored food from seed leaves (cotyledons)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Butterfly</span></td>
              <td><strong>Egg &rarr; Caterpillar (Larva) &rarr; Pupa (Chrysalis) &rarr; Adult Butterfly</strong></td>
              <td>Complete change in body form is called <em>metamorphosis</em></td>
            </tr>
            <tr>
              <td><span class="note-formula">Frog</span></td>
              <td><strong>Eggs (Spawn) &rarr; Tadpole (gills &amp; tail) &rarr; Froglet &rarr; Adult Frog</strong></td>
              <td>Tadpole breathes with gills in water; adult frog breathes with lungs &amp; moist skin</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Egg-Laying vs Live-Birth Mammals</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Quick Clue: Look at the Ears &amp; Body Hair!</span>
          <ul>
            <li>Animals with <strong>external visible ears and hair/fur</strong> (cow, dog, cat, bat, elephant, human) usually give birth to live babies and feed them milk (<strong>Mammals</strong>).</li>
            <li>Animals with <strong>no external ears</strong> and feathers/scales (birds, snakes, lizards, frogs, fish) usually <strong>lay eggs</strong>!</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Seed Germination Experiment</span>
          <p><strong>Problem:</strong> Three bowls have moong seeds: Bowl A is dry; Bowl B has damp cotton in air at room warmth; Bowl C is completely drowned deep under water inside a sealed jar. Which bowl sprouts best?</p>
          <p><strong>Solution:</strong> <strong>Bowl B</strong>! Bowl A lacks water, and Bowl C lacks fresh air (oxygen). Seeds need <strong>water, air, and warmth</strong> to germinate.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Tadpole vs Adult Frog</span>
          <p><strong>Problem:</strong> Name two differences between a baby tadpole and an adult frog.</p>
          <p><strong>Solution:</strong> 1. A tadpole has a <strong>tail</strong> and no legs (adult frog has 4 legs and no tail). 2. A tadpole breathes underwater with <strong>gills</strong>, while an adult frog breathes air with <strong>lungs</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Bat: Bird or Mammal?</span>
          <p><strong>Question:</strong> A bat has wings and flies at night, yet it gives birth to live babies and feeds them milk. Which group is it?</p>
          <p><strong>Solution:</strong> A bat is a <strong>mammal</strong> (the only flying mammal!), not a bird.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Does a Seed Need Sunlight Inside the Soil to Sprout?</span>
          <p>Underground in dark soil, a sprouting seed does NOT need sunlight yet—it uses food stored inside the seed! Once green leaves open above soil, <strong>then</strong> sunlight is essential.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Growing Up with Nature — Germination & Life Cycle Pocket Card",
          description: "Quick study card for seed germination conditions and butterfly/frog stages.",
          htmlContent: `
            <h2>Life Cycles Quick Card</h2>
            <ul>
              <li><strong>Seed Germination Needs:</strong> Water + Air (Oxygen) + Warmth.</li>
              <li><strong>Butterfly Stages:</strong> Egg &rarr; Caterpillar &rarr; Pupa (Chrysalis) &rarr; Butterfly.</li>
              <li><strong>Frog Stages:</strong> Egg &rarr; Tadpole &rarr; Froglet &rarr; Adult Frog.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What three conditions does a dry seed need to germinate (sprout)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plastic, ice, and salt" },
            { id: "b", text: "Water, air, and warmth" },
            { id: "c", text: "Oil, soap, and boiling heat" },
            { id: "d", text: "Rocks and darkness only" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Seeds require moisture (water), oxygen (air), and suitable warmth to germinate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct order of the 4 stages in a butterfly's life cycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Egg -> Pupa -> Caterpillar -> Butterfly" },
            { id: "b", text: "Egg -> Caterpillar (Larva) -> Pupa (Chrysalis) -> Butterfly" },
            { id: "c", text: "Caterpillar -> Egg -> Butterfly -> Pupa" },
            { id: "d", text: "Seed -> Tadpole -> Pupa -> Butterfly" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A butterfly grows from Egg -> Caterpillar (feeding stage) -> Pupa/Chrysalis (resting change stage) -> Adult Butterfly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A tadpole breathes underwater using gills and swims with a tail before growing legs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Young tadpoles live completely in water with gills and a tail, gradually developing legs and lungs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL animals that lay eggs instead of giving birth to live young:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hen" },
            { id: "b", text: "Frog" },
            { id: "c", text: "Butterfly" },
            { id: "d", text: "Cow" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Hens, frogs, and butterflies lay eggs; cows are mammals that give birth to calves.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A bat has wings and flies at night, yet it gives birth to live babies and feeds them milk. Which animal group does a bat belong to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mammals" },
            { id: "b", text: "Birds" },
            { id: "c", text: "Reptiles" },
            { id: "d", text: "Insects" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A bat is the only flying mammal because it gives birth to live young and nurses them with milk.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where does a germinating seed get food while still underground in dark soil before its green leaves open?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "From stored food inside the seed leaves (cotyledons)" },
            { id: "b", text: "From pebbles in the soil" },
            { id: "c", text: "From sunlight shining through rocks" },
            { id: "d", text: "From insects feeding it honey" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Before green leaves grow above ground, the baby seedling uses food stored inside the seed's cotyledons.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Moong seeds are placed in three bowls: Bowl A is dry; Bowl B has damp cotton in open air at room warmth; Bowl C is drowned deep under water in a sealed jar. Why does ONLY Bowl B sprout well?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bowl A lacks water and Bowl C lacks air (oxygen), while Bowl B has water, air, and warmth" },
            { id: "b", text: "Seeds only sprout inside dry plastic bowls" },
            { id: "c", text: "Sealed jars have too much sunlight" },
            { id: "d", text: "Moong seeds cannot sprout in damp cotton" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Germination needs water, air (oxygen), and warmth together; missing either water (Bowl A) or air (Bowl C) stops sprouting.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Animals with external visible ears and hair or fur on their bodies usually lay eggs instead of giving birth to live babies.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Animals with visible external ears and hair/fur (like cows, dogs, elephants, and humans) are mammals that give birth to live babies.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about tadpoles, frogs, and butterflies:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A tadpole has a tail and no legs, whereas an adult frog has 4 legs and no tail" },
            { id: "b", text: "A tadpole breathes underwater with gills, whereas an adult frog breathes air with lungs and moist skin" },
            { id: "c", text: "A butterfly undergoes metamorphosis from egg to caterpillar to pupa to adult" },
            { id: "d", text: "Tadpoles hatch directly with wings and feathers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Tadpoles have tails and gills before growing into 4-legged, lung-breathing frogs; butterflies undergo 4-stage metamorphosis.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Food for Health",
      description:
        "Ch. 5 — Nutrients (carbohydrates, proteins, fats, vitamins, minerals, roughage/water), reading food labels, food spoilage, and natural preservation.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Why do athletes eat bananas and grains, growing children drink milk and eat pulses, and families pickle mangoes or sun-dry papads? Chapter 5 introduces the <strong>5 main nutrients</strong> inside our food, teaches how to prevent <strong>food spoilage</strong>, and explores traditional Indian <strong>food preservation</strong> methods!</p>
        <ul>
          <li>Identify the 5 nutrients: <strong>Carbohydrates, Proteins, Fats, Vitamins &amp; Minerals</strong> (+ Roughage &amp; Water).</li>
          <li>Spot signs of <strong>spoiled food</strong> and learn natural preservation (drying, salting, refrigeration).</li>
          <li>Read <strong>Mfg Date &amp; Expiry Date</strong> on packaged snacks.</li>
        </ul>

        <h2>2. Nutrients & Functions Table</h2>
        <table>
          <thead>
            <tr>
              <th>Nutrient</th>
              <th>Main Job in Body</th>
              <th>Rich Sources</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Carbohydrates</span></td>
              <td>Quick &amp; steady energy</td>
              <td>Rice, wheat, millets, potato, banana</td>
            </tr>
            <tr>
              <td><span class="note-formula">Proteins</span></td>
              <td>Growth &amp; muscle/tissue repair</td>
              <td>Dal, rajma, chana, milk, curd, eggs, soy</td>
            </tr>
            <tr>
              <td><span class="note-formula">Fats</span></td>
              <td>Stored energy &amp; warmth (eat in moderation)</td>
              <td>Ghee, butter, nuts, mustard/groundnut oil</td>
            </tr>
            <tr>
              <td><span class="note-formula">Vitamins &amp; Minerals</span></td>
              <td>Boost immunity; keep bones, blood &amp; eyes healthy</td>
              <td>Green leafy veggies, carrots, citrus fruits, milk (calcium)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Roughage (Fibre)</span></td>
              <td>Keeps digestion smooth</td>
              <td>Raw salads, whole grains, fruit peels</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Traditional Food Preservation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Families Keep Food Fresh Longer</span>
          <ul>
            <li><strong>Boiling &amp; Cooling (Milk):</strong> Kills microbes in milk; keeping it in a cool fridge slows spoilage.</li>
            <li><strong>Sun-Drying:</strong> Removes moisture from papads, red chillies, and raisins so germs cannot grow!</li>
            <li><strong>Salting / Pickling / Sugar Syrup:</strong> Salt &amp; oil in mango <em>achaar</em> or sugar in <em>murabba</em>/jam keep germs away for months.</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — How to Spot Spoiled Bread or Curry</span>
          <p><strong>Question:</strong> Give three signs that cooked food or bread has gone bad and must NOT be eaten.</p>
          <p><strong>Solution:</strong> 1. Sour or foul smell. 2. Fuzzy green/white/black mould spots on bread. 3. Slimy texture or bubbles in dal/curry.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Checking Food Packet Labels</span>
          <p><strong>Question:</strong> What two things should you ALWAYS check on a packaged milk or biscuit packet before buying?</p>
          <p><strong>Solution:</strong> 1. <strong>Expiry / Use-by date</strong> (make sure it is not past today's date!). 2. Ensure the packet is not torn, swollen, or leaking.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Why Does Mango Pickle Last All Year While Fresh Mango Rots in Days?</span>
          <p><strong>Solution:</strong> Salt, spices, and mustard oil remove moisture and create an environment where bacteria and fungi cannot grow easily.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Scrape Off Mould and Eat the Rest of the Bread!</span>
          <p>When fuzzy green mould appears on one corner of a slice of bread, invisible fungal threads have already spread inside—throw the spoiled bread into the Green compost bin!</p>
        </div>
      `,
      questions: [
        {
          text: "Which nutrient mainly helps children grow taller and repairs body muscles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Proteins" },
            { id: "b", text: "Roughage" },
            { id: "c", text: "Table salt" },
            { id: "d", text: "Food colouring" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Proteins (found in pulses, milk, paneer, nuts, and eggs) are body-building nutrients.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does sun-drying help preserve papads, raisins, and chillies for months?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It adds extra water to the food" },
            { id: "b", text: "It removes moisture so bacteria and mould cannot grow easily" },
            { id: "c", text: "It turns food into plastic" },
            { id: "d", text: "It makes food colder" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Germs need moisture to multiply; drying removes water and keeps food safe for long storage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If one corner of a slice of bread has green fuzzy mould, cutting off that corner makes the rest safe to eat.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Microscopic fungal threads spread invisibly throughout soft bread once mould is visible on the surface.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL reliable preservation methods used in Indian kitchens:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Boiling milk and storing it in a cool fridge" },
            { id: "b", text: "Using salt and oil for pickles" },
            { id: "c", text: "Sun-drying papads and mango slices (amchur)" },
            { id: "d", text: "Leaving cooked dal uncovered in warm humid air for 4 days" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Boiling/cooling, pickling with salt/oil, and sun-drying prevent spoilage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which nutrient is our main source of quick and steady energy, found richly in rice, wheat, millets, potatoes, and bananas?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Carbohydrates" },
            { id: "b", text: "Roughage" },
            { id: "c", text: "Food preservatives" },
            { id: "d", text: "Calcium" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Carbohydrates give our body quick and steady energy for studying, walking, and playing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does Roughage (fibre from raw salads, whole grains, and fruit peels) help our body?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It keeps digestion smooth and helps waste pass easily" },
            { id: "b", text: "It acts as body-building muscle protein" },
            { id: "c", text: "It replaces all drinking water completely" },
            { id: "d", text: "It turns milk into ghee" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Roughage (dietary fibre) keeps our digestive system healthy and moving smoothly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What two checks should you ALWAYS make on a packaged milk or biscuit packet before buying it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Check the Expiry / Use-by date and ensure the packet is not torn, swollen, or leaking" },
            { id: "b", text: "Check only whether the packet has bright cartoon pictures" },
            { id: "c", text: "Shake it loudly and ignore the printed dates" },
            { id: "d", text: "Pick the oldest packet at the back without reading the label" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Always verify that the Use-by/Expiry date has not passed and that the seal is intact (not swollen or leaking).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Green leafy vegetables, carrots, and citrus fruits supply Vitamins and Minerals that boost immunity and keep eyes, blood, and bones healthy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Vitamins and Minerals protect us from illness and support healthy eyes, blood, and strong bones.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL warning signs that cooked food or bread has spoiled and must NOT be eaten:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A sour or foul smell" },
            { id: "b", text: "Fuzzy green, white, or black mould spots on bread" },
            { id: "c", text: "Slimy texture or bubbles in dal or curry" },
            { id: "d", text: "Fresh steam rising from newly cooked hot rice" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Sour odour, fuzzy mould, and sliminess/bubbles show microbial spoilage; steam from freshly cooked rice is normal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Happy and Healthy Living",
      description:
        "Ch. 6 — Cleanliness & sanitation, safe drinking water, first-aid basics for minor cuts/burns, emotional balance, and personal safety.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>What happens when a small scrape on the playground needs quick care, or when stale water collects outside a home? <em>Happy and Healthy Living</em> combines clean community habits, safe drinking water, simple <strong>First Aid</strong>, and emotional well-being so every child feels confident and safe!</p>
        <ul>
          <li>Handle minor scrapes, nosebleeds, and small burns using calm <strong>First Aid</strong> steps.</li>
          <li>Keep water &amp; toilets hygienic to prevent waterborne illnesses.</li>
          <li>Recognize safe vs unsafe situations and seek help from trusted adults.</li>
        </ul>

        <h2>2. Basic First Aid & Health Guide Table</h2>
        <table>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Correct First Aid Step</th>
              <th>What to Avoid</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Minor Scrape / Cut</span></td>
              <td>Wash gently with clean water &amp; soap, apply antiseptic, cover with clean bandage</td>
              <td>Never rub dirt, ash, or dirty cloth on a wound</td>
            </tr>
            <tr>
              <td><span class="note-formula">Minor Kitchen Burn</span></td>
              <td>Hold under cool (not icy) running tap water for 10 minutes</td>
              <td>Never apply toothpaste, butter, or ink on a burn!</td>
            </tr>
            <tr>
              <td><span class="note-formula">Nosebleed</span></td>
              <td>Sit upright, lean slightly <strong>forward</strong>, pinch soft part of nose for 5–10 min</td>
              <td>Do NOT tilt head backward</td>
            </tr>
            <tr>
              <td><span class="note-formula">Dehydration / Loose Motions</span></td>
              <td>Sip <strong>ORS</strong> (Oral Rehydration Solution: clean water + sugar + pinch of salt)</td>
              <td>Do not skip fluids</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Personal Safety & Trusted Circle</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Say NO, Move Away, Tell a Trusted Adult!</span>
          <p>Always remember your body belongs to you. If anyone's touch, words, or online message ever makes you feel uncomfortable or confused, say a firm <strong>"NO"</strong>, move to a safe place, and immediately tell your <strong>parents or teacher</strong>.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — ORS at Home</span>
          <p><strong>Question:</strong> What is ORS, and when is it given?</p>
          <p><strong>Solution:</strong> <strong>ORS (Oral Rehydration Solution)</strong> is a lifesaving drink made by dissolving a standard ORS packet (or measured clean water + sugar + salt) to replace lost water and salts during vomiting, diarrhoea, or intense summer heat.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Cooling a Minor Burn</span>
          <p><strong>Question:</strong> Why should we hold a minor finger burn under cool running water instead of putting ice or toothpaste on it?</p>
          <p><strong>Solution:</strong> Cool running water gently removes trapped heat without damaging skin, whereas ice can frostbite skin and toothpaste traps heat and germs inside.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Keeping Clean Surroundings</span>
          <p><strong>Question:</strong> Name two diseases prevented by clean drinking water and mosquito-free surroundings.</p>
          <p><strong>Solution:</strong> Clean drinking water prevents stomach infections like cholera/typhoid; removing stagnant water prevents mosquito-borne diseases like dengue and malaria.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Head Forward (Not Back!) During a Nosebleed</span>
          <p>Leaning your head backward lets blood trickle down the throat—always sit upright and lean <strong>slightly forward</strong> while pinching the soft nose bridge!</p>
        </div>
      `,
      questions: [
        {
          text: "What is the correct first-aid step right after getting a minor burn on your finger?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rub toothpaste over it" },
            { id: "b", text: "Hold it under cool running water for about 10 minutes" },
            { id: "c", text: "Press ice directly onto the blister" },
            { id: "d", text: "Wrap it in dirty paper" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Cool running water safely lowers skin temperature; toothpaste or ice can worsen burn damage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does ORS stand for, and what does it treat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Oral Rehydration Solution — replaces lost water and salts" },
            { id: "b", text: "Open Road Sign — guides cars" },
            { id: "c", text: "Orange Rice Sweet — festival dish" },
            { id: "d", text: "Outer Rocket System — launches satellites" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ORS (Oral Rehydration Solution) restores fluids and electrolytes during dehydration.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "During a nosebleed, you should tilt your head far backward.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sit upright and lean slightly FORWARD while gently pinching the soft part of the nose.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL safe and healthy first-aid / hygiene practices:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Washing minor scrapes with clean water before applying a bandage" },
            { id: "b", text: "Drinking boiled or filtered clean water" },
            { id: "c", text: "Telling a trusted adult if anything makes you feel unsafe" },
            { id: "d", text: "Using stagnant puddle water for brushing teeth" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Clean wound care, safe drinking water, and speaking up to trusted adults keep you healthy and safe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the proper first-aid step for a minor scrape or cut on the playground?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wash gently with clean water and soap, apply antiseptic, and cover with a clean bandage" },
            { id: "b", text: "Rub playground dirt or ash onto the wound" },
            { id: "c", text: "Wrap it tightly in a dirty handkerchief" },
            { id: "d", text: "Ignore it without washing" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Cleaning a minor cut with soap and clean water, applying antiseptic, and covering it prevents infection.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should you NEVER put ice or toothpaste onto a minor kitchen burn?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ice can damage delicate skin and toothpaste traps heat and germs inside the burn" },
            { id: "b", text: "Toothpaste makes the tap water freeze" },
            { id: "c", text: "Ice turns minor burns into nosebleeds" },
            { id: "d", text: "Cool running water does not cool skin" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Only cool (not icy) running tap water gently removes burn heat without damaging tissue or trapping bacteria.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does removing stagnant puddle water around homes help keep a neighbourhood healthy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It stops mosquitoes from breeding, helping prevent diseases like dengue and malaria" },
            { id: "b", text: "It makes drinking water taste sweeter" },
            { id: "c", text: "It creates more dust storms" },
            { id: "d", text: "It increases mosquito populations" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Mosquitoes lay eggs in stagnant standing water; keeping surroundings dry prevents dengue and malaria.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If anyone's touch, words, or online message ever makes you feel uncomfortable or confused, you should say a firm 'NO', move to a safe place, and tell your parents or teacher right away.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Saying NO, moving away, and telling a trusted adult protects your personal safety.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct first-aid actions for common minor emergencies:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "During a nosebleed, sit upright, lean slightly forward, and pinch the soft part of the nose" },
            { id: "b", text: "During dehydration or loose motions, sip ORS made with clean water" },
            { id: "c", text: "For a minor burn, hold the area under cool running tap water for 10 minutes" },
            { id: "d", text: "Apply butter and thick ink onto a fresh burn" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Lean forward for nosebleeds, sip ORS for dehydration, and use cool running water for burns. Never apply butter or ink to burns.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "How Things Work",
      description:
        "Ch. 7 — Push & pull forces, friction, wheels & axles, levers, pulleys, inclined planes (ramps), and simple everyday machines.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>How can one person lift a heavy bucket from a deep well, open a tight jar lid, or push a heavy wheelchair up into a bus without giant muscles? With <strong>Forces and Simple Machines</strong>! Chapter 7 reveals the science behind pushes, pulls, friction, wheels, pulleys, levers, and ramps.</p>
        <ul>
          <li>Understand <strong>Force (Push or Pull)</strong> and how it starts, stops, or changes direction.</li>
          <li>See how <strong>Friction</strong> helps us walk &amp; stop, while <strong>wheels</strong> reduce friction to move loads easily.</li>
          <li>Identify everyday <strong>simple machines</strong>: Lever, Pulley, Wheel &amp; Axle, Inclined Plane (Ramp).</li>
        </ul>

        <h2>2. Simple Machines & Forces Table</h2>
        <table>
          <thead>
            <tr>
              <th>Simple Machine</th>
              <th>How It Helps</th>
              <th>Everyday Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Lever</span></td>
              <td>Stiff bar turning on a support (fulcrum) to lift/cut easily</td>
              <td>See-saw, scissors, bottle opener, crowbar</td>
            </tr>
            <tr>
              <td><span class="note-formula">Pulley</span></td>
              <td>Grooved wheel + rope changes pull direction</td>
              <td>Drawing water from a well, hoisting a flag</td>
            </tr>
            <tr>
              <td><span class="note-formula">Inclined Plane (Ramp)</span></td>
              <td>Sloping surface lets you roll/push heavy loads gently upward</td>
              <td>Hospital wheelchair ramp, playground slide</td>
            </tr>
            <tr>
              <td><span class="note-formula">Wheel &amp; Axle</span></td>
              <td>Rolling wheels drastically reduce sliding friction</td>
              <td>Bicycle, suitcase trolley, doorknob, potter's wheel</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Force & Friction</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Do Shoes Have Grooves and Tyres Have Treads?</span>
          <p><strong>Friction</strong> is a grip force that slows sliding surfaces down. Without friction between shoes and the floor, we would slip like on wet ice! Smooth oil or rolling wheels reduce friction when we want things to move easily.</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Rolling vs Dragging</span>
          <p><strong>Problem:</strong> Why is pulling a heavy suitcase on 4 wheels much easier than dragging a flat heavy box across the railway platform?</p>
          <p><strong>Solution:</strong> Sliding creates high friction against the rough floor, whereas <strong>wheels roll</strong> and greatly reduce friction, letting us pull heavy luggage effortlessly!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — How a Flagpole Pulley Helps</span>
          <p><strong>Question:</strong> On Independence Day, how does a person standing on the ground raise the National Flag to the very top of a tall pole?</p>
          <p><strong>Solution:</strong> A <strong>pulley</strong> fixed at the top of the pole lets you pull the rope <em>downward</em> (using your weight!), which smoothly lifts the flag <em>upward</em>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Push vs Pull</span>
          <p><strong>Question:</strong> Classify: <em>kicking a football, drawing a bucket up with a rope, pressing a doorbell</em>.</p>
          <p><strong>Solution:</strong> Kicking a football = <strong>Push</strong>; Drawing a rope up = <strong>Pull</strong>; Pressing a doorbell = <strong>Push</strong>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Is Friction Always Bad?</span>
          <p>No! While we reduce friction in bicycle chains with oil, we <strong>need</strong> friction to walk, hold a pencil, strike a matchstick, and stop bicycles with brakes!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "How Things Work — Simple Machines Quick Chart",
          description: "Pocket reference for Lever, Pulley, Ramp, Wheel & Axle, and Friction.",
          htmlContent: `
            <h2>Simple Machines Quick Sheet</h2>
            <ul>
              <li><strong>Lever:</strong> See-saw, scissors | <strong>Pulley:</strong> Flagpole, well bucket</li>
              <li><strong>Ramp (Inclined Plane):</strong> Loading slope, slide | <strong>Wheel &amp; Axle:</strong> Trolley, bicycle</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which simple machine at the top of a flagpole allows us to pull the rope downward to lift the flag upward?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inclined plane" },
            { id: "b", text: "Pulley" },
            { id: "c", text: "Spring" },
            { id: "d", text: "Magnet" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A pulley consists of a grooved wheel and rope that changes the direction of force.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do bicycle tyres and sports shoes have rough grooves (treads) on them?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To reduce weight to zero" },
            { id: "b", text: "To increase grip (friction) and prevent slipping" },
            { id: "c", text: "To make them melt in rain" },
            { id: "d", text: "To make tyres square" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Grooves/treads increase friction against the road or floor so we don't skid.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rolling a suitcase on wheels creates less friction than dragging it flat on the floor.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Rolling friction is much smaller than sliding friction, making wheeled luggage easy to move.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL examples of levers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A playground see-saw" },
            { id: "b", text: "A pair of scissors" },
            { id: "c", text: "A bottle opener" },
            { id: "d", text: "A glass windowpane" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "See-saws, scissors, and bottle openers all pivot around a fulcrum as levers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which simple machine is a sloping surface—such as a hospital wheelchair ramp or playground slide—that makes moving heavy loads upward easier?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inclined Plane (Ramp)" },
            { id: "b", text: "Pulley" },
            { id: "c", text: "Lever" },
            { id: "d", text: "Magnet" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An inclined plane (ramp) lets you push or roll heavy objects smoothly along a gentle slope instead of lifting straight up.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Classify these three actions as Push or Pull: (1) kicking a football, (2) drawing a water bucket up with a rope, (3) pressing a doorbell.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Push, Pull, Push" },
            { id: "b", text: "Pull, Push, Pull" },
            { id: "c", text: "Push, Push, Pull" },
            { id: "d", text: "Pull, Pull, Push" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Kicking a ball and pressing a doorbell are pushes; hauling a rope to raise a bucket is a pull.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is friction BOTH useful in daily life and something we sometimes reduce?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "We need friction to walk, hold a pencil, and brake bicycles, while we reduce it with wheels or oil to move loads smoothly" },
            { id: "b", text: "Friction is only useful inside outer space" },
            { id: "c", text: "We always try to remove 100% of friction from shoes and bicycle brakes" },
            { id: "d", text: "Oil increases friction so wheels stop spinning" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Without friction we would slip and couldn't brake or write; when moving heavy items or running bicycle chains, wheels and oil reduce unwanted friction.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A bicycle, a suitcase trolley, and a potter's wheel are everyday examples of a Wheel and Axle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Each uses a wheel turning around a central axle to move or spin smoothly with low friction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about forces and simple machines:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A push or pull force can start, stop, or change the direction of an object" },
            { id: "b", text: "A lever is a stiff bar that turns on a support called a fulcrum" },
            { id: "c", text: "A pulley uses a grooved wheel and rope to change the direction of pull" },
            { id: "d", text: "Zero friction under our shoes would make running easier and prevent slipping" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Forces change motion, levers pivot on a fulcrum, and pulleys change pull direction. Zero friction would make us slip immediately!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "How Things are Made",
      description:
        "Ch. 8 — Journey from raw materials to finished products: cotton-to-cloth, wood/bamboo-to-paper, sugarcane-to-jaggery, and recycling/craft skills.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Have you ever wondered how a fluffy white cotton boll in a farm becomes your crisp school shirt, or how tall bamboo stalks become the pages of your notebook? Chapter 8 traces the fascinating step-by-step journey of <strong>how everyday things are made</strong>—and why we should honour every worker along the chain!</p>
        <ul>
          <li>Trace production steps for <strong>cotton fabric, paper, jaggery (gur),</strong> and <strong>leather/rubber items</strong>.</li>
          <li>Respect farmers, spinners, weavers, and factory artisans.</li>
          <li>Connect saving paper and clothes with conserving trees and water.</li>
        </ul>

        <h2>2. Raw Material to Finished Product Table</h2>
        <table>
          <thead>
            <tr>
              <th>Finished Product</th>
              <th>Raw Material</th>
              <th>Key Making Steps</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Cotton Shirt</span></td>
              <td>Cotton bolls from plant</td>
              <td>Picking &rarr; Ginning (removing seeds) &rarr; <strong>Spinning</strong> into yarn &rarr; <strong>Weaving</strong> on loom &rarr; Stitching</td>
            </tr>
            <tr>
              <td><span class="note-formula">Notebook Paper</span></td>
              <td>Wood / Bamboo pulp (or recycled paper)</td>
              <td>Chipping &rarr; Soaking into wet pulp &rarr; Pressing flat &rarr; Drying into sheets</td>
            </tr>
            <tr>
              <td><span class="note-formula">Jaggery (Gur)</span></td>
              <td>Sugarcane stalks</td>
              <td>Crushing cane for juice &rarr; Boiling in large pans &rarr; Cooling in moulds</td>
            </tr>
            <tr>
              <td><span class="note-formula">Woollen Sweater</span></td>
              <td>Sheep fleece</td>
              <td>Shearing &rarr; Washing &rarr; Spinning wool yarn &rarr; Knitting</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Saving Paper Saves Forests & Water</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Did You Know?</span>
          <p>Making 1 tonne of brand-new paper uses several trees and thousands of litres of water, whereas <strong>recycling old notebooks</strong> and writing neatly on both sides of every page saves both trees and energy!</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Spinning vs Weaving</span>
          <p><strong>Question:</strong> What is the difference between <em>spinning</em> and <em>weaving</em>?</p>
          <p><strong>Solution:</strong> <strong>Spinning</strong> twists short loose fibres (like cotton) into long strong thread/yarn (e.g., on a <em>charkha</em>). <strong>Weaving</strong> interlaces two sets of yarn at right angles on a <em>loom</em> to make cloth.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Handmade Recycled Paper</span>
          <p><strong>Question:</strong> How can students make recycled greeting-card paper in class?</p>
          <p><strong>Solution:</strong> Tear scrap waste paper into bits, soak overnight in water, mash into smooth pulp, spread thinly over a mesh sieve to drain water, press flat, and sun-dry!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Many Hands Behind One Shirt</span>
          <p><strong>Question:</strong> Name four workers involved in bringing a cotton shirt to your wardrobe.</p>
          <p><strong>Solution:</strong> 1. Cotton farmer, 2. Spinner, 3. Weaver &amp; dyer, 4. Tailor.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check the Right Sequence!</span>
          <p>You must <strong>spin</strong> fibres into thread <em>before</em> you can <strong>weave</strong> thread into cloth—never the other way around!</p>
        </div>
      `,
      questions: [
        {
          text: "What is the process of twisting raw cotton fibres into long threads (yarn) called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Spinning" },
            { id: "b", text: "Baking" },
            { id: "c", text: "Freezing" },
            { id: "d", text: "Moulding" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Spinning twists loose fibres (cotton or wool) into continuous yarn/thread.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which natural plant crop is crushed and boiled to make traditional jaggery (gur)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wheat" },
            { id: "b", text: "Sugarcane" },
            { id: "c", text: "Cotton" },
            { id: "d", text: "Mustard" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sugarcane juice is boiled down and cooled in moulds to make nutritious jaggery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Recycling old newspapers and notebooks helps save trees and water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Recycled paper pulp reduces the need to cut fresh trees and uses less water and energy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Put the steps of making a cotton shirt in order — select ALL true statements about this journey:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cotton bolls are harvested from cotton plants." },
            { id: "b", text: "Fibres are spun into yarn before weaving." },
            { id: "c", text: "Looms weave yarn into cotton fabric." },
            { id: "d", text: "Tailors stitch cotton cloth before the yarn is even spun." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Harvesting -> Spinning -> Weaving -> Stitching is the true sequence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which animal provides fleece that is sheared, washed, spun into yarn, and knitted into warm winter sweaters?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sheep" },
            { id: "b", text: "Silkworm" },
            { id: "c", text: "Frog" },
            { id: "d", text: "Duck" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sheep fleece is sheared and spun into wool yarn for warm sweaters and shawls.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the key difference between 'spinning' and 'weaving' in cloth making?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Spinning twists loose fibres into long yarn, while weaving interlaces two sets of yarn on a loom to make cloth" },
            { id: "b", text: "Spinning stitches buttons onto shirts, while weaving removes cotton seeds" },
            { id: "c", text: "Weaving melts sugarcane, while spinning dries paper" },
            { id: "d", text: "Both words mean washing dirty clothes" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Spinning turns raw fibres (e.g., on a charkha) into yarn, and weaving interlaces yarns at right angles on a loom into fabric.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the correct sequence of steps to make handmade recycled paper from scrap waste paper in class?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tear scrap paper -> soak in water -> mash into pulp -> spread over mesh sieve to drain -> press flat and sun-dry" },
            { id: "b", text: "Sun-dry dry paper -> boil in oil -> weave on a loom -> tear into bits" },
            { id: "c", text: "Mash dry paper without water -> freeze overnight -> paint with ink" },
            { id: "d", text: "Spread whole notebooks on a roof -> crush with sugarcane" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Soaking and mashing torn paper creates wet pulp, which drains on a mesh sieve and dries flat into recycled sheets.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In cotton cloth making, yarn is woven into cloth on a loom first and raw fibres are spun into thread afterwards.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Fibres must be spun into yarn/thread first before a loom can weave the thread into cloth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL raw materials correctly matched with the finished products made from them:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cotton bolls -> Cotton shirt" },
            { id: "b", text: "Sugarcane stalks -> Jaggery (gur)" },
            { id: "c", text: "Wood or bamboo pulp -> Notebook paper" },
            { id: "d", text: "Sheep fleece -> Steel cooking pot" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cotton makes shirts, sugarcane makes jaggery, and wood/bamboo pulp makes paper; sheep fleece makes woollen cloth, not steel pots.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Different Lands, Different Lives",
      description:
        "Ch. 9 — How landforms and climate (mountains, deserts, plains, coastal islands) shape houses, clothing, food, and livelihoods across India.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Why do houses in snowy Ladakh or rainy Assam have special roofs, while houses in hot desert Rajasthan have thick mud/stone walls and flat roofs? Chapter 9 takes us across India's diverse <strong>landforms—Mountains, Plains, Deserts, and Coastal Regions</strong>—to see how people adapt cleverly to their climate and land!</p>
        <ul>
          <li>Compare the geography, weather, houses, clothes, and crops of different regions.</li>
          <li>Understand why roofs slope in snowy/rainy regions vs stay flat in dry deserts.</li>
          <li>Respect India's rich regional diversity.</li>
        </ul>

        <h2>2. Landforms & Lifestyles Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Region / Landform</th>
              <th>Climate</th>
              <th>House &amp; Roof Design</th>
              <th>Clothes &amp; Crops</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">High Mountains (Himalayas / Himachal)</span></td>
              <td>Cold, snowy winters</td>
              <td>Wood/stone walls, <strong>sloping roofs</strong> so snow slides off</td>
              <td>Woollen clothes (pheran, shawls); apples, potatoes</td>
            </tr>
            <tr>
              <td><span class="note-formula">Hot Desert (Thar, Rajasthan)</span></td>
              <td>Very hot days, scarce rain</td>
              <td>Thick mud/sandstone walls keep inside cool; small windows; underground <em>tanka</em> for rainwater</td>
              <td>Light cotton clothes &amp; turbans; bajra, jowar</td>
            </tr>
            <tr>
              <td><span class="note-formula">Heavy-Rain Hills (Assam / North-East)</span></td>
              <td>Heavy monsoon rains</td>
              <td><strong>Bamboo stilt houses</strong> raised above floodwater + sloping roofs</td>
              <td>Rice, tea, bamboo crafts</td>
            </tr>
            <tr>
              <td><span class="note-formula">Coastal Plains &amp; Islands (Kerala / Goa)</span></td>
              <td>Warm, humid, sea breezes</td>
              <td>Airy tiled sloping roofs</td>
              <td>Light cotton; coconut, rice, fish</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Adaptation Key Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Climate Shapes Culture &amp; Shelter!</span>
          <p>People wisely build homes using <strong>local materials</strong> (wood in forests, bamboo in Assam, mud/stone in Rajasthan) designed for local weather (stilts against floods, slopes against snow/rain, thick walls against desert heat).</p>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Stilt Houses in Flood-Prone Assam?</span>
          <p><strong>Question:</strong> Why are many traditional houses in parts of Assam built on tall bamboo stilts (3–4 feet above the ground)?</p>
          <p><strong>Solution:</strong> Heavy monsoon rains frequently flood low ground; building on bamboo stilts keeps the family and grains dry and safe from floodwater and snakes!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Desert Rainwater Tankas</span>
          <p><strong>Question:</strong> In dry desert villages of Rajasthan, how do families store precious rainwater?</p>
          <p><strong>Solution:</strong> They channel rooftop rain through pipes into covered underground tanks called <strong>tankas</strong>, keeping water cool and clean for months!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Ship of the Desert</span>
          <p><strong>Question:</strong> Why is a camel uniquely suited to desert travel?</p>
          <p><strong>Solution:</strong> Broad padded feet stop it from sinking in soft sand, long eyelashes block sandstorms, and it can survive days with very little water.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Are Deserts Always Hot All Night?</span>
          <p>No! Dry desert sand heats up blazingly fast under the midday sun, but cools down rapidly at night—so desert nights can actually feel quite chilly!</p>
        </div>
      `,
      questions: [
        {
          text: "Why do traditional houses in snowy mountain regions and heavy-rain areas have steeply sloping roofs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "So rainwater and heavy snow slide off easily instead of piling up" },
            { id: "b", text: "To dry papads on top" },
            { id: "c", text: "To catch sandstorms" },
            { id: "d", text: "To block sunlight forever" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sloping roofs prevent heavy snow or rainwater from collecting and collapsing or leaking through the roof.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are traditional houses in flood-prone areas of Assam built on bamboo stilts?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To stay above rainwater floods and damp ground" },
            { id: "b", text: "To reach snow clouds" },
            { id: "c", text: "Because bamboo does not grow in Assam" },
            { id: "d", text: "To sail across oceans" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Raising houses on bamboo stilts protects residents from floodwater during heavy monsoons.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Thick mud or stone walls help keep desert houses cool inside during hot afternoons.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Thick mud/stone walls slow down heat transfer from outside, keeping rooms noticeably cooler.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL features helping camels survive in the Thar Desert:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Broad padded feet that do not sink easily in sand" },
            { id: "b", text: "Long eyelashes protecting eyes from blowing sand" },
            { id: "c", text: "Ability to go days without drinking water" },
            { id: "d", text: "Webbed flippers for deep ocean diving" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Padded feet, long eyelashes, and water conservation adapt camels to desert life.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In dry desert villages of Rajasthan, what are the covered underground tanks built to store cool, clean rooftop rainwater called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tankas" },
            { id: "b", text: "Stilts" },
            { id: "c", text: "Looms" },
            { id: "d", text: "Glaciers" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Families channel rooftop rainwater through pipes into covered underground tanks called tankas for year-round storage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which clothing and crops are traditionally suited to the hot Thar Desert region of Rajasthan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Light cotton clothes & turbans; bajra and jowar" },
            { id: "b", text: "Heavy woollen pherans; apples and snowberries" },
            { id: "c", text: "Bamboo raincoats; tea gardens" },
            { id: "d", text: "Waterproof wetsuits; coconuts" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Light cotton clothes and turbans protect from desert sun, while hardy millets like bajra and jowar grow well with little rain.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do coastal houses in Kerala or Goa differ from snowy Himalayan houses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Coastal homes use airy tiled sloping roofs for sea breezes and rain, while mountain homes use thick wood/stone walls for warmth and heavy snow" },
            { id: "b", text: "Coastal homes are built underground to avoid sea breezes" },
            { id: "c", text: "Mountain homes have open bamboo floors with no walls to let snow blow inside" },
            { id: "d", text: "Both regions have identical weather all year round" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Traditional homes are designed with local materials to match local climate—airiness and rain drainage on coasts versus insulation and snow shedding in mountains.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Hot deserts stay scorching hot all night and never feel chilly after sunset.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Dry desert sand heats up rapidly by day but also cools down fast at night, making desert nights surprisingly cool.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about how geography shapes life across India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "People in cold Himalayan valleys wear woollen pherans and shawls to stay warm" },
            { id: "b", text: "Traditional homes use local materials like bamboo in Assam and mud or sandstone in Rajasthan" },
            { id: "c", text: "Thick desert walls slow down outside heat transfer during hot afternoons" },
            { id: "d", text: "Rice and coconut grow mainly on frozen Himalayan mountain peaks" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Woollen wear, local building materials, and thick desert walls reflect regional adaptations; coconuts grow in warm coastal regions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Our Sky",
      description:
        "Ch. 10 — Day & night (Earth's rotation), shadows, Moon phases (New Moon to Full Moon), stars & constellations (Saptarishi), and our Solar System.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Look up at the vast sky by day and by night! Why does the Sun seem to travel from East to West, why do our shadows shrink at noon, why does the Moon change shape every night, and what are constellations? Chapter 10 unlocks the wonders of <strong>Our Sky and Solar System</strong>!</p>
        <ul>
          <li>Explain <strong>Day and Night</strong> using <strong>Earth's rotation</strong> on its axis.</li>
          <li>Track <strong>Shadows</strong> across morning, noon, and evening.</li>
          <li>Identify the <strong>Phases of the Moon</strong> (New Moon / <em>Amavasya</em> to Full Moon / <em>Purnima</em>) and <strong>Saptarishi</strong> constellation.</li>
        </ul>

        <h2>2. Sky Phenomena Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Sky Phenomenon</th>
              <th>What Actually Happens</th>
              <th>Key Period / Term</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Day &amp; Night</span></td>
              <td>Earth spins (<strong>rotates</strong>) on its axis; side facing Sun has Day, opposite side has Night</td>
              <td>1 full rotation = <strong>24 hours (1 day)</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">Seasons &amp; Year</span></td>
              <td>Earth orbits (<strong>revolves</strong>) around the Sun</td>
              <td>1 full revolution = <strong>365&frac14; days (1 year)</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">Phases of the Moon</span></td>
              <td>We see different sunlit portions as the Moon orbits Earth</td>
              <td><strong>New Moon (Amavasya)</strong> &rarr; Crescent &rarr; Half &rarr; <strong>Full Moon (Purnima)</strong> (~29.5 days cycle)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Constellations</span></td>
              <td>Recognizable star patterns in the night sky</td>
              <td><strong>Saptarishi</strong> (7 bright stars forming Big Dipper/Ursa Major)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Sun vs Planets vs Moon</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Who Makes Its Own Light?</span>
          <ul>
            <li><strong>Stars (like our Sun):</strong> Huge glowing balls of hot gas that produce their <strong>own light</strong>!</li>
            <li><strong>Planets (Earth, Mars, Jupiter) &amp; Moon:</strong> Do NOT make their own light—they shine only by <strong>reflecting sunlight</strong>!</li>
          </ul>
        </div>

        <h2>4. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — How Shadows Change Length</span>
          <p><strong>Problem:</strong> At what time of day is your shadow standing outdoors the <strong>shortest</strong>, and when is it <strong>longest</strong>?</p>
          <p><strong>Solution:</strong> Shadows are <strong>longest</strong> in the early <strong>morning</strong> and late <strong>evening</strong> (when the Sun is low in the sky) and <strong>shortest at noon</strong> (when the Sun is almost directly overhead)!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Finding the North Star (Dhruv Tara)</span>
          <p><strong>Question:</strong> How did ancient travellers and sailors find the North direction on a clear night without a compass?</p>
          <p><strong>Solution:</strong> By spotting the 7-star ladle pattern <strong>Saptarishi</strong> and drawing an imaginary straight line through its two front pointer stars to find the steady <strong>Pole Star (Dhruv Tara)</strong> directly in the North!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Purnima vs Amavasya</span>
          <p><strong>Question:</strong> What is the difference between <em>Purnima</em> and <em>Amavasya</em>?</p>
          <p><strong>Solution:</strong> On <strong>Purnima (Full Moon)</strong>, the entire sunlit face of the Moon glows round in the night sky. On <strong>Amavasya (New Moon)</strong>, the dark unlit side faces Earth so the Moon is invisible in the night sky.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Does the Sun Move Around Earth?</span>
          <p>It looks like the Sun travels across the sky each day, but actually <strong>Earth is spinning (rotating)</strong> from West to East while the Sun stays at the centre of our Solar System!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Our Sky — Earth, Moon & Stars Quick Study Sheet",
          description: "Quick facts on Rotation vs Revolution, Moon phases, Shadows, and Saptarishi.",
          htmlContent: `
            <h2>Our Sky Quick Sheet</h2>
            <ul>
              <li><strong>Rotation (24 hrs):</strong> Causes Day &amp; Night | <strong>Revolution (365 days):</strong> 1 Year around Sun</li>
              <li><strong>Shadows:</strong> Long in morning/evening, shortest at noon.</li>
              <li><strong>Moon Cycle:</strong> Amavasya (New Moon) &harr; Purnima (Full Moon)</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What causes Day and Night on Earth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Moon blocking the Sun every evening" },
            { id: "b", text: "Earth spinning (rotating) on its axis once every 24 hours" },
            { id: "c", text: "Clouds covering the whole sky" },
            { id: "d", text: "Stars turning off their lights" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "As Earth rotates on its axis, the side facing the Sun experiences Day while the side facing away has Night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At what time of a sunny day is your outdoor shadow the SHORTEST?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7:00 a.m. (early morning)" },
            { id: "b", text: "12:00 noon (midday)" },
            { id: "c", text: "5:30 p.m. (evening)" },
            { id: "d", text: "Midnight" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "At noon the Sun is highest overhead, casting the shortest shadow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Moon creates its own bright light just like the Sun.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The Moon does not produce light of its own; it shines because its surface reflects sunlight toward Earth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about our sky and Solar System:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Sun is a star that makes its own light and heat." },
            { id: "b", text: "Full Moon night is called Purnima, and New Moon night is Amavasya." },
            { id: "c", text: "Saptarishi is a famous 7-star constellation pattern." },
            { id: "d", text: "Earth takes only 24 hours to go all the way around the Sun." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "The Sun is a star; Purnima/Amavasya mark Full/New Moon; Saptarishi has 7 stars. Earth takes 1 year (365¼ days) to revolve around the Sun.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How long does Earth take to complete ONE full revolution (orbit) around the Sun?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "365¼ days (1 year)" },
            { id: "b", text: "24 hours (1 day)" },
            { id: "c", text: "29.5 days (1 month)" },
            { id: "d", text: "7 days (1 week)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Earth takes 365¼ days (1 year) to revolve around the Sun, while 1 rotation on its axis takes 24 hours.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How can travellers find the North direction on a clear night using the 7-star constellation Saptarishi?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Follow an imaginary straight line through its two front pointer stars to spot the Pole Star (Dhruv Tara)" },
            { id: "b", text: "Look directly at the Full Moon to see a compass arrow" },
            { id: "c", text: "Measure the length of tree shadows at midnight" },
            { id: "d", text: "Watch where clouds move in the afternoon" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The two front pointer stars of Saptarishi (Big Dipper) point directly toward the steady North Star, Dhruv Tara.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the difference between Purnima and Amavasya in the Moon's ~29.5-day cycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "On Purnima (Full Moon) the entire sunlit face glows round, whereas on Amavasya (New Moon) the unlit dark side faces Earth" },
            { id: "b", text: "On Purnima the Moon disappears completely, whereas on Amavasya it looks completely round" },
            { id: "c", text: "Purnima happens only during daytime, and Amavasya happens once every 10 years" },
            { id: "d", text: "Both words describe the Sun rising in the East" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Purnima is Full Moon night when the whole sunlit half faces us; Amavasya is New Moon night when the dark side faces Earth.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "On a sunny day, your outdoor shadow is longest in the early morning and late evening, and shortest at midday noon.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! When the Sun sits low in morning/evening shadows stretch long, and at noon when overhead shadows are shortest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Earth, the Sun, and planets:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Earth spins (rotates) on its axis from West to East once every 24 hours" },
            { id: "b", text: "Planets like Earth, Mars, and Jupiter shine by reflecting sunlight rather than making their own light" },
            { id: "c", text: "The Sun appears to move across our sky because Earth is rotating" },
            { id: "d", text: "The Sun orbits around Earth once every 24 hours" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Earth rotates West to East in 24 hours, planets reflect sunlight, and Earth's spin makes the Sun appear to cross the sky.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
