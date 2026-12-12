import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS1_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Joyful Mathematics (NCERT Class 1) — Complete foundational numeracy covering spatial sense, shapes, numbers 1-99, addition, subtraction, measurement, patterns, skip counting, money, data handling, and time.",
  books: [
    {
      title: "Class 1 Joyful Mathematics — Picture Sums & Number Workbook",
      author: "EduPulse Primary Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete Class 1 Joyful Mathematics study guide covering all 13 chapters with counting tables, tens-and-ones bundles, addition/subtraction tricks, money coins, shapes, and solved word sums.",
      fileName: "class1-joyful-mathematics-workbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Spatial Words, Shapes & Early Numbers (Ch. 1 - 4)",
          lines: [
            "1. Finding the Furry Cat: Position words (inside/outside, top/bottom, above/below, on/under, near/far, before/after).",
            "2. What is Long? What is Round?: Long objects (pencil, bat, ruler) slide; round objects (ball, orange, coin) roll; flat-round objects roll & slide.",
            "3. Mango Treat (1-9): Counting 1 to 9, zero (0 = nothing), comparing more/less, ascending & descending order.",
            "4. Making 10 (10-20): 1 Ten = bundle of 10 sticks; Teen numbers 11 = 10+1, 15 = 10+5, 20 = 2 Tens.",
          ],
        },
        {
          heading: "Part II: Operations, Measurement & Numbers 21-99 (Ch. 5 - 8)",
          lines: [
            "5. How Many? (+ and - up to 9): Joining means Addition (+); Taking away means Subtraction (-); Number bonds of 5, 8, 9.",
            "6. Vegetable Farm (+ and - up to 20): Adding by making 10 or counting forward; subtracting by crossing out or counting back.",
            "7. Lina's Family (Measurement): Comparing tall/short, heavy/light, thick/thin; non-standard length using handspan, pace, cubit.",
            "8. Fun with Numbers (21-99): Place value Tens and Ones; 45 = 4 Tens + 5 Ones; Biggest 2-digit number = 99.",
          ],
        },
        {
          heading: "Part III: Patterns, Grouping, Money, Data & Time (Ch. 9 - 13)",
          lines: [
            "9. Utsav (Patterns): Repeating shape, colour, and number patterns (e.g. ABAB, AABB, skip by 2s: 2, 4, 6, 8).",
            "10. How Many Times?: Repeated addition (3 groups of 2 = 2 + 2 + 2 = 6).",
            "11. How Much Can We Spend? (Money): Indian coins Re 1, Rs 2, Rs 5, Rs 10 and notes Rs 10, Rs 20, Rs 50, Rs 100.",
            "12. So Many Toys (Data Handling): Sorting toys/fruits by kind, counting totals, finding most and least.",
            "13. How Time Flies: Morning, Afternoon, Evening, Night; 7 days of the week; 12 months of the year.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 1 Mathematics — Unit Test 1 (Shapes, Numbers 1-20 & Operations)",
      description:
        "Covers Chapters 1 to 6: Pre-number concepts, Long/Round shapes, Numbers 1-20, and Addition & Subtraction.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Finding the Furry Cat",
        "What is Long? What is Round?",
        "Mango Treat (Numbers 1 to 9)",
        "Making 10 (Numbers 10 to 20)",
        "How Many? (Addition & Subtraction)",
        "Vegetable Farm (Addition & Subtraction up to 20)",
      ],
    },
    {
      title: "Class 1 Mathematics — Unit Test 2 (Measurement, 21-99, Patterns, Money & Time)",
      description:
        "Covers Chapters 7 to 13: Measurement, Numbers 21-99, Patterns, Repeated Addition, Money, Data Handling, and Time.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Lina's Family (Measurement)",
        "Fun with Numbers (Numbers 21 to 99)",
        "Utsav (Patterns)",
        "How Many Times? (Multiplication Readiness)",
        "How Much Can We Spend? (Money)",
        "So Many Toys (Data Handling)",
        "How Time Flies (Time & Calendar)",
      ],
    },
  ],
  chapters: [
    {
      title: "Finding the Furry Cat",
      description:
        "Ch. 1 — Pre-number and spatial vocabulary: inside/outside, on/under, top/bottom, above/below, near/far, big/small.",
      htmlContent: `
        <h2>1. Learning Objectives & Where Is the Cat?</h2>
        <p>Before we count big numbers, mathematics helps us talk clearly about <strong>where</strong> things are and <strong>how</strong> they compare in size! In <strong>Finding the Furry Cat</strong>, children follow a playful furry cat hiding around the house and garden.</p>
        <ul>
          <li>Use position words accurately: <strong>inside / outside</strong>, <strong>on / under</strong>, <strong>top / bottom</strong>, <strong>above / below</strong>, <strong>near / far</strong>.</li>
          <li>Compare sizes using <strong>bigger / smaller</strong> and <strong>biggest / smallest</strong>.</li>
        </ul>

        <h2>2. Spatial Position Pairs Table</h2>
        <table>
          <thead>
            <tr>
              <th>Position Pair</th>
              <th>Meaning</th>
              <th>Everyday Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Inside / Outside</span></td>
              <td>Enclosed within vs out in the open</td>
              <td>Pencils are <strong>inside</strong> the box; shoes are <strong>outside</strong> the door.</td>
            </tr>
            <tr>
              <td><span class="note-formula">On / Under</span></td>
              <td>Resting over a surface vs beneath it</td>
              <td>The book is <strong>on</strong> the table; the cat sleeps <strong>under</strong> the chair.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Top / Bottom</span></td>
              <td>Highest part vs lowest part</td>
              <td>A flag flies at the <strong>top</strong> of the pole; roots grow at the <strong>bottom</strong>.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Above / Below</span></td>
              <td>Higher than vs lower than</td>
              <td>The ceiling fan spins <strong>above</strong> our head; the mat lies <strong>below</strong>.</td>
            </tr>
            <tr>
              <td><span class="note-formula">Near / Far</span></td>
              <td>Close by vs at a long distance</td>
              <td>My desk is <strong>near</strong> the blackboard; the moon is <strong>far</strong> away.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Comparing Sizes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Big, Bigger, Biggest!</span>
          <p>When comparing <strong>three</strong> animals—say a mouse, a cat, and an elephant:</p>
          <ul>
            <li>The <strong>mouse</strong> is the <strong>smallest</strong>.</li>
            <li>The <strong>elephant</strong> is the <strong>biggest</strong>.</li>
            <li>The cat is bigger than the mouse, but smaller than the elephant!</li>
          </ul>
        </div>

        <h2>4. Worked Picture &amp; Word Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Spotting the Furry Cat</span>
          <p><strong>Problem:</strong> The furry cat jumps into a basket, then sits on top of a cupboard, and then hides beneath a bed. Use <em>inside</em>, <em>on</em>, and <em>under</em> in order.</p>
          <p><strong>Solution:</strong><br/>
          1. Cat in the basket &rarr; <strong>inside</strong> the basket.<br/>
          2. Cat on the cupboard &rarr; <strong>on</strong> the cupboard.<br/>
          3. Cat beneath the bed &rarr; <strong>under</strong> the bed.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Top vs Bottom on a Slide</span>
          <p><strong>Problem:</strong> Raju is climbing up the ladder and is at the highest step. Meena has slid down and is standing on the ground. Who is at the <strong>top</strong> and who is at the <strong>bottom</strong>?</p>
          <p><strong>Solution:</strong> Raju is at the <strong>top</strong> of the slide, and Meena is at the <strong>bottom</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Near and Far from School Gate</span>
          <p><strong>Problem:</strong> A mango tree is 2 steps from the school gate, while the hill is far across the fields. Which one is <strong>near</strong> the gate?</p>
          <p><strong>Solution:</strong> The <strong>mango tree</strong> is near the gate, and the <strong>hill</strong> is far from the gate.</p>
        </div>

        <h2>5. Common Mistakes & Quick Check</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check Carefully!</span>
          <ul>
            <li><strong>On</strong> means touching the top surface (cup <em>on</em> the table), while <strong>above</strong> means higher up without touching (fan <em>above</em> the table).</li>
            <li>Always check what you are comparing to before saying <em>near</em> or <em>far</em>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Where is the cat if it is hiding beneath the bed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "On the bed" },
            { id: "b", text: "Under the bed" },
            { id: "c", text: "Above the bed" },
            { id: "d", text: "Inside the pillow" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Beneath means 'under'. So the cat is under the bed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which animal is the BIGGEST among a rat, a goat, and an elephant?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rat" },
            { id: "b", text: "Goat" },
            { id: "c", text: "Elephant" },
            { id: "d", text: "All are the same size" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An elephant is much larger than both a goat and a rat, so it is the biggest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A ceiling fan hangs above our head when we sit in a classroom.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The ceiling fan is fixed high up on the ceiling, which is above our heads.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL pairs that show OPPOSITE positions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Inside — Outside" },
            { id: "b", text: "Top — Bottom" },
            { id: "c", text: "Near — Far" },
            { id: "d", text: "Big — Large" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Inside/outside, top/bottom, and near/far are opposite pairs. 'Big' and 'large' mean the same thing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Your pencils are kept neatly enclosed within your pencil box. Where are the pencils?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inside the pencil box" },
            { id: "b", text: "Outside the pencil box" },
            { id: "c", text: "Under the pencil box" },
            { id: "d", text: "Far from the pencil box" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "When things are enclosed within a box or bag, we say they are INSIDE it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a playground slide, Raju climbs up to the highest step while Meena stands on the ground below. Where is Raju?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "At the top" },
            { id: "b", text: "At the bottom" },
            { id: "c", text: "Inside the ground" },
            { id: "d", text: "Under the ladder" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The highest part of a ladder, slide, or flagpole is called the TOP, and the lowest part is the BOTTOM.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Compare three items: a pea, a tennis ball, and a big pumpkin. Which statement is TRUE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The tennis ball is bigger than the pea, but smaller than the pumpkin" },
            { id: "b", text: "The pea is the biggest of the three" },
            { id: "c", text: "The pumpkin is smaller than the tennis ball" },
            { id: "d", text: "The tennis ball is the smallest of all" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Ordered from smallest to biggest: pea < tennis ball < pumpkin. So the tennis ball is bigger than the pea and smaller than the pumpkin!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When you sit at the front desk in your classroom, the blackboard is FAR away across the city while the Moon is NEAR your desk.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "It is the opposite! The blackboard is NEAR the front desk, and the Moon in the sky is very FAR away.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct spatial position sentences:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A national flag flies at the TOP of a flagpole" },
            { id: "b", text: "A mat lies BELOW the spinning ceiling fan" },
            { id: "c", text: "Muddy shoes are left OUTSIDE the front door" },
            { id: "d", text: "Roots of a tree grow high ABOVE the clouds" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The flag is at the top, the mat is below the fan, and muddy shoes stay outside. Tree roots grow underground at the bottom, not above the clouds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "What is Long? What is Round?",
      description:
        "Ch. 2 — Exploring 3D shapes around us: long vs round objects, flat vs curved surfaces, and what rolls vs slides.",
      htmlContent: `
        <h2>1. Learning Objectives & Shapes All Around Us</h2>
        <p>Pick up your pencil box and a rubber ball. Notice how different they feel! A pencil is <strong>long</strong> and straight, whereas a ball is <strong>round</strong> all over. In Chapter 2, we play a guessing game to discover which shapes <strong>roll</strong> and which shapes <strong>slide</strong>.</p>
        <ul>
          <li>Identify <strong>long</strong> objects and <strong>round</strong> objects in daily life.</li>
          <li>Discover why curved surfaces <strong>roll</strong> and flat surfaces <strong>slide</strong>.</li>
          <li>Recognise objects (like a coin or bottle) that can <strong>both roll and slide</strong>!</li>
        </ul>

        <h2>2. Rolling vs Sliding Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Do Some Things Roll and Others Slide?</span>
          <ul>
            <li><strong>Round / Curved Surface &rarr; Rolls:</strong> A football, marble, or orange has a curved surface, so when you push it on a slope, it <strong>rolls</strong> smoothly.</li>
            <li><strong>Flat Surface &rarr; Slides:</strong> A duster, notebook, or brick has flat faces and sharp edges, so it <strong>slides</strong> along a flat board without rolling.</li>
            <li><strong>Both Flat and Curved &rarr; Rolls AND Slides:</strong> A steel bottle, bangle, or 5-rupee coin stands flat to <em>slide</em>, and lies on its round edge to <em>roll</em>!</li>
          </ul>
        </div>

        <h2>3. Long, Round & Roll/Slide Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Object</th>
              <th>Shape Feel</th>
              <th>Rolls?</th>
              <th>Slides?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Football / Marble</td>
              <td>Round (Sphere)</td>
              <td>Yes</td>
              <td>No (rolls instead)</td>
            </tr>
            <tr>
              <td>Book / Eraser / Box</td>
              <td>Flat faces (Cuboid)</td>
              <td>No</td>
              <td>Yes</td>
            </tr>
            <tr>
              <td>Pencil / Ruler / Bat</td>
              <td>Long &amp; straight</td>
              <td>Round pencil can roll</td>
              <td>Yes (flat ruler slides)</td>
            </tr>
            <tr>
              <td>Coin / Wheel / Water Bottle</td>
              <td>Round + Flat ends (Cylinder)</td>
              <td>Yes (on curved side)</td>
              <td>Yes (on flat base)</td>
            </tr>
            <tr>
              <td>Birthday Cap</td>
              <td>Pointed + Round base (Cone)</td>
              <td>Yes (in a circle)</td>
              <td>Yes (on flat base)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Guess My Shape Game</span>
          <p><strong>Riddle:</strong> "I have no sharp corners, I am juicy and round, and I roll down a slope. Who am I—a <em>ruler</em> or an <em>orange</em>?"</p>
          <p><strong>Solution:</strong> An <strong>orange</strong>! A ruler is long and flat, whereas an orange is round and rolls easily.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Stacking Tower Challenge</span>
          <p><strong>Problem:</strong> Can you stack 5 round marbles one on top of another to build a tall tower? Why or why not?</p>
          <p><strong>Solution:</strong> <strong>No!</strong> Marbles are round and roll off each other. To build a steady tower, we need blocks or matchboxes with <strong>flat faces</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Both Roll and Slide</span>
          <p><strong>Problem:</strong> Ananya places a drum upright on the floor and pushes it—it slides. Then she lays the drum on its side and pushes it—it rolls! Why can the drum do both?</p>
          <p><strong>Solution:</strong> Because a drum has <strong>flat circular ends</strong> (for sliding) and a <strong>curved round side</strong> (for rolling)!</p>
        </div>

        <h2>5. Common Mistakes & Activity Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <ul>
            <li>Not every round-looking thing only rolls—a flat <strong>coin</strong> can roll on its rim AND slide on its face!</li>
            <li>Objects with flat bottoms are best for stacking neatly.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of these objects can ONLY slide easily and will NOT roll?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Football" },
            { id: "b", text: "Notebook" },
            { id: "c", text: "Orange" },
            { id: "d", text: "Marble" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A notebook has flat faces and straight edges, so it slides on a desk and does not roll.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which shape is best for building a tall steady tower by stacking one on top of another?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Round balls" },
            { id: "b", text: "Marbles" },
            { id: "c", text: "Flat wooden blocks" },
            { id: "d", text: "Lemons" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Flat wooden blocks have flat faces that rest steadily on top of each other without rolling away.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A round coin can both roll on its edge and slide on its flat face.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A coin has two flat circular faces (so it slides) and a round edge (so it rolls).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL objects that are LONG in shape:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cricket bat" },
            { id: "b", text: "Pencil" },
            { id: "c", text: "Marble" },
            { id: "d", text: "Scale / Ruler" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A cricket bat, pencil, and ruler are long objects. A marble is small and round.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of these round objects has a curved surface and ONLY rolls down a slope without sliding?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Football" },
            { id: "b", text: "Brick" },
            { id: "c", text: "Geometry box" },
            { id: "d", text: "Wooden duster" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A football is round all over (curved sphere) with no flat faces, so it rolls smoothly down a slope.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why can you NOT stack 5 round glass marbles one on top of another to build a tall tower?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Marbles have curved surfaces and roll off instead of resting flat" },
            { id: "b", text: "Marbles are too long and sharp" },
            { id: "c", text: "Marbles only slide like bricks" },
            { id: "d", text: "Marbles have six flat square faces" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Round spheres like marbles have no flat faces to balance on, so they roll off right away!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Riya wants a shape that can roll on its curved side AND also stand steadily on its flat circular end on her desk. Which item should she pick?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A cylindrical steel water bottle" },
            { id: "b", text: "A round rubber marble" },
            { id: "c", text: "A flat rectangular textbook" },
            { id: "d", text: "An orange" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A cylinder like a steel water bottle has a flat base to stand/slide and a curved side to roll when laid down!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A flat brick or eraser has sharp corners and flat faces, so it slides along a smooth board.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Objects with flat surfaces (like bricks, books, and erasers) slide rather than roll.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL objects that can BOTH roll AND slide:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A 5-rupee coin" },
            { id: "b", text: "A steel water bottle" },
            { id: "c", text: "A pointed birthday cap (cone)" },
            { id: "d", text: "A flat wooden ruler" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A coin, steel bottle, and birthday cap each have both a flat face (to slide) and a curved surface (to roll). A flat ruler only slides.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Mango Treat (Numbers 1 to 9)",
      description:
        "Ch. 3 — Counting objects 1 to 9, writing numerals and number names, understanding zero (0), and comparing groups (more/less).",
      htmlContent: `
        <h2>1. Learning Objectives & Counting Mangoes</h2>
        <p>Juicy yellow mangoes are hanging on the tree! Counting tells us <strong>"how many"</strong> things there are. In <strong>Mango Treat</strong>, we count cleanly from <strong>1 to 9</strong>, meet the special number <strong>0 (zero)</strong>, and learn to compare which group has <em>more</em> or <em>less</em>.</p>
        <ul>
          <li>Count objects one-by-one from <strong>1 to 9</strong> without skipping or double-counting.</li>
          <li>Read and spell number names <strong>One</strong> through <strong>Nine</strong> and <strong>Zero</strong>.</li>
          <li>Order numbers from smallest to biggest (ascending) and biggest to smallest (descending).</li>
        </ul>

        <h2>2. Numbers 0 to 9 Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Numeral</th>
              <th>Number Name</th>
              <th>Dot Picture</th>
              <th>What Comes Before / After</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">0</span></td>
              <td>Zero</td>
              <td>(nothing)</td>
              <td>Before 1 (empty plate!)</td>
            </tr>
            <tr>
              <td><span class="note-formula">1</span></td>
              <td>One</td>
              <td>&bull;</td>
              <td>After 0, before 2</td>
            </tr>
            <tr>
              <td><span class="note-formula">2</span></td>
              <td>Two</td>
              <td>&bull; &bull;</td>
              <td>After 1, before 3</td>
            </tr>
            <tr>
              <td><span class="note-formula">3</span></td>
              <td>Three</td>
              <td>&bull; &bull; &bull;</td>
              <td>After 2, before 4</td>
            </tr>
            <tr>
              <td><span class="note-formula">4</span></td>
              <td>Four</td>
              <td>&bull; &bull; &bull; &bull;</td>
              <td>After 3, before 5</td>
            </tr>
            <tr>
              <td><span class="note-formula">5</span></td>
              <td>Five</td>
              <td>&bull; &bull; &bull; &bull; &bull;</td>
              <td>After 4, before 6</td>
            </tr>
            <tr>
              <td><span class="note-formula">6</span></td>
              <td>Six</td>
              <td>&bull;&bull;&bull; &bull;&bull;&bull;</td>
              <td>After 5, before 7</td>
            </tr>
            <tr>
              <td><span class="note-formula">7</span></td>
              <td>Seven</td>
              <td>&bull;&bull;&bull;&bull; &bull;&bull;&bull;</td>
              <td>After 6, before 8</td>
            </tr>
            <tr>
              <td><span class="note-formula">8</span></td>
              <td>Eight</td>
              <td>&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;</td>
              <td>After 7, before 9</td>
            </tr>
            <tr>
              <td><span class="note-formula">9</span></td>
              <td>Nine</td>
              <td>&bull;&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;</td>
              <td>Biggest 1-digit number!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. The Special Meaning of Zero (0)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Zero Means Nothing Left!</span>
          <p>Suppose there are <strong>3 mangoes</strong> in a basket. You eat 1 &rarr; 2 left. You eat 1 more &rarr; 1 left. You eat the last mango &rarr; now the basket is empty! How many mangoes are in the basket? <span class="note-formula">0 (Zero)</span>.</p>
        </div>

        <h2>4. Worked Picture &amp; Number Sums</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Counting &amp; Comparing Groups</span>
          <p><strong>Problem:</strong> Basket A has <strong>7 mangoes</strong> and Basket B has <strong>5 mangoes</strong>. Which basket has <strong>more</strong> mangoes, and by how many?</p>
          <p><strong>Solution:</strong><br/>
          &bull; 7 is bigger than 5, so <strong>Basket A</strong> has more mangoes.<br/>
          &bull; Match 5 mangoes from Basket A with 5 from Basket B &rarr; <strong>2 extra mangoes</strong> remain in Basket A.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Missing Numbers on the Number Track</span>
          <p><strong>Problem:</strong> Fill in the missing numbers: <span class="note-formula">2, 3, __, 5, __, 7, 8, __</span>.</p>
          <p><strong>Solution:</strong> Counting forward one by one: 2, 3, <strong>4</strong>, 5, <strong>6</strong>, 7, 8, <strong>9</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Arranging Smallest to Biggest</span>
          <p><strong>Problem:</strong> Arrange the numbers <span class="note-formula">8, 2, 6, 4</span> from smallest to biggest.</p>
          <p><strong>Solution:</strong> Start from the smallest number (2) and go up: <span class="note-formula">2, 4, 6, 8</span>.</p>
        </div>

        <h2>5. Common Mistakes & Counting Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Tips for Accurate Counting</span>
          <ul>
            <li>Touch or cross out each picture once as you count so you do not count the same mango twice!</li>
            <li>Watch the spelling of <strong>Four (4)</strong>, <strong>Five (5)</strong>, and <strong>Eight (8)</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which number comes right BEFORE 7?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "6" },
            { id: "c", text: "8" },
            { id: "d", text: "9" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Counting in order: 5, 6, 7, 8. So 6 comes right before 7.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "There are 4 birds on a branch. All 4 fly away. How many birds are left on the branch?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "1" },
            { id: "c", text: "0" },
            { id: "d", text: "2" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When all 4 birds fly away, no birds remain, which is shown by 0 (zero).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "9 is the biggest 1-digit number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The 1-digit numbers are 0 to 9. After 9 comes 10, which has two digits.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL numbers that are GREATER than 5:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "6" },
            { id: "c", text: "8" },
            { id: "d", text: "9" },
          ],
          correctAnswers: ["b", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "6, 8, and 9 come after 5 and are greater than 5. 3 is smaller than 5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which number comes right AFTER 7 when counting forward?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "6" },
            { id: "c", text: "9" },
            { id: "d", text: "5" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Counting forward: 5, 6, 7, 8! So 8 comes right after 7.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Basket A has 7 mangoes and Basket B has 4 mangoes. Which basket has MORE mangoes, and by how many?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Basket A has 3 more mangoes" },
            { id: "b", text: "Basket B has 3 more mangoes" },
            { id: "c", text: "Basket A has 4 more mangoes" },
            { id: "d", text: "Both baskets have the same number" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "7 is greater than 4, and 7 - 4 = 3, so Basket A has 3 more mangoes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Arrange these four numbers in DESCENDING order (from BIGGEST to SMALLEST): 3, 9, 1, 6",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9, 6, 3, 1" },
            { id: "b", text: "1, 3, 6, 9" },
            { id: "c", text: "9, 3, 6, 1" },
            { id: "d", text: "6, 9, 1, 3" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Descending order goes from largest to smallest: 9 -> 6 -> 3 -> 1.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Zero (0) comes right before 1 and shows an empty basket with nothing inside.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Zero means nothing left, and on the number track 0 sits right before 1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct numeral and number-name matches:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "5 -> Five" },
            { id: "b", text: "8 -> Eight" },
            { id: "c", text: "0 -> Zero" },
            { id: "d", text: "7 -> Six" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "5 is Five, 8 is Eight, and 0 is Zero. 7 is Seven, not Six.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Making 10 (Numbers 10 to 20)",
      description:
        "Ch. 4 — Grouping 10 ones into 1 ten, counting and building numbers from 10 to 20, number names, and comparing teen numbers.",
      htmlContent: `
        <h2>1. Learning Objectives & The Magic Bundle of 10</h2>
        <p>When we have 9 mangoes and add 1 more, we get <strong>10</strong>! Instead of counting huge piles one by one, tying <strong>10 sticks into 1 bundle (1 Ten)</strong> makes counting super fast and easy. In Chapter 4, we explore <strong>10 to 20</strong> using Tens and Ones!</p>
        <ul>
          <li>Understand that <span class="note-formula">10 Ones = 1 Ten</span>.</li>
          <li>Read, write, and break down numbers <strong>11 to 20</strong> as <span class="note-formula">10 + ones</span>.</li>
          <li>Compare numbers up to 20 and find before, after, and between numbers.</li>
        </ul>

        <h2>2. Building 10 to 20 Using Tens & Ones</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Bundle Rule</span>
          <p>Tie 10 loose sticks together with a rubber band &rarr; that is <strong>1 Ten</strong>!<br/>
          Add extra loose sticks (Ones) next to the bundle:</p>
          <ul>
            <li><span class="note-formula">10 + 1 = 11</span> (1 Ten and 1 One)</li>
            <li><span class="note-formula">10 + 5 = 15</span> (1 Ten and 5 Ones)</li>
            <li><span class="note-formula">10 + 10 = 20</span> (2 Tens and 0 Ones)</li>
          </ul>
        </div>

        <h2>3. Complete Chart of Numbers 10 to 20</h2>
        <table>
          <thead>
            <tr>
              <th>Number</th>
              <th>Number Name</th>
              <th>Tens + Ones</th>
              <th>Expanded Form</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="note-formula">10</span></td><td>Ten</td><td>1 Ten + 0 Ones</td><td>10 + 0</td></tr>
            <tr><td><span class="note-formula">11</span></td><td>Eleven</td><td>1 Ten + 1 One</td><td>10 + 1</td></tr>
            <tr><td><span class="note-formula">12</span></td><td>Twelve</td><td>1 Ten + 2 Ones</td><td>10 + 2</td></tr>
            <tr><td><span class="note-formula">13</span></td><td>Thirteen</td><td>1 Ten + 3 Ones</td><td>10 + 3</td></tr>
            <tr><td><span class="note-formula">14</span></td><td>Fourteen</td><td>1 Ten + 4 Ones</td><td>10 + 4</td></tr>
            <tr><td><span class="note-formula">15</span></td><td>Fifteen</td><td>1 Ten + 5 Ones</td><td>10 + 5</td></tr>
            <tr><td><span class="note-formula">16</span></td><td>Sixteen</td><td>1 Ten + 6 Ones</td><td>10 + 6</td></tr>
            <tr><td><span class="note-formula">17</span></td><td>Seventeen</td><td>1 Ten + 7 Ones</td><td>10 + 7</td></tr>
            <tr><td><span class="note-formula">18</span></td><td>Eighteen</td><td>1 Ten + 8 Ones</td><td>10 + 8</td></tr>
            <tr><td><span class="note-formula">19</span></td><td>Nineteen</td><td>1 Ten + 9 Ones</td><td>10 + 9</td></tr>
            <tr><td><span class="note-formula">20</span></td><td>Twenty</td><td>2 Tens + 0 Ones</td><td>10 + 10</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Counting Bundles &amp; Loose Sticks</span>
          <p><strong>Problem:</strong> Kabir has <strong>1 bundle of 10 pencils</strong> and <strong>4 loose pencils</strong>. How many pencils does he have altogether?</p>
          <p><strong>Solution:</strong> 1 bundle of 10 = 10. Add 4 loose pencils: <span class="note-formula">10 + 4 = 14</span> pencils (Fourteen).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Making Pairs to Sum to 10</span>
          <p><strong>Problem:</strong> Fill in the missing partner to make 10:<br/>
          (a) <span class="note-formula">6 + __ = 10</span> &nbsp;&nbsp; (b) <span class="note-formula">3 + __ = 10</span> &nbsp;&nbsp; (c) <span class="note-formula">8 + __ = 10</span></p>
          <p><strong>Solution:</strong><br/>
          (a) 6 + <strong>4</strong> = 10<br/>
          (b) 3 + <strong>7</strong> = 10<br/>
          (c) 8 + <strong>2</strong> = 10</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Finding the Number Between</span>
          <p><strong>Problem:</strong> Which number lies right between <strong>17</strong> and <strong>19</strong>? Write its Tens and Ones.</p>
          <p><strong>Solution:</strong> Counting: 17, <strong>18</strong>, 19. The number is <strong>18</strong> (1 Ten and 8 Ones).</p>
        </div>

        <h2>5. Common Mistakes & Spell Check</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <ul>
            <li>Do not mix up <strong>12 (Twelve)</strong> and <strong>20 (Twenty)</strong>! In 12, there is 1 Ten; in 20, there are 2 Tens.</li>
            <li>Notice the spellings: <strong>Eleven, Twelve, Thirteen, Fifteen, Twenty</strong>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Making 10 — Ten-Friends Pairs Sheet",
          description: "All number pairs that add up to 10 (Number Bonds of 10).",
          htmlContent: `
            <h2>Magic Partners That Make 10</h2>
            <ul>
              <li><span class="note-formula">1 + 9 = 10</span> and <span class="note-formula">9 + 1 = 10</span></li>
              <li><span class="note-formula">2 + 8 = 10</span> and <span class="note-formula">8 + 2 = 10</span></li>
              <li><span class="note-formula">3 + 7 = 10</span> and <span class="note-formula">7 + 3 = 10</span></li>
              <li><span class="note-formula">4 + 6 = 10</span> and <span class="note-formula">6 + 4 = 10</span></li>
              <li><span class="note-formula">5 + 5 = 10</span></li>
              <li><span class="note-formula">10 + 0 = 10</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "How many tens and ones make the number 16?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 Tens and 1 One" },
            { id: "b", text: "1 Ten and 6 Ones" },
            { id: "c", text: "1 Ten and 5 Ones" },
            { id: "d", text: "2 Tens and 6 Ones" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "16 = 10 + 6, which is 1 Ten and 6 Ones.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which number comes right after 19?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18" },
            { id: "b", text: "10" },
            { id: "c", text: "20" },
            { id: "d", text: "21" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When you add 1 to 19, the 9 ones + 1 one make another Ten, giving 2 Tens = 20.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "7 + 3 makes 10.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Counting 3 steps forward from 7 gives 8, 9, 10. So 7 + 3 = 10.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL pairs of numbers that add up to 10:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "5 + 5" },
            { id: "b", text: "4 + 6" },
            { id: "c", text: "8 + 3" },
            { id: "d", text: "9 + 1" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "5+5 = 10, 4+6 = 10, and 9+1 = 10. 8+3 equals 11, not 10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Kabir has 1 bundle of 10 pencils and 4 loose pencils. How many pencils does he have altogether?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14" },
            { id: "b", text: "41" },
            { id: "c", text: "10" },
            { id: "d", text: "15" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "1 bundle of 10 (1 Ten) + 4 loose pencils (4 Ones) = 10 + 4 = 14 (Fourteen).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which number lies right BETWEEN 17 and 19?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18 (Eighteen)" },
            { id: "b", text: "16 (Sixteen)" },
            { id: "c", text: "20 (Twenty)" },
            { id: "d", text: "15 (Fifteen)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Counting forward: 17, 18, 19. So 18 (1 Ten and 8 Ones) is right between 17 and 19.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Ananya has 12 beads and wants to make 20 beads. How many MORE beads does she need?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "10" },
            { id: "c", text: "6" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "12 already has 1 Ten and 2 Ones. To reach 20 (2 Tens), the 2 Ones need 8 more Ones because 2 + 8 = 10, and 12 + 8 = 20!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "10 loose sticks tied together with a rubber band make 1 Ten.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Grouping 10 Ones into 1 bundle of 1 Ten makes counting numbers from 10 to 20 fast and clear.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct expanded forms for teen numbers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "13 = 10 + 3 (1 Ten + 3 Ones)" },
            { id: "b", text: "19 = 10 + 9 (1 Ten + 9 Ones)" },
            { id: "c", text: "20 = 10 + 10 (2 Tens + 0 Ones)" },
            { id: "d", text: "15 = 50 + 1 (5 Tens + 1 One)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "13 = 10+3, 19 = 10+9, and 20 = 10+10. 15 is 1 Ten + 5 Ones (10 + 5), not 50 + 1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "How Many? (Addition & Subtraction)",
      description:
        "Ch. 5 — Understanding addition as putting together (+) and subtraction as taking away (-) for single-digit numbers up to 9.",
      htmlContent: `
        <h2>1. Learning Objectives & Combining or Taking Away</h2>
        <p>Every day we add toys to our box or share biscuits with friends! <strong>Addition</strong> (<span class="note-formula">+</span>) means joining groups together to find the total. <strong>Subtraction</strong> (<span class="note-formula">-</span>) means taking away some items to find how many are left.</p>
        <ul>
          <li>Recognise keywords for <strong>Addition</strong> (<em>total, altogether, join, more</em>) and <strong>Subtraction</strong> (<em>left, take away, fly away, broken</em>).</li>
          <li>Add and subtract fluently up to 9 using fingers, dots, or a number track.</li>
          <li>Know the magical <strong>Zero Rule</strong> for + and -.</li>
        </ul>

        <h2>2. Addition (+) vs Subtraction (-) Guide</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Big Symbols in Maths</span>
          <ul>
            <li><strong>Plus (<span class="note-formula">+</span>):</strong> Count <em>forward</em>! Example: <span class="note-formula">4 + 3</span> &rarr; Start at 4, hop 3 steps forward (5, 6, 7) = <strong>7</strong>.</li>
            <li><strong>Minus (<span class="note-formula">-</span>):</strong> Count <em>backward</em> or cross out! Example: <span class="note-formula">8 - 3</span> &rarr; Start at 8, hop 3 steps back (7, 6, 5) = <strong>5</strong>.</li>
            <li><strong>Equals (<span class="note-formula">=</span>):</strong> Means "is the same as".</li>
          </ul>
        </div>

        <h2>3. Number Rules & Clue Words Table</h2>
        <table>
          <thead>
            <tr>
              <th>Operation</th>
              <th>Story Clue Words</th>
              <th>Zero Rule</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Addition (+)</strong></td>
              <td>altogether, in all, total, joined, bought more</td>
              <td><span class="note-formula">5 + 0 = 5</span></td>
              <td>3 red balloons + 4 blue balloons = <strong>7</strong></td>
            </tr>
            <tr>
              <td><strong>Subtraction (-)</strong></td>
              <td>left, remained, flew away, ate, gave away</td>
              <td><span class="note-formula">5 - 0 = 5</span> and <span class="note-formula">5 - 5 = 0</span></td>
              <td>6 birds - 2 flew away = <strong>4</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Word &amp; Picture Sums</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Putting Together (Addition)</span>
          <p><strong>Problem:</strong> Riya has <strong>4</strong> red marbles and <strong>5</strong> green marbles. How many marbles does she have altogether?</p>
          <p><strong>Solution:</strong><br/>
          &bull; Red marbles = 4<br/>
          &bull; Green marbles = 5<br/>
          &bull; Total = <span class="note-formula">4 + 5 = 9</span> marbles.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Taking Away (Subtraction)</span>
          <p><strong>Problem:</strong> There are <strong>8</strong> laddoos on a plate. Raju eats <strong>3</strong> laddoos. How many laddoos are left on the plate?</p>
          <p><strong>Solution:</strong><br/>
          &bull; Start with 8 laddoos.<br/>
          &bull; Cross out 3 laddoos eaten: <span class="note-formula">8 - 3 = 5</span> laddoos are left.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Order Does Not Change Addition!</span>
          <p><strong>Problem:</strong> What is <span class="note-formula">2 + 6</span> and what is <span class="note-formula">6 + 2</span>?</p>
          <p><strong>Solution:</strong> Both equal <strong>8</strong>! Tip: Always keep the <strong>bigger number (6)</strong> in your mind and count forward 2 steps (7, 8)—it is much faster!</p>
        </div>

        <h2>5. Common Mistakes & Quick Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Mistakes!</span>
          <ul>
            <li>Never confuse <span class="note-formula">+</span> (plus) with <span class="note-formula">-</span> (minus). Look at the sign carefully before solving!</li>
            <li>When subtracting, always put the <strong>bigger number first</strong>: write <span class="note-formula">7 - 3</span>, not <span class="note-formula">3 - 7</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Rohan has 3 pencils and his sister gives him 4 more pencils. How many pencils does he have in all?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "6" },
            { id: "c", text: "7" },
            { id: "d", text: "8" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adding 3 + 4 gives 7 pencils altogether.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "There are 9 butterflies on a flower bush. 4 butterflies fly away. How many are left?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "5" },
            { id: "c", text: "6" },
            { id: "d", text: "13" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Taking away 4 from 9 leaves 9 - 4 = 5 butterflies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When you add 0 to any number, the answer stays the same.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "0 means nothing is added, so for example 6 + 0 = 6.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL number sentences that equal 8:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "5 + 3" },
            { id: "b", text: "9 - 1" },
            { id: "c", text: "4 + 4" },
            { id: "d", text: "7 + 2" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "5+3 = 8, 9-1 = 8, and 4+4 = 8. 7+2 equals 9.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "There are 8 laddoos on a plate. Raju eats 3 laddoos. How many laddoos are left on the plate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "6" },
            { id: "c", text: "4" },
            { id: "d", text: "11" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Start with 8 laddoos and take away 3 eaten: 8 - 3 = 5 laddoos left.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which clue word in a word problem usually tells us to ADD (+)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Altogether" },
            { id: "b", text: "Flew away" },
            { id: "c", text: "Broken" },
            { id: "d", text: "Left" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Words like 'altogether', 'in all', 'total', and 'joined' tell us to add; 'left' and 'flew away' tell us to subtract.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Meera had 9 stickers. She gave 2 stickers to Riya and 3 stickers to Kabir. How many stickers does Meera have left?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "5" },
            { id: "c", text: "6" },
            { id: "d", text: "7" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "First add how many she gave away: 2 + 3 = 5 stickers. Then subtract from 9: 9 - 5 = 4 stickers left!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Adding 2 + 6 gives the exact same answer as adding 6 + 2.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Both 2 + 6 and 6 + 2 equal 8—changing the order does not change the sum in addition!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL number sentences that equal 5:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "9 - 4" },
            { id: "b", text: "2 + 3" },
            { id: "c", text: "5 - 0" },
            { id: "d", text: "8 - 2" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "9 - 4 = 5, 2 + 3 = 5, and 5 - 0 = 5. Meanwhile 8 - 2 = 6.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Vegetable Farm (Addition & Subtraction up to 20)",
      description:
        "Ch. 6 — Adding and subtracting numbers up to 20 using the make-10 strategy, number strips, and vegetable farm word problems.",
      htmlContent: `
        <h2>1. Learning Objectives & At the Vegetable Farm</h2>
        <p>Welcome to the sunny <strong>Vegetable Farm</strong>! Farmers count baskets of tomatoes, carrots, brinjals, and pumpkins up to <strong>20</strong>. Today we learn super-smart tricks to add and subtract numbers up to 20 quickly in our heads!</p>
        <ul>
          <li>Add two 1-digit numbers whose sum is between 10 and 20 (like <span class="note-formula">8 + 5</span>).</li>
          <li>Add a 2-digit teen number and a 1-digit number (like <span class="note-formula">12 + 4</span>).</li>
          <li>Subtract from teen numbers up to 20 (like <span class="note-formula">16 - 5</span> and <span class="note-formula">13 - 6</span>).</li>
        </ul>

        <h2>2. Two Clever Mental Strategies</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Strategy 1: Make a 10 First!</span>
          <p>To solve <span class="note-formula">8 + 5</span>:</p>
          <ol>
            <li>Ask: <em>What does 8 need to become 10?</em> It needs <strong>2</strong>!</li>
            <li>Break 5 into <span class="note-formula">2 + 3</span>.</li>
            <li>Now <span class="note-formula">(8 + 2) + 3 = 10 + 3 = 13</span>!</li>
          </ol>
        </div>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Strategy 2: Add or Subtract the Ones!</span>
          <p>To solve <span class="note-formula">12 + 5</span> or <span class="note-formula">17 - 4</span>:</p>
          <ul>
            <li>For <span class="note-formula">12 + 5</span>: Keep the 1 Ten (10), add the ones (<span class="note-formula">2 + 5 = 7</span>) &rarr; <span class="note-formula">10 + 7 = 17</span>.</li>
            <li>For <span class="note-formula">17 - 4</span>: Keep the 1 Ten (10), subtract the ones (<span class="note-formula">7 - 4 = 3</span>) &rarr; <span class="note-formula">10 + 3 = 13</span>.</li>
          </ul>
        </div>

        <h2>3. Quick Reference Table (Up to 20)</h2>
        <table>
          <thead>
            <tr>
              <th>Type of Sum</th>
              <th>Example</th>
              <th>Fast Step</th>
              <th>Answer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Doubles</td>
              <td><span class="note-formula">7 + 7</span></td>
              <td>Double of 7</td>
              <td><strong>14</strong></td>
            </tr>
            <tr>
              <td>Make-10 Bridge</td>
              <td><span class="note-formula">9 + 6</span></td>
              <td>(9 + 1) + 5 = 10 + 5</td>
              <td><strong>15</strong></td>
            </tr>
            <tr>
              <td>Teen + Ones</td>
              <td><span class="note-formula">13 + 5</span></td>
              <td>10 + (3 + 5) = 10 + 8</td>
              <td><strong>18</strong></td>
            </tr>
            <tr>
              <td>Teen - Ones</td>
              <td><span class="note-formula">18 - 6</span></td>
              <td>10 + (8 - 6) = 10 + 2</td>
              <td><strong>12</strong></td>
            </tr>
            <tr>
              <td>Cross-10 Subtraction</td>
              <td><span class="note-formula">14 - 6</span></td>
              <td>14 - 4 = 10, then 10 - 2</td>
              <td><strong>8</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Vegetable Farm Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Counting Carrots &amp; Tomatoes</span>
          <p><strong>Problem:</strong> Farmer Asha picked <strong>9</strong> red tomatoes in the morning and <strong>7</strong> more in the evening. How many tomatoes did she pick in total?</p>
          <p><strong>Solution:</strong> Using Make-10: <span class="note-formula">9 + 7 = (9 + 1) + 6 = 10 + 6 = 16</span> tomatoes.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Selling Pumpkins</span>
          <p><strong>Problem:</strong> There were <strong>19</strong> pumpkins in the cart. A shopkeeper bought <strong>7</strong> pumpkins. How many pumpkins remain in the cart?</p>
          <p><strong>Solution:</strong> Subtract the ones: <span class="note-formula">19 - 7 = 10 + (9 - 7) = 10 + 2 = 12</span> pumpkins.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Crossing 10 Backward</span>
          <p><strong>Problem:</strong> Out of <strong>15</strong> brinjals in a basket, <strong>8</strong> were used for cooking. How many brinjals are left?</p>
          <p><strong>Solution:</strong> Take away 5 to reach 10 (<span class="note-formula">15 - 5 = 10</span>), then take away 3 more (<span class="note-formula">10 - 3 = 7</span>). So <span class="note-formula">15 - 8 = 7</span> brinjals.</p>
        </div>

        <h2>5. Common Mistakes & Check-Your-Work Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Smart Check!</span>
          <ul>
            <li>You can check any subtraction using addition! For <span class="note-formula">15 - 8 = 7</span>, check: does <span class="note-formula">7 + 8 = 15</span>? Yes!</li>
            <li>Do not subtract the smaller ones digit from the bigger one backward! In <span class="note-formula">14 - 6</span>, you cannot do 6 - 4; use counting back or cross-10 instead.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is 9 + 6?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13" },
            { id: "b", text: "14" },
            { id: "c", text: "15" },
            { id: "d", text: "16" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Make 10 first: 9 + 1 = 10, and 5 left over makes 10 + 5 = 15.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A farmer had 18 carrots and sold 5 of them. How many carrots are left?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12" },
            { id: "b", text: "13" },
            { id: "c", text: "14" },
            { id: "d", text: "23" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "18 - 5: subtract the ones (8 - 5 = 3), keeping 1 Ten -> 13 carrots.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "12 + 8 equals 20.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In 12 + 8, the ones 2 + 8 make 10, plus the 10 already in 12 gives 20.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL expressions that give the answer 14:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "7 + 7" },
            { id: "b", text: "18 - 4" },
            { id: "c", text: "10 + 4" },
            { id: "d", text: "9 + 6" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "7+7 = 14, 18-4 = 14, and 10+4 = 14. 9+6 = 15.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Farmer Asha picked 9 red tomatoes in the morning and 7 more in the evening. How many tomatoes did she pick in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "16" },
            { id: "b", text: "15" },
            { id: "c", text: "17" },
            { id: "d", text: "14" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Use the Make-10 trick: 9 + 7 = (9 + 1) + 6 = 10 + 6 = 16 tomatoes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Out of 15 brinjals in a farm basket, 8 were used for cooking. How many brinjals remain?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7" },
            { id: "b", text: "8" },
            { id: "c", text: "6" },
            { id: "d", text: "9" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Cross 10 backward: 15 - 5 = 10, then take away 3 more -> 10 - 3 = 7 brinjals left.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "There were 19 pumpkins on a cart. A shopkeeper bought 6 pumpkins, and then the farmer placed 4 fresh pumpkins on the cart. How many pumpkins are on the cart now?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "17" },
            { id: "b", text: "13" },
            { id: "c", text: "15" },
            { id: "d", text: "18" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "First subtract 6 sold: 19 - 6 = 13 pumpkins. Then add 4 fresh pumpkins: 13 + 4 = 17 pumpkins!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Using the Make-10 trick, 8 + 5 is the same as (8 + 2) + 3, which equals 13.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Breaking 5 into 2 + 3 lets 8 + 2 make 10, and 10 + 3 = 13.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sums or differences that equal 12:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "6 + 6" },
            { id: "b", text: "18 - 6" },
            { id: "c", text: "7 + 5" },
            { id: "d", text: "19 - 5" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "6 + 6 = 12, 18 - 6 = 12, and 7 + 5 = 12. Meanwhile 19 - 5 = 14.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Lina's Family (Measurement)",
      description:
        "Ch. 7 — Comparing length (tall/short, long/short), weight (heavy/light), capacity (more/less), and measuring with handspans and footsteps.",
      htmlContent: `
        <h2>1. Learning Objectives & Meet Lina's Family</h2>
        <p>In <strong>Lina's Family</strong>, everyone stands side by side—Dadaji, Mummy, Papa, Lina, and her baby brother! Some are <strong>tall</strong>, some are <strong>short</strong>; a watermelon is <strong>heavy</strong>, while a feather is <strong>light</strong>. Let's learn how we compare and measure things around us!</p>
        <ul>
          <li>Compare heights and lengths: <strong>tall / short</strong>, <strong>long / short</strong>, <strong>thick / thin</strong>.</li>
          <li>Compare weights: <strong>heavy / light</strong>; and capacities: <strong>holds more / holds less</strong>.</li>
          <li>Measure lengths using body parts: <strong>finger width</strong>, <strong>handspan</strong>, <strong>cubit</strong>, and <strong>footspan (pace)</strong>.</li>
        </ul>

        <h2>2. Body Parts as Non-Standard Units of Length</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Measuring Without a Ruler!</span>
          <ul>
            <li><strong>Handspan:</strong> Distance from the tip of your thumb to the tip of your little finger when stretched open. Great for measuring a desk or book!</li>
            <li><strong>Cubit:</strong> Length from your elbow to the tip of your middle finger.</li>
            <li><strong>Footspan / Pace:</strong> Length of your foot or one walking step. Great for measuring your classroom floor!</li>
          </ul>
        </div>

        <h2>3. Measurement Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Comparing Words</th>
              <th>Example Pair</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Height / Length</strong></td>
              <td>Tall / Short, Long / Short</td>
              <td>Giraffe is <strong>taller</strong> than a deer; Train is <strong>longer</strong> than a car.</td>
            </tr>
            <tr>
              <td><strong>Thickness</strong></td>
              <td>Thick / Thin</td>
              <td>A dictionary is <strong>thicker</strong> than a thin sheet of paper.</td>
            </tr>
            <tr>
              <td><strong>Weight</strong></td>
              <td>Heavy / Light</td>
              <td>A pumpkin is <strong>heavier</strong> than a lemon.</td>
            </tr>
            <tr>
              <td><strong>Capacity (Holding water)</strong></td>
              <td>Holds more / Holds less</td>
              <td>A bucket holds <strong>more</strong> water than a small cup.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Measuring a Table with Handspans</span>
          <p><strong>Problem:</strong> Lina measures her study table and finds it is <strong>6 handspans</strong> long. Her father measures the same table and gets <strong>4 handspans</strong>. Why are the numbers different?</p>
          <p><strong>Solution:</strong> Because Lina's handspan is <strong>smaller</strong> than her father's bigger handspan, so it takes more of Lina's handspans to cover the same table!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Heavy vs Light on a Seesaw</span>
          <p><strong>Problem:</strong> An elephant and a rabbit sit on opposite ends of a seesaw. Which side goes <strong>down</strong> and why?</p>
          <p><strong>Solution:</strong> The <strong>elephant's side goes down</strong> because the elephant is much <strong>heavier</strong> than the light rabbit.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Filling a Bucket with Mugs</span>
          <p><strong>Problem:</strong> Bucket A fills up with <strong>12 mugs</strong> of water, and Bucket B fills up with <strong>8 mugs</strong> of water. Which bucket is bigger (has more capacity)?</p>
          <p><strong>Solution:</strong> <strong>Bucket A</strong> is bigger because it holds 12 mugs, which is more than 8 mugs.</p>
        </div>

        <h2>5. Common Mistakes & Quick Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Big vs Heavy — Be Careful!</span>
          <ul>
            <li>Something <em>big</em> is not always heavy! A huge inflated balloon is bigger than a small stone, yet the <strong>stone is heavier</strong>.</li>
            <li>When comparing heights, always start from the <strong>same flat baseline</strong> (ground level)!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which body unit is measured from the tip of your thumb to the tip of your little finger on a stretched hand?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Footspan" },
            { id: "b", text: "Handspan" },
            { id: "c", text: "Pace" },
            { id: "d", text: "Finger nail" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A handspan is the stretch between the thumb tip and the little finger tip.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which vessel can hold the MOST water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A teaspoon" },
            { id: "b", text: "A teacup" },
            { id: "c", text: "A water bottle" },
            { id: "d", text: "A big bathing bucket" },
          ],
          correctAnswers: ["d"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A big bathing bucket has the largest size and capacity, so it holds the most water.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A big air-filled balloon is heavier than a small iron key.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Even though the balloon looks bigger, it is filled with light air, so the iron key is heavier.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct comparison statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A giraffe is taller than a cat." },
            { id: "b", text: "A watermelon is heavier than a grape." },
            { id: "c", text: "A pencil is longer than a train." },
            { id: "d", text: "A tree trunk is thicker than a blade of grass." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A giraffe is taller than a cat, a watermelon is heavier than a grape, and a tree trunk is thicker than grass. A train is much longer than a pencil.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which body unit is measured from your elbow to the tip of your middle finger?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cubit" },
            { id: "b", text: "Handspan" },
            { id: "c", text: "Footspan" },
            { id: "d", text: "Finger width" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A cubit is the length from the elbow to the tip of the middle finger.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If an elephant and a tiny rabbit sit on opposite ends of a seesaw, which side will go DOWN?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The elephant's side, because the elephant is much heavier" },
            { id: "b", text: "The rabbit's side, because the rabbit has long ears" },
            { id: "c", text: "Neither side will move" },
            { id: "d", text: "Both sides will go up into the air" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "On a seesaw, the heavier side always goes down and pushes the lighter side up!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Lina measured her study table and found it was 6 handspans long. Her father measured the EXACT same table and got 4 handspans. Why did they get different numbers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Father's handspan is bigger than Lina's, so fewer of his handspans are needed" },
            { id: "b", text: "The table shrank while Father measured it" },
            { id: "c", text: "Lina forgot how to count past 4" },
            { id: "d", text: "Handspans are always bigger for children than adults" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Body units vary from person to person! Since Father's hand is larger, it covers the table in fewer handspans (4 instead of 6).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A thick storybook dictionary is heavier and thicker than a single sheet of paper.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! A dictionary has hundreds of pages, making it both thicker and heavier than one thin sheet.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL body parts that we can use as non-standard units to measure length:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Handspan" },
            { id: "b", text: "Footspan (pace)" },
            { id: "c", text: "Cubit" },
            { id: "d", text: "Eyelash" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Handspan, footspan (pace), cubit, and finger width are common body-part units of length; an eyelash is not used for measuring.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fun with Numbers (Numbers 21 to 99)",
      description:
        "Ch. 8 — Counting in tens and ones up to 99, place value, expanded form, before/after/between, and comparing 2-digit numbers.",
      htmlContent: `
        <h2>1. Learning Objectives & Counting Beyond 20</h2>
        <p>Once we know how to tie 10 sticks into <strong>1 Ten</strong>, counting big numbers like 35, 64, or 99 becomes a breeze! In <strong>Fun with Numbers</strong>, we build all two-digit numbers from <strong>21 to 99</strong> using bundles of tens and loose ones.</p>
        <ul>
          <li>Count by <strong>tens</strong>: 10, 20, 30, 40, 50, 60, 70, 80, 90.</li>
          <li>Break any 2-digit number into <strong>Tens + Ones</strong>.</li>
          <li>Compare two 2-digit numbers to find which is <strong>bigger</strong> or <strong>smaller</strong>.</li>
        </ul>

        <h2>2. Counting by Tens & Place Value Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Tens Digit & Ones Digit</span>
          <p>In any two-digit number like <span class="note-formula">47</span>:</p>
          <ul>
            <li>The <strong>left digit (4)</strong> is in the <strong>Tens place</strong> = 4 bundles of 10 = <strong>40</strong>.</li>
            <li>The <strong>right digit (7)</strong> is in the <strong>Ones place</strong> = 7 loose sticks = <strong>7</strong>.</li>
            <li>So <span class="note-formula">47 = 4 Tens + 7 Ones = 40 + 7</span> (Forty-seven).</li>
          </ul>
        </div>

        <h2>3. Tens Family Chart (20 to 99)</h2>
        <table>
          <thead>
            <tr>
              <th>Bundles of 10</th>
              <th>Number</th>
              <th>Number Name</th>
              <th>Sample 2-Digit Number</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>2 Tens</td><td><span class="note-formula">20</span></td><td>Twenty</td><td>24 = 20 + 4 (Twenty-four)</td></tr>
            <tr><td>3 Tens</td><td><span class="note-formula">30</span></td><td>Thirty</td><td>38 = 30 + 8 (Thirty-eight)</td></tr>
            <tr><td>4 Tens</td><td><span class="note-formula">40</span></td><td>Forty</td><td>45 = 40 + 5 (Forty-five)</td></tr>
            <tr><td>5 Tens</td><td><span class="note-formula">50</span></td><td>Fifty</td><td>52 = 50 + 2 (Fifty-two)</td></tr>
            <tr><td>6 Tens</td><td><span class="note-formula">60</span></td><td>Sixty</td><td>69 = 60 + 9 (Sixty-nine)</td></tr>
            <tr><td>7 Tens</td><td><span class="note-formula">70</span></td><td>Seventy</td><td>73 = 70 + 3 (Seventy-three)</td></tr>
            <tr><td>8 Tens</td><td><span class="note-formula">80</span></td><td>Eighty</td><td>81 = 80 + 1 (Eighty-one)</td></tr>
            <tr><td>9 Tens</td><td><span class="note-formula">90</span></td><td>Ninety</td><td>99 = 90 + 9 (Biggest 2-digit!)</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Bundles and Loose Beads</span>
          <p><strong>Problem:</strong> Mala makes necklaces of 10 beads each. She has <strong>5 full necklaces</strong> and <strong>6 extra beads</strong>. How many beads are there in all?</p>
          <p><strong>Solution:</strong> 5 necklaces of 10 = 50 beads. Add 6 extra beads: <span class="note-formula">50 + 6 = 56</span> beads (Fifty-six).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Comparing Two 2-Digit Numbers</span>
          <p><strong>Problem:</strong> Which is bigger: <strong>63</strong> or <strong>59</strong>?</p>
          <p><strong>Solution:</strong> Always check the <strong>Tens digit</strong> first!<br/>
          &bull; 63 has <strong>6 Tens</strong> (60).<br/>
          &bull; 59 has <strong>5 Tens</strong> (50).<br/>
          Since 6 Tens &gt; 5 Tens, <strong>63 is bigger than 59</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — When Tens Are Equal</span>
          <p><strong>Problem:</strong> Which is smaller: <strong>74</strong> or <strong>79</strong>?</p>
          <p><strong>Solution:</strong> Both have 7 Tens. So check the <strong>Ones digit</strong>: 4 is smaller than 9. Therefore, <strong>74 is smaller than 79</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Spell Check</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for Digit Swapping!</span>
          <ul>
            <li><strong>35</strong> (3 Tens, 5 Ones) and <strong>53</strong> (5 Tens, 3 Ones) are very different numbers!</li>
            <li>Note the spelling of <strong>Forty</strong> (no 'u' in forty!).</li>
            <li>What comes after 99? Adding 1 to 99 makes <strong>100 (One Hundred)</strong>!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Fun with Numbers — 21 to 99 Quick Revision Card",
          description: "Quick rules for Tens/Ones expanded form and comparing 2-digit numbers.",
          htmlContent: `
            <h2>2-Digit Number Tricks</h2>
            <ul>
              <li><strong>Smallest 2-digit number:</strong> <span class="note-formula">10</span> | <strong>Biggest 2-digit number:</strong> <span class="note-formula">99</span></li>
              <li><strong>Expanded Form:</strong> <span class="note-formula">84 = 80 + 4</span> (8 Tens + 4 Ones)</li>
              <li><strong>Compare Rule:</strong> Compare <strong>Tens</strong> first; if Tens match, compare <strong>Ones</strong>!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What number is made by 6 Tens and 4 Ones?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "46" },
            { id: "b", text: "64" },
            { id: "c", text: "60" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "6 Tens = 60 and 4 Ones = 4. Together 60 + 4 = 64.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which is the BIGGEST 2-digit number?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "90" },
            { id: "b", text: "89" },
            { id: "c", text: "99" },
            { id: "d", text: "100" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "99 is the biggest 2-digit number because the next number, 100, has 3 digits.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "59 is greater than 63 because 9 is greater than 3.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "We always check the Tens place first: 63 has 6 Tens while 59 has only 5 Tens, so 63 is greater.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL numbers that have 7 in the Tens place:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "72" },
            { id: "b", text: "27" },
            { id: "c", text: "78" },
            { id: "d", text: "70" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "72, 78, and 70 all have 7 in the Tens (left) place. In 27, 7 is in the Ones place.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Mala makes necklaces of 10 beads each. She has 5 full necklaces and 6 extra loose beads. How many beads does she have altogether?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "56" },
            { id: "b", text: "65" },
            { id: "c", text: "11" },
            { id: "d", text: "50" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "5 necklaces of 10 = 50 beads, plus 6 extra beads = 50 + 6 = 56 (Fifty-six).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which number is SMALLER: 74 or 79?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "74" },
            { id: "b", text: "79" },
            { id: "c", text: "Both are equal" },
            { id: "d", text: "Cannot be compared" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Both numbers have 7 Tens, so we compare the Ones digit: 4 is smaller than 9, so 74 is smaller than 79.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "I am a 2-digit number. My Tens digit is 8, and my Ones digit is 3 less than my Tens digit. Who am I?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "85" },
            { id: "b", text: "58" },
            { id: "c", text: "83" },
            { id: "d", text: "89" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Tens digit = 8. Ones digit = 8 - 3 = 5. Putting 8 Tens and 5 Ones together gives 85!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The expanded form of 47 is 40 + 7 (4 Tens and 7 Ones).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! In 47, the 4 in the Tens place stands for 40 and the 7 in the Ones place stands for 7.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL numbers that lie BETWEEN 38 and 45:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "40" },
            { id: "b", text: "42" },
            { id: "c", text: "44" },
            { id: "d", text: "51" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "40, 42, and 44 are greater than 38 and less than 45. 51 is greater than 45.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Utsav (Patterns)",
      description:
        "Ch. 9 — Discovering repeating and growing patterns in festivals (torans, rangoli, clothes), shapes, colours, letters, and numbers.",
      htmlContent: `
        <h2>1. Learning Objectives & Festival Utsav Patterns</h2>
        <p>During festivals (<em>Utsav</em>), we decorate our doors with marigold-and-mango-leaf <strong>torans</strong>, draw colourful <strong>rangolis</strong>, and wear patterned clothes! Notice how things repeat in a neat, predictable order—that order is called a <strong>pattern</strong>.</p>
        <ul>
          <li>Spot the repeating unit (rule) in shape, colour, and sound patterns.</li>
          <li>Extend repeating patterns (<span class="note-formula">ABAB</span>, <span class="note-formula">AAB</span>, <span class="note-formula">ABC</span>) and growing patterns.</li>
          <li>Complete simple <strong>number patterns</strong> (skip counting by 2s, 5s, and 10s).</li>
        </ul>

        <h2>2. How to Crack Any Pattern</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two-Step Pattern Secret</span>
          <ol>
            <li><strong>Look for what repeats or changes:</strong> Read the shapes/numbers aloud like a song! (e.g., <em>"Circle, Triangle, Circle, Triangle..."</em>)</li>
            <li><strong>Predict the next item:</strong> Follow the exact same rule to fill the blank.</li>
          </ol>
        </div>

        <h2>3. Types of Patterns Table</h2>
        <table>
          <thead>
            <tr>
              <th>Pattern Kind</th>
              <th>Example Sequence</th>
              <th>Rule</th>
              <th>What Comes Next?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ABAB Alternating</td>
              <td>&#9679; &#9650; &#9679; &#9650; &#9679; __</td>
              <td>Circle, then Triangle repeats</td>
              <td><strong>&#9650; (Triangle)</strong></td>
            </tr>
            <tr>
              <td>AAB Repeating</td>
              <td>Red, Red, Yellow, Red, Red, __</td>
              <td>2 Reds followed by 1 Yellow</td>
              <td><strong>Yellow</strong></td>
            </tr>
            <tr>
              <td>Growing Pattern</td>
              <td>1 star, 2 stars, 3 stars, __</td>
              <td>Add 1 more star each step</td>
              <td><strong>4 stars</strong></td>
            </tr>
            <tr>
              <td>Skip by 2s</td>
              <td><span class="note-formula">2, 4, 6, 8, __</span></td>
              <td>Add 2 each time (+2)</td>
              <td><strong>10</strong></td>
            </tr>
            <tr>
              <td>Skip by 10s</td>
              <td><span class="note-formula">10, 20, 30, 40, __</span></td>
              <td>Add 10 each time (+10)</td>
              <td><strong>50</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Pattern Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Festival Toran Pattern</span>
          <p><strong>Problem:</strong> A door toran has: <em>Mango leaf, Flower, Flower, Mango leaf, Flower, Flower, Mango leaf, __, __</em>. What are the next two items?</p>
          <p><strong>Solution:</strong> The group <strong>(Mango leaf, Flower, Flower)</strong> repeats! So after Mango leaf, the next two items are <strong>Flower, Flower</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Letter &amp; Number Pattern</span>
          <p><strong>Problem:</strong> Complete the sequence: <span class="note-formula">A1, B2, C3, D4, __, __</span>.</p>
          <p><strong>Solution:</strong> The letters go forward A, B, C, D, <strong>E, F</strong>, and the numbers go 1, 2, 3, 4, <strong>5, 6</strong>. Next two terms: <strong>E5, F6</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Backward Counting Pattern</span>
          <p><strong>Problem:</strong> Find the missing number: <span class="note-formula">20, 18, 16, 14, __, 10</span>.</p>
          <p><strong>Solution:</strong> The numbers go down by 2 each time (<span class="note-formula">-2</span>): <span class="note-formula">14 - 2 = 12</span>. Missing number is <strong>12</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Quick Check</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check Twice!</span>
          <ul>
            <li>Never guess from just the first two items—check at least <strong>3 or 4 terms</strong> to be sure of the pattern rule!</li>
            <li>For number patterns, check whether the numbers are getting <strong>bigger (+)</strong> or <strong>smaller (-)</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What comes next in the pattern: Star, Moon, Star, Moon, Star, ____?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Star" },
            { id: "b", text: "Moon" },
            { id: "c", text: "Sun" },
            { id: "d", text: "Cloud" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The pattern alternates Star, Moon, Star, Moon. After Star comes Moon.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the missing number in the pattern: 5, 10, 15, 20, ____, 30.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "21" },
            { id: "b", text: "22" },
            { id: "c", text: "25" },
            { id: "d", text: "28" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Each number increases by 5 (skip counting by 5s): 20 + 5 = 25.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the pattern 2, 4, 6, 8, 10, we add 2 each time to get the next number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "2+2=4, 4+2=6, 6+2=8, 8+2=10. The rule is +2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sequences that follow a regular pattern:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "10, 20, 30, 40, 50" },
            { id: "b", text: "A, B, A, B, A, B" },
            { id: "c", text: "3, 9, 4, 1, 7" },
            { id: "d", text: "1, 3, 5, 7, 9" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "(a) adds 10 each step, (b) alternates A and B, and (d) adds 2 each step. (c) has no regular rule.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A festival door toran has: Mango leaf, Flower, Flower, Mango leaf, Flower, Flower, Mango leaf, ____. What comes right next?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Flower" },
            { id: "b", text: "Mango leaf" },
            { id: "c", text: "Banana" },
            { id: "d", text: "Star" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The repeating unit is 'Mango leaf, Flower, Flower', so right after Mango leaf comes Flower!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the missing number in the backward counting pattern: 20, 18, 16, 14, ____, 10.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12" },
            { id: "b", text: "13" },
            { id: "c", text: "11" },
            { id: "d", text: "15" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The rule is subtract 2 each step: 20 -> 18 -> 16 -> 14 -> 12 -> 10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Complete the combined letter-and-number pattern: A1, B2, C3, D4, ____.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "E5" },
            { id: "b", text: "E4" },
            { id: "c", text: "F5" },
            { id: "d", text: "D5" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Letters go forward one step (A, B, C, D -> E) and numbers go forward by 1 (1, 2, 3, 4 -> 5), giving E5!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a growing pattern of stars (1 star, 2 stars, 3 stars, 4 stars), we add 1 more star at each step.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! A growing pattern increases step by step following a steady rule (+1 star each time).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL number patterns that skip-count by 10s:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "10, 20, 30, 40" },
            { id: "b", text: "50, 60, 70, 80" },
            { id: "c", text: "15, 25, 35, 45" },
            { id: "d", text: "2, 4, 6, 8" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "In 10, 20, 30, 40; 50, 60, 70, 80; and 15, 25, 35, 45, we add 10 each step. 2, 4, 6, 8 skip-counts by 2s.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "How Many Times? (Multiplication Readiness)",
      description:
        "Ch. 10 — Equal groups, skip counting, and repeated addition as joyful readiness for multiplication.",
      htmlContent: `
        <h2>1. Learning Objectives & Counting Equal Groups</h2>
        <p>Suppose there are <strong>4 bicycles</strong> parked outside, and each bicycle has <strong>2 wheels</strong>. Instead of counting 1, 2, 3, 4..., we can count in equal groups: <span class="note-formula">2 + 2 + 2 + 2 = 8</span>! This exciting idea of <strong>equal groups</strong> and <strong>repeated addition</strong> is how multiplication begins.</p>
        <ul>
          <li>Identify <strong>equal groups</strong> (every group has the exact same count).</li>
          <li>Write <strong>repeated addition</strong> sentences for equal groups.</li>
          <li>Practice skip counting by <strong>2s, 5s, and 10s</strong>.</li>
        </ul>

        <h2>2. Equal Groups & Repeated Addition Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How "Times" Works!</span>
          <p>Look at <strong>3 plates</strong>, with <strong>4 laddoos</strong> on each plate:</p>
          <ul>
            <li>Number of groups (plates) = <strong>3</strong></li>
            <li>Number in each group = <strong>4</strong></li>
            <li>Repeated addition: <span class="note-formula">4 + 4 + 4 = 12</span></li>
            <li>We read this as: <strong>3 times 4 is 12</strong> (<span class="note-formula">3 &times; 4 = 12</span>).</li>
          </ul>
        </div>

        <h2>3. Everyday Equal Groups Table</h2>
        <table>
          <thead>
            <tr>
              <th>Real-Life Example</th>
              <th>Groups &amp; Size</th>
              <th>Repeated Addition</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>5 pairs of shoes</td>
              <td>5 groups of 2</td>
              <td><span class="note-formula">2 + 2 + 2 + 2 + 2</span></td>
              <td><strong>10 shoes</strong></td>
            </tr>
            <tr>
              <td>3 auto-rickshaws (3 wheels each)</td>
              <td>3 groups of 3</td>
              <td><span class="note-formula">3 + 3 + 3</span></td>
              <td><strong>9 wheels</strong></td>
            </tr>
            <tr>
              <td>4 cars (4 wheels each)</td>
              <td>4 groups of 4</td>
              <td><span class="note-formula">4 + 4 + 4 + 4</span></td>
              <td><strong>16 wheels</strong></td>
            </tr>
            <tr>
              <td>3 hands (5 fingers each)</td>
              <td>3 groups of 5</td>
              <td><span class="note-formula">5 + 5 + 5</span></td>
              <td><strong>15 fingers</strong></td>
            </tr>
            <tr>
              <td>4 packets of 10 crayons</td>
              <td>4 groups of 10</td>
              <td><span class="note-formula">10 + 10 + 10 + 10</span></td>
              <td><strong>40 crayons</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Counting Eyes on 6 Cats</span>
          <p><strong>Problem:</strong> Each cat has <strong>2 eyes</strong>. How many eyes do <strong>6 cats</strong> have altogether?</p>
          <p><strong>Solution:</strong> 6 groups of 2 &rarr; <span class="note-formula">2 + 2 + 2 + 2 + 2 + 2 = 12</span> eyes!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Flowers in Pots</span>
          <p><strong>Problem:</strong> There are <strong>4 flower pots</strong>, and each pot has <strong>5 flowers</strong>. Write the repeated addition and total flowers.</p>
          <p><strong>Solution:</strong><br/>
          &bull; Repeated addition: <span class="note-formula">5 + 5 + 5 + 5 = 20</span> flowers (4 times 5 = 20).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Frog Jumps on a Number Strip</span>
          <p><strong>Problem:</strong> A frog jumps <strong>3 steps</strong> at a time starting from 0. Where will it land after <strong>4 jumps</strong>?</p>
          <p><strong>Solution:</strong> Jump 1 &rarr; 3; Jump 2 &rarr; 6; Jump 3 &rarr; 9; Jump 4 &rarr; <strong>12</strong>! (<span class="note-formula">3 + 3 + 3 + 3 = 12</span>).</p>
        </div>

        <h2>5. Common Mistakes & Quick Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Mix Up Groups and Size!</span>
          <ul>
            <li>Check that every group has the <strong>exact same number</strong> before using repeated addition! If one plate has 3 apples and another has 5, just add <span class="note-formula">3 + 5 = 8</span>.</li>
            <li>For <strong>4 groups of 2</strong>, add 2 four times (<span class="note-formula">2+2+2+2</span>), NOT <span class="note-formula">4 + 2</span>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "There are 4 trays and each tray has 5 cups. How many cups are there in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "15" },
            { id: "c", text: "20" },
            { id: "d", text: "25" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "4 groups of 5 = 5 + 5 + 5 + 5 = 20 cups.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many legs do 3 dogs have altogether (each dog has 4 legs)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7" },
            { id: "b", text: "8" },
            { id: "c", text: "12" },
            { id: "d", text: "16" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "3 dogs with 4 legs each = 4 + 4 + 4 = 12 legs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Repeated addition of 2 + 2 + 2 + 2 means 4 times 2, which equals 8.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adding 2 four times gives 2 + 2 + 2 + 2 = 8.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ways that equal 15:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "5 + 5 + 5" },
            { id: "b", text: "3 times 5" },
            { id: "c", text: "3 + 3 + 3" },
            { id: "d", text: "10 + 5" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "5+5+5 = 15, 3 times 5 = 15, and 10+5 = 15. 3+3+3 equals 9.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many wheels do 3 auto-rickshaws have altogether if each auto-rickshaw has 3 wheels?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "6" },
            { id: "c", text: "12" },
            { id: "d", text: "8" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "3 groups of 3 = 3 + 3 + 3 = 9 wheels!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A frog starts at 0 and jumps 3 steps forward each time. On which number will it land after 4 jumps?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12" },
            { id: "b", text: "9" },
            { id: "c", text: "15" },
            { id: "d", text: "7" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Jump 1 -> 3, Jump 2 -> 6, Jump 3 -> 9, Jump 4 -> 12! (3 + 3 + 3 + 3 = 12).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "There are 4 packets with 10 crayons in each packet, PLUS 2 extra loose crayons on the desk. How many crayons are there in all?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "42" },
            { id: "b", text: "40" },
            { id: "c", text: "16" },
            { id: "d", text: "24" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "4 groups of 10 = 10 + 10 + 10 + 10 = 40 crayons. Adding the 2 loose crayons gives 40 + 2 = 42 crayons!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Repeated addition works ONLY when every group has the exact same number of items.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Multiplication readiness ('How many times?') is built on EQUAL groups where each group has the exact same count.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL expressions that match '5 pairs of shoes (2 shoes in each pair)':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "5 groups of 2" },
            { id: "b", text: "2 + 2 + 2 + 2 + 2" },
            { id: "c", text: "10 shoes in total" },
            { id: "d", text: "5 + 2 = 7 shoes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "5 pairs of shoes = 5 groups of 2 = 2 + 2 + 2 + 2 + 2 = 10 shoes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "How Much Can We Spend? (Money)",
      description:
        "Ch. 11 — Identifying Indian coins and currency notes, adding coin/note values, buying simple items, and making exact change.",
      htmlContent: `
        <h2>1. Learning Objectives & Money in Our Market</h2>
        <p>When we buy a pencil, a banana, or a toy car at a shop, we pay with <strong>money</strong>! In India, our money is counted in <strong>Rupees (&#8377;)</strong> and <strong>Paise</strong>. Today we learn to recognise Indian coins and notes and add them up smartly.</p>
        <ul>
          <li>Identify common Indian <strong>coins</strong> (<span class="note-formula">&#8377;1, &#8377;2, &#8377;5, &#8377;10, &#8377;20</span>) and <strong>notes</strong> (<span class="note-formula">&#8377;10, &#8377;20, &#8377;50, &#8377;100</span>).</li>
          <li>Add coin/note values to find the total cost of 2 or 3 small items.</li>
          <li>Make the <strong>same amount</strong> using different combinations of coins and notes!</li>
        </ul>

        <h2>2. Indian Coins & Notes Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Value (Rupees)</th>
              <th>Common Ways to Make It</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Coin</td>
              <td><span class="note-formula">&#8377;1</span></td>
              <td>Smallest common rupee coin</td>
            </tr>
            <tr>
              <td>Coin</td>
              <td><span class="note-formula">&#8377;2</span></td>
              <td>Two &#8377;1 coins (<span class="note-formula">1 + 1 = 2</span>)</td>
            </tr>
            <tr>
              <td>Coin</td>
              <td><span class="note-formula">&#8377;5</span></td>
              <td>Two &#8377;2 coins + one &#8377;1 coin (<span class="note-formula">2 + 2 + 1 = 5</span>)</td>
            </tr>
            <tr>
              <td>Coin / Note</td>
              <td><span class="note-formula">&#8377;10</span></td>
              <td>Two &#8377;5 coins (<span class="note-formula">5 + 5 = 10</span>)</td>
            </tr>
            <tr>
              <td>Coin / Note</td>
              <td><span class="note-formula">&#8377;20</span></td>
              <td>Two &#8377;10 notes (<span class="note-formula">10 + 10 = 20</span>)</td>
            </tr>
            <tr>
              <td>Note</td>
              <td><span class="note-formula">&#8377;50</span></td>
              <td>Two &#8377;20 notes + one &#8377;10 note</td>
            </tr>
            <tr>
              <td>Note</td>
              <td><span class="note-formula">&#8377;100</span></td>
              <td>Two &#8377;50 notes (<span class="note-formula">50 + 50 = 100</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Shopping Smartly Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Buying &amp; Getting Change</span>
          <ul>
            <li><strong>Total Cost:</strong> Add the prices of all items you buy.</li>
            <li><strong>Can I Buy It?</strong> You can buy an item only if your money is <strong>equal to or greater than</strong> the price!</li>
            <li><strong>Change Back:</strong> <span class="note-formula">Change = Money Paid - Price of Item</span>.</li>
          </ul>
        </div>

        <h2>4. Worked Shopping Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Counting Coins in Your Piggy Bank</span>
          <p><strong>Problem:</strong> Meera opens her piggy bank and finds one <strong>&#8377;10 coin</strong>, one <strong>&#8377;5 coin</strong>, and two <strong>&#8377;2 coins</strong>. How much money does she have in total?</p>
          <p><strong>Solution:</strong> Add from largest to smallest:<br/>
          <span class="note-formula">10 + 5 + 2 + 2 = &#8377;19</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Buying Stationery</span>
          <p><strong>Problem:</strong> A pencil costs <strong>&#8377;5</strong>, an eraser costs <strong>&#8377;3</strong>, and a sharpener costs <strong>&#8377;4</strong>. How much do all three cost together?</p>
          <p><strong>Solution:</strong> <span class="note-formula">5 + 3 + 4 = &#8377;12</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Finding Change Back</span>
          <p><strong>Problem:</strong> Aarav buys a toy top for <strong>&#8377;14</strong> and gives the shopkeeper a <strong>&#8377;20 note</strong>. How much change should he get back?</p>
          <p><strong>Solution:</strong> <span class="note-formula">20 - 14 = &#8377;6</span> change back!</p>
        </div>

        <h2>5. Common Mistakes & Money Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <ul>
            <li>Do not count the <em>number</em> of coins as the rupees! Three &#8377;5 coins are worth <span class="note-formula">5 + 5 + 5 = &#8377;15</span>, NOT &#8377;3!</li>
            <li>Always check the number printed on the coin or note before adding.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the total value of one ₹10 note and one ₹5 coin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹2" },
            { id: "b", text: "₹12" },
            { id: "c", text: "₹15" },
            { id: "d", text: "₹50" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adding the values: ₹10 + ₹5 = ₹15.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Riya buys a colouring book for ₹15 and gives the shopkeeper a ₹20 note. How much change will she get back?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹5" },
            { id: "b", text: "₹10" },
            { id: "c", text: "₹15" },
            { id: "d", text: "₹35" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Change = ₹20 - ₹15 = ₹5.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two ₹5 coins make the same amount as one ₹10 coin.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "5 + 5 = 10, so two ₹5 coins equal ₹10.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL combinations of coins/notes that make ₹20:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two ₹10 notes" },
            { id: "b", text: "Four ₹5 coins" },
            { id: "c", text: "One ₹10 note + two ₹5 coins" },
            { id: "d", text: "Two ₹5 coins" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "10+10 = 20, 5+5+5+5 = 20, and 10+5+5 = 20. Two ₹5 coins make only ₹10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Meera opens her piggy bank and finds one ₹10 coin, one ₹5 coin, and two ₹2 coins. How much money does she have in all?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹19" },
            { id: "b", text: "₹17" },
            { id: "c", text: "₹15" },
            { id: "d", text: "₹20" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Add from largest to smallest: 10 + 5 + 2 + 2 = ₹19.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A pencil costs ₹5, an eraser costs ₹3, and a sharpener costs ₹4. What is the total cost of all three items?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹12" },
            { id: "b", text: "₹10" },
            { id: "c", text: "₹11" },
            { id: "d", text: "₹13" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Total cost = ₹5 + ₹3 + ₹4 = ₹12.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Aarav has a ₹50 note. He buys a storybook for ₹25 and a crayon box for ₹15. How much change should the shopkeeper return to him?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹10" },
            { id: "b", text: "₹15" },
            { id: "c", text: "₹20" },
            { id: "d", text: "₹40" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "First find the total spent: ₹25 + ₹15 = ₹40. Then subtract from ₹50: ₹50 - ₹40 = ₹10 change back!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Two ₹2 coins and one ₹1 coin together make ₹5.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! 2 + 2 + 1 = 5, so two ₹2 coins and one ₹1 coin equal ₹5.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL combinations of notes that equal ₹100:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two ₹50 notes" },
            { id: "b", text: "Five ₹20 notes" },
            { id: "c", text: "One ₹50 note + two ₹20 notes + one ₹10 note" },
            { id: "d", text: "Two ₹20 notes + one ₹10 note" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "50+50 = 100, 20+20+20+20+20 = 100, and 50+20+20+10 = 100. Two ₹20 + one ₹10 makes only ₹50.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "So Many Toys (Data Handling)",
      description:
        "Ch. 12 — Sorting objects into groups, counting and recording data in simple tables, and answering most/least/total questions.",
      htmlContent: `
        <h2>1. Learning Objectives & Organizing Toys</h2>
        <p>Imagine your toy box is spilled on the floor—cars, balls, teddy bears, and blocks all mixed up! When we <strong>sort</strong> them by type, <strong>count</strong> each group, and write the numbers in a neat table, that is called <strong>Data Handling</strong>!</p>
        <ul>
          <li>Sort mixed items by kind, colour, or shape.</li>
          <li>Read simple <strong>picture tables</strong> and count totals accurately.</li>
          <li>Answer questions using <strong>most</strong> (largest count), <strong>least</strong> (smallest count), and <strong>difference</strong>.</li>
        </ul>

        <h2>2. Three Easy Steps of Data Handling</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sort &rarr; Count &rarr; Compare!</span>
          <ol>
            <li><strong>Sort:</strong> Put identical items together (all balls in one row, all toy cars in another).</li>
            <li><strong>Count &amp; Record:</strong> Count each group carefully and write the number in a table.</li>
            <li><strong>Compare:</strong> Find which group has the <em>most</em>, which has the <em>least</em>, and how many there are in <em>total</em>.</li>
          </ol>
        </div>

        <h2>3. Sample Toy-Box Data Table</h2>
        <table>
          <thead>
            <tr>
              <th>Toy Name</th>
              <th>Picture Marks</th>
              <th>Count</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Toy Car</td>
              <td>&#128663; &#128663; &#128663; &#128663; &#128663; &#128663;</td>
              <td><strong>6</strong></td>
            </tr>
            <tr>
              <td>Ball</td>
              <td>&#9917; &#9917; &#9917; &#9917;</td>
              <td><strong>4</strong></td>
            </tr>
            <tr>
              <td>Teddy Bear</td>
              <td>&#129528; &#129528; &#129528;</td>
              <td><strong>3</strong></td>
            </tr>
            <tr>
              <td>Spinning Top</td>
              <td>&#129664; &#129664; &#129664; &#129664; &#129664; &#129664; &#129664; &#129664;</td>
              <td><strong>8</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples Using the Toy Table Above</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Most &amp; Least</span>
          <p><strong>Problem:</strong> Looking at the toy table above, which toy is the <strong>most</strong> in number, and which is the <strong>least</strong>?</p>
          <p><strong>Solution:</strong><br/>
          &bull; Biggest number is <strong>8</strong> &rarr; <strong>Spinning Top</strong> is the most.<br/>
          &bull; Smallest number is <strong>3</strong> &rarr; <strong>Teddy Bear</strong> is the least.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — How Many More?</span>
          <p><strong>Problem:</strong> How many <strong>more</strong> toy cars are there than teddy bears?</p>
          <p><strong>Solution:</strong> Toy cars = 6, Teddy bears = 3. Difference = <span class="note-formula">6 - 3 = 3</span> more toy cars.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Total Items in Two Groups</span>
          <p><strong>Problem:</strong> Find the total number of <strong>balls</strong> and <strong>teddy bears</strong> together.</p>
          <p><strong>Solution:</strong> Balls (4) + Teddy Bears (3) = <span class="note-formula">4 + 3 = 7</span> toys.</p>
        </div>

        <h2>5. Common Mistakes & Reading Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid Counting Errors!</span>
          <ul>
            <li>Read the question carefully: <em>"How many more X than Y?"</em> means <strong>subtract</strong> (<span class="note-formula">X - Y</span>), while <em>"Altogether"</em> means <strong>add</strong> (<span class="note-formula">X + Y</span>).</li>
            <li>Double-check every symbol in a picture chart by counting from left to right.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In a class fruit chart: 7 students like Mango, 4 like Apple, 9 like Banana, and 3 like Guava. Which fruit is liked the MOST?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mango" },
            { id: "b", text: "Apple" },
            { id: "c", text: "Banana" },
            { id: "d", text: "Guava" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "9 is the largest count among 7, 4, 9, and 3, so Banana is liked the most.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the same fruit chart (Mango: 7, Apple: 4, Banana: 9, Guava: 3), how many MORE students like Mango than Apple?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2" },
            { id: "b", text: "3" },
            { id: "c", text: "4" },
            { id: "d", text: "11" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "7 students like Mango and 4 like Apple. 7 - 4 = 3 more students.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Sorting objects by type before counting makes it easier to avoid mistakes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Grouping similar objects together keeps counting neat and accurate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "From the chart (Mango: 7, Apple: 4, Banana: 9, Guava: 3), select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Guava is liked by the fewest students." },
            { id: "b", text: "7 students like Mango." },
            { id: "c", text: "Apple + Guava = 7 students." },
            { id: "d", text: "Apple is liked more than Mango." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Guava (3) is the least, Mango is 7, and Apple (4) + Guava (3) = 7. Apple (4) is NOT more than Mango (7).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a toy-box table: Toy Cars = 6, Balls = 4, Teddy Bears = 3, Spinning Tops = 8. Which toy is the LEAST in number?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Teddy Bear" },
            { id: "b", text: "Ball" },
            { id: "c", text: "Toy Car" },
            { id: "d", text: "Spinning Top" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "3 is the smallest count among 6, 4, 3, and 8, so Teddy Bears are the least in number.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the same toy-box table (Toy Cars = 6, Balls = 4, Teddy Bears = 3, Spinning Tops = 8), how many MORE Toy Cars are there than Teddy Bears?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "9" },
            { id: "c", text: "2" },
            { id: "d", text: "4" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Toy Cars (6) - Teddy Bears (3) = 3 more toy cars.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the toy-box table (Toy Cars = 6, Balls = 4, Teddy Bears = 3, Spinning Tops = 8), what is the TOTAL number of ALL toys put together?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "21" },
            { id: "b", text: "19" },
            { id: "c", text: "20" },
            { id: "d", text: "18" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Add all four counts: 6 + 4 = 10, then 10 + 3 = 13, then 13 + 8 = 21 toys in total!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When a question asks 'How many more A than B?', we subtract the smaller count from the bigger count.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! 'How many more' asks for the difference between two groups, which we find by subtracting.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about the toy-box table (Cars: 6, Balls: 4, Teddy Bears: 3, Spinning Tops: 8):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Spinning Tops are the most in number" },
            { id: "b", text: "Balls and Teddy Bears together equal 7 toys" },
            { id: "c", text: "There are 2 more Spinning Tops than Toy Cars" },
            { id: "d", text: "There are more Balls than Toy Cars" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Spinning Tops (8) are most, 4 + 3 = 7, and 8 - 6 = 2. Balls (4) are fewer than Toy Cars (6).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "How Time Flies (Time & Calendar)",
      description:
        "Ch. 13 — Sequencing daily routines (morning, afternoon, evening, night), comparing faster vs slower tasks, 7 days of the week, and 12 months.",
      htmlContent: `
        <h2>1. Learning Objectives & Time in Our Day</h2>
        <p>From waking up when the rooster crows to sleeping under the twinkling stars, everything happens in order! In <strong>How Time Flies</strong>, we sequence our daily routine, compare tasks that take <em>more</em> or <em>less</em> time, and learn the <strong>7 days of the week</strong>.</p>
        <ul>
          <li>Order daily events across <strong>Morning, Afternoon, Evening,</strong> and <strong>Night</strong>.</li>
          <li>Compare activities that take a <strong>short time</strong> vs a <strong>long time</strong>.</li>
          <li>Recite the <strong>7 days of a week</strong> in order and find <em>yesterday, today,</em> and <em>tomorrow</em>.</li>
        </ul>

        <h2>2. Parts of the Day & Daily Routine</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sun's Journey Through the Day</span>
          <ul>
            <li><strong>Morning:</strong> The sun rises; we brush our teeth, bathe, eat breakfast, and go to school.</li>
            <li><strong>Afternoon:</strong> The sun is high overhead; we come home, eat lunch, and rest or read.</li>
            <li><strong>Evening:</strong> The sun sets; we play in the park with friends and do homework.</li>
            <li><strong>Night:</strong> The moon and stars appear; we eat dinner, brush teeth, and sleep.</li>
          </ul>
        </div>

        <h2>3. The 7 Days of the Week</h2>
        <table>
          <thead>
            <tr>
              <th>Day Number</th>
              <th>Day Name</th>
              <th>Yesterday / Tomorrow Clue</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Day 1</td><td><strong>Monday</strong></td><td>Comes after Sunday, before Tuesday</td></tr>
            <tr><td>Day 2</td><td><strong>Tuesday</strong></td><td>Comes after Monday, before Wednesday</td></tr>
            <tr><td>Day 3</td><td><strong>Wednesday</strong></td><td>Middle of the school week!</td></tr>
            <tr><td>Day 4</td><td><strong>Thursday</strong></td><td>Comes after Wednesday, before Friday</td></tr>
            <tr><td>Day 5</td><td><strong>Friday</strong></td><td>Comes after Thursday, before Saturday</td></tr>
            <tr><td>Day 6</td><td><strong>Saturday</strong></td><td>Weekend starts!</td></tr>
            <tr><td>Day 7</td><td><strong>Sunday</strong></td><td>Fun holiday before Monday begins again</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Ordering Morning Steps</span>
          <p><strong>Problem:</strong> Number these actions from 1 to 3 in the order you do them: <em>(a) Go to school, (b) Wake up, (c) Eat breakfast</em>.</p>
          <p><strong>Solution:</strong> 1. <strong>Wake up</strong> &rarr; 2. <strong>Eat breakfast</strong> &rarr; 3. <strong>Go to school</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Yesterday, Today, Tomorrow</span>
          <p><strong>Problem:</strong> If <strong>today is Wednesday</strong>, what day was <strong>yesterday</strong>, and what day will <strong>tomorrow</strong> be?</p>
          <p><strong>Solution:</strong><br/>
          &bull; Yesterday (1 day before Wednesday) was <strong>Tuesday</strong>.<br/>
          &bull; Tomorrow (1 day after Wednesday) will be <strong>Thursday</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Short Time vs Long Time</span>
          <p><strong>Problem:</strong> Which takes MORE time: <em>(a) blinking your eyes</em> or <em>(b) sleeping at night</em>?</p>
          <p><strong>Solution:</strong> <strong>Sleeping at night</strong> takes hours (long time), whereas blinking your eyes takes less than a second (short time)!</p>
        </div>

        <h2>5. Common Mistakes & Calendar Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Quick Memory Helpers</span>
          <ul>
            <li>There are <strong>7 days</strong> in 1 week and <strong>12 months</strong> in 1 year (January to December).</li>
            <li>Do not mix up <strong>yesterday</strong> (already passed — go 1 day back) with <strong>tomorrow</strong> (coming next — go 1 day forward).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "How many days are there in one week?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "6" },
            { id: "c", text: "7" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "There are 7 days in a week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, and Sunday.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If today is Friday, what day will tomorrow be?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thursday" },
            { id: "b", text: "Saturday" },
            { id: "c", text: "Sunday" },
            { id: "d", text: "Monday" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The day right after Friday is Saturday.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Brushing your teeth takes more time than growing a tall mango tree from a seed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Brushing teeth takes just 2 minutes, while growing a mango tree from a seed takes many years!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL activities we usually do in the MORNING:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wake up from bed" },
            { id: "b", text: "Brush our teeth" },
            { id: "c", text: "Watch stars at midnight" },
            { id: "d", text: "Eat breakfast before school" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Waking up, brushing teeth, and eating breakfast happen in the morning. Watching stars at midnight happens at night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of the day comes right AFTER Afternoon when the Sun begins to set and children play in the park?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Evening" },
            { id: "b", text: "Morning" },
            { id: "c", text: "Midnight" },
            { id: "d", text: "Dawn" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The four parts of the day go in order: Morning -> Afternoon -> Evening -> Night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which activity takes a SHORTER time to finish?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Drinking one glass of water" },
            { id: "b", text: "Sleeping through the whole night" },
            { id: "c", text: "Spending a full day at school" },
            { id: "d", text: "Growing a tall neem tree from a seed" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Drinking a glass of water takes only a few seconds, whereas sleeping all night, a school day, or growing a tree takes hours or years!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If yesterday was Tuesday, what day is TODAY, and what day will TOMORROW be?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Today is Wednesday, and tomorrow will be Thursday" },
            { id: "b", text: "Today is Monday, and tomorrow will be Sunday" },
            { id: "c", text: "Today is Thursday, and tomorrow will be Friday" },
            { id: "d", text: "Today is Tuesday, and tomorrow will be Wednesday" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "If yesterday was Tuesday, the very next day (today) is Wednesday, and the day after Wednesday (tomorrow) is Thursday!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Sunday is the holiday day that comes right between Saturday and Monday.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! After Saturday comes Sunday, and after Sunday the school week starts again on Monday.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL steps in the RIGHT order for a school morning routine:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wake up and brush teeth first" },
            { id: "b", text: "Bathe and wear clean uniform next" },
            { id: "c", text: "Eat healthy breakfast before leaving for school" },
            { id: "d", text: "Eat dinner and go to sleep at 8:00 AM" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "In the morning we wake up, brush, bathe, dress, eat breakfast, and go to school. Dinner and bedtime happen at night.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
