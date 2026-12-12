import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS1_COMPUTER: SeedSubjectSpec = {
  name: "Computer & Digital Skills",
  description:
    "Foundational ICT & Computational Thinking (Class 1) — Discovering smart machines, main computer parts, mouse & keyboard skills, digital drawing in Paint/Tux Paint, computer lab etiquette, and step-by-step sequencing.",
  books: [
    {
      title: "Class 1 Computer & Digital Skills — Young Learner's Activity Handbook",
      author: "EduPulse Primary ICT & Coding Faculty",
      publisher: "EduPulse NCF-FS Study Series",
      language: "English",
      description:
        "Complete Class 1 Computer companion guide covering natural vs man-made things, main parts of a computer, mouse & keyboard actions, MS Paint / Tux Paint tools, lab safety rules, and everyday sequencing.",
      fileName: "class1-computer-digital-skills-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Machines, Parts & Input Skills (Ch. 1 - 3)",
          lines: [
            "1. Knowing a Computer: Natural things (trees, sun, birds) vs Man-made things (chair, pencil, bus); Machines save time and effort; A computer is a smart electronic machine.",
            "2. Main Parts of a Computer: Monitor (shows pictures and text), CPU (brain of the computer), Keyboard (for typing letters and numbers), Mouse (for pointing and clicking), Printer & Speakers (output helpers).",
            "3. Using Keyboard & Mouse Properly: Single-click (select), Double-click (open), Right-click (menu), Drag-and-drop (move); Alphabet keys (A-Z), Number keys (0-9), Spacebar (longest key for spaces), Enter key (new line / confirm).",
          ],
        },
        {
          heading: "Part II: Creativity, Lab Etiquette & Coding Steps (Ch. 4 - 6)",
          lines: [
            "4. Fun with MS Paint / Tux Paint: Pencil (freehand drawing), Brush (colourful strokes), Shapes (circle, rectangle, triangle), Fill Bucket (colour inside closed shapes), Eraser (fix mistakes).",
            "5. Turning On, Safety & Computer Etiquette: Switch on main power -> UPS -> CPU -> Monitor; keep clean hands, sit straight, do not eat or drink near the computer, never touch loose wires.",
            "6. Ordering Steps: Thinking Like a Coder: An algorithm is a step-by-step order to finish a task, like brushing teeth, wearing shoes, or finding repeating colour/shape patterns.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 1 Computer & Digital Skills — Unit Test 1 (Machines, Parts & Controls)",
      description:
        "Covers Chapters 1 to 3: Knowing a Computer, Main Parts of a Computer, and Using the Keyboard & Mouse Properly.",
      durationMinutes: 20,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Knowing a Computer",
        "Main Parts of a Computer",
        "Using the Keyboard & Mouse Properly",
      ],
    },
    {
      title: "Class 1 Computer & Digital Skills — Unit Test 2 (Paint, Lab Safety & Sequencing)",
      description:
        "Covers Chapters 4 to 6: Fun with MS Paint / Tux Paint, Turning On, Safety & Computer Etiquette, and Ordering Steps: Thinking Like a Coder.",
      durationMinutes: 20,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Fun with MS Paint / Tux Paint",
        "Turning On, Safety & Computer Etiquette",
        "Ordering Steps: Thinking Like a Coder",
      ],
    },
  ],
  chapters: [
    {
      title: "Knowing a Computer",
      description:
        "Ch. 1 — Exploring natural vs man-made things, everyday machines, and why a computer is called a smart machine.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Introduction</h2>
        <p>Look around your home, classroom, and garden! Everything you see belongs to one of two big groups: <strong>Natural Things</strong> made by nature, or <strong>Man-Made Things</strong> created by human beings. Some special man-made things are called <strong>Machines</strong> because they make our work faster and easier. In this chapter, you will discover how a <strong>computer</strong> is a wonderful smart machine!</p>
        <ul>
          <li>Tell the difference between <strong>natural things</strong> and <strong>man-made things</strong>.</li>
          <li>Explain how <strong>machines</strong> help us save time and energy every day.</li>
          <li>Understand why a <strong>computer</strong> is called a smart electronic machine and where we see different types of computers.</li>
        </ul>

        <h2>2. Natural Things vs Man-Made Things &amp; Machines</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Concepts &amp; Key Definitions</span>
          <ul>
            <li><strong>Natural Things:</strong> Things found in nature that humans did not make—like the Sun, clouds, rivers, trees, flowers, rocks, and animals.</li>
            <li><strong>Man-Made Things:</strong> Things made by people to help us live and learn—like books, tables, shoes, bicycles, fans, and computers.</li>
            <li><strong>Machine:</strong> A man-made tool that makes work easier, saves time, and needs less effort. Most modern machines need <strong>electricity</strong>, batteries, or fuel to work.</li>
            <li><strong>Computer:</strong> A smart electronic machine that runs on electricity. It can remember information, do quick sums, draw pictures, play music, and help us learn!</li>
          </ul>
        </div>

        <h3>Different Kinds of Smart Computers</h3>
        <p>Computers come in different shapes and sizes so we can use them at school, at home, or even while travelling:</p>
        <ul>
          <li><strong>Desktop Computer:</strong> Kept on a table or desk at home or in the school computer lab.</li>
          <li><strong>Laptop:</strong> A smaller folding computer you can carry in a bag and keep on your lap.</li>
          <li><strong>Tablet &amp; Smartphone:</strong> Flat touch-screen computers we hold in our hands and tap with our fingers.</li>
        </ul>

        <h2>3. Natural vs Man-Made &amp; Machine Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>What Does It Mean?</th>
              <th>Everyday Examples</th>
              <th>Needs Electricity / Fuel?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Natural Things</strong></td>
              <td>Grown or formed in nature</td>
              <td>Mango tree, river, puppy, Moon, rainbow</td>
              <td>No (grows naturally)</td>
            </tr>
            <tr>
              <td><strong>Simple Man-Made Things</strong></td>
              <td>Made by people, no moving engine</td>
              <td>Pencil, wooden chair, lunchbox, blackboard</td>
              <td>No (uses our hand power)</td>
            </tr>
            <tr>
              <td><strong>Home Machines</strong></td>
              <td>Machines that do one main job fast</td>
              <td>Washing machine, mixer, ceiling fan, refrigerator</td>
              <td>Yes (electricity)</td>
            </tr>
            <tr>
              <td><strong>Computer (Smart Machine)</strong></td>
              <td>Electronic machine that does many tasks</td>
              <td>Desktop, laptop, tablet, smartphone</td>
              <td>Yes (electricity or battery)</td>
            </tr>
          </tbody>
        </table>
        <p>Remember the golden rule: <span class="note-formula">Computer = Smart Electronic Machine = Works Fast + Never Gets Tired</span></p>

        <h2>4. Worked Examples &amp; Guided Activities</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Sorting Game: Natural or Man-Made?</span>
          <p><strong>Task:</strong> Riya has a list of six items: <em>Sunflower, Bicycle, River, Calculator, Parrot, Tablet</em>. Sort them into Natural and Man-Made.</p>
          <p><strong>Step-by-Step Solution:</strong></p>
          <ol>
            <li><strong>Natural Things</strong> (not made by humans): <em>Sunflower, River, Parrot</em>.</li>
            <li><strong>Man-Made Things</strong> (made by humans): <em>Bicycle, Calculator, Tablet</em>.</li>
            <li>Bonus check: <em>Calculator</em> and <em>Tablet</em> are electronic machines, while a <em>Bicycle</em> runs by pedalling!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Is a Computer Smarter Than a Juicer?</span>
          <p><strong>Question:</strong> A juicer and a computer are both machines that run on electricity. Why do we call the computer a <em>smart</em> machine?</p>
          <p><strong>Solution:</strong> A juicer can only do <strong>one job</strong> (make fruit juice). A computer can do <strong>many different jobs</strong>—it helps us draw, type stories, solve sums, watch educational videos, and listen to rhymes without making mistakes when given the right command.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Picking the Best Computer for Travel</span>
          <p><strong>Question:</strong> Aarav's father is going on a train journey and wants to carry a computer in his backpack to read his work files. Should he pack a Desktop or a Laptop?</p>
          <p><strong>Solution:</strong> He should pack a <strong>Laptop</strong>! A desktop has separate heavy parts and needs a wall plug all the time, while a laptop folds flat, has a battery, and fits easily in a backpack.</p>
        </div>

        <h2>5. Common Mistakes, Caution &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out &amp; Exam Tips!</span>
          <ul>
            <li><strong>Mistake to avoid:</strong> Thinking a computer can think on its own like a human brain. A computer is fast and never gets tired, <em>but it only follows instructions given by humans!</em></li>
            <li><strong>Quick Check:</strong> Does a tree need electricity? No! Does a computer work without electricity or battery charge? No!</li>
            <li><strong>Quick Revision:</strong> Natural = Nature-made; Man-Made = Human-made; Machine = Makes work easy; Computer = Smart multi-tasking electronic machine.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Knowing a Computer — Practice Worksheet",
          description: "Hands-on sorting and machine-matching worksheet for Class 1 learners.",
          htmlContent: `
            <h2>Practice Worksheet: Natural, Man-Made &amp; Smart Machines</h2>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Activity A — Circle the Machines</span>
              <p>From the words below, pick out ONLY the machines: <em>Cloud, Washing Machine, Sparrow, Laptop, Wooden Spoon, Aeroplane, Rose, Smartphone</em>.</p>
              <p><strong>Answer Key:</strong> Washing Machine, Laptop, Aeroplane, Smartphone.</p>
            </div>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Activity B — Match the Helper Machine</span>
              <ul>
                <li>Keeps food cool &rarr; <strong>Refrigerator</strong></li>
                <li>Washes dirty clothes &rarr; <strong>Washing Machine</strong></li>
                <li>Lets us draw, type, and play learning games &rarr; <strong>Computer</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following is a NATURAL thing made by nature?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Television" },
            { id: "b", text: "Mango Tree" },
            { id: "c", text: "School Bus" },
            { id: "d", text: "Laptop" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A mango tree grows naturally in nature, while a television, school bus, and laptop are man-made.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of computer has a battery, folds flat, and is easy to carry in a backpack?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Desktop Computer" },
            { id: "b", text: "Laptop" },
            { id: "c", text: "Washing Machine" },
            { id: "d", text: "Refrigerator" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A laptop is a portable computer with a built-in battery and folding screen that fits into a backpack.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A computer gets tired after doing ten addition sums and needs to rest.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Unlike humans, a computer never gets tired or bored, even after doing thousands of sums!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL things that are smart electronic computers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Desktop Computer" },
            { id: "b", text: "Tablet" },
            { id: "c", text: "Wooden Pencil" },
            { id: "d", text: "Smartphone" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Desktop computers, tablets, and smartphones are all smart electronic computers; a wooden pencil is a simple non-electronic tool.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which machine helps us do MANY different jobs like drawing, typing, playing music, and solving sums?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Juicer" },
            { id: "b", text: "Computer" },
            { id: "c", text: "Toaster" },
            { id: "d", text: "Ceiling Fan" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A juicer, toaster, or fan does only one job, whereas a computer is a smart machine that can do many different tasks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of these is a simple man-made thing that works using our hand power instead of electricity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bicycle" },
            { id: "b", text: "Waterfall" },
            { id: "c", text: "Mango Tree" },
            { id: "d", text: "Smartphone" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A bicycle is a man-made thing moved by pedalling (human effort), while waterfall and mango tree are natural, and a smartphone needs battery electricity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rohan wants a small flat computer without a separate keyboard that he can tap with his finger while sitting on a sofa. Which should he pick?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tablet" },
            { id: "b", text: "Desktop Computer" },
            { id: "c", text: "Washing Machine" },
            { id: "d", text: "Refrigerator" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A tablet is a flat touch-screen computer that you hold in your hands and control by tapping with your fingers.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A computer can think on its own without any instructions from human beings.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A computer works very fast, but it cannot think on its own—it only follows instructions given by humans.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL things that are NATURAL (not made by humans):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sunflower" },
            { id: "b", text: "River" },
            { id: "c", text: "Calculator" },
            { id: "d", text: "Rainbow" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sunflowers, rivers, and rainbows are gifts of nature, while a calculator is a man-made machine.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Main Parts of a Computer",
      description:
        "Ch. 2 — Meeting the four main parts of a desktop computer (Monitor, CPU, Keyboard, Mouse) plus helper devices like Printer and Speakers.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Computer Teamwork</h2>
        <p>Just like our body has eyes, a brain, hands, and a mouth working together as a team, a desktop computer is made of <strong>four main parts</strong> plus helpful extra parts! Every part has a clear name and job.</p>
        <ul>
          <li>Identify the <strong>4 main parts</strong> of a computer: <strong>Monitor</strong>, <strong>CPU</strong>, <strong>Keyboard</strong>, and <strong>Mouse</strong>.</li>
          <li>Explain why the <strong>CPU</strong> is called the brain of the computer.</li>
          <li>Recognise helpful extra parts: <strong>Printer</strong> and <strong>Speakers</strong> (and Headphones).</li>
        </ul>

        <h2>2. Meet the Four Main Parts &amp; Helper Devices</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Core Four Parts</span>
          <ul>
            <li><strong>Monitor:</strong> Looks just like a television screen! It shows letters, cartoons, drawings, and videos.</li>
            <li><strong>CPU (Central Processing Unit):</strong> Kept inside the tall box called the CPU cabinet. It is the <strong>brain of the computer</strong>—it thinks, solves sums, and controls all other parts!</li>
            <li><strong>Keyboard:</strong> A flat board with many small buttons called <strong>keys</strong>. We press keys to type letters, words, and numbers.</li>
            <li><strong>Mouse:</strong> A small palm-sized pointing device with two buttons and a scroll wheel in the middle. Moving it moves the little arrow (pointer) on the monitor!</li>
          </ul>
        </div>

        <h3>Friendly Helper Parts (Peripherals)</h3>
        <ul>
          <li><strong>Printer:</strong> Prints our drawings and stories from the monitor onto real paper! A paper copy is called a <strong>printout</strong>.</li>
          <li><strong>Speakers &amp; Headphones:</strong> Let us hear music, rhymes, and computer sounds. Headphones let only one person listen quietly without disturbing others.</li>
        </ul>

        <h2>3. Computer Parts &amp; Their Jobs Table</h2>
        <table>
          <thead>
            <tr>
              <th>Part Name</th>
              <th>Looks Like</th>
              <th>Main Job</th>
              <th>Body Part Comparison</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Monitor</strong></td>
              <td>TV screen</td>
              <td>Displays words, pictures, and videos</td>
              <td>Face / Eyes showing expressions</td>
            </tr>
            <tr>
              <td><strong>CPU</strong></td>
              <td>Rectangular box</td>
              <td>Brain that processes and remembers</td>
              <td>Human Brain</td>
            </tr>
            <tr>
              <td><strong>Keyboard</strong></td>
              <td>Board with many keys</td>
              <td>Types letters, numbers, and commands</td>
              <td>Pen / Fingers writing</td>
            </tr>
            <tr>
              <td><strong>Mouse</strong></td>
              <td>Small toy mouse with wire/tail</td>
              <td>Points, clicks, and selects items</td>
              <td>Pointing finger</td>
            </tr>
            <tr>
              <td><strong>Printer</strong></td>
              <td>Paper tray machine</td>
              <td>Prints pictures and text onto paper</td>
              <td>Art stamp on paper</td>
            </tr>
            <tr>
              <td><strong>Speakers</strong></td>
              <td>Sound boxes</td>
              <td>Plays music, voices, and sound effects</td>
              <td>Voice / Singing</td>
            </tr>
          </tbody>
        </table>
        <p>Key memory formula: <span class="note-formula">CPU = Central Processing Unit = Brain of the Computer</span></p>

        <h2>4. Worked Examples &amp; Classroom Detective Activities</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Guess the Part Riddle</span>
          <p><strong>Riddle:</strong> "I have two buttons and a wheel, a long wire like a tail, and I move an arrow on the screen. Who am I?"</p>
          <p><strong>Answer:</strong> I am a <strong>Computer Mouse</strong>! Even a wireless mouse works the same way using signals instead of a wire tail.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Choosing the Right Helper Part</span>
          <p><strong>Situation:</strong> Meera drew a colourful birthday card on the monitor. Now she wants to hang it on her classroom wall and also listen to a birthday song quietly in the lab.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>To get her birthday card on paper for the wall, she uses a <strong>Printer</strong>.</li>
            <li>To listen to the birthday song quietly without disturbing classmates, she plugs in <strong>Headphones</strong> (instead of loud Speakers).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Can a Desktop Work Without a CPU?</span>
          <p><strong>Question:</strong> Aman switched on his monitor, keyboard, and mouse, but forgot to turn on the CPU box. Will his computer work?</p>
          <p><strong>Solution:</strong> <strong>No!</strong> Without the CPU (the brain), the monitor will stay blank and the keyboard and mouse cannot do any work.</p>
        </div>

        <h2>5. Common Mistakes &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid!</span>
          <ul>
            <li><strong>Monitor vs TV:</strong> A monitor looks like a TV, but by itself it does not show TV channels—it only shows what the CPU sends!</li>
            <li><strong>Mouse Confusion:</strong> A computer mouse does not eat cheese! It is named after a real mouse because of its small oval shape and wire "tail".</li>
            <li><strong>Quick Tip:</strong> Always remember the 4 main parts first: <em>Monitor, CPU, Keyboard, Mouse</em>. Printer and Speakers are extra helpers.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Main Parts of a Computer — Label & Match Sheet",
          description: "Quick revision sheet matching computer parts with their jobs and body comparisons.",
          htmlContent: `
            <h2>Computer Parts Quick Revision Sheet</h2>
            <p><span class="note-formula">Monitor = Screen</span> | <span class="note-formula">CPU = Brain</span> | <span class="note-formula">Keyboard = Typing</span> | <span class="note-formula">Mouse = Pointing</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Fill in the Blanks Practice</span>
              <ol>
                <li>The ________ is called the brain of the computer. (<strong>CPU</strong>)</li>
                <li>A ________ prints our work onto paper. (<strong>Printer</strong>)</li>
                <li>We use ________ to listen to music without disturbing others. (<strong>Headphones</strong>)</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which part is called the 'Brain of the Computer'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monitor" },
            { id: "b", text: "Mouse" },
            { id: "c", text: "CPU" },
            { id: "d", text: "Printer" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The CPU (Central Processing Unit) thinks, processes commands, and controls all other computer parts, so it is called the brain of the computer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which device helps you get a drawing from the computer screen onto a sheet of paper?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Speakers" },
            { id: "b", text: "Printer" },
            { id: "c", text: "Keyboard" },
            { id: "d", text: "Mouse" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A printer prints drawings, words, and pictures from the computer onto paper.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A monitor looks like a television screen and shows us pictures, letters, and videos.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! The monitor is the display screen of a computer that shows text, images, and videos.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL FOUR main parts of a standard desktop computer:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Monitor" },
            { id: "b", text: "CPU" },
            { id: "c", text: "Keyboard" },
            { id: "d", text: "Mouse" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Monitor, CPU, Keyboard, and Mouse are the four main parts of a desktop computer.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the small moving arrow on the monitor screen controlled by the mouse called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pointer" },
            { id: "b", text: "Printout" },
            { id: "c", text: "Speaker" },
            { id: "d", text: "Cabinet" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "When you move the mouse on a desk, the small arrow called the mouse pointer moves on the monitor screen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If you want to listen to a poem on the computer quietly without disturbing your classmates, which device should you use?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Printer" },
            { id: "b", text: "Headphones" },
            { id: "c", text: "Mouse" },
            { id: "d", text: "Keyboard" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Headphones let one person listen to sounds and rhymes privately without disturbing others nearby.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Meera typed her name and drew a star on the computer. Which pair of parts helped her SEE the drawing and PRINT it on paper?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monitor and Printer" },
            { id: "b", text: "Mouse and Speakers" },
            { id: "c", text: "Keyboard and Speakers" },
            { id: "d", text: "CPU and Headphones" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The monitor displays the drawing on the screen, and the printer prints it onto real paper as a printout.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The paper copy of a drawing or story made by a printer is called a printout.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! When a printer puts words or pictures from the monitor onto paper, that paper copy is called a printout.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL helper devices (peripherals) that let us hear sound or get paper copies from a computer:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Printer" },
            { id: "b", text: "Speakers" },
            { id: "c", text: "Headphones" },
            { id: "d", text: "Wooden Ruler" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Printer, Speakers, and Headphones are helpful extra computer parts; a wooden ruler is not a computer device.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Using the Keyboard & Mouse Properly",
      description:
        "Ch. 3 — Learning mouse actions (click, double-click, drag) and basic keyboard keys (Alphabet, Number, Spacebar, Enter).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Gentle Hands</h2>
        <p>When we sit at a computer, we talk to it using two friendly tools: the <strong>Mouse</strong> and the <strong>Keyboard</strong>. Knowing how to hold the mouse gently and which keys to press makes typing and playing learning games super easy!</p>
        <ul>
          <li>Hold a computer mouse properly on a <strong>mouse pad</strong> and identify its buttons and scroll wheel.</li>
          <li>Practise four mouse actions: <strong>Click</strong>, <strong>Double-Click</strong>, <strong>Right-Click</strong>, and <strong>Drag-and-Drop</strong>.</li>
          <li>Recognise and use <strong>Alphabet keys</strong>, <strong>Number keys</strong>, <strong>Spacebar</strong>, and the <strong>Enter key</strong>.</li>
        </ul>

        <h2>2. Mouse Holding &amp; Mouse Actions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Hold &amp; Use the Mouse</span>
          <ul>
            <li>Place your palm gently over the mouse body on a flat <strong>mouse pad</strong>.</li>
            <li>Keep your <strong>index finger</strong> on the <strong>Left Button</strong> and your <strong>middle finger</strong> on the <strong>Right Button</strong>.</li>
            <li>The blinking or moving arrow on the screen is called the <strong>Mouse Pointer</strong>.</li>
          </ul>
        </div>

        <h3>Four Essential Mouse Actions</h3>
        <table>
          <thead>
            <tr>
              <th>Mouse Action</th>
              <th>How You Do It</th>
              <th>What It Does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Single-Click (Left Click)</strong></td>
              <td>Press and release the left button once</td>
              <td>Selects an icon, button, or picture</td>
            </tr>
            <tr>
              <td><strong>Double-Click</strong></td>
              <td>Press the left button twice quickly (click-click!)</td>
              <td>Opens a folder, game, or Paint app</td>
            </tr>
            <tr>
              <td><strong>Right-Click</strong></td>
              <td>Press and release the right button once</td>
              <td>Opens a quick list of options (shortcut menu)</td>
            </tr>
            <tr>
              <td><strong>Drag-and-Drop</strong></td>
              <td>Hold left button down, move mouse, then let go</td>
              <td>Moves an icon or draws shapes on screen</td>
            </tr>
            <tr>
              <td><strong>Scroll</strong></td>
              <td>Roll the middle wheel up or down</td>
              <td>Moves a long page up or down</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Meet Your Keyboard Keys</h2>
        <p>Pressing a key on the keyboard is called <strong>typing</strong>. The small blinking vertical line (<span class="note-formula">|</span>) that shows where your next letter will appear is called the <strong>Cursor</strong>.</p>
        <table>
          <thead>
            <tr>
              <th>Key Group / Name</th>
              <th>Count / Look</th>
              <th>Special Job</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Alphabet Keys</strong></td>
              <td>26 keys (A to Z, QWERTY order)</td>
              <td>Type letters, names, and words</td>
            </tr>
            <tr>
              <td><strong>Number Keys</strong></td>
              <td>10 keys (0 to 9)</td>
              <td>Type ages, dates, and maths numbers</td>
            </tr>
            <tr>
              <td><strong>Spacebar</strong></td>
              <td>Longest key at the bottom</td>
              <td>Adds one blank space between two words</td>
            </tr>
            <tr>
              <td><strong>Enter Key</strong></td>
              <td>Big key with a bent arrow</td>
              <td>Moves the cursor down to a new line</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples &amp; Typing Practice</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Typing "I LOVE MY SCHOOL" Correctly</span>
          <p><strong>Problem:</strong> Kabir wants to type <code>I LOVE MY SCHOOL</code> without joining the words together like <code>ILOVEMYSCHOOL</code>.</p>
          <p><strong>Step-by-Step Solution:</strong></p>
          <ol>
            <li>Type <strong>I</strong> using the Alphabet key.</li>
            <li>Press the <strong>Spacebar</strong> once to leave a neat gap.</li>
            <li>Type <strong>LOVE</strong>, press <strong>Spacebar</strong>, type <strong>MY</strong>, press <strong>Spacebar</strong>, and type <strong>SCHOOL</strong>.</li>
            <li>Press <strong>Enter</strong> if he wants to start a brand-new line below!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Choosing Single-Click vs Double-Click</span>
          <p><strong>Question:</strong> On the screen you see a Paint icon. You want to <em>open</em> it. What happens if you only single-click it?</p>
          <p><strong>Solution:</strong> A <strong>single-click</strong> only highlights (selects) the Paint icon. To actually <strong>open</strong> it, you must <strong>double-click</strong> (two quick left clicks)!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Moving a Puzzle Piece in a Computer Game</span>
          <p><strong>Question:</strong> Which mouse action helps you pick up a puzzle piece on the screen and place it inside the puzzle box?</p>
          <p><strong>Solution:</strong> <strong>Drag-and-Drop!</strong> Point at the piece, press and <em>hold</em> the left mouse button, slide the mouse to the box, and release the button.</p>
        </div>

        <h2>5. Common Mistakes &amp; Posture Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Gentle Touch &amp; Common Mistakes</span>
          <ul>
            <li><strong>Do not bang the keys!</strong> Press each key softly with your fingertips.</li>
            <li><strong>Spacebar vs Enter:</strong> Use the <em>Spacebar</em> for a gap between words on the same line, and <em>Enter</em> to jump to the next line.</li>
            <li><strong>Alphabet keys are NOT in A-B-C order:</strong> They are arranged in <strong>QWERTY</strong> order so typing is faster once you practise!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Keyboard & Mouse — Action Matching Worksheet",
          description: "Quick hands-on review of mouse clicks and special keyboard keys.",
          htmlContent: `
            <h2>Keyboard &amp; Mouse Practice Sheet</h2>
            <p><span class="note-formula">Spacebar = Word Gap</span> | <span class="note-formula">Enter = New Line</span> | <span class="note-formula">Double-Click = Open</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Quick Challenge</span>
              <ul>
                <li>How many Alphabet keys are on a keyboard? &rarr; <strong>26 keys (A–Z)</strong></li>
                <li>Which is the longest key on the keyboard? &rarr; <strong>Spacebar</strong></li>
                <li>Which finger sits on the left mouse button? &rarr; <strong>Index finger</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which is the LONGEST key on the keyboard, used to put a blank space between words?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Enter key" },
            { id: "b", text: "Spacebar" },
            { id: "c", text: "Number key 0" },
            { id: "d", text: "Alphabet key Z" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Spacebar is the longest key at the bottom of the keyboard and inserts a space between words.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which mouse action opens an icon or application on the computer screen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Double-Click (two quick left clicks)" },
            { id: "b", text: "Turning the mouse upside down" },
            { id: "c", text: "Pressing Spacebar" },
            { id: "d", text: "Scrolling the wheel once" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Double-clicking (pressing the left mouse button twice quickly) opens icons, folders, and apps.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Alphabet keys on a computer keyboard are arranged in A, B, C, D order.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Standard computer keyboards arrange alphabet keys in QWERTY order, not A-B-C order.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about keyboard and mouse use:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Enter key moves the cursor to a new line" },
            { id: "b", text: "There are 26 Alphabet keys (A–Z)" },
            { id: "c", text: "Drag-and-drop moves an item from one place to another" },
            { id: "d", text: "We should bang hard on the keyboard keys" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Enter moves to a new line, there are 26 alphabet keys, and drag-and-drop moves items. Keys should always be pressed gently.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which keys on the keyboard are used to type your age, house number, and maths sums?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Number keys (0 to 9)" },
            { id: "b", text: "Spacebar" },
            { id: "c", text: "Scroll wheel" },
            { id: "d", text: "Right mouse button" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The 10 Number keys marked 0 to 9 are used for typing ages, dates, and numbers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the small blinking vertical line ( | ) that shows where your next typed letter will appear called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cursor" },
            { id: "b", text: "Scroll wheel" },
            { id: "c", text: "Double-click" },
            { id: "d", text: "Mouse pad" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The blinking vertical bar on the screen is called the cursor; it marks the exact spot where typing appears.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aarav typed 'MYNAME' without any gap and wants to move to the next line after fixing it. Which TWO keys does he need for adding a gap and moving to a new line?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Spacebar and Enter key" },
            { id: "b", text: "Number 1 and Number 2" },
            { id: "c", text: "Left button and Scroll wheel" },
            { id: "d", text: "Alphabet A and Z" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The Spacebar adds a blank space between 'MY' and 'NAME', and the Enter key moves the cursor down to a new line.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Rolling the middle wheel of the mouse up or down helps us move through a long page.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Rolling the scroll wheel between the two mouse buttons scrolls a page up or down smoothly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct matches between a mouse action and what it does:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Single-click (Left) -> Selects an icon" },
            { id: "b", text: "Double-click (Left) -> Opens a folder or app" },
            { id: "c", text: "Right-click -> Opens a shortcut menu" },
            { id: "d", text: "Drag-and-drop -> Turns off the monitor" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Single-click selects, double-click opens, and right-click shows options; drag-and-drop moves items on screen, it does not turn off the monitor.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fun with MS Paint / Tux Paint",
      description:
        "Ch. 4 — Creating colourful digital art using Pencil, Brush, Shapes, Fill Bucket, and Eraser tools.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Your Digital Art Box</h2>
        <p>Did you know you can draw, paint, and colour on a computer without spilling a single drop of paint? Programs like <strong>MS Paint</strong> and <strong>Tux Paint</strong> turn your monitor into a blank white <strong>drawing canvas</strong> and your mouse into a magic paintbrush!</p>
        <ul>
          <li>Open a drawing program and identify the <strong>Canvas</strong>, <strong>Tool Box</strong>, and <strong>Colour Palette</strong>.</li>
          <li>Use the <strong>Pencil</strong>, <strong>Brush</strong>, <strong>Shapes</strong>, <strong>Fill Bucket</strong>, and <strong>Eraser</strong> tools neatly.</li>
          <li>Fix mistakes cleanly using the <strong>Eraser</strong> or the magical <strong>Undo</strong> button.</li>
        </ul>

        <h2>2. Meet the Five Essential Paint Tools</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Paint Toolbox Parts</span>
          <ul>
            <li><strong>Drawing Area (Canvas):</strong> The big white space where all your artwork appears.</li>
            <li><strong>Colour Palette:</strong> A row of bright colour boxes at the top or bottom to pick colours.</li>
            <li><strong>Undo Button:</strong> A curved backward arrow that instantly reverses your last mistake!</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Tool Name</th>
              <th>Icon / Look</th>
              <th>What You Can Do With It</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Pencil Tool</strong></td>
              <td>Little yellow pencil</td>
              <td>Draw thin freehand lines like curves, hills, and clouds</td>
            </tr>
            <tr>
              <td><strong>Brush Tool</strong></td>
              <td>Paintbrush</td>
              <td>Paint thicker, colourful strokes (and fun stamps/patterns in Tux Paint!)</td>
            </tr>
            <tr>
              <td><strong>Shapes Tool</strong></td>
              <td>Circle, square, star, triangle</td>
              <td>Draw neat straight lines, boxes, suns, and roofs without wobbling</td>
            </tr>
            <tr>
              <td><strong>Fill with Colour (Bucket)</strong></td>
              <td>Tilted paint bucket</td>
              <td>Pour colour inside any <strong>closed</strong> shape in one click</td>
            </tr>
            <tr>
              <td><strong>Eraser Tool</strong></td>
              <td>Pink/white rubber eraser</td>
              <td>Rub out unwanted lines or mistakes on the canvas</td>
            </tr>
          </tbody>
        </table>

        <h2>3. The Golden Rule of the Fill Bucket</h2>
        <p>Why does colour sometimes spill over the whole white canvas when you click the Fill Bucket? Look at this rule:</p>
        <p><span class="note-formula">Closed Shape = Paint Stays Inside | Open Gap = Paint Leaks Everywhere!</span></p>
        <p>Always make sure the outline of your house, flower, or circle has <strong>no tiny gap</strong> before pouring colour with the Fill Bucket!</p>

        <h2>4. Worked Examples: Let's Draw Step by Step!</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Drawing a Cute House Using Shapes</span>
          <p><strong>Goal:</strong> Draw a neat house with a door and sun in MS Paint / Tux Paint.</p>
          <ol>
            <li>Pick the <strong>Rectangle</strong> tool from Shapes and drag to make the house wall.</li>
            <li>Pick the <strong>Triangle</strong> tool to place a pointed roof right on top of the rectangle.</li>
            <li>Add a small <strong>Rectangle</strong> for the door and a <strong>Circle (Oval)</strong> in the corner for a bright sun.</li>
            <li>Use the <strong>Fill Bucket</strong> with yellow, red, and brown to colour the sun, roof, and door!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Fixing a Colour Spill</span>
          <p><strong>Problem:</strong> Ananya clicked the Fill Bucket with blue inside her boat, and suddenly the <em>entire sky and background</em> turned blue!</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>First, click <strong>Undo</strong> to bring back the clean white background immediately.</li>
            <li>Look closely at the boat outline—she will spot a tiny gap where the pencil line did not touch!</li>
            <li>Close the gap using the <strong>Pencil</strong> tool, then click the <strong>Fill Bucket</strong> again. Now only the boat turns blue!</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Choosing Pencil vs Brush vs Eraser</span>
          <p><strong>Question:</strong> Which tool should Rohan pick to draw thin green grass blades, and which tool fixes one extra blade he drew by mistake?</p>
          <p><strong>Solution:</strong> Use the <strong>Pencil</strong> (or thin <strong>Brush</strong>) tool to draw the grass blades, and drag the <strong>Eraser</strong> tool gently over the extra blade to remove it.</p>
        </div>

        <h2>5. Common Mistakes &amp; Art Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Art Room Tips &amp; Mistakes to Avoid</span>
          <ul>
            <li><strong>Don't forget to check for gaps</strong> before using the Fill Bucket!</li>
            <li><strong>Erasing vs Undo:</strong> If you just made a giant mistake one second ago, <strong>Undo</strong> is much faster than rubbing the whole screen with the Eraser.</li>
            <li><strong>Save your art:</strong> Always ask your teacher how to click <em>Save</em> so your drawing does not disappear when the computer turns off.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "MS Paint / Tux Paint — Tool Match Worksheet",
          description: "Tool recognition & troubleshooting mini-worksheet for Class 1.",
          htmlContent: `
            <h2>Paint Toolbox Quick Sheet</h2>
            <p><span class="note-formula">Pencil = Thin Lines</span> | <span class="note-formula">Shapes = Neat Circles &amp; Boxes</span> | <span class="note-formula">Fill Bucket = Pour Colour</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Which Tool Should I Pick?</span>
              <ul>
                <li>To draw a perfect round sun &rarr; <strong>Oval / Circle Shape</strong></li>
                <li>To fill red inside a closed apple &rarr; <strong>Fill Bucket</strong></li>
                <li>To rub out a stray pencil mark &rarr; <strong>Eraser</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which tool in MS Paint or Tux Paint is used to fill a closed shape with colour in a single click?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Eraser Tool" },
            { id: "b", text: "Fill with Colour (Bucket) Tool" },
            { id: "c", text: "Pencil Tool" },
            { id: "d", text: "Spacebar" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Fill with Colour (Paint Bucket) tool fills any closed area with the chosen colour in one click.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which tool helps you draw neat geometric shapes like a circle, square, or triangle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shapes Tool" },
            { id: "b", text: "Eraser Tool" },
            { id: "c", text: "Magnifier" },
            { id: "d", text: "Speakers" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Shapes tool lets you draw clean circles, rectangles, triangles, stars, and straight lines.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If you leave a small open gap in a drawing, colour from the Fill Bucket can leak out onto the rest of the canvas.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! The Fill Bucket needs a completely closed boundary; otherwise the colour spreads outside through the gap.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL tools that belong inside a digital drawing program like MS Paint or Tux Paint:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pencil" },
            { id: "b", text: "Brush" },
            { id: "c", text: "Eraser" },
            { id: "d", text: "Washing Machine" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Pencil, Brush, and Eraser are standard drawing tools in MS Paint and Tux Paint.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the big white space in MS Paint where all your drawings appear called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Canvas (Drawing Area)" },
            { id: "b", text: "Spacebar" },
            { id: "c", text: "CPU Cabinet" },
            { id: "d", text: "UPS" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The large white drawing space in MS Paint or Tux Paint is called the Canvas or Drawing Area.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which button with a curved backward arrow instantly fixes the very last mistake you made on the canvas?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Undo button" },
            { id: "b", text: "Fill Bucket" },
            { id: "c", text: "Pencil tool" },
            { id: "d", text: "Shapes tool" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Undo button reverses your last step immediately if you accidentally make a wrong stroke or colour spill.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Ananya drew a house and clicked the Fill Bucket inside the roof, but suddenly the WHOLE white sky turned red! Why did that happen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "There was a tiny open gap in the roof outline" },
            { id: "b", text: "She used the Brush tool instead of the mouse" },
            { id: "c", text: "Her monitor was switched off" },
            { id: "d", text: "She clicked the Eraser tool twice" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "If a shape has even a tiny open gap, paint from the Fill Bucket leaks outside and fills the surrounding canvas!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Colour Palette lets us pick bright colours for our drawing tools.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! The Colour Palette is the row of colour boxes from which we select any colour for the Pencil, Brush, Shapes, or Fill Bucket.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about tools in MS Paint / Tux Paint:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pencil tool draws thin freehand lines like clouds and hills" },
            { id: "b", text: "Eraser tool rubs out unwanted lines" },
            { id: "c", text: "Brush tool makes thicker colourful strokes" },
            { id: "d", text: "Fill Bucket only works when your shape is left open" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Pencil draws thin lines, Eraser removes mistakes, and Brush paints thicker strokes. Fill Bucket needs a CLOSED shape so colour stays inside.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Turning On, Safety & Computer Etiquette",
      description:
        "Ch. 5 — Step-by-step power on/off order, electrical safety, healthy sitting posture, and good manners in the computer lab.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Being a Responsible Lab Star</h2>
        <p>A computer is a delicate machine that loves clean hands, calm students, and careful steps! Learning how to switch a computer <strong>ON</strong> and <strong>OFF</strong> properly—and following <strong>Computer Lab Etiquette</strong>—keeps both <em>you</em> and the <em>computer</em> safe.</p>
        <ul>
          <li>Follow the correct <strong>4-step order</strong> to turn ON a desktop computer safely.</li>
          <li>Understand why we use the <strong>Shut Down</strong> button instead of pulling out the wall plug.</li>
          <li>Practise good <strong>Do's and Don'ts</strong>, healthy posture, and screen-care habits.</li>
        </ul>

        <h2>2. How to Turn ON &amp; Turn OFF a Computer Safely</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Correct Power-ON Order (4 Steps)</span>
          <ol>
            <li><strong>Main Power Switch:</strong> Switch ON the electricity socket on the wall (with an adult or teacher nearby).</li>
            <li><strong>UPS (Uninterruptible Power Supply):</strong> Press the power button on the UPS battery backup box.</li>
            <li><strong>CPU Power Button:</strong> Press the power button on the CPU cabinet once.</li>
            <li><strong>Monitor Power Button:</strong> Switch ON the monitor and wait calmly for the Desktop screen to appear!</li>
          </ol>
        </div>

        <p>Power-ON sequence summary: <span class="note-formula">Main Switch &rarr; UPS &rarr; CPU &rarr; Monitor</span></p>

        <h3>Proper Way to Turn OFF (Shut Down)</h3>
        <p>Never switch off the wall plug directly while the computer is still working! Always click <strong>Start &rarr; Power &rarr; Shut down</strong>, wait for the monitor screen to go dark and the CPU light to turn off, and then turn off the Monitor, UPS, and Main Switch.</p>

        <h2>3. Computer Lab Do's and Don'ts Table</h2>
        <table>
          <thead>
            <tr>
              <th>Good Lab Habits (DO's)</th>
              <th>Unsafe Habits (DON'Ts)</th>
              <th>Why It Matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Walk quietly in a neat line</td>
              <td>Run, push, or shout in the lab</td>
              <td>Prevents tripping over chairs or wires</td>
            </tr>
            <tr>
              <td>Wash &amp; dry hands before touching keys</td>
              <td>Eat snacks or drink water near the desk</td>
              <td>Crumbs and spills spoil keyboards and cause shocks</td>
            </tr>
            <tr>
              <td>Sit straight with eyes level to monitor</td>
              <td>Sit too close or slouch on the chair</td>
              <td>Protects your eyes, neck, and back</td>
            </tr>
            <tr>
              <td>Cover the computer after class</td>
              <td>Touch loose plugs or bang the mouse</td>
              <td>Keeps dust away and avoids electric shock</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples &amp; Lab Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Ordering the Start-Up Steps</span>
          <p><strong>Problem:</strong> Aarush mixed up the steps to switch on his desktop: <em>(A) CPU, (B) Monitor, (C) Main Power Switch, (D) UPS</em>. Put them in the right order.</p>
          <p><strong>Solution:</strong> The correct order is <strong>C &rarr; D &rarr; A &rarr; B</strong> (Main Power Switch &rarr; UPS &rarr; CPU &rarr; Monitor).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Lunchbox Near the Keyboard!</span>
          <p><strong>Scenario:</strong> Priya brings her open water bottle and biscuit packet onto the computer table while drawing in Paint. Is this safe?</p>
          <p><strong>Solution:</strong> <strong>No!</strong> If water spills on the keyboard or CPU, it can damage the machine and cause an electric shock. Biscuit crumbs can also jam the keys. Keep food and drinks away from the computer desk!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Why Do We Use a UPS?</span>
          <p><strong>Question:</strong> What happens if the electricity suddenly goes off while you are using a desktop connected to a UPS?</p>
          <p><strong>Solution:</strong> The <strong>UPS</strong> gives backup battery power for a few extra minutes so you can save your drawing and click <strong>Shut down</strong> safely without losing your work!</p>
        </div>

        <h2>5. Common Mistakes &amp; Safety Reminders</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Safety First in the Computer Lab!</span>
          <ul>
            <li><strong>Never pull wires or touch sockets</strong>—always call your teacher or parents if a cable looks loose.</li>
            <li><strong>Never switch off the main power directly</strong> without clicking <em>Shut down</em> first; it can harm the computer's files.</li>
            <li><strong>Rest your eyes:</strong> Take short breaks when using any screen so your eyes stay fresh and healthy.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Computer Lab Etiquette — Safety Pledge Sheet",
          description: "Quick printable checklist for Class 1 computer lab manners and startup order.",
          htmlContent: `
            <h2>My Computer Lab Safety Pledge</h2>
            <p><span class="note-formula">Turn ON: Wall Switch &rarr; UPS &rarr; CPU &rarr; Monitor</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">5 Golden Lab Rules</span>
              <ol>
                <li>I enter the computer lab quietly with clean, dry hands.</li>
                <li>I sit straight and keep my eyes at a safe distance from the screen.</li>
                <li>I never bring food or drinks near the computer.</li>
                <li>I never touch electric plugs or pull cables.</li>
                <li>I always Shut Down properly and push my chair in neatly.</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which is the correct order to switch ON a desktop computer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monitor -> CPU -> UPS -> Main Switch" },
            { id: "b", text: "Main Switch -> UPS -> CPU -> Monitor" },
            { id: "c", text: "CPU -> Monitor -> Main Switch -> UPS" },
            { id: "d", text: "UPS -> Monitor -> Main Switch -> CPU" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "We start from the power source: Main Switch -> UPS -> CPU -> Monitor.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is a UPS connected to a desktop computer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To print colourful drawings" },
            { id: "b", text: "To give temporary backup power if electricity goes off" },
            { id: "c", text: "To play loud music" },
            { id: "d", text: "To wash the keyboard" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A UPS (Uninterruptible Power Supply) keeps the desktop running for a few minutes during a power cut so you can shut it down safely.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "It is completely safe to drink juice and eat biscuits while typing on the computer keyboard.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Spilling drinks or dropping crumbs onto a keyboard or CPU can damage the computer and cause electrical hazards.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL good habits to follow in a computer lab:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keep your hands clean and dry" },
            { id: "b", text: "Sit straight with good posture" },
            { id: "c", text: "Click Shut down before turning off the main switch" },
            { id: "d", text: "Pull wires and bang the mouse on the table" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Clean dry hands, upright posture, and proper Shut Down keep you and the computer safe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the proper way to turn OFF a desktop computer after you finish your drawing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Click Start -> Power -> Shut down first" },
            { id: "b", text: "Pull out the wall plug right away" },
            { id: "c", text: "Switch off only the monitor button" },
            { id: "d", text: "Press all keyboard keys together" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Always click Start -> Power -> Shut down and wait for the computer to turn off safely before switching off the Monitor, UPS, and Main Switch.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should we sit straight with our eyes level to the monitor instead of sitting too close?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It protects our eyes, neck, and back" },
            { id: "b", text: "It makes the keyboard letters bigger" },
            { id: "c", text: "It charges the UPS battery faster" },
            { id: "d", text: "It turns the monitor into a printer" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Good posture keeps our eyes, neck, and spine comfortable and healthy while working on a computer.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Kabir just washed his hands with water and they are still dripping wet. What should he do BEFORE touching the computer keyboard?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wipe his hands completely dry with a clean towel" },
            { id: "b", text: "Type quickly so the water dries on the keys" },
            { id: "c", text: "Touch the wall plug first" },
            { id: "d", text: "Pour more water on the mouse pad" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Water and electricity do not mix! Always dry your hands thoroughly before touching any electrical device or keyboard.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Covering the computer gently after class helps keep dust away from the monitor and keyboard.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Dust can harm computer parts, so covering the computer after shutting it down keeps it clean.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL unsafe actions that we must NEVER do in the computer lab:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Running or pushing near computer desks" },
            { id: "b", text: "Touching loose electrical wires or plugs" },
            { id: "c", text: "Keeping a water bottle open on the keyboard" },
            { id: "d", text: "Walking quietly in a neat line" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Running, touching loose plugs, and spilling water are unsafe. Walking quietly in a line is a good lab habit!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Ordering Steps: Thinking Like a Coder",
      description:
        "Ch. 6 — Foundational computational thinking: putting daily tasks in order (sequencing), spotting patterns, and breaking tasks into tiny clear steps.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; What Does "Thinking Like a Coder" Mean?</h2>
        <p>Computers look super smart, yet they cannot guess what you want unless you tell them <strong>every single step in the right order</strong>! Putting steps in the correct order is called <strong>Sequencing</strong>—and it is the very first superpower of every computer coder!</p>
        <ul>
          <li>Understand <strong>Sequencing</strong> as doing tasks in a sensible Step 1, Step 2, Step 3 order.</li>
          <li>Spot and complete simple <strong>repeating patterns</strong> of shapes, colours, and numbers.</li>
          <li>Fix a mixed-up set of daily instructions (simple <strong>debugging</strong>!).</li>
        </ul>

        <h2>2. Sequencing, Step-by-Step Rules &amp; Patterns</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Coder Words Made Simple</span>
          <ul>
            <li><strong>Step:</strong> One small, clear action (like "Pick up the toothbrush").</li>
            <li><strong>Sequence (Order):</strong> Doing steps from first to last without jumping around. Putting shoes on <em>before</em> socks is the wrong sequence!</li>
            <li><strong>Pattern:</strong> Something that repeats in a rule, such as <em>Red, Blue, Red, Blue</em> or <em>Circle, Square, Circle, Square</em>.</li>
            <li><strong>Debugging:</strong> Finding and fixing a mistake in the order of steps!</li>
          </ul>
        </div>

        <p>Think of coding like a recipe: <span class="note-formula">Clear Steps + Correct Order = Task Done Right!</span></p>

        <h2>3. Everyday Sequencing vs Mixed-Up Order Table</h2>
        <table>
          <thead>
            <tr>
              <th>Daily Task</th>
              <th>Correct Step-by-Step Sequence</th>
              <th>What Happens If Order Is Wrong?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Wearing Socks &amp; Shoes</strong></td>
              <td>1. Wear socks &rarr; 2. Put feet in shoes &rarr; 3. Tie laces/strap</td>
              <td>If shoes come first, socks cannot fit inside!</td>
            </tr>
            <tr>
              <td><strong>Brushing Teeth</strong></td>
              <td>1. Wet brush &rarr; 2. Put paste &rarr; 3. Brush teeth &rarr; 4. Rinse mouth</td>
              <td>Rinsing before putting paste will not clean teeth!</td>
            </tr>
            <tr>
              <td><strong>Making Lemonade</strong></td>
              <td>1. Take water &rarr; 2. Add lemon &amp; sugar &rarr; 3. Stir &rarr; 4. Drink</td>
              <td>Stirring an empty glass does nothing!</td>
            </tr>
            <tr>
              <td><strong>Moving a Toy Robot</strong></td>
              <td>1. Forward &rarr; 2. Forward &rarr; 3. Turn Right &rarr; 4. Pick Ball</td>
              <td>Turning too early makes the robot bump the wall!</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples: Think &amp; Solve Like a Coder!</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Fixing a Mixed-Up Morning Routine (Debugging)</span>
          <p><strong>Problem:</strong> Robot Robo got confused! Put these steps to wash hands in the right order:
            <em>(A) Wipe hands with towel, (B) Rub soap on hands, (C) Wet hands with water, (D) Rinse soap off with clean water</em>.</p>
          <p><strong>Step-by-Step Solution:</strong></p>
          <ol>
            <li>First, wet your hands &rarr; <strong>C</strong></li>
            <li>Next, rub soap to make bubbles &rarr; <strong>B</strong></li>
            <li>Then, rinse off all the soap &rarr; <strong>D</strong></li>
            <li>Finally, dry your hands with a towel &rarr; <strong>A</strong></li>
          </ol>
          <p>Correct Coder Sequence: <strong>C &rarr; B &rarr; D &rarr; A</strong>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Finding the Next Shape in a Pattern</span>
          <p><strong>Pattern:</strong> &#9733; Star, &#9679; Circle, &#9650; Triangle, &#9733; Star, &#9679; Circle, &#9650; Triangle, &#9733; Star, ____?</p>
          <p><strong>Solution:</strong> Look at the repeating group of 3 shapes: <em>(Star, Circle, Triangle)</em>. After <em>Star</em>, the next shape in the rule is always <strong>&#9679; Circle</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Guiding Puppy Pip to His Bone</span>
          <p><strong>Grid Puzzle:</strong> Puppy Pip is on Step 1. His bone is 2 steps ahead and then 1 step to his right. Write the exact steps for Pip.</p>
          <p><strong>Solution:</strong> <strong>Step 1:</strong> Move 1 step Forward &rarr; <strong>Step 2:</strong> Move 1 step Forward &rarr; <strong>Step 3:</strong> Turn Right &rarr; <strong>Step 4:</strong> Move 1 step Forward to reach the bone!</p>
        </div>

        <h2>5. Common Mistakes &amp; Coder Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Coder Tips &amp; Mistakes to Watch For</span>
          <ul>
            <li><strong>Don't skip tiny steps!</strong> A human knows what "wash hands" means, while a computer needs each tiny instruction in order.</li>
            <li><strong>Check every step from start to end</strong>—one swapped step (like wearing shoes before socks) breaks the whole plan!</li>
            <li><strong>Quick Revision:</strong> Sequence = Right order; Pattern = Repeating rule; Debugging = Fixing a step mistake.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Thinking Like a Coder — Sequencing & Pattern Sheet",
          description: "Extra puzzles on daily order, robot directions, and repeating patterns.",
          htmlContent: `
            <h2>Mini Coder Puzzle Sheet</h2>
            <p><span class="note-formula">Step 1 &rarr; Step 2 &rarr; Step 3 = Sequencing</span></p>
            <div class="note-box note-box-violet">
              <span class="note-box-title">Puzzle 1: Plant a Seed in Order</span>
              <p>Order: <em>(1) Dig a small hole in soil &rarr; (2) Put the seed inside &rarr; (3) Cover with soil &rarr; (4) Water gently</em>.</p>
              <p><strong>Puzzle 2: Complete the Number Pattern:</strong> 2, 4, 2, 4, 2, ___ &rarr; <strong>4</strong>!</p>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What is the correct first step before putting on your school shoes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tie the shoelaces" },
            { id: "b", text: "Put on your socks" },
            { id: "c", text: "Polish the shoe box" },
            { id: "d", text: "Run to the bus" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In the right sequence, socks must go on your feet before you wear your shoes and tie the laces.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Look at the repeating colour pattern: Red, Yellow, Blue, Red, Yellow, Blue, Red, ____. What comes next?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Blue" },
            { id: "b", text: "Red" },
            { id: "c", text: "Yellow" },
            { id: "d", text: "Green" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The repeating group is (Red, Yellow, Blue). After Red, the next colour in the pattern is Yellow.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Computers can easily guess what you mean even if you give steps in the wrong order.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Computers follow instructions strictly in the order given, so sequencing steps properly is essential.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL actions that show 'Thinking Like a Coder':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Putting steps in the right order (Sequencing)" },
            { id: "b", text: "Spotting a repeating pattern" },
            { id: "c", text: "Finding and fixing a wrong step (Debugging)" },
            { id: "d", text: "Skipping half the steps randomly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sequencing, pattern recognition, and debugging are core computational thinking skills.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What do coders call finding and fixing a mistake in the order of steps?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Debugging" },
            { id: "b", text: "Painting" },
            { id: "c", text: "Printing" },
            { id: "d", text: "Scrolling" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Debugging means spotting a mistake in instructions and fixing it so the task works properly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which shape comes next in the pattern: Circle, Square, Triangle, Circle, Square, ____?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Triangle" },
            { id: "b", text: "Circle" },
            { id: "c", text: "Square" },
            { id: "d", text: "Star" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The 3-shape group 'Circle, Square, Triangle' repeats in order, so after Square comes Triangle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Here are mixed-up steps to brush teeth: (1) Rinse mouth, (2) Put paste on wet brush, (3) Brush teeth gently. Which is the CORRECT order?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 -> 3 -> 1" },
            { id: "b", text: "1 -> 2 -> 3" },
            { id: "c", text: "3 -> 1 -> 2" },
            { id: "d", text: "2 -> 1 -> 3" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "First put toothpaste on the wet brush (2), then brush your teeth gently (3), and finally rinse your mouth (1).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Doing steps from first to last in a sensible order without jumping around is called sequencing.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Yes! Sequencing means arranging clear steps in the right order from start to finish.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL steps that are in the RIGHT sequence to make a glass of sweet lemonade:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Step 1: Pour clean water into a glass" },
            { id: "b", text: "Step 2: Add lemon juice and sugar" },
            { id: "c", text: "Step 3: Stir well with a spoon" },
            { id: "d", text: "Step 1: Drink the empty glass before adding water" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "To make lemonade properly, we take water first, add lemon juice and sugar, and then stir before drinking.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
