import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS2_COMPUTER: SeedSubjectSpec = {
  name: "Computer & Digital Skills",
  description:
    "Foundational ICT & Coding (Class 2) — Input-Process-Output (IPO) cycle, computers in daily life, special keyboard keys, mouse & desktop icons, drawing with text in Paint, and patterns & simple loops.",
  books: [
    {
      title: "Class 2 Computer & Digital Skills — Complete IPO, Desktop & Coding Guide",
      author: "EduPulse Primary ICT & Coding Faculty",
      publisher: "EduPulse NCF-FS Study Series",
      language: "English",
      description:
        "Complete Class 2 study handbook covering the IPO cycle, real-world uses of computers, special keyboard keys, desktop icons & folders, Paint text & stamps, and simple coding loops.",
      fileName: "class2-computer-digital-skills-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: IPO Cycle, Uses & Special Keys (Ch. 1 - 3)",
          lines: [
            "1. How a Computer Works (IPO Cycle): Input (entering data via keyboard/mouse/mic) -> Process (CPU thinks and works on data) -> Output (result shown on monitor/printer/speakers).",
            "2. Uses of Computers in Daily Life: Schools (teaching, timetables, report cards), Hospitals (patient records, health scans), Banks (account balances, ATMs), Railway/Airport counters (tickets), Homes (study, drawing, music).",
            "3. Mastering Keyboard Keys: Caps Lock (ALL CAPITAL LETTERS), Shift (type one capital letter or upper symbol like @ # ?), Backspace (erases to the LEFT of cursor), Delete (erases to the RIGHT of cursor), Arrow Keys (move cursor Up, Down, Left, Right).",
          ],
        },
        {
          heading: "Part II: Desktop, Paint Art & Simple Loops (Ch. 4 - 6)",
          lines: [
            "4. Advanced Mouse Skills & Desktop Icons: Desktop (first screen after startup), Icons (small pictures for apps/files), Taskbar & Start Menu, Folder (yellow box holding files), File (a saved drawing, letter, or song).",
            "5. Drawing & Text in Tux Paint / MS Paint: Text tool (A) adds words and labels, Magic/Stamps/Shapes tools decorate scenes, Save & Open keep artwork safe.",
            "6. Step-by-Step Patterns & Simple Loops: A loop repeats a set of steps automatically (e.g., Repeat 4 times: Move Forward + Turn Right = Square!).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 2 Computer & Digital Skills — Unit Test 1 (IPO Cycle, Uses & Keyboard)",
      description:
        "Covers Chapters 1 to 3: Input-Process-Output (IPO) Cycle, Uses of Computers in Daily Life, and Mastering Keyboard Keys.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "How a Computer Works: Input–Process–Output (IPO Cycle)",
        "Uses of Computers in Daily Life",
        "Mastering Keyboard Keys",
      ],
    },
    {
      title: "Class 2 Computer & Digital Skills — Unit Test 2 (Desktop, Paint & Loops)",
      description:
        "Covers Chapters 4 to 6: Advanced Mouse Skills & Desktop Icons, Drawing & Text in Tux Paint / MS Paint, and Step-by-Step Patterns & Simple Loops.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Advanced Mouse Skills & Desktop Icons",
        "Drawing & Text in Tux Paint / MS Paint",
        "Step-by-Step Patterns & Simple Loops",
      ],
    },
  ],
  chapters: [
    {
      title: "How a Computer Works: Input–Process–Output (IPO Cycle)",
      description:
        "Ch. 1 — Understanding how computers take Input, do Processing in the CPU, and give Output, compared with everyday examples.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; The Secret Behind Every Computer</h2>
        <p>Have you ever wondered how a computer turns the keys you press into a colourful picture or the answer to <code>12 + 8</code>? Every computer—big or small—follows a simple three-step rule called the <strong>IPO Cycle</strong>: <strong>Input &rarr; Process &rarr; Output</strong>!</p>
        <ul>
          <li>Explain the three stages of the <strong>IPO Cycle</strong>: <strong>Input</strong>, <strong>Process</strong>, and <strong>Output</strong>.</li>
          <li>Match real-life tasks (like making juice or sharpening a pencil) to the IPO cycle.</li>
          <li>Sort computer devices into <strong>Input devices</strong>, <strong>Processing device</strong>, and <strong>Output devices</strong>.</li>
        </ul>

        <h2>2. Breaking Down Input, Process, and Output</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Three IPO Stages</span>
          <ul>
            <li><strong>I — Input:</strong> The raw facts, numbers, words, clicks, or sounds we <em>put into</em> the computer. Input devices: <strong>Keyboard, Mouse, Microphone, Scanner</strong>.</li>
            <li><strong>P — Process:</strong> Working on the input, thinking, comparing, or calculating to turn it into something useful. Processing device: <strong>CPU (Central Processing Unit)</strong>.</li>
            <li><strong>O — Output:</strong> The final result that comes <em>out</em> for us to see, read, or hear! Output devices: <strong>Monitor, Printer, Speakers, Headphones</strong>.</li>
          </ul>
        </div>

        <p>Remember the golden computer cycle: <span class="note-formula">INPUT (Data In) &rarr; PROCESS (CPU Works) &rarr; OUTPUT (Result Out)</span></p>

        <h2>3. Everyday &amp; Computer IPO Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Example</th>
              <th>Input (What Goes In)</th>
              <th>Process (The Work Done)</th>
              <th>Output (Final Result)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Making Mango Shake</strong></td>
              <td>Mango pieces, milk, sugar</td>
              <td>Blades spinning inside mixer</td>
              <td>Tasty glass of mango shake</td>
            </tr>
            <tr>
              <td><strong>Sharpening a Pencil</strong></td>
              <td>Blunt pencil</td>
              <td>Turning inside the sharpener</td>
              <td>Sharp pencil ready to write</td>
            </tr>
            <tr>
              <td><strong>Adding Numbers on Computer</strong></td>
              <td>Typing <code>15 + 5</code> on Keyboard</td>
              <td>CPU adds 15 and 5</td>
              <td>Monitor displays <code>20</code></td>
            </tr>
            <tr>
              <td><strong>Printing a Drawing</strong></td>
              <td>Mouse clicks "Print" command</td>
              <td>CPU sends drawing data</td>
              <td>Printer prints picture on paper</td>
            </tr>
            <tr>
              <td><strong>Listening to a Rhyme</strong></td>
              <td>Double-clicking the song file</td>
              <td>CPU reads the audio file</td>
              <td>Speakers play music</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples &amp; Guided Practice</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Tracing a Maths Sum Through IPO</span>
          <p><strong>Problem:</strong> Kabir types <code>45 - 10</code> and presses Enter. Soon, <code>35</code> appears on the monitor. Label the Input, Process, and Output.</p>
          <ol>
            <li><strong>Input:</strong> Numbers <code>45</code>, <code>10</code>, and minus sign typed via the <strong>Keyboard</strong>.</li>
            <li><strong>Process:</strong> The <strong>CPU</strong> subtracts 10 from 45 inside its brain.</li>
            <li><strong>Output:</strong> The answer <code>35</code> appears on the <strong>Monitor</strong>!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Sorting Six Computer Parts into I, P, or O</span>
          <p><strong>Parts:</strong> <em>Microphone, Monitor, CPU, Mouse, Printer, Keyboard</em>.</p>
          <ul>
            <li><strong>Input Devices (send data IN):</strong> Keyboard, Mouse, Microphone.</li>
            <li><strong>Processing Device (works on data):</strong> CPU.</li>
            <li><strong>Output Devices (bring results OUT):</strong> Monitor, Printer.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Washing Clothes as an IPO Story</span>
          <p><strong>Question:</strong> In a washing machine, dirty clothes and detergent go inside, the drum spins and washes them, and clean clothes come out. Identify I, P, and O.</p>
          <p><strong>Answer:</strong> <strong>Input</strong> = Dirty clothes + soap + water; <strong>Process</strong> = Spinning and washing; <strong>Output</strong> = Clean clothes!</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out &amp; Exam Tips!</span>
          <ul>
            <li><strong>Input vs Output Trap:</strong> A <em>Microphone</em> takes your voice IN (Input), whereas <em>Speakers</em> send sound OUT (Output). Don't mix them up!</li>
            <li><strong>Only ONE main Processing device:</strong> Neither the keyboard nor the monitor does calculations—only the <strong>CPU</strong> processes!</li>
            <li><strong>Garbage In, Garbage Out:</strong> If you type wrong numbers as Input, the computer will still process them accurately and show a wrong answer. Always enter careful Inputs!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "IPO Cycle — Device & Activity Worksheet",
          description: "Practice sorting input/output devices and solving everyday IPO riddles.",
          htmlContent: `
            <h2>IPO Cycle Practice Sheet</h2>
            <p><span class="note-formula">Input Devices: Keyboard, Mouse, Mic</span> | <span class="note-formula">Process: CPU</span> | <span class="note-formula">Output: Monitor, Printer, Speakers</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Complete the IPO Table</span>
              <ul>
                <li>Making toast: Bread (<strong>Input</strong>) &rarr; Toasting inside toaster (<strong>Process</strong>) &rarr; Crispy Toast (<strong>Output</strong>).</li>
                <li>Recording a voice note: Speaking into <strong>Microphone (Input)</strong> &rarr; CPU saves sound &rarr; Hearing on <strong>Speakers (Output)</strong>.</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What does 'IPO' stand for in how a computer works?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inside – Paint – Open" },
            { id: "b", text: "Input – Process – Output" },
            { id: "c", text: "Internet – Print – Off" },
            { id: "d", text: "Icon – Power – Option" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Every computer works on the IPO cycle: Input (data in), Process (CPU works on data), and Output (result out).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of a computer acts as the Processing unit in the IPO cycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monitor" },
            { id: "b", text: "Printer" },
            { id: "c", text: "CPU" },
            { id: "d", text: "Mouse" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The CPU (Central Processing Unit) processes all inputs to produce meaningful outputs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A microphone is an Output device because it sends sound out to the room.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! A microphone is an Input device because it sends your voice into the computer. Speakers send sound out (Output).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL devices that are OUTPUT devices:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Monitor" },
            { id: "b", text: "Printer" },
            { id: "c", text: "Speakers" },
            { id: "d", text: "Keyboard" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Monitor, Printer, and Speakers give output (pictures, paper printouts, and sound). Keyboard is an Input device.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When you make mango shake in a mixer, what is the PROCESS step?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mango pieces, milk, and sugar" },
            { id: "b", text: "A tasty glass of mango shake" },
            { id: "c", text: "Blades spinning inside the mixer" },
            { id: "d", text: "Drinking the shake with a straw" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Mango pieces, milk, and sugar are the Input; blades spinning to blend them is the Process; and the glass of mango shake is the Output.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Kabir types 45 - 10 on the keyboard and sees 35 on the monitor. Which computer part actually did the subtraction?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Keyboard" },
            { id: "b", text: "CPU" },
            { id: "c", text: "Monitor" },
            { id: "d", text: "Mouse" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The keyboard only sends the numbers in (Input), and the monitor only displays the answer (Output). The CPU performs the calculation (Process).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If you type wrong numbers as Input into a computer, what happens to the Output?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The monitor automatically fixes your typing mistake" },
            { id: "b", text: "The computer processes the wrong input and gives a wrong answer" },
            { id: "c", text: "The printer turns off the CPU" },
            { id: "d", text: "The speakers read out the correct sum" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Following 'Garbage In, Garbage Out', a computer processes whatever input you enter, so wrong inputs lead to wrong outputs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the task of sharpening a blunt pencil, the sharp pencil ready to write is the Output.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! The blunt pencil is the Input, turning it inside the sharpener is the Process, and the sharp pencil is the Output.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL pairs that correctly match a computer part to its IPO stage:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keyboard — Input" },
            { id: "b", text: "CPU — Process" },
            { id: "c", text: "Speakers — Output" },
            { id: "d", text: "Printer — Input" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Keyboard is an Input device, CPU is the Processing unit, and Speakers are an Output device. A Printer is an Output device, not Input.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Uses of Computers in Daily Life",
      description:
        "Ch. 2 — Exploring how computers help people at school, hospitals, banks, railway stations & airports, shops, and homes.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Computers Everywhere!</h2>
        <p>Next time you go out with your family, look closely—computers are helping people almost everywhere! From booking train tickets to checking a patient's heartbeat in a hospital, computers make big tasks fast, neat, and accurate.</p>
        <ul>
          <li>Identify at least <strong>five real-world places</strong> where computers are used every day.</li>
          <li>Describe the specific job a computer does at <strong>schools, hospitals, banks, railway stations/airports, shops, and homes</strong>.</li>
          <li>Understand how computers help humans work better rather than replacing kindness and care.</li>
        </ul>

        <h2>2. Where Computers Help Us Every Day</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Real-World Computer Helpers</span>
          <ul>
            <li><strong>At School:</strong> Teachers use computers for smart-board lessons, preparing question papers, storing student attendance, and printing neat report cards.</li>
            <li><strong>At Hospitals:</strong> Doctors store patient medical history, check blood test reports, and view X-ray or health scans on computer screens.</li>
            <li><strong>At Banks:</strong> Computers keep track of everyone's savings safely and power <strong>ATM machines</strong> so people can withdraw cash anytime!</li>
            <li><strong>At Railway Stations &amp; Airports:</strong> Ticket clerks check seat availability, print tickets, and show arrival/departure times on display boards.</li>
            <li><strong>At Shops &amp; Supermarkets:</strong> Cashiers scan item barcodes to print fast, mistake-free shopping bills.</li>
            <li><strong>At Home:</strong> Families use computers and tablets for online homework, drawing, video-calling grandparents, reading e-books, and listening to music.</li>
          </ul>
        </div>

        <h2>3. Place-by-Place Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Place</th>
              <th>Who Uses It?</th>
              <th>Main Computer Tasks</th>
              <th>How It Helps People</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>School</strong></td>
              <td>Teachers &amp; Students</td>
              <td>Smart lessons, attendance, report cards, library records</td>
              <td>Makes learning visual and keeps records tidy</td>
            </tr>
            <tr>
              <td><strong>Hospital</strong></td>
              <td>Doctors &amp; Nurses</td>
              <td>Patient files, test reports, medical scans</td>
              <td>Helps doctors diagnose illness quickly</td>
            </tr>
            <tr>
              <td><strong>Bank</strong></td>
              <td>Bank staff &amp; Customers</td>
              <td>Account balances, deposits, ATM cash machines</td>
              <td>Fast, accurate money records 24x7</td>
            </tr>
            <tr>
              <td><strong>Railway / Airport</strong></td>
              <td>Booking clerks &amp; Travellers</td>
              <td>Seat booking, boarding passes, train timings</td>
              <td>Prevents double-booking the same seat</td>
            </tr>
            <tr>
              <td><strong>Supermarket</strong></td>
              <td>Shopkeepers &amp; Cashiers</td>
              <td>Barcode scanning, billing, stock checking</td>
              <td>Prints clear bills in seconds</td>
            </tr>
            <tr>
              <td><strong>Home</strong></td>
              <td>Parents &amp; Children</td>
              <td>Homework, e-learning, video calls, music</td>
              <td>Connects family and supports study</td>
            </tr>
          </tbody>
        </table>
        <p>Key takeaway: <span class="note-formula">Computers = Speed + Accuracy + Safe Record Keeping</span></p>

        <h2>4. Worked Examples &amp; Real-Life Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Helping Aunt Meera Book a Train Ticket</span>
          <p><strong>Question:</strong> Aunt Meera wants to travel from Delhi to Jaipur tomorrow. How does the railway computer help her?</p>
          <p><strong>Solution:</strong> The booking clerk enters Delhi, Jaipur, and tomorrow's date into the computer. Within seconds, the computer checks empty seats across all trains, books her exact seat number so no one else gets it, and prints her ticket!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Supermarket Barcode Magic</span>
          <p><strong>Question:</strong> When you buy 10 items at a grocery store, how does the cashier calculate the total bill in just 5 seconds without a notebook?</p>
          <p><strong>Solution:</strong> Each packet has black-and-white lines called a <strong>barcode</strong>. A barcode scanner reads the code into the computer, which automatically adds up the prices and prints an accurate bill!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Match the Place to the Job</span>
          <p><strong>Task:</strong> Match these tasks: <em>(1) Printing a blood report, (2) Taking out money from an ATM, (3) Preparing a class timetable</em>.</p>
          <p><strong>Answer:</strong> (1) Blood report &rarr; <strong>Hospital</strong>; (2) ATM cash &rarr; <strong>Bank</strong>; (3) Timetable &rarr; <strong>School</strong>.</p>
        </div>

        <h2>5. Common Mistakes &amp; Balanced Screen Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember &amp; Stay Balanced!</span>
          <ul>
            <li><strong>Computers assist doctors and teachers</strong>—they do NOT replace a caring doctor or teacher!</li>
            <li><strong>At home:</strong> Use computers for learning, drawing, and talking to family, and always make time for outdoor play, reading books, and sleeping well.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Uses of Computers — Place & Job Worksheet",
          description: "Quick match-the-following and scenario sheet for Class 2.",
          htmlContent: `
            <h2>Where Do Computers Work? Quick Sheet</h2>
            <p><span class="note-formula">School = Learning &amp; Reports</span> | <span class="note-formula">Hospital = Medical Records</span> | <span class="note-formula">Bank = Accounts &amp; ATMs</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Mini Check</span>
              <ol>
                <li>Which machine outside a bank uses a computer to give us cash? &rarr; <strong>ATM</strong></li>
                <li>Where do computers help print boarding passes? &rarr; <strong>Airports</strong></li>
                <li>What do shopkeepers scan to make fast bills? &rarr; <strong>Barcodes</strong></li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "At a bank, which computer-run machine lets customers withdraw cash using a bank card?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Printer" },
            { id: "b", text: "ATM" },
            { id: "c", text: "Scanner" },
            { id: "d", text: "Joystick" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "An ATM (Automated Teller Machine) is connected to bank computers so customers can withdraw cash safely.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How do computers help doctors in hospitals?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By cooking food for patients" },
            { id: "b", text: "By storing patient records and showing medical reports/scans" },
            { id: "c", text: "By booking movie tickets" },
            { id: "d", text: "By driving ambulances automatically" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Hospital computers store patient health records, lab test results, and diagnostic scans.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At railway stations and airports, computers help check seat availability and print tickets.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Reservation systems check free seats and print tickets or boarding passes accurately.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct ways computers are used at school:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Preparing timetables and report cards" },
            { id: "b", text: "Showing lessons on a smart board" },
            { id: "c", text: "Keeping library book records" },
            { id: "d", text: "Watering the school garden" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "School computers help with report cards, smart-board teaching, and library records.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At a supermarket billing counter, what black-and-white lines on a packet does the cashier scan to make a fast bill?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wallpaper" },
            { id: "b", text: "Barcode" },
            { id: "c", text: "Caps Lock" },
            { id: "d", text: "Recycle Bin" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A barcode scanner reads the barcode lines on each item into the computer so prices are added accurately in seconds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How do computers at railway stations and airports prevent two travellers from getting the exact same seat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They lock the station gates" },
            { id: "b", text: "They check and update live seat-booking records accurately" },
            { id: "c", text: "They drive the trains automatically" },
            { id: "d", text: "They paint seat numbers on the platform" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Railway and airport computers track empty and booked seats in real time so a booked seat is never given twice.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aunt Meera wants to talk to her grandson in another city while seeing his face on screen. Which home use of a computer helps her?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Printing a supermarket bill" },
            { id: "b", text: "Making a video call" },
            { id: "c", text: "Scanning a medical X-ray" },
            { id: "d", text: "Withdrawing cash from an ATM" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "At home, families use computers and tablets for video calling, online homework, reading e-books, and listening to music.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Computers replace kind teachers and doctors completely, so schools and hospitals no longer need people.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Computers assist teachers and doctors with records and lessons, but human care, kindness, and guidance are irreplaceable.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL places that are correctly matched with their computer task:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Home — online homework and reading e-books" },
            { id: "b", text: "Airport — printing boarding passes and showing flight timings" },
            { id: "c", text: "Hospital — storing patient history and lab test reports" },
            { id: "d", text: "Bank — growing vegetables in fields" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Homes, airports, and hospitals use computers for study/calls, tickets/boarding passes, and medical records respectively. Banks manage money and ATMs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Mastering Keyboard Keys",
      description:
        "Ch. 3 — Using special keys like Caps Lock, Shift, Backspace, Delete, and the four Arrow Keys like a pro.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Beyond ABCs</h2>
        <p>In Class 1, you met the Alphabet keys, Number keys, Spacebar, and Enter key. Now it is time to unlock the <strong>special helper keys</strong> on your keyboard! These keys let you type CAPITAL letters, type symbols like <code>?</code> and <code>!</code>, move around without a mouse, and erase mistakes neatly.</p>
        <ul>
          <li>Switch between capital and small letters using <strong>Caps Lock</strong> and <strong>Shift</strong>.</li>
          <li>Spot the big difference between <strong>Backspace</strong> and <strong>Delete</strong> when fixing typos.</li>
          <li>Move the blinking cursor in four directions using the <strong>Arrow Keys</strong>.</li>
        </ul>

        <h2>2. Meet the Five Special Helper Keys</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Special Keys &amp; How They Work</span>
          <ul>
            <li><strong>Caps Lock Key:</strong> A toggle (ON/OFF) key! When its tiny indicator light is <strong>ON</strong>, every alphabet key you press types in <strong>CAPITAL LETTERS</strong> (e.g., <code>INDIA</code>). Press it once more to turn it OFF for small letters.</li>
            <li><strong>Shift Key:</strong> There are <em>two</em> Shift keys (left and right). Hold <strong>Shift + a letter</strong> to make just <strong>one</strong> capital letter (like <code>R</code> in <code>Riya</code>). Hold <strong>Shift + a number key</strong> to type the top symbol (e.g., <code>Shift + 1 = !</code>, <code>Shift + / = ?</code>).</li>
            <li><strong>Backspace Key:</strong> Has a left-pointing arrow (&larr;). It erases one character to the <strong>LEFT</strong> (behind) the cursor.</li>
            <li><strong>Delete Key:</strong> Marked <code>Del</code> or <code>Delete</code>. It erases one character to the <strong>RIGHT</strong> (in front) of the cursor.</li>
            <li><strong>Arrow Keys (Cursor Control Keys):</strong> Four keys with arrows (&uarr;, &darr;, &larr;, &rarr;) that move the cursor Up, Down, Left, or Right without erasing anything!</li>
          </ul>
        </div>

        <h2>3. Special Keys Quick-Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Key Name</th>
              <th>Type / Look</th>
              <th>What It Does</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Caps Lock</strong></td>
              <td>Toggle key (has light)</td>
              <td>Types ALL letters in capitals while ON</td>
              <td><code>HAPPY BIRTHDAY</code></td>
            </tr>
            <tr>
              <td><strong>Shift</strong></td>
              <td>Modifier key (hold + press)</td>
              <td>Capitalises one letter OR types upper symbol</td>
              <td><code>Shift + m = M</code>; <code>Shift + 2 = @</code></td>
            </tr>
            <tr>
              <td><strong>Backspace</strong></td>
              <td>Top-right, &larr; arrow</td>
              <td>Deletes 1 letter to the <strong>LEFT</strong> of cursor</td>
              <td><code>CA|T</code> &rarr; <code>C|T</code></td>
            </tr>
            <tr>
              <td><strong>Delete</strong></td>
              <td>Marked <code>Delete</code> / <code>Del</code></td>
              <td>Deletes 1 letter to the <strong>RIGHT</strong> of cursor</td>
              <td><code>CA|T</code> &rarr; <code>CA|</code></td>
            </tr>
            <tr>
              <td><strong>Arrow Keys</strong></td>
              <td>&uarr; &darr; &larr; &rarr; cluster</td>
              <td>Moves cursor across lines and letters</td>
              <td>Jump back to fix a spelling</td>
            </tr>
          </tbody>
        </table>
        <p>Eraser memory trick: <span class="note-formula">Backspace = Erases LEFT (&larr;) | Delete = Erases RIGHT (&rarr;)</span></p>

        <h2>4. Worked Examples: Fix It Like an Editor!</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Backspace vs Delete Showdown</span>
          <p><strong>Situation:</strong> On screen, the cursor (<code>|</code>) sits in the middle of the misspelled word <code>BOK|K</code> (meant to be <code>BOOK</code>) or <code>AP|PLE</code> vs <code>BO|XK</code>.</p>
          <p>Look at <code>B O O | X K</code> (extra letter <code>X</code> is to the <em>right</em> of <code>|</code>):</p>
          <ul>
            <li>Press <strong>Delete</strong> once &rarr; removes <code>X</code> (to the right) &rarr; becomes <code>B O O | K</code>!</li>
            <li>Now look at <code>B O O X | K</code> (extra letter <code>X</code> is to the <em>left</em> of <code>|</code>):</li>
            <li>Press <strong>Backspace</strong> once &rarr; removes <code>X</code> (to the left) &rarr; becomes <code>B O O | K</code>!</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Typing "Hello, India!"</span>
          <p><strong>Question:</strong> Which special keys does Tanya need to type <code>Hello, India!</code> cleanly without turning Caps Lock ON and OFF repeatedly?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Hold <strong>Shift + h</strong> for capital <code>H</code>, then release Shift and type <code>ello, </code>.</li>
            <li>Hold <strong>Shift + i</strong> for capital <code>I</code>, then release Shift and type <code>ndia</code>.</li>
            <li>Hold <strong>Shift + 1</strong> to type the exclamation mark <code>!</code>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Moving Without Deleting</span>
          <p><strong>Question:</strong> Rohan typed a 4-line poem and spotted a missing letter on Line 1. How can he move the cursor up to Line 1 using only the keyboard?</p>
          <p><strong>Solution:</strong> Press the <strong>Up Arrow (&uarr;)</strong> key three times, then use the <strong>Left Arrow (&larr;)</strong> key to place the cursor right where the missing letter belongs!</p>
        </div>

        <h2>5. Common Mistakes &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Keyboard Traps!</span>
          <ul>
            <li><strong>Forgetting Caps Lock is ON:</strong> Always check the Caps Lock light—otherwise your whole sentence looks LIKE THIS!</li>
            <li><strong>Pressing Shift by itself does nothing!</strong> You must <em>hold</em> Shift down while pressing another key.</li>
            <li><strong>Don't erase a whole word with Backspace</strong> just to fix the first letter—use the <strong>Left Arrow (&larr;)</strong> key to jump straight to the typo!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Mastering Keyboard Keys — Editing Practice Sheet",
          description: "Quick drills on Shift symbols, Backspace vs Delete, and Arrow key navigation.",
          htmlContent: `
            <h2>Keyboard Helper Keys Cheat Sheet</h2>
            <p><span class="note-formula">Caps Lock = ALL CAPS</span> | <span class="note-formula">Shift + Key = 1 Capital / Top Symbol</span> | <span class="note-formula">Backspace = Left</span> | <span class="note-formula">Delete = Right</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Quick Drill</span>
              <ul>
                <li>In <code>CA|TS</code>, pressing <strong>Backspace</strong> removes: <strong>A</strong> (gives <code>C|TS</code>).</li>
                <li>In <code>CA|TS</code>, pressing <strong>Delete</strong> removes: <strong>T</strong> (gives <code>CA|S</code>).</li>
                <li>Which key types <code>?</code> when held with <code>/</code>? &rarr; <strong>Shift</strong>.</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "In the word 'COM|PUTER' (where | is the cursor), which letter gets erased if you press BACKSPACE once?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "P" },
            { id: "b", text: "M" },
            { id: "c", text: "C" },
            { id: "d", text: "R" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Backspace erases one character to the LEFT of the cursor (|). Just to the left of | is 'M'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which key do you hold down while pressing a number key to type symbols like '!' or '@'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Spacebar" },
            { id: "b", text: "Shift" },
            { id: "c", text: "Caps Lock" },
            { id: "d", text: "Enter" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Holding Shift and pressing a dual-symbol key types the upper character (such as !, @, #, $).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Arrow keys erase letters whenever you move the cursor left or right.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Arrow keys only move the cursor Up, Down, Left, or Right without deleting any text.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about keyboard helper keys:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Caps Lock turns ALL typed letters into capitals when ON" },
            { id: "b", text: "Delete erases the character to the RIGHT of the cursor" },
            { id: "c", text: "There are 4 Arrow keys: Up, Down, Left, and Right" },
            { id: "d", text: "Backspace erases the character to the RIGHT of the cursor" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Caps Lock types all capitals, Delete removes to the right, and there are 4 Arrow keys. Backspace removes to the LEFT, not right.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the word 'B O O | X K' (where | is the cursor), which key should you press once to erase the extra letter 'X'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Backspace" },
            { id: "b", text: "Delete" },
            { id: "c", text: "Caps Lock" },
            { id: "d", text: "Spacebar" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Here 'X' is to the RIGHT of the cursor (|). The Delete key erases one character to the right of the cursor.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Tanya wants to type 'Hello!' with only 'H' in capital and '!' at the end, without turning Caps Lock ON. Which key should she hold down with 'h' and '1'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Delete" },
            { id: "b", text: "Up Arrow" },
            { id: "c", text: "Shift" },
            { id: "d", text: "Backspace" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Holding Shift with a letter makes just that one letter capital, and holding Shift + 1 types the exclamation mark '!'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Rohan typed a 4-line poem and wants to move the cursor from Line 4 up to Line 1 without erasing any words. Which key should he press?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Backspace" },
            { id: "b", text: "Delete" },
            { id: "c", text: "Up Arrow key" },
            { id: "d", text: "Caps Lock" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Up Arrow (↑) key moves the cursor up one line at a time without deleting any text.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When the Caps Lock indicator light is ON, every alphabet key you press types in CAPITAL LETTERS.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Caps Lock is a toggle key; while its light is ON, all alphabet keys type in capital letters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Look at 'CA|TS' where | is the cursor. Select ALL true statements about editing or moving from here:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pressing Backspace once removes 'A' and leaves 'C|TS'" },
            { id: "b", text: "Pressing Delete once removes 'T' and leaves 'CA|S'" },
            { id: "c", text: "Pressing Left Arrow moves the cursor left without erasing 'A'" },
            { id: "d", text: "Pressing Shift by itself erases 'C'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Backspace removes 'A' (left), Delete removes 'T' (right), and Left Arrow moves without erasing. Pressing Shift alone does nothing.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Advanced Mouse Skills & Desktop Icons",
      description:
        "Ch. 4 — Navigating the Desktop screen, Start Menu, Taskbar, Icons, Files, and Folders with confident mouse control.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Your Computer's Welcome Desk</h2>
        <p>When a computer finishes turning ON, the first colourful screen that greets you is called the <strong>Desktop</strong>! Just like your study desk holds books, pencil boxes, and folders, the computer Desktop holds tiny pictures called <strong>Icons</strong>, a <strong>Taskbar</strong> at the bottom, and the <strong>Start Menu</strong>.</p>
        <ul>
          <li>Identify the main parts of the Desktop: <strong>Wallpaper, Icons, Taskbar, Start Button</strong>.</li>
          <li>Tell the difference between a <strong>File</strong> and a <strong>Folder</strong>.</li>
          <li>Use <strong>Right-Click</strong>, <strong>Double-Click</strong>, and <strong>Drag-and-Drop</strong> to open and organise icons.</li>
        </ul>

        <h2>2. Desktop Parts, Files &amp; Folders</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Know Your Desktop Screen</span>
          <ul>
            <li><strong>Desktop:</strong> The main screen area you see after the computer boots up. Its background picture is called the <strong>Wallpaper</strong>.</li>
            <li><strong>Icons:</strong> Small labelled pictures on the desktop (like <em>This PC</em>, <em>Recycle Bin</em>, or <em>MS Paint</em>).</li>
            <li><strong>Taskbar:</strong> The long strip at the bottom of the screen showing open apps, the clock, volume, and battery.</li>
            <li><strong>Start Button:</strong> The window-shaped button on the Taskbar that opens the <strong>Start Menu</strong> to find all programs and the <strong>Power (Shut down)</strong> button.</li>
          </ul>
        </div>

        <h3>What Is the Difference Between a File and a Folder?</h3>
        <p>Think of your school bag: a single drawing sheet is a <strong>File</strong>, while a plastic file-cover that keeps ten drawing sheets together is a <strong>Folder</strong>!</p>
        <p><span class="note-formula">File = One Saved Item (Drawing, Poem, Song) | Folder = Container Holding Files</span></p>

        <h2>3. Desktop Icons &amp; Mouse Actions Table</h2>
        <table>
          <thead>
            <tr>
              <th>Item / Action</th>
              <th>What It Looks Like</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Recycle Bin</strong></td>
              <td>Little wastebasket icon</td>
              <td>Holds deleted files temporarily in case you need them back</td>
            </tr>
            <tr>
              <td><strong>File</strong></td>
              <td>Page / picture / music note icon</td>
              <td>Stores one saved work (like <code>MyHouse.png</code>)</td>
            </tr>
            <tr>
              <td><strong>Folder</strong></td>
              <td>Yellow file-cabinet folder</td>
              <td>Groups related files neatly in one place</td>
            </tr>
            <tr>
              <td><strong>Right-Click on Desktop</strong></td>
              <td>Opens pop-up menu</td>
              <td>Lets you create a <em>New Folder</em> or change wallpaper</td>
            </tr>
            <tr>
              <td><strong>Drag-and-Drop</strong></td>
              <td>Hold left button &amp; slide</td>
              <td>Moves an icon across the desktop or drops a file into a folder</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples &amp; Guided Desktop Lab</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Organising Three Drawings Inside a Folder</span>
          <p><strong>Task:</strong> Sanya saved three drawings on her Desktop: <code>Sun.png</code>, <code>Cat.png</code>, and <code>Tree.png</code>. She wants to keep them tidy inside one yellow folder named <code>My Art</code>.</p>
          <ol>
            <li><strong>Right-click</strong> an empty spot on the Desktop &rarr; click <strong>New &rarr; Folder</strong>.</li>
            <li>Type <code>My Art</code> and press <strong>Enter</strong>.</li>
            <li><strong>Drag-and-drop</strong> each drawing icon onto the <code>My Art</code> folder! Now her Desktop is super neat.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Finding an App Not Shown on the Desktop</span>
          <p><strong>Question:</strong> Rohan cannot see the <em>Paint</em> icon on his Desktop wallpaper. Where should he look?</p>
          <p><strong>Solution:</strong> Click the <strong>Start Button</strong> on the Taskbar to open the <strong>Start Menu</strong>, where every installed app is listed alphabetically!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Accidentally Deleted a File?</span>
          <p><strong>Question:</strong> Meera accidentally deleted her poem file from the Desktop. Is it gone forever right away?</p>
          <p><strong>Solution:</strong> Not right away! Deleted files from the Desktop usually go into the <strong>Recycle Bin</strong>. Double-click the Recycle Bin, right-click her poem file, and choose <strong>Restore</strong>!</p>
        </div>

        <h2>5. Common Mistakes &amp; Desktop Safety Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Be Careful With Icons &amp; Recycle Bin!</span>
          <ul>
            <li><strong>Don't delete icons you didn't make!</strong> Always ask your teacher before deleting any file or folder in the school lab.</li>
            <li><strong>File vs Folder mix-up:</strong> You can put many files (and even smaller folders!) inside a Folder, but you cannot put a Folder inside a single picture File.</li>
            <li><strong>Hovering:</strong> Resting the mouse pointer over an icon for a second often shows its name or size—great for checking before you click!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Desktop, Files & Folders — Quick Practice Sheet",
          description: "Labeling and desktop navigation drill for Class 2 students.",
          htmlContent: `
            <h2>Desktop &amp; Icons Quick Sheet</h2>
            <p><span class="note-formula">Desktop = First Screen</span> | <span class="note-formula">Icons = Small App Pictures</span> | <span class="note-formula">Taskbar = Bottom Bar</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Check Your Knowledge</span>
              <ol>
                <li>Where do deleted files go first? &rarr; <strong>Recycle Bin</strong></li>
                <li>Which yellow icon holds many files together? &rarr; <strong>Folder</strong></li>
                <li>Which mouse click opens a New Folder menu on the Desktop? &rarr; <strong>Right-Click</strong></li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What are the small labelled pictures on the Desktop screen (such as Recycle Bin or Paint) called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Keyboards" },
            { id: "b", text: "Icons" },
            { id: "c", text: "Cursors" },
            { id: "d", text: "Cables" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Icons are the small graphic pictures on the Desktop representing apps, files, and folders.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where do files usually go first when you delete them from the Desktop?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Printer tray" },
            { id: "b", text: "Recycle Bin" },
            { id: "c", text: "Spacebar" },
            { id: "d", text: "Start Button" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Recycle Bin temporarily stores deleted files so you can restore them if deleted by mistake.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A Folder is a container that can hold many related Files inside it.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Just like a physical folder holds papers, a computer folder organises multiple files neatly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL parts you can find on a standard Windows Desktop:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wallpaper (background picture)" },
            { id: "b", text: "Taskbar at the bottom" },
            { id: "c", text: "Start Button" },
            { id: "d", text: "CPU cooling fan outside the monitor" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Wallpaper, Taskbar, and Start Button are all parts of the on-screen Desktop.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What do we call the background picture displayed on the Desktop screen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Taskbar" },
            { id: "b", text: "Wallpaper" },
            { id: "c", text: "Start Menu" },
            { id: "d", text: "Recycle Bin" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The background picture behind the icons on the Desktop is called the Wallpaper.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Rohan cannot see the MS Paint icon on his Desktop. Where should he click on the Taskbar to find all installed programs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Recycle Bin" },
            { id: "b", text: "Wallpaper" },
            { id: "c", text: "Start Button" },
            { id: "d", text: "Speaker cable" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Clicking the Start Button on the Taskbar opens the Start Menu, which lists all installed apps and programs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Sanya wants to move her drawing file 'Sun.png' into her 'My Art' folder on the Desktop. Which mouse action lets her hold the left button and slide the file onto the folder?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Right-click and close" },
            { id: "b", text: "Drag-and-drop" },
            { id: "c", text: "Turning off the monitor" },
            { id: "d", text: "Pressing Caps Lock" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Drag-and-drop (holding the left mouse button, sliding the icon, and releasing) moves a file into a folder or across the Desktop.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If you accidentally delete a poem file from the Desktop into the Recycle Bin, you can restore it back from inside the Recycle Bin.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Double-clicking the Recycle Bin lets you right-click the deleted file and choose Restore to bring it back.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL statements that correctly describe Files, Folders, and Desktop actions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A single saved drawing like 'Cat.png' is a File" },
            { id: "b", text: "A yellow Folder can hold many related files inside it" },
            { id: "c", text: "Right-clicking an empty Desktop spot opens a menu to make a New Folder" },
            { id: "d", text: "You can put a yellow Folder inside a single picture File" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A saved drawing is a File, a Folder holds files, and Right-click -> New -> Folder creates a new folder. You cannot put a Folder inside a single File.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Drawing & Text in Tux Paint / MS Paint",
      description:
        "Ch. 5 — Combining shapes, magic brushes/stamps, the Text (A) tool, and saving/opening artwork to create posters and greeting cards.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Making Posters That Speak!</h2>
        <p>In Class 1, you drew houses and suns with Pencil, Shapes, and Fill Bucket. In Class 2, let's level up! What if your drawing could also say <strong>"SAVE TREES!"</strong> or <strong>"HAPPY DIWALI!"</strong>? Using the <strong>Text Tool</strong>, <strong>Stamps / Magic Tools</strong>, and <strong>Save / Open</strong>, you can design full greeting cards and posters!</p>
        <ul>
          <li>Add clear titles and labels to drawings using the <strong>Text Tool (A / Abc)</strong>.</li>
          <li>Change <strong>font size</strong> and <strong>text colour</strong> before clicking away.</li>
          <li>Use <strong>Stamps / Magic effects</strong> (Tux Paint) or <strong>Airbrush / Callout Shapes</strong> (MS Paint).</li>
          <li><strong>Save</strong> your artwork with a meaningful name and <strong>Open</strong> it later.</li>
        </ul>

        <h2>2. Adding Text &amp; Special Effects</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Text Tool Steps</span>
          <ol>
            <li>Click the <strong>Text Tool</strong> (marked <strong>A</strong> in MS Paint or <strong>Abc</strong> in Tux Paint).</li>
            <li>Pick your favourite bright colour from the <strong>Colour Palette</strong>.</li>
            <li>Click on the white canvas where you want the words to appear. A dotted typing box opens!</li>
            <li>Type your message using the keyboard (use <strong>Shift</strong> for capitals!).</li>
            <li>Choose a nice <strong>Font</strong> and <strong>Size</strong>, then click outside the box to stamp the words onto your picture!</li>
          </ol>
        </div>

        <h2>3. Tool Comparison: Tux Paint vs MS Paint</h2>
        <table>
          <thead>
            <tr>
              <th>Creative Goal</th>
              <th>In MS Paint</th>
              <th>In Tux Paint</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Add Words / Title</strong></td>
              <td><strong>Text Tool (A)</strong></td>
              <td><strong>Text (Abc) / Label Tool</strong></td>
            </tr>
            <tr>
              <td><strong>Speech Bubbles / Stars</strong></td>
              <td><strong>Shapes</strong> (Callouts, 5-point Star)</td>
              <td><strong>Shapes</strong> &amp; <strong>Stamps</strong> (animals, planets, flowers)</td>
            </tr>
            <tr>
              <td><strong>Sparkles, Rainbows &amp; Grass</strong></td>
              <td><strong>Brushes</strong> (Spray / Crayon / Oil)</td>
              <td><strong>Magic Tool</strong> (Rainbow, Grass, Bricks, Snow)</td>
            </tr>
            <tr>
              <td><strong>Keep Artwork Safe</strong></td>
              <td><strong>File &rarr; Save</strong> (give a file name)</td>
              <td><strong>Save</strong> button (saves thumbnail automatically)</td>
            </tr>
            <tr>
              <td><strong>Edit Saved Art Later</strong></td>
              <td><strong>File &rarr; Open</strong></td>
              <td><strong>Open</strong> button &rarr; pick thumbnail</td>
            </tr>
          </tbody>
        </table>
        <p>Poster rule: <span class="note-formula">Clear Picture + Short Bold Title + Saved File Name = Great Digital Poster</span></p>

        <h2>4. Worked Examples: Poster &amp; Card Projects</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Designing a "Save Water" Poster</span>
          <p><strong>Goal:</strong> Draw a poster with a blue water drop and the title <code>SAVE WATER</code>.</p>
          <ol>
            <li>Draw a neat raindrop using the <strong>Curve / Pencil</strong> tool (make sure the outline is completely closed!) and fill it sky-blue with the <strong>Fill Bucket</strong>.</li>
            <li>Select the <strong>Text Tool (A)</strong>, pick dark blue colour, and set size to <strong>28</strong>.</li>
            <li>Click above the drop, turn on <strong>Caps Lock</strong>, and type <code>SAVE WATER</code>.</li>
            <li>Click <strong>File &rarr; Save</strong> and name the file <code>SaveWater_Class2</code>!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Can't I Edit My Words After Clicking Outside?</span>
          <p><strong>Problem:</strong> Aarav typed <code>HAPY BIRTHDAY</code> in MS Paint, clicked outside the text box to draw a balloon, and now wants to add the missing <code>P</code>.</p>
          <p><strong>Solution:</strong> Once you click outside the text box in MS Paint, the text turns into painted pixels on the canvas! Aarav can either press <strong>Undo</strong> right away if it was his last step, or use the <strong>Eraser</strong> carefully and re-type <code>HAPPY BIRTHDAY</code> with the Text tool.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Decorating a Garden Scene in Tux Paint</span>
          <p><strong>Task:</strong> Add real-looking green grass and a cute butterfly to a garden drawing in Tux Paint.</p>
          <p><strong>Solution:</strong> Click the <strong>Magic</strong> tool and pick <strong>Grass</strong> to paint blades along the bottom, then click the <strong>Stamp</strong> tool to place a butterfly sticker in the sky!</p>
        </div>

        <h2>5. Common Mistakes &amp; Saving Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Art Tips &amp; Common Mistakes</span>
          <ul>
            <li><strong>White text on a white canvas:</strong> If you type and see nothing, check your Colour 1! You might have white selected as the text colour.</li>
            <li><strong>Give clear file names:</strong> Name your file <code>DiwaliCard_Riya</code> instead of <code>Untitled1</code> so you can easily find it later!</li>
            <li><strong>Save often:</strong> Don't wait until the very last second of class to save your work.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Paint Posters & Text Tool — Quick Checklist",
          description: "Step-by-step checklist for adding text and saving drawings.",
          htmlContent: `
            <h2>Digital Poster Checklist</h2>
            <p><span class="note-formula">A / Abc = Text Tool</span> | <span class="note-formula">Magic / Brushes = Effects</span> | <span class="note-formula">Save = Keep Work Safe</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Before You Click Outside the Text Box</span>
              <ul>
                <li>Check the spelling of your title!</li>
                <li>Pick a colour that stands out against the background.</li>
                <li>Choose a large, readable font size for titles.</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which tool in MS Paint is marked with the letter 'A' and lets you type words onto a picture?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pencil Tool" },
            { id: "b", text: "Text Tool" },
            { id: "c", text: "Fill Bucket" },
            { id: "d", text: "Magnifier Tool" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Text tool (icon 'A' in MS Paint / 'Abc' in Tux Paint) adds typed words and titles to drawings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Tux Paint, which tool lets you add fun pre-made stickers like animals, flowers, or rockets?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Eraser Tool" },
            { id: "b", text: "Stamp Tool" },
            { id: "c", text: "Caps Lock" },
            { id: "d", text: "Recycle Bin" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Tux Paint's Stamp tool acts like a rubber sticker box containing pre-drawn images you can place on your canvas.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If your selected text colour is White and the canvas background is White, your typed words will look invisible.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! White text blends into a white background, so always pick a contrasting colour like black, blue, or red.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL good habits when creating and saving a poster in Paint:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Check spelling before clicking outside the text box" },
            { id: "b", text: "Save the file with a clear name like 'SaveTrees_Aarav'" },
            { id: "c", text: "Choose contrasting colours so the title is easy to read" },
            { id: "d", text: "Turn off the monitor without saving" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Checking spelling, using contrasting colours, and saving with a clear name are great digital art habits.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Tux Paint, which tool lets you paint special effects like Rainbow, Grass, Bricks, or Snow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Magic Tool" },
            { id: "b", text: "Recycle Bin" },
            { id: "c", text: "Caps Lock" },
            { id: "d", text: "Taskbar" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Tux Paint's Magic Tool has special brush effects such as Rainbow, Grass, Bricks, and Snow to decorate scenes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aarav typed 'HAPY' in MS Paint and clicked outside the dotted text box. Why can't he just click back inside the letters to insert the missing 'P'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The keyboard stops working after one word" },
            { id: "b", text: "Clicking outside turns the typed text into painted pixels on the canvas" },
            { id: "c", text: "The Save button locks the entire screen" },
            { id: "d", text: "MS Paint only allows numbers, not letters" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Once you click outside the text box in MS Paint, the words are stamped as painted pixels, so you must use Undo or Erase and re-type.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In MS Paint, if you want to load a drawing you saved yesterday so you can add more colours, which option should you click?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "File -> Open" },
            { id: "b", text: "Eraser Tool" },
            { id: "c", text: "Fill Bucket" },
            { id: "d", text: "Delete Key" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "File -> Open lets you browse and open your previously saved drawing file for viewing or editing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choosing a bright, contrasting colour (such as dark blue text on a white canvas) makes poster titles easy to read.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! High contrast between text colour and canvas colour ensures everyone can read your poster clearly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about adding text and saving posters in Paint:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Text tool is marked 'A' in MS Paint and 'Abc' in Tux Paint" },
            { id: "b", text: "You should pick your font size and colour before clicking outside the text box" },
            { id: "c", text: "Saving a file as 'SaveWater_Class2' makes it easy to find later" },
            { id: "d", text: "White text on a white canvas is the clearest combination" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Text tool uses A/Abc, font size/colour must be chosen before clicking away, and clear filenames help you find work. White text on white canvas is invisible.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Step-by-Step Patterns & Simple Loops",
      description:
        "Ch. 6 — Foundational coding: recognising growing & repeating patterns and using Repeat Loops to shorten repeated instructions.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Smart Shortcuts for Coders</h2>
        <p>Imagine you want a toy robot to jump 10 times. Would you rather write <em>"Jump!"</em> ten separate times, or say <strong>"Repeat 10 times: Jump!"</strong>? Smart coders hate typing the exact same step over and over—so they use a <strong>Loop</strong>! In this chapter, you will spot clever patterns and turn long lists of steps into short, smart loops.</p>
        <ul>
          <li>Identify <strong>repeating patterns</strong> and <strong>growing number/shape patterns</strong>.</li>
          <li>Understand a <strong>Loop (Repeat)</strong> as repeating an action a set number of times.</li>
          <li>Rewrite repeated step-by-step instructions using a neat <strong>Repeat</strong> rule.</li>
        </ul>

        <h2>2. Patterns &amp; The Power of Loops</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Coding Ideas</span>
          <ul>
            <li><strong>Repeating Pattern:</strong> A group of items (the <em>pattern unit</em>) that repeats again and again, like <code>&#9650; &#9679; &#9650; &#9679;</code>.</li>
            <li><strong>Growing Pattern:</strong> Each step grows by a fixed rule, such as <code>2, 4, 6, 8, ...</code> (+2 each time) or <code>1 star, 2 stars, 3 stars</code>!</li>
            <li><strong>Loop (Repeat Block):</strong> A coding instruction that runs the same steps multiple times automatically without rewriting them.</li>
          </ul>
        </div>

        <p>Coder shortcut formula: <span class="note-formula">Long Repeated Steps = Short Loop (Repeat N Times)</span></p>

        <h2>3. Long Steps vs Loop Shortcut Table</h2>
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Without a Loop (Long Way)</th>
              <th>With a Loop (Smart Coder Way)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Clap 5 Times</strong></td>
              <td>Clap, Clap, Clap, Clap, Clap</td>
              <td><code>Repeat 5 times [ Clap ]</code></td>
            </tr>
            <tr>
              <td><strong>Draw a Square</strong></td>
              <td>Forward, Turn Right, Forward, Turn Right, Forward, Turn Right, Forward, Turn Right</td>
              <td><code>Repeat 4 times [ Move Forward, Turn Right ]</code></td>
            </tr>
            <tr>
              <td><strong>Climb 6 Stairs</strong></td>
              <td>Step Up, Step Up, Step Up, Step Up, Step Up, Step Up</td>
              <td><code>Repeat 6 times [ Step Up ]</code></td>
            </tr>
            <tr>
              <td><strong>Plant 3 Saplings</strong></td>
              <td>Dig-Plant-Water, Dig-Plant-Water, Dig-Plant-Water</td>
              <td><code>Repeat 3 times [ Dig, Plant, Water ]</code></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples: Spot the Pattern &amp; Build a Loop!</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Drawing a Square Using a Loop</span>
          <p><strong>Problem:</strong> A little turtle robot draws a square by walking 10 steps and turning a corner right (90&deg;) for every side. How many times does it repeat <em>[Walk 10 steps + Turn Right]</em>?</p>
          <p><strong>Solution:</strong> A square has <strong>4 equal sides</strong> and <strong>4 corners</strong>. So the smart loop is:<br/>
          <code>Repeat 4 times: [ Walk 10 steps, Turn Right ]</code> — just 2 lines instead of 8!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Growing Pattern Detective</span>
          <p><strong>Pattern:</strong> Row 1 has <code>1</code> block, Row 2 has <code>3</code> blocks, Row 3 has <code>5</code> blocks. How many blocks will Row 4 and Row 5 have?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Look at the jump between rows: <code>1 &rarr; 3 (+2)</code>, <code>3 &rarr; 5 (+2)</code>.</li>
            <li>So the rule is <strong>Add 2 blocks</strong> each row!</li>
            <li>Row 4 = <code>5 + 2 = 7</code> blocks; Row 5 = <code>7 + 2 = 9</code> blocks.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Tracing What a Loop Prints</span>
          <p><strong>Code:</strong> <code>Repeat 3 times [ Say "Hop!", Jump ]</code></p>
          <p><strong>Question:</strong> How many times in total does the character jump?</p>
          <p><strong>Solution:</strong> Because <code>Jump</code> is inside a <code>Repeat 3 times</code> loop, the character says "Hop!" and jumps <strong>3 times</strong> in order: Hop-Jump, Hop-Jump, Hop-Jump!</p>
        </div>

        <h2>5. Common Mistakes &amp; Coder Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for Loop Mistakes!</span>
          <ul>
            <li><strong>Wrong repeat count:</strong> Repeating <code>[Walk + Turn Right]</code> only <strong>3 times</strong> leaves one side of the square open! Always count the sides carefully.</li>
            <li><strong>Step order inside the loop matters:</strong> Put the steps in exact order inside the brackets before repeating them.</li>
            <li><strong>Quick Revision:</strong> A <em>Loop</em> repeats actions; a <em>Repeating Pattern</em> repeats the same unit; a <em>Growing Pattern</em> changes by a steady rule.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Patterns & Simple Loops — Mini Coder Worksheet",
          description: "Practice converting repeated actions into Repeat loops and finishing patterns.",
          htmlContent: `
            <h2>Loops &amp; Patterns Practice Sheet</h2>
            <p><span class="note-formula">Loop = Repeat Steps Automatically</span></p>
            <div class="note-box note-box-violet">
              <span class="note-box-title">Try These 3 Challenges</span>
              <ol>
                <li>Write a loop to blink a light 7 times: <strong>Repeat 7 times [ Blink Light ]</strong>.</li>
                <li>Find the next number: 5, 10, 15, 20, ___ &rarr; <strong>25</strong> (rule: +5).</li>
                <li>How many times does <code>Repeat 4 times [ Clap twice ]</code> make you clap in total? &rarr; 4 &times; 2 = <strong>8 claps</strong>!</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "In coding, what is a 'Loop' used for?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To turn off the monitor" },
            { id: "b", text: "To repeat a set of instructions automatically" },
            { id: "c", text: "To delete all files on the computer" },
            { id: "d", text: "To make keyboard letters capital" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A loop repeats a group of steps a chosen number of times so coders don't have to write the same steps over and over.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "To draw a complete 4-sided square, how many times should a robot repeat [Move Forward, Turn Right]?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 times" },
            { id: "b", text: "3 times" },
            { id: "c", text: "4 times" },
            { id: "d", text: "6 times" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A square has 4 sides and 4 corners, so repeating [Move Forward, Turn Right] 4 times draws a full square.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Look at the growing number pattern: 3, 6, 9, 12, ____. What is the next number?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13" },
            { id: "b", text: "14" },
            { id: "c", text: "15" },
            { id: "d", text: "18" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Each number increases by +3 (3, 6, 9, 12), so 12 + 3 = 15.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about patterns and loops:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Loops make long repeated instructions shorter and neater" },
            { id: "b", text: "Repeat 3 times [Jump] makes the character jump 3 times" },
            { id: "c", text: "In a growing pattern, each step follows a steady rule" },
            { id: "d", text: "Loops can only be used once per week" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Loops shorten repeated instructions, execute actions the specified number of times, and growing patterns follow a steady rule.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What comes next in the repeating shape pattern: ▲ ● ▲ ● ▲ ____?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "▲" },
            { id: "b", text: "●" },
            { id: "c", text: "■" },
            { id: "d", text: "★" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The repeating unit is [▲ ●]. After ▲, the next shape in the pattern is ●.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Look at the code: Repeat 4 times [ Clap twice ]. How many claps will happen in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 claps" },
            { id: "b", text: "6 claps" },
            { id: "c", text: "8 claps" },
            { id: "d", text: "12 claps" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Each repetition performs 2 claps, and the loop runs 4 times: 2 + 2 + 2 + 2 = 8 claps in total.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a growing block pattern, Row 1 has 1 block, Row 2 has 3 blocks, and Row 3 has 5 blocks. How many blocks will Row 4 have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 blocks" },
            { id: "b", text: "7 blocks" },
            { id: "c", text: "8 blocks" },
            { id: "d", text: "9 blocks" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The pattern adds 2 blocks in each row (1 -> 3 -> 5). So Row 4 will have 5 + 2 = 7 blocks.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "To draw a complete 4-sided square, repeating [Move Forward, Turn Right] only 3 times will still close all 4 sides.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! A square has 4 sides, so repeating only 3 times leaves the fourth side open.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Select ALL instructions that correctly use a Loop shortcut:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Repeat 5 times [ Clap ] to clap 5 times" },
            { id: "b", text: "Repeat 6 times [ Step Up ] to climb 6 stairs" },
            { id: "c", text: "Repeat 3 times [ Say 'Hop!', Jump ] to jump 3 times" },
            { id: "d", text: "Repeat 1 time [ Jump ] to jump 10 times" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Repeating 5, 6, or 3 times matches the exact action count. Repeat 1 time [Jump] only jumps once, not 10 times.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
