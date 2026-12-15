import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS9_COMPUTER_AI: SeedSubjectSpec = {
  name: "Computer Applications & Artificial Intelligence",
  description:
    "CBSE Class 9 Computer Applications (Code 165) & Artificial Intelligence (Code 417) — Computer Systems, Operating Systems, Office Tools, Networking & Cyber Safety, Employability Skills, AI Project Cycle & Ethics, Data Literacy, Math for AI, Generative AI, and Python Programming.",
  books: [
    {
      title: "Class 9 Computer Applications & AI (CBSE 165/417) — Complete Study Guide",
      author: "EduPulse CS & AI Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "Comprehensive CBSE Code 165 & Code 417 handbook covering hardware/OS architecture, Writer/Calc/Impress tools, cyber safety, employability skills, AI 4Ws scoping, statistical data literacy, probability for AI, generative AI prompting, and Python fundamentals.",
      fileName: "class9-computer-ai-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part A: Computer Applications (Code 165) & Employability Skills",
          lines: [
            "1. Computer Systems & OS: IPO cycle, CPU (ALU/CU/Registers), Primary vs Secondary memory (RAM/ROM/SSD), GUI vs CLI OS, file management.",
            "2. Office Tools: Writer formatting & mail merge; Calc formulas (SUM, AVERAGE, IF, COUNT), cell referencing ($A$1); Impress slide master & transitions.",
            "3. Networks & Cyber Safety: LAN/MAN/WAN, router vs switch, URL/DNS/HTTP vs HTTPS, malware types, phishing, 2FA, digital footprint.",
            "4. Employability Skills: 7 Cs of communication, SMART goals, time management, sustainable green skills, entrepreneurial mindset.",
          ],
        },
        {
          heading: "Part B: Artificial Intelligence (Code 417) & Python Basics",
          lines: [
            "5. AI Reflection & Project Cycle: Human vs AI intelligence, 3 domains (Data, CV, NLP), 5 stages (Problem Scoping 4Ws -> Evaluation), AI ethics & bias.",
            "6. Data Literacy: Qualitative vs quantitative data, data security/privacy, bar/line/pie/histogram charts, data interpretation.",
            "7. Math for AI: Mean/median/mode, variance intuition, basic probability P(E) = n(E)/n(S), linear pattern recognition.",
            "8. Generative AI: Discriminative vs Generative models, LLMs, diffusion models, ethical risks (deepfakes, hallucinations), structured prompting.",
            "9. Python Programming: Variables, int/float/str/bool, input/print, if-elif-else, for/while loops, lists & indexing.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 9 Computer Applications — Systems, Office Tools & Cyber Safety Exam",
      description:
        "CBSE Code 165 unit assessment covering Computer Fundamentals, Office Productivity Tools, Networking, Cyber Safety, and Employability Skills.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Basics of Computer Systems & Operating Systems",
        "Office Tools: Word Processing, Spreadsheets & Presentations",
        "Computer Networks, Internet & Cyber Safety",
        "Employability Skills: Communication, Self-Management, Green & Entrepreneurial Skills",
      ],
    },
    {
      title: "Class 9 Artificial Intelligence & Python — Complete Assessment",
      description:
        "CBSE Code 417 unit assessment covering AI Project Cycle, Data Literacy, Math for AI, Generative AI, and Python Programming.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "AI Reflection, Project Cycle & Ethics",
        "Data Literacy & Statistical Representation",
        "Math for AI: Statistics & Probability Applications",
        "Introduction to Generative AI & Prompt Literacy",
        "Introduction to Python Programming (Data Types, Conditionals, Loops & Lists)",
      ],
    },
  ],
  chapters: [
    {
      title: "Basics of Computer Systems & Operating Systems",
      description:
        "IPO cycle, Von Neumann architecture (CPU, ALU, CU), primary vs secondary memory, storage units, I/O devices, and Operating System functions.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Introduction</h2>
        <p>Every digital device—from a classroom desktop to a smartphone or smart car—follows the same fundamental blueprint of computing. In this chapter, you will learn how hardware components process instructions using the <strong>Input–Process–Output (IPO)</strong> cycle, how memory hierarchy balances speed and permanence, and why the <strong>Operating System (OS)</strong> acts as the indispensable bridge between user applications and physical hardware.</p>

        <h2>2. Computer Architecture &amp; the IPO Cycle</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Architecture: Input &rarr; Process &rarr; Output (+ Storage)</span>
          <ul>
            <li><strong>Input Unit:</strong> Converts human-readable data into binary signals (<code>0</code> and <code>1</code>). Examples: Keyboard, Mouse, Scanner, Microphone, Barcode Reader, Touchpad.</li>
            <li><strong>Central Processing Unit (CPU):</strong> Often called the "brain" of the computer, consisting of three sub-units:
              <ul>
                <li><strong>ALU (Arithmetic Logic Unit):</strong> Performs arithmetic operations (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>) and logical comparisons (<code>&gt;</code>, <code>&lt;</code>, <code>=</code>).</li>
                <li><strong>CU (Control Unit):</strong> Directs the flow of data and instructions between memory, ALU, and I/O devices (fetch–decode–execute cycle).</li>
                <li><strong>Registers:</strong> Ultra-fast tiny storage slots inside the CPU holding the active instruction and operands.</li>
              </ul>
            </li>
            <li><strong>Output Unit:</strong> Translates processed binary results back into human-perceivable form (Monitor, Printer, Speaker, Projector).</li>
          </ul>
        </div>

        <h2>3. Memory Hierarchy &amp; Storage Units</h2>
        <p>A computer uses fast, volatile memory for active tasks and slower, non-volatile storage for permanent files.</p>
        <table>
          <thead>
            <tr>
              <th>Memory Type</th>
              <th>Volatility</th>
              <th>Speed &amp; Cost</th>
              <th>Primary Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Cache Memory (SRAM)</strong></td>
              <td>Volatile</td>
              <td>Fastest, most expensive</td>
              <td>Stores frequently accessed CPU instructions to prevent bottlenecks</td>
            </tr>
            <tr>
              <td><strong>RAM (Random Access Memory)</strong></td>
              <td>Volatile (loses data on power off)</td>
              <td>Very fast, moderate capacity (8–32 GB)</td>
              <td>Holds currently running OS and open applications</td>
            </tr>
            <tr>
              <td><strong>ROM (Read-Only Memory)</strong></td>
              <td>Non-volatile</td>
              <td>Fast read, small capacity</td>
              <td>Stores permanent boot firmware (<strong>BIOS / UEFI</strong>)</td>
            </tr>
            <tr>
              <td><strong>Secondary Storage (SSD / HDD / Pen Drive)</strong></td>
              <td>Non-volatile</td>
              <td>Slower than RAM, huge capacity (TB)</td>
              <td>Long-term storage of OS files, documents, photos, and software</td>
            </tr>
          </tbody>
        </table>

        <p>Standard digital capacity conversions follow powers of 2 (IEC/binary convention used in CBSE exams):</p>
        <p><span class="note-formula">1 Byte = 8 Bits &nbsp;|&nbsp; 1 KB = 1024 Bytes &nbsp;|&nbsp; 1 MB = 1024 KB &nbsp;|&nbsp; 1 GB = 1024 MB &nbsp;|&nbsp; 1 TB = 1024 GB</span></p>
        <p>Note: <strong>4 Bits = 1 Nibble</strong> (half a byte, representing one hexadecimal digit).</p>

        <h2>4. Operating Systems (OS) &amp; Utility Software</h2>
        <p>An <strong>Operating System</strong> (such as Windows, Linux/Ubuntu, macOS, Android, or iOS) is system software that manages hardware resources and provides a platform for application software.</p>
        <table>
          <thead>
            <tr>
              <th>OS Function</th>
              <th>What It Does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Process Management</strong></td>
              <td>Allocates CPU time among multiple running apps (multitasking)</td>
            </tr>
            <tr>
              <td><strong>Memory Management</strong></td>
              <td>Tracks free/used RAM and prevents programs from overwriting each other</td>
            </tr>
            <tr>
              <td><strong>File &amp; Directory Management</strong></td>
              <td>Organises data into hierarchical folders, permissions, and file paths</td>
            </tr>
            <tr>
              <td><strong>Device / I/O Management</strong></td>
              <td>Communicates with printers, GPUs, and keyboards via <strong>device drivers</strong></td>
            </tr>
            <tr>
              <td><strong>User Interface (UI)</strong></td>
              <td>Provides <strong>GUI</strong> (icons, windows, mouse) or <strong>CLI</strong> (text commands in terminal)</td>
            </tr>
          </tbody>
        </table>

        <h2>5. Worked Examples &amp; Applications</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Converting Storage Units</span>
          <p><strong>Problem:</strong> A student records 4 video tutorials, each of size 512 MB. How much total space in GB do they occupy?</p>
          <p><strong>Step 1:</strong> Total size in MB = 4 &times; 512 MB = 2048 MB.</p>
          <p><strong>Step 2:</strong> Since 1 GB = 1024 MB, divide by 1024: 2048 &divide; 1024 = <strong>2 GB</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Tracing the IPO Cycle in an ATM</span>
          <p><strong>Scenario:</strong> Withdrawing &#8377;2,000 from an ATM.</p>
          <ul>
            <li><strong>Input:</strong> Inserting ATM card, typing PIN and amount (&#8377;2,000) on keypad.</li>
            <li><strong>Process:</strong> CPU verifies PIN against bank server, checks account balance &ge; 2000, updates balance.</li>
            <li><strong>Output:</strong> Cash dispensed, receipt printed, and updated balance displayed on screen.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why a Computer Slows Down with Too Many Open Tabs</span>
          <p><strong>Explanation:</strong> Every open browser tab and program resides in <strong>RAM</strong>. When RAM fills up, the OS swaps inactive pages onto slower secondary storage (<strong>virtual memory / paging</strong>), causing noticeable lag until tabs are closed or RAM is upgraded.</p>
        </div>

        <h2>6. Common Misconceptions &amp; Exam Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li>Do not confuse <strong>RAM</strong> with <strong>Hard Disk / SSD</strong>: saving a document moves it from volatile RAM to permanent secondary storage!</li>
            <li>The CPU is NOT the entire metal tower/cabinet—the CPU is the microprocessor chip mounted on the motherboard inside the cabinet.</li>
            <li><strong>Software Types:</strong> System Software (OS, Compilers, Antivirus utilities) vs. Application Software (Word processor, Browser, Spreadsheet).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which component of the CPU coordinates data movement and fetches, decodes, and executes instructions without performing arithmetic calculations itself?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Arithmetic Logic Unit (ALU)" },
            { id: "b", text: "Control Unit (CU)" },
            { id: "c", text: "Random Access Memory (RAM)" },
            { id: "d", text: "Solid State Drive (SSD)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Control Unit (CU) directs all internal operations via control signals, while the ALU performs arithmetic and logical comparisons.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many bits make up 2 Nibbles, and how many Kilobytes equal 3 Megabytes (in binary convention)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 bits; 3000 KB" },
            { id: "b", text: "8 bits (1 Byte); 3072 KB" },
            { id: "c", text: "16 bits; 3072 KB" },
            { id: "d", text: "8 bits; 2048 KB" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "1 Nibble = 4 bits, so 2 Nibbles = 8 bits = 1 Byte. 1 MB = 1024 KB, so 3 MB = 3 × 1024 = 3072 KB.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "ROM (Read-Only Memory) is volatile memory that loses the BIOS boot program whenever the computer is switched off.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. ROM is non-volatile memory; it permanently retains the BIOS/UEFI firmware needed to start the computer even without power.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL core functions performed by an Operating System:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Process scheduling and multitasking management" },
            { id: "b", text: "Allocating and protecting RAM among active programs" },
            { id: "c", text: "File and directory hierarchy management" },
            { id: "d", text: "Physically fabricating silicon transistors inside the motherboard" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "An OS manages processes, memory, files, devices, and user interfaces. Hardware fabrication is a physical manufacturing step, not an OS software task.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of memory sits closest to the CPU core to reduce average access time for frequently used instructions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Optical Blu-ray Disc" },
            { id: "b", text: "Cache Memory" },
            { id: "c", text: "Magnetic Tape" },
            { id: "d", text: "USB Flash Drive" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Cache memory (L1/L2/L3 SRAM) sits on or right next to the CPU and delivers instructions far faster than main RAM or secondary drives.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which category of software includes operating systems, language translators (compilers/interpreters), device drivers, and antivirus utilities that manage hardware and support applications?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Presentation Software" },
            { id: "b", text: "Spreadsheet Application Software" },
            { id: "c", text: "System Software" },
            { id: "d", text: "Desktop Publishing Content" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "System Software (OS, device drivers, compilers, and system utilities) manages hardware and provides the platform for Application Software like presentations and spreadsheets.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student saves 8 PDF study guides of 256 MB each onto a blank 4 GB pen drive. Using the standard binary convention (1 GB = 1024 MB), how much free storage remains on the pen drive?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2048 MB (2 GB)" },
            { id: "b", text: "1024 MB (1 GB)" },
            { id: "c", text: "3072 MB (3 GB)" },
            { id: "d", text: "1536 MB (1.5 GB)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "8 files × 256 MB = 2048 MB = 2 GB used. Subtracting from 4 GB (4096 MB) leaves 4096 − 2048 = 2048 MB (2 GB) of free space.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Opening dozens of heavy applications simultaneously causes noticeable system lag even when the SSD still has 200 GB of free space. Reason (R): When physical RAM fills up, the Operating System moves inactive memory pages to slower secondary storage (virtual memory paging), increasing access latency.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Active programs reside in fast RAM. Once RAM saturates, virtual memory paging swaps data onto much slower secondary storage, directly causing sluggish performance.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Clicking 'Save' while editing a new document copies its active data from volatile RAM to permanent non-volatile secondary storage such as an SSD or hard disk.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Unsaved edits live temporarily in volatile RAM; saving writes the file permanently onto non-volatile secondary storage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about CPU architecture, user interfaces, and storage units:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A CLI uses typed text commands, whereas a GUI uses icons, windows, and a pointer" },
            { id: "b", text: "The entire metal desktop cabinet housing the power supply is technically termed the CPU microprocessor" },
            { id: "c", text: "Registers inside the CPU temporarily hold active instructions and operands for ultra-fast access" },
            { id: "d", text: "1 Terabyte (TB) equals 1024 Gigabytes (GB) in binary storage measurement" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, c, and d are correct. Option b is a common misconception: the CPU is the microprocessor chip on the motherboard, not the outer cabinet.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Office Tools: Word Processing, Spreadsheets & Presentations",
      description:
        "Document formatting, styles, and Mail Merge in Writer; formulas, functions (SUM, AVERAGE, IF, COUNT), absolute vs relative referencing, and charts in Calc; Slide Master & transitions in Impress.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Overview</h2>
        <p>Office productivity suites (such as LibreOffice Writer/Calc/Impress or MS Word/Excel/PowerPoint) are foundational digital tools in CBSE Code 165. Mastering styles, spreadsheet cell referencing, and clean presentation design saves hours of manual work and prevents calculation errors.</p>

        <h2>2. Word Processing (Writer / Word)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Document Features</span>
          <ul>
            <li><strong>Formatting Types:</strong> <em>Character</em> (bold, font, superscript <code>x²</code>, subscript <code>H₂O</code>), <em>Paragraph</em> (alignment, line spacing, indentation), and <em>Page</em> (margins, portrait/landscape orientation, headers &amp; footers).</li>
            <li><strong>Find &amp; Replace / Spell Check:</strong> Quickly corrects recurring terms across a long report.</li>
            <li><strong>Mail Merge:</strong> Combines a <strong>Main Document</strong> (standard letter/certificate) with a <strong>Data Source</strong> (spreadsheet/address list of recipients) to auto-generate personalised letters or invitations!</li>
          </ul>
        </div>

        <h2>3. Spreadsheets (Calc / Excel)</h2>
        <p>A spreadsheet organises data in a grid of <strong>rows</strong> (1, 2, 3...) and <strong>columns</strong> (A, B, C...). The intersection is a <strong>cell</strong> (e.g., <code>B4</code>), and every formula must begin with an <code>=</code> sign.</p>
        <table>
          <thead>
            <tr>
              <th>Function / Concept</th>
              <th>Syntax Example</th>
              <th>Output &amp; Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>SUM &amp; AVERAGE</strong></td>
              <td><code>=SUM(B2:B6)</code> / <code>=AVERAGE(B2:B6)</code></td>
              <td>Adds or computes arithmetic mean of cells B2 through B6</td>
            </tr>
            <tr>
              <td><strong>MIN, MAX &amp; COUNT</strong></td>
              <td><code>=MAX(B2:B6)</code> / <code>=COUNT(B2:B6)</code></td>
              <td>Finds highest value; counts cells containing numbers only</td>
            </tr>
            <tr>
              <td><strong>IF (Logical)</strong></td>
              <td><code>=IF(C2&gt;=33, "Pass", "Fail")</code></td>
              <td>Evaluates condition and returns first text if true, second if false</td>
            </tr>
            <tr>
              <td><strong>Relative Reference</strong></td>
              <td><code>=B2*C2</code></td>
              <td>Adjusts automatically when copied down to row 3 (<code>=B3*C3</code>)</td>
            </tr>
            <tr>
              <td><strong>Absolute Reference</strong></td>
              <td><code>=B2*$D$1</code></td>
              <td><code>$</code> locks column D and row 1 so tax/discount rate never shifts!</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Presentations (Impress / PowerPoint)</h2>
        <ul>
          <li><strong>Slide Master:</strong> Controls uniform logo placement, fonts, and footer across all slides in one edit.</li>
          <li><strong>Slide Transition vs. Animation:</strong> <em>Transition</em> is the visual effect between two slides; <em>Animation</em> applies to individual text boxes or images inside a single slide.</li>
          <li><strong>Design Rule (6&times;6 Rule):</strong> Keep slides concise (at most ~6 bullets per slide, ~6 words per bullet) with high-contrast legible fonts.</li>
        </ul>

        <h2>5. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Spreadsheet GST Calculation with Absolute Reference</span>
          <p><strong>Problem:</strong> Cell <code>E1</code> stores GST rate <code>18%</code>. Column <code>B</code> (B2:B5) holds item prices. What formula in <code>C2</code> can be dragged down to <code>C5</code> cleanly?</p>
          <p><strong>Solution:</strong> Write <span class="note-formula">=B2*$E$1</span> in <code>C2</code>. When dragged to <code>C3</code>, <code>B2</code> shifts relatively to <code>B3</code> while <code>$E$1</code> stays locked on the 18% cell!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Debugging a Spreadsheet Formula</span>
          <p><strong>Problem:</strong> A student types <code>SUM(A1:A5)</code> in a cell and sees literal text instead of the sum. Why?</p>
          <p><strong>Solution:</strong> Every formula/function in Calc or Excel MUST start with <code>=</code> (i.e., <code>=SUM(A1:A5)</code>). Without <code>=</code>, it is treated as plain text.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Choosing the Right Chart</span>
          <p><strong>Scenario:</strong> Comparing monthly rainfall across 12 months (Jan–Dec) vs. showing percentage share of 4 budget categories.</p>
          <p><strong>Solution:</strong> Use a <strong>Column/Bar or Line Chart</strong> for monthly trends over time, and a <strong>Pie Chart</strong> for percentage shares of a single whole (100%).</p>
        </div>

        <h2>6. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Pitfalls</span>
          <p><code>COUNT(A1:A5)</code> counts <em>numeric</em> cells only, whereas <code>COUNTA(A1:A5)</code> counts all non-empty cells (including text). Also remember Mail Merge requires two separate components: a main template document and a structured recipient data source.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Office Tools Shortcuts & Calc Formulas Cheat Sheet",
          description: "Quick revision of keyboard shortcuts, Writer formatting, and spreadsheet functions for CBSE Class 9 exams.",
          htmlContent: `
            <h2>Essential Keyboard Shortcuts &amp; Formula Reference</h2>
            <table>
              <thead><tr><th>Shortcut / Formula</th><th>Action</th></tr></thead>
              <tbody>
                <tr><td><code>Ctrl + B / I / U</code></td><td>Bold / Italic / Underline selected text</td></tr>
                <tr><td><code>Ctrl + Z / Ctrl + Y</code></td><td>Undo / Redo last action</td></tr>
                <tr><td><code>Ctrl + H</code></td><td>Open Find and Replace dialog</td></tr>
                <tr><td><code>Ctrl + Shift + =</code> / <code>Ctrl + =</code></td><td>Superscript / Subscript (MS Word)</td></tr>
                <tr><td><code>F5</code></td><td>Start Slide Show from beginning (Impress/PowerPoint)</td></tr>
                <tr><td><code>=COUNTA(range)</code></td><td>Counts all non-empty cells (numbers + text)</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which feature in a word processor merges a standard invitation letter template with a table of 200 parent names and addresses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Track Changes" },
            { id: "b", text: "Mail Merge" },
            { id: "c", text: "Word Wrap" },
            { id: "d", text: "Header & Footer" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mail Merge automates creating personalised documents by linking a main template document with a structured data source.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If cell C2 contains the formula '=B2*$F$1' and you copy-drag it down to cell C4, what will the formula in C4 become?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "=B4*$F$3" },
            { id: "b", text: "=B4*$F$1" },
            { id: "c", text: "=B2*$F$1" },
            { id: "d", text: "=D4*$F$1" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "B2 is a relative reference so it changes by +2 rows to B4, whereas $F$1 is an absolute reference locked on column F and row 1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In LibreOffice Calc or Excel, if cells A1:A4 contain [10, 'Absent', 20, 30], what does =COUNT(A1:A4) return?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "3" },
            { id: "c", text: "60" },
            { id: "d", text: "#VALUE! error" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "COUNT() counts only cells containing numeric values (10, 20, 30 = 3 cells) and ignores text strings like 'Absent'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Slide Transitions control how individual bullet points enter within a single slide, whereas Animations control movement from one slide to the next.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is the opposite: Slide Transitions govern movement between slides, while Animations control objects inside a slide.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid practices for professional spreadsheet and presentation design:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Begin every spreadsheet formula with an equals (=) sign" },
            { id: "b", text: "Use Slide Master for consistent headers, logos, and fonts across slides" },
            { id: "c", text: "Use $ signs for fixed tax/discount cells before dragging formulas" },
            { id: "d", text: "Paste entire textbook paragraphs onto every presentation slide in 10pt font" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Formulas require '=', Slide Master keeps branding uniform, and absolute references prevent formula drift; crowded slides hurt readability.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which spreadsheet function counts ALL non-empty cells in the range A1:A10, including text entries such as 'Absent' alongside numeric entries?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "=SUM(A1:A10)" },
            { id: "b", text: "=COUNT(A1:A10)" },
            { id: "c", text: "=COUNTA(A1:A10)" },
            { id: "d", text: "=AVERAGE(A1:A10)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "=COUNTA() counts all non-blank cells (numbers and text), whereas =COUNT() counts only numeric cells, and SUM/AVERAGE perform arithmetic on numbers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In LibreOffice Calc, cells B2, B3, and B4 contain 28, 45, and 60 respectively. Cell C2 contains =IF(B2>=33, \"Pass\", \"Fail\") and is copy-dragged down to C3 and C4. What values appear in C2, C3, and C4?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pass, Pass, Pass" },
            { id: "b", text: "Fail, Fail, Pass" },
            { id: "c", text: "Fail, Pass, Pass" },
            { id: "d", text: "#VALUE!, Pass, Pass" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Relative cell referencing shifts B2 to B3 and B4: 28 < 33 returns 'Fail', while 45 >= 33 and 60 >= 33 both return 'Pass'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: A school science club wants to show how its ₹10,000 annual budget is split across 4 categories (Lab Kits 40%, Books 25%, Trips 20%, Refreshments 15%) and separately track monthly electricity usage from January to December. Which chart pair is most suitable?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Scatter plot for budget share; Pie chart for 12-month usage" },
            { id: "b", text: "Pie chart for 12-month usage; Text table only for budget share" },
            { id: "c", text: "Radar chart for both datasets" },
            { id: "d", text: "Pie chart for the 4 budget shares; Line or Column chart for the 12-month trend" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Pie chart effectively represents percentage shares summing to 100% across a few categories, whereas a Line or Column chart tracks trends over 12 chronological months.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Mail Merge in a word processor operates solely inside a single document and cannot import recipient lists from an external spreadsheet data source.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Mail Merge specifically combines two components: a Main Document template and a structured Data Source (such as a Calc/Excel spreadsheet or address table).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid statements regarding formatting, shortcuts, and presentation design in Office tools:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Superscript (x²) and Subscript (H₂O) are Character formatting attributes" },
            { id: "b", text: "Applying the 6×6 rule keeps slides concise and readable during presentations" },
            { id: "c", text: "Typing SUM(A1:A5) without a leading '=' sign automatically computes the sum in Calc" },
            { id: "d", text: "Pressing Ctrl + H opens Find and Replace, while F5 starts a Slide Show from slide 1" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, b, and d are accurate. Without a leading '=' sign, Calc treats SUM(A1:A5) as plain literal text rather than a formula.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Computer Networks, Internet & Cyber Safety",
      description:
        "PAN, LAN, MAN, WAN; wired vs wireless media; routers, switches & modems; URLs, DNS, HTTP vs HTTPS; malware, phishing, digital footprints, and 2FA.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Network Basics</h2>
        <p>A <strong>computer network</strong> interconnects two or more computing devices to share files, printers, and internet connectivity. Depending on geographical span, networks are classified as:</p>
        <table>
          <thead>
            <tr>
              <th>Network Type</th>
              <th>Geographical Scope</th>
              <th>Typical Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>PAN</strong> (Personal Area Network)</td>
              <td>Up to ~10 metres</td>
              <td>Bluetooth earphones paired with smartphone, smartwatch</td>
            </tr>
            <tr>
              <td><strong>LAN</strong> (Local Area Network)</td>
              <td>Single room, building, or school campus</td>
              <td>School computer lab Ethernet &amp; Wi-Fi network</td>
            </tr>
            <tr>
              <td><strong>MAN</strong> (Metropolitan Area Network)</td>
              <td>Across a city (5–50 km)</td>
              <td>City cable TV network or inter-branch municipal network</td>
            </tr>
            <tr>
              <td><strong>WAN</strong> (Wide Area Network)</td>
              <td>Countries &amp; continents</td>
              <td>The <strong>Internet</strong> (largest WAN), global banking network</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Network Media, Hardware &amp; Web Addressing</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Transmission Media &amp; Key Devices</span>
          <ul>
            <li><strong>Guided (Wired):</strong> Twisted-pair (Ethernet/RJ45), Coaxial cable, and <strong>Optical Fibre</strong> (fastest, transmits data as light pulses, immune to electromagnetic interference).</li>
            <li><strong>Unguided (Wireless):</strong> Wi-Fi (radio waves), Bluetooth, Infrared, Satellite links.</li>
            <li><strong>Switch:</strong> Connects devices inside a LAN and forwards frames intelligently using MAC addresses.</li>
            <li><strong>Router:</strong> Connects different networks (e.g., school LAN to ISP/Internet) and finds optimal paths using IP addresses.</li>
            <li><strong>Modem:</strong> <em>Modulator–Demodulator</em> converting digital signals to analog/carrier signals over ISP lines and back.</li>
          </ul>
        </div>
        <p><strong>Web Architecture:</strong> Every resource on the web has a <strong>URL</strong> (e.g., <code>https://ncert.nic.in/textbook</code>). <strong>DNS (Domain Name System)</strong> acts like a phonebook translating human domain names into numeric <strong>IP addresses</strong>. <strong>HTTPS</strong> adds TLS encryption over HTTP so passwords and UPI payments cannot be eavesdropped on.</p>

        <h2>3. Cyber Safety, Malware &amp; Digital Ethics</h2>
        <table>
          <thead>
            <tr>
              <th>Threat</th>
              <th>How It Operates</th>
              <th>Primary Defence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Phishing</strong></td>
              <td>Fake email/SMS posing as bank or school asking for OTP/password</td>
              <td>Verify sender URL, never share OTP/PIN</td>
            </tr>
            <tr>
              <td><strong>Malware (Virus / Worm / Trojan / Ransomware)</strong></td>
              <td>Harmful code; Trojans disguise as useful apps; Ransomware locks files for money</td>
              <td>Updated OS &amp; antivirus, avoid pirated downloads, offline backups</td>
            </tr>
            <tr>
              <td><strong>Identity Theft &amp; Cyberbullying</strong></td>
              <td>Stealing personal data or harassing online</td>
              <td>Strong unique passwords + <strong>2FA</strong>, privacy settings, report to cybercrime.gov.in</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Selecting Network Type &amp; Medium</span>
          <p><strong>Problem:</strong> A school wants to connect 40 lab computers inside one building at high speed, and link its main office with a sister branch 18 km away across the city. Name the network types.</p>
          <p><strong>Solution:</strong> Connecting the 40 lab computers in one building forms a <strong>LAN</strong> (using Cat6 Ethernet/Switch). Connecting two branches 18 km apart across the city forms a <strong>MAN</strong> (e.g., via leased optical fibre).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Spotting a Phishing URL</span>
          <p><strong>Problem:</strong> A student gets an SMS: <em>"Update KYC immediately at http://sbi-kyc-verify-bonus.xyz or account blocks!"</em> Identify 3 red flags.</p>
          <p><strong>Solution:</strong> (1) Uses insecure <code>http://</code> without HTTPS padlock; (2) suspicious unofficial domain <code>.xyz</code> instead of official <code>sbi.co.in</code>; (3) artificial urgency/panic ("account blocks") designed to trick users.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Active vs. Passive Digital Footprint</span>
          <p><strong>Explanation:</strong> Posting a photo on Instagram or writing a comment creates an <strong>active digital footprint</strong> (deliberately shared), whereas websites logging your IP address, browser type, and search cookies silently create a <strong>passive digital footprint</strong>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember the Difference!</span>
          <p><strong>Internet</strong> is the global physical network of networks (hardware + protocols), whereas the <strong>World Wide Web (WWW)</strong> is the collection of interlinked hypertext pages accessed over the Internet via browsers. Also, an <strong>Antivirus</strong> removes malware, whereas a <strong>Firewall</strong> monitors and filters incoming/outgoing network traffic.</p>
        </div>
      `,
      questions: [
        {
          text: "Which protocol or system translates a human-friendly website domain like 'ncert.nic.in' into a machine-routable IP address?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "HTML" },
            { id: "b", text: "DNS (Domain Name System)" },
            { id: "c", text: "SMTP" },
            { id: "d", text: "Bluetooth" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "DNS acts as the Internet's directory service, resolving domain names into numeric IPv4/IPv6 addresses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which wired transmission medium transmits data as pulses of light, supports the highest bandwidth over long distances, and is immune to electromagnetic interference?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Twisted-pair copper cable" },
            { id: "b", text: "Coaxial cable" },
            { id: "c", text: "Optical Fibre cable" },
            { id: "d", text: "Infrared beam" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Optical fibre uses total internal reflection of light inside glass/plastic strands, avoiding electrical interference and enabling gigabit speeds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A Trojan Horse is malicious software that disguises itself as legitimate useful software to trick the user into installing it.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Unlike worms that self-replicate across networks, Trojans rely on user deception (appearing as free games or cracks).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL effective cyber safety practices to protect your online accounts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Enabling Two-Factor Authentication (2FA)" },
            { id: "b", text: "Checking for HTTPS padlock before entering banking/login credentials" },
            { id: "c", text: "Using unique strong passphrases for different websites" },
            { id: "d", text: "Sharing your OTP over phone with someone claiming to be bank support" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "2FA, HTTPS verification, and unique strong passwords protect accounts; legitimate banks never ask for your OTP or PIN.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Pairing wireless headphones with a laptop within a 2-metre radius is an example of which network type?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "WAN" },
            { id: "b", text: "MAN" },
            { id: "c", text: "PAN (Personal Area Network)" },
            { id: "d", text: "Campus Area Network" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Short-range personal device connections (~10 m via Bluetooth/USB) constitute a Personal Area Network (PAN).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which hardware device interconnects separate networks (such as linking a school LAN to an Internet Service Provider) and forwards packets along optimal routes using IP addresses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Router" },
            { id: "b", text: "Ethernet Switch (within a single LAN)" },
            { id: "c", text: "Inkjet Printer" },
            { id: "d", text: "Bluetooth Receiver" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Router connects different networks and routes packets using IP addresses, whereas a Switch connects devices within a single LAN using MAC addresses.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student uploads a school competition photo online while shopping websites quietly record the student's IP address, browser type, and cookies in the background. How are these two records classified?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both are passive digital footprints" },
            { id: "b", text: "Both are forms of ransomware" },
            { id: "c", text: "Uploading the photo is an active digital footprint; silent cookie/IP logging is a passive digital footprint" },
            { id: "d", text: "Uploading the photo is a passive footprint; cookie logging is an active footprint" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Active digital footprints come from data deliberately shared by the user (posts, comments), whereas passive footprints are collected silently in the background (cookies, IP logs).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Submitting your net-banking password on a URL beginning with 'https://' is far safer on public Wi-Fi than on 'http://'. Reason (R): HTTPS encrypts data in transit with TLS, whereas HTTP transmits data in readable plaintext.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "TLS encryption under HTTPS protects credentials from eavesdroppers on shared networks, directly explaining why HTTPS is critical over plain HTTP.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Internet and the World Wide Web (WWW) are identical terms referring strictly to the physical fibre-optic cables buried underground.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Internet is the global physical network of interconnected networks, whereas the WWW is the collection of hypertext webpages accessed over the Internet.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL genuine red flags that indicate a likely phishing SMS or fraudulent login webpage:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Opening https://ncert.nic.in directly from your saved school bookmark" },
            { id: "b", text: "An unofficial lookalike link such as http://sbi-kyc-bonus.xyz requesting your PIN" },
            { id: "c", text: "Urgent panic threats claiming your account will be blocked in 10 minutes unless you share an OTP" },
            { id: "d", text: "Missing HTTPS encryption on a site asking for sensitive banking credentials" },
          ],
          correctAnswers: ["b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Lookalike domains, artificial urgency for OTPs, and unencrypted HTTP login pages are classic phishing red flags; accessing a verified HTTPS bookmark is safe.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Employability Skills: Communication, Self-Management, Green & Entrepreneurial Skills",
      description:
        "CBSE Part A Employability Skills — Verbal/non-verbal/visual communication & 7 Cs, SMART goals, stress & time management, entrepreneurship traits, and green economy/sustainability.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Importance</h2>
        <p>In CBSE Skill Education (Code 417), technical AI/IT skills are paired with <strong>Employability Skills (Part A)</strong> because career readiness requires clear communication, emotional self-regulation, problem-solving entrepreneurship, and environmental responsibility.</p>

        <h2>2. Communication Skills &amp; the 7 Cs</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Communication Cycle &amp; Modes</span>
          <p><strong>Sender &rarr; Encoding &rarr; Channel &rarr; Receiver &rarr; Decoding &rarr; Feedback.</strong> Without constructive <em>feedback</em>, communication remains incomplete!</p>
          <ul>
            <li><strong>Verbal:</strong> Oral (speeches, calls) &amp; Written (emails, reports).</li>
            <li><strong>Non-Verbal:</strong> Gestures, posture, eye contact, tone of voice (~over half of interpersonal meaning).</li>
            <li><strong>Visual:</strong> Traffic signs, infographics, charts, safety icons (universal across languages).</li>
          </ul>
        </div>
        <p><strong>7 Cs of Effective Communication:</strong> <em>Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous</em>.</p>

        <h2>3. Self-Management &amp; SMART Goal Setting</h2>
        <p>Self-management means regulating emotions, time, and habits to stay productive without burnout. Effective goals follow the <strong>SMART</strong> framework:</p>
        <table>
          <thead>
            <tr>
              <th>Letter</th>
              <th>Meaning</th>
              <th>Example Goal</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>S</strong></td><td>Specific</td><td>Complete all 9 Class 9 Python exercises</td></tr>
            <tr><td><strong>M</strong></td><td>Measurable</td><td>Score at least 85% on the chapter quiz</td></tr>
            <tr><td><strong>A</strong></td><td>Achievable</td><td>Practise 30 minutes daily (realistic)</td></tr>
            <tr><td><strong>R</strong></td><td>Relevant</td><td>Aligned with CBSE Class 9 board readiness</td></tr>
            <tr><td><strong>T</strong></td><td>Time-bound</td><td>Finish within 14 days</td></tr>
          </tbody>
        </table>

        <h2>4. Entrepreneurial &amp; Green Skills</h2>
        <ul>
          <li><strong>Entrepreneurship:</strong> Identifying an unmet community/market need, taking calculated risks, innovating a product/service, and organising resources to create value and jobs. Key traits: resilience, initiative, adaptability, ethical decision-making.</li>
          <li><strong>Green Skills:</strong> Knowledge and practices that support a <strong>Green Economy</strong>—reducing carbon footprint, adopting renewable solar/wind energy, water harvesting, e-waste recycling, and the <strong>5 Rs</strong> (<em>Refuse, Reduce, Reuse, Repurpose, Recycle</em>).</li>
        </ul>

        <h2>5. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Turning a Vague Goal into a SMART Goal</span>
          <p><strong>Vague Goal:</strong> "I want to get better at coding."</p>
          <p><strong>SMART Revision:</strong> "I will solve 3 Python loop programs every Saturday for the next 6 weeks and achieve 90% in the school lab assessment."</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Identifying Communication Barriers</span>
          <p><strong>Scenario:</strong> An instructor uses heavy technical jargon on a noisy video call with weak Wi-Fi.</p>
          <p><strong>Barriers Identified:</strong> (1) <em>Physical/Technical barrier</em> (noise and poor bandwidth); (2) <em>Linguistic/Semantic barrier</em> (unfamiliar jargon).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Green Entrepreneurship Idea</span>
          <p><strong>Case:</strong> Converting discarded school notebooks and temple flowers into recycled paper and natural incense sticks solves waste disposal (Green Skill) while creating sustainable local livelihoods (Entrepreneurship).</p>
        </div>

        <h2>6. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Distinction</span>
          <p>An entrepreneur takes <strong>calculated risks</strong>, not blind reckless gambles! Similarly, <strong>eustress</strong> (positive motivating stress before an exam/match) helps focus, whereas unmanaged chronic <strong>distress</strong> harms health and performance.</p>
        </div>
      `,
      questions: [
        {
          text: "In the SMART goal-setting framework, what does the letter 'M' stand for?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mandatory" },
            { id: "b", text: "Measurable" },
            { id: "c", text: "Maximum" },
            { id: "d", text: "Motivational" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "SMART stands for Specific, Measurable, Achievable, Relevant, and Time-bound.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which element completes the two-way communication cycle and confirms whether the receiver understood the message correctly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Noise" },
            { id: "b", text: "Feedback" },
            { id: "c", text: "Jargon" },
            { id: "d", text: "Encoding" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Feedback flows from the receiver back to the sender, closing the loop and enabling clarification.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Entrepreneurs always avoid taking any risks whatsoever and only copy existing government rules.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Entrepreneurs innovate and take calculated, well-researched risks to solve problems and create value.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practices aligned with Green Skills and sustainable development:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Responsible e-waste recycling of broken electronics" },
            { id: "b", text: "Rainwater harvesting and rooftop solar adoption" },
            { id: "c", text: "Applying Refuse, Reduce, Reuse, Repurpose, Recycle" },
            { id: "d", text: "Dumping plastic packaging in open storm drains" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "E-waste recycling, renewable energy, water conservation, and the 5 Rs are core Green Skills for sustainable growth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the 7 Cs of Effective Communication ensures that a message includes all necessary facts, context, and action items so the receiver needs no follow-up clarification?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Concise" },
            { id: "b", text: "Courteous" },
            { id: "c", text: "Complete" },
            { id: "d", text: "Visual" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Completeness means providing every relevant detail needed for the audience to act accurately; Concise avoids wordiness, and Courteous ensures respectful tone.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During a live online workshop, a speaker uses complex university jargon over a crackling microphone with unstable Wi-Fi. Which two communication barriers are occurring?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only cultural barriers" },
            { id: "b", text: "Only visual colour-blindness barriers" },
            { id: "c", text: "Complete absence of a sender" },
            { id: "d", text: "Physical/Technical barrier (noise and weak Wi-Fi) and Linguistic/Semantic barrier (unfamiliar jargon)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Audio crackling and poor bandwidth are physical/technical channel barriers, while unexplained technical jargon creates a linguistic/semantic barrier.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Aarav launches a student enterprise collecting discarded notebooks from graduating seniors, binding clean unused sheets into affordable sketchpads, and selling them to art students for a modest profit. Which combination of Employability Skills does this venture best demonstrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Purely non-verbal posture skills" },
            { id: "b", text: "Reckless financial gambling without planning" },
            { id: "c", text: "Entrepreneurial Skills (innovating to meet a need) combined with Green Skills (repurposing waste paper)" },
            { id: "d", text: "Chronic distress and unscheduled time management" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Turning waste paper into useful, marketable sketchpads showcases both sustainable Green Skills (repurposing/recycling) and value-creating Entrepreneurship.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Non-verbal communication—such as eye contact, facial expressions, posture, and tone of voice—carries virtually negligible meaning and rarely influences how spoken words are interpreted.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Non-verbal cues account for over half of interpersonal meaning and strongly shape trust, clarity, and audience engagement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements regarding Stress Management, SMART Goals, and Entrepreneurship:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Eustress is positive, motivating stress (e.g., keen focus before a competition) that boosts performance" },
            { id: "b", text: "Adding a 14-day deadline satisfies the Time-bound ('T') criterion in a SMART goal" },
            { id: "c", text: "The 5 Rs of Green Skills strictly forbid 'Refuse' and 'Repurpose'" },
            { id: "d", text: "Successful entrepreneurs evaluate evidence and take calculated risks rather than blind gambles" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, b, and d are true. Option c is false because Refuse, Reduce, Reuse, Repurpose, and Recycle are all core 5 Rs of sustainability.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "AI Reflection, Project Cycle & Ethics",
      description:
        "What is AI (and what is not AI), three AI domains, the 5-stage AI Project Cycle with 4Ws Problem Canvas, and ethical principles (bias, privacy, transparency, inclusion).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; What Is Artificial Intelligence?</h2>
        <p><strong>Artificial Intelligence (AI)</strong> is the ability of machines/software to mimic human cognitive capabilities—such as perceiving patterns, reasoning, learning from experience, and making decisions—rather than blindly following rigid hard-coded <code>if-else</code> rules.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">AI vs. Traditional Automation</span>
          <ul>
            <li><strong>Not AI:</strong> An automatic washing machine running fixed timer cycles, or an automatic sliding door triggered by an infrared sensor (purely rule-based).</li>
            <li><strong>True AI:</strong> A spam filter learning new scam patterns from millions of emails, or a voice assistant understanding varied accents via <strong>Machine Learning / Deep Learning</strong>.</li>
          </ul>
        </div>

        <h2>2. The Three Domains of AI</h2>
        <table>
          <thead>
            <tr>
              <th>AI Domain</th>
              <th>Primary Data Type</th>
              <th>Real-World Applications</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Statistical Data (Data Science)</strong></td>
              <td>Numbers, tables, time-series</td>
              <td>Weather forecasting, exam score prediction, fraud detection</td>
            </tr>
            <tr>
              <td><strong>Computer Vision (CV)</strong></td>
              <td>Images &amp; video frames</td>
              <td>Face unlock, medical X-ray screening, crop pest detection</td>
            </tr>
            <tr>
              <td><strong>Natural Language Processing (NLP)</strong></td>
              <td>Written text &amp; spoken audio</td>
              <td>Language translation, chatbots, voice assistants, spam filters</td>
            </tr>
          </tbody>
        </table>

        <h2>3. The 5-Stage AI Project Cycle</h2>
        <p>Building a reliable AI solution follows five disciplined stages:</p>
        <p><span class="note-formula">1. Problem Scoping &rarr; 2. Data Acquisition &rarr; 3. Data Exploration &rarr; 4. Modelling &rarr; 5. Evaluation (+ Deployment)</span></p>
        <ul>
          <li><strong>Stage 1 — Problem Scoping (4Ws Canvas):</strong>
            <ul>
              <li><strong>Who:</strong> Which stakeholders are affected?</li>
              <li><strong>What:</strong> What exact problem exists, and what evidence proves it?</li>
              <li><strong>Where:</strong> What is the context/location?</li>
              <li><strong>Why:</strong> Why is solving this problem valuable?</li>
            </ul>
          </li>
          <li><strong>Stage 2 — Data Acquisition:</strong> Gathering reliable, authentic data (surveys, sensors, open government portals, APIs) separated into <strong>Training Data</strong> and <strong>Testing Data</strong>.</li>
          <li><strong>Stage 3 — Data Exploration:</strong> Cleaning missing values and visualising patterns via charts.</li>
          <li><strong>Stage 4 — Modelling:</strong> Choosing Rule-Based or Learning-Based (ML/DL) algorithms to capture patterns.</li>
          <li><strong>Stage 5 — Evaluation:</strong> Testing model performance on unseen test data before deployment.</li>
        </ul>

        <h2>4. AI Ethics: Fairness, Bias, Privacy &amp; Accountability</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Four Pillars of Responsible AI</span>
          <ul>
            <li><strong>AI Bias:</strong> If training data under-represents a group (e.g., voice assistant trained only on male voices), the model performs poorly for women—<em>garbage in, biased out</em>!</li>
            <li><strong>Data Privacy:</strong> Collecting photos or health metrics requires informed consent and anonymisation.</li>
            <li><strong>Transparency &amp; Explainability:</strong> Users deserve to know why a loan/medical AI made a decision.</li>
            <li><strong>AI Access &amp; Inclusion:</strong> Technology should bridge—not widen—the digital divide.</li>
          </ul>
        </div>

        <h2>5. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Completing a 4Ws Problem Canvas</span>
          <p><strong>Goal:</strong> Reducing food wastage in a school hostel canteen.</p>
          <ul>
            <li><strong>Who:</strong> Hostel students and canteen kitchen staff (stakeholders).</li>
            <li><strong>What:</strong> Over-cooking leads to 30 kg daily food waste on some days and shortages on others.</li>
            <li><strong>Where:</strong> School hostel dining hall.</li>
            <li><strong>Why:</strong> Predicting daily meal demand saves food, money, and lowers environmental waste.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Classifying AI Domains</span>
          <p><strong>Problem:</strong> Identify the domain for (i) Google Translate, (ii) Self-driving car detecting pedestrians, (iii) Predicting electricity bills.</p>
          <p><strong>Solution:</strong> (i) <strong>NLP</strong>, (ii) <strong>Computer Vision</strong>, (iii) <strong>Statistical Data</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Diagnosing AI Hiring Bias</span>
          <p><strong>Case:</strong> A company trains a resume-screening AI on 10 years of past hires where 95% were men. The AI begins downgrading resumes mentioning "Women's Chess Club".</p>
          <p><strong>Fix:</strong> Audit and balance historical training data, remove gender-proxy features, and keep human oversight in hiring.</p>
        </div>

        <h2>6. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember</span>
          <p>Never evaluate an AI model solely on the same data it was trained on—that tests memorisation (overfitting), not real-world generalisation! Always hold out separate <strong>Testing Data</strong>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "AI Project Cycle & Ethics — Quick Revision Sheet",
          description: "4Ws Problem Canvas template, 5-stage AI cycle summary, and CBSE AI ethics checklist.",
          htmlContent: `
            <h2>AI Project Cycle at a Glance</h2>
            <table>
              <thead><tr><th>Stage</th><th>Key Deliverable / Question</th></tr></thead>
              <tbody>
                <tr><td>1. Problem Scoping</td><td>4Ws Canvas (Who, What, Where, Why) &rarr; Problem Statement</td></tr>
                <tr><td>2. Data Acquisition</td><td>Relevant, unbiased dataset split into Training &amp; Testing sets</td></tr>
                <tr><td>3. Data Exploration</td><td>Graphs, outlier checks, missing value cleanup</td></tr>
                <tr><td>4. Modelling</td><td>Rule-based vs Learning-based (ML / Deep Learning)</td></tr>
                <tr><td>5. Evaluation</td><td>Measure accuracy/precision on unseen test data</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which tool in the Problem Scoping stage helps map stakeholders, evidence of the problem, context, and value of solving it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Confusion Matrix" },
            { id: "b", text: "4Ws Problem Canvas (Who, What, Where, Why)" },
            { id: "c", text: "Histogram" },
            { id: "d", text: "Bag of Words" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The 4Ws Problem Canvas structures Problem Scoping by identifying Who is affected, What the problem is, Where it occurs, and Why solving it matters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An automated traffic barrier that lifts strictly whenever a weight sensor detects > 500 kg (without learning or adapting) is an example of Machine Learning.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Fixed threshold automation without learning from data is conventional sensor-based automation, not AI/ML.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which AI domain enables a smartphone app to scan a leaf photograph and identify a fungal plant disease?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Natural Language Processing (NLP)" },
            { id: "b", text: "Computer Vision (CV)" },
            { id: "c", text: "Spreadsheet Macro" },
            { id: "d", text: "Relational SQL" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Computer Vision extracts visual features from images and videos to classify or detect objects.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practices that help reduce AI Bias and uphold ethical AI:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Using diverse, representative training datasets across demographics" },
            { id: "b", text: "Evaluating the model on unseen test data for disparate error rates" },
            { id: "c", text: "Obtaining informed consent and anonymising personal user records" },
            { id: "d", text: "Hiding how automated loan rejections work so users cannot challenge errors" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Representative data, fair evaluation, and privacy consent uphold AI ethics, whereas opaque unchallengeable systems violate transparency.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the correct sequence of the 5 stages in the CBSE AI Project Cycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Modelling -> Data Acquisition -> Evaluation -> Problem Scoping -> Exploration" },
            { id: "b", text: "Problem Scoping -> Data Acquisition -> Data Exploration -> Modelling -> Evaluation" },
            { id: "c", text: "Evaluation -> Problem Scoping -> Modelling -> Data Acquisition -> Exploration" },
            { id: "d", text: "Data Exploration -> Problem Scoping -> Modelling -> Evaluation -> Acquisition" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The standard AI Project Cycle flows: Problem Scoping -> Data Acquisition -> Data Exploration -> Modelling -> Evaluation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which stage of the AI Project Cycle do teams clean missing values, spot anomalies, and plot charts to discover trends in collected datasets before training a model?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Problem Scoping" },
            { id: "b", text: "Deployment" },
            { id: "c", text: "Data Exploration" },
            { id: "d", text: "Hardware Assembly" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Data Exploration focuses on cleaning, summarising, and visualising acquired data so appropriate models can be selected in the next stage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "While scoping an AI project to cut 30 kg of daily canteen food waste, a team documents: (1) 'Hostel students and kitchen staff' and (2) 'Predicting meal demand saves food and money.' Which 4Ws Canvas blocks do (1) and (2) represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Who and Why respectively" },
            { id: "b", text: "What and Where respectively" },
            { id: "c", text: "Where and Who respectively" },
            { id: "d", text: "Why and What respectively" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Who' identifies the stakeholders affected (students and staff), while 'Why' explains the benefit and value of solving the problem.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Measuring an AI classifier's accuracy exclusively on its Training Data gives a misleadingly optimistic score. Reason (R): Testing on Training Data checks memorisation (overfitting) rather than how well the model generalises to unseen real-world test data.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Models can memorise training examples without learning true patterns; holding out unseen Testing Data is mandatory during Evaluation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Real-time language translators, chatbots, and email spam filters primarily belong to the Natural Language Processing (NLP) domain of AI.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. NLP focuses on enabling AI systems to understand, interpret, and generate human text and speech.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid examples of AI domains or Responsible AI ethics principles in CBSE Code 417:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A speech assistant trained only on male voices failing on female speakers shows AI Bias" },
            { id: "b", text: "A basic spring-timer toaster popping bread up after 60 seconds is an example of Deep Learning" },
            { id: "c", text: "Transparency means users can understand why an AI system approved or rejected a decision" },
            { id: "d", text: "Forecasting electricity bills from tabular usage records uses the Statistical Data AI domain" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, c, and d are correct. A fixed-timer mechanical toaster executes rigid non-learning rules and is NOT AI.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Data Literacy & Statistical Representation",
      description:
        "Data pyramid (DIKW), quantitative vs qualitative data, continuous vs discrete data, data privacy & security, and visual representation (bar, line, pie, histogram, scatter plot).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; The Data Pyramid (DIKW)</h2>
        <p><strong>Data Literacy</strong> is the ability to read, interpret, question, and communicate insights from data ethically. In AI, data evolves up the <strong>DIKW Pyramid</strong>:</p>
        <p><span class="note-formula">Data (raw facts: "38°C") &rarr; Information (context: "Delhi temp today is 38°C") &rarr; Knowledge (pattern: "Heatwave rising") &rarr; Wisdom (action: "Issue school advisory")</span></p>

        <h2>2. Types of Data</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Sub-types</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Qualitative (Categorical)</strong></td>
              <td>Nominal (no order) &amp; Ordinal (ranked)</td>
              <td>Blood group (A/B/O), Satisfaction rating (Low/Medium/High)</td>
            </tr>
            <tr>
              <td><strong>Quantitative (Numeric)</strong></td>
              <td><strong>Discrete</strong> (countable integers) vs. <strong>Continuous</strong> (measurable decimals)</td>
              <td>Discrete: number of students (42); Continuous: height (164.5 cm), temperature</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Data Privacy, Security &amp; Ethical Sourcing</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Privacy vs. Security</span>
          <ul>
            <li><strong>Data Privacy:</strong> Rules on <em>who</em> is allowed to collect, view, and share personal data (consent, minimisation).</li>
            <li><strong>Data Security:</strong> Technical safeguards protecting data from theft or leaks (encryption, strong passwords, firewalls, backups).</li>
            <li><strong>Reliable Sources:</strong> Open Government Data portals (<code>data.gov.in</code>), Kaggle, NASA, WHO—always check date, sample size, and bias!</li>
          </ul>
        </div>

        <h2>4. Choosing the Right Data Visualisation</h2>
        <table>
          <thead>
            <tr>
              <th>Chart Type</th>
              <th>Best Used For</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Bar Chart</strong></td><td>Comparing distinct categories</td><td>Students enrolled across 5 clubs</td></tr>
            <tr><td><strong>Line Graph</strong></td><td>Tracking continuous trends over time</td><td>Monthly AQI trend from Jan to Dec</td></tr>
            <tr><td><strong>Pie Chart</strong></td><td>Parts of a whole (percentages summing to 100%)</td><td>Electricity generation share (Coal/Solar/Hydro)</td></tr>
            <tr><td><strong>Histogram</strong></td><td>Frequency distribution across continuous numeric bins</td><td>Marks distribution (0–20, 21–40, ..., 81–100)</td></tr>
            <tr><td><strong>Scatter Plot</strong></td><td>Relationship/correlation between two numeric variables</td><td>Study hours vs. exam score</td></tr>
          </tbody>
        </table>

        <h2>5. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Classifying Variables</span>
          <p><strong>Classify:</strong> (a) Number of siblings, (b) Weight of a backpack in kg, (c) Favourite subject.</p>
          <p><strong>Solution:</strong> (a) <strong>Quantitative Discrete</strong> (whole counts); (b) <strong>Quantitative Continuous</strong> (can take fractional values like 3.45 kg); (c) <strong>Qualitative (Nominal)</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Spotting a Misleading Chart</span>
          <p><strong>Case:</strong> A bar chart compares Brand A (98% score) and Brand B (96% score), but starts the vertical Y-axis at 95% instead of 0%, making Brand A's bar look 3&times; taller!</p>
          <p><strong>Insight:</strong> Truncating the Y-axis on bar charts exaggerates tiny differences. Always inspect axis scales before drawing conclusions.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Histogram vs. Bar Chart</span>
          <p><strong>Key Difference:</strong> Bars in a <strong>Bar Chart</strong> represent separate categories and have gaps between them; bars in a <strong>Histogram</strong> touch each other because they represent adjacent continuous numeric intervals (e.g., 10–20, 20–30).</p>
        </div>

        <h2>6. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Data Quality Alert</span>
          <p>A dataset with lots of rows is useless if it contains duplicates, missing labels, or unverified rumours—remember <em>"Quality &gt; Quantity"</em> in Data Acquisition and Exploration!</p>
        </div>
      `,
      questions: [
        {
          text: "In the Data Pyramid (DIKW), what transforms raw 'Data' into meaningful 'Information'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Deleting all decimal numbers" },
            { id: "b", text: "Adding context, structure, and meaning to raw facts" },
            { id: "c", text: "Encrypting the file with a password" },
            { id: "d", text: "Converting bar charts into text" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Raw data like '42' becomes information when placed in context, such as '42 students passed the Class 9 AI quiz'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which variable is an example of Quantitative Continuous data?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Number of computers in a lab" },
            { id: "b", text: "Blood group (A, B, AB, O)" },
            { id: "c", text: "Daily rainfall measured in millimetres (e.g., 14.8 mm)" },
            { id: "d", text: "Grade letter (A, B, C)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rainfall is measured on a continuous scale and can take any fractional value, unlike countable integers (discrete) or labels (qualitative).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A Histogram has gaps between bars because it compares unrelated categorical labels rather than continuous numeric intervals.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Bar charts have gaps for distinct categories; histograms have touching bars representing continuous numeric class intervals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid differences or best practices in Data Privacy & Visualisation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Data Security protects stored data via encryption and access controls" },
            { id: "b", text: "Line charts are ideal for visualising trends over time" },
            { id: "c", text: "Scatter plots show correlation between two numeric variables" },
            { id: "d", text: "Pie charts work best when comparing 50 unrelated categories" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Pie charts become unreadable with too many slices (stick to 3–6 parts of a whole); a, b, and c are sound practices.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At the top of the DIKW Data Pyramid, what level is reached when insights and patterns are applied to take wise real-world action (such as issuing a heatwave school advisory)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Raw Data" },
            { id: "b", text: "Encryption" },
            { id: "c", text: "Nominal Label" },
            { id: "d", text: "Wisdom" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The DIKW hierarchy rises from Data -> Information -> Knowledge -> Wisdom, where Wisdom translates knowledge into sound human action.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A school lab logs three variables: (i) Backpack mass in kg (4.65 kg), (ii) Number of computers in a room (32), and (iii) Student satisfaction grade (Low, Medium, High). Classify (i), (ii), and (iii) respectively:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Qualitative Nominal; Quantitative Continuous; Quantitative Discrete" },
            { id: "b", text: "Quantitative Discrete; Qualitative Ordinal; Quantitative Continuous" },
            { id: "c", text: "Quantitative Continuous; Quantitative Discrete; Qualitative Ordinal" },
            { id: "d", text: "Qualitative Ordinal; Quantitative Discrete; Qualitative Nominal" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Backpack mass can take decimal values (Continuous), computer counts are whole integers (Discrete), and Low/Medium/High are ordered categories (Qualitative Ordinal).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: An advertisement shows a bar chart comparing Brand A (98% score) and Brand B (96% score), starting the vertical Y-axis at 95% instead of 0% so Brand A's bar looks 3× taller. What data literacy flaw is occurring?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Using a histogram for categorical labels" },
            { id: "b", text: "Truncating the Y-axis scale to visually exaggerate a tiny 2% difference" },
            { id: "c", text: "Applying TLS encryption to spreadsheet backups" },
            { id: "d", text: "Sorting ordinal labels alphabetically" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Starting a bar chart's Y-axis well above zero distorts relative bar heights and misleads viewers into thinking a minor gap is huge.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Data Privacy and Data Security are strictly identical concepts: encrypting a server automatically grants legal user consent to share personal records.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Data Security uses technical safeguards (encryption, firewalls) against theft, whereas Data Privacy governs ethical rules, consent, and who is permitted to collect or share data.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding Data Literacy, Quality, and Visualisation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Quantitative Discrete data represents countable integers like number of siblings" },
            { id: "b", text: "Collecting millions of duplicate, unlabelled rows guarantees superior AI model accuracy" },
            { id: "c", text: "Histograms plot frequency across adjacent continuous numeric bins with touching bars" },
            { id: "d", text: "Open government portals like data.gov.in provide verifiable public datasets" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, c, and d are valid. In AI, data quality beats raw volume—duplicate or noisy records degrade model reliability.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Math for AI: Statistics & Probability Applications",
      description:
        "How AI relies on mathematics: descriptive statistics (mean, median, mode, range), pattern recognition, basic probability P(E), mutually exclusive events, and weather/spam AI examples.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Why Math Powers AI</h2>
        <p>Behind every smart recommendation, weather forecast, and spam detector lies mathematics. CBSE Class 9 introduces two core pillars of <strong>Math for AI</strong>: <strong>Statistics</strong> (summarising and spotting patterns in data) and <strong>Probability</strong> (quantifying uncertainty so AI can make decisions under incomplete information).</p>

        <h2>2. Descriptive Statistics for AI Data Exploration</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Measures of Central Tendency &amp; Spread</span>
          <ul>
            <li><strong>Mean (&mu; or x&#772;):</strong> Sum of all observations divided by count: <span class="note-formula">Mean = (&Sigma;x) / n</span>. Sensitive to extreme outliers!</li>
            <li><strong>Median:</strong> The exact middle value when data is sorted in ascending order (average of two middle values if <code>n</code> is even). Resistant to outliers!</li>
            <li><strong>Mode:</strong> Most frequently occurring value(s) — works even on categorical data!</li>
            <li><strong>Range:</strong> Simple measure of spread: <span class="note-formula">Range = Max - Min</span>.</li>
          </ul>
        </div>

        <h2>3. Probability Foundations for AI</h2>
        <p>AI models rarely say "100% certain"; instead, a spam classifier outputs <em>"92% probability of Spam"</em>. The fundamental formula is:</p>
        <p><span class="note-formula">P(E) = Number of favourable outcomes / Total equally likely outcomes &nbsp;&nbsp;(0 &le; P(E) &le; 1)</span></p>
        <table>
          <thead>
            <tr>
              <th>Probability Concept</th>
              <th>Rule</th>
              <th>AI Connection</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Impossible vs. Certain</strong></td>
              <td><code>P(impossible) = 0</code>; <code>P(certain) = 1</code></td>
              <td>Confidence thresholds in medical/driving AI</td>
            </tr>
            <tr>
              <td><strong>Complement Rule</strong></td>
              <td><code>P(not E) = 1 - P(E)</code></td>
              <td><code>P(Not Spam) = 1 - P(Spam)</code></td>
            </tr>
            <tr>
              <td><strong>Sum of Outcomes</strong></td>
              <td>Sum of probabilities of all elementary outcomes = <code>1</code></td>
              <td>Softmax layer in neural networks outputs probabilities summing to 1</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Mean vs. Median with an Outlier</span>
          <p><strong>Problem:</strong> Response times (in ms) of an AI chatbot across 5 queries are: <code>120, 130, 125, 135, 990</code>. Find Mean and Median, and identify which represents typical speed better.</p>
          <p><strong>Step 1 (Mean):</strong> (120 + 130 + 125 + 135 + 990) / 5 = 1500 / 5 = <strong>300 ms</strong>.</p>
          <p><strong>Step 2 (Median):</strong> Sort: <code>120, 125, 130, 135, 990</code> &rarr; middle value = <strong>130 ms</strong>.</p>
          <p><strong>Conclusion:</strong> Because 990 ms is a single network-spike outlier, the <strong>Median (130 ms)</strong> reflects typical chatbot speed much more accurately than the inflated Mean!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Spam Probability Calculation</span>
          <p><strong>Problem:</strong> Out of 200 incoming emails in a test set, 50 are spam and 150 are legitimate ("ham"). If one email is picked at random, find <code>P(Spam)</code> and <code>P(Not Spam)</code>.</p>
          <p><strong>Solution:</strong> <code>P(Spam) = 50 / 200 = 0.25</code> (25%). By the complement rule, <code>P(Not Spam) = 1 - 0.25 = 0.75</code> (75%).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Pattern Recognition in Linear Sequences</span>
          <p><strong>Problem:</strong> Sensor readings follow <code>(x, y): (1, 5), (2, 8), (3, 11), (4, 14)</code>. Predict <code>y</code> when <code>x = 10</code>.</p>
          <p><strong>Solution:</strong> Each +1 step in <code>x</code> increases <code>y</code> by +3, starting from 2 at <code>x=0</code>: <span class="note-formula">y = 3x + 2</span>. At <code>x = 10</code>, <code>y = 3(10) + 2 = 32</code>. This is the core intuition behind Linear Regression in AI!</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistake</span>
          <p>Students often forget to <strong>sort the data first</strong> before picking the Median! Never take the middle position of an unsorted list. Also, probability can NEVER be negative or greater than 1 (or 100%).</p>
        </div>
      `,
      questions: [
        {
          text: "Given the dataset [18, 12, 25, 15, 100], which measure is LEAST distorted by the extreme value 100?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mean" },
            { id: "b", text: "Median" },
            { id: "c", text: "Range" },
            { id: "d", text: "Sum" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sorted data is [12, 15, 18, 25, 100]; the Median is 18 regardless of whether the largest value is 30 or 100, whereas Mean jumps to 34.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If an AI weather model predicts a 0.35 probability of rain tomorrow, what is the probability that it will NOT rain?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.35" },
            { id: "b", text: "0.50" },
            { id: "c", text: "0.65" },
            { id: "d", text: "1.35" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "By the complement rule, P(not Rain) = 1 - P(Rain) = 1 - 0.35 = 0.65.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The probability of an event can be 1.25 if the AI model is extremely confident.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Probability is always bounded between 0 (impossible) and 1 (certain), inclusive.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Statistics & Probability in AI:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mode can be used to find the most frequent category even in text labels" },
            { id: "b", text: "Sorting data in ascending/descending order is mandatory before finding the Median" },
            { id: "c", text: "Linear equations like y = mx + c model trend lines for numeric prediction" },
            { id: "d", text: "Range equals Mean minus Mode" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Range equals Maximum minus Minimum, not Mean minus Mode. Statements a, b, and c are mathematically accurate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statistical measure is the ONLY measure of central tendency that can directly summarise purely categorical text data, such as the most popular student commute mode ('Bus', 'Cycle', 'Walk', 'Bus')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Arithmetic Mean" },
            { id: "b", text: "Median" },
            { id: "c", text: "Mode" },
            { id: "d", text: "Range" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mode identifies the most frequent observation ('Bus'), so it works on categorical text labels as well as numbers; Mean and Median require numeric values.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An AI calibration sensor observes the linear pairs (x, y): (1, 7), (2, 11), (3, 15), (4, 19). Using this linear pattern y = mx + c, what value of y does the model predict at x = 8?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "31" },
            { id: "b", text: "33" },
            { id: "c", text: "39" },
            { id: "d", text: "35" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Each +1 increase in x raises y by +4, and at x = 0, y = 7 − 4 = 3, giving y = 4x + 3. Substituting x = 8 yields y = 4(8) + 3 = 35.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Out of 250 test emails scanned by an AI filter, 45 are phishing spam, 30 are promotional advertisements, and the remainder are regular academic emails. If one email is picked at random, what is the probability that it is NEITHER phishing spam NOR a promotional ad?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.70 (70%)" },
            { id: "b", text: "0.30 (30%)" },
            { id: "c", text: "0.18 (18%)" },
            { id: "d", text: "0.82 (82%)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Regular academic emails = 250 − (45 + 30) = 175. Therefore P(Regular) = 175 / 250 = 7 / 10 = 0.70 (70%).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "For the unsorted dataset [40, 10, 90, 20, 50], the Median is 90 because 90 appears in the middle position as originally listed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Data must be sorted first: [10, 20, 40, 50, 90]. The middle (3rd) value is 40, not 90.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An AI server records 5 query latencies (in ms): [100, 110, 120, 110, 560]. Select ALL mathematically correct statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Mean is 200 ms (1000 / 5), inflated upward by the 560 ms outlier" },
            { id: "b", text: "After sorting [100, 110, 110, 120, 560], the Median is 110 ms" },
            { id: "c", text: "The Range of this dataset is 110 ms" },
            { id: "d", text: "The Mode of this dataset is 110 ms because it appears twice" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Mean = 1000/5 = 200 ms, Median = 110 ms, and Mode = 110 ms. Range = Max − Min = 560 − 100 = 460 ms, so option c is false.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to Generative AI & Prompt Literacy",
      description:
        "Discriminative vs Generative AI, Large Language Models (LLMs), image/audio/code generators, hallucinations, deepfakes & copyright ethics, and structured prompt engineering.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; What Is Generative AI?</h2>
        <p>Early AI focused largely on analysing existing data—for example, classifying whether a photo contains a cat or a dog. <strong>Generative AI (GenAI)</strong> goes a step further: trained on massive patterns of text, images, audio, or code, it <em>generates brand-new original outputs</em> from a user's natural-language instruction called a <strong>prompt</strong>.</p>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Discriminative / Traditional AI</th>
              <th>Generative AI</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Primary Goal</strong></td>
              <td>Classify, predict, or detect patterns in input</td>
              <td>Create new content (text, images, audio, code, video)</td>
            </tr>
            <tr>
              <td><strong>Example Question</strong></td>
              <td>"Is this email Spam or Not Spam?"</td>
              <td>"Draft a polite leave application to my principal."</td>
            </tr>
            <tr>
              <td><strong>Common Models</strong></td>
              <td>Logistic Regression, Decision Trees, Classifiers</td>
              <td><strong>LLMs</strong> (Transformers), <strong>Diffusion Models</strong>, GANs, VAEs</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Types of Generative AI Applications</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Modalities &amp; Examples</span>
          <ul>
            <li><strong>Text / Code (LLMs):</strong> Summarising chapters, translating languages, explaining Python errors (e.g., ChatGPT, Gemini, Claude).</li>
            <li><strong>Images (Diffusion / GANs):</strong> Creating illustrations or posters from text descriptions (e.g., Imagen, DALL&middot;E, Stable Diffusion).</li>
            <li><strong>Audio &amp; Music:</strong> Text-to-speech narration, background music generation.</li>
          </ul>
        </div>

        <h2>3. Prompt Literacy: Writing Effective Prompts</h2>
        <p>A vague prompt produces vague results. High-quality prompting follows the <strong>ROLE + TASK + CONTEXT + CONSTRAINTS + FORMAT</strong> structure:</p>
        <p><span class="note-formula">Strong Prompt = Role ("Act as a CBSE Class 9 Science tutor") + Task + Audience/Tone + Output Format + Word Limit</span></p>

        <h2>4. Risks, Limitations &amp; Responsible Use</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Critical GenAI Risks Every Student Must Know</span>
          <ul>
            <li><strong>Hallucinations:</strong> LLMs predict plausible next words, so they can confidently invent fake facts, dates, or book citations! Always verify against NCERT textbooks.</li>
            <li><strong>Deepfakes &amp; Misinformation:</strong> Synthetic face/voice cloning can spread fake news or impersonate people—never create or share non-consensual media.</li>
            <li><strong>Copyright &amp; Academic Integrity:</strong> Submitting AI-generated essays as your own work is plagiarism; use AI as a study coach, not a shortcut.</li>
            <li><strong>Environmental Footprint:</strong> Training huge GenAI models consumes massive electricity and cooling water.</li>
          </ul>
        </div>

        <h2>5. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Upgrading a Weak Prompt</span>
          <p><strong>Weak Prompt:</strong> <em>"Tell me about photosynthesis."</em></p>
          <p><strong>Engineered Prompt:</strong> <em>"Act as a CBSE Class 9 Biology teacher. Explain photosynthesis in under 120 words, include the balanced chemical equation, and list 2 common exam mistakes in bullet points."</em></p>
          <p><strong>Why Better:</strong> Specifies role, syllabus level, length limit, required equation, and bullet format.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Spotting an AI Hallucination</span>
          <p><strong>Scenario:</strong> A chatbot claims <em>"Sir C. V. Raman won the Nobel Prize in 1945 for discovering X-rays."</em></p>
          <p><strong>Verification:</strong> Fact-checking reveals two errors: Raman won in <strong>1930</strong> for the <strong>Raman Effect</strong> (inelastic scattering of light), whereas Wilhelm R&ouml;ntgen discovered X-rays (1901 Nobel). Never trust AI citations blindly!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Few-Shot Prompting</span>
          <p><strong>Technique:</strong> Giving 2 example input-output pairs inside your prompt (e.g., converting 2 sentences from active to passive voice before asking the AI to convert a 3rd) dramatically improves format consistency.</p>
        </div>

        <h2>6. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Important Reminder</span>
          <p>Generative AI does <strong>not</strong> possess consciousness, emotions, or personal understanding—it generates outputs statistically from learned patterns. Never paste private passwords, Aadhaar numbers, or personal phone numbers into public AI chatbots!</p>
        </div>
      `,
      questions: [
        {
          text: "Which statement best distinguishes Generative AI from traditional Discriminative AI?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Generative AI can only sort numbers in a spreadsheet" },
            { id: "b", text: "Generative AI creates new text, images, audio, or code, whereas Discriminative AI primarily classifies or predicts labels" },
            { id: "c", text: "Generative AI never makes factual errors" },
            { id: "d", text: "Discriminative AI writes novels and composes music" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Discriminative models draw decision boundaries (e.g., spam vs. ham), while generative models learn data distributions to synthesise new content.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the term 'Hallucination' mean in the context of Large Language Models (LLMs)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A hardware overheating error inside the CPU fan" },
            { id: "b", text: "The AI confidently generating fabricated, factually incorrect, or non-existent information" },
            { id: "c", text: "Translating text from English to Hindi" },
            { id: "d", text: "Encrypting a document using HTTPS" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because LLMs predict probable word sequences rather than querying a verified truth database, they can invent plausible-sounding falsehoods ('hallucinations').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Pasting sensitive personal IDs, passwords, or school exam papers into public GenAI tools is completely safe because AI tools never store or reuse user prompts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Prompts sent to public online AI services may be logged, reviewed, or used for model improvement; never input confidential or personal data.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL components that make a prompt clearer and more reliable:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Specifying the target audience or grade level (e.g., CBSE Class 9)" },
            { id: "b", text: "Defining output format and constraints (e.g., table, 100 words)" },
            { id: "c", text: "Providing 1–2 examples (few-shot prompting)" },
            { id: "d", text: "Writing a single ambiguous word with no context" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Context, role, constraints, output format, and few-shot examples guide GenAI toward accurate, useful responses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Generative AI model architectures are specifically used to generate original digital artwork and illustrations from text prompts?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Linear Regression classifiers" },
            { id: "b", text: "DNS and DHCP servers" },
            { id: "c", text: "SQL query optimisers" },
            { id: "d", text: "Diffusion Models and Generative Adversarial Networks (GANs)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Diffusion Models and GANs synthesise new images from learned visual distributions, whereas linear classifiers and SQL/DNS tools do not generate artwork.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student includes two solved active-to-passive voice sentence pairs inside an AI prompt before asking the model to convert a third sentence in the same style. Which prompt engineering method is being applied?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Few-shot prompting" },
            { id: "b", text: "Hardware paging" },
            { id: "c", text: "Password hashing" },
            { id: "d", text: "Axis truncation" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Providing a few input–output examples inside the prompt to guide formatting and style is known as few-shot prompting.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Even when an LLM generates a fluent, confident response citing an author and publication year, students must fact-check it against NCERT textbooks. Reason (R): LLMs generate words probabilistically from learned patterns without verifying truth against real-world facts, so they can hallucinate plausible-sounding but fake citations.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because LLMs predict plausible next tokens statistically rather than consulting verified ground truth, hallucinations occur smoothly—making textbook verification essential.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Creating or forwarding synthetic deepfake voice or video clips to impersonate a classmate without consent violates digital ethics and spreads harmful misinformation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Non-consensual deepfakes cause reputational harm, fraud, and misinformation and are unethical as well as illegal in many jurisdictions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid statements about Generative AI capabilities, environmental impact, and academic ethics:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Generative AI possesses genuine human consciousness, personal feelings, and moral self-awareness" },
            { id: "b", text: "Training massive foundation models consumes large amounts of electricity and cooling water" },
            { id: "c", text: "Submitting an AI-generated essay word-for-word as your own original work violates academic integrity" },
            { id: "d", text: "Including Role, Task, Audience, Constraints, and Format produces far stronger prompts" },
          ],
          correctAnswers: ["b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements b, c, and d are correct. GenAI models operate via statistical pattern prediction and have no consciousness or emotions.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to Python Programming (Data Types, Conditionals, Loops & Lists)",
      description:
        "Python syntax, variables, data types (int, float, str, bool), operators, input()/print(), if-elif-else branching, for & while loops, and list indexing/methods.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Why Python?</h2>
        <p><strong>Python</strong> is the official programming language of CBSE AI (Code 417) because its readable English-like syntax lets beginners focus on logic while powering real-world libraries such as NumPy, Pandas, and Scikit-learn.</p>

        <h2>2. Variables, Data Types &amp; Type Conversion</h2>
        <p>Python is dynamically typed—you do not declare types explicitly. Remember: <code>input()</code> ALWAYS returns a string (<code>str</code>), so wrap it in <code>int()</code> or <code>float()</code> before doing math!</p>
        <table>
          <thead>
            <tr>
              <th>Data Type</th>
              <th>Example</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>int</code></td><td><code>age = 15</code></td><td>Whole numbers (positive, negative, zero)</td></tr>
            <tr><td><code>float</code></td><td><code>pi = 3.14</code></td><td>Decimal / floating-point numbers</td></tr>
            <tr><td><code>str</code></td><td><code>name = "Asha"</code></td><td>Text enclosed in single or double quotes</td></tr>
            <tr><td><code>bool</code></td><td><code>passed = True</code></td><td>Logical truth values: <code>True</code> or <code>False</code> (capitalised!)</td></tr>
            <tr><td><code>list</code></td><td><code>marks = [88, 92, 79]</code></td><td>Ordered, mutable (changeable) collection, 0-indexed</td></tr>
          </tbody>
        </table>

        <h2>3. Operators, Conditionals &amp; Loops</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Python Operators &amp; Control Flow</span>
          <ul>
            <li><strong>Division &amp; Remainder:</strong> <code>7 / 2 = 3.5</code> (float division), <code>7 // 2 = 3</code> (floor/integer division), <code>7 % 2 = 1</code> (modulo remainder), <code>2 ** 3 = 8</code> (exponent).</li>
            <li><strong>Equality vs Assignment:</strong> <code>=</code> assigns a value; <code>==</code> compares equality!</li>
            <li><strong>Conditionals (<code>if / elif / else</code>):</strong> Python relies on <strong>4-space indentation</strong> to group code blocks.</li>
            <li><strong><code>for</code> Loop with <code>range(start, stop, step)</code>:</strong> Remember <code>stop</code> is <em>excluded</em>! E.g., <code>range(1, 5)</code> produces <code>1, 2, 3, 4</code>.</li>
            <li><strong><code>while</code> Loop:</strong> Repeats as long as a condition remains <code>True</code> (always update the loop variable to avoid an infinite loop!).</li>
          </ul>
        </div>

        <h2>4. Lists in Python</h2>
        <p>Lists use 0-based forward indexing (<code>0, 1, 2...</code>) and negative reverse indexing (<code>-1</code> is the last item). Essential operations:</p>
        <ul>
          <li><code>nums.append(50)</code> &rarr; adds <code>50</code> to the end.</li>
          <li><code>len(nums)</code> &rarr; returns count of elements.</li>
          <li><code>nums[1:3]</code> &rarr; slicing from index 1 up to (not including) index 3.</li>
        </ul>

        <h2>5. Worked Python Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Grade Calculator Using <code>if-elif-else</code></span>
          <pre><code>marks = int(input("Enter marks (0-100): "))
if marks &gt;= 90:
    print("Grade A+")
elif marks &gt;= 75:
    print("Grade A")
elif marks &gt;= 33:
    print("Pass")
else:
    print("Needs Improvement")</code></pre>
          <p><strong>Trace for <code>marks = 82</code>:</strong> <code>82 &gt;= 90</code> is False &rarr; <code>82 &gt;= 75</code> is True &rarr; prints <strong>Grade A</strong> and exits the <code>if</code> block.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Summing Even Numbers with a <code>for</code> Loop</span>
          <pre><code>total = 0
for n in range(2, 11, 2):
    total += n
print("Sum:", total)</code></pre>
          <p><strong>Trace:</strong> <code>range(2, 11, 2)</code> generates <code>2, 4, 6, 8, 10</code>. Sum = <code>2 + 4 + 6 + 8 + 10 = 30</code>. Output: <strong>Sum: 30</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — List Indexing &amp; Filtering</span>
          <pre><code>scores = [45, 82, 67, 91]
print(scores[-1])       # 91 (last item)
scores.append(75)       # [45, 82, 67, 91, 75]
high = [s for s in scores if s &gt;= 80]
print(len(high))        # 2 (82 and 91)</code></pre>
        </div>

        <h2>6. Common Mistakes &amp; Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Python Debugging Alerts</span>
          <ul>
            <li>Using <code>=</code> inside an <code>if</code> condition (<code>if x = 5:</code>) raises a <code>SyntaxError</code>; use <code>==</code>!</li>
            <li>Forgetting <code>int()</code> around <code>input()</code> causes string concatenation: <code>"5" + "3"</code> gives <code>"53"</code> instead of <code>8</code>!</li>
            <li>Mixing tabs and spaces breaks indentation (<code>IndentationError</code>).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Class 9 Python Syntax & Operators Quick Sheet",
          description: "Compact cheat sheet covering Python data types, operators, range(), and list methods.",
          htmlContent: `
            <h2>Python Quick Reference</h2>
            <table>
              <thead><tr><th>Construct</th><th>Example</th><th>Result / Meaning</th></tr></thead>
              <tbody>
                <tr><td>Floor Division &amp; Modulo</td><td><code>17 // 5</code>, <code>17 % 5</code></td><td><code>3</code>, <code>2</code></td></tr>
                <tr><td><code>range(5)</code></td><td><code>0, 1, 2, 3, 4</code></td><td>Starts at 0, stops before 5</td></tr>
                <tr><td><code>list.append(x)</code> / <code>list.pop()</code></td><td>Adds at end / Removes last</td><td>Mutates list in place</td></tr>
                <tr><td><code>type(3.0)</code></td><td><code>&lt;class 'float'&gt;</code></td><td>Checks runtime data type</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "What is the exact output of the Python statement: print(15 // 4, 15 % 4, 2 ** 3)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3.75 3 6" },
            { id: "b", text: "3 3 8" },
            { id: "c", text: "3 4 8" },
            { id: "d", text: "4 3 6" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "15 // 4 gives integer quotient 3, 15 % 4 gives remainder 3, and 2 ** 3 computes 2 cubed = 8.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student runs: a = input('Num 1: '); b = input('Num 2: '); print(a + b) and enters 10 and 20. What does Python print?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30" },
            { id: "b", text: "1020" },
            { id: "c", text: "30.0" },
            { id: "d", text: "TypeError" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "input() always returns a string ('10' and '20'); '+' concatenates strings into '1020' unless converted with int().",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What values does range(2, 9, 3) generate in a Python for-loop?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2, 5, 8" },
            { id: "b", text: "2, 5, 8, 11" },
            { id: "c", text: "2, 3, 9" },
            { id: "d", text: "3, 6, 9" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Starts at 2, steps by +3 (2 -> 5 -> 8), and stops before 9.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Python, list indexing begins at 1 for the first element and 0 for the last element.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Python lists use 0-based forward indexing (index 0 is first) and negative reverse indexing (-1 is last).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid statements regarding Python Lists and Control Flow:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Python lists are mutable, meaning elements can be added or modified after creation" },
            { id: "b", text: "Indentation defines code blocks inside if, for, and while statements" },
            { id: "c", text: "nums[-1] accesses the last element of a non-empty list nums" },
            { id: "d", text: "The '=' operator checks whether two variables are equal inside an if condition" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "'==' checks equality, whereas '=' is for assignment. Statements a, b, and c are fundamental Python rules.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which built-in Python data type represents an ordered, mutable (changeable), zero-indexed collection that can grow dynamically using .append()?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "int" },
            { id: "b", text: "float" },
            { id: "c", text: "bool" },
            { id: "d", text: "list" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Python list (e.g., marks = [88, 92, 79]) is ordered, zero-indexed, and mutable, supporting .append() and slicing; int, float, and bool store single scalar values.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the exact output printed by this Python code?\nnums = [12, 25, 38, 41, 50]\nnums.append(64)\nprint(nums[-1], len(nums[1:4]))",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50 4" },
            { id: "b", text: "64 4" },
            { id: "c", text: "64 3" },
            { id: "d", text: "12 3" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "nums.append(64) places 64 at the end, so nums[-1] is 64. The slice nums[1:4] includes indices 1, 2, and 3 ([25, 38, 41]), whose length is 3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Trace the following Python code and find what it prints:\nmarks = [30, 78, 92, 45]\npoints = 0\nfor m in marks:\n    if m >= 75:\n        points += 2\n    elif m >= 40:\n        points += 1\nprint(points)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "3" },
            { id: "c", text: "4" },
            { id: "d", text: "6" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "30 meets neither condition (+0); 78 >= 75 adds 2 (points=2); 92 >= 75 adds 2 (points=4); 45 satisfies elif >= 40 adding 1 (points=5). Final output is 5.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Python, the expression 7 / 2 evaluates to 3.5 (float division), whereas 7 // 2 evaluates to 3 (floor integer division).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Single slash '/' always performs true float division (3.5), while double slash '//' performs floor division returning the integer quotient (3).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements regarding Python data types, syntax rules, and built-in functions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "type(3.0) returns <class 'float'> while type(3) returns <class 'int'>" },
            { id: "b", text: "Using '=' instead of '==' inside an if condition (e.g., if x = 5:) raises a SyntaxError" },
            { id: "c", text: "Calling input() automatically converts typed digits like 42 into an integer (int)" },
            { id: "d", text: "Mixing tabs and inconsistent spaces inside a loop triggers an IndentationError" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, b, and d are accurate. input() always returns a string (str), so you must wrap it in int() or float() before doing arithmetic.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
