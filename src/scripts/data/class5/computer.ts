import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS5_COMPUTER: SeedSubjectSpec = {
  name: "Computer & Digital Skills",
  description:
    "Upper-Preparatory ICT & Computational Thinking (Class 5) — Evolution & Generations of Computers, Algorithms & Flowcharts, Word Tables & Mail Merge, Interactive Presentations, Spreadsheets (Cells, SUM/AVERAGE), Scratch Variables & Conditions, Internet Services/Email/Search, and Digital Footprint & Online Safety.",
  books: [
    {
      title: "Class 5 Computer & Digital Skills — Algorithms, Spreadsheets, Scratch & Cyber Guide",
      author: "EduPulse Preparatory ICT & Coding Faculty",
      publisher: "EduPulse NCF-SE Study Series",
      language: "English",
      description:
        "Complete Class 5 ICT & Coding handbook covering Computer Generations, Algorithms & Flowcharts, Word Tables & Mail Merge, Interactive Slide Animations, Spreadsheets & Formulas, Scratch Variables/Conditions/Sound, Email & Smart Search, and Digital Footprint.",
      fileName: "class5-computer-digital-skills-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Computer History, Algorithms & Office Productivity (Ch. 1 - 5)",
          lines: [
            "1. Evolution & Generations of Computers: Abacus -> Pascaline -> Charles Babbage (Difference/Analytical Engine, Father of Computer) & Ada Lovelace (First Programmer); Generations 1 (Vacuum Tubes) -> 2 (Transistors) -> 3 (ICs) -> 4 (Microprocessors) -> 5 (AI & Quantum).",
            "2. Algorithms & Flowcharts: Step-by-step finite problem solving; Flowchart symbols: Oval (Start/Stop), Parallelogram (Input/Output), Rectangle (Process), Diamond (Decision Yes/No), Flow Arrows.",
            "3. Tables, Mail Merge & Page Layout: Tables (Rows & Columns, Merge/Split cells, Shading); Headers & Footers; Page Breaks; Mail Merge (Main Document + Data Source + Merge Fields).",
            "4. Interactive Presentations: Slide Transitions (between slides) vs Object Animations (Entrance/Emphasis/Exit on text/images), Triggering Audio/Video clips, Rehearsing timings.",
            "5. Introduction to Spreadsheets: Workbook & Worksheet, Rows (1,2,3...), Columns (A,B,C...), Cell Address (B4), Active Cell, Range (A1:A5), Formulas starting with '=', =SUM(), =AVERAGE(), =MIN(), =MAX().",
          ],
        },
        {
          heading: "Part II: Scratch Logic, Internet Services & Digital Footprint (Ch. 6 - 8)",
          lines: [
            "6. Scratch Programming (Variables, Conditions & Sound): Variables (Score, Lives, Timer), Conditional blocks (if-then, if-then-else), Sensing (touching?), Sound blocks (play sound until done, notes).",
            "7. Internet Services, Email & Search Skills: Email anatomy (To, Cc, Bcc, Subject, Attachment), Netiquette, Video Conferencing & Cloud Collaboration, Smart Search Operators (\"exact phrase\", -exclude, site:).",
            "8. Digital Footprint & Online Safety: Active vs Passive footprint, Two-Factor Authentication (2FA), Phishing awareness, Copyright & Creative Commons, Healthy screen balance.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 5 Computer & Digital Skills — Unit Test 1 (Generations, Flowcharts, Docs & Slides)",
      description:
        "Covers Chapters 1 to 4: Evolution & Generations of Computers, Algorithms & Flowcharts, Word Tables & Mail Merge, and Interactive Presentations.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Evolution of Computers & Generations",
        "Algorithms & Flowcharts",
        "Tables, Mail Merge Basics & Page Layout in Word Processing",
        "Interactive Presentations",
      ],
    },
    {
      title: "Class 5 Computer & Digital Skills — Unit Test 2 (Spreadsheets, Scratch, Email & Safety)",
      description:
        "Covers Chapters 5 to 8: Introduction to Spreadsheets, Scratch Variables & Conditions, Internet Services & Search Skills, and Digital Footprint & Online Safety.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Introduction to Spreadsheets",
        "Scratch Programming: Variables, Conditions & Sound",
        "Internet Services, Email & Search Skills",
        "Digital Footprint & Online Safety",
      ],
    },
  ],
  chapters: [
    {
      title: "Evolution of Computers & Generations",
      description:
        "Ch. 1 — Journey from early counting tools (Abacus, Pascaline, Analytical Engine) to the Five Generations of modern AI computers.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; From Beads to Artificial Intelligence!</h2>
        <p>The sleek tablet or laptop on your desk didn't appear overnight! Thousands of years ago, humans counted on pebbles and wooden beads. Over centuries, brilliant inventors built mechanical gear calculators, room-sized electronic brains, tiny microchips, and today's <strong>AI-powered</strong> smart devices. Let's trace this exciting journey across history!</p>
        <ul>
          <li>Trace early computing milestones: <strong>Abacus, Pascaline, Napier's Bones,</strong> and <strong>Analytical Engine</strong>.</li>
          <li>Recognise pioneers <strong>Charles Babbage</strong> ("Father of the Computer") and <strong>Ada Lovelace</strong> ("World's First Computer Programmer").</li>
          <li>Compare the <strong>Five Generations of Computers</strong> by their core electronic technology, size, speed, and examples.</li>
        </ul>

        <h2>2. Early Calculating Pioneers &amp; Milestones</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Famous Pre-Computer Milestones</span>
          <ul>
            <li><strong>Abacus (~2400 BCE):</strong> The earliest known counting frame made of beads sliding on wooden rods—still taught for super-fast mental maths!</li>
            <li><strong>Napier's Bones (1617):</strong> Carved rods invented by John Napier to speed up multiplication and division.</li>
            <li><strong>Pascaline (1642):</strong> First mechanical gear-driven adding/subtracting calculator invented by Blaise Pascal.</li>
            <li><strong>Difference Engine &amp; Analytical Engine (1820s–1830s):</strong> Designed by <strong>Charles Babbage</strong> (the <em>Father of the Computer</em>) with Input, Memory, Mill (CPU), and Output—the exact blueprint of modern computers!</li>
            <li><strong>Ada Lovelace (1843):</strong> Wrote the very first step-by-step algorithm intended for Babbage's Analytical Engine, making her the <em>World's First Programmer</em>!</li>
          </ul>
        </div>

        <h2>3. The Five Generations of Electronic Computers Table</h2>
        <table>
          <thead>
            <tr>
              <th>Generation</th>
              <th>Time Period (Approx.)</th>
              <th>Core Technology</th>
              <th>Size, Speed &amp; Key Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1st Generation</strong></td>
              <td>1940s – 1956</td>
              <td><strong>Vacuum Tubes</strong></td>
              <td>Huge room-sized, very hot, slow; e.g., <em>ENIAC, UNIVAC I</em></td>
            </tr>
            <tr>
              <td><strong>2nd Generation</strong></td>
              <td>1956 – 1963</td>
              <td><strong>Transistors</strong></td>
              <td>Smaller, faster, cooler, used assembly/early high-level languages; e.g., <em>IBM 1401</em></td>
            </tr>
            <tr>
              <td><strong>3rd Generation</strong></td>
              <td>1964 – 1971</td>
              <td><strong>Integrated Circuits (ICs)</strong></td>
              <td>Silicon chips holding many transistors; introduced keyboards &amp; monitors; e.g., <em>IBM 360</em></td>
            </tr>
            <tr>
              <td><strong>4th Generation</strong></td>
              <td>1971 – Present</td>
              <td><strong>Microprocessors (VLSI)</strong></td>
              <td>Personal Computers (PCs), laptops, tablets; millions of transistors on one chip; e.g., <em>Apple II, IBM PC, Intel Core</em></td>
            </tr>
            <tr>
              <td><strong>5th Generation</strong></td>
              <td>Present &amp; Future</td>
              <td><strong>Artificial Intelligence (AI) &amp; ULSI / Quantum</strong></td>
              <td>Voice assistants, smart robotics, image recognition, self-learning systems</td>
            </tr>
          </tbody>
        </table>
        <p>Generation memory chain: <span class="note-formula">Vacuum Tubes &rarr; Transistors &rarr; ICs &rarr; Microprocessors &rarr; AI</span></p>

        <h2>4. Worked Examples &amp; History Detective Challenges</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Ordering Technologies From Oldest to Newest</span>
          <p><strong>Task:</strong> Put these four technologies in chronological order: <em>Microprocessor, Vacuum Tube, Integrated Circuit (IC), Transistor</em>.</p>
          <p><strong>Solution:</strong> <strong>1. Vacuum Tube</strong> (1st Gen) &rarr; <strong>2. Transistor</strong> (2nd Gen) &rarr; <strong>3. Integrated Circuit</strong> (3rd Gen) &rarr; <strong>4. Microprocessor</strong> (4th Gen)!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Did First-Generation Computers Fill Entire Rooms?</span>
          <p><strong>Question:</strong> ENIAC weighed nearly 30 tons and filled a large hall, whereas today's smartphone fits in a pocket and is millions of times faster. What caused this huge change?</p>
          <p><strong>Solution:</strong> ENIAC used nearly 18,000 fragile glass <strong>Vacuum Tubes</strong> that took huge space and electricity. Replacing them with tiny <strong>Transistors</strong>, then packing thousands onto silicon <strong>Integrated Circuits (ICs)</strong>, and later packing billions onto <strong>Microprocessors</strong> shrank computers from giant halls down to wristwatches and phones!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Spotting 5th Generation AI in Daily Life</span>
          <p><strong>Question:</strong> Give two examples of 5th Generation AI features you might see around you today.</p>
          <p><strong>Solution:</strong> (1) Voice assistants understanding spoken questions; (2) Translation apps reading street signs in another language or medical AI helping doctors inspect X-rays!</p>
        </div>

        <h2>5. Common Mistakes &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for History Mix-Ups!</span>
          <ul>
            <li><strong>Charles Babbage vs Blaise Pascal:</strong> Pascal built the mechanical <em>Pascaline</em> calculator; Babbage designed the programmable <em>Analytical Engine</em> (Father of Computer).</li>
            <li><strong>IC vs Microprocessor:</strong> 3rd Gen introduced <em>Integrated Circuits (ICs)</em>; 4th Gen put the entire CPU onto a single VLSI <em>Microprocessor</em> chip, making home PCs possible!</li>
            <li><strong>Quick Mnemonic:</strong> <strong>V-T-I-M-A</strong> = <em>Very Tall Iguanas Make Art</em> (Vacuum Tubes, Transistors, ICs, Microprocessors, AI).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Evolution & Generations — Timeline Revision Sheet",
          description: "Quick mnemonic and timeline summary of pioneers and the 5 computer generations.",
          htmlContent: `
            <h2>Computer Generations Cheat Sheet</h2>
            <p><span class="note-formula">V-T-I-M-A: Vacuum Tubes &rarr; Transistors &rarr; ICs &rarr; Microprocessors &rarr; AI</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Pioneers to Remember</span>
              <ul>
                <li><strong>Blaise Pascal:</strong> Pascaline (1642)</li>
                <li><strong>Charles Babbage:</strong> Father of the Computer (Analytical Engine)</li>
                <li><strong>Ada Lovelace:</strong> World's First Computer Programmer</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Who is honoured as the 'Father of the Computer' for designing the Analytical Engine?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Blaise Pascal" },
            { id: "b", text: "Charles Babbage" },
            { id: "c", text: "John Napier" },
            { id: "d", text: "Alan Turing" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Charles Babbage designed the Difference Engine and Analytical Engine, earning the title Father of the Computer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which electronic component was the main technology of THIRD Generation computers (1964–1971)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vacuum Tubes" },
            { id: "b", text: "Transistors" },
            { id: "c", text: "Integrated Circuits (ICs)" },
            { id: "d", text: "Mechanical Gears" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "First Gen used Vacuum Tubes, Second Gen used Transistors, Third Gen used Integrated Circuits (ICs), and Fourth Gen used Microprocessors.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Ada Lovelace is recognised as the world's first computer programmer because she wrote an algorithm for the Analytical Engine.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Ada Lovelace wrote the first published algorithm meant to run on Babbage's Analytical Engine in 1843.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true matches between Computer Generations and their core technologies:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1st Generation — Vacuum Tubes" },
            { id: "b", text: "2nd Generation — Transistors" },
            { id: "c", text: "4th Generation — Microprocessors" },
            { id: "d", text: "5th Generation — Wooden Abacus Beads" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "1st Gen = Vacuum Tubes, 2nd Gen = Transistors, 4th Gen = Microprocessors; 5th Gen focuses on Artificial Intelligence (AI), not the Abacus.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which 17th-century mechanical gear-driven calculator was invented by Blaise Pascal in 1642 for adding and subtracting?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pascaline" },
            { id: "b", text: "ENIAC" },
            { id: "c", text: "IBM 360" },
            { id: "d", text: "Apple II" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Blaise Pascal invented the Pascaline in 1642 using toothed mechanical gears for addition and subtraction; ENIAC, IBM 360, and Apple II are 20th-century electronic computers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which core technology powered Fourth Generation personal computers (such as the Apple II and IBM PC) starting in 1971?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wooden beads on rods" },
            { id: "b", text: "Microprocessors (VLSI)" },
            { id: "c", text: "Room-sized Vacuum Tubes" },
            { id: "d", text: "Mechanical steam gears" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Fourth Generation computers (1971–Present) placed millions of transistors onto a single VLSI Microprocessor chip, making compact personal computers possible.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did First Generation computers like ENIAC fill entire rooms, weigh nearly 30 tons, and heat up quickly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They stored millions of high-definition videos" },
            { id: "b", text: "They used nearly 18,000 large, fragile glass Vacuum Tubes that consumed huge electricity" },
            { id: "c", text: "They were built out of heavy stone abacus frames" },
            { id: "d", text: "They ran too many voice-assistant AI apps at once" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "ENIAC relied on ~18,000 bulky Vacuum Tubes that occupied whole halls and generated immense heat until Transistors, ICs, and Microprocessors shrank computers.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Abacus (~2400 BCE) is a Fifth Generation Artificial Intelligence computer built with silicon microprocessors.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! The Abacus is the earliest mechanical counting frame made of beads sliding on wooden rods, whereas Fifth Generation computers use AI and ULSI/Quantum chips.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about computing pioneers and Fifth Generation systems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "John Napier invented Napier's Bones (1617) to speed up multiplication and division" },
            { id: "b", text: "Babbage's Analytical Engine included Input, Memory, Mill (CPU), and Output" },
            { id: "c", text: "Fifth Generation AI systems power voice assistants, image recognition, and self-learning robotics" },
            { id: "d", text: "Vacuum Tubes were smaller and cooler than modern Microprocessors" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Napier's Bones (1617), the Analytical Engine's CPU/Memory blueprint, and 5th Gen AI applications are all accurate; Vacuum Tubes were far larger and hotter than Microprocessors.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Algorithms & Flowcharts",
      description:
        "Ch. 2 — Writing clear step-by-step Algorithms and drawing standard Flowcharts with Start/Stop, Input/Output, Process, and Decision boxes.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Designing Solutions Before Coding!</h2>
        <p>Before engineers build a bridge, they draw a blueprint! Before coders write a single Scratch script or Python program, they plan the logic using an <strong>Algorithm</strong> (clear numbered steps in plain English) and a <strong>Flowchart</strong> (a visual diagram made of standard shapes connected by arrows). Planning first prevents bugs and makes complex problems easy!</p>
        <ul>
          <li>Write clear, finite, step-by-step <strong>Algorithms</strong> for everyday and mathematical problems.</li>
          <li>Identify and draw all standard <strong>Flowchart symbols</strong> accurately.</li>
          <li>Trace both <strong>Sequential</strong> and <strong>Branching (Decision)</strong> flowcharts step by step.</li>
        </ul>

        <h2>2. Algorithm Rules &amp; Standard Flowchart Shapes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">What Makes a Good Algorithm?</span>
          <ul>
            <li><strong>Clear &amp; Unambiguous:</strong> Every step says exactly one action (e.g., <code>Input A, B</code>; <code>Sum = A + B</code>).</li>
            <li><strong>Correct Sequence:</strong> Steps follow logical order from Start to Stop.</li>
            <li><strong>Finite:</strong> An algorithm must always finish in a limited number of steps!</li>
          </ul>
        </div>

        <h2>3. Standard Flowchart Symbols Table</h2>
        <table>
          <thead>
            <tr>
              <th>Symbol Name</th>
              <th>Shape</th>
              <th>Exact Purpose</th>
              <th>Example Text Inside Box</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Terminal (Start / Stop)</strong></td>
              <td>Rounded Oval / Pill</td>
              <td>Marks the beginning and end of the flowchart</td>
              <td><code>Start</code> or <code>Stop</code></td>
            </tr>
            <tr>
              <td><strong>Input / Output</strong></td>
              <td>Slanted Parallelogram</td>
              <td>Takes data from user OR displays the result</td>
              <td><code>Input Length, Breadth</code> / <code>Print Area</code></td>
            </tr>
            <tr>
              <td><strong>Process</strong></td>
              <td>Rectangle</td>
              <td>Calculations, formulas, or assigning values</td>
              <td><code>Area = Length &times; Breadth</code></td>
            </tr>
            <tr>
              <td><strong>Decision</strong></td>
              <td>Diamond</td>
              <td>Asks a Yes/No (True/False) question with TWO outgoing arrows</td>
              <td><code>Is Marks &ge; 40?</code> (Yes / No)</td>
            </tr>
            <tr>
              <td><strong>Flow Lines (Arrows)</strong></td>
              <td>Arrows (&rarr;, &darr;)</td>
              <td>Connects shapes and shows the exact direction of flow</td>
              <td>Points from one step to the next</td>
            </tr>
          </tbody>
        </table>
        <p>Golden Flowchart rule: <span class="note-formula">Oval = Start/Stop | Parallelogram = In/Out | Rectangle = Process | Diamond = Yes/No Decision</span></p>

        <h2>4. Worked Examples: Algorithms &amp; Flowcharts in Action</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Algorithm &amp; Flowchart for Area of a Rectangle</span>
          <p><strong>Algorithm:</strong></p>
          <ol>
            <li><strong>Start</strong> (Oval)</li>
            <li><strong>Input</strong> Length <code>L</code> and Breadth <code>B</code> (Parallelogram)</li>
            <li><strong>Calculate</strong> <code>Area = L &times; B</code> (Rectangle — Process)</li>
            <li><strong>Display</strong> <code>Area</code> (Parallelogram — Output)</li>
            <li><strong>Stop</strong> (Oval)</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Flowchart With a Decision Box (Pass or Retry?)</span>
          <p><strong>Problem:</strong> Check if a student's quiz score <code>M</code> is <code>40</code> or higher. If yes, print <em>"Pass!"</em>; otherwise print <em>"Try Again!"</em>.</p>
          <ol>
            <li><strong>Start</strong> (Oval) &rarr; <strong>Input M</strong> (Parallelogram)</li>
            <li><strong>Decision Diamond:</strong> <code>Is M &ge; 40?</code></li>
            <li><strong>YES arrow</strong> &rarr; Output box: <code>Print "Pass!"</code> &rarr; <strong>Stop</strong></li>
            <li><strong>NO arrow</strong> &rarr; Output box: <code>Print "Try Again!"</code> &rarr; <strong>Stop</strong></li>
          </ol>
          <p>Trace test: If <code>M = 35</code>, the diamond checks <code>35 &ge; 40?</code> (False/No), so it follows the <strong>NO</strong> branch and prints <em>"Try Again!"</em>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Finding the Larger of Two Numbers</span>
          <p><strong>Question:</strong> In a flowchart comparing two distinct numbers <code>A</code> and <code>B</code>, what shape asks <code>Is A &gt; B?</code>, and what shapes print the winner?</p>
          <p><strong>Solution:</strong> <code>Is A &gt; B?</code> goes inside a <strong>Diamond (Decision box)</strong>. On the <strong>Yes</strong> arrow, a <strong>Parallelogram</strong> prints <code>A</code>; on the <strong>No</strong> arrow, a <strong>Parallelogram</strong> prints <code>B</code>; both paths then join into the <strong>Oval (Stop)</strong>!</p>
        </div>

        <h2>5. Common Mistakes &amp; Flowchart Rules</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Flowchart Mistakes!</span>
          <ul>
            <li><strong>Putting Input or Print inside a Rectangle!</strong> Remember: calculations go in a <strong>Rectangle</strong>, while <em>Input</em> and <em>Print/Display</em> belong in a slanted <strong>Parallelogram</strong>.</li>
            <li><strong>Forgetting Yes/No labels on Decision arrows:</strong> A Diamond always needs clearly labelled outgoing branches (<code>Yes</code> / <code>No</code> or <code>True</code> / <code>False</code>).</li>
            <li><strong>Never leave boxes disconnected:</strong> Every step (except Start) needs an incoming arrow, and every step (except Stop) needs an outgoing arrow!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Algorithms & Flowcharts — Symbol & Trace Worksheet",
          description: "Quick symbol chart and dry-run tracing practice for Class 5.",
          htmlContent: `
            <h2>Flowchart Symbols Quick Sheet</h2>
            <p><span class="note-formula">Oval = Start/Stop</span> | <span class="note-formula">Parallelogram = Input/Output</span> | <span class="note-formula">Rectangle = Process</span> | <span class="note-formula">Diamond = Decision</span></p>
            <div class="note-box note-box-violet">
              <span class="note-box-title">Quick Dry-Run Practice</span>
              <p>Algorithm: <code>1. A = 10; 2. B = 4; 3. C = A * B; 4. Print C - 5</code> &rarr; Output is <strong>35</strong> (40 - 5 = 35)!</p>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which Flowchart symbol is used to ask a Yes/No (True/False) question where the flow branches into two paths?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Oval" },
            { id: "b", text: "Rectangle" },
            { id: "c", text: "Diamond" },
            { id: "d", text: "Parallelogram" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A Diamond represents a Decision box with two labelled branches (such as Yes/No or True/False).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a flowchart, which symbol should hold the instruction 'Input Temperature' or 'Print Result'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Parallelogram" },
            { id: "b", text: "Rectangle" },
            { id: "c", text: "Diamond" },
            { id: "d", text: "Oval" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A Parallelogram is used for both Input (reading values) and Output (printing/displaying results).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A Rectangle is used in a flowchart to show mathematical calculations and processing steps like 'Sum = A + B'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Rectangles are Process boxes used for computations and assigning values.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Algorithms and Flowcharts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "An algorithm must have clear, finite steps in the right order" },
            { id: "b", text: "Ovals represent Start and Stop in a flowchart" },
            { id: "c", text: "Flow lines (arrows) show the direction of execution" },
            { id: "d", text: "A flowchart can skip Start and Stop boxes completely" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Algorithms are finite and ordered; Ovals mark Start/Stop; Arrows show flow direction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Flowchart symbol marks the beginning ('Start') and ending ('Stop') of a program's flow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rounded Oval (Terminal)" },
            { id: "b", text: "Diamond" },
            { id: "c", text: "Rectangle" },
            { id: "d", text: "Slanted Parallelogram" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A Rounded Oval (Terminal box) marks Start and Stop; Diamonds are Decisions, Rectangles are Processes, and Parallelograms are Input/Output.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Trace this algorithm step by step: 1. A = 10; 2. B = 4; 3. C = A * B; 4. Print C - 5. What output does it display?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "35" },
            { id: "c", text: "40" },
            { id: "d", text: "45" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "First C = 10 * 4 = 40; then C - 5 = 40 - 5 = 35, so 35 is printed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a flowchart with the Decision box 'Is M >= 40?' (Yes prints 'Pass!', No prints 'Try Again!'), what happens when M = 35?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It follows the YES branch and prints 'Pass!'" },
            { id: "b", text: "It follows the NO branch and prints 'Try Again!'" },
            { id: "c", text: "It stops at the Input box without checking the Diamond" },
            { id: "d", text: "It prints both 'Pass!' and 'Try Again!'" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Since 35 >= 40 is False, the flowchart takes the NO arrow from the Decision Diamond and prints 'Try Again!'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Writing 'Input Length, Breadth' inside a Rectangle instead of a Parallelogram follows standard flowchart symbol rules.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Rectangles are only for Process/calculation steps; Input and Output instructions always belong in a slanted Parallelogram.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL mistakes that make an Algorithm or Flowchart incorrect:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Leaving flowchart boxes disconnected without Flow Lines (arrows)" },
            { id: "b", text: "Forgetting Yes/No (True/False) labels on outgoing arrows from a Diamond" },
            { id: "c", text: "Writing an endless algorithm that is not finite and never reaches Stop" },
            { id: "d", text: "Using a Rectangle for 'Area = L x B'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Disconnected boxes, unlabelled Decision branches, and non-finite steps are classic bugs; using a Rectangle for 'Area = L x B' is completely correct.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Tables, Mail Merge Basics & Page Layout in Word Processing",
      description:
        "Ch. 3 — Mastering professional documents with Tables (rows, columns, merge cells), Page Layout (Headers/Footers, Page Breaks), and Mail Merge basics.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Building Structured Documents</h2>
        <p>When your class teacher creates a school timetable, a marks list, or 40 personalised Annual Day invitations with every parent's name printed neatly at the top, they don't type 40 separate letters by hand! Word processors give us <strong>Tables</strong>, <strong>Page Layout tools</strong>, and <strong>Mail Merge</strong> to organise data cleanly and automate repetitive letters.</p>
        <ul>
          <li>Insert and customise <strong>Tables</strong> (rows, columns, cells, merge/split cells, cell shading &amp; borders).</li>
          <li>Format multi-page documents using <strong>Headers, Footers, Page Numbers,</strong> and <strong>Page Breaks</strong>.</li>
          <li>Understand how <strong>Mail Merge</strong> combines a <strong>Main Document</strong> and a <strong>Data Source</strong> to create personalised letters or certificates in seconds.</li>
        </ul>

        <h2>2. Tables, Page Layout &amp; Mail Merge Explained</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Concepts</span>
          <ul>
            <li><strong>Table:</strong> A grid made of horizontal <strong>Rows</strong> and vertical <strong>Columns</strong>. Each little box where a row and column meet is called a <strong>Cell</strong>!</li>
            <li><strong>Merge Cells:</strong> Joins two or more adjacent cells into one big cell (great for a wide timetable title across all columns!).</li>
            <li><strong>Split Cells:</strong> Divides one cell into smaller rows or columns.</li>
            <li><strong>Header &amp; Footer:</strong> Special areas at the top (<em>Header</em>) and bottom (<em>Footer</em>) of every page—ideal for chapter titles, school names, and automatic <strong>Page Numbers</strong>!</li>
            <li><strong>Page Break (<code>Ctrl + Enter</code>):</strong> Cleanly pushes your cursor to the top of the next page without pressing Enter 20 times!</li>
          </ul>
        </div>

        <h3>How Mail Merge Works (3 Simple Parts)</h3>
        <table>
          <thead>
            <tr>
              <th>Mail Merge Component</th>
              <th>What It Holds</th>
              <th>Real-Life Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Main Document</strong></td>
              <td>The common letter/certificate wording shared by everyone</td>
              <td><em>"Dear &laquo;ParentName&raquo;, You are invited to Annual Day for &laquo;StudentName&raquo; of Class &laquo;Class&raquo;."</em></td>
            </tr>
            <tr>
              <td><strong>2. Data Source</strong></td>
              <td>A table/spreadsheet listing each person's details</td>
              <td>Columns: <code>ParentName | StudentName | Class</code> (35 rows for 35 students)</td>
            </tr>
            <tr>
              <td><strong>3. Merge Fields &amp; Output</strong></td>
              <td>Placeholders replaced automatically to produce 35 unique letters!</td>
              <td>Letter 1 says <em>"Dear Mrs. Verma... Aarav of Class 5A"</em>, Letter 2 says <em>"Dear Mr. Rao..."</em></td>
            </tr>
          </tbody>
        </table>
        <p>Mail Merge formula: <span class="note-formula">Main Document + Data Source (with Merge Fields) = Personalised Letters!</span></p>

        <h2>4. Worked Examples &amp; Document Engineering</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Designing a 5-Day Class Timetable Table</span>
          <p><strong>Task:</strong> Create a timetable with a top banner saying <code>CLASS 5A TIMETABLE</code> above 6 columns (Day + 5 Periods) and 5 weekday rows.</p>
          <ol>
            <li>Click <strong>Insert &rarr; Table</strong> and pick <strong>6 columns &times; 6 rows</strong> (1 title row + 5 day rows, or add a header row for Periods).</li>
            <li>Select all 6 cells in Row 1, right-click, and choose <strong>Merge Cells</strong> so <code>CLASS 5A TIMETABLE</code> spans cleanly across the whole top!</li>
            <li>Apply light blue <strong>Cell Shading</strong> to Row 1 and press <strong>Tab</strong> to hop smoothly from cell to cell while typing subjects!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Use Ctrl + Enter Instead of Pressing Enter 15 Times?</span>
          <p><strong>Problem:</strong> Meera wants Chapter 2 to begin at the top of Page 2, so she presses Enter 15 times. Later, she adds 3 lines to Chapter 1—and suddenly Chapter 2 slides awkwardly down into the middle of Page 2!</p>
          <p><strong>Solution:</strong> Always insert a <strong>Page Break (Ctrl + Enter)</strong> after Chapter 1! No matter how much you edit Chapter 1, Chapter 2 always starts cleanly right at the top of a fresh page.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Printing 50 Science Fair Certificates With Mail Merge</span>
          <p><strong>Question:</strong> Your teacher has an Excel/table list of 50 winners and 1 certificate template. Which feature prints all 50 personalised certificates automatically?</p>
          <p><strong>Solution:</strong> <strong>Mail Merge!</strong> The certificate design is the <strong>Main Document</strong>, the 50-row spreadsheet is the <strong>Data Source</strong>, and <code>&laquo;WinnerName&raquo;</code> is the <strong>Merge Field</strong>.</p>
        </div>

        <h2>5. Common Mistakes &amp; Word Layout Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Layout Errors!</span>
          <ul>
            <li><strong>Pressing Enter inside a table cell widens the cell downward!</strong> Use the <strong>Tab</strong> key (or Arrow keys) to move to the next cell; pressing <em>Tab</em> in the very last bottom-right cell even adds a brand-new row automatically!</li>
            <li><strong>Typing "Page 1" manually in the footer:</strong> If you type "Page 1" manually, EVERY page will say "Page 1"! Use <strong>Insert &rarr; Page Number</strong> inside the Footer so pages number themselves 1, 2, 3...</li>
            <li><strong>Rows go sideways (horizontal); Columns go up-and-down (vertical)</strong>—remember columns like temple pillars!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Word Tables & Mail Merge — Quick Reference",
          description: "Quick summary of table navigation, headers/footers, page breaks, and Mail Merge.",
          htmlContent: `
            <h2>Tables, Layout &amp; Mail Merge Sheet</h2>
            <p><span class="note-formula">Tab = Next Table Cell</span> | <span class="note-formula">Ctrl+Enter = Page Break</span> | <span class="note-formula">Columns = Vertical Pillars</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">3 Parts of Mail Merge</span>
              <ol>
                <li><strong>Main Document:</strong> Fixed letter/certificate layout</li>
                <li><strong>Data Source:</strong> Table/list of names &amp; details</li>
                <li><strong>Merged Document:</strong> Individual copies for every recipient</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "In a Word Processor Table, which command combines two or more adjacent cells into one single larger cell?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Split Cells" },
            { id: "b", text: "Merge Cells" },
            { id: "c", text: "Page Break" },
            { id: "d", text: "Header" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Merge Cells joins multiple selected cells into one single cell (useful for table banners/headers).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Mail Merge, what do we call the table or list containing each recipient's unique name, class, or address?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Data Source" },
            { id: "b", text: "Footer" },
            { id: "c", text: "Page Orientation" },
            { id: "d", text: "Slide Transition" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Data Source holds the variable records (names, addresses, marks) merged into the Main Document.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Pressing Ctrl + Enter inserts a clean Page Break so the next section always begins at the top of a new page.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Ctrl + Enter inserts a hard Page Break cleanly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Word Tables and Page Layout:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A Cell is the intersection of a Row and a Column" },
            { id: "b", text: "Headers appear at the top margin of pages; Footers appear at the bottom" },
            { id: "c", text: "Pressing Tab moves the cursor to the next table cell" },
            { id: "d", text: "Mail Merge requires retyping every single letter manually one by one" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Cell = Row x Column intersection, Headers/Footers repeat at top/bottom margins, and Tab advances cells. Mail Merge automates personalised copies!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What happens when you press the 'Tab' key while your cursor is inside the very last bottom-right cell of a Word table?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It deletes the entire table" },
            { id: "b", text: "It automatically adds a brand-new row at the bottom of the table" },
            { id: "c", text: "It inserts a Page Break" },
            { id: "d", text: "It launches Mail Merge" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Pressing Tab moves from cell to cell, and pressing Tab in the bottom-right cell automatically appends a new row.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Mail Merge, what is the role of the 'Main Document'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It stores only the list of 50 winners' names without any letter text" },
            { id: "b", text: "It holds the common letter or certificate wording and Merge Field placeholders shared by all recipients" },
            { id: "c", text: "It splits one table cell into smaller columns" },
            { id: "d", text: "It numbers pages automatically in the Header" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Main Document contains the fixed template text plus placeholders (like <<WinnerName>>) that get filled from the Data Source.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should you use 'Insert -> Page Number' inside a Footer instead of typing 'Page 1' manually?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Manual text in a Footer repeats 'Page 1' identically on every single page, whereas automatic Page Numbers count 1, 2, 3..." },
            { id: "b", text: "Manual typing cannot be centred" },
            { id: "c", text: "Automatic Page Numbers hide the Header" },
            { id: "d", text: "Manual text automatically deletes Page 2" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Footer text repeats verbatim across pages, so typing 'Page 1' makes every page say 'Page 1'; automatic Page Numbers increment properly.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The 'Merge Cells' command is used to divide one single table cell into several smaller rows or columns.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Dividing one cell into smaller cells is 'Split Cells'; 'Merge Cells' joins two or more adjacent cells into one larger cell.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about Word Tables, Page Breaks, and Mail Merge:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rows run horizontally while Columns run vertically like pillars" },
            { id: "b", text: "Inserting a Page Break keeps Chapter 2 at the top of a fresh page even if Chapter 1 is edited" },
            { id: "c", text: "Mail Merge combines a Main Document and a Data Source to create personalised letters or certificates" },
            { id: "d", text: "Pressing Enter 15 times is better than a Page Break for starting a new chapter" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Rows are horizontal, Columns are vertical, Page Breaks anchor new pages cleanly, and Mail Merge automates personalised copies; pressing Enter 15 times causes layout shifts when text is edited.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Interactive Presentations",
      description:
        "Ch. 4 — Bringing slides to life with Slide Transitions, Object Animations (Entrance/Emphasis/Exit), Audio/Video media, and speaker timings.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Dynamic Storytelling</h2>
        <p>In Class 4, you created neat static slide decks with Themes and Layouts. Now let's make your presentations truly <strong>interactive and dynamic</strong>! With <strong>Slide Transitions</strong>, <strong>Object Animations</strong>, and <strong>Multimedia (Audio/Video)</strong>, you can reveal quiz answers one at a time, glide diagrams smoothly onto screen, and play short science clips right inside your talk!</p>
        <ul>
          <li>Distinguish clearly between <strong>Slide Transitions</strong> and <strong>Object Animations</strong>.</li>
          <li>Apply and sequence the four types of <strong>Animations</strong> (<strong>Entrance, Emphasis, Exit, Motion Paths</strong>).</li>
          <li>Insert <strong>Audio/Video</strong> clips and configure <strong>On Click</strong> vs <strong>With/After Previous</strong> timings.</li>
        </ul>

        <h2>2. Slide Transitions vs Object Animations</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Know the Difference!</span>
          <ul>
            <li><strong>Slide Transition:</strong> A visual movement effect that happens <em>between two whole slides</em> when moving from Slide 1 to Slide 2 (e.g., <em>Fade, Push, Wipe, Morph</em>). Each slide can have only <strong>one</strong> transition!</li>
            <li><strong>Object Animation:</strong> A movement or reveal effect applied to an <em>individual object ON a slide</em>—such as a bullet point, heading, shape, or picture! One slide can have <strong>many</strong> animations numbered <code>1, 2, 3...</code> in the Animation Pane.</li>
          </ul>
        </div>

        <h2>3. Types of Object Animations &amp; Media Controls Table</h2>
        <table>
          <thead>
            <tr>
              <th>Category / Feature</th>
              <th>Colour Code (PowerPoint)</th>
              <th>What It Does</th>
              <th>Best Classroom Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Entrance Animation</strong></td>
              <td>Green (e.g., <em>Fade, Fly In, Appear</em>)</td>
              <td>Brings a hidden bullet or picture onto the slide</td>
              <td>Revealing quiz answers or bullets one-by-one while speaking</td>
            </tr>
            <tr>
              <td><strong>Emphasis Animation</strong></td>
              <td>Yellow (e.g., <em>Pulse, Grow/Shrink, Spin</em>)</td>
              <td>Draws attention to an object already visible</td>
              <td>Highlighting the correct answer or making Earth spin!</td>
            </tr>
            <tr>
              <td><strong>Exit Animation</strong></td>
              <td>Red (e.g., <em>Fade Out, Fly Out</em>)</td>
              <td>Moves an object off the slide</td>
              <td>Clearing a speech bubble before a new diagram enters</td>
            </tr>
            <tr>
              <td><strong>Motion Path</strong></td>
              <td>Line / Arc path</td>
              <td>Moves an object along a drawn path across the slide</td>
              <td>Moving a rocket from Earth to the Moon!</td>
            </tr>
            <tr>
              <td><strong>Insert Audio / Video</strong></td>
              <td>Insert &rarr; Media</td>
              <td>Embeds sound effects, voice narration, or experiment videos</td>
              <td>Playing a bird call on a wildlife slide</td>
            </tr>
          </tbody>
        </table>
        <p>Key distinction: <span class="note-formula">Transition = Between Slides | Animation = Objects Inside a Slide</span></p>

        <h2>4. Worked Examples: Building Interactive Slides</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Creating a Step-by-Step "Water Cycle" Reveal</span>
          <p><strong>Goal:</strong> Show 3 steps (<em>Evaporation &rarr; Condensation &rarr; Precipitation</em>) one by one as the speaker clicks during Slide Show.</p>
          <ol>
            <li>Insert the 3 labels and arrows on Slide 2.</li>
            <li>Select <code>1. Evaporation</code> &rarr; apply Entrance animation <strong>Fade</strong> (Start: <em>On Click</em>).</li>
            <li>Select <code>2. Condensation</code> &rarr; apply <strong>Fade</strong> (Start: <em>On Click</em>); do the same for <code>3. Precipitation</code>.</li>
            <li>Open the <strong>Animation Pane</strong> to verify they are numbered <code>1, 2, 3</code> in exact order!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Animating a Rocket Flying to Mars</span>
          <p><strong>Question:</strong> Kabir placed an Earth icon on the left and Mars on the right. Which animation type makes his Rocket icon travel smoothly from Earth to Mars?</p>
          <p><strong>Solution:</strong> A <strong>Motion Path</strong> animation! Draw a line or gentle curve from Earth to Mars, set Duration to <code>2.0 seconds</code>, and press <strong>F5</strong> to watch the rocket fly across!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Transition vs Animation Check</span>
          <p><strong>Question:</strong> Ananya wants the whole screen to smoothly <em>Wipe</em> when advancing from Slide 3 to Slide 4, and wants the photograph on Slide 4 to <em>Zoom</em> in. Which goes under Transitions and which under Animations?</p>
          <p><strong>Solution:</strong> The slide-to-slide <em>Wipe</em> is a <strong>Slide Transition</strong> (applied on Slide 4); the photo's <em>Zoom</em> is an <strong>Entrance Object Animation</strong>!</p>
        </div>

        <h2>5. Common Mistakes &amp; Presentation Polish</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Less Is More: Avoid Animation Overload!</span>
          <ul>
            <li><strong>Don't use 10 wild spinning, bouncing effects on every word!</strong> Excessive flashy animations distract your audience. Stick to 1–2 clean effects like <em>Fade</em> or <em>Wipe</em>.</li>
            <li><strong>Order bug in Animation Pane:</strong> If bullet 3 appears before bullet 1, open the <strong>Animation Pane</strong> and drag items into the right sequence.</li>
            <li><strong>Always test media in F5 Slide Show</strong> before presenting, especially if a video or audio clip is linked from another folder!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Interactive Presentations — Transitions & Animations Sheet",
          description: "Quick comparison of Transition vs Animation categories and best practices.",
          htmlContent: `
            <h2>Transitions &amp; Animations Reference</h2>
            <p><span class="note-formula">Transition = Slide &rarr; Slide</span> | <span class="note-formula">Green = Entrance</span> | <span class="note-formula">Yellow = Emphasis</span> | <span class="note-formula">Red = Exit</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Timing Modes</span>
              <ul>
                <li><strong>On Click:</strong> Waits for presenter's mouse/spacebar click.</li>
                <li><strong>With Previous:</strong> Plays at the exact same time as the previous effect.</li>
                <li><strong>After Previous:</strong> Starts automatically right after the previous animation finishes.</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What is the key difference between a Slide Transition and an Object Animation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Transitions affect how one whole slide changes to the next; Animations affect individual objects on a slide" },
            { id: "b", text: "Transitions only work on text; Animations only work on audio" },
            { id: "c", text: "Animations change slide size; Transitions change font colour" },
            { id: "d", text: "There is no difference—they are exact synonyms" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Slide Transitions animate the switch from one slide to the next, whereas Object Animations animate individual elements (text boxes, shapes, pictures) on a slide.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of Animation moves a picture or shape along a custom line or curve across the slide (such as a rocket flying to the Moon)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Exit" },
            { id: "b", text: "Motion Path" },
            { id: "c", text: "Emphasis" },
            { id: "d", text: "Header" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Motion Path animations move an object along a defined line, arc, or custom path across the slide.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Adding dozens of spinning and bouncing animations to every word on a slide helps audiences focus better.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Overusing flashy animations distracts viewers; subtle, purposeful animations (like Fade) work best.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid categories of Object Animations in presentation software:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Entrance (how an object appears)" },
            { id: "b", text: "Emphasis (highlighting an object already on screen)" },
            { id: "c", text: "Exit (how an object leaves the slide)" },
            { id: "d", text: "Mail Merge (printing envelopes)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Entrance, Emphasis, Exit (and Motion Paths) are animation categories; Mail Merge is a word-processing feature.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In presentation software, which colour icon represents an 'Entrance' animation (such as Fade or Fly In) that brings an object onto the slide?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Green" },
            { id: "b", text: "Yellow" },
            { id: "c", text: "Red" },
            { id: "d", text: "Blue" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Entrance animations are colour-coded Green, Emphasis animations are Yellow, and Exit animations are Red.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which animation category should you apply to an answer box that is ALREADY visible on the slide if you want it to Pulse or Grow to highlight the correct choice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Entrance" },
            { id: "b", text: "Emphasis" },
            { id: "c", text: "Exit" },
            { id: "d", text: "Slide Transition" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Emphasis animations (Yellow, like Pulse, Spin, or Grow/Shrink) draw attention to an object already sitting on the slide.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "During Slide Show, bullet 3 appears before bullet 1 on your slide. Where do you go to drag the animations back into the 1, 2, 3 order?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Animation Pane" },
            { id: "b", text: "Footer Box" },
            { id: "c", text: "Formula Bar" },
            { id: "d", text: "Mail Merge Wizard" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Animation Pane lists every animated object numbered 1, 2, 3... so you can reorder or adjust timings cleanly.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Setting an object animation's Start option to 'With Previous' makes it wait until the presenter clicks the mouse or spacebar.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! 'On Click' waits for the presenter's click, whereas 'With Previous' plays at the exact same time as the previous effect.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Slide Transitions, Timings, and Multimedia in presentations:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'After Previous' starts an animation automatically right after the previous effect finishes" },
            { id: "b", text: "Each slide can have only one Slide Transition, but can have multiple Object Animations" },
            { id: "c", text: "Pressing F5 starts Slide Show so you can test animations and embedded Audio/Video clips" },
            { id: "d", text: "Exit animations bring hidden bullets onto the slide" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'After Previous' chains effects automatically, slides hold one Transition vs many Object Animations, and F5 tests Slide Show; Exit animations move objects OFF the slide.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to Spreadsheets",
      description:
        "Ch. 5 — Working with Microsoft Excel / LibreOffice Calc / Google Sheets: Workbooks, Rows, Columns, Cell Addresses, Ranges, and basic formulas (=SUM, =AVERAGE, =MAX, =MIN).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Super-Smart Grids That Calculate!</h2>
        <p>Suppose your class has 30 students and you want to add up everyone's marks in 5 subjects, find the class average, and spot the highest score. Doing that with a hand calculator would take forever—and if one mark changes, you'd have to start all over! A <strong>Spreadsheet</strong> (like <strong>Microsoft Excel</strong>, <strong>LibreOffice Calc</strong>, or <strong>Google Sheets</strong>) arranges numbers in a smart grid and recalculates answers <em>instantly</em> using <strong>Formulas</strong>!</p>
        <ul>
          <li>Identify parts of a spreadsheet: <strong>Workbook, Worksheet, Row, Column, Cell, Active Cell, Name Box,</strong> and <strong>Formula Bar</strong>.</li>
          <li>Read and write any <strong>Cell Address</strong> (like <code>B4</code>) and <strong>Cell Range</strong> (like <code>B2:B6</code>).</li>
          <li>Write simple formulas starting with <code>=</code> and built-in functions: <strong><code>=SUM()</code>, <code>=AVERAGE()</code>, <code>=MAX()</code>, <code>=MIN()</code></strong>.</li>
        </ul>

        <h2>2. Anatomy of a Spreadsheet</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Spreadsheet Vocabulary</span>
          <ul>
            <li><strong>Workbook &amp; Worksheet:</strong> A spreadsheet file (<code>.xlsx</code> / <code>.ods</code>) is a <strong>Workbook</strong> (like a notebook), and each tab inside it (<code>Sheet1</code>, <code>Sheet2</code>) is a <strong>Worksheet</strong>!</li>
            <li><strong>Columns (Vertical):</strong> Labelled with letters <strong>A, B, C, ...</strong></li>
            <li><strong>Rows (Horizontal):</strong> Labelled with numbers <strong>1, 2, 3, ...</strong></li>
            <li><strong>Cell &amp; Cell Address:</strong> One box where a column and row meet! Its address puts <strong>Column Letter first, Row Number second</strong>—e.g., Column <code>C</code>, Row <code>5</code> = <strong><code>C5</code></strong>.</li>
            <li><strong>Active Cell:</strong> The currently selected cell with a thick coloured border; its address appears in the <strong>Name Box</strong> and its exact text/formula appears in the <strong>Formula Bar</strong>.</li>
            <li><strong>Range:</strong> A group of adjacent cells written with a colon (<code>:</code>), like <code>B2:B5</code> (meaning <code>B2, B3, B4, B5</code>).</li>
          </ul>
        </div>

        <h2>3. Essential Operators &amp; Built-in Functions Table</h2>
        <table>
          <thead>
            <tr>
              <th>Formula / Function</th>
              <th>What It Calculates</th>
              <th>Example (if <code>A1=10, A2=20, A3=30</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>=A1+A2</code> / <code>=A3-A1</code></td>
              <td>Basic addition / subtraction</td>
              <td><code>=A1+A2</code> gives <strong>30</strong></td>
            </tr>
            <tr>
              <td><code>=A1*A2</code> / <code>=A3/A1</code></td>
              <td>Multiplication (<code>*</code>) and Division (<code>/</code>)</td>
              <td><code>=A1*A2</code> gives <strong>200</strong>; <code>=A3/A1</code> gives <strong>3</strong></td>
            </tr>
            <tr>
              <td><code>=SUM(A1:A3)</code></td>
              <td>Adds all numbers in the range</td>
              <td><code>10 + 20 + 30</code> = <strong>60</strong></td>
            </tr>
            <tr>
              <td><code>=AVERAGE(A1:A3)</code></td>
              <td>Finds the mean (sum divided by count)</td>
              <td><code>60 &divide; 3</code> = <strong>20</strong></td>
            </tr>
            <tr>
              <td><code>=MAX(A1:A3)</code></td>
              <td>Finds the largest number in the range</td>
              <td><strong>30</strong></td>
            </tr>
            <tr>
              <td><code>=MIN(A1:A3)</code></td>
              <td>Finds the smallest number in the range</td>
              <td><strong>10</strong></td>
            </tr>
          </tbody>
        </table>
        <p>Golden Spreadsheet Rule: <span class="note-formula">EVERY Formula MUST Begin With an Equals Sign (=)</span></p>

        <h2>4. Worked Examples: Reading Cells &amp; Writing Formulas</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Calculating Riya's Term Marks</span>
          <p><strong>Data:</strong> In a worksheet, Riya's marks out of 100 are in Column B: <code>B2 = 85</code> (English), <code>B3 = 92</code> (Maths), <code>B4 = 88</code> (Science), <code>B5 = 95</code> (Computer).</p>
          <ol>
            <li>In cell <code>B6</code> (Total), type: <strong><code>=SUM(B2:B5)</code></strong> &rarr; <code>85 + 92 + 88 + 95</code> = <strong>360</strong>!</li>
            <li>In cell <code>B7</code> (Average), type: <strong><code>=AVERAGE(B2:B5)</code></strong> &rarr; <code>360 &divide; 4</code> = <strong>90</strong>!</li>
            <li>In cell <code>B8</code> (Highest), type: <strong><code>=MAX(B2:B5)</code></strong> &rarr; <strong>95</strong>!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Use Cell Addresses (=B2+B3) Instead of =85+92?</span>
          <p><strong>Question:</strong> Suppose Riya's English teacher raises her marks in <code>B2</code> from <code>85</code> to <code>89</code>. What happens if cell <code>B6</code> has <code>=SUM(B2:B5)</code> vs <code>=85+92+88+95</code>?</p>
          <p><strong>Solution:</strong> With <strong><code>=SUM(B2:B5)</code></strong>, cell <code>B6</code> automatically updates to <strong>364</strong> the instant <code>B2</code> changes! Hard-coded numbers like <code>=85+92...</code> stay stuck at 360 and become wrong!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Reading a Cell Address &amp; Counting a Range</span>
          <p><strong>Question:</strong> How many cells are inside the rectangular range <code>A1:B3</code>?</p>
          <p><strong>Solution:</strong> Columns <code>A, B</code> (2 columns) &times; Rows <code>1, 2, 3</code> (3 rows) = <strong>6 cells</strong> (<code>A1, A2, A3, B1, B2, B3</code>)!</p>
        </div>

        <h2>5. Common Mistakes &amp; Spreadsheet Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Formula Traps!</span>
          <ul>
            <li><strong>Forgetting the <code>=</code> sign!</strong> If you type <code>SUM(B2:B5)</code> without <code>=</code>, the cell just treats it as plain text instead of calculating!</li>
            <li><strong>Row before Column mistake:</strong> Cell addresses ALWAYS put the <strong>Letter first</strong> (<code>C4</code>, NOT <code>4C</code>).</li>
            <li><strong>Multiplication uses <code>*</code> (asterisk), not <code>x</code>!</strong> Writing <code>=5x4</code> causes an error—always write <code>=5*4</code>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Spreadsheets — Cell & Formula Practice Sheet",
          description: "Hands-on formula writing and range-counting drills for Class 5.",
          htmlContent: `
            <h2>Spreadsheet Formula Cheat Sheet</h2>
            <p><span class="note-formula">Always start with =</span> | <span class="note-formula">=SUM(A1:A5)</span> | <span class="note-formula">=AVERAGE(A1:A5)</span> | <span class="note-formula">Multiply = *</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Quick Formula Drill (If C1=10, C2=20, C3=30, C4=40)</span>
              <ul>
                <li><code>=SUM(C1:C4)</code> &rarr; <strong>100</strong></li>
                <li><code>=AVERAGE(C1:C4)</code> &rarr; <strong>25</strong></li>
                <li><code>=MAX(C1:C4)</code> &rarr; <strong>40</strong>; <code>=MIN(C1:C4)</code> &rarr; <strong>10</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Every formula in a spreadsheet (Excel / Calc / Google Sheets) MUST begin with which symbol?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "#" },
            { id: "b", text: "=" },
            { id: "c", text: "@" },
            { id: "d", text: "+" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "An equals sign (=) tells the spreadsheet to evaluate the entry as a formula rather than plain text.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct Cell Address for the cell in Column D and Row 7?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7D" },
            { id: "b", text: "D7" },
            { id: "c", text: "D:7" },
            { id: "d", text: "Row7ColD" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Cell addresses always place the Column Letter first followed by the Row Number: D7.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If B1 = 10, B2 = 20, and B3 = 30, what will the formula '=AVERAGE(B1:B3)' display?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "60" },
            { id: "b", text: "30" },
            { id: "c", text: "20" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "SUM(10, 20, 30) = 60, and dividing by 3 numbers gives an AVERAGE of 20.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using cell references (like =B2+B3) allows the answer to update automatically whenever the numbers inside B2 or B3 change.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Dynamic recalculation using cell references is one of the greatest strengths of spreadsheets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid spreadsheet concepts and functions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "=MAX(A1:A5) finds the highest number in cells A1 through A5" },
            { id: "b", text: "=MIN(A1:A5) finds the lowest number in cells A1 through A5" },
            { id: "c", text: "Rows are numbered (1, 2, 3...) and Columns are lettered (A, B, C...)" },
            { id: "d", text: "Spreadsheets use the letter 'x' instead of '*' for multiplication" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "=MAX, =MIN, and Row/Column naming are accurate; spreadsheets use * (asterisk), not x, to multiply.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In spreadsheet software, what is the difference between a Workbook and a Worksheet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A Workbook is the whole spreadsheet file (like .xlsx), while each tab inside it (like Sheet1) is a Worksheet" },
            { id: "b", text: "A Worksheet holds the whole file, while a Workbook is a single cell" },
            { id: "c", text: "Workbooks only store text and cannot hold formulas" },
            { id: "d", text: "There is no difference—they mean the exact same thing" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Just like a notebook has many pages, a Workbook file (.xlsx/.ods) can contain multiple Worksheet tabs (Sheet1, Sheet2, etc.).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many individual cells are included inside the rectangular spreadsheet range A1:B3?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 cells" },
            { id: "b", text: "5 cells" },
            { id: "c", text: "6 cells" },
            { id: "d", text: "8 cells" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Range A1:B3 spans 2 columns (A, B) and 3 rows (1, 2, 3): 2 x 3 = 6 cells (A1, A2, A3, B1, B2, B3).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a marks sheet, B2=85, B3=92, B4=88, B5=95, and cell B6 contains '=SUM(B2:B5)'. If B2 is updated to 89, what will B6 automatically display?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "360" },
            { id: "b", text: "364" },
            { id: "c", text: "89" },
            { id: "d", text: "91" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Adding 4 marks to B2 increases the sum from 360 to 89 + 92 + 88 + 95 = 364 automatically.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Typing 'SUM(B2:B5)' into a cell without an equals sign (=) at the start still calculates the total automatically.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Without the leading '=' sign, the spreadsheet treats 'SUM(B2:B5)' as ordinary text rather than a formula.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Spreadsheet parts and formulas:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Name Box shows the address of the Active Cell" },
            { id: "b", text: "The Formula Bar displays the actual formula or text inside the Active Cell" },
            { id: "c", text: "In a formula, '/' is used for division and '*' is used for multiplication" },
            { id: "d", text: "'4C' is the correct cell address for Column C and Row 4" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The Name Box shows the active cell address, the Formula Bar shows its contents/formula, and * / / handle multiplication/division. Cell addresses always put Column Letter first (C4, not 4C).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Scratch Programming: Variables, Conditions & Sound",
      description:
        "Ch. 6 — Building real interactive Scratch games using Variables (Score/Timer), Conditional Logic (if-then, if-then-else), Sensing, and Sound blocks.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Building Real Games in Scratch!</h2>
        <p>You already know how to move sprites and trigger Events and Loops in Scratch. Now let's unlock the three secret ingredients of every real video game: <strong>Variables</strong> (to track Score, Lives, or Time), <strong>Conditions</strong> (<code>if-then</code> decisions like <em>"If touching apple, add 1 to score!"</em>), and <strong>Sound</strong> (fun effects and music)!</p>
        <ul>
          <li>Create and update <strong>Variables</strong> (such as <code>Score</code> and <code>Lives</code>) and reset them when the game starts.</li>
          <li>Use <strong>Conditional Control blocks</strong> (<code>if ... then</code> and <code>if ... then ... else</code>) combined with <strong>Sensing</strong> and <strong>Operators</strong>.</li>
          <li>Add crisp sound effects using <strong>Sound blocks</strong> (<code>start sound</code> vs <code>play sound until done</code>).</li>
        </ul>

        <h2>2. Variables, Conditions, Sensing &amp; Sound</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Game-Coding Blocks</span>
          <ul>
            <li><strong>Variable (Orange-Red):</strong> A labelled memory box that stores a value that can <em>change</em> while the game runs (e.g., <code>Score</code>, <code>Timer</code>, <code>PlayerName</code>).</li>
            <li><strong><code>set [Score] to (0)</code> vs <code>change [Score] by (1)</code>:</strong> <em>Set</em> replaces the value completely (used at game start); <em>Change</em> adds/subtracts from the current value!</li>
            <li><strong>Conditionals (Control - Orange):</strong>
              <ul>
                <li><strong><code>if &lt;condition&gt; then</code>:</strong> Runs the enclosed blocks ONLY when the hexagonal condition is True!</li>
                <li><strong><code>if &lt;condition&gt; then ... else</code>:</strong> Chooses between TWO paths—Path A if True, Path B if False!</li>
              </ul>
            </li>
            <li><strong>Sensing (Light Blue) &amp; Operators (Green):</strong> Hexagonal blocks that report True/False, such as <code>&lt;touching [Apple]?&gt;</code>, <code>&lt;key [space] pressed?&gt;</code>, or <code>&lt;(Score) &gt; (9)&gt;</code>.</li>
          </ul>
        </div>

        <h2>3. Essential Game Blocks Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Block</th>
              <th>Category</th>
              <th>What It Does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>set [Score] to (0)</code></td>
              <td>Variables</td>
              <td>Resets Score cleanly at the start of every new game</td>
            </tr>
            <tr>
              <td><code>change [Score] by (1)</code></td>
              <td>Variables</td>
              <td>Adds 1 point to Score (use <code>-1</code> to subtract a life!)</td>
            </tr>
            <tr>
              <td><code>if &lt;touching [Star]?&gt; then</code></td>
              <td>Control + Sensing</td>
              <td>Runs inner blocks ONLY when sprite touches Star</td>
            </tr>
            <tr>
              <td><code>if &lt;...&gt; then ... else</code></td>
              <td>Control</td>
              <td>Two-way branch: runs first slot if True, second slot if False</td>
            </tr>
            <tr>
              <td><code>start sound [Pop]</code></td>
              <td>Sound (Magenta)</td>
              <td>Plays sound immediately while next script block keeps running</td>
            </tr>
            <tr>
              <td><code>play sound [Victory] until done</code></td>
              <td>Sound (Magenta)</td>
              <td>Plays the whole sound clip before moving to the next block</td>
            </tr>
          </tbody>
        </table>
        <p>Game loop pattern: <span class="note-formula">when Green Flag &rarr; set Score to 0 &rarr; forever [ if &lt;touching Coin?&gt; then change Score by 1 ]</span></p>

        <h2>4. Worked Examples: Game Logic Scripts</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Catch the Falling Mango (Score + Sound)</span>
          <p><strong>Goal:</strong> When Basket touches Mango, increase <code>Score</code> by <code>1</code>, play a <code>Pop</code> sound, and send Mango back to a random spot at the top.</p>
          <ol>
            <li>On Basket or Mango under <code>when [green flag] clicked</code>: first put <strong><code>set [Score] to (0)</code></strong>!</li>
            <li>Inside a <code>forever</code> loop on Mango: change <code>y</code> by <code>-5</code> to fall downward.</li>
            <li>Snap <code>if &lt;touching [Basket]?&gt; then</code>:
              <code>start sound [Pop]</code> &rarr; <code>change [Score] by (1)</code> &rarr; <code>go to x: (pick random -200 to 200) y: (170)</code>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Interactive Quiz Question With If-Then-Else</span>
          <p><strong>Task:</strong> Ask the player <code>"What is 7 x 8?"</code> and give instant feedback.</p>
          <ul>
            <li><code>ask [What is 7 x 8?] and wait</code> (Sensing)</li>
            <li><code>if &lt;(answer) = (56)&gt; then</code> &rarr; <code>start sound [Win]</code> + <code>say [Correct!] for (2) secs</code> + <code>change [Score] by (1)</code></li>
            <li><code>else</code> &rarr; <code>start sound [Oops]</code> + <code>say [Try 7 x 8 = 56!] for (2) secs</code></li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Winning at Score = 10</span>
          <p><strong>Question:</strong> Why must the winning check <code>if &lt;(Score) = (10)&gt; then</code> sit INSIDE a <code>forever</code> loop rather than just once after <code>set Score to 0</code>?</p>
          <p><strong>Solution:</strong> If it only ran once right after Green Flag, <code>Score</code> would still be <code>0</code>! Putting <code>if &lt;(Score) = (10)&gt;</code> inside <code>forever</code> keeps checking continuously until the player earns 10 points, then plays victory music and runs <code>stop [all]</code>!</p>
        </div>

        <h2>5. Common Mistakes &amp; Game Debugging Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Classic Scratch Game Bugs</span>
          <ul>
            <li><strong>Score starts at 14 from last game!</strong> Always put <strong><code>set [Score] to (0)</code></strong> at the very top under <code>when [green flag] clicked</code>.</li>
            <li><strong><code>start sound</code> inside <code>forever</code> sounds like a buzzing machine gun!</strong> Make sure sounds only trigger inside an <code>if</code> event (or use <code>play sound ... until done</code>) so they don't restart 30 times a second!</li>
            <li><strong><code>set</code> vs <code>change</code> mix-up:</strong> Using <code>set Score to 1</code> instead of <code>change Score by 1</code> keeps Score stuck at 1 forever!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Scratch Variables & Conditions — Game Builder Sheet",
          description: "Quick reference for Variables, If-Then-Else, Sensing, and Sound blocks.",
          htmlContent: `
            <h2>Scratch Game Logic Quick Sheet</h2>
            <p><span class="note-formula">set [Score] to (0) = Reset</span> | <span class="note-formula">change [Score] by (1) = Add 1</span> | <span class="note-formula">if-then-else = 2-Way Choice</span></p>
            <div class="note-box note-box-violet">
              <span class="note-box-title">Fix These 3 Game Bugs</span>
              <ol>
                <li>Score doesn't reset on restart &rarr; Add <strong>set [Score] to (0)</strong> under Green Flag.</li>
                <li>Score stays stuck at 1 &rarr; Replace <em>set</em> with <strong>change [Score] by (1)</strong>.</li>
                <li>Collision check only works in first millisecond &rarr; Wrap <code>if</code> inside a <strong>forever</strong> loop!</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "In Scratch, what is the purpose of a Variable (such as 'Score' or 'Lives')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To store a changing value like points, timer, or lives during a program" },
            { id: "b", text: "To paint a new Stage backdrop" },
            { id: "c", text: "To switch off the computer monitor" },
            { id: "d", text: "To rename a sprite's costume" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A variable is a named container in memory that holds data (numbers or text) which can change while the script runs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At the start of a game, your Score variable shows '25' from the previous round. Which block fixes this so every new game starts at zero?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "change [Score] by (0)" },
            { id: "b", text: "set [Score] to (0)" },
            { id: "c", text: "hide variable [Score]" },
            { id: "d", text: "play sound [Pop]" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'set [Score] to (0)' resets Score to exactly 0 at the start; 'change by (0)' adds nothing and leaves it at 25!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An 'if ... then ... else' block lets a Sprite run one set of blocks when a condition is True and a different set when it is False.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! 'if-then-else' handles two-way conditional branching.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Variables, Conditions, and Sound in Scratch:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "change [Lives] by (-1) decreases Lives by 1" },
            { id: "b", text: "Sensing blocks like <touching [Sprite]?> are used inside 'if' conditions" },
            { id: "c", text: "play sound [...] until done waits for the audio clip to finish before moving to the next block" },
            { id: "d", text: "Variables can only ever hold the number 0" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Negative changes subtract, Sensing blocks check collisions/keys inside conditions, and 'until done' waits for the sound to finish.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does 'play sound [Victory] until done' differ from 'start sound [Pop]' in Scratch?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'start sound' plays immediately while the next blocks keep running; 'until done' waits for the full sound to finish first" },
            { id: "b", text: "'start sound' deletes the sound from the sprite" },
            { id: "c", text: "'until done' turns off the computer speaker" },
            { id: "d", text: "Both blocks behave identically in every situation" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'start sound' triggers audio without pausing the script, while 'play sound ... until done' waits until the clip finishes before executing the next block.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should the winning check 'if <(Score) = (10)> then' be placed INSIDE a 'forever' loop rather than running once right after Green Flag?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "If it runs only once at the start, Score is still 0, so it would never notice when Score later reaches 10" },
            { id: "b", text: "Because 'if' blocks cannot snap under Green Flag" },
            { id: "c", text: "Because 'forever' automatically changes Score to 10" },
            { id: "d", text: "Because variables are hidden unless inside 'forever'" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A single check right after Green Flag runs in the first millisecond when Score = 0; wrapping it in 'forever' checks continuously throughout gameplay.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student accidentally uses 'set [Score] to (1)' instead of 'change [Score] by (1)' inside an 'if <touching [Mango]?> then' block. What happens as the player catches 5 mangoes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Score increases cleanly to 5" },
            { id: "b", text: "Score stays stuck at 1 after every catch because 'set' replaces the value instead of adding" },
            { id: "c", text: "Score drops to -5" },
            { id: "d", text: "The Mango sprite deletes itself permanently" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'set [Score] to (1)' overwrites Score with 1 every time, whereas 'change [Score] by (1)' adds 1 to the current score.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Placing 'start sound [Pop]' directly inside a 'forever' loop without an 'if' condition makes the sound restart rapidly like a buzzing noise.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! A 'forever' loop repeats ~30 times per second, restarting 'start sound' over and over unless gated by an 'if' event or 'play sound ... until done'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Scratch Sensing, Operators, and Control blocks in an interactive quiz:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'ask [What is 7 x 8?] and wait' stores the player's reply in the blue 'answer' Sensing block" },
            { id: "b", text: "<(answer) = (56)> is a green hexagonal Operator comparison that evaluates to True or False" },
            { id: "c", text: "'if <condition> then' runs its inner blocks only when the condition is True" },
            { id: "d", text: "Sound blocks belong to the orange Control category" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "ask/answer Sensing blocks, green Operator comparisons, and orange 'if' Control blocks work together for quizzes; Sound blocks are Magenta (Sound category), not Control.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Internet Services, Email & Search Skills",
      description:
        "Ch. 7 — Understanding useful Internet services (Email, Cloud Collaboration, Video Calls, E-learning), Email anatomy (To, Cc, Bcc, Subject), and smart Search Engine skills.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Using the Internet Like a Smart Researcher</h2>
        <p>Beyond browsing simple webpages, the Internet provides everyday services that help students, scientists, and families communicate and collaborate across the globe! In this chapter, you will explore how <strong>Email</strong> works, practise polite <strong>Email Netiquette</strong>, and learn pro <strong>Search Engine techniques</strong> to find accurate answers fast.</p>
        <ul>
          <li>Identify major <strong>Internet Services</strong>: Email, Cloud Collaboration, Video Conferencing, E-Learning, and Digital Libraries.</li>
          <li>Explain every part of an <strong>Email</strong>: Email Address, <code>To</code>, <code>Cc</code>, <code>Bcc</code>, <code>Subject</code>, Body, and Attachment.</li>
          <li>Use smart <strong>Search Operators</strong> (quotes <code>"..."</code>, minus <code>-</code>, <code>site:</code>) and evaluate reliable websites.</li>
        </ul>

        <h2>2. Email Anatomy &amp; Popular Internet Services</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Anatomy of an Email (Electronic Mail)</span>
          <p>Every email address has two parts joined by <code>@</code>: <span class="note-formula">username@domain.com</span> (for example, <code>aarav.school@edupulse.local</code>).</p>
          <ul>
            <li><strong>To:</strong> Main recipient(s) you are directly writing to.</li>
            <li><strong>Cc (Carbon Copy):</strong> Sends a visible copy to someone else for information (everyone sees Cc addresses).</li>
            <li><strong>Bcc (Blind Carbon Copy):</strong> Sends a copy privately—other recipients CANNOT see who is listed in Bcc!</li>
            <li><strong>Subject:</strong> Short, clear summary of what the email is about (never leave it blank!).</li>
            <li><strong>Attachment (&#128206; Paperclip):</strong> Files (PDFs, images, slides) sent along with your message.</li>
          </ul>
        </div>

        <h2>3. Smart Search Skills &amp; Evaluating Websites Table</h2>
        <table>
          <thead>
            <tr>
              <th>Search Technique</th>
              <th>Example Query</th>
              <th>What It Does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Exact Phrase (Quotes <code>" "</code>)</strong></td>
              <td><code>"water cycle diagram"</code></td>
              <td>Finds pages containing those exact words together in order</td>
            </tr>
            <tr>
              <td><strong>Exclude Word (Minus <code>-</code>)</strong></td>
              <td><code>jaguar -car</code></td>
              <td>Searches for the animal <em>jaguar</em> and removes car results!</td>
            </tr>
            <tr>
              <td><strong>Trusted Site Filter (<code>site:</code>)</strong></td>
              <td><code>solar system site:nasa.gov</code></td>
              <td>Searches ONLY inside the trusted NASA website!</td>
            </tr>
            <tr>
              <td><strong>Domain Clues</strong></td>
              <td><code>.gov</code>, <code>.edu</code>, <code>.nic.in</code>, <code>.org</code></td>
              <td>Often government, university, NCERT, or non-profit educational sites</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples: Email &amp; Search Mastery</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Writing a Polite Email to Your Teacher</span>
          <p><strong>Task:</strong> Meera wants to email her Science project PDF to her class teacher and keep her parent copied so they know she submitted it.</p>
          <ol>
            <li><strong>To:</strong> <code>science.teacher@school.edu</code></li>
            <li><strong>Cc:</strong> <code>parent@example.com</code></li>
            <li><strong>Subject:</strong> <code>Class 5B Science Project Submission – Meera Sharma</code></li>
            <li><strong>Body:</strong> Polite greeting (<em>"Dear Ma'am,"</em>), 2 clear sentences, and closing (<em>"Thank you, Meera"</em>).</li>
            <li>Click the <strong>Paperclip (&#128206;)</strong> to attach <code>SolarProject_Meera.pdf</code> before hitting Send!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Cc vs Bcc Privacy Decision</span>
          <p><strong>Question:</strong> Your school principal needs to send an event circular to 80 parents' email addresses without letting every parent see the other 79 private email addresses. Should she put them in <code>Cc</code> or <code>Bcc</code>?</p>
          <p><strong>Solution:</strong> Put the 80 parents in <strong>Bcc (Blind Carbon Copy)</strong>! Bcc hides all recipients' email addresses from each other, protecting everyone's privacy.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Fixing a Confusing Search Query</span>
          <p><strong>Problem:</strong> Kabir searched <code>python</code> for his wildlife report on snakes, and got hundreds of computer programming websites instead!</p>
          <p><strong>Solution:</strong> Search <strong><code>python snake habitat -programming -coding</code></strong> (or <code>"Indian rock python"</code>)! Adding specific keywords and the minus sign removes unrelated coding pages instantly.</p>
        </div>

        <h2>5. Common Mistakes &amp; Netiquette Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Email &amp; Search Mistakes to Avoid!</span>
          <ul>
            <li><strong>Forgetting the Attachment!</strong> Always check that your file finished attaching before clicking Send.</li>
            <li><strong>Typing an entire 2-paragraph essay into the Subject line:</strong> Keep the Subject to 4–8 clear words; put your message inside the Body!</li>
            <li><strong>Top search result &ne; best fact:</strong> Results marked <em>"Sponsored"</em> or <em>"Ad"</em> are paid advertisements—scroll carefully and cross-check two reliable educational sources!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Email & Search Skills — Quick Reference",
          description: "Quick summary of To/Cc/Bcc, email netiquette, and Google/Bing search operators.",
          htmlContent: `
            <h2>Email &amp; Search Operator Sheet</h2>
            <p><span class="note-formula">username@domain</span> | <span class="note-formula">Cc = Visible Copy</span> | <span class="note-formula">Bcc = Hidden Copy</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">3 Pro Search Tricks</span>
              <ul>
                <li><strong>"exact phrase"</strong> &rarr; matches words in exact order</li>
                <li><strong>word -unwanted</strong> &rarr; excludes unwanted meanings (e.g., <code>apple -phone</code>)</li>
                <li><strong>topic site:ncert.nic.in</strong> &rarr; searches inside one trusted domain</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which Email field sends a copy of an email to other people WITHOUT revealing their email addresses to the rest of the recipients?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To" },
            { id: "b", text: "Cc (Carbon Copy)" },
            { id: "c", text: "Bcc (Blind Carbon Copy)" },
            { id: "d", text: "Subject" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Bcc (Blind Carbon Copy) hides recipient email addresses from all other recipients, protecting privacy.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If you want to search for the animal 'apple' fruit and exclude results about Apple iPhones/Macs, which search query is best?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "apple +phone" },
            { id: "b", text: "apple fruit -iphone -mac" },
            { id: "c", text: "\"iphone\"" },
            { id: "d", text: "site:apple.com" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Using the minus operator (-iphone -mac) excludes pages about those words while keeping fruit pages.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Every valid email address contains the '@' symbol separating the username and the domain name.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Standard email addresses always follow the username@domain format.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL good Email & Search habits:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Write a short, clear Subject line describing your email" },
            { id: "b", text: "Double-check attachments before clicking Send" },
            { id: "c", text: "Verify online facts across trusted educational sites (.edu, .gov, NCERT)" },
            { id: "d", text: "Type your entire 10-sentence message inside the Subject box" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Short subjects, checking attachments, and verifying sources are great habits; long messages belong in the Email Body, not the Subject.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which icon in an Email compose screen do you click to send a PDF project or image file along with your message?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Paperclip (Attachment)" },
            { id: "b", text: "Trash Can" },
            { id: "c", text: "Speaker Mute" },
            { id: "d", text: "Undo Arrow" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Paperclip icon lets you attach documents, slides, or images to your email before hitting Send.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which search query searches for 'solar system' ONLY inside NASA's official website?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "solar system -nasa.gov" },
            { id: "b", text: "solar system site:nasa.gov" },
            { id: "c", text: "\"nasa.gov\" solar" },
            { id: "d", text: "solar@nasa.gov" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The 'site:' search operator restricts results to a single trusted domain, such as site:nasa.gov.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does putting quotation marks around \"water cycle diagram\" in a search engine do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Excludes all pages containing diagrams" },
            { id: "b", text: "Finds pages containing that exact phrase in that exact word order" },
            { id: "c", text: "Sends an email to the website owner" },
            { id: "d", text: "Deletes your browser search history" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Quotation marks force the search engine to match the exact sequence of words inside the quotes.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Search results labelled 'Sponsored' or 'Ad' at the top of a search page are paid advertisements rather than guaranteed scientific facts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Sponsored/Ad links are paid placements, so smart researchers scroll past them and cross-check reliable educational sources.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about Email etiquette and evaluating websites:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Addresses placed in Cc (Carbon Copy) are visible to all other recipients" },
            { id: "b", text: "Domains like .gov, .edu, and .nic.in often belong to government, university, or NCERT educational sites" },
            { id: "c", text: "A polite email to a teacher uses a clear Subject, a greeting, a brief Body, and your name at the end" },
            { id: "d", text: "Bcc reveals every parent's private email address to all 80 other parents" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Cc is visible, .gov/.edu/.nic.in are reliable educational/government clues, and polite email structure helps communication; Bcc hides recipients' addresses from each other.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Digital Footprint & Online Safety",
      description:
        "Ch. 8 — Understanding Active vs Passive Digital Footprints, Two-Factor Authentication (2FA), spotting Phishing traps, respecting Copyright, and healthy digital balance.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Leaving Footprints in the Digital Sand</h2>
        <p>When you walk across wet sand at a beach, your feet leave footprints behind. Whenever you watch a video, post a comment, upload a Scratch project, or search online, you leave behind a trail of data called your <strong>Digital Footprint</strong>! Because information online can be copied, screenshotted, and stored for years, smart Class 5 students learn to leave a <strong>positive, safe digital footprint</strong> and protect themselves from online traps.</p>
        <ul>
          <li>Explain the difference between an <strong>Active Digital Footprint</strong> and a <strong>Passive Digital Footprint</strong>.</li>
          <li>Strengthen account security using <strong>Passphrases</strong> and <strong>Two-Factor Authentication (2FA)</strong>.</li>
          <li>Spot <strong>Phishing</strong> scams and respect <strong>Copyright / Credit</strong> when using online images or text.</li>
        </ul>

        <h2>2. Digital Footprint, 2FA &amp; Phishing Explained</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Cyber Safety Concepts</span>
          <ul>
            <li><strong>Active Digital Footprint:</strong> Data you <em>knowingly share</em> online—like posting a comment, uploading a photo, filling out a form, or sending an email.</li>
            <li><strong>Passive Digital Footprint:</strong> Data collected <em>automatically in the background</em> without you posting—such as your browser history, cookies, search history, or device IP/location!</li>
            <li><strong>Two-Factor Authentication (2FA):</strong> A double lock on your account! Even if someone guesses your password (Factor 1), they still need a 6-digit <strong>OTP (One-Time Password)</strong> or parent's phone approval (Factor 2) to log in!</li>
            <li><strong>Phishing:</strong> Fake emails, texts, or lookalike websites pretending to be your bank, school, or favourite game to trick you into typing your password or OTP!</li>
            <li><strong>Copyright &amp; Plagiarism:</strong> Copying someone else's art, story, or photo without permission or credit is <strong>plagiarism</strong>. Look for free-to-use <strong>Creative Commons</strong> images and always cite your source!</li>
          </ul>
        </div>

        <h2>3. Threat &amp; Protection Guide Table</h2>
        <table>
          <thead>
            <tr>
              <th>Online Risk / Concept</th>
              <th>Warning Sign / Example</th>
              <th>Smart Safety Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Digital Footprint</strong></td>
              <td>Mean comment or embarrassing photo posted years ago</td>
              <td>Think long-term! Never post anything you'd regret grandparents or future teachers seeing</td>
            </tr>
            <tr>
              <td><strong>Phishing Scam</strong></td>
              <td><em>"URGENT! Account locked! Click bit.ly/xyz &amp; enter OTP now!"</em></td>
              <td>Never click urgent unknown links or share OTPs; verify directly with an adult</td>
            </tr>
            <tr>
              <td><strong>Weak Account Security</strong></td>
              <td>Using your birthday as password without 2FA</td>
              <td>Use a 12+ char passphrase + turn ON <strong>2FA</strong></td>
            </tr>
            <tr>
              <td><strong>Copyright / Plagiarism</strong></td>
              <td>Copy-pasting a website's whole article as your own homework</td>
              <td>Write in your own words &amp; credit sources / use Creative Commons media</td>
            </tr>
          </tbody>
        </table>
        <p>Security shield: <span class="note-formula">Strong Password + 2FA (OTP) + Zero Phishing Clicks = Safe Account!</span></p>

        <h2>4. Worked Examples: Cyber Detective Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Spotting a Phishing Message</span>
          <p><strong>Message:</strong> Aarav's parent gets an SMS: <em>"Dear Winner, your bank gift of Rs. 25,000 is ready! Reply with your PIN &amp; OTP within 5 minutes!"</em> Spot three phishing clues.</p>
          <ol>
            <li><strong>Fake Urgency:</strong> "within 5 minutes!" tries to rush you before you think!</li>
            <li><strong>Unexpected Prize:</strong> Free money you never entered a contest for.</li>
            <li><strong>Asking for PIN / OTP:</strong> Real banks, schools, and tech teams <strong>NEVER</strong> ask for your password, PIN, or OTP!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Active vs Passive Digital Footprint</span>
          <p><strong>Task:</strong> Classify these two actions: (1) Uploading your Scratch game to the school showcase; (2) A shopping website tracking which sneakers you clicked using cookies.</p>
          <p><strong>Solution:</strong> (1) Uploading your project intentionally is an <strong>Active Digital Footprint</strong>; (2) Background tracking via cookies/history is a <strong>Passive Digital Footprint</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Using Pictures Legally in a Science Presentation</span>
          <p><strong>Question:</strong> Meera found a cool tiger photo online for her presentation. How should she use images responsibly?</p>
          <p><strong>Solution:</strong> Filter search results for <strong>Creative Commons / Public Domain</strong> images (free to share safely) and add a neat <em>"Image Credit: ..."</em> caption beneath the photo so the original photographer gets credit!</p>
        </div>

        <h2>5. Common Mistakes &amp; Balanced Digital Life</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Stay Smart, Safe &amp; Balanced!</span>
          <ul>
            <li><strong>"Delete removes it forever!"</strong> Not always—someone may have saved or shared a screenshot within seconds. Pause <em>before</em> posting!</li>
            <li><strong>Never share an OTP with anyone</strong>—not even someone claiming to be "customer support" on the phone!</li>
            <li><strong>Digital Wellbeing:</strong> Switch off screens at least 45–60 minutes before bedtime, keep hobbies offline, and enjoy real-world friends and nature!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Digital Footprint & Online Safety — Cyber Shield Sheet",
          description: "Quick summary of Active/Passive footprint, 2FA, phishing red flags, and copyright.",
          htmlContent: `
            <h2>Cyber Shield Quick Revision</h2>
            <p><span class="note-formula">2FA = Something You Know (Password) + Something You Have (OTP)</span></p>
            <div class="note-box note-box-amber">
              <span class="note-box-title">4 Phishing Red Flags</span>
              <ol>
                <li>Urgent threats ("Account closes in 1 hour!")</li>
                <li>Too-good-to-be-true prizes</li>
                <li>Misspelled sender domains (e.g., <code>g00gle-support.xyz</code>)</li>
                <li>Asking for passwords, PINs, or OTPs</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What is a 'Digital Footprint'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The trail of data you leave behind through your online activities, posts, and browsing" },
            { id: "b", text: "A footprint left on the keyboard by dusty shoes" },
            { id: "c", text: "A type of Scratch Motion block" },
            { id: "d", text: "The width of a spreadsheet column" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Your Digital Footprint is the record of everything you actively post and passively browse online.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is Two-Factor Authentication (2FA) much safer than using only a password?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It disables your password completely" },
            { id: "b", text: "It requires a second proof (like an OTP code) in addition to your password" },
            { id: "c", text: "It automatically shares your password with friends" },
            { id: "d", text: "It doubles your Internet download speed" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "2FA adds a second security layer (such as a temporary OTP on a trusted device) even if someone discovers your password.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A fake email pretending to be from your bank or school that urgently asks you to click a link and enter your password or OTP is called Phishing.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Phishing scams use fake urgent messages and lookalike links to steal passwords, PINs, and OTPs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL smart practices for a safe, respectful Digital Footprint:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Never share OTPs, PINs, or passwords with anyone" },
            { id: "b", text: "Credit original creators or use Creative Commons media instead of plagiarising" },
            { id: "c", text: "Pause and think long-term before posting any photo or comment" },
            { id: "d", text: "Click every urgent 'You Won a Prize!' link right away" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Protecting OTPs/passwords, respecting copyright/credit, and thinking before posting protect your digital safety and reputation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following is an example of an 'Active Digital Footprint'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Knowingly uploading your Scratch game or posting a comment online" },
            { id: "b", text: "A website silently recording your device's IP address in the background" },
            { id: "c", text: "Browser cookies tracking pages behind the scenes" },
            { id: "d", text: "Turning off your tablet before bedtime" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "An Active Digital Footprint is data you intentionally share (comments, uploads, emails, forms), whereas IP logs and cookies are Passive Digital Footprints.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Copying another person's article, story, or artwork from a website and presenting it as your own work without permission or credit is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Two-Factor Authentication" },
            { id: "b", text: "Plagiarism" },
            { id: "c", text: "Mail Merge" },
            { id: "d", text: "Transition" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Using someone else's work as your own without credit is plagiarism; always write in your own words and cite sources or use Creative Commons media.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An SMS says: 'URGENT! Your bank prize of Rs. 25,000 expires in 5 minutes! Click bit.ly/xyz and enter your PIN & OTP now!' Which clues expose this as Phishing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fake 5-minute urgency, an unexpected prize, and asking for a secret PIN and OTP" },
            { id: "b", text: "It uses polite English grammar" },
            { id: "c", text: "It mentions a rupee amount" },
            { id: "d", text: "Banks always send prizes via shortened links asking for OTPs" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Real banks and schools NEVER ask for your PIN, password, or OTP, and scammers use fake urgency plus unexpected prizes to rush victims.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Once you press 'Delete' on an online photo or comment, it is guaranteed to disappear completely and nobody could have saved a screenshot.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Anything posted online can be screenshotted, copied, or cached within seconds, so always pause and think before posting.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Passive Footprints, Copyright, and Digital Wellbeing:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Passive Digital Footprints include background data such as cookies, search history, and device IP" },
            { id: "b", text: "Filtering for Creative Commons / Public Domain images and adding Image Credit respects copyright" },
            { id: "c", text: "Switching off screens 45–60 minutes before bedtime supports healthy sleep and digital balance" },
            { id: "d", text: "It is safe to share your 6-digit OTP if a caller claims to be 'customer support'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Cookies/history are passive footprints, Creative Commons + credit respects copyright, and screen-free wind-down helps wellbeing; NEVER share an OTP with anyone on the phone!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
