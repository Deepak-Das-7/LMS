import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_COMPUTER_SCIENCE: SeedSubjectSpec = {
  name: "Computer Science",
  description:
    "NCERT/CBSE Class 11 Computer Science (Code 083, 2026–27) — Complete mastery of Computer Systems & Organisation, Number Systems & Encoding, Boolean Logic, Problem Solving, Python Fundamentals, Control Flow, Functions, Strings, Lists, Tuples, Dictionaries, and Cyber Safety & IPR.",
  books: [
    {
      title: "Class 11 Computer Science (Code 083) — Complete Python, Logic & Systems Handbook",
      author: "EduPulse Computer Science Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Downloadable CBSE Class 11 Computer Science reference PDF covering Von Neumann architecture, radix conversions, Boolean laws, Python operator precedence, control structures, mutable vs immutable types, and Cyber Law essentials.",
      fileName: "class11-computer-science-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit I: Computer Systems, Encoding & Boolean Logic (Ch. 1 - 3)",
          lines: [
            "1. Computer Organisation: Von Neumann architecture = Input -> CPU (ALU + CU + Registers) <-> Memory <-> Output via Data, Address, and Control Buses.",
            "   Memory Hierarchy (Fastest to Slowest): CPU Registers -> L1/L2/L3 Cache (SRAM) -> Primary RAM (DRAM) / ROM -> Secondary Storage (SSD/HDD). 1 KB = 1024 B = 2^10 B; 1 MB = 2^20 B; 1 GB = 2^30 B.",
            "2. Number Systems: Binary (base 2), Octal (base 8, 3 bits/digit), Decimal (base 10), Hexadecimal (base 16, 4 bits/digit, A=10..F=15).",
            "   Encoding: ASCII (7-bit, 128 chars), ISCII (8-bit Indian scripts), Unicode UTF-8 (variable 1-4 bytes, backward-compatible with ASCII).",
            "3. Boolean Logic: Basic gates (AND, OR, NOT) & Universal gates (NAND, NOR). De Morgan's Laws: (A.B)' = A' + B' and (A+B)' = A'.B'. XOR = A'B + AB'.",
          ],
        },
        {
          heading: "Unit II: Problem Solving & Core Python Programming (Ch. 4 - 7)",
          lines: [
            "4. Problem Solving: Decomposition -> Algorithm (finite, unambiguous steps) -> Flowchart (Oval Start/Stop, Parallelogram I/O, Rectangle Process, Diamond Decision) / Pseudocode -> Dry Run.",
            "5. Python Data Types: Immutable (int, float, complex, bool, str, tuple, None) vs Mutable (list, dict, set). Operators precedence: () > ** > unary +/- > *, /, //, % > +, - > relational > not > and > or.",
            "6. Control Flow: if/elif/else; range(start, stop, step) excludes stop. Loops: for (definite) and while (indefinite); break exits loop, continue skips iteration, else runs if no break.",
            "7. Functions: def fname(params): return val. Positional, keyword, and default parameters (defaults must follow non-defaults). Scope resolution follows LEGB (Local -> Enclosing -> Global -> Built-in).",
          ],
        },
        {
          heading: "Unit II & III: Sequences, Dictionaries & Societal Impact (Ch. 8 - 10)",
          lines: [
            "8. Strings & Lists: Slicing s[start:stop:step]; negative index -1 is last item. Strings are immutable; Lists are mutable. b = a creates alias (same id); b = a.copy() or a[:] creates shallow clone.",
            "9. Tuples & Dictionaries: Single-element tuple requires trailing comma: t = (5,). Dict keys must be hashable/immutable; d.get(k, default) avoids KeyError; d.items() yields (key, value) pairs.",
            "10. Societal Impact: Active vs Passive digital footprints; Phishing, Ransomware, Trojan, Spyware; Open-source licenses (GPL copyleft vs MIT permissive) & Creative Commons; E-waste 3Rs; IT Act 2000 (Sec 43, 66, 66C, 66D).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Computer Science — Unit I: Systems, Number Systems, Logic & Problem Solving",
      description:
        "CBSE Code 083 Unit I examination covering Computer Systems & Organisation, Encoding Schemes, Boolean Logic & De Morgan's Laws, and Problem Solving.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Computer Systems and Organisation",
        "Encoding Schemes and Number Systems",
        "Boolean Logic",
        "Introduction to Problem Solving",
      ],
    },
    {
      title: "Class 11 Computer Science — Unit II & III: Python Programming & Cyber Safety",
      description:
        "Comprehensive CBSE Code 083 examination covering Python Data Types, Control Flow, Functions, Strings, Lists, Tuples, Dictionaries, and Societal Impact.",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Getting Started with Python and Data Types",
        "Flow of Control in Python",
        "Functions in Python",
        "Strings and Lists in Python",
        "Tuples and Dictionaries",
        "Societal Impact: Cyber Safety, IPR and IT Act",
      ],
    },
  ],
  chapters: [
    {
      title: "Computer Systems and Organisation",
      description:
        "Unit I, Ch. 1 — Von Neumann architecture, CPU (ALU, CU, registers), memory hierarchy (Cache, RAM, ROM), system buses, and Operating System functions.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Von Neumann Architecture</h2>
        <p>A computer system is an integrated combination of <strong>hardware</strong> (physical electronic components) and <strong>software</strong> (programs and instructions) designed to accept raw data, process it according to stored instructions, and produce meaningful output. Modern digital computers follow the <strong>Von Neumann Stored-Program Architecture</strong> (1945), where both program instructions and data reside in the same primary memory.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Components of a Computer System</span>
          <ul>
            <li><strong>Input Unit:</strong> Converts human-readable signals into binary machine code (e.g., keyboard, optical scanner, microphone, biometric sensor).</li>
            <li><strong>Central Processing Unit (CPU):</strong> The brain of the computer, containing:
              <ul>
                <li><strong>Arithmetic Logic Unit (ALU):</strong> Performs arithmetic (<span class="note-formula">+, -, &times;, /</span>) and logical comparisons (<span class="note-formula">&lt;, &gt;, ==, AND, OR</span>).</li>
                <li><strong>Control Unit (CU):</strong> Fetches, decodes, and coordinates instruction execution by generating timing and control signals (does not process data itself).</li>
                <li><strong>Registers:</strong> Ultra-fast, tiny storage cells inside the CPU (e.g., Program Counter, Instruction Register, Accumulator).</li>
              </ul>
            </li>
            <li><strong>Memory Unit:</strong> Stores active instructions, intermediate results, and permanent files.</li>
            <li><strong>Output Unit:</strong> Translates processed binary signals into human-perceptible form (monitor, printer, speaker, Braille display).</li>
          </ul>
        </div>

        <h2>2. System Bus &amp; Memory Hierarchy</h2>
        <p>Components communicate across a shared set of parallel wires called the <strong>System Bus</strong>, partitioned into three specialised buses:</p>
        <ul>
          <li><strong>Data Bus (Bidirectional):</strong> Carries actual binary data between CPU, memory, and I/O devices. Bus width (e.g., 64-bit) determines how many bits transfer simultaneously.</li>
          <li><strong>Address Bus (Unidirectional: CPU &rarr; Memory/I/O):</strong> Carries the physical memory address to read from or write to. An <span class="note-formula">n</span>-bit address bus accesses up to <span class="note-formula">2<sup>n</sup></span> memory locations.</li>
          <li><strong>Control Bus (Bidirectional):</strong> Carries coordination signals such as <code>Memory Read</code>, <code>Memory Write</code>, <code>Interrupt Request (IRQ)</code>, and clock pulses.</li>
        </ul>

        <h3>Memory Hierarchy &amp; Units of Storage</h3>
        <p>Faster memory costs more per byte, so computers use a tiered hierarchy balancing speed, capacity, and cost: <span class="note-formula">Registers &rarr; Cache &rarr; RAM &rarr; Secondary Storage (SSD/HDD)</span>.</p>
        <table>
          <thead>
            <tr>
              <th>Memory Type</th>
              <th>Technology &amp; Volatility</th>
              <th>Typical Speed</th>
              <th>Primary Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>CPU Registers</strong></td>
              <td>Flip-flops; Volatile</td>
              <td>Sub-nanosecond</td>
              <td>Holds operands, addresses, and current instruction</td>
            </tr>
            <tr>
              <td><strong>Cache Memory (L1/L2/L3)</strong></td>
              <td>SRAM (Static RAM); Volatile</td>
              <td>~1–10 ns</td>
              <td>Bridges CPU–RAM speed gap using locality of reference</td>
            </tr>
            <tr>
              <td><strong>Main Memory (RAM)</strong></td>
              <td>DRAM (Dynamic RAM); Volatile</td>
              <td>~50–70 ns</td>
              <td>Holds active OS kernel, running apps, and active data</td>
            </tr>
            <tr>
              <td><strong>ROM / EEPROM / Flash</strong></td>
              <td>Non-volatile semiconductor</td>
              <td>Fast read</td>
              <td>Stores BIOS/UEFI firmware and bootstrap loader</td>
            </tr>
            <tr>
              <td><strong>Secondary Storage (SSD/HDD)</strong></td>
              <td>NAND Flash / Magnetic; Non-volatile</td>
              <td>Microseconds to ms</td>
              <td>Long-term archival storage of OS, files, and databases</td>
            </tr>
          </tbody>
        </table>
        <p>In binary memory measurement: <span class="note-formula">1 Byte = 8 bits</span>, <span class="note-formula">1 Nibble = 4 bits</span>, <span class="note-formula">1 KB = 1024 B (2<sup>10</sup>)</span>, <span class="note-formula">1 MB = 1024 KB (2<sup>20</sup> B)</span>, <span class="note-formula">1 GB = 2<sup>30</sup> B</span>, <span class="note-formula">1 TB = 2<sup>40</sup> B</span>.</p>

        <h2>3. Software Classification &amp; Operating System</h2>
        <p>Software falls into <strong>System Software</strong> (Operating Systems, Device Drivers, Language Translators, System Utilities) and <strong>Application Software</strong> (General-purpose tools like spreadsheets and Customised enterprise software like school ERP).</p>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Language Translators &amp; OS Core Functions</span>
          <ul>
            <li><strong>Assembler:</strong> Translates low-level assembly mnemonics into machine code.</li>
            <li><strong>Compiler vs Interpreter:</strong> A compiler translates the entire high-level program into an executable object file before running (C, C++), whereas an interpreter translates and executes line-by-line (Python).</li>
            <li><strong>Operating System (OS) Functions:</strong> Process Management (CPU scheduling), Memory Management (allocation/paging), File Management, Device Management (via drivers), and User Interface (CLI vs GUI).</li>
          </ul>
        </div>

        <h2>4. Solved Conceptual &amp; Numerical Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Addressable Memory Calculation</span>
          <p><strong>Problem:</strong> A microprocessor has a 20-bit address bus and each memory location stores 1 byte. Find the maximum RAM capacity it can address.</p>
          <p><strong>Solution:</strong> Number of addressable locations = <span class="note-formula">2<sup>20</sup> = 2<sup>10</sup> &times; 2<sup>10</sup> = 1024 &times; 1024 = 1,048,576 bytes</span> = <span class="note-formula">1 MB</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Storage Unit Conversion</span>
          <p><strong>Problem:</strong> Express <span class="note-formula">4 GB</span> in Kilobytes (KB) and Bits.</p>
          <p><strong>Solution:</strong> <span class="note-formula">4 GB = 4 &times; 1024 MB = 4 &times; 1024 &times; 1024 KB = 4,194,304 KB</span>. In bits: <span class="note-formula">4 &times; 2<sup>30</sup> bytes &times; 8 bits/byte = 2<sup>35</sup> bits</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Fetch–Decode–Execute Cycle Trace</span>
          <p><strong>Problem:</strong> Explain how the CPU executes <code>ADD R1, R2</code>.</p>
          <p><strong>Solution:</strong> (1) <em>Fetch:</em> Program Counter sends the instruction's address over the Address Bus; memory returns the opcode via the Data Bus to the Instruction Register. (2) <em>Decode:</em> Control Unit interprets the opcode as an addition. (3) <em>Execute:</em> CU signals the ALU to add values in <code>R1</code> and <code>R2</code> and store the sum back in the Accumulator/<code>R1</code>.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">CBSE Exam Caution Points</span>
          <ul>
            <li><strong>Cache vs Virtual Memory:</strong> Cache is ultra-fast physical SRAM between CPU and RAM; Virtual Memory is a portion of secondary storage (HDD/SSD) used by the OS as an overflow extension of RAM.</li>
            <li><strong>Address Bus Direction:</strong> Only the CPU places memory addresses on the Address Bus, so it is strictly <em>unidirectional</em>, unlike the bidirectional Data Bus.</li>
            <li><strong>ROM is NOT always read-only forever:</strong> Modern EEPROM and Flash ROM (used in BIOS/UEFI and pendrives) can be erased and reprogrammed electrically while remaining non-volatile.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Computer Systems — Memory Hierarchy & Bus Quick Revision Sheet",
          description: "Compact comparison of CPU units, buses, memory units, and OS translators.",
          htmlContent: `
            <h2>Quick Revision Sheet — Unit I Ch. 1</h2>
            <ul>
              <li><strong>Bus Roles:</strong> Data (bidirectional, carries data), Address (unidirectional, <span class="note-formula">2<sup>n</sup></span> locations), Control (read/write/clock/interrupts).</li>
              <li><strong>Memory Order (Fastest &rarr; Slowest):</strong> Registers &rarr; L1/L2/L3 Cache (SRAM) &rarr; Main RAM (DRAM) &rarr; SSD/HDD.</li>
              <li><strong>Powers of 2:</strong> <span class="note-formula">1 KB = 2<sup>10</sup> B</span>, <span class="note-formula">1 MB = 2<sup>20</sup> B</span>, <span class="note-formula">1 GB = 2<sup>30</sup> B</span>, <span class="note-formula">1 TB = 2<sup>40</sup> B</span>, <span class="note-formula">1 PB = 2<sup>50</sup> B</span>.</li>
              <li><strong>Proprietary vs FOSS:</strong> Proprietary restricts source access (e.g., Windows, MS Office); FOSS grants freedom to inspect, modify, and share (e.g., Linux, Python, LibreOffice).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which component of the CPU is responsible for fetching instructions, decoding them, and generating timing/control signals without performing arithmetic directly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Arithmetic Logic Unit (ALU)" },
            { id: "b", text: "Control Unit (CU)" },
            { id: "c", text: "Cache Controller" },
            { id: "d", text: "Memory Address Register" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The Control Unit (CU) manages the fetch-decode-execute cycle and sends control signals across the system; actual arithmetic and comparisons are carried out by the ALU.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Address Bus in a computer system is bidirectional because both the CPU and RAM generate physical memory addresses.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Address Bus is unidirectional (CPU to memory/I/O) because only the CPU (or bus master) specifies the address to be read from or written to.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If a CPU has a 24-bit address bus and byte-addressable memory, what is the maximum memory capacity it can directly address?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 MB" },
            { id: "b", text: "8 MB" },
            { id: "c", text: "16 MB" },
            { id: "d", text: "64 MB" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "2^24 bytes = 2^4 * 2^20 bytes = 16 * 1 MB = 16 MB.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL statements that are TRUE regarding primary memory types:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cache memory typically uses faster SRAM technology." },
            { id: "b", text: "Main RAM (DRAM) loses its contents when power is switched off." },
            { id: "c", text: "ROM stores the bootstrap loader/BIOS firmware required during booting." },
            { id: "d", text: "1 Nibble is equal to 8 bits." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Cache uses SRAM, DRAM is volatile, and ROM stores non-volatile boot firmware. Option (d) is wrong because 1 Nibble = 4 bits (1 Byte = 8 bits).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which memory unit acts as a high-speed buffer between the CPU and main RAM by storing frequently accessed instructions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Virtual Memory" },
            { id: "b", text: "Cache Memory" },
            { id: "c", text: "Magnetic Tape" },
            { id: "d", text: "Optical Disk" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Cache memory sits between the CPU and main RAM to reduce average memory access time using spatial and temporal locality.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During the Fetch-Decode-Execute cycle, which CPU register stores the memory address of the NEXT instruction to be fetched, and which register holds the currently fetched instruction opcode?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Program Counter (PC) and Instruction Register (IR)" },
            { id: "b", text: "Accumulator (AC) and Memory Buffer Register (MBR)" },
            { id: "c", text: "Memory Address Register (MAR) and Stack Pointer (SP)" },
            { id: "d", text: "Flag Register and Cache Line" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The Program Counter (PC) tracks the address of the next instruction in memory, while the Instruction Register (IR) holds the fetched instruction for the Control Unit to decode.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A 32 GB solid-state drive (SSD) stores files in binary powers (1 GB = 2^30 bytes, 1 KB = 2^10 bytes). How many 4 KB blocks can fit inside 32 GB?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2^23 blocks (8,388,608)" },
            { id: "b", text: "2^20 blocks (1,048,576)" },
            { id: "c", text: "2^25 blocks (33,554,432)" },
            { id: "d", text: "2^18 blocks (262,144)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "32 GB = 2^5 * 2^30 = 2^35 bytes. One 4 KB block = 2^2 * 2^10 = 2^12 bytes. Number of blocks = 2^35 / 2^12 = 2^23 blocks.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): A compiler translates an entire high-level program at once and creates an executable machine-code file, whereas an interpreter executes source code line by line. Reason (R): Because compiled machine code runs directly on the CPU without re-parsing each loop iteration, compiled programs generally execute faster than purely interpreted ones.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "A compiler produces native object/machine code once before execution, avoiding repeated translation overhead during loops.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Free and Open-Source Software (FOSS) must always be distributed completely free of monetary charge, and no company can legally sell support or packaging for FOSS.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. 'Free' in FOSS refers to freedom to run, study, modify, and redistribute source code (free as in liberty), NOT necessarily zero price—commercial distributions and paid enterprise support (e.g., Red Hat) are permitted.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL core responsibilities performed by an Operating System (OS):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Process scheduling and CPU time allocation across running tasks" },
            { id: "b", text: "Memory management including allocation and virtual memory paging" },
            { id: "c", text: "File system management and device I/O driver coordination" },
            { id: "d", text: "Directly performing floating-point division inside hardware logic gates without CPU circuitry" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An OS manages processes, memory, files, security, and I/O devices. Hardware arithmetic is carried out by the CPU's ALU/FPU, not by software.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Encoding Schemes and Number Systems",
      description:
        "Unit I, Ch. 2 — Binary, Octal, Decimal, and Hexadecimal conversions (integer & fractional), plus ASCII, ISCII, and Unicode (UTF-8) character encoding.",
      htmlContent: `
        <h2>1. Positional Number Systems &amp; Radix Basics</h2>
        <p>Digital computers represent all numbers, text, images, and audio using binary digits (bits: <code>0</code> and <code>1</code>). A <strong>positional number system</strong> of base (radix) <span class="note-formula">r</span> uses <span class="note-formula">r</span> unique symbols (<span class="note-formula">0</span> to <span class="note-formula">r - 1</span>), where each digit's value depends on its face value multiplied by <span class="note-formula">r<sup>position</sup></span>.</p>
        <table>
          <thead>
            <tr>
              <th>Number System</th>
              <th>Base (Radix)</th>
              <th>Valid Digits / Symbols</th>
              <th>Grouping Shortcut with Binary</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Binary</strong></td>
              <td><span class="note-formula">2</span></td>
              <td><code>0, 1</code></td>
              <td>1 bit per digit</td>
            </tr>
            <tr>
              <td><strong>Octal</strong></td>
              <td><span class="note-formula">8</span></td>
              <td><code>0, 1, 2, 3, 4, 5, 6, 7</code></td>
              <td><span class="note-formula">2<sup>3</sup> = 8</span> &rArr; 3 binary bits per octal digit</td>
            </tr>
            <tr>
              <td><strong>Decimal</strong></td>
              <td><span class="note-formula">10</span></td>
              <td><code>0–9</code></td>
              <td>Requires repeated division / positional expansion</td>
            </tr>
            <tr>
              <td><strong>Hexadecimal</strong></td>
              <td><span class="note-formula">16</span></td>
              <td><code>0–9</code> and <code>A(10), B(11), C(12), D(13), E(14), F(15)</code></td>
              <td><span class="note-formula">2<sup>4</sup> = 16</span> &rArr; 4 binary bits per hex digit</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Conversion Rules Across Bases</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Standard Conversion Algorithms</span>
          <ul>
            <li><strong>Decimal &rarr; Base r (Integer part):</strong> Repeatedly divide by <span class="note-formula">r</span> and record remainders from <em>bottom to top</em> (last remainder = Most Significant Digit).</li>
            <li><strong>Decimal &rarr; Base r (Fractional part):</strong> Repeatedly multiply the fractional part by <span class="note-formula">r</span> and collect the integer parts from <em>top to bottom</em>.</li>
            <li><strong>Base r &rarr; Decimal:</strong> Multiply each digit by <span class="note-formula">r<sup>pos</sup></span> (positive powers left of radix point, negative powers right of radix point) and sum.</li>
            <li><strong>Binary &harr; Octal (3-bit grouping) &amp; Binary &harr; Hex (4-bit grouping):</strong> Group integer bits right-to-left from the binary point (pad leading zeros on left) and fractional bits left-to-right (pad trailing zeros on right).</li>
          </ul>
        </div>

        <h2>3. Character Encoding Schemes: ASCII, ISCII &amp; Unicode</h2>
        <p>Computers map characters to numeric code points using standardised encoding tables:</p>
        <ul>
          <li><strong>ASCII (American Standard Code for Information Interchange):</strong> A <strong>7-bit</strong> code representing <span class="note-formula">2<sup>7</sup> = 128</span> English characters and control codes. Key ranges: <code>'0'–'9'</code> = 48–57, <code>'A'–'Z'</code> = 65–90, <code>'a'–'z'</code> = 97–122, Space = 32.</li>
          <li><strong>ISCII (Indian Script Code for Information Interchange):</strong> An <strong>8-bit</strong> encoding standard (<span class="note-formula">2<sup>8</sup> = 256</span> codes) developed in India (1991) retaining 7-bit ASCII in 0–127 and encoding 10 Indian scripts in 128–255.</li>
          <li><strong>Unicode (UTF-8 / UTF-16 / UTF-32):</strong> A universal encoding standard assigning a unique code point (<code>U+0000</code> to <code>U+10FFFF</code>) to over 149,000 characters across global scripts, emojis, and mathematical symbols. <strong>UTF-8</strong> uses variable-length encoding (1 to 4 bytes) and is 100% backward-compatible with 7-bit ASCII.</li>
        </ul>

        <h2>4. Step-by-Step Solved Conversion Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Decimal (with Fraction) to Binary</span>
          <p><strong>Problem:</strong> Convert <span class="note-formula">(25.625)<sub>10</sub></span> to Binary.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong>Integer part (25):</strong> <span class="note-formula">25/2 = 12 R 1</span>; <span class="note-formula">12/2 = 6 R 0</span>; <span class="note-formula">6/2 = 3 R 0</span>; <span class="note-formula">3/2 = 1 R 1</span>; <span class="note-formula">1/2 = 0 R 1</span>. Reading bottom-up: <code>11001</code>.</li>
            <li><strong>Fractional part (0.625):</strong> <span class="note-formula">0.625 &times; 2 = 1.25</span> (int <code>1</code>); <span class="note-formula">0.25 &times; 2 = 0.50</span> (int <code>0</code>); <span class="note-formula">0.50 &times; 2 = 1.00</span> (int <code>1</code>). Reading top-down: <code>.101</code>.</li>
            <li><strong>Result:</strong> <span class="note-formula">(25.625)<sub>10</sub> = (11001.101)<sub>2</sub></span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Hexadecimal to Decimal &amp; Octal</span>
          <p><strong>Problem:</strong> Convert <span class="note-formula">(2F9)<sub>16</sub></span> to Decimal and Octal.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>To Decimal:</strong> <span class="note-formula">2 &times; 16<sup>2</sup> + 15 &times; 16<sup>1</sup> + 9 &times; 16<sup>0</sup> = 512 + 240 + 9 = (761)<sub>10</sub></span>.</li>
            <li><strong>To Octal (via 4-bit Binary &rarr; 3-bit groups):</strong> <code>2 = 0010</code>, <code>F = 1111</code>, <code>9 = 1001</code> &rArr; <code>0010 1111 1001</code>. Regroup in 3s from right: <code>001 011 111 001</code> = <span class="note-formula">(1371)<sub>8</sub></span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Binary Fraction to Hexadecimal</span>
          <p><strong>Problem:</strong> Convert <span class="note-formula">(110110.101)<sub>2</sub></span> to Hexadecimal.</p>
          <p><strong>Solution:</strong> Pad left integer bits to 4s and right fractional bits to 4s: <code>0011 0110 . 1010</code> = <code>3</code>, <code>6</code>, <code>.</code>, <code>A</code> (10) &rArr; <span class="note-formula">(36.A)<sub>16</sub></span>.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Frequent Conversion Mistakes</span>
          <ul>
            <li><strong>Padding Direction for Fractions:</strong> For <span class="note-formula">.101<sub>2</sub></span> to Hex, padding left to <code>.0101</code> is WRONG! Fractional bits must be padded on the <em>right</em> (<code>.1010 = .A<sub>16</sub></code>).</li>
            <li><strong>Reading Order:</strong> Integer remainders are read <em>bottom-to-top</em>; fractional integer parts are read <em>top-to-bottom</em>.</li>
            <li><strong>ASCII Digit vs Value:</strong> Character <code>'5'</code> in ASCII is decimal <span class="note-formula">53</span> (<code>48 + 5</code>), NOT <code>5</code>!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Number Systems & ASCII/Unicode — Conversion & Code Lookup Sheet",
          description: "Binary-Octal-Hex table and key ASCII numeric offsets.",
          htmlContent: `
            <h2>Hexadecimal &harr; Binary &amp; Key ASCII Codes</h2>
            <ul>
              <li><strong>Hex Nibbles:</strong> <code>A=1010 (10)</code>, <code>B=1011 (11)</code>, <code>C=1100 (12)</code>, <code>D=1101 (13)</code>, <code>E=1110 (14)</code>, <code>F=1111 (15)</code>.</li>
              <li><strong>ASCII Milestones:</strong> <code>'0' = 48</code>, <code>'A' = 65</code>, <code>'a' = 97</code> (lowercase = uppercase + 32).</li>
              <li><strong>Encoding Bit Widths:</strong> ASCII = 7 bits (128 chars); ISCII = 8 bits (256 chars); UTF-8 = 1 to 4 bytes (global scripts).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the hexadecimal equivalent of the binary number (101110101111)_2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "BAF" },
            { id: "b", text: "ABF" },
            { id: "c", text: "B9F" },
            { id: "d", text: "CAF" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Grouping into 4-bit nibbles from right to left: 1011 (11 = B), 1010 (10 = A), 1111 (15 = F), giving (BAF)_16.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Standard 7-bit ASCII can represent 256 distinct characters.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. 7-bit ASCII encodes 2^7 = 128 characters (codes 0 to 127). 8-bit extended codes such as ISCII encode 256 characters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Convert (45.25)_10 into its exact binary representation.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "101101.01" },
            { id: "b", text: "101101.10" },
            { id: "c", text: "110101.01" },
            { id: "d", text: "101011.01" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "45 = 32 + 8 + 4 + 1 = (101101)_2. For the fraction: 0.25 * 2 = 0.5 (0), 0.5 * 2 = 1.0 (1) => .01. Combined: (101101.01)_2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid statements about Unicode and UTF-8:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "UTF-8 uses variable length of 1 to 4 bytes per character." },
            { id: "b", text: "The first 128 code points of UTF-8 match 7-bit ASCII identically." },
            { id: "c", text: "Unicode cannot represent Devanagari or Tamil scripts." },
            { id: "d", text: "Unicode provides a universal character set across languages and emojis." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "UTF-8 is variable-width (1–4 bytes), backward-compatible with ASCII, and covers global scripts including Devanagari, Tamil, and emojis.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which octal number corresponds to the hexadecimal value (3C)_16?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "74" },
            { id: "b", text: "64" },
            { id: "c", text: "72" },
            { id: "d", text: "54" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(3C)_16 = 3*16 + 12 = 60 in decimal. In binary: 0011 1100. Grouping by 3 bits: 111 100 = (74)_8.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the decimal equivalent of the octal number (257)_8?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "175" },
            { id: "b", text: "167" },
            { id: "c", text: "183" },
            { id: "d", text: "159" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "(257)_8 = 2 * 8^2 + 5 * 8^1 + 7 * 8^0 = 2 * 64 + 40 + 7 = 128 + 40 + 7 = (175)_10.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Perform binary addition of (101101)_2 + (11011)_2:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(1001000)_2" },
            { id: "b", text: "(1000100)_2" },
            { id: "c", text: "(1010000)_2" },
            { id: "d", text: "(1111000)_2" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(101101)_2 = 45 and (011011)_2 = 27. Their sum is 45 + 27 = 72 = 64 + 8 = (1001000)_2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Converting directly between Binary and Hexadecimal requires no intermediate decimal division. Reason (R): Because 16 = 2^4, each hexadecimal digit corresponds uniquely to a group of 4 binary bits.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Grouping bits in nibbles (4 bits per hex digit) gives an exact 1-to-1 conversion between base 2 and base 16.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In ISCII (Indian Script Code for Information Interchange), an 8-bit encoding scheme retains standard 7-bit ASCII in the lower 128 code points (0–127) and maps Indian script characters into the upper 128 positions (128–255).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. ISCII was standardized by BIS in 1991 to support 10 official Indian scripts alongside English ASCII in an 8-bit table.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL representations that are mathematically EQUAL to the decimal value 255:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(11111111)_2" },
            { id: "b", text: "(FF)_16" },
            { id: "c", text: "(377)_8" },
            { id: "d", text: "(255)_8" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "255 = 2^8 - 1 = (11111111)_2 = 15*16 + 15 = (FF)_16 = 3*64 + 7*8 + 7 = (377)_8. (255)_8 equals 2*64 + 5*8 + 5 = 173 (not 255).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Boolean Logic",
      description:
        "Unit I, Ch. 3 — Boolean variables, Truth Tables, Basic & Universal Logic Gates (AND, OR, NOT, NAND, NOR, XOR), De Morgan's Laws, and circuit simplification.",
      htmlContent: `
        <h2>1. Foundations of Boolean Algebra</h2>
        <p>Proposed by George Boole (1854) and applied to switching circuits by Claude Shannon (1938), <strong>Boolean Algebra</strong> operates exclusively on binary truth values: <span class="note-formula">0 (False / LOW)</span> and <span class="note-formula">1 (True / HIGH)</span>. A truth table lists output values for all <span class="note-formula">2<sup>n</sup></span> input combinations of <span class="note-formula">n</span> variables.</p>

        <h2>2. Logic Gates &amp; Truth Tables</h2>
        <p>Logic gates are electronic circuits implementing Boolean operations. <strong>NOT, AND, OR</strong> are basic gates; <strong>NAND</strong> and <strong>NOR</strong> are <strong>Universal Gates</strong> because any Boolean function can be built solely from NANDs or solely from NORs.</p>
        <table>
          <thead>
            <tr>
              <th>Gate</th>
              <th>Boolean Expression</th>
              <th>Output = 1 Condition</th>
              <th>Truth Table (A,B &rarr; Y) for 00, 01, 10, 11</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>NOT</strong> (Inverter)</td>
              <td><span class="note-formula">Y = A'</span> or <span class="note-formula">&Amacr;</span></td>
              <td>Input is 0</td>
              <td>0 &rarr; 1; 1 &rarr; 0</td>
            </tr>
            <tr>
              <td><strong>AND</strong></td>
              <td><span class="note-formula">Y = A &middot; B</span></td>
              <td>ALL inputs are 1</td>
              <td>0, 0, 0, 1</td>
            </tr>
            <tr>
              <td><strong>OR</strong></td>
              <td><span class="note-formula">Y = A + B</span></td>
              <td>AT LEAST ONE input is 1</td>
              <td>0, 1, 1, 1</td>
            </tr>
            <tr>
              <td><strong>NAND</strong> (Universal)</td>
              <td><span class="note-formula">Y = (A &middot; B)'</span></td>
              <td>At least one input is 0</td>
              <td>1, 1, 1, 0</td>
            </tr>
            <tr>
              <td><strong>NOR</strong> (Universal)</td>
              <td><span class="note-formula">Y = (A + B)'</span></td>
              <td>ALL inputs are 0</td>
              <td>1, 0, 0, 0</td>
            </tr>
            <tr>
              <td><strong>XOR</strong> (Exclusive-OR)</td>
              <td><span class="note-formula">Y = A &oplus; B = A'B + AB'</span></td>
              <td>Inputs are DIFFERENT (odd parity)</td>
              <td>0, 1, 1, 0</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Boolean Laws &amp; De Morgan's Theorems</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Essential Boolean Identities (With Duals)</span>
          <ul>
            <li><strong>Identity &amp; Null:</strong> <span class="note-formula">A + 0 = A</span>; <span class="note-formula">A &middot; 1 = A</span>; <span class="note-formula">A + 1 = 1</span>; <span class="note-formula">A &middot; 0 = 0</span>.</li>
            <li><strong>Idempotent &amp; Complement:</strong> <span class="note-formula">A + A = A</span>; <span class="note-formula">A &middot; A = A</span>; <span class="note-formula">A + A' = 1</span>; <span class="note-formula">A &middot; A' = 0</span>; <span class="note-formula">(A')' = A</span>.</li>
            <li><strong>Distributive (Note Second Law!):</strong> <span class="note-formula">A(B + C) = AB + AC</span> and <span class="note-formula">A + BC = (A + B)(A + C)</span>.</li>
            <li><strong>Absorption:</strong> <span class="note-formula">A + AB = A</span> and <span class="note-formula">A(A + B) = A</span>.</li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">De Morgan's Laws ("Break the Bar, Change the Sign")</span>
          <p><strong>First Law:</strong> <span class="note-formula">(A + B)' = A' &middot; B'</span> (NOR equals bubbled-input AND).</p>
          <p><strong>Second Law:</strong> <span class="note-formula">(A &middot; B)' = A' + B'</span> (NAND equals bubbled-input OR).</p>
          <p>Verification via Truth Table confirms identical outputs across all four input pairs <code>(0,0), (0,1), (1,0), (1,1)</code>.</p>
        </div>

        <h2>4. Step-by-Step Solved Boolean Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Algebraic Simplification</span>
          <p><strong>Problem:</strong> Simplify <span class="note-formula">F = A &middot; B + A &middot; (B + C) + B &middot; (B + C)</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Expand using Distributive Law: <span class="note-formula">F = AB + AB + AC + BB + BC</span>.</li>
            <li>Apply Idempotent (<span class="note-formula">AB + AB = AB</span>, <span class="note-formula">BB = B</span>): <span class="note-formula">F = AB + AC + B + BC</span>.</li>
            <li>Factor <span class="note-formula">B</span> from <span class="note-formula">B + BC + AB</span>: <span class="note-formula">B(1 + C + A) + AC = B(1) + AC = B + AC</span>.</li>
          </ol>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Applying De Morgan's Law Repeatedly</span>
          <p><strong>Problem:</strong> Simplify <span class="note-formula">Y = ((A' + B) &middot; C)'</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Apply Second Law to outer product: <span class="note-formula">Y = (A' + B)' + C'</span>.</li>
            <li>Apply First Law to <span class="note-formula">(A' + B)'</span>: <span class="note-formula">Y = (A')' &middot; B' + C' = A &middot; B' + C'</span>.</li>
          </ol>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Building NOT, AND, OR Using Only NAND Gates</span>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>NOT(A):</strong> Tie both inputs of a NAND gate to <code>A</code> &rArr; <span class="note-formula">(A &middot; A)' = A'</span> (1 NAND gate).</li>
            <li><strong>AND(A, B):</strong> Pass output of <code>NAND(A, B)</code> into a NAND-NOT &rArr; <span class="note-formula">((AB)')' = AB</span> (2 NAND gates).</li>
            <li><strong>OR(A, B):</strong> Invert <code>A</code> and <code>B</code> separately via two NAND-NOTs, then feed into a third NAND &rArr; <span class="note-formula">(A' &middot; B')' = A + B</span> (3 NAND gates).</li>
          </ul>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Critical Boolean Traps</span>
          <ul>
            <li><strong>Never confuse <span class="note-formula">(A + B)'</span> with <span class="note-formula">A' + B'</span>!</strong> Complementing a sum switches <code>+</code> to <code>&middot;</code>, giving <span class="note-formula">A' &middot; B'</span>.</li>
            <li><strong>Operator Precedence in Boolean Expressions:</strong> Evaluate <code>NOT (')</code> first, then <code>AND (&middot;)</code>, then <code>OR (+)</code>, unless overridden by parentheses.</li>
            <li><strong>Row Count of Truth Table:</strong> A 3-variable expression requires <span class="note-formula">2<sup>3</sup> = 8</span> rows; 4 variables require <span class="note-formula">2<sup>4</sup> = 16</span> rows.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Boolean Logic — Laws, Universal Gates & Precedence Sheet",
          description: "Quick reference for De Morgan's Laws, Distributive Laws, and NAND/NOR equivalents.",
          htmlContent: `
            <h2>Boolean Logic — Exam Quick Sheet</h2>
            <ul>
              <li><strong>Precedence:</strong> Parentheses &rarr; NOT (<code>'</code>) &rarr; AND (<code>&middot;</code>) &rarr; OR (<code>+</code>).</li>
              <li><strong>Duality Principle:</strong> Replace every <code>+</code> with <code>&middot;</code>, <code>&middot;</code> with <code>+</code>, <code>0</code> with <code>1</code>, and <code>1</code> with <code>0</code> to obtain a valid dual law.</li>
              <li><strong>Special Distributive Law:</strong> <span class="note-formula">X + Y &middot; Z = (X + Y)(X + Z)</span> — frequently tested in CBSE 2-mark simplifications!</li>
              <li><strong>XOR Identity:</strong> <span class="note-formula">A &oplus; B = A'B + AB'</span>; <span class="note-formula">A &oplus; 1 = A'</span>; <span class="note-formula">A &oplus; A = 0</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which two gates are classified as Universal Logic Gates because every Boolean expression can be constructed using only one of them?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "AND and OR" },
            { id: "b", text: "NAND and NOR" },
            { id: "c", text: "XOR and NOT" },
            { id: "d", text: "NOR and XOR" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "NAND and NOR are functionally complete (Universal Gates) because NOT, AND, and OR can all be synthesized solely from NANDs or solely from NORs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to De Morgan's theorem, the Boolean expression (X + Y')' simplifies to X' . Y.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Breaking the outer bar changes + to . and complements each term: (X + Y')' = X' . (Y')' = X' . Y.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the simplified form of the Boolean expression A + A'.B?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A . B" },
            { id: "b", text: "A + B" },
            { id: "c", text: "A'" },
            { id: "d", text: "B" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Using the second Distributive Law X + Y.Z = (X + Y)(X + Z): A + A'.B = (A + A')(A + B) = 1 . (A + B) = A + B.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL input pairs (A, B) for which an XOR gate produces output 1:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A = 0, B = 0" },
            { id: "b", text: "A = 0, B = 1" },
            { id: "c", text: "A = 1, B = 0" },
            { id: "d", text: "A = 1, B = 1" },
          ],
          correctAnswers: ["b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An XOR gate outputs 1 only when its two inputs differ (0,1 or 1,0) and outputs 0 when inputs are identical (0,0 or 1,1).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many rows are required in the complete truth table of a 4-variable Boolean function F(A, B, C, D)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "12" },
            { id: "c", text: "16" },
            { id: "d", text: "32" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "An n-variable truth table has 2^n rows; for n = 4, 2^4 = 16 rows.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the simplified Boolean expression for F(A, B) = (A + B).(A + B')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A" },
            { id: "b", text: "B" },
            { id: "c", text: "A + B" },
            { id: "d", text: "A . B" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "By Distributive Law: (A + B).(A + B') = A + (B . B') = A + 0 = A.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which single logic gate is produced when the two inputs of a NAND gate are tied together (receiving the same input A)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "NOT gate (output A')" },
            { id: "b", text: "AND gate" },
            { id: "c", text: "OR gate" },
            { id: "d", text: "XOR gate" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "With both inputs set to A, NAND outputs (A . A)' = A', which implements a NOT gate (inverter).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): An XNOR gate produces output 1 whenever both inputs A and B are identical (either both 0 or both 1). Reason (R): The Boolean expression for A XNOR B is A.B + A'.B', which is the complement of A XOR B.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "For (0,0), A'.B' = 1; for (1,1), A.B = 1; for differing inputs, both terms are 0. Hence XNOR acts as an equality comparator.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Boolean algebra, the Absorption Law states that A + A.B = A and A.(A + B) = A.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Factoring A + A.B = A.(1 + B) = A.1 = A, and expanding A.(A + B) = A.A + A.B = A + A.B = A.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL Boolean identities that evaluate to 1 (TRUE) for every possible binary value of X in {0, 1}:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "X + X'" },
            { id: "b", text: "X + 1" },
            { id: "c", text: "(X . X')'" },
            { id: "d", text: "X . 1" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "X + X' = 1 (Complement Law), X + 1 = 1 (Annulment Law), and (X . X')' = 0' = 1. Meanwhile X . 1 = X, which is 0 when X = 0.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to Problem Solving",
      description:
        "Unit II, Ch. 4 — Steps of problem solving, computational decomposition, algorithms, flowchart symbols, pseudocode conventions, and dry-run trace tables.",
      htmlContent: `
        <h2>1. The Software Problem-Solving Lifecycle</h2>
        <p>Before writing a single line of Python code, computer scientists systematically design and verify a solution. Skipping design leads to logical bugs that are costly to fix later. The NCERT problem-solving cycle comprises four structured stages:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Stages of Computational Problem Solving</span>
          <ol>
            <li><strong>Analysing the Problem:</strong> Identify exact inputs, constraints, boundary conditions (e.g., negative numbers, zero division), and desired outputs.</li>
            <li><strong>Developing an Algorithm (Decomposition):</strong> Break a complex problem into smaller, manageable sub-problems (top-down decomposition) and specify step-by-step instructions.</li>
            <li><strong>Coding:</strong> Translate the verified algorithm into a programming language such as Python.</li>
            <li><strong>Testing &amp; Debugging:</strong> Verify against normal, boundary, and invalid test cases; fix syntax, runtime, and logical errors.</li>
          </ol>
        </div>

        <h2>2. Characteristics of a Good Algorithm &amp; Representation Tools</h2>
        <p>An <strong>algorithm</strong> is a finite, unambiguous, step-by-step procedure that transforms valid inputs into outputs in finite time. Every sound algorithm satisfies five properties: <em>Input</em>, <em>Output</em>, <em>Definiteness</em> (clear instructions), <em>Finiteness</em> (must terminate), and <em>Effectiveness</em> (each step is basic and executable).</p>
        <table>
          <thead>
            <tr>
              <th>Flowchart Symbol</th>
              <th>Standard Name</th>
              <th>Purpose in Algorithm Design</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Oval / Rounded Pill</strong></td>
              <td>Terminator (Start / Stop)</td>
              <td>Marks entry point (<code>Start</code>) and exit point (<code>Stop</code>)</td>
            </tr>
            <tr>
              <td><strong>Parallelogram</strong></td>
              <td>Input / Output</td>
              <td>Reads user input (<code>INPUT N</code>) or displays output (<code>PRINT Sum</code>)</td>
            </tr>
            <tr>
              <td><strong>Rectangle</strong></td>
              <td>Process / Assignment</td>
              <td>Computations and variable updates (<code>Sum &larr; Sum + i</code>)</td>
            </tr>
            <tr>
              <td><strong>Diamond</strong></td>
              <td>Decision / Branching</td>
              <td>Boolean test with two labelled exits: <code>Yes/True</code> and <code>No/False</code></td>
            </tr>
            <tr>
              <td><strong>Arrows (Flowlines)</strong></td>
              <td>Connectors / Flow</td>
              <td>Shows exact sequence of execution; loops point back upward</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Pseudocode</strong> expresses logic in plain, structured English-like statements (<code>INPUT</code>, <code>COMPUTE</code>, <code>IF...THEN...ELSE...ENDIF</code>, <code>WHILE...ENDWHILE</code>, <code>PRINT</code>) without strict language syntax, making it easy for humans to review before coding.</p>

        <h2>3. Dry-Run Tracing &amp; Verification</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">What Is a Dry Run (Trace Table)?</span>
          <p>A <strong>dry run</strong> is the manual step-by-step execution of an algorithm or flowchart on paper using concrete sample inputs. By recording every variable's value after each step in a <strong>trace table</strong>, you expose off-by-one loop errors, infinite loops, and uninitialised accumulators before coding.</p>
        </div>

        <h2>4. Step-by-Step Solved Algorithms &amp; Dry Runs</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Pseudocode &amp; Dry Run for Sum of Digits</span>
          <p><strong>Problem:</strong> Write pseudocode to compute the sum of digits of a positive integer <code>N</code> and dry-run for <code>N = 472</code>.</p>
          <pre><code>INPUT N
SET Sum = 0
WHILE N &gt; 0 DO
    Rem = N MOD 10
    Sum = Sum + Rem
    N = N DIV 10   // integer division
ENDWHILE
PRINT Sum</code></pre>
          <p><strong>Dry-Run Trace Table (Initial N = 472, Sum = 0):</strong></p>
          <ul>
            <li>Iteration 1: <code>472 &gt; 0</code> True &rarr; <code>Rem = 2</code>, <code>Sum = 2</code>, <code>N = 47</code></li>
            <li>Iteration 2: <code>47 &gt; 0</code> True &rarr; <code>Rem = 7</code>, <code>Sum = 9</code>, <code>N = 4</code></li>
            <li>Iteration 3: <code>4 &gt; 0</code> True &rarr; <code>Rem = 4</code>, <code>Sum = 13</code>, <code>N = 0</code></li>
            <li>Iteration 4: <code>0 &gt; 0</code> False &rarr; Loop terminates; prints <strong>13</strong>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Algorithm for Greatest Common Divisor (Euclid's Method)</span>
          <p><strong>Problem:</strong> Find GCD of two positive integers <code>A = 48, B = 18</code> using repeated remainder.</p>
          <pre><code>INPUT A, B
WHILE B != 0 DO
    Rem = A MOD B
    A = B
    B = Rem
ENDWHILE
PRINT A</code></pre>
          <p><strong>Trace:</strong> Step 1: <code>Rem = 48 % 18 = 12</code>, <code>A = 18, B = 12</code>. Step 2: <code>Rem = 18 % 12 = 6</code>, <code>A = 12, B = 6</code>. Step 3: <code>Rem = 12 % 6 = 0</code>, <code>A = 6, B = 0</code>. Loop stops &rarr; GCD = <strong>6</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Boundary Verification for Quadratic Discriminant</span>
          <p>For <span class="note-formula">ax<sup>2</sup> + bx + c = 0</span>, an algorithm must check <code>IF a == 0 THEN PRINT "Not Quadratic"</code> <em>before</em> computing <span class="note-formula">D = b<sup>2</sup> - 4ac</span> and dividing by <span class="note-formula">2a</span>, preventing runtime ZeroDivisionError.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Design Pitfalls to Watch Out For</span>
          <ul>
            <li><strong>Algorithm vs Program:</strong> An algorithm is language-independent logic; a program is its implementation in a specific language (like Python).</li>
            <li><strong>Missing Loop Termination Update:</strong> A <code>WHILE</code> loop without an update to its condition variable creates an infinite loop, violating the <em>finiteness</em> rule.</li>
            <li><strong>Wrong Flowchart Shapes:</strong> Always use a <em>Parallelogram</em> (not a Rectangle) for <code>INPUT</code> and <code>PRINT</code>, and label both branches (<code>Yes</code>/<code>No</code>) coming out of a Diamond.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Problem Solving — Flowchart Symbols & Dry-Run Checklist",
          description: "Summary of algorithm properties, flowchart shapes, and testing error types.",
          htmlContent: `
            <h2>Problem Solving — Quick Revision</h2>
            <ul>
              <li><strong>5 Algorithm Rules:</strong> Input, Output, Definiteness, Finiteness, Effectiveness.</li>
              <li><strong>3 Error Types:</strong> <em>Syntax Error</em> (grammar violation caught before run), <em>Runtime Error</em> (e.g., division by zero), <em>Logical Error</em> (runs without crash, gives wrong output — caught by dry runs!).</li>
              <li><strong>Flowchart Rules:</strong> Single Start/Stop, arrows must never cross ambiguously, Diamond always has 1 entry and 2 exits.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which flowchart symbol is strictly used to represent Input and Output operations such as reading a number or printing a result?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rectangle" },
            { id: "b", text: "Diamond" },
            { id: "c", text: "Parallelogram" },
            { id: "d", text: "Oval" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "In standard flowchart notation, a Parallelogram represents Input/Output, a Rectangle represents Processing, a Diamond represents Decision, and an Oval represents Start/Stop.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A program with a logical error will fail to execute and immediately display a syntax error message from the Python interpreter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Programs with logical errors are syntactically valid and execute to completion, but produce incorrect output due to flawed algorithm logic.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Consider the pseudocode: x = 1; s = 0; WHILE x <= 4 DO s = s + x; x = x + 1; ENDWHILE; PRINT s. What value is printed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6" },
            { id: "b", text: "10" },
            { id: "c", text: "15" },
            { id: "d", text: "4" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Dry-run: x=1 -> s=1; x=2 -> s=3; x=3 -> s=6; x=4 -> s=10; x=5 exits loop. Hence 10 is printed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL essential characteristics that every valid algorithm must satisfy:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Finiteness — it must terminate after a finite number of steps." },
            { id: "b", text: "Definiteness — every step must be clear and unambiguous." },
            { id: "c", text: "Dependence on Python syntax — it must use valid Python keywords." },
            { id: "d", text: "Effectiveness — each operation must be basic enough to execute." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Algorithms are language-independent and must satisfy finiteness, definiteness, effectiveness, input, and output.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the primary purpose of breaking a large software task into smaller independent modules before coding?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To increase the file size of the program" },
            { id: "b", text: "Decomposition — simplifying design, testing, and debugging" },
            { id: "c", text: "To bypass the need for an algorithm" },
            { id: "d", text: "To convert high-level code to assembly" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Problem decomposition divides a complex task into smaller, testable sub-problems, making design, debugging, and maintenance far easier.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which flowchart symbol represents a conditional branch (such as checking whether marks >= 33) with one incoming arrow and two outgoing branches (True/False)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Diamond" },
            { id: "b", text: "Parallelogram" },
            { id: "c", text: "Rectangle" },
            { id: "d", text: "Oval (Terminator)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "In standard flowchart notation, a Diamond denotes a Decision point (Yes/No or True/False branches), Rectangle = Process, Parallelogram = I/O, Oval = Start/Stop.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Dry-run the pseudocode below for input N = 456:\n  rev = 0\n  WHILE N > 0 DO\n      d = N MOD 10\n      rev = rev * 10 + d\n      N = N DIV 10\n  ENDWHILE\n  PRINT rev\nWhat is printed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "654" },
            { id: "b", text: "15" },
            { id: "c", text: "456" },
            { id: "d", text: "645" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Iteration 1: d=6, rev=6, N=45. Iteration 2: d=5, rev=65, N=4. Iteration 3: d=4, rev=654, N=0. Loop ends and prints 654 (digit reversal).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Performing a manual dry run (trace table) of an algorithm with boundary test cases like 0, negative numbers, and empty lists helps catch logic errors before coding. Reason (R): Tracing step-by-step variable states verifies whether the algorithm terminates and produces the expected output on edge cases.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "A trace table checks off-by-one loops, division-by-zero, and termination conditions on boundary inputs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Pseudocode must follow strict Python indentation and exact compiler punctuation rules; otherwise it cannot be called valid pseudocode.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Pseudocode is a human-readable, language-independent informal notation designed to communicate algorithm logic clearly without strict compiler syntax.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL stages that belong to the standard Problem-Solving Cycle in computer science:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Analysing the problem and specifying inputs, processing, and outputs" },
            { id: "b", text: "Designing an algorithm using flowcharts or pseudocode" },
            { id: "c", text: "Coding, testing with normal/boundary inputs, and debugging" },
            { id: "d", text: "Bypassing requirement analysis and deploying unverified machine code directly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The standard NCERT problem-solving stages are: Problem Analysis -> Algorithm Design -> Coding -> Testing & Debugging -> Maintenance/Documentation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Getting Started with Python and Data Types",
      description:
        "Unit II, Ch. 5 — Interactive vs Script mode, Python tokens, dynamic typing, mutable vs immutable types (int, float, bool, str, list, dict, None), and operator precedence.",
      htmlContent: `
        <h2>1. Python Execution Modes &amp; Lexical Tokens</h2>
        <p>Created by Guido van Rossum (1991), Python is an interpreted, high-level, dynamically typed language. Code runs in two modes:</p>
        <ul>
          <li><strong>Interactive Mode (REPL):</strong> Commands run immediately at the <code>&gt;&gt;&gt;</code> prompt; ideal for quick expression testing, not saved for reuse.</li>
          <li><strong>Script Mode:</strong> Statements are saved in a <code>.py</code> file and executed top-to-bottom; uses explicit <code>print()</code> to display values.</li>
        </ul>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Categories of Python Tokens</span>
          <ul>
            <li><strong>Keywords:</strong> Reserved words with special meaning (<code>if</code>, <code>else</code>, <code>True</code>, <code>False</code>, <code>None</code>, <code>and</code>, <code>def</code>, <code>return</code>). Case-sensitive!</li>
            <li><strong>Identifiers:</strong> Names for variables/functions. Must begin with <code>A–Z</code>, <code>a–z</code>, or <code>_</code>, followed by letters, digits, or <code>_</code>. Cannot be keywords or contain spaces/hyphens.</li>
            <li><strong>Literals:</strong> Fixed constants — numeric (<code>42</code>, <code>3.14</code>, <code>2+3j</code>), string (<code>'hi'</code>), boolean (<code>True</code>), and special literal <code>None</code>.</li>
            <li><strong>Operators:</strong> Arithmetic, relational, logical, assignment, identity (<code>is</code>), and membership (<code>in</code>).</li>
            <li><strong>Punctuators:</strong> <code>:</code>, <code>()</code>, <code>[]</code>, <code>{}</code>, <code>,</code>, <code>=</code>, <code>#</code> (single-line comment).</li>
          </ul>
        </div>

        <h2>2. Data Types, Mutability &amp; Type Conversion</h2>
        <p>In Python, variables are object references (<code>id(x)</code> returns memory address; <code>type(x)</code> returns class). Every data type is either <strong>Immutable</strong> (contents cannot be modified in-place; reassignment creates a new object) or <strong>Mutable</strong> (can be altered in-place at the same <code>id</code>).</p>
        <table>
          <thead>
            <tr>
              <th>Data Type</th>
              <th>Example Literal</th>
              <th>Mutability</th>
              <th>Key Behaviour</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>int</code> / <code>float</code> / <code>complex</code></td>
              <td><code>15</code>, <code>-4.5</code>, <code>3+4j</code></td>
              <td>Immutable</td>
              <td><code>int</code> has arbitrary precision; <code>/</code> always yields <code>float</code></td>
            </tr>
            <tr>
              <td><code>bool</code></td>
              <td><code>True</code>, <code>False</code></td>
              <td>Immutable</td>
              <td>Subclass of <code>int</code> (<code>True == 1</code>, <code>False == 0</code>)</td>
            </tr>
            <tr>
              <td><code>str</code> / <code>tuple</code></td>
              <td><code>"CBSE"</code>, <code>(1, 2)</code></td>
              <td>Immutable</td>
              <td>Ordered sequences; element assignment raises <code>TypeError</code></td>
            </tr>
            <tr>
              <td><code>list</code> / <code>dict</code> / <code>set</code></td>
              <td><code>[1, 2]</code>, <code>{'a': 1}</code></td>
              <td><strong>Mutable</strong></td>
              <td>Can append, update, or delete elements in-place</td>
            </tr>
            <tr>
              <td><code>NoneType</code></td>
              <td><code>None</code></td>
              <td>Immutable</td>
              <td>Represents absence of a value (distinct from <code>0</code> or <code>""</code>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Operators, Precedence &amp; Expression Evaluation</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Precedence Hierarchy (Highest to Lowest) &amp; Associativity</span>
          <ol>
            <li><code>()</code> Parentheses</li>
            <li><code>**</code> Exponentiation (<strong>Right-to-Left</strong>: <code>2 ** 3 ** 2 = 2 ** 9 = 512</code>!)</li>
            <li>Unary <code>+x, -x</code></li>
            <li><code>*, /, //, %</code> (Left-to-Right; note floor division <code>//</code> rounds toward <code>-infinity</code>!)</li>
            <li>Binary <code>+, -</code></li>
            <li>Relational &amp; Identity/Membership: <code>&lt;, &lt;=, &gt;, &gt;=, ==, !=, is, is not, in, not in</code></li>
            <li>Logical <code>not</code> &rarr; <code>and</code> &rarr; <code>or</code></li>
          </ol>
        </div>

        <h2>4. Step-by-Step Python Expression Traces</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Floor Division &amp; Modulo with Negatives</span>
          <p><strong>Evaluate:</strong> <code>-17 // 5</code> and <code>-17 % 5</code>.</p>
          <p><strong>Solution:</strong> Floor division rounds toward <span class="note-formula">-&infin;</span>: <span class="note-formula">-17 / 5 = -3.4 &rarr; floor(-3.4) = -4</span>. Python guarantees <span class="note-formula">a == (a // b) * b + (a % b)</span>, so <span class="note-formula">-17 % 5 = -17 - (-4 &times; 5) = 3</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Mixed Precedence &amp; Right-Associative Power</span>
          <p><strong>Evaluate:</strong> <code>2 + 3 * 2 ** 2 ** 1 - 9 // 2</code></p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Right-associative power: <code>2 ** 1 = 2</code>, then <code>2 ** 2 = 4</code>.</li>
            <li>Multiply &amp; floor divide (left-to-right): <code>3 * 4 = 12</code> and <code>9 // 2 = 4</code>.</li>
            <li>Add &amp; subtract: <code>2 + 12 - 4 = 10</code>.</li>
          </ol>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — input() &amp; Explicit Type Casting</span>
          <p><code>input()</code> <strong>always</strong> returns a <code>str</code>. To compute the area of a circle:</p>
          <pre><code>r = float(input("Radius: "))
area = 3.14159 * r ** 2
print("Area =", round(area, 2))</code></pre>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">CBSE Output-Question Traps</span>
          <ul>
            <li><strong><code>/</code> vs <code>//</code>:</strong> <code>10 / 2</code> returns float <code>5.0</code>, whereas <code>10 // 2</code> returns int <code>5</code>.</li>
            <li><strong><code>is</code> vs <code>==</code>:</strong> <code>==</code> compares <em>values</em>; <code>is</code> compares <em>object identity</em> (<code>id(a) == id(b)</code>).</li>
            <li><strong>Chained Comparisons:</strong> In Python, <code>3 &lt; 5 &lt; 2</code> evaluates as <code>(3 &lt; 5) and (5 &lt; 2)</code> &rArr; <code>False</code> (unlike C/Java!).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Python Fundamentals — Tokens, Types & Operator Precedence Card",
          description: "Quick reference for valid identifiers, mutability, and operator precedence.",
          htmlContent: `
            <h2>Python Basics — Quick Reference</h2>
            <ul>
              <li><strong>Mutable Types:</strong> <code>list</code>, <code>dict</code>, <code>set</code>. <strong>Immutable Types:</strong> <code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code>, <code>tuple</code>, <code>None</code>.</li>
              <li><strong>Short-circuit Logic:</strong> <code>False and X</code> skips <code>X</code>; <code>True or X</code> skips <code>X</code>.</li>
              <li><strong>Swap without temp:</strong> <code>a, b = b, a</code> evaluates right-hand tuple first before unpacking.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the output of the Python expression: 2 ** 3 ** 2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "64" },
            { id: "b", text: "512" },
            { id: "c", text: "36" },
            { id: "d", text: "18" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The exponentiation operator ** is right-associative in Python, so 2 ** (3 ** 2) = 2 ** 9 = 512.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Python, the input() function returns an integer automatically when the user types digits such as 42.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. input() always returns a string (str). Explicit casting with int() or float() is required for numeric arithmetic.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the expression -13 // 4 evaluate to in Python?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-3" },
            { id: "b", text: "-4" },
            { id: "c", text: "-3.25" },
            { id: "d", text: "3" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Floor division // rounds toward negative infinity. Since -13 / 4 = -3.25, its floor is -4.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid Python identifier names from the choices below:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "_total_marks" },
            { id: "b", text: "2nd_rank" },
            { id: "c", text: "studentAge1" },
            { id: "d", text: "class" },
          ],
          correctAnswers: ["a", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "_total_marks and studentAge1 follow identifier rules. 2nd_rank starts with a digit (invalid), and class is a reserved Python keyword (invalid).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following Python built-in data types is MUTABLE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "tuple" },
            { id: "b", text: "str" },
            { id: "c", text: "list" },
            { id: "d", text: "int" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Lists are mutable (can be modified in place), whereas int, str, and tuple are immutable.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the output of the Python expression: 10 + 3 * 2 ** 2 - 15 // 4?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "19" },
            { id: "b", text: "18.25" },
            { id: "c", text: "49" },
            { id: "d", text: "20" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Precedence order: ** first (2**2 = 4), then * and // left-to-right (3*4 = 12, 15//4 = 3), then + and - (10 + 12 - 3 = 19).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the value and data type returned by: bool('False') and int(7.9)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "True (bool) and 7 (int)" },
            { id: "b", text: "False (bool) and 8 (int)" },
            { id: "c", text: "False (bool) and 7 (int)" },
            { id: "d", text: "True (bool) and 8 (int)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Any non-empty string (including 'False') is Truthy, so bool('False') is True. int(7.9) truncates toward zero, returning 7 (not rounding to 8).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): In Python, the expression (5 < 10 and 10 > 20 or not False) evaluates to True. Reason (R): Logical operator precedence follows 'not' highest, then 'and', and finally 'or'.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "'not False' -> True; '5 < 10 and 10 > 20' -> True and False -> False; 'False or True' -> True.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Python, using 'is' checks whether two variables point to the exact same object in memory (identity), whereas '==' checks whether their values are equal.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Two distinct lists a = [1, 2] and b = [1, 2] satisfy a == b (True) while a is b is False.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are TRUE regarding Python tokens and variables:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Python keywords such as True, None, and class are case-sensitive and cannot be used as variable names." },
            { id: "b", text: "Comments beginning with # are ignored by the Python interpreter during execution." },
            { id: "c", text: "Python is dynamically typed, so a variable can be rebound from an int to a str at runtime." },
            { id: "d", text: "In Python, 5 / 2 returns an integer 2." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true Python 3 features. (d) is false because '/' always performs float division (5 / 2 == 2.5), whereas '//' performs floor division.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Flow of Control in Python",
      description:
        "Unit II, Ch. 6 — Indentation blocks, if/elif/else selection, range(), for and while loops, break/continue/loop-else, and classic number/pattern programs.",
      htmlContent: `
        <h2>1. Sequential, Selection &amp; Iterative Control</h2>
        <p>By default, Python executes statements sequentially top-to-bottom. <strong>Control flow</strong> statements alter this order through <strong>selection</strong> (branching) and <strong>iteration</strong> (looping). Python defines code blocks strictly by consistent <strong>indentation</strong> (typically 4 spaces) following a colon (<code>:</code>).</p>

        <h3>Selection: <code>if</code>, <code>elif</code>, and <code>else</code></h3>
        <p>An <code>if-elif-else</code> chain tests conditions from top to bottom and executes <em>at most one</em> matching branch. Any non-zero number and non-empty container evaluates as <strong>Truthy</strong>, while <code>0</code>, <code>0.0</code>, <code>""</code>, <code>[]</code>, <code>()</code>, <code>{}</code>, and <code>None</code> evaluate as <strong>Falsy</strong>.</p>

        <h2>2. The <code>range()</code> Function &amp; Loops</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Syntax &amp; Behaviour of range(start, stop, step)</span>
          <ul>
            <li><code>range(n)</code>: Generates <span class="note-formula">0, 1, ..., n - 1</span> (default <code>start=0, step=1</code>).</li>
            <li><code>range(start, stop, step)</code>: Starts at <code>start</code> and stops strictly <em>before</em> <code>stop</code>.</li>
            <li><strong>Negative Step:</strong> <code>range(10, 0, -2)</code> produces <code>10, 8, 6, 4, 2</code>. Note: <code>range(5, 1)</code> with positive default step produces an empty sequence!</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Construct / Statement</th>
              <th>Execution Rule</th>
              <th>Typical Use Case</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>for var in seq:</code></td>
              <td>Iterates once per element of sequence/range</td>
              <td>Fixed iterations, traversing strings/lists</td>
            </tr>
            <tr>
              <td><code>while condition:</code></td>
              <td>Repeats while condition remains <code>True</code></td>
              <td>Condition-controlled loops (sentinel input, digits)</td>
            </tr>
            <tr>
              <td><code>break</code></td>
              <td>Immediately terminates the innermost enclosing loop</td>
              <td>Stopping search early once target/factor is found</td>
            </tr>
            <tr>
              <td><code>continue</code></td>
              <td>Skips remaining body of current iteration; jumps to next check</td>
              <td>Ignoring invalid entries without exiting the loop</td>
            </tr>
            <tr>
              <td><code>loop ... else:</code></td>
              <td>Runs <code>else</code> block ONLY if loop ends normally (no <code>break</code>)</td>
              <td>Prime number check or search-not-found reporting</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Classic CBSE Programs &amp; Dry Runs</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Prime Number Check Using <code>for-else</code></span>
          <pre><code>n = int(input("Enter integer &gt; 1: "))
for d in range(2, int(n ** 0.5) + 1):
    if n % d == 0:
        print(n, "is Composite")
        break
else:
    print(n, "is Prime")</code></pre>
          <p><strong>Trace for <code>n = 17</code>:</strong> <code>int(17**0.5)+1 = 5</code>, so <code>d</code> takes <code>2, 3, 4</code>. None divide 17 cleanly, <code>break</code> never runs, so the <code>else</code> clause executes and prints <code>17 is Prime</code>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Nested Loop Triangle Pattern</span>
          <pre><code>for i in range(1, 4):
    for j in range(1, i + 1):
        print(j, end=" ")
    print()</code></pre>
          <p><strong>Output Trace:</strong> When <code>i=1</code>, <code>j</code> runs <code>1</code> &rarr; prints <code>1 </code>; newline. When <code>i=2</code> &rarr; <code>1 2 </code>. When <code>i=3</code> &rarr; <code>1 2 3 </code>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Fibonacci Series &amp; Factorial</span>
          <pre><code># Factorial of n
fact = 1
for k in range(2, n + 1):
    fact *= k

# First n Fibonacci terms
a, b = 0, 1
for _ in range(n):
    print(a, end=" ")
    a, b = b, a + b</code></pre>
          <p>For <code>n = 5</code>, factorial is <code>120</code> and Fibonacci terms are <code>0 1 1 2 3</code>.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Frequency Loop Output Traps</span>
          <ul>
            <li><strong><code>for-else</code> Misreading:</strong> The <code>else</code> block after a <code>for</code> or <code>while</code> loop does NOT run only when the loop runs 0 times; it runs whenever the loop finishes <em>without hitting a <code>break</code></em>.</li>
            <li><strong>Off-by-One in <code>range()</code>:</strong> To include <code>n</code>, always write <code>range(1, n + 1)</code>, not <code>range(1, n)</code>.</li>
            <li><strong><code>continue</code> inside <code>while</code>:</strong> If you update the counter <em>after</em> <code>continue</code>, the counter never changes and causes an infinite loop!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Flow of Control — range(), Loop-Else & Pattern Quick Sheet",
          description: "Quick guide to range slicing, break/continue, and classic loop templates.",
          htmlContent: `
            <h2>Control Flow — Exam Quick Sheet</h2>
            <ul>
              <li><strong><code>range(a, b, s)</code>:</strong> Half-open interval <span class="note-formula">[a, b)</span>; <code>b</code> is never included.</li>
              <li><strong>Nested Loop Iterations:</strong> Outer runs <span class="note-formula">M</span> times, inner runs <span class="note-formula">N</span> times &rArr; inner body executes <span class="note-formula">M &times; N</span> times.</li>
              <li><strong>Palindrome Number Check:</strong> Reverse via <code>rev = rev * 10 + n % 10; n //= 10</code> and compare with saved original.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the exact output of: for i in range(1, 6, 2): print(i, end='-')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1-3-5-" },
            { id: "b", text: "1-2-3-4-5-" },
            { id: "c", text: "1-3-" },
            { id: "d", text: "1-3-5-7-" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "range(1, 6, 2) starts at 1, steps by 2, and stops strictly before 6, yielding 1, 3, and 5.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a Python for-else loop, the else block executes only if the loop terminates naturally without encountering a break statement.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. If break is executed inside the loop, the loop's else suite is skipped; otherwise, it runs after the loop finishes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Trace the output of: s = 0\nfor k in range(1, 6):\n    if k == 3: continue\n    if k == 5: break\n    s += k\nprint(s)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10" },
            { id: "b", text: "7" },
            { id: "c", text: "12" },
            { id: "d", text: "3" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "k=1: s=1; k=2: s=3; k=3: skipped by continue; k=4: s=3+4=7; k=5: loop exits via break. Final printed value is 7.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL values that evaluate to False (Falsy) when tested in a Python if condition:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "0" },
            { id: "b", text: "\"False\"" },
            { id: "c", text: "[]" },
            { id: "d", text: "None" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Zero (0), empty containers ([]), and None are Falsy. However, the non-empty string \"False\" has length 5 and evaluates to True!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "How many times does the inner print statement run in:\nfor i in range(4):\n    for j in range(i):\n        print('*')",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "6" },
            { id: "c", text: "10" },
            { id: "d", text: "16" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "For i=0: 0 runs; i=1: 1 run; i=2: 2 runs; i=3: 3 runs. Total = 0 + 1 + 2 + 3 = 6 times.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the exact output of the following Python snippet?\nfor x in range(10, 2, -3):\n    print(x, end=' ')",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 7 4" },
            { id: "b", text: "10 7 4 1" },
            { id: "c", text: "10 8 6 4" },
            { id: "d", text: "No output" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "range(10, 2, -3) starts at 10 and decrements by 3 while > 2: values are 10, 7, 4 (next is 1 <= 2, so it stops).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Trace the output of the following Python loop:\nn = 1\nwhile n < 5:\n    if n == 3:\n        break\n    print(n, end='')\n    n += 1\nelse:\n    print('Done')",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12" },
            { id: "b", text: "12Done" },
            { id: "c", text: "1234Done" },
            { id: "d", text: "124" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "n=1 prints 1, n=2 prints 2. At n=3, break exits the loop immediately, skipping BOTH print(n) and the while-else block! Thus only '12' is printed.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): In Python, omitting an update to the loop-control variable inside a 'while' loop can result in an infinite loop. Reason (R): Unlike a 'for' loop that automatically advances through an iterable, a 'while' loop re-evaluates its condition repeatedly until the condition becomes False or a break occurs.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "If the condition variable never changes inside a while loop, the condition stays True indefinitely.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The 'pass' statement in Python skips the remainder of the current loop iteration just like 'continue'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. 'pass' is a null no-operation placeholder (execution proceeds directly to the very next line), whereas 'continue' jumps straight to the next iteration of the enclosing loop.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL Python loops that terminate cleanly WITHOUT becoming an infinite loop:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "for i in range(5, 5): print(i)" },
            { id: "b", text: "i = 10; while i > 0: i -= 4" },
            { id: "c", text: "while True: break" },
            { id: "d", text: "i = 1; while i > 0: i += 1" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a) executes 0 times and finishes. (b) goes 10 -> 6 -> 2 -> -2 and exits. (c) breaks on the first iteration. (d) keeps i positive forever, creating an infinite loop.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Functions in Python",
      description:
        "Unit II, Ch. 7 — User-defined functions (def), parameters vs arguments, positional/keyword/default arguments, return values, and LEGB variable scope.",
      htmlContent: `
        <h2>1. Modular Programming &amp; Defining Functions</h2>
        <p>A <strong>function</strong> is a named, reusable block of code that performs a specific task. Decomposing programs into functions avoids code duplication, improves readability, and simplifies testing. Python provides three function sources: <strong>Built-in</strong> (<code>len()</code>, <code>abs()</code>), <strong>Module functions</strong> (<code>math.sqrt()</code>, <code>random.randint()</code>), and <strong>User-defined</strong> (created with <code>def</code>).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Anatomy of a Python Function</span>
          <pre><code>def calc_si(principal, rate, time=1):   # Header: parameters + default
    """Return simple interest."""       # Optional docstring
    si = (principal * rate * time) / 100
    return si                           # Exits and sends value back</code></pre>
          <ul>
            <li><strong>Parameters</strong> are variables listed in the <code>def</code> header (<code>principal, rate, time</code>).</li>
            <li><strong>Arguments</strong> are actual values passed during the call (<code>calc_si(5000, 8, 2)</code>).</li>
            <li><strong>Void vs Fruitful:</strong> A function without <code>return</code> (or bare <code>return</code>) implicitly returns <code>None</code>.</li>
          </ul>
        </div>

        <h2>2. Argument Passing Modes</h2>
        <table>
          <thead>
            <tr>
              <th>Argument Type</th>
              <th>Example Call</th>
              <th>Mandatory Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Positional</strong></td>
              <td><code>calc_si(5000, 8, 2)</code></td>
              <td>Matched strictly left-to-right by position</td>
            </tr>
            <tr>
              <td><strong>Default Parameter</strong></td>
              <td><code>calc_si(5000, 8)</code></td>
              <td>In <code>def</code>, all default parameters MUST come <em>after</em> non-default parameters</td>
            </tr>
            <tr>
              <td><strong>Keyword (Named)</strong></td>
              <td><code>calc_si(rate=8, principal=5000)</code></td>
              <td>In a call, positional arguments must precede keyword arguments</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Variable Scope &amp; the LEGB Rule</h2>
        <p><strong>Scope</strong> defines where a variable name can be accessed, while <strong>lifetime</strong> defines how long it remains in memory. Python resolves names using the <strong>LEGB Rule</strong>: <strong>L</strong>ocal &rarr; <strong>E</strong>nclosing &rarr; <strong>G</strong>lobal &rarr; <strong>B</strong>uilt-in.</p>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Global Keyword &amp; Mutable Parameter Effects</span>
          <ul>
            <li>Reading a global variable inside a function works automatically. However, <em>assigning</em> to a name inside a function creates a new local variable unless you declare <code>global var_name</code>.</li>
            <li><strong>Python Call-by-Object-Reference:</strong> Reassigning a parameter inside a function does not affect the caller's immutable variable (e.g., <code>int</code>), whereas mutating a passed <code>list</code> in-place (<code>lst.append(9)</code>) <em>does</em> change the caller's list!</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Scope &amp; Return Traces</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Tracing Global vs Local Scope</span>
          <pre><code>x = 10
def modify():
    global x
    y = x + 5
    x = 25
    return y

res = modify()
print(x, res)</code></pre>
          <p><strong>Trace:</strong> <code>global x</code> binds local writes to global <code>x</code>. <code>y = 10 + 5 = 15</code>, then global <code>x</code> becomes <code>25</code>. Output: <strong><code>25 15</code></strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Returning Multiple Values (Tuple Packing)</span>
          <pre><code>def min_max(a, b, c):
    return min(a, b, c), max(a, b, c)

low, high = min_max(14, 5, 29)
print(low, high)   # 5 29</code></pre>
          <p>Python packs comma-separated return values into a <code>tuple</code> <code>(5, 29)</code> and unpacks them into <code>low</code> and <code>high</code>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — UnboundLocalError Trap</span>
          <pre><code>count = 5
def test():
    count = count + 1   # UnboundLocalError!</code></pre>
          <p>Because <code>count = ...</code> appears in <code>test()</code>, Python treats <code>count</code> as local everywhere in <code>test()</code>, failing when reading <code>count</code> before it is assigned locally. Fix: add <code>global count</code>.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Function Definition Traps</span>
          <ul>
            <li><strong>Invalid Header:</strong> <code>def f(a=1, b):</code> raises <code>SyntaxError: non-default argument follows default argument</code>.</li>
            <li><strong>Mutable Default Argument Gotcha:</strong> Never write <code>def add(x, L=[]):</code>; the default list is created <em>once</em> at function definition time and shared across calls! Use <code>L=None</code> instead.</li>
            <li><strong><code>print()</code> vs <code>return</code>:</strong> Printing a value inside a function does not send it back to the caller; using the return value of a <code>print</code>-only function gives <code>None</code>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Functions in Python — Arguments, LEGB Scope & Built-ins Sheet",
          description: "Compact guide to parameter ordering, LEGB lookup, and standard math/random calls.",
          htmlContent: `
            <h2>Functions — Quick Sheet</h2>
            <ul>
              <li><strong>Valid Order in <code>def</code>:</strong> <code>def f(pos1, pos2, def1=10, def2=20):</code></li>
              <li><strong>LEGB Order:</strong> Local &rarr; Enclosing &rarr; Global &rarr; Built-in.</li>
              <li><strong>Standard Library Highlights:</strong> <code>math.ceil(4.1)=5</code>, <code>math.floor(4.9)=4</code>, <code>random.randint(a, b)</code> includes BOTH <code>a</code> and <code>b</code>, while <code>random.randrange(a, b)</code> excludes <code>b</code>!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which function header is syntactically INVALID in Python?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "def calc(a, b=5, c=10):" },
            { id: "b", text: "def calc(a=5, b, c=10):" },
            { id: "c", text: "def calc(a, b, c=10):" },
            { id: "d", text: "def calc(a=1, b=2, c=3):" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a Python function definition, all non-default parameters must precede parameters with default values; def calc(a=5, b, c=10) raises a SyntaxError.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If a Python function executes without a return statement, it automatically returns the value None.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Every Python function returns None by default when control reaches the end of the function body without hitting a return expression.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the output of:\nx = 50\ndef fun(x):\n    x = 20\n    return x\nfun(x)\nprint(x)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20" },
            { id: "b", text: "50" },
            { id: "c", text: "None" },
            { id: "d", text: "Error" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Inside fun(x), x is a local parameter. Reassigning x = 20 does not affect global x, and the returned 20 is not saved, so print(x) prints 50.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding Python's LEGB scope resolution and random/math modules:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Local scope is searched before Global scope." },
            { id: "b", text: "random.randint(1, 5) can return 5." },
            { id: "c", text: "random.randrange(1, 5) can return 5." },
            { id: "d", text: "The global keyword allows modifying a global variable from inside a function." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "LEGB checks Local first, random.randint(1, 5) is inclusive of both endpoints, and global enables writing to global names. random.randrange(1, 5) stops before 5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What will be the output when passing a mutable list to a function:\ndef push(L):\n    L.append(99)\nnums = [10, 20]\npush(nums)\nprint(nums)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "[10, 20]" },
            { id: "b", text: "[10, 20, 99]" },
            { id: "c", text: "[99]" },
            { id: "d", text: "None" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "L and nums refer to the same list object in memory. Calling L.append(99) mutates that shared list in place.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is printed by the following Python program?\ndef calc(a, b=5, c=2):\n    return a * b + c\nprint(calc(3, c=4))",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "19" },
            { id: "b", text: "17" },
            { id: "c", text: "14" },
            { id: "d", text: "TypeError" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Positional argument a = 3, default b = 5 is retained, and keyword argument c = 4 overrides default c = 2. Result = 3 * 5 + 4 = 19.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What will be the output when the 'global' keyword is used below?\nval = 10\ndef update():\n    global val\n    val = val + 5\nupdate()\nprint(val)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15" },
            { id: "b", text: "10" },
            { id: "c", text: "UnboundLocalError" },
            { id: "d", text: "None" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Declaring 'global val' allows update() to rebind the module-level variable val from 10 to 15 (without 'global', val = val + 5 would raise UnboundLocalError).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): In Python, writing 'def greet(msg='Hi', name):' raises a SyntaxError at function definition time. Reason (R): All parameters with default values must appear AFTER all non-default parameters in a Python function header.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Python rejects any non-default parameter following a default parameter in the signature.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Python's random module, random.randint(1, 5) can return any integer from {1, 2, 3, 4} only and never returns 5.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. random.randint(a, b) includes BOTH endpoints [a, b], so randint(1, 5) can return 1, 2, 3, 4, or 5 (unlike randrange(1, 5), which excludes 5).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid calls to the function def area(length, width=10): return length * width:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "area(5)" },
            { id: "b", text: "area(5, 8)" },
            { id: "c", text: "area(width=4, length=6)" },
            { id: "d", text: "area(length=5, 8)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are valid positional/default/keyword calls. (d) is invalid SyntaxError because positional arguments cannot follow keyword arguments in a function call.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Strings and Lists in Python",
      description:
        "Unit II, Ch. 8 — String & List indexing/slicing, immutability vs mutability, built-in methods, list comprehensions, and aliasing vs cloning.",
      htmlContent: `
        <h2>1. Sequence Indexing &amp; Slicing Mechanics</h2>
        <p>Both <strong>strings</strong> (<code>str</code>) and <strong>lists</strong> (<code>list</code>) are ordered sequences supporting forward indexing (<span class="note-formula">0</span> to <span class="note-formula">n - 1</span>) and backward indexing (<span class="note-formula">-1</span> for the last element down to <span class="note-formula">-n</span>).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Master Slicing Formula: <code>seq[start : stop : step]</code></span>
          <ul>
            <li>Extracts elements from <code>start</code> up to (but <em>excluding</em>) <code>stop</code> in increments of <code>step</code>.</li>
            <li>With negative <code>step</code>, traversal moves right-to-left: <code>s[::-1]</code> reverses any string or list cleanly without raising an out-of-bounds error!</li>
            <li>Out-of-range slice bounds never raise <code>IndexError</code> (e.g., <code>"PYTHON"[2:100]</code> safely returns <code>"THON"</code>), whereas direct indexing <code>"PYTHON"[10]</code> raises <code>IndexError</code>.</li>
          </ul>
        </div>

        <h2>2. String Methods vs List Methods (Crucial Contrast)</h2>
        <p>Because strings are <strong>immutable</strong>, every string method returns a <em>new</em> string without altering the original. Because lists are <strong>mutable</strong>, mutating methods like <code>append()</code>, <code>sort()</code>, and <code>reverse()</code> modify the list <em>in-place</em> and return <code>None</code>!</p>
        <table>
          <thead>
            <tr>
              <th>String Method</th>
              <th>Action (Returns New String/List/Bool)</th>
              <th>List Method</th>
              <th>In-Place Action / Return Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>s.lower()</code> / <code>s.upper()</code></td>
              <td>Case-converted new string</td>
              <td><code>L.append(x)</code></td>
              <td>Adds <code>x</code> as a single element at end; returns <code>None</code></td>
            </tr>
            <tr>
              <td><code>s.strip()</code></td>
              <td>Removes leading/trailing whitespace</td>
              <td><code>L.extend(seq)</code></td>
              <td>Appends each element from iterable <code>seq</code></td>
            </tr>
            <tr>
              <td><code>s.split(sep)</code></td>
              <td>Splits string into a <code>list</code> of substrings</td>
              <td><code>L.insert(i, x)</code></td>
              <td>Inserts <code>x</code> at index <code>i</code>, shifting right</td>
            </tr>
            <tr>
              <td><code>sep.join(L)</code></td>
              <td>Joins list of strings using separator</td>
              <td><code>L.pop(i)</code> / <code>L.remove(x)</code></td>
              <td><code>pop</code> removes &amp; returns by index; <code>remove</code> deletes first match</td>
            </tr>
            <tr>
              <td><code>s.find(sub)</code> vs <code>s.index(sub)</code></td>
              <td><code>find</code> returns <code>-1</code> if absent; <code>index</code> raises <code>ValueError</code></td>
              <td><code>L.sort()</code> vs <code>sorted(L)</code></td>
              <td><code>L.sort()</code> mutates &amp; returns <code>None</code>; <code>sorted(L)</code> returns new list</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Aliasing vs Cloning &amp; List Comprehensions</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Aliasing vs Shallow Cloning</span>
          <ul>
            <li><strong>Aliasing (<code>B = A</code>):</strong> Both names point to the <em>same</em> list object (<code>A is B</code> is <code>True</code>). Modifying <code>B[0]</code> changes <code>A[0]</code>!</li>
            <li><strong>Cloning (<code>B = A.copy()</code> or <code>B = A[:]</code> or <code>list(A)</code>):</strong> Creates a new list object (<code>A is B</code> is <code>False</code>), so top-level edits to <code>B</code> do not alter <code>A</code>.</li>
            <li><strong>List Comprehension:</strong> Concise expression to build lists: <code>squares = [x**2 for x in range(1, 6) if x % 2 == 1]</code> produces <code>[1, 9, 25]</code>.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step String &amp; List Code Traces</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — String Slicing &amp; Split-Join</span>
          <pre><code>s = "Computer Science"
print(s[1:8:2])
words = s.split()
print("-".join(words[::-1]))</code></pre>
          <p><strong>Trace:</strong> Indices 1, 3, 5, 7 of <code>"Computer"</code> are <code>o, p, t, r</code> &rarr; <code>"optr"</code>. <code>words</code> is <code>['Computer', 'Science']</code>, reversed to <code>['Science', 'Computer']</code>, joined as <code>"Science-Computer"</code>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — append() vs extend() &amp; Aliasing</span>
          <pre><code>A = [10, 20]
B = A
C = A[:]
B.append([30, 40])
C.extend([30, 40])
print(A)
print(C)</code></pre>
          <p><strong>Trace:</strong> Since <code>B</code> aliases <code>A</code>, <code>B.append([30, 40])</code> makes <code>A = [10, 20, [30, 40]]</code> (length 3). Meanwhile, cloned <code>C</code> becomes <code>[10, 20, 30, 40]</code> (length 4).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Counting Vowels &amp; Palindrome Check</span>
          <pre><code>text = "Madam"
clean = text.lower()
is_pal = (clean == clean[::-1])      # True
vowels = sum(1 for ch in clean if ch in "aeiou")  # 2</code></pre>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">String &amp; List Traps in Exams</span>
          <ul>
            <li><strong><code>L = L.sort()</code> Disaster:</strong> Since <code>L.sort()</code> returns <code>None</code>, assigning <code>L = L.sort()</code> destroys your list and replaces <code>L</code> with <code>None</code>!</li>
            <li><strong><code>+</code> vs <code>*</code> on Lists:</strong> <code>[1, 2] * 3</code> gives <code>[1, 2, 1, 2, 1, 2]</code>, whereas <code>[[0]*2]*3</code> creates 3 aliases to the <em>same</em> inner list!</li>
            <li><strong>Character Mutation Error:</strong> Writing <code>s[0] = 'K'</code> on a string raises <code>TypeError: 'str' object does not support item assignment</code>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Strings & Lists — Slicing, Methods & Aliasing Quick Sheet",
          description: "Quick comparison of immutable string operations vs in-place list mutators.",
          htmlContent: `
            <h2>Strings &amp; Lists — Exam Sheet</h2>
            <ul>
              <li><strong><code>s.title()</code> vs <code>s.capitalize()</code>:</strong> <code>title()</code> capitalises every word; <code>capitalize()</code> capitalises only index 0.</li>
              <li><strong><code>pop()</code> vs <code>remove()</code> vs <code>del</code>:</strong> <code>pop(idx)</code> removes &amp; returns by index; <code>remove(val)</code> deletes first matching value; <code>del L[a:b]</code> deletes a slice.</li>
              <li><strong>Cloning:</strong> Use <code>L.copy()</code> or <code>L[:]</code> instead of <code>M = L</code> to avoid unintended aliasing.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the output of the following Python snippet?\ns = 'PYTHON'\nprint(s[-1:-5:-2])",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "NH" },
            { id: "b", text: "NO" },
            { id: "c", text: "PT" },
            { id: "d", text: "NY" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Index -1 is 'N', step -2 lands on index -3 which is 'H', and stops before -5 ('Y'). Thus the slice yields 'NH'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Executing L = L.append(50) in Python stores the updated list back into L.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. L.append(50) mutates L in-place and returns None. Assigning L = L.append(50) overwrites L with None!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the length of list X after running:\nX = [1, 2]\nX.append([3, 4])\nX.extend([5, 6])",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "5" },
            { id: "c", text: "6" },
            { id: "d", text: "3" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "append([3, 4]) adds 1 nested list element -> [1, 2, [3, 4]] (len 3). extend([5, 6]) adds 2 individual elements -> [1, 2, [3, 4], 5, 6] (len 5).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL expressions that create a separate shallow copy (clone) of list L = [10, 20, 30] rather than an alias:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "M = L.copy()" },
            { id: "b", text: "M = L" },
            { id: "c", text: "M = L[:]" },
            { id: "d", text: "M = list(L)" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "L.copy(), L[:], and list(L) allocate a new list object. M = L merely creates an alias pointing to the exact same object.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does 'Mississippi'.find('z') return compared to 'Mississippi'.index('z')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both return -1" },
            { id: "b", text: "find() returns -1, whereas index() raises ValueError" },
            { id: "c", text: "find() returns None, whereas index() returns 0" },
            { id: "d", text: "Both raise ValueError" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "str.find() returns -1 when the substring is absent, while str.index() raises a ValueError exception.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the output of the Python list operation below?\nnums = [10, 20, 30, 40, 50]\nnums[1:4] = [99]\nprint(nums)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "[10, 99, 50]" },
            { id: "b", text: "[10, 99, 30, 40, 50]" },
            { id: "c", text: "[10, [99], 50]" },
            { id: "d", text: "IndexError" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Slice assignment nums[1:4] = [99] replaces the 3-element slice [20, 30, 40] with the single element 99, yielding [10, 99, 50].",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "What does the Python expression 'cbse-2026'.split('-') produce?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "['cbse', '2026']" },
            { id: "b", text: "('cbse', '2026')" },
            { id: "c", text: "['cbse', '-', '2026']" },
            { id: "d", text: "'cbse 2026'" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "str.split(sep) returns a LIST of substrings split at sep, discarding the separator '-', giving ['cbse', '2026'].",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Executing s[0] = 'J' on s = 'Python' raises a TypeError in Python. Reason (R): Python strings are immutable sequences whose characters cannot be modified in place after creation.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Strings do not support item assignment; creating a modified string requires building a new string (e.g., 'J' + s[1:]).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The list method L.sort() returns a brand-new sorted list while keeping the original list L unsorted.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. L.sort() sorts list L IN PLACE and returns None; it is the built-in sorted(L) function that returns a new sorted list leaving L untouched.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Given s = 'Computer', select ALL expressions that evaluate to the exact string 'retupmoC' (reversed) or 'ompu':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "s[::-1]" },
            { id: "b", text: "s[1:5]" },
            { id: "c", text: "s[-7:-3]" },
            { id: "d", text: "s[5:1]" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "s[::-1] produces 'retupmoC'. Indices 1..4 are 'ompu' (s[1:5]), and negative indices -7..-4 are also 'ompu' (s[-7:-3]). s[5:1] with default positive step +1 returns '' (empty string).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Tuples and Dictionaries",
      description:
        "Unit II, Ch. 9 — Tuple immutability, single-element tuple syntax, packing & unpacking, dictionary hashing rules, core dict methods, and frequency counting.",
      htmlContent: `
        <h2>1. Tuples: Immutable Sequences</h2>
        <p>A <strong>tuple</strong> is an ordered, <strong>immutable</strong> collection enclosed in parentheses <code>()</code>. Once created, elements cannot be added, removed, or reassigned. Because tuples are fixed, they are faster to iterate, protect read-only records, and can serve as <code>dict</code> keys (provided all nested elements inside the tuple are also immutable).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Critical Tuple Syntax &amp; Unpacking Rules</span>
          <ul>
            <li><strong>Single-Element Tuple:</strong> <code>t = (42)</code> is just an <code>int</code>! You MUST include a trailing comma: <code>t = (42,)</code>.</li>
            <li><strong>Packing &amp; Unpacking:</strong> <code>record = "Asha", 11, 94.5</code> packs a tuple without parentheses; <code>name, cls, pct = record</code> unpacks it positionally.</li>
            <li><strong>Tuple Methods:</strong> Only <code>t.count(x)</code> and <code>t.index(x)</code> exist (plus <code>len(t)</code>, <code>min(t)</code>, <code>max(t)</code>, <code>sorted(t)</code> which returns a <em>list</em>).</li>
          </ul>
        </div>

        <h2>2. Dictionaries: Key–Value Mappings</h2>
        <p>A <strong>dictionary</strong> (<code>dict</code>) is an unordered-in-concept (insertion-ordered since Python 3.7+), <strong>mutable</strong> collection of <code>key: value</code> pairs enclosed in <code>{}</code>. Values can be any object and may duplicate, whereas <strong>keys must be unique and immutable/hashable</strong> (<code>int</code>, <code>str</code>, <code>tuple</code> of immutables — never a <code>list</code> or <code>dict</code>!).</p>
        <table>
          <thead>
            <tr>
              <th>Dictionary Operation / Method</th>
              <th>Behaviour &amp; Return Value</th>
              <th>Error / Edge-Case Behaviour</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>d[k]</code> vs <code>d.get(k, default)</code></td>
              <td>Retrieves value for key <code>k</code></td>
              <td><code>d[k]</code> raises <code>KeyError</code> if missing; <code>get()</code> returns <code>default</code> (<code>None</code>)</td>
            </tr>
            <tr>
              <td><code>d[k] = v</code></td>
              <td>Inserts new pair or overwrites existing key's value</td>
              <td>Mutates <code>d</code> in-place</td>
            </tr>
            <tr>
              <td><code>d.keys()</code> / <code>d.values()</code> / <code>d.items()</code></td>
              <td>Returns dynamic view of keys / values / <code>(k, v)</code> tuples</td>
              <td><code>in d</code> searches <em>keys only</em> in O(1) time</td>
            </tr>
            <tr>
              <td><code>d.update(other)</code></td>
              <td>Merges key-value pairs from <code>other</code> into <code>d</code></td>
              <td>Overwrites duplicate keys with values from <code>other</code></td>
            </tr>
            <tr>
              <td><code>d.pop(k)</code> / <code>d.popitem()</code></td>
              <td>Removes &amp; returns value of <code>k</code> / last inserted pair</td>
              <td><code>pop(k)</code> raises <code>KeyError</code> unless default given</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Tuple &amp; Dictionary Programs</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Character Frequency Counter</span>
          <pre><code>word = "banana"
freq = {}
for ch in word:
    freq[ch] = freq.get(ch, 0) + 1
print(freq)</code></pre>
          <p><strong>Trace:</strong> <code>'b'</code> &rarr; 1; <code>'a'</code> &rarr; 1, then 2, then 3; <code>'n'</code> &rarr; 1, then 2. Output: <strong><code>{'b': 1, 'a': 3, 'n': 2}</code></strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Indirect Tuple Modification &amp; Nested Mutability</span>
          <pre><code>t = (10, [20, 30], 40)
t[1].append(35)
print(t)</code></pre>
          <p><strong>Why does this work?</strong> Tuple <code>t</code> cannot rebind slot <code>t[1]</code> to a new object (<code>t[1] = [9]</code> fails with <code>TypeError</code>), but the <code>list</code> already sitting at <code>t[1]</code> remains mutable and accepts <code>.append(35)</code>, yielding <code>(10, [20, 30, 35], 40)</code>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding Highest Scorer in a Dictionary</span>
          <pre><code>marks = {"Riya": 88, "Kabir": 95, "Meera": 91}
top_student = max(marks, key=marks.get)
print(top_student, marks[top_student])  # Kabir 95</code></pre>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Tuple &amp; Dictionary Exam Traps</span>
          <ul>
            <li><strong>Empty Braces <code>{}</code>:</strong> <code>x = {}</code> creates an empty <strong>dictionary</strong>, NOT a set! An empty set requires <code>set()</code>.</li>
            <li><strong>Membership Operator <code>in</code> on Dicts:</strong> <code>'Kabir' in marks</code> checks keys only (<code>True</code>); <code>95 in marks</code> is <code>False</code> unless you check <code>95 in marks.values()</code>.</li>
            <li><strong>Integer vs Boolean Keys:</strong> Since <code>True == 1</code> and <code>hash(True) == hash(1)</code>, <code>{1: 'a', True: 'b'}</code> keeps key <code>1</code> and overwrites its value to <code>'b'</code>!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Tuples & Dictionaries — Methods & Key-Hashing Cheat Sheet",
          description: "Quick comparison of tuples vs lists and dictionary safe-access patterns.",
          htmlContent: `
            <h2>Tuples &amp; Dictionaries — Quick Sheet</h2>
            <ul>
              <li><strong>Single Tuple:</strong> <code>(5,)</code> is <code>tuple</code>; <code>(5)</code> is <code>int</code>.</li>
              <li><strong>Valid Dict Keys:</strong> <code>int</code>, <code>float</code>, <code>str</code>, <code>(1, 2)</code>. <strong>Invalid Keys:</strong> <code>[1, 2]</code>, <code>{1: 2}</code>, <code>(1, [2])</code>.</li>
              <li><strong><code>sorted(tuple_var)</code>:</strong> Always returns a <code>list</code>, not a <code>tuple</code>!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What are the types of variables a and b in: a = (10) and b = (10,)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both are tuple" },
            { id: "b", text: "a is int and b is tuple" },
            { id: "c", text: "a is tuple and b is int" },
            { id: "d", text: "a is int and b raises SyntaxError" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Parentheses around a single expression (10) act as grouping, giving int; a trailing comma (10,) is required to create a 1-element tuple.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A Python list such as [1, 2] can be used as a key in a Python dictionary.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Dictionary keys must be hashable (immutable). Lists are mutable and unhashable, so using one as a key raises TypeError: unhashable type: 'list'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is printed by:\nd = {'a': 1, 'b': 2}\nd.update({'b': 5, 'c': 3})\nprint(d.get('d', 0), d['b'])",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "None 2" },
            { id: "b", text: "0 5" },
            { id: "c", text: "0 2" },
            { id: "d", text: "KeyError" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "update() overwrites 'b' to 5 and adds 'c': 3. Since 'd' is missing, d.get('d', 0) returns the fallback 0, and d['b'] is 5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid dictionary keys in Python:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "\"roll_101\"" },
            { id: "b", text: "(2026, \"CBSE\")" },
            { id: "c", text: "[2026, \"CBSE\"]" },
            { id: "d", text: "404" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Strings, integers, and tuples containing only immutable elements are hashable and valid dict keys. Lists are mutable and invalid as keys.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does sorted((30, 10, 20)) return in Python?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(10, 20, 30)" },
            { id: "b", text: "[10, 20, 30]" },
            { id: "c", text: "None" },
            { id: "d", text: "TypeError because tuples are immutable" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The built-in sorted() function accepts any iterable (including a tuple) and always returns a new sorted list: [10, 20, 30].",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the output of tuple unpacking in the following Python code?\na, *b, c = (10, 20, 30, 40, 50)\nprint(b)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "[20, 30, 40]" },
            { id: "b", text: "(20, 30, 40)" },
            { id: "c", text: "20" },
            { id: "d", text: "ValueError" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Extended iterable unpacking (*b) collects all middle elements into a Python LIST: a = 10, b = [20, 30, 40], c = 50.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Trace the output of the dictionary code:\nd = {'x': 10, 'y': 20}\nval = d.pop('z', -1)\nprint(val, len(d))",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-1 2" },
            { id: "b", text: "None 2" },
            { id: "c", text: "KeyError" },
            { id: "d", text: "-1 1" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "d.pop('z', -1) safely returns the fallback -1 because 'z' is not in d, leaving d unchanged with 2 keys.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Even though a tuple t = (1, [2, 3]) is immutable, executing t[1].append(4) succeeds without raising an error. Reason (R): Tuple immutability prevents replacing the object references stored inside the tuple, but a mutable object (like a list) referenced inside the tuple can still be mutated in place.",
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
            "t[1] still points to the same list object, whose internal contents changed from [2, 3] to [2, 3, 4].",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In Python 3.7 and later, dictionaries preserve the insertion order of keys.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Starting from Python 3.7, preserving key insertion order is an official language guarantee.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Given d = {'Aman': 85, 'Bina': 92}, select ALL valid statements that are TRUE:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'Aman' in d evaluates to True because membership checks keys." },
            { id: "b", text: "85 in d evaluates to False because 85 is a value, not a key." },
            { id: "c", text: "d.setdefault('Chetan', 78) inserts 'Chetan': 78 and returns 78." },
            { id: "d", text: "d.keys() returns a sorted list of values [85, 92]." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true dictionary behaviours. (d) is false because d.keys() returns a dict_keys view of the keys ('Aman', 'Bina'), not values.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Societal Impact: Cyber Safety, IPR and IT Act",
      description:
        "Unit III, Ch. 10 — Digital footprints, netiquette, cybercrime & malware (phishing, ransomware, trojans), IPR (copyright, patent, trademark, GPL/MIT/CC), e-waste management, and Indian IT Act 2000.",
      htmlContent: `
        <h2>1. Digital Footprints &amp; Netiquette</h2>
        <p>Every online action leaves behind a traceable trail known as a <strong>Digital Footprint</strong>. It exists in two forms:</p>
        <ul>
          <li><strong>Active Digital Footprint:</strong> Data intentionally shared by the user (social media posts, emails, form submissions, online comments).</li>
          <li><strong>Passive Digital Footprint:</strong> Data collected silently without explicit sharing (IP address, browser cookies, search history, device location logs).</li>
        </ul>
        <p><strong>Netiquette</strong> (Internet Etiquette) requires respecting privacy, avoiding plagiarism, verifying news before forwarding, avoiding ALL-CAPS shouting, and refusing to participate in cyberbullying or trolling.</p>

        <h2>2. Cyber Threats, Malware &amp; Cyber Safety</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Major Malware &amp; Social Engineering Threats</span>
          <ul>
            <li><strong>Phishing:</strong> Deceptive emails/SMS masquerading as banks or trusted portals to steal passwords, OTPs, or card numbers.</li>
            <li><strong>Trojan Horse:</strong> Malicious code disguised inside legitimate-looking software (does not self-replicate like a Worm).</li>
            <li><strong>Ransomware:</strong> Encrypts victim files and demands cryptocurrency payment for the decryption key.</li>
            <li><strong>Spyware / Keylogger:</strong> Secretly records keystrokes and browsing habits for data theft.</li>
            <li><strong>Eavesdropping &amp; Identity Theft:</strong> Intercepting unencrypted network traffic or impersonating another person's Aadhaar/banking credentials.</li>
          </ul>
        </div>
        <p><strong>Defensive Measures:</strong> Use strong unique passwords + Two-Factor Authentication (2FA), verify <code>HTTPS</code> padlock &amp; exact domain spelling, keep OS/antivirus patched, and configure firewalls.</p>

        <h2>3. Intellectual Property Rights (IPR) &amp; Licensing</h2>
        <table>
          <thead>
            <tr>
              <th>IPR / License Type</th>
              <th>What It Protects / Grants</th>
              <th>Key Example / Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Copyright</strong></td>
              <td>Original literary, musical, artistic works &amp; software code</td>
              <td>Automatic upon creation; lasts creator's life + 60 years in India</td>
            </tr>
            <tr>
              <td><strong>Patent</strong></td>
              <td>Novel, non-obvious technical inventions &amp; processes</td>
              <td>Granted for 20 years; requires formal filing</td>
            </tr>
            <tr>
              <td><strong>Trademark</strong></td>
              <td>Distinctive brand names, logos, taglines</td>
              <td>Identified by <code>&trade;</code> or <code>&reg;</code></td>
            </tr>
            <tr>
              <td><strong>GPL (GNU General Public License)</strong></td>
              <td><em>Copyleft</em> FOSS license</td>
              <td>Derivative works MUST also be released open-source under GPL</td>
            </tr>
            <tr>
              <td><strong>MIT / Apache 2.0</strong></td>
              <td><em>Permissive</em> FOSS license</td>
              <td>Allows proprietary commercial reuse if copyright notice is kept</td>
            </tr>
            <tr>
              <td><strong>Creative Commons (CC)</strong></td>
              <td>Standardised public sharing for content/education</td>
              <td>Modular tags: <code>BY</code> (credit), <code>NC</code> (non-commercial), <code>SA</code> (share-alike), <code>ND</code> (no derivatives)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. E-Waste Management &amp; Indian IT Act 2000</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Environmental &amp; Legal Frameworks</span>
          <ul>
            <li><strong>E-Waste Hazards:</strong> Discarded electronics leach toxic <em>lead</em>, <em>mercury</em>, <em>cadmium</em>, and <em>beryllium</em> into soil and groundwater. Follow the <strong>3Rs (Reduce, Reuse, Recycle)</strong> via certified recyclers under India's E-Waste Management Rules.</li>
            <li><strong>Information Technology Act, 2000 (Amended 2008):</strong> India's primary cyber law governing electronic records, digital signatures, and cybercrimes:
              <ul>
                <li><strong>Section 43 &amp; 66:</strong> Unauthorised access, data theft, or spreading viruses/contaminants.</li>
                <li><strong>Section 66C:</strong> Identity theft (fraudulent use of password or digital signature).</li>
                <li><strong>Section 66D:</strong> Cheating by personation using computer resources (phishing scams).</li>
              </ul>
            </li>
          </ul>
        </div>

        <h2>5. Case Analysis &amp; Exam Traps</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Distinguishing Plagiarism vs Copyright Infringement</span>
          <p><strong>Case:</strong> A student copies a CC-BY research article word-for-word into a project report without citing the author. Which violations occurred?</p>
          <p><strong>Analysis:</strong> Submitting another's work as one's own without attribution is <strong>Plagiarism</strong> (an academic/ethical offence) AND violates the <code>BY</code> (Attribution) condition of Creative Commons, constituting <strong>Copyright Infringement</strong>.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Misconceptions</span>
          <ul>
            <li><strong>Freeware &ne; Open Source:</strong> Freeware (e.g., proprietary free PDF viewers) costs zero money but keeps source code closed; FOSS grants freedom to inspect and modify source code.</li>
            <li><strong>Incognito Mode &ne; Anonymity:</strong> Private browsing stops local history storage, NOT ISP, employer, or website tracking!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Societal Impact — Cyber Laws, Licenses & E-Waste Quick Sheet",
          description: "Summary of IT Act sections, CC/FOSS licenses, and digital safety terms.",
          htmlContent: `
            <h2>Societal Impact — Exam Quick Sheet</h2>
            <ul>
              <li><strong>Virus vs Worm vs Trojan:</strong> Virus attaches to host file; Worm self-replicates over networks independently; Trojan disguises as useful software.</li>
              <li><strong>Copyleft vs Permissive:</strong> GPL = Copyleft (derivatives must stay open); MIT/BSD = Permissive.</li>
              <li><strong>IT Act 2000:</strong> Sec 66C = Identity Theft; Sec 66D = Cheating by Personation; Sec 66F = Cyber Terrorism.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which type of digital footprint is generated when websites silently log your IP address, device type, and browsing cookies without you actively posting anything?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Active digital footprint" },
            { id: "b", text: "Passive digital footprint" },
            { id: "c", text: "Biometric footprint" },
            { id: "d", text: "Copyleft footprint" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Passive digital footprints are data trails collected automatically without intentional user submission, such as IP logs and tracking cookies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under the GNU General Public License (GPL), derivative software modified from GPL code must also be distributed as open-source under GPL terms.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. GPL is a copyleft license requiring any distributed derivative work to carry the same open-source freedoms and license terms.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which section of India's Information Technology Act, 2000 specifically penalises Identity Theft (dishonest use of another person's electronic signature or password)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Section 66C" },
            { id: "b", text: "Section 80G" },
            { id: "c", text: "Section 144" },
            { id: "d", text: "Section 302" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Section 66C of the IT Act, 2000 (amended 2008) addresses punishment for identity theft.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL toxic heavy metals commonly found in improperly dumped e-waste that contaminate soil and groundwater:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Lead" },
            { id: "b", text: "Mercury" },
            { id: "c", text: "Cadmium" },
            { id: "d", text: "Nitrogen gas" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Lead (solder/CRTs), mercury (switches/lamps), and cadmium (batteries/semiconductors) are hazardous e-waste toxins; nitrogen gas is an inert atmospheric gas.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An attacker sends an email pretending to be your bank asking you to click a fake link and enter your netbanking password. What is this attack called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ransomware" },
            { id: "b", text: "Phishing" },
            { id: "c", text: "Defragmentation" },
            { id: "d", text: "Open-source forking" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Phishing uses fraudulent lookalike messages and spoofed websites to trick victims into divulging sensitive credentials.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of malicious software disguises itself as legitimate useful software (such as a free game or PDF viewer) to trick a user into installing it, opening a hidden backdoor without self-replicating across files?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Trojan Horse" },
            { id: "b", text: "Worm" },
            { id: "c", text: "Ransomware" },
            { id: "d", text: "Adware" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "A Trojan masks itself as harmless software to gain entry without self-replicating (unlike viruses and worms). Ransomware encrypts user data for extortion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under Intellectual Property Rights (IPR), which legal protection covers new, non-obvious, industrially useful inventions (such as a novel medical device), and which protects original literary/software code expression?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Patent for inventions; Copyright for software code and literary works" },
            { id: "b", text: "Copyright for inventions; Trademark for software code" },
            { id: "c", text: "Trademark for inventions; Patent for literary works" },
            { id: "d", text: "Trade secret for both patents and public books" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Patents protect technical inventions (typically 20 years); Copyright protects original expression (source code, books, music); Trademarks protect brand names, logos, and slogans.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Sending unsolicited abusive messages, morphing photos, or repeatedly harassing a minor on social media is a punishable cybercrime under India's IT Act. Reason (R): Cyberbullying and publishing sexually explicit or privacy-violating content carry strict legal penalties under Sections 66E and 67 of the IT Act, 2000.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Section 66E penalises violation of privacy (capturing/publishing private images without consent) and Section 67 penalises publishing obscene electronic material.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Using HTTPS (Hypertext Transfer Protocol Secure) encrypts communication between your browser and a website using TLS/SSL, preventing passive eavesdroppers on public Wi-Fi from reading passwords in plain text.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. HTTPS encrypts data in transit and verifies server identity via digital certificates.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL responsible practices for managing Electronic Waste (E-waste) and ensuring Digital Accessibility:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Donating or refurbishing working older computers for schools (Reuse)" },
            { id: "b", text: "Handing obsolete hardware to certified e-waste recyclers instead of burning or dumping in landfills (Recycle)" },
            { id: "c", text: "Providing alt-text, keyboard navigation, and screen-reader support for visually impaired learners" },
            { id: "d", text: "Incinerating old circuit boards in open pits to recover copper quickly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) follow sustainable e-waste 3Rs and inclusive accessibility guidelines. Open burning of circuit boards releases toxic dioxins, lead, and mercury fumes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS11_PHYSICAL_EDUCATION: SeedSubjectSpec = {
  name: "Physical Education",
  description:
    "CBSE Class 11 Physical Education (Code 048, 2026–27) — Complete curriculum covering Changing Trends & Khelo India, Olympism, Ashtanga Yoga & Shatkarma, Adaptive PE for CWSN, Physical Fitness & Wellness, Test & Measurement (BMI/WHR/Somatotypes), Anatomy & Physiology, Kinesiology & Biomechanics, Sports Psychology, and Sports Training & Anti-Doping.",
  books: [
    {
      title: "Class 11 Physical Education (Code 048) — Complete Theory, Kinesiology & Yoga Handbook",
      author: "EduPulse Physical Education Faculty",
      publisher: "EduPulse CBSE Senior Secondary Series",
      language: "English",
      description:
        "Downloadable CBSE Class 11 Physical Education study handbook containing Khelo India/Fit India milestones, Olympic Charter values, Patanjali's 8 limbs of Yoga, CWSN disability sports, BMI/WHR/Sheldon Somatotype formulas, anatomical planes & axes, Thorndike's laws of learning, and WADA anti-doping rules.",
      fileName: "class11-physical-education-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit I - V: Foundations, Olympism, Yoga, CWSN & Fitness (Ch. 1 - 5)",
          lines: [
            "1. Changing Trends: Khelo India (2018, Rs. 5 lakh/yr scholarship x 8 yrs), Fit India Movement (29 Aug 2019), Wearable tech (smartwatches, GPS trackers, Hawk-Eye VAR).",
            "   Careers: Teaching (B.P.Ed/M.P.Ed), Coaching (NIS Diploma), Sports Journalism, Sports Physiotherapy, Sports Management.",
            "2. Olympism: Ancient (776 BCE Olympia) vs Modern (1896 Athens, Pierre de Coubertin). Motto (2021): Citius, Altius, Fortius - Communiter. 5 Interlocking Rings (5 continents). Values: Excellence, Friendship, Respect. IOC (Lausanne, 1894); IOA (1927, Sir Dorabji Tata).",
            "3. Yoga: Patanjali Ashtanga Yoga = Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana, Dhyana, Samadhi. Shatkarma = Neti, Dhauti, Basti, Nauli, Trataka, Kapalbhati.",
            "4. CWSN: Adaptive Physical Education & Inclusion. Games: Paralympics (physical/visual/intellectual impairments), Special Olympics (intellectual disability), Deaflympics (hearing impairment >= 55 dB).",
            "5. Fitness & Wellness: 5 Health-related (Cardiovascular Endurance, Muscular Strength, Muscular Endurance, Flexibility, Body Composition); 6 Skill-related (Agility, Balance, Coordination, Power, Reaction Time, Speed).",
          ],
        },
        {
          heading: "Unit VI - X: Measurement, Anatomy, Biomechanics, Psychology & Training (Ch. 6 - 10)",
          lines: [
            "6. Test & Measurement: BMI = Weight(kg) / Height(m)^2 (Normal: 18.5-24.9). WHR = Waist / Hip (High risk: Men > 0.90, Women > 0.85). Sheldon Somatotypes: Endomorph (round), Mesomorph (muscular), Ectomorph (lean).",
            "7. Anatomy & Physiology: 206 bones (Axial 80 + Appendicular 126). Joints: Fibrous (fixed), Cartilaginous (slightly movable), Synovial (freely movable: Hinge, Ball & Socket, Pivot). Heart: 4 chambers; Stroke Volume x Heart Rate = Cardiac Output (~5 L/min rest); Tidal Volume ~500 mL.",
            "8. Kinesiology & Biomechanics: Sagittal Plane <-> Frontal/Mediolateral Axis (Flexion/Extension); Frontal Plane <-> Sagittal Axis (Abduction/Adduction); Transverse Plane <-> Vertical Axis (Rotation).",
            "9. Psychology & Sports: Adolescence (13-19 yrs) growth & emotional challenges. Thorndike's Laws: Readiness, Exercise, Effect. Team Cohesion (Task vs Social).",
            "10. Training & Doping: Overload, Specificity, Progression, Reversibility. Warm-up (raises muscle temp) & Limbering Down (removes lactic acid). WADA (1999) / NADA (2005); banned: Anabolic Steroids, Stimulants, EPO, Beta-blockers, Diuretics.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Physical Education — Unit I to V: Foundations, Olympism, Yoga & Fitness",
      description:
        "CBSE Code 048 assessment covering Changing Trends & Khelo India, Olympism Value Education, Ashtanga Yoga, CWSN Adaptive Sports, and Physical Fitness & Wellness.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Changing Trends and Career in Physical Education",
        "Olympism Value Education",
        "Yoga: Ashtanga Yoga and Pranayama",
        "Physical Education and Sports for CWSN",
        "Physical Fitness, Wellness and Lifestyle",
      ],
    },
    {
      title: "Class 11 Physical Education — Unit VI to X: Measurement, Anatomy, Biomechanics & Training",
      description:
        "CBSE Code 048 assessment covering BMI/WHR/Somatotypes, Skeletal/Cardiorespiratory Anatomy, Planes & Axes, Sports Psychology, and Training & Anti-Doping.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Test, Measurement and Evaluation in Sports",
        "Fundamentals of Anatomy and Physiology in Sports",
        "Fundamentals of Kinesiology and Biomechanics in Sports",
        "Psychology and Sports",
        "Training and Doping in Sports",
      ],
    },
  ],
  chapters: [
    {
      title: "Changing Trends and Career in Physical Education",
      description:
        "Unit I, Ch. 1 — Meaning & objectives of Physical Education, wearable sports technology, Khelo India & Fit India programmes, and modern sports career avenues.",
      htmlContent: `
        <h2>1. Concept, Aims &amp; Objectives of Physical Education</h2>
        <p>Physical Education is not merely "physical training" or drill; it is an integral part of total education that uses planned physical activities to promote the holistic development of an individual. According to J.B. Nash and C.A. Bucher, its primary aim is the <strong>wholesome development of human personality</strong> across four core objectives:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Pillars (Objectives) of Physical Education</span>
          <ul>
            <li><strong>Physical / Organic Development:</strong> Strengthens muscular, skeletal, cardiovascular, and respiratory systems, improving stamina and immunity.</li>
            <li><strong>Mental / Cognitive Development:</strong> Sharpens tactical decision-making, spatial awareness, rule comprehension, and concentration under pressure.</li>
            <li><strong>Social Development:</strong> Cultivates teamwork, leadership, cooperation, sportsmanship, and respect for rules across diverse peers.</li>
            <li><strong>Emotional Development:</strong> Teaches control over anger, anxiety, fear, and over-excitement during victory and defeat.</li>
          </ul>
        </div>

        <h2>2. Technological Transformation in Playing Surfaces &amp; Gear</h2>
        <p>Modern sports performance and injury prevention have been revolutionised by sports engineering:</p>
        <ul>
          <li><strong>Playing Surfaces:</strong> Synthetic polyurethane athletics tracks (all-weather shock absorption), FIFA-certified artificial turf (FieldTurf) for football/hockey, and cushioned acrylic/wooden indoor courts reduce joint stress and ensure uniform ball bounce.</li>
          <li><strong>Wearable Gear &amp; Officiating Tech:</strong> GPS vests track sprint distance and workload; optical heart-rate smartwatches monitor recovery; moisture-wicking compression fabrics regulate core temperature; and <strong>Hawk-Eye, VAR (Video Assistant Referee), and RFID timing chips</strong> eliminate human officiating errors.</li>
        </ul>

        <h2>3. National Initiatives: Khelo India &amp; Fit India Movement</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Flagship Government of India Programmes</span>
          <ul>
            <li><strong>Khelo India Programme (Launched 2018):</strong> Revived grassroots sports culture across 12 verticals (Talent Search, Community Coaching, Khelo India Youth/University Games). Selected top 1,000 young athletes receive an annual scholarship of <span class="note-formula">&#8377;5,00,000 per year for 8 years</span>.</li>
            <li><strong>Fit India Movement (Launched 29 August 2019 — National Sports Day):</strong> Nationwide behavioural campaign encouraging citizens to include daily physical activity, Fit India School Week, and fitness assessments.</li>
          </ul>
        </div>

        <h2>4. Emerging Career Pathways in Physical Education</h2>
        <table>
          <thead>
            <tr>
              <th>Career Domain</th>
              <th>Key Qualifications Required</th>
              <th>Core Professional Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Teaching (School / College)</strong></td>
              <td>B.P.Ed (School), M.P.Ed + NET/Ph.D (University)</td>
              <td>Conducts PE curriculum, intramurals, and physical fitness testing</td>
            </tr>
            <tr>
              <td><strong>Sports Coaching</strong></td>
              <td>NSNIS Patiala Diploma / Federation License</td>
              <td>Designs periodised skill, tactical, and conditioning plans for teams</td>
            </tr>
            <tr>
              <td><strong>Health &amp; Fitness Industry</strong></td>
              <td>Certified Personal Trainer, Yoga Instructor</td>
              <td>Gym conditioning, weight management, corporate wellness coaching</td>
            </tr>
            <tr>
              <td><strong>Sports Administration &amp; Management</strong></td>
              <td>MBA / PG Diploma in Sports Management</td>
              <td>Event operations, league marketing, stadium &amp; franchise management</td>
            </tr>
            <tr>
              <td><strong>Sports Media &amp; Journalism</strong></td>
              <td>Journalism degree + Sports domain expertise</td>
              <td>Live commentary, match analytics, sports photography &amp; broadcasting</td>
            </tr>
          </tbody>
        </table>

        <h2>5. Case Analysis &amp; Exam Traps</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Choosing a Qualification Pathway</span>
          <p><strong>Case:</strong> Aarav completed his graduation and wants to become a TGT/PGT Physical Education teacher in a CBSE senior secondary school, while his friend Meera wants to coach state-level badminton athletes at SAI centres. Which credentials should each pursue?</p>
          <p><strong>Solution:</strong> Aarav should pursue <strong>B.P.Ed</strong> (for TGT) followed by <strong>M.P.Ed</strong> (for PGT Senior Secondary). Meera should complete the <strong>NSNIS (Netaji Subhas National Institute of Sports, Patiala) Coaching Diploma</strong> in Badminton.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">CBSE Exam Caution Points</span>
          <ul>
            <li><strong>National Sports Day Date:</strong> <strong>29 August</strong> (birth anniversary of hockey legend Major Dhyan Chand), the exact launch date of Fit India Movement (2019).</li>
            <li><strong>Physical Education &ne; Sports Only:</strong> PE focuses on total developmental education for <em>all</em> students, whereas competitive sports focus primarily on elite performance and winning.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Changing Trends & Careers — Milestones & Career Matrix",
          description: "Quick revision of Khelo India, Fit India, wearable tech, and degrees.",
          htmlContent: `
            <h2>Unit I — Quick Revision Sheet</h2>
            <ul>
              <li><strong>Khelo India (2018):</strong> <span class="note-formula">&#8377;5 lakh/year &times; 8 years</span> talent scholarship; 12 verticals.</li>
              <li><strong>Fit India Movement:</strong> Launched <strong>29 August 2019</strong> by PM Narendra Modi.</li>
              <li><strong>Key Degrees:</strong> B.P.E.S (3-yr UG), B.P.Ed (2-yr after graduation), M.P.Ed (2-yr PG), NIS Diploma (Coaching).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "On which significant date was the Fit India Movement launched by the Government of India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "21 June 2015 (International Yoga Day)" },
            { id: "b", text: "29 August 2019 (National Sports Day)" },
            { id: "c", text: "26 January 2018 (Republic Day)" },
            { id: "d", text: "15 August 2020 (Independence Day)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The Fit India Movement was launched on 29 August 2019 (National Sports Day, commemorating Major Dhyan Chand).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under the Khelo India talent development scheme, selected young athletes receive financial assistance of Rs. 5 lakh per annum for 8 consecutive years.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Khelo India awards Rs. 5,00,000 per year for 8 years to 1,000 identified talented athletes across priority sports.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which premier Indian institute in Patiala is globally recognised for awarding specialised sports coaching diplomas (NSNIS)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "LNIPE Gwalior" },
            { id: "b", text: "Netaji Subhas National Institute of Sports (NSNIS)" },
            { id: "c", text: "IGIPESS Delhi" },
            { id: "d", text: "NADA New Delhi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Netaji Subhas National Institute of Sports (NSNIS), Patiala serves as the academic wing of SAI for specialised sports coaching diplomas.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL benefits of modern synthetic athletic tracks and wearable sensors in sports:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Shock absorption reducing repetitive joint impact injuries" },
            { id: "b", text: "Real-time heart rate, sprint distance, and workload tracking" },
            { id: "c", text: "All-weather usability compared to muddy natural tracks" },
            { id: "d", text: "Complete elimination of warm-up requirements before sprinting" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Synthetic tracks provide shock absorption and all-weather drainage, while wearables monitor workload. Athletes still strictly require warm-ups to prevent muscle strains.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which objective of Physical Education primarily addresses anger control, overcoming performance anxiety, and grace in victory or defeat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Organic development" },
            { id: "b", text: "Emotional development" },
            { id: "c", text: "Neuromuscular coordination" },
            { id: "d", text: "Financial management" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Emotional development trains athletes to regulate fear, anger, stress, and euphoria during competition.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which landmark 2020 initiative by the Government of India focuses on transforming school education by making Physical Education, sports, and experiential learning integral parts of the holistic curriculum?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "National Education Policy (NEP) 2020" },
            { id: "b", text: "Rajkumari Amrit Kaur Coaching Scheme" },
            { id: "c", text: "All India Council of Sports (1954)" },
            { id: "d", text: "Operation Blackboard" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "NEP 2020 removes rigid separation between curricular and co-curricular activities, placing sports-integrated learning alongside academics.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which modern technological innovation uses embedded GPS/accelerometer pods and optical cameras to measure a footballer's sprint velocity, total distance covered, and heart-rate zones in real time?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wearable performance tracking sensors & GPS vests" },
            { id: "b", text: "Hawk-Eye line-call system only" },
            { id: "c", text: "Photo-finish slit camera" },
            { id: "d", text: "Polyester compression socks" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Wearable GPS/IMU vests capture workload, sprint speed, acceleration, and physiological stress metrics during matches and training.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Careers in Physical Education today extend far beyond school teaching into sports journalism, biomechanics, sports psychology, and sports management. Reason (R): Rapid growth of professional leagues, sports broadcasting, and fitness entrepreneurship has created specialised allied career pathways.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Modern sports ecosystems require trained media commentators, physiotherapists, data analysts, facility managers, and conditioning specialists.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Video Assistant Referee (VAR) in football and Decision Review System (DRS) in cricket both aim to minimise human officiating errors using multi-angle slow-motion replays and ball-tracking technology.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Both VAR and DRS combine high-speed cameras and tracking algorithms (such as Hawk-Eye and UltraEdge) to ensure fairer officiating.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL key objectives of Physical Education recognised in CBSE Class 11 curriculum:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Physical and organic development (cardiovascular endurance, muscular strength)" },
            { id: "b", text: "Neuro-muscular coordination (faster, smoother reaction and motor control)" },
            { id: "c", text: "Social and mental/cognitive development (teamwork, tactical awareness, sportsmanship)" },
            { id: "d", text: "Encouraging complete avoidance of competitive rules and discipline" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Physical Education fosters physical, mental, social, emotional, and neuro-muscular development along with respect for rules and fair play.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Olympism Value Education",
      description:
        "Unit II, Ch. 2 — Ancient vs Modern Olympic Games, Olympic Symbols (Motto, Rings, Flag, Flame, Oath), Core Values (Excellence, Friendship, Respect), and IOC/IOA governance.",
      htmlContent: `
        <h2>1. Evolution: Ancient vs Modern Olympic Games</h2>
        <p>The <strong>Olympic Movement</strong> unites sport, culture, and education to build a peaceful world. While the <strong>Ancient Olympics</strong> began in <span class="note-formula">776 BCE</span> at Olympia, Greece in honour of Zeus (and were banned in 394 CE by Emperor Theodosius I), the <strong>Modern Olympic Games</strong> were revived in <span class="note-formula">1896 CE</span> in Athens by French educator <strong>Baron Pierre de Coubertin</strong>.</p>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Ancient Olympics (776 BCE – 394 CE)</th>
              <th>Modern Olympics (1896 – Present)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Venue</strong></td>
              <td>Always held at Olympia, Greece</td>
              <td>Rotates across global host cities every 4 years</td>
            </tr>
            <tr>
              <td><strong>Eligibility</strong></td>
              <td>Only free-born Greek men (women barred)</td>
              <td>Open to eligible male &amp; female athletes worldwide</td>
            </tr>
            <tr>
              <td><strong>Truce / Purpose</strong></td>
              <td><em>Ekecheiria</em> (Sacred Truce) &amp; religious festival</td>
              <td>Global peace, universal inclusion &amp; sporting excellence</td>
            </tr>
            <tr>
              <td><strong>Awards</strong></td>
              <td>Olive leaf wreath (<em>Kotinos</em>) &amp; civic honour</td>
              <td>Gold, Silver, and Bronze medals + Olympic diploma</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Olympic Symbols: Rings, Flag, Motto, Flame &amp; Oath</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Official Olympic Identity &amp; Updated 2021 Motto</span>
          <ul>
            <li><strong>Olympic Rings (Designed 1913 by Coubertin):</strong> Five interlocking rings on a white background representing the union of the five inhabited continents (Africa, Americas, Asia, Europe, Oceania). Colours left-to-right: <strong>Blue, Yellow, Black, Green, Red</strong> (at least one colour appears in every national flag).</li>
            <li><strong>Olympic Motto:</strong> Originally Latin <em>"Citius, Altius, Fortius"</em> (Faster, Higher, Stronger). In July 2021 (Tokyo), the IOC added <strong>"Communiter" (Together)</strong>: <span class="note-formula">Citius, Altius, Fortius &ndash; Communiter</span>.</li>
            <li><strong>Olympic Flame &amp; Torch Relay:</strong> Lit from the Sun's rays via a parabolic mirror at Olympia, Greece, symbolising purity, endeavour, and peace across nations.</li>
            <li><strong>Olympic Creed:</strong> "The most important thing in the Olympic Games is not to win but to take part, just as the most important thing in life is not the triumph but the struggle."</li>
          </ul>
        </div>

        <h2>3. Olympism Core Values &amp; Governance (IOC &amp; IOA)</h2>
        <p><strong>Olympism</strong> is a philosophy of life balancing body, will, and mind through three core values:</p>
        <ol>
          <li><strong>Excellence:</strong> Giving one's best on the field and in life, focusing on progress over mere victory.</li>
          <li><strong>Friendship:</strong> Using sport to build mutual understanding across cultures, borders, and differences.</li>
          <li><strong>Respect:</strong> Respecting oneself, one's body (fair play, anti-doping), opponents, officials, and the environment.</li>
        </ol>
        <div class="note-box note-box-violet">
          <span class="note-box-title">IOC vs IOA Governance Structure</span>
          <ul>
            <li><strong>International Olympic Committee (IOC):</strong> Founded on <strong>23 June 1894</strong> in Paris by Coubertin; headquartered in <strong>Lausanne, Switzerland</strong>. Selects host cities, protects the Olympic Charter, and oversees Summer/Winter/Youth Games.</li>
            <li><strong>Indian Olympic Association (IOA):</strong> Founded in <strong>1927</strong> (First President: <strong>Sir Dorabji Tata</strong>; Secretary: Dr. A.G. Noehren); headquartered in New Delhi. Selects and funds Indian contingents for Olympics, Asian Games, and Commonwealth Games.</li>
          </ul>
        </div>

        <h2>4. Solved Case &amp; Exam Traps</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Applying Olympic Values in Real Competition</span>
          <p><strong>Case:</strong> During an inter-state 1500m race, a leading runner accidentally trips, and a rival stops briefly to help her back up before finishing the race together. Which Olympic values are demonstrated?</p>
          <p><strong>Solution:</strong> Helping a fallen competitor demonstrates <strong>Friendship</strong> and <strong>Respect</strong> (fair play above win-at-all-costs), while completing the race wholeheartedly upholds <strong>Excellence</strong>.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Frequency Exam Traps</span>
          <ul>
            <li><strong>Ring Colour Mapping Myth:</strong> Individual ring colours do NOT correspond to specific continents! Together, the five rings represent the five continents, and the six colours (including white background) reflect all nations.</li>
            <li><strong>IOC Founding vs First Modern Games:</strong> IOC was founded in <strong>1894</strong>; the first Modern Olympic Games took place two years later in <strong>1896</strong> (Athens).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Olympism Value Education — Dates, Motto & Bodies Quick Sheet",
          description: "Key Olympic dates, ring colours, motto update, and IOC/IOA facts.",
          htmlContent: `
            <h2>Olympism — Quick Revision Sheet</h2>
            <ul>
              <li><strong>Key Dates:</strong> Ancient 776 BCE; IOC founded 23 June 1894 (Olympic Day); Modern Games 1896 Athens; Flag debuted 1920 Antwerp; IOA founded 1927.</li>
              <li><strong>5 Ring Colours:</strong> Blue, Yellow, Black, Green, Red (on White flag).</li>
              <li><strong>2021 Updated Motto:</strong> <em>Citius, Altius, Fortius &ndash; Communiter</em> (Faster, Higher, Stronger &ndash; Together).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which Latin word was officially added to the Olympic Motto in 2021 to emphasise solidarity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Victoria (Victory)" },
            { id: "b", text: "Communiter (Together)" },
            { id: "c", text: "Pax (Peace)" },
            { id: "d", text: "Aeternum (Forever)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "In July 2021, the IOC updated the Olympic Motto from 'Citius, Altius, Fortius' to 'Citius, Altius, Fortius - Communiter' (Faster, Higher, Stronger - Together).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Each of the five coloured Olympic rings is officially assigned to represent one specific continent (e.g., Yellow exclusively for Asia).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. According to the Olympic Charter, the five interlocking rings represent the union of the five continents collectively, without assigning specific colours to individual continents.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who served as the first President of the Indian Olympic Association (IOA) when it was established in 1927?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Baron Pierre de Coubertin" },
            { id: "b", text: "Sir Dorabji Tata" },
            { id: "c", text: "Major Dhyan Chand" },
            { id: "d", text: "Maharaja Bhupinder Singh" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sir Dorabji Tata was the founding President of the Indian Olympic Association (IOA) established in 1927, with Dr. A.G. Noehren as Secretary.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL three official Core Values of Olympism defined in the Olympic Charter:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Excellence" },
            { id: "b", text: "Friendship" },
            { id: "c", text: "Respect" },
            { id: "d", text: "Commercialisation" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The three core values of Olympism are Excellence, Friendship, and Respect.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where is the permanent headquarters of the International Olympic Committee (IOC) located?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Athens, Greece" },
            { id: "b", text: "Paris, France" },
            { id: "c", text: "Lausanne, Switzerland" },
            { id: "d", text: "Geneva, Switzerland" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Although founded in Paris in 1894, the IOC headquarters is permanently located in Lausanne, Switzerland.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which year and city were the FIRST Modern Olympic Games held, revived largely through the efforts of Baron Pierre de Coubertin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1896 in Athens, Greece" },
            { id: "b", text: "1900 in Paris, France" },
            { id: "c", text: "1894 in Lausanne, Switzerland" },
            { id: "d", text: "776 BCE in Olympia" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The IOC was formed in 1894 in Paris, and the first Modern Summer Olympic Games opened in Athens in April 1896.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Olympic Educational Value emphasizes doing your personal best on the field and in daily life, rather than winning at all costs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pursuit of Excellence" },
            { id: "b", text: "Joy of Effort" },
            { id: "c", text: "Fair Play" },
            { id: "d", text: "Respect for Others" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The five Olympic Educational Values are Joy of Effort, Fair Play, Respect for Others, Pursuit of Excellence, and Balance between Body, Will and Mind. Pursuit of Excellence encourages giving one's best.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The Olympic Flame is lit at Olympia (Greece) using a parabolic mirror concentrating sunlight and carried by relay to the host stadium. Reason (R): The flame symbolizes purity, continuity between ancient and modern Games, and the light of spirit and friendship.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The Olympic torch relay connects the ancient Greek sanctuary of Olympia with the modern host city.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In the Ancient Olympic Games (776 BCE), athletes from all Greek city-states paused wars under a sacred truce (Ekecheiria) to compete.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The Olympic Truce (Ekecheiria) guaranteed safe passage for athletes, spectators, and pilgrims traveling to and from Olympia.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding the Olympic Symbol (five interlocking rings) and Indian Olympic participation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The five rings (blue, yellow, black, green, red) on a white background represent the union of the five inhabited continents." },
            { id: "b", text: "Every national flag in the world at the time of design (1913) contained at least one of these six colours." },
            { id: "c", text: "Norman Pritchard won two silver medals for India in athletics at the 1900 Paris Olympics, and India won its first hockey gold in 1928." },
            { id: "d", text: "The Indian Olympic Association (IOA) conducts only Winter Olympic selection and is unrelated to Summer Olympics." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are accurate historical facts. (d) is false because the IOA is India's National Olympic Committee governing participation in Summer Olympics, Winter Olympics, Asian Games, and Commonwealth Games.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Yoga: Ashtanga Yoga and Pranayama",
      description:
        "Unit III, Ch. 3 — Meaning & importance of Yoga, Maharishi Patanjali's Eight Limbs (Ashtanga Yoga), Shatkarma yogic cleansing kriyas, Pranayama techniques, and Yoga Nidra.",
      htmlContent: `
        <h2>1. Meaning &amp; Importance of Yoga</h2>
        <p>Derived from the Sanskrit root <em>"Yuj"</em> (meaning to join, yoke, or unite), <strong>Yoga</strong> is the scientific discipline uniting individual consciousness with universal harmony, balancing body, breath, and mind. <strong>International Yoga Day</strong> is celebrated globally every year on <strong>21 June</strong> (recognised by the UN in 2014/2015). Yoga reduces stress hormones, improves joint flexibility, regulates blood pressure, and strengthens respiratory efficiency.</p>

        <h2>2. Maharishi Patanjali's Ashtanga Yoga (Eight Limbs)</h2>
        <p>In the <em>Yoga Sutras</em>, Maharishi Patanjali organised Yoga into eight progressive limbs (<strong>Ashtanga Yoga</strong>): the first five are <em>Bahiranga</em> (external disciplines) and the last three are <em>Antaranga</em> (internal meditative disciplines):</p>
        <table>
          <thead>
            <tr>
              <th>Limb (Order)</th>
              <th>Sanskrit Term</th>
              <th>Core Meaning &amp; Practical Components</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Social Ethics</td>
              <td><strong>Yama</strong></td>
              <td>5 restraints: <em>Ahimsa</em> (non-violence), <em>Satya</em> (truth), <em>Asteya</em> (non-stealing), <em>Brahmacharya</em>, <em>Aparigraha</em> (non-possessiveness)</td>
            </tr>
            <tr>
              <td>2. Personal Discipline</td>
              <td><strong>Niyama</strong></td>
              <td>5 observances: <em>Saucha</em> (purity), <em>Santosha</em> (contentment), <em>Tapas</em> (austerity), <em>Svadhyaya</em> (self-study), <em>Ishvara Pranidhana</em></td>
            </tr>
            <tr>
              <td>3. Physical Posture</td>
              <td><strong>Asana</strong></td>
              <td><em>Sthira Sukham Asanam</em> — steady, comfortable posture preparing the body for meditation</td>
            </tr>
            <tr>
              <td>4. Breath Regulation</td>
              <td><strong>Pranayama</strong></td>
              <td>Control of <em>Prana</em> via <strong>Puraka</strong> (inhalation), <strong>Kumbhaka</strong> (retention), and <strong>Rechaka</strong> (exhalation)</td>
            </tr>
            <tr>
              <td>5. Sensory Withdrawal</td>
              <td><strong>Pratyahara</strong></td>
              <td>Drawing the five senses inward away from external distractions</td>
            </tr>
            <tr>
              <td>6. Concentration</td>
              <td><strong>Dharana</strong></td>
              <td>Fixing steady attention on a single object, mantra, or breath point</td>
            </tr>
            <tr>
              <td>7. Meditation</td>
              <td><strong>Dhyana</strong></td>
              <td>Unbroken, effortless flow of awareness toward the object of focus</td>
            </tr>
            <tr>
              <td>8. Absorption</td>
              <td><strong>Samadhi</strong></td>
              <td>State of complete meditative absorption and inner stillness</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Shatkarma (Six Yogic Cleansing Kriyas) &amp; Pranayama</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Six Shatkarmas (Hatha Yoga Pradipika)</span>
          <ol>
            <li><strong>Neti:</strong> Nasal passage cleansing using warm saline water (<em>Jala Neti</em>) or waxed cotton thread (<em>Sutra Neti</em>).</li>
            <li><strong>Dhauti:</strong> Cleansing of upper digestive tract/stomach (<em>Vamana/Vastra Dhauti</em>).</li>
            <li><strong>Basti:</strong> Yogic colon/lower intestinal cleansing.</li>
            <li><strong>Nauli:</strong> Abdominal muscle isolation and churning to massage visceral organs.</li>
            <li><strong>Trataka:</strong> Steady unblinking gazing (e.g., at a candle flame) to sharpen concentration and eye muscles.</li>
            <li><strong>Kapalbhati:</strong> Forceful active exhalations with passive inhalations to clear frontal sinuses ("skull-shining breath").</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Key Pranayama Practices &amp; Yoga Nidra</span>
          <ul>
            <li><strong>Anulom-Vilom (Nadi Shodhana):</strong> Alternate nostril breathing without forceful retention; balances sympathetic &amp; parasympathetic nervous systems.</li>
            <li><strong>Bhramari:</strong> Exhalation accompanied by a gentle humming bee sound; calms anxiety and insomnia.</li>
            <li><strong>Sheetali &amp; Sheetkari:</strong> Cooling pranayamas performed by inhaling through a rolled tongue or clenched teeth.</li>
            <li><strong>Yoga Nidra ("Psychic Sleep"):</strong> Guided systematic relaxation in <em>Shavasana</em> where the body sleeps while awareness stays alert.</li>
          </ul>
        </div>

        <h2>4. Solved Case &amp; Exam Traps</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Prescribing Safe Yogic Practices</span>
          <p><strong>Case:</strong> A Class 11 student experiences severe exam anxiety and difficulty focusing while reading. Suggest two safe practices from Ashtanga Yoga / Shatkarma and explain why.</p>
          <p><strong>Solution:</strong> (1) <strong>Bhramari Pranayama</strong> activates the vagus nerve through gentle humming exhalation, lowering heart rate and anxiety. (2) <strong>Trataka</strong> (steady candle gazing) trains <em>Dharana</em> (single-pointed concentration), directly improving reading focus.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Misconceptions &amp; Safety Traps</span>
          <ul>
            <li><strong>Order of 5th–7th Limbs:</strong> Students often swap <strong>Pratyahara</strong> (5: sensory withdrawal), <strong>Dharana</strong> (6: concentration), and <strong>Dhyana</strong> (7: unbroken meditation). Remember: <em>P &rarr; Dh &rarr; Dy &rarr; S</em>!</li>
            <li><strong>Contraindications:</strong> Forceful <em>Kapalbhati</em> and prolonged <em>Kumbhaka</em> should be avoided by individuals with severe hypertension, hernia, or recent abdominal surgery.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Yoga — Ashtanga Limbs, Pranayama Phases & Shatkarma Sheet",
          description: "Rapid memory aid for Patanjali's 8 limbs, 5 Yamas, 5 Niyamas, and 6 Shatkarmas.",
          htmlContent: `
            <h2>Yoga — Quick Revision Sheet</h2>
            <ul>
              <li><strong>8 Limbs Sequence:</strong> Yama &rarr; Niyama &rarr; Asana &rarr; Pranayama &rarr; Pratyahara &rarr; Dharana &rarr; Dhyana &rarr; Samadhi.</li>
              <li><strong>3 Phases of Pranayama:</strong> <em>Puraka</em> (Inhale), <em>Kumbhaka</em> (Hold), <em>Rechaka</em> (Exhale).</li>
              <li><strong>6 Shatkarmas:</strong> Neti, Dhauti, Basti, Nauli, Trataka, Kapalbhati.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "In Patanjali's Ashtanga Yoga, which limb refers to withdrawing the five senses away from external sensory objects?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dharana" },
            { id: "b", text: "Pratyahara" },
            { id: "c", text: "Niyama" },
            { id: "d", text: "Samadhi" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Pratyahara (the 5th limb) is sensory withdrawal, bridging the external limbs (Yama–Pranayama) and internal meditative limbs (Dharana, Dhyana, Samadhi).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Pranayama terminology, 'Kumbhaka' refers to deep inhalation, while 'Puraka' refers to breath retention.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Puraka is inhalation, Kumbhaka is breath retention (holding), and Rechaka is exhalation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Shatkarma kriya involves steady, unblinking gazing at a fixed point (such as a candle flame) to improve concentration and eye health?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jala Neti" },
            { id: "b", text: "Nauli" },
            { id: "c", text: "Trataka" },
            { id: "d", text: "Basti" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Trataka is the yogic gazing kriya that strengthens ocular muscles and builds Dharana (concentration).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL principles that belong to the five Yamas (social ethical restraints) in Ashtanga Yoga:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ahimsa (Non-violence)" },
            { id: "b", text: "Satya (Truthfulness)" },
            { id: "c", text: "Santosha (Contentment)" },
            { id: "d", text: "Asteya (Non-stealing)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Ahimsa, Satya, Asteya, Brahmacharya, and Aparigraha are the five Yamas. Santosha (contentment) is one of the five Niyamas.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Pranayama technique produces a soothing bee-like humming sound during exhalation to relieve stress and mental agitation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sheetali" },
            { id: "b", text: "Bhramari" },
            { id: "c", text: "Surya Bhedana" },
            { id: "d", text: "Kapalbhati" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Bhramari Pranayama (from 'Bhramara', black bee) uses a resonant humming sound on exhalation to calm the nervous system.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Patanjali's Ashtanga Yoga, which sequence correctly lists the final three internal limbs (Antaranga Yoga) leading to Samadhi?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dharana -> Dhyana -> Samadhi" },
            { id: "b", text: "Pratyahara -> Dharana -> Dhyana" },
            { id: "c", text: "Pranayama -> Dhyana -> Samadhi" },
            { id: "d", text: "Niyama -> Asana -> Dharana" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The 8 limbs are: Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana (concentration), Dhyana (meditation), and Samadhi (blissful absorption).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Shatkarma yogic cleansing technique involves swallowing or drinking lukewarm saline water and inducing controlled vomiting (Vamana Dhauti) to cleanse the upper digestive tract?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dhauti" },
            { id: "b", text: "Neti" },
            { id: "c", text: "Basti" },
            { id: "d", text: "Kapalabhati" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Dhauti cleanses the stomach and oesophagus; Neti cleanses nasal passages; Basti cleanses the colon; Kapalabhati cleanses frontal sinuses.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Sheetali and Sheetkari Pranayama are especially beneficial during hot summer weather and for individuals experiencing mild hypertension. Reason (R): Drawing air in through a rolled tongue or clenched teeth cools the inhaled air and stimulates the parasympathetic nervous system.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Cooling pranayamas (Sheetali and Sheetkari) lower body heat and induce calmness, making them helpful in summer (though avoided in severe cold or asthma).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Yogic 'Nidra' (Yoga Nidra) is a guided systematic relaxation practice performed in Shavasana that places the practitioner in a state between wakefulness and sleep to release deep muscular and mental tension.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Yoga Nidra ('psychic sleep') uses body-part awareness, breath counting, and visualization to calm stress and improve sleep quality.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL principles that belong to the five Niyamas (personal disciplines) in Ashtanga Yoga:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Saucha (cleanliness and purity)" },
            { id: "b", text: "Santosha (contentment)" },
            { id: "c", text: "Tapas (self-discipline) and Svadhyaya (self-study)" },
            { id: "d", text: "Ahimsa (non-violence)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The 5 Niyamas are Saucha, Santosha, Tapas, Svadhyaya, and Ishvara Pranidhana. Ahimsa is the first Yama (social restraint), not a Niyama.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Physical Education and Sports for CWSN",
      description:
        "Unit IV, Ch. 4 — Concept of Disability & Disorder, Adaptive Physical Education, Inclusive Education, Paralympic/Special Olympics/Deaflympics, and CWSN support specialists.",
      htmlContent: `
        <h2>1. Disability, Disorder &amp; Adaptive Physical Education</h2>
        <p><strong>Children With Special Needs (CWSN)</strong>—referred to in India as <em>Divyangjan</em>—possess equal rights to physical, cognitive, and social development through sport. Understanding terminology clearly is essential:</p>
        <ul>
          <li><strong>Disability:</strong> A long-term physical, sensory, intellectual, or mental impairment that limits major daily activities (e.g., visual impairment, locomotor disability, hearing loss).</li>
          <li><strong>Disorder:</strong> A disruption of normal physical or mental functioning that may often be managed or treated with therapy and intervention (e.g., ADHD, Autism Spectrum Disorder, Anxiety Disorder).</li>
          <li><strong>Adaptive Physical Education (APE):</strong> A specially designed, individualised PE programme modifying equipment, rules, playing area, and instruction so CWSN participate safely and meaningfully alongside or in adapted settings.</li>
        </ul>

        <h2>2. Global Sports Movements for CWSN</h2>
        <table>
          <thead>
            <tr>
              <th>Global Event</th>
              <th>Eligibility / Disability Group</th>
              <th>Origin &amp; Key Distinction</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Paralympic Games</strong></td>
              <td>Physical (amputation, spinal cord, cerebral palsy), visual, and some intellectual impairments</td>
              <td>Pioneered by Sir Ludwig Guttmann (Stoke Mandeville 1948); first official Paralympics in <strong>Rome 1960</strong>; motto: <em>"Spirit in Motion"</em></td>
            </tr>
            <tr>
              <td><strong>Special Olympics</strong></td>
              <td>Children &amp; adults with <strong>Intellectual Disabilities</strong></td>
              <td>Founded by <strong>Eunice Kennedy Shriver</strong> (1968, Chicago); oath: <em>"Let me win. But if I cannot win, let me be brave in the attempt."</em></td>
            </tr>
            <tr>
              <td><strong>Deaflympics</strong></td>
              <td>Athletes with hearing loss of <span class="note-formula">&ge; 55 dB</span> in better ear</td>
              <td>Sanctioned by ICSD (1924 Paris); uses visual cues (flags/flashing lights) instead of starter whistles; hearing aids not allowed in competition</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Multidisciplinary Support Specialists for CWSN</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Roles of Key Specialists in Inclusive Schools</span>
          <ul>
            <li><strong>Counsellor:</strong> Supports emotional well-being, self-esteem, peer acceptance, and family counselling.</li>
            <li><strong>Occupational Therapist:</strong> Trains fine-motor daily living skills (buttoning, handwriting grip, wheelchair transfers, sensory integration).</li>
            <li><strong>Physiotherapist:</strong> Restores gross-motor strength, joint range of motion, posture, balance, and gait after injury or neurological conditions.</li>
            <li><strong>Physical Education Teacher (APE Specialist):</strong> Adapts games (e.g., sound-emitting balls for blind cricket, lower basketball hoops, seated volleyball) for inclusive participation.</li>
            <li><strong>Speech Therapist:</strong> Improves articulation, fluency, swallowing, and alternative communication (sign language/AAC boards).</li>
            <li><strong>Special Educator:</strong> Designs Individualised Education Plans (IEPs) tailored to each learner's cognitive pace.</li>
          </ul>
        </div>

        <h2>4. Inclusive Implementation &amp; Case Example</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Designing an Inclusive PE Lesson</span>
          <p><strong>Case:</strong> A school PE teacher has a student with mild hearing loss and a student using a wheelchair in a Class 11 basketball session. How should the session be adapted under Inclusion principles?</p>
          <p><strong>Solution:</strong> (1) Pair whistle blasts with <strong>clear hand signals/visual cards</strong> so the hearing-impaired student tracks start/stop cues seamlessly. (2) Adjust passing drills to emphasise chest passes and lowered targets or wheelchair basketball dribbling rules, ensuring both students play as active teammates rather than isolated spectators.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Distinction Traps</span>
          <ul>
            <li><strong>Paralympics vs Special Olympics:</strong> Paralympics focus on elite athletes mostly with physical/visual impairments; <strong>Special Olympics</strong> specifically serve athletes with <strong>intellectual disabilities</strong> and emphasize participation across skill divisions.</li>
            <li><strong>Physiotherapist vs Occupational Therapist:</strong> Physiotherapist focuses on <em>gross-motor mobility &amp; muscle/joint rehabilitation</em>; Occupational Therapist focuses on <em>fine-motor skills and Activities of Daily Living (ADLs)</em>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "CWSN Sports — Paralympics, Special Olympics & Specialists Sheet",
          description: "Quick comparison of the three international CWSN games and 6 school specialists.",
          htmlContent: `
            <h2>CWSN — Quick Revision Sheet</h2>
            <ul>
              <li><strong>Paralympics:</strong> First official 1960 Rome; Sir Ludwig Guttmann; Motto <em>"Spirit in Motion"</em>; Three Agitos symbol.</li>
              <li><strong>Special Olympics:</strong> Founded 1968 by Eunice Kennedy Shriver; for Intellectual Disabilities.</li>
              <li><strong>Deaflympics:</strong> Started 1924 Paris; hearing loss <span class="note-formula">&ge; 55 dB</span>; visual flags/lights replace whistles.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which global sporting organisation was founded in 1968 by Eunice Kennedy Shriver exclusively for individuals with intellectual disabilities?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Paralympic Games" },
            { id: "b", text: "Special Olympics" },
            { id: "c", text: "Deaflympics" },
            { id: "d", text: "Commonwealth Para Games" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Eunice Kennedy Shriver founded Special Olympics in 1968 to empower children and adults with intellectual disabilities through sports.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Athletes competing in the Deaflympics are permitted to wear electronic hearing aids during official track and field events.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. To ensure fair competition among athletes with >= 55 dB hearing loss, hearing aids and cochlear implant processors are prohibited during Deaflympics events; visual lights and flags are used instead.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which specialist primarily helps a child with cerebral palsy improve fine-motor daily living skills such as holding a spoon, buttoning a shirt, and handwriting?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Occupational Therapist" },
            { id: "b", text: "Speech Therapist" },
            { id: "c", text: "Cardiologist" },
            { id: "d", text: "Sports Journalist" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Occupational Therapists train fine-motor control, sensory processing, and independence in Activities of Daily Living (ADLs).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding the Paralympic Games:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sir Ludwig Guttmann organised the precursor Stoke Mandeville Games in 1948." },
            { id: "b", text: "The first official Paralympic Games took place in Rome in 1960." },
            { id: "c", text: "The Paralympic motto is 'Spirit in Motion'." },
            { id: "d", text: "The Deaflympics are a sub-event held inside the Winter Olympics." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Guttmann launched Stoke Mandeville (1948), Rome hosted the first official Paralympics (1960), and the motto is 'Spirit in Motion'. Deaflympics are separate ICSD-governed Games.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the official Special Olympics athlete oath?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Faster, Higher, Stronger - Together" },
            { id: "b", text: "Let me win. But if I cannot win, let me be brave in the attempt." },
            { id: "c", text: "Spirit in Motion" },
            { id: "d", text: "Equality Through Sports" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The iconic Special Olympics oath is: 'Let me win. But if I cannot win, let me be brave in the attempt.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which specialist works specifically with CWSN who experience stammering, delayed language acquisition, or articulation disorders to improve communication?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Speech Therapist" },
            { id: "b", text: "Physiotherapist" },
            { id: "c", text: "Special Educator" },
            { id: "d", text: "School Counsellor" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Speech-language therapists diagnose and treat speech, fluency, voice, and swallowing disorders.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who is widely regarded as the father of the Paralympic Movement after organizing the Stoke Mandeville Games in 1948 for spinal-cord injured World War II veterans?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sir Ludwig Guttmann" },
            { id: "b", text: "Baron Pierre de Coubertin" },
            { id: "c", text: "Eugène Rubens-Alcais" },
            { id: "d", text: "Eunice Kennedy Shriver" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Dr. Sir Ludwig Guttmann pioneered wheelchair sports rehabilitation at Stoke Mandeville Hospital, leading to the 1960 Rome Paralympics.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Adapted Physical Education modifies equipment, field dimensions, and rules (such as using bell-fitted balls for visually impaired players) to integrate CWSN safely. Reason (R): Inclusive participation improves self-esteem, cardiovascular health, and social integration for children with disabilities.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Adapted Physical Education tailors sports to individual capabilities so every learner gains physical, emotional, and social benefits.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In India, the Rights of Persons with Disabilities (RPwD) Act, 2016 expanded the list of recognised benchmark disabilities from 7 to 21 categories and promotes inclusive education.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The RPwD Act 2016 replaced the 1995 Act, increasing recognised disabilities from 7 to 21 and mandating barrier-free access and sports participation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements distinguishing Disability and Disorder:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Disability is a physical, sensory, or cognitive impairment that restricts routine daily activities or participation." },
            { id: "b", text: "Disorder refers to a functional disruption or illness (e.g., ADHD, ASD, OCD) affecting normal mental or physiological processes." },
            { id: "c", text: "A Special Educator designs Individualised Education Plans (IEPs) tailored to a child's learning pace." },
            { id: "d", text: "Disabilities and disorders can only be congenital and never result from accidents or illness later in life." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are accurate CBSE concepts. (d) is false because physical or cognitive disabilities can also be acquired through accidents, trauma, or disease.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Physical Fitness, Wellness and Lifestyle",
      description:
        "Unit V, Ch. 5 — Meaning of Physical Fitness & Wellness, 5 Health-related & 6 Skill-related fitness components, 8 Dimensions of Wellness, and Traditional Indian fitness games.",
      htmlContent: `
        <h2>1. Physical Fitness, Wellness &amp; Healthy Lifestyle</h2>
        <p><strong>Physical Fitness</strong> is the capacity of the body to perform daily tasks vigorously and alertly without undue fatigue, while retaining ample energy for leisure and emergencies. <strong>Wellness</strong> is a broader, proactive state of optimal living across physical, mental, social, and environmental dimensions.</p>

        <h2>2. Health-Related vs Skill-Related Fitness Components</h2>
        <p>CBSE classifies physical fitness into <strong>5 Health-Related Components</strong> (essential for every person's longevity and disease prevention) and <strong>6 Skill-Related Components</strong> (crucial for athletic performance):</p>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Component</th>
              <th>Definition &amp; Practical Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Health (1)</strong></td>
              <td>Cardiovascular Endurance</td>
              <td>Heart &amp; lungs supplying oxygen during sustained activity (e.g., 3 km run, swimming)</td>
            </tr>
            <tr>
              <td><strong>Health (2)</strong></td>
              <td>Muscular Strength</td>
              <td>Maximum force a muscle exerts in a single effort (e.g., 1-RM deadlift, shot put throw)</td>
            </tr>
            <tr>
              <td><strong>Health (3)</strong></td>
              <td>Muscular Endurance</td>
              <td>Ability of muscles to repeat contractions over time without fatigue (e.g., plank hold, cycling)</td>
            </tr>
            <tr>
              <td><strong>Health (4)</strong></td>
              <td>Flexibility</td>
              <td>Range of motion around a joint (e.g., sit-and-reach, gymnast split)</td>
            </tr>
            <tr>
              <td><strong>Health (5)</strong></td>
              <td>Body Composition</td>
              <td>Ratio of lean body mass (muscle, bone, organs) to body fat percentage</td>
            </tr>
            <tr>
              <td><strong>Skill (1–3)</strong></td>
              <td>Agility, Balance, Coordination</td>
              <td><strong>Agility:</strong> rapid direction change; <strong>Balance:</strong> stability (static/dynamic); <strong>Coordination:</strong> smooth eye-hand/foot timing</td>
            </tr>
            <tr>
              <td><strong>Skill (4–6)</strong></td>
              <td>Power, Reaction Time, Speed</td>
              <td><strong>Power:</strong> <span class="note-formula">Force &times; Velocity</span> (vertical jump); <strong>Reaction Time:</strong> start gun response; <strong>Speed:</strong> distance/time</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Dimensions of Wellness &amp; Traditional Indian Games</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Eight Dimensions of Holistic Wellness</span>
          <ul>
            <li><strong>Physical:</strong> Regular exercise, balanced nutrition, 7–9 hours sleep, avoiding tobacco/alcohol.</li>
            <li><strong>Emotional:</strong> Self-awareness, stress resilience, expressing feelings constructively.</li>
            <li><strong>Social:</strong> Healthy relationships, empathy, community belonging.</li>
            <li><strong>Intellectual:</strong> Curiosity, critical thinking, lifelong learning.</li>
            <li><strong>Spiritual:</strong> Sense of purpose, inner peace, ethical values.</li>
            <li><strong>Environmental, Occupational &amp; Financial:</strong> Clean living spaces, fulfilling work-life balance, responsible financial planning.</li>
          </ul>
        </div>
        <p><strong>Traditional &amp; Regional Indian Games</strong> such as <em>Kho-Kho</em> (agility, reaction), <em>Kabaddi</em> (breath control, strength, teamwork), <em>Mallakhamb</em> (core strength, balance, flexibility), and <em>Surya Namaskar</em> build multi-component fitness sustainably without expensive equipment.</p>

        <h2>4. Solved Case &amp; Exam Traps</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Distinguishing Strength, Endurance &amp; Power</span>
          <p><strong>Case:</strong> Compare the dominant fitness components needed by (a) a marathon runner, (b) a 100m sprinter exploding out of starting blocks, and (c) a heavyweight weightlifter lifting a barbell once.</p>
          <p><strong>Solution:</strong> (a) Marathon runner relies on <strong>Cardiovascular Endurance</strong> &amp; <strong>Muscular Endurance</strong>. (b) Sprinter exploding from blocks relies on <strong>Reaction Time</strong>, <strong>Explosive Power</strong>, and <strong>Speed</strong>. (c) Weightlifter lifting maximum load once relies on <strong>Maximal Muscular Strength</strong>.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Misconceptions</span>
          <ul>
            <li><strong>Strength vs Power:</strong> Strength is pure maximum force regardless of time; <strong>Power</strong> is <em>explosive</em> force applied rapidly (<span class="note-formula">Power = Work / Time</span>).</li>
            <li><strong>Cardiovascular vs Muscular Endurance:</strong> Doing 60 push-ups tests local <em>muscular endurance</em>; running 5 km tests whole-body <em>cardiovascular endurance</em>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Fitness & Wellness — 5 Health vs 6 Skill Components Sheet",
          description: "Quick memory mnemonic and definitions for all 11 fitness components.",
          htmlContent: `
            <h2>Fitness &amp; Wellness — Quick Sheet</h2>
            <ul>
              <li><strong>5 Health Components (C-M-M-F-B):</strong> Cardiovascular Endurance, Muscular Strength, Muscular Endurance, Flexibility, Body Composition.</li>
              <li><strong>6 Skill Components (A-B-C-P-R-S):</strong> Agility, Balance, Coordination, Power, Reaction Time, Speed.</li>
              <li><strong>Formula Link:</strong> <span class="note-formula">Explosive Power = Strength &times; Speed</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following is a HEALTH-RELATED component of physical fitness rather than a skill-related component?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Agility" },
            { id: "b", text: "Reaction Time" },
            { id: "c", text: "Flexibility" },
            { id: "d", text: "Balance" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Flexibility is one of the 5 health-related components (along with cardiovascular endurance, muscular strength, muscular endurance, and body composition). Agility, reaction time, and balance are skill-related.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Agility refers to the ability to change body direction rapidly and accurately while maintaining balance and control.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Agility combines speed, balance, and coordination to change direction swiftly (vital in Kho-Kho, badminton, and football).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A basketball player jumping high explosively to dunk or block a shot primarily demonstrates which skill-related component?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Power (Strength x Speed)" },
            { id: "b", text: "Body Composition" },
            { id: "c", text: "Muscular Endurance" },
            { id: "d", text: "Environmental Wellness" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Explosive vertical jumping requires maximum force generated in minimum time, which is Power.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL components classified under the 6 SKILL-RELATED components of physical fitness:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Coordination" },
            { id: "b", text: "Reaction Time" },
            { id: "c", text: "Speed" },
            { id: "d", text: "Body Composition" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Coordination, Reaction Time, and Speed are skill-related; Body Composition is a health-related component.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which traditional Indian fitness sport performed on a vertical wooden pole or suspended rope develops exceptional core strength, balance, and flexibility?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mallakhamb" },
            { id: "b", text: "Gatka" },
            { id: "c", text: "Carrom" },
            { id: "d", text: "Chess" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Mallakhamb ('Malla' = gymnast/wrestler, 'Khamb' = pole) integrates gymnastic holds and yogic postures on a wooden pole or rope.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which dimension of wellness focuses on building supportive relationships, empathy, effective communication, and constructive community engagement?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Social Wellness" },
            { id: "b", text: "Occupational Wellness" },
            { id: "c", text: "Environmental Wellness" },
            { id: "d", text: "Intellectual Wellness" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Social wellness encompasses healthy interpersonal relationships, teamwork, and mutual respect.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does Muscular Endurance differ from Muscular Strength in health-related fitness?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Strength is maximal force in a single effort; Endurance is sustaining repeated contractions against sub-maximal load over time" },
            { id: "b", text: "Strength only applies to legs; Endurance only applies to arms" },
            { id: "c", text: "Endurance measures joint range of motion; Strength measures body fat" },
            { id: "d", text: "There is no physiological difference between them" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Muscular strength (e.g., 1-rep max deadlift) is peak force output, whereas muscular endurance (e.g., 2 minutes of continuous push-ups or planks) resists fatigue over repeated efforts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Regular aerobic exercise lowers resting heart rate and increases stroke volume over several months. Reason (R): Aerobic conditioning strengthens the left ventricular myocardium, enabling the heart to pump more blood per beat.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "A stronger heart ejects a greater stroke volume at rest, so fewer beats per minute are needed to maintain resting cardiac output.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In CPR (Cardiopulmonary Resuscitation) first aid for a collapsed unconscious victim without breathing, chest compressions are delivered at the centre of the chest at roughly 100–120 compressions per minute.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Modern CPR guidelines recommend compressions of 5–6 cm depth at 100–120/min (30 compressions : 2 rescue breaths) to sustain cerebral and coronary perfusion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL traditional Indian games/sports included in NCERT/CBSE Class 11 fitness and heritage education:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kabaddi and Kho-Kho (agility, reaction time, anaerobic bursts)" },
            { id: "b", text: "Kalaripayattu and Gatka (martial agility, balance, discipline)" },
            { id: "c", text: "Surya Namaskar and Mallakhamb (full-body strength and flexibility)" },
            { id: "d", text: "Ice Hockey (invented in ancient Kerala)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Kabaddi, Kho-Kho, Kalaripayattu, Gatka, Mallakhamb, and Surya Namaskar are authentic traditional Indian physical culture practices; Ice Hockey originated in 19th-century Canada.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Test, Measurement and Evaluation in Sports",
      description:
        "Unit VI, Ch. 6 — Meaning & importance of Test, Measurement, and Evaluation, BMI & Waist-Hip Ratio calculations, and Sheldon's Somatotypes (Endomorph, Mesomorph, Ectomorph).",
      htmlContent: `
        <h2>1. Test, Measurement &amp; Evaluation</h2>
        <p>Scientific talent identification and training progress depend on objective assessment:</p>
        <ul>
          <li><strong>Test:</strong> Any specific instrument, tool, or task used to gather performance data (e.g., 50m dash, Sit-and-Reach box, weighing scale).</li>
          <li><strong>Measurement:</strong> The quantitative numeric score obtained from administering a test (e.g., <code>7.4 seconds</code>, <code>64 kg</code>).</li>
          <li><strong>Evaluation:</strong> Interpreting measurements against norms or standards to make qualitative judgements (e.g., "Above Average cardiovascular fitness" or "Overweight").</li>
        </ul>

        <h2>2. Body Mass Index (BMI) &amp; Waist-Hip Ratio (WHR)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Anthropometric Formulas &amp; WHO Risk Cutoffs</span>
          <p><strong>Body Mass Index (BMI):</strong> <span class="note-formula">BMI = Weight (kg) / [Height (m)]<sup>2</sup></span></p>
          <ul>
            <li>Underweight: <span class="note-formula">&lt; 18.5</span></li>
            <li>Normal / Healthy Weight: <span class="note-formula">18.5 &ndash; 24.9</span></li>
            <li>Overweight: <span class="note-formula">25.0 &ndash; 29.9</span></li>
            <li>Obese (Class I–III): <span class="note-formula">&ge; 30.0</span></li>
          </ul>
          <p><strong>Waist-Hip Ratio (WHR):</strong> <span class="note-formula">WHR = Waist Circumference (cm) / Hip Circumference (cm)</span></p>
          <p>Measures central/abdominal obesity: WHO health risk is elevated when <span class="note-formula">WHR &gt; 0.90</span> (Men) or <span class="note-formula">WHR &gt; 0.85</span> (Women).</p>
        </div>

        <h2>3. Sheldon's Somatotypes (Body Types)</h2>
        <p>Psychologist <strong>W.H. Sheldon</strong> (1940) classified human physiques into three primary somatotypes scored on a 1–7 scale (e.g., <code>2-6-2</code>):</p>
        <table>
          <thead>
            <tr>
              <th>Somatotype</th>
              <th>Physical Characteristics</th>
              <th>Best-Suited Sports</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Endomorph</strong></td>
              <td>Soft, round physique; high body fat storage; wide hips; slower metabolism</td>
              <td>Sumo wrestling, shot put, hammer throw, heavyweight powerlifting</td>
            </tr>
            <tr>
              <td><strong>Mesomorph</strong></td>
              <td>Broad shoulders, narrow waist, well-developed muscle mass, strong bone structure</td>
              <td>Sprinting, swimming, gymnastics, boxing, football, weightlifting</td>
            </tr>
            <tr>
              <td><strong>Ectomorph</strong></td>
              <td>Tall, lean, narrow shoulders &amp; hips, low fat &amp; muscle bulk, fast metabolism</td>
              <td>Marathon &amp; distance running, high jump, badminton, road cycling</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numerical Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Calculating BMI &amp; Category</span>
          <p><strong>Problem:</strong> A student weighs <span class="note-formula">68 kg</span> and has a height of <span class="note-formula">170 cm</span>. Calculate BMI and classify it.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Convert height to metres: <span class="note-formula">170 cm = 1.70 m</span>.</li>
            <li>Square height: <span class="note-formula">1.70 &times; 1.70 = 2.89 m<sup>2</sup></span>.</li>
            <li>Divide: <span class="note-formula">BMI = 68 / 2.89 &approx; 23.53 kg/m<sup>2</sup></span>.</li>
            <li>Since <span class="note-formula">18.5 &le; 23.53 &le; 24.9</span>, the category is <strong>Normal / Healthy Weight</strong>.</li>
          </ol>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Waist-Hip Ratio Risk Evaluation</span>
          <p><strong>Problem:</strong> An adult female athlete has a waist circumference of <span class="note-formula">76 cm</span> and hip circumference of <span class="note-formula">95 cm</span>. Evaluate her WHR.</p>
          <p><strong>Solution:</strong> <span class="note-formula">WHR = 76 / 95 = 0.80</span>. Since <span class="note-formula">0.80 &le; 0.85</span>, she falls within the <strong>Low Health Risk</strong> range.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Interpreting Sheldon's 3-Digit Score</span>
          <p>A gymnast scored <span class="note-formula">1-6-3</span> (Endomorphy-Mesomorphy-Ectomorphy). The dominant middle digit (<code>6</code>) indicates a predominantly <strong>Mesomorphic</strong> physique with lean muscularity.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Calculation &amp; Interpretation Traps</span>
          <ul>
            <li><strong>Height Units in BMI:</strong> Students often divide weight by height in <em>cm</em> instead of <em>metres squared</em>! Always convert <code>cm &rarr; m</code> first.</li>
            <li><strong>BMI Limitation for Muscular Athletes:</strong> BMI does not distinguish muscle from fat, so a muscular mesomorphic rugby player may show BMI &gt; 26 despite having &lt; 10% body fat!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Test & Measurement — BMI, WHR & Somatotype Formula Sheet",
          description: "Key anthropometric equations, WHO thresholds, and Sheldon body types.",
          htmlContent: `
            <h2>Measurement &amp; Evaluation — Quick Sheet</h2>
            <ul>
              <li><strong>BMI Formula:</strong> <span class="note-formula">Weight (kg) / Height (m)<sup>2</sup></span> (Normal: <code>18.5–24.9</code>).</li>
              <li><strong>WHR Formula:</strong> <span class="note-formula">Waist / Hip</span> (Risk above <code>0.90</code> Men, <code>0.85</code> Women).</li>
              <li><strong>Sheldon Somatotypes:</strong> Endomorph (round/fat), Mesomorph (muscular/athletic), Ectomorph (thin/linear).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "An athlete weighs 72 kg and stands 1.80 m tall. What is their Body Mass Index (BMI) and WHO classification?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "22.22 — Normal / Healthy Weight" },
            { id: "b", text: "26.50 — Overweight" },
            { id: "c", text: "17.80 — Underweight" },
            { id: "d", text: "40.00 — Obese" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "BMI = 72 / (1.80)^2 = 72 / 3.24 = 22.22 kg/m^2, which lies in the Normal range (18.5 to 24.9).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Sheldon's somatotype classification, an Ectomorph typically exhibits broad muscular shoulders, a thick chest, and rapid muscle gain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Broad muscular shoulders and rapid hypertrophy describe a Mesomorph. An Ectomorph is lean, narrow-framed, and light-muscled (ideal for marathon/high jump).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Waist-Hip Ratio (WHR) value indicates elevated central obesity health risk for an adult MALE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.78" },
            { id: "b", text: "0.85" },
            { id: "c", text: "0.96" },
            { id: "d", text: "0.82" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "For adult men, WHR above 0.90 indicates elevated cardiovascular/metabolic risk (for women, the threshold is > 0.85).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sports generally best suited to a predominantly Ectomorphic physique:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Marathon running" },
            { id: "b", text: "High jump" },
            { id: "c", text: "Sumo wrestling" },
            { id: "d", text: "Long-distance cycling" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ectomorphs have high strength-to-weight efficiency for endurance and vertical/linear events (marathon, high jump, cycling), whereas sumo favours Endomorph/heavy builds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In assessment terminology, assigning the label 'Excellent' because a student ran 50m in 6.5 seconds is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Test" },
            { id: "b", text: "Measurement" },
            { id: "c", text: "Evaluation" },
            { id: "d", text: "Anthropometry" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The stopwatch/50m track is the Test, '6.5 seconds' is the Measurement, and interpreting it against norms as 'Excellent' is Evaluation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Calculate the BMI of an adult weighing 90 kg with a height of 1.50 m, and identify the WHO category:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "40.0 kg/m^2 — Obese Class III" },
            { id: "b", text: "30.0 kg/m^2 — Obese Class I" },
            { id: "c", text: "24.5 kg/m^2 — Normal Weight" },
            { id: "d", text: "27.5 kg/m^2 — Overweight" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "BMI = weight (kg) / height^2 (m^2) = 90 / (1.50)^2 = 90 / 2.25 = 40.0 kg/m^2, which falls in WHO Obese Class III (>= 40.0).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which field test in CBSE/Khelo India battery evaluates abdominal core muscular endurance by counting repetitions performed in 30 seconds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Partial Curl-Up Test" },
            { id: "b", text: "Sit and Reach Test" },
            { id: "c", text: "Standing Broad Jump" },
            { id: "d", text: "Flamingo Balance Test" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Partial Curl-Up measures abdominal endurance; Sit and Reach measures lower-back/hamstring flexibility; Standing Broad Jump measures explosive leg power; Flamingo measures static balance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Relying solely on BMI can misclassify a heavily muscled weightlifter or sprinter as 'overweight' or 'obese'. Reason (R): BMI uses total body mass without distinguishing between lean muscle mass and excess adipose (fat) tissue.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Muscle is denser than fat, so high-muscle athletes often show BMI > 25 despite low body fat percentage; skinfold calipers or WHR give better composition insight.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Sheldon's somatotype rating (Endomorphy–Mesomorphy–Ectomorphy on a 1–7 scale), a score of 1–7–1 represents an extreme Mesomorph suited to power and sprinting events.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The second digit represents Mesomorphy (muscularity), so 1–7–1 denotes peak mesomorphic build.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct pairings of Khelo India Fitness Assessment tests and the fitness attributes they measure:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Plate Tapping Test -> Speed and coordination of upper limb movement" },
            { id: "b", text: "50 m Standing Start -> Acceleration and sprinting speed" },
            { id: "c", text: "600 m Run/Walk -> Cardiovascular (aerobic) endurance" },
            { id: "d", text: "Push-Ups (Boys) / Modified Push-Ups (Girls) -> Ankle plantar flexibility" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) match the Khelo India test battery. Push-ups / modified push-ups measure upper-body muscular strength and endurance, not ankle flexibility.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Fundamentals of Anatomy and Physiology in Sports",
      description:
        "Unit VII, Ch. 7 — Skeletal bone classification (206 bones), Joints (Fibrous, Cartilaginous, Synovial), Muscle types & properties, Heart chambers & Cardiac Output, and Respiratory lung volumes.",
      htmlContent: `
        <h2>1. Skeletal System: Bones &amp; Joints</h2>
        <p><strong>Anatomy</strong> studies body structure, while <strong>Physiology</strong> studies how body systems function during rest and exercise. The adult human skeleton has <span class="note-formula">206 bones</span> divided into the <strong>Axial Skeleton</strong> (80 bones: skull, vertebral column, ribs, sternum) and <strong>Appendicular Skeleton</strong> (126 bones: limbs and girdles).</p>
        <table>
          <thead>
            <tr>
              <th>Bone / Joint Class</th>
              <th>Key Characteristics</th>
              <th>Anatomical Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Long / Short Bones</strong></td>
              <td>Long act as levers; Short absorb shock</td>
              <td>Long: Femur, Humerus; Short: Carpals, Tarsals</td>
            </tr>
            <tr>
              <td><strong>Flat / Irregular / Sesamoid</strong></td>
              <td>Protection, complex shape, tendon pulleys</td>
              <td>Flat: Sternum, Scapula; Irregular: Vertebrae; Sesamoid: Patella</td>
            </tr>
            <tr>
              <td><strong>Fibrous Joints (Synarthroses)</strong></td>
              <td>Immovable; joined by dense connective tissue</td>
              <td>Skull sutures</td>
            </tr>
            <tr>
              <td><strong>Cartilaginous (Amphiarthroses)</strong></td>
              <td>Slightly movable; joined by cartilage</td>
              <td>Intervertebral discs, Pubic symphysis</td>
            </tr>
            <tr>
              <td><strong>Synovial Joints (Diarthroses)</strong></td>
              <td>Freely movable; fluid-filled joint cavity</td>
              <td><strong>Hinge:</strong> Elbow/Knee; <strong>Ball &amp; Socket:</strong> Shoulder/Hip; <strong>Pivot:</strong> Neck (Atlas-Axis)</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Muscular System: Types &amp; Properties</h2>
        <p>Muscles possess four functional properties: <strong>Excitability</strong>, <strong>Contractility</strong>, <strong>Extensibility</strong>, and <strong>Elasticity</strong>. There are three muscle types:</p>
        <ul>
          <li><strong>Skeletal (Voluntary, Striated):</strong> Attached to bones via tendons; drives locomotion and posture (e.g., biceps, quadriceps).</li>
          <li><strong>Smooth (Involuntary, Non-striated):</strong> Lines hollow organs (stomach, blood vessels); controls peristalsis and blood flow.</li>
          <li><strong>Cardiac (Involuntary, Striated, Branched):</strong> Exclusive to heart wall (myocardium); contracts rhythmically without fatigue.</li>
        </ul>

        <h2>3. Circulatory &amp; Respiratory Physiology in Exercise</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Heart Chambers &amp; Key Physiological Equations</span>
          <ul>
            <li><strong>Four Heart Chambers:</strong> Right Atrium &amp; Right Ventricle (pump deoxygenated blood to lungs via <em>Pulmonary Artery</em>); Left Atrium &amp; Left Ventricle (pump oxygenated blood to body via <em>Aorta</em>).</li>
            <li><strong>Cardiac Output (<span class="note-formula">Q</span>):</strong> Volume of blood pumped per minute by each ventricle: <span class="note-formula">Cardiac Output = Heart Rate &times; Stroke Volume</span>. At rest: <span class="note-formula">72 bpm &times; 70 mL &approx; 5.04 L/min</span>; during intense exercise it can exceed <span class="note-formula">20–25 L/min</span>!</li>
            <li><strong>Respiratory Volumes:</strong> <strong>Tidal Volume (TV)</strong> = air inhaled/exhaled per normal breath (<span class="note-formula">~500 mL</span>); <strong>Vital Capacity (VC)</strong> = max air exhaled after max inhalation (<span class="note-formula">~3.5–4.5 L</span>); <strong>Residual Volume (RV)</strong> = air left in lungs after forced exhalation (<span class="note-formula">~1.2 L</span>).</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Numerical &amp; Physiological Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Calculating Exercise Cardiac Output</span>
          <p><strong>Problem:</strong> During a 1500m race, an endurance runner's heart rate rises to <span class="note-formula">180 bpm</span> and stroke volume increases to <span class="note-formula">125 mL/beat</span>. Calculate Cardiac Output in L/min.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Q = 180 &times; 125 = 22,500 mL/min = 22.5 L/min</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Minute Ventilation Calculation</span>
          <p><strong>Problem:</strong> At rest, Tidal Volume is <span class="note-formula">500 mL</span> and Respiratory Rate is <span class="note-formula">14 breaths/min</span>. Find Minute Ventilation.</p>
          <p><strong>Solution:</strong> <span class="note-formula">VE = 500 mL &times; 14 = 7,000 mL/min = 7.0 L/min</span>.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Traps</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Anatomy Exam Traps</span>
          <ul>
            <li><strong>Pulmonary Artery &amp; Vein Exception:</strong> Arteries carry blood <em>away</em> from the heart (Pulmonary Artery carries <em>deoxygenated</em> blood to lungs; Pulmonary Vein returns <em>oxygenated</em> blood to Left Atrium).</li>
            <li><strong>Tendon vs Ligament:</strong> <strong>Tendon</strong> connects <em>Muscle to Bone</em>; <strong>Ligament</strong> connects <em>Bone to Bone</em>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Anatomy & Physiology — Bones, Joints, Cardiac & Lung Sheet",
          description: "Quick numbers for skeletal divisions, synovial joints, and cardiac output.",
          htmlContent: `
            <h2>Anatomy &amp; Physiology — Quick Sheet</h2>
            <ul>
              <li><strong>Skeleton (206):</strong> Axial = 80; Appendicular = 126. Longest bone = Femur; Patella = Sesamoid bone.</li>
              <li><strong>Cardiac Output:</strong> <span class="note-formula">CO = HR &times; SV</span> (Rest ~5 L/min).</li>
              <li><strong>Connective Tissue:</strong> Tendon = Muscle&ndash;Bone; Ligament = Bone&ndash;Bone.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which freely movable synovial joint allows movement in multiple planes including flexion, extension, abduction, adduction, and circumduction (e.g., shoulder and hip)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hinge joint" },
            { id: "b", text: "Pivot joint" },
            { id: "c", text: "Ball and Socket joint" },
            { id: "d", text: "Fibrous suture" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Ball and Socket joints (shoulder/gleno-humeral and hip) permit multi-axial mobility across all three planes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A ligament connects skeletal muscle to bone, whereas a tendon connects bone to bone across a joint.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is the exact opposite: Tendons attach muscle to bone, while Ligaments connect bone to bone.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If an athlete's heart rate is 160 beats/min and stroke volume is 100 mL/beat during a run, what is their Cardiac Output?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5.0 L/min" },
            { id: "b", text: "16.0 L/min" },
            { id: "c", text: "26.0 L/min" },
            { id: "d", text: "1.6 L/min" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Cardiac Output = Heart Rate * Stroke Volume = 160 * 100 mL/min = 16,000 mL/min = 16.0 L/min.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding the human respiratory and circulatory systems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Normal resting Tidal Volume is approximately 500 mL per breath." },
            { id: "b", text: "The Left Ventricle pumps oxygenated blood into the Aorta." },
            { id: "c", text: "Cardiac muscle is involuntary and branched." },
            { id: "d", text: "The human axial skeleton consists of 126 bones." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Tidal Volume ~500 mL, Left Ventricle pumps into the Aorta, and cardiac muscle is involuntary/branched. The axial skeleton has 80 bones (appendicular has 126).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which bone is classified as a 'Sesamoid bone' embedded within a tendon to act as a mechanical pulley at the knee?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sternum" },
            { id: "b", text: "Patella" },
            { id: "c", text: "Femur" },
            { id: "d", text: "Clavicle" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The patella (kneecap) is the largest sesamoid bone in the human body, protecting the knee joint and increasing quadriceps leverage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of freely movable synovial joint permits uniaxial movement (flexion and extension only), such as the elbow (humeroulnar) and knee joints?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hinge joint" },
            { id: "b", text: "Pivot joint" },
            { id: "c", text: "Saddle joint" },
            { id: "d", text: "Condyloid (Ellipsoid) joint" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Hinge joints (elbow, knee, interphalangeal joints) allow bending and straightening along a single axis like a door hinge.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What happens to the diaphragm and rib cage during active forceful INSPIRATION in a 400m sprint?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Diaphragm contracts and flattens downward while ribs lift upward and outward, expanding thoracic volume" },
            { id: "b", text: "Diaphragm relaxes into a high dome and ribs drop inward, compressing lungs" },
            { id: "c", text: "Intrapulmonary pressure rises above atmospheric pressure to draw air in" },
            { id: "d", text: "Internal intercostals pull the sternum downward to force air into alveoli" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Contraction of the diaphragm and external intercostals enlarges the thoracic cavity, dropping intrapulmonary pressure below atmospheric pressure so air rushes in.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The left ventricle of the human heart has a much thicker muscular wall (myocardium) than the right ventricle. Reason (R): The left ventricle must pump oxygenated blood at high pressure through the aorta to the entire systemic circulation, whereas the right ventricle pumps blood only a short distance to the lungs.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Systemic vascular resistance is roughly 5–6 times higher than pulmonary vascular resistance, requiring a ~3x thicker left ventricular wall.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In anatomical classification, the sternum, ribs, and cranial bones (such as frontal and parietal bones) are examples of Flat bones that protect vital organs and provide broad surfaces for muscle attachment.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Flat bones protect the brain, heart, and lungs and are key sites of red bone marrow haematopoiesis in adults.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding skeletal muscles and bone types:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Voluntary skeletal muscles are striated and multinucleated, whereas cardiac muscle is striated yet involuntary." },
            { id: "b", text: "The carpals (wrist) and tarsals (ankle) are classified as Short bones." },
            { id: "c", text: "Vertebrae and facial bones are classified as Irregular bones." },
            { id: "d", text: "Smooth (visceral) muscle in blood vessel walls is under conscious voluntary control." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are accurate anatomical classifications. (d) is false because smooth muscle is non-striated and strictly involuntary.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Fundamentals of Kinesiology and Biomechanics in Sports",
      description:
        "Unit VIII, Ch. 8 — Kinesiology vs Biomechanics, Anatomical Planes & Axes (Sagittal, Frontal, Transverse), Joint Movements (Flexion, Extension, Abduction, Adduction), and Centre of Gravity & Equilibrium.",
      htmlContent: `
        <h2>1. Kinesiology &amp; Sports Biomechanics</h2>
        <p><strong>Kinesiology</strong> (Greek <em>kinesis</em> = motion) is the scientific study of human movement from anatomical, physiological, and mechanical perspectives. <strong>Sports Biomechanics</strong> applies physics laws (kinematics and kinetics) to human motion to maximise athletic performance (e.g., optimal javelin release angle) and minimise injury risk.</p>

        <h2>2. Anatomical Planes &amp; Axes of Movement</h2>
        <p>Every body movement occurs <em>in</em> a <strong>Plane</strong> and rotates <em>around</em> a perpendicular <strong>Axis</strong>. Memorising the exact Plane&ndash;Axis pairings is fundamental for CBSE Class 11 &amp; 12:</p>
        <table>
          <thead>
            <tr>
              <th>Anatomical Plane</th>
              <th>Divides Body Into</th>
              <th>Perpendicular Axis</th>
              <th>Primary Movements &amp; Sports Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sagittal Plane</strong> (Median)</td>
              <td>Left &amp; Right halves</td>
              <td><strong>Frontal (Mediolateral) Axis</strong></td>
              <td><strong>Flexion &amp; Extension</strong> — Bicep curl, running stride, gymnastics somersault</td>
            </tr>
            <tr>
              <td><strong>Frontal Plane</strong> (Coronal)</td>
              <td>Front (Anterior) &amp; Back (Posterior)</td>
              <td><strong>Sagittal (Anteroposterior) Axis</strong></td>
              <td><strong>Abduction &amp; Adduction</strong> — Jumping jacks, cartwheel, lateral leg raise</td>
            </tr>
            <tr>
              <td><strong>Transverse Plane</strong> (Horizontal)</td>
              <td>Upper (Superior) &amp; Lower (Inferior)</td>
              <td><strong>Vertical (Longitudinal) Axis</strong></td>
              <td><strong>Rotation / Pronation / Supination</strong> — Golf swing, ice-skating pirouette, discus spin</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Fundamental Joint Movements</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Anatomical Movement Terms</span>
          <ul>
            <li><strong>Flexion vs Extension:</strong> Flexion <em>decreases</em> the angle between two bones at a joint (bending elbow/knee); Extension <em>increases</em> the angle back toward straight.</li>
            <li><strong>Abduction vs Adduction:</strong> Abduction moves a limb <em>away from</em> the body's midline ("abduct = take away"); Adduction brings it <em>back toward</em> the midline ("add = bring together").</li>
            <li><strong>Circumduction:</strong> Conical circular motion combining flexion, abduction, extension, and adduction (bowling arm in cricket).</li>
            <li><strong>Dorsiflexion &amp; Plantarflexion:</strong> Pulling toes upward toward the shin vs pointing toes downward (calf raise).</li>
          </ul>
        </div>

        <h2>4. Centre of Gravity (COG) &amp; Equilibrium</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Principles of Stability in Sports</span>
          <p><strong>Equilibrium</strong> occurs when the net sum of forces and torques acting on a body is zero (<em>Static</em> at rest; <em>Dynamic</em> while moving). Stability increases when:</p>
          <ol>
            <li><strong>Base of Support (BOS) is wider:</strong> Wrestlers widen their stance to resist takedowns.</li>
            <li><strong>Centre of Gravity (COG) is lower:</strong> A fielder or judo player bends their knees to drop COG closer to the ground.</li>
            <li><strong>Line of Gravity falls centrally inside the BOS:</strong> Leaning into a turn shifts COG inward to counter centrifugal effects.</li>
            <li><strong>Body Mass is greater:</strong> Heavier linemen have greater inertia against external pushes.</li>
          </ol>
        </div>

        <h2>5. Solved Biomechanical Case &amp; Exam Traps</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Plane, Axis &amp; Stability in Judo / Wrestling</span>
          <p><strong>Problem:</strong> Identify (a) the plane and axis during a sideways cartwheel, and (b) two mechanical adjustments a wrestler makes to resist being pushed over.</p>
          <p><strong>Solution:</strong> (a) A cartwheel moves laterally across the <strong>Frontal Plane</strong> around the <strong>Sagittal (Anteroposterior) Axis</strong>. (b) The wrestler widens feet (larger <strong>Base of Support</strong>) and bends knees/hips (lower <strong>Centre of Gravity</strong>) while keeping the Line of Gravity centred.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Plane–Axis Swapping Trap</span>
          <ul>
            <li><strong>Remember the Rule:</strong> An axis is always <em>perpendicular</em> to its plane! Thus, the <strong>Sagittal Plane</strong> pairs with the <strong>Frontal Axis</strong>, and the <strong>Frontal Plane</strong> pairs with the <strong>Sagittal Axis</strong>. Only Transverse pairs with Vertical.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Kinesiology & Biomechanics — Planes, Axes & Movements Sheet",
          description: "Zero-confusion lookup table for Sagittal/Frontal/Transverse planes and stability rules.",
          htmlContent: `
            <h2>Biomechanics — Quick Revision Sheet</h2>
            <ul>
              <li><strong>Sagittal Plane + Frontal Axis:</strong> Flexion / Extension (Running, Somersault).</li>
              <li><strong>Frontal Plane + Sagittal Axis:</strong> Abduction / Adduction (Jumping Jack, Cartwheel).</li>
              <li><strong>Transverse Plane + Vertical Axis:</strong> Internal/External Rotation (Pirouette, Discus Spin).</li>
              <li><strong>Stability Formula:</strong> Wider Base + Lower COG + Greater Mass = Higher Stability.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A swimmer performing a front-somersault flip turn moves through which anatomical plane and around which axis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Frontal plane about the Vertical axis" },
            { id: "b", text: "Sagittal plane about the Frontal (Mediolateral) axis" },
            { id: "c", text: "Transverse plane about the Sagittal axis" },
            { id: "d", text: "Frontal plane about the Sagittal axis" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A forward somersault involves flexion/extension dividing left and right halves—the Sagittal plane—rotating around the perpendicular Frontal (Mediolateral) axis.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Raising your arms sideways away from the torso during jumping jacks is an example of Adduction.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Moving a limb away from the midline is Abduction; bringing it back toward the midline is Adduction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An ice-skater spinning vertically on one skate rotates in which plane and around which axis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Transverse plane and Vertical axis" },
            { id: "b", text: "Sagittal plane and Vertical axis" },
            { id: "c", text: "Frontal plane and Sagittal axis" },
            { id: "d", text: "Transverse plane and Frontal axis" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Horizontal rotational movements such as spinning pirouettes occur in the Transverse plane around the Vertical (Longitudinal) axis.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL biomechanical actions that INCREASE an athlete's static stability:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Widening the stance to enlarge the Base of Support" },
            { id: "b", text: "Bending the knees to lower the Centre of Gravity" },
            { id: "c", text: "Keeping the Line of Gravity centred inside the Base of Support" },
            { id: "d", text: "Standing on tiptoes with feet pressed together" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Wider BOS, lower COG, and centred Line of Gravity all boost stability; standing on tiptoes shrinks BOS and raises COG, decreasing stability.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Bending the elbow upward to bring a dumbbell closer to the shoulder decreases the joint angle and is known as:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Extension" },
            { id: "b", text: "Flexion" },
            { id: "c", text: "Abduction" },
            { id: "d", text: "Plantarflexion" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Decreasing the angle between two bones at a joint (such as bending the elbow) is Flexion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a cricket fast bowler executing a bowling delivery or a discus thrower rotating the hip, moving the right arm across the body toward the midline in the Frontal plane is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Adduction" },
            { id: "b", text: "Abduction" },
            { id: "c", text: "Pronation" },
            { id: "d", text: "Dorsiflexion" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Adduction ('adding' back to midline) moves a limb toward the body's central axis in the frontal plane, whereas abduction moves it away.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During a standing calf-raise (rising up onto the balls of the feet), which anatomical movement occurs at the ankle joint and which lever class operates?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plantarflexion; Class II lever" },
            { id: "b", text: "Dorsiflexion; Class I lever" },
            { id: "c", text: "Circumduction; Class III lever" },
            { id: "d", text: "Eversion; Class I lever" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Pointing the toes downward / raising the heel is plantarflexion. The fulcrum is at the ball of the foot, load (body weight) acts in the middle, and effort (gastrocnemius via Achilles tendon) pulls at the heel—a Class II lever!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): A wrestler drops into a low, wide crouch with knees bent before defending a takedown. Reason (R): Lowering the Centre of Gravity (CG) and widening the Base of Support (BOS) significantly increases static and dynamic equilibrium.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Stability increases directly with wider base of support, lower centre of gravity, greater mass, and keeping the line of gravity inside the base.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Pronation of the forearm rotates the palm to face upward/forward (anatomical position), whereas Supination turns the palm downward/backward.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is the reverse: Supination turns the palm upward (like holding a bowl of soup), while Pronation rotates the radius over the ulna to face the palm downward.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements pairing anatomical planes with their perpendicular axes and sporting motions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sagittal plane divides left and right halves and rotates around the Frontal (mediolateral) axis (e.g., walking, bicep curl)." },
            { id: "b", text: "Frontal (coronal) plane divides anterior and posterior halves and rotates around the Sagittal (anteroposterior) axis (e.g., cartwheel, jumping jacks)." },
            { id: "c", text: "Transverse (horizontal) plane divides superior and inferior halves and rotates around the Vertical (longitudinal) axis (e.g., golf swing, discus spin)." },
            { id: "d", text: "Kinesiology focuses solely on psychological motivation and ignores joint mechanics." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are the exact plane-axis pairs in kinesiology. (d) is false because kinesiology is the scientific study of human body movement (anatomy + mechanics + physiology).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Psychology and Sports",
      description:
        "Unit IX, Ch. 9 — Sports Psychology, Growth vs Development, Adolescent problems & management, Thorndike's Laws of Motor Learning, Attention, and Team Cohesion.",
      htmlContent: `
        <h2>1. Psychology, Growth &amp; Adolescent Challenges</h2>
        <p><strong>Sports Psychology</strong> studies how psychological factors (motivation, arousal, attention, confidence, group dynamics) influence athletic performance and how participation shapes mental health.</p>
        <ul>
          <li><strong>Growth vs Development:</strong> <em>Growth</em> is quantitative, measurable physical increase (height, weight, bone length) that stops after maturity. <em>Development</em> is qualitative, lifelong functional improvement across cognitive, emotional, motor, and social domains.</li>
          <li><strong>Adolescence (13–19 years):</strong> Marked by rapid hormonal &amp; physical growth spurts, identity formation, mood swings, peer pressure, career/academic anxiety, and susceptibility to substance experimentation. Structured sports participation channels adolescent energy into discipline, resilience, and healthy peer bonding.</li>
        </ul>

        <h2>2. Motor Learning &amp; Thorndike's Laws of Learning</h2>
        <p><strong>Motor Learning</strong> is the relatively permanent improvement in movement skill accuracy and consistency resulting from practice and feedback. Edward Thorndike's three primary laws govern skill acquisition:</p>
        <table>
          <thead>
            <tr>
              <th>Law of Learning</th>
              <th>Core Psychological Principle</th>
              <th>Application in Sports Coaching</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Law of Readiness</strong></td>
              <td>Learning occurs best when the learner is physically, mentally, and emotionally prepared</td>
              <td>Proper warm-up, goal setting, and matching drill difficulty to player readiness</td>
            </tr>
            <tr>
              <td><strong>Law of Exercise</strong> (Use &amp; Disuse)</td>
              <td>Repetition strengthens neural motor pathways; lack of practice weakens skills</td>
              <td>Consistent deliberate drills (e.g., 100 basketball free throws) cement muscle memory</td>
            </tr>
            <tr>
              <td><strong>Law of Effect</strong></td>
              <td>Actions followed by satisfying outcomes are reinforced; frustrating outcomes weaken habits</td>
              <td>Positive reinforcement, constructive feedback, and celebrating small technical wins</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Attention, Concentration &amp; Team Cohesion</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Nideffer's Dimensions of Attention &amp; Team Cohesion</span>
          <ul>
            <li><strong>Attention Styles:</strong> Athletes shift between <em>Broad-External</em> (scanning entire football pitch), <em>Narrow-External</em> (focusing on cricket ball seam), <em>Broad-Internal</em> (strategic play analysis), and <em>Narrow-Internal</em> (pre-serve breath &amp; mental rehearsal).</li>
            <li><strong>Team Cohesion (Carron):</strong> A dynamic process reflected in a group's tendency to stick together:
              <ul>
                <li><strong>Task Cohesion:</strong> Degree to which teammates collaborate toward a shared performance goal (winning the championship).</li>
                <li><strong>Social Cohesion:</strong> Interpersonal liking, trust, and camaraderie off the field.</li>
              </ul>
            </li>
          </ul>
        </div>

        <h2>4. Solved Case &amp; Exam Traps</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Applying Laws of Learning &amp; Cohesion</span>
          <p><strong>Case:</strong> A school volleyball team has talented individual spikers who argue on court after unforced errors and skip basic passing drills. Diagnose the issues using Sports Psychology concepts.</p>
          <p><strong>Solution:</strong> (1) Skipping drills triggers the <strong>Law of Disuse</strong> (part of Thorndike's Law of Exercise), causing skill decay. (2) Blaming teammates damages both <strong>Social Cohesion</strong> and <strong>Task Cohesion</strong>. The coach should set shared team roles, use positive feedback (<strong>Law of Effect</strong>), and conduct trust-building small-sided games.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Misconceptions</span>
          <ul>
            <li><strong>Growth &ne; Development:</strong> Growth stops around age 18–21, whereas Development continues across the entire lifespan.</li>
            <li><strong>Task Cohesion Often Outweighs Social Cohesion:</strong> Teams with strong <em>Task Cohesion</em> (shared commitment to game plans) frequently win titles even if players are not best friends socially.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Psychology & Sports — Learning Laws, Attention & Cohesion Sheet",
          description: "Quick summary of Growth vs Development, Thorndike's laws, and team cohesion.",
          htmlContent: `
            <h2>Sports Psychology — Quick Sheet</h2>
            <ul>
              <li><strong>Thorndike's 3 Laws:</strong> Readiness (preparedness), Exercise (use strengthens, disuse weakens), Effect (positive reward reinforces skill).</li>
              <li><strong>Cohesion Types:</strong> Task Cohesion (shared goal execution) vs Social Cohesion (interpersonal bonding).</li>
              <li><strong>Adolescent Management:</strong> Channel energy via sports, empathetic guidance, peer support, and balanced life skills.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which of Thorndike's Laws of Learning states that motor skills strengthen with regular practice and deteriorate when neglected?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Law of Readiness" },
            { id: "b", text: "Law of Exercise (Use and Disuse)" },
            { id: "c", text: "Law of Effect" },
            { id: "d", text: "Law of Recency" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Thorndike's Law of Exercise comprises Use (practice strengthens stimulus-response bonds) and Disuse (lack of practice weakens them).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Human physical 'Growth' is qualitative and continues at the same pace throughout old age, whereas 'Development' stops at adulthood.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Physical Growth (height, size) is quantitative and stops at physical maturity, while Development (cognitive, emotional, motor) is qualitative and lifelong.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A football midfielder scanning the entire field to spot open teammates and defenders is using which attentional style?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Narrow-Internal" },
            { id: "b", text: "Broad-External" },
            { id: "c", text: "Narrow-External" },
            { id: "d", text: "Broad-Internal" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Scanning multiple external environmental cues (teammates, opponents, ball) simultaneously requires Broad-External attention.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL effective strategies to help adolescents manage emotional and behavioural stress through sports:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Promoting regular sports participation and physical fitness routines" },
            { id: "b", text: "Providing empathetic mentoring and positive reinforcement" },
            { id: "c", text: "Publicly shaming athletes after every minor mistake" },
            { id: "d", text: "Teaching constructive peer teamwork and goal setting" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Supportive mentoring, structured physical activity, and collaborative goals build adolescent resilience; public shaming harms self-esteem and increases anxiety.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When members of a cricket squad work together seamlessly to execute fielding tactics and win a tournament, they demonstrate high:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Task Cohesion" },
            { id: "b", text: "Somatotyping" },
            { id: "c", text: "Muscular Hypertrophy" },
            { id: "d", text: "Disuse Decay" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Task Cohesion reflects how unified a team is in pursuing shared performance objectives.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which developmental stage (roughly ages 12 to 18) is marked by rapid pubertal growth spurts, identity formation, heightened peer influence, and emotional sensitivity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Adolescence" },
            { id: "b", text: "Early Childhood" },
            { id: "c", text: "Infancy" },
            { id: "d", text: "Later Adulthood" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Adolescence (12–18 years, bridging childhood to adulthood) is the classic phase of rapid physical, hormonal, and identity transitions addressed in CBSE Ch. 9.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In motor learning, which of Thorndike's Laws states that a basketball player is far more likely to repeat a free-throw technique when it produces a satisfying swish and positive coaching feedback?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Law of Effect" },
            { id: "b", text: "Law of Readiness" },
            { id: "c", text: "Law of Exercise" },
            { id: "d", text: "Law of Primacy" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Law of Effect: behaviours followed by satisfying consequences are strengthened, while those followed by discomfort/failure weaken.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Positive self-talk, deep diaphragmatic breathing, and mental imagery help athletes perform reliably under final-minute championship pressure. Reason (R): These psychological techniques regulate sympathetic over-arousal and direct attention onto task-relevant cues instead of fear of failure.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Arousal control and attentional focus prevent 'choking' under stress by keeping focus on execution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Social Cohesion (interpersonal friendship and liking among teammates) and Task Cohesion are identical terms with no distinction in sports psychology.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Social cohesion reflects personal friendships off the field, whereas Task cohesion reflects shared commitment to achieving team performance goals (a team can have high task cohesion even without close off-field friendships).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements distinguishing Intrinsic Motivation from Extrinsic Motivation in sports:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Intrinsic motivation stems from internal enjoyment, curiosity, and personal mastery of a sport." },
            { id: "b", text: "Extrinsic motivation relies on external rewards such as trophies, cash prizes, medals, or public praise." },
            { id: "c", text: "Intrinsic motivation generally sustains long-term athlete adherence even when external rewards are absent." },
            { id: "d", text: "A sprinter training purely to win a sponsor's cash bonus is showing pure intrinsic motivation." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) accurately contrast intrinsic and extrinsic motivation. Training solely for a cash bonus is extrinsic motivation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Training and Doping in Sports",
      description:
        "Unit X, Ch. 10 — Principles of Sports Training (Overload, Specificity, Progression, Reversibility), Warming-up & Limbering down, Technique vs Tactics, and WADA/NADA Anti-Doping rules.",
      htmlContent: `
        <h2>1. Meaning &amp; Principles of Sports Training</h2>
        <p><strong>Sports Training</strong> is a systematic, scientifically planned pedagogical process aimed at achieving peak athletic performance. Effective programmes rest on core training principles:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Principles of Scientific Sports Training</span>
          <ul>
            <li><strong>Overload:</strong> To improve fitness, training load must exceed the body's accustomed baseline (via higher intensity, duration, or frequency).</li>
            <li><strong>Progressive Adaptation:</strong> Load must rise gradually; sudden spikes cause overtraining and stress fractures.</li>
            <li><strong>Specificity:</strong> Training adaptations match the specific sport, energy system, and muscle groups used (e.g., cyclists train leg power; swimmers train water propulsion).</li>
            <li><strong>Reversibility ("Use It or Lose It"):</strong> Stopping training reverses physiological gains within weeks.</li>
            <li><strong>Individuality &amp; Continuity:</strong> Plans must match age, gender, genetics, and recovery without prolonged breaks.</li>
          </ul>
        </div>

        <h2>2. Warming-Up, Limbering Down &amp; Skill/Technique/Style</h2>
        <ul>
          <li><strong>Warming-Up (General + Specific):</strong> Gradual low-intensity jogging and dynamic mobility before exercise. Raises muscle temperature, boosts blood flow &amp; oxygen delivery, improves nerve conduction, and cuts muscle-tear risk.</li>
          <li><strong>Limbering Down (Cooling Down):</strong> Gentle jogging and static stretching <em>after</em> intense effort. Prevents blood pooling in legs, speeds up <strong>lactic acid clearance</strong>, and normalises heart rate.</li>
          <li><strong>Skill vs Technique vs Style:</strong> <em>Skill</em> is an automated motor act (e.g., shooting a basketball); <em>Technique</em> is the biomechanically optimal way to perform it; <em>Style</em> is an athlete's personal flair (e.g., M.S. Dhoni's helicopter shot).</li>
        </ul>

        <h2>3. Doping, Prohibited Substances &amp; WADA / NADA</h2>
        <p><strong>Doping</strong> is the use of banned performance-enhancing substances or methods to gain an unfair advantage, endangering athlete health and violating the spirit of sport. The <strong>World Anti-Doping Agency (WADA, 1999)</strong> and India's <strong>National Anti-Doping Agency (NADA, 2005)</strong> enforce testing and strict liability rules.</p>
        <table>
          <thead>
            <tr>
              <th>Prohibited Class / Method</th>
              <th>Intended Performance Effect</th>
              <th>Severe Health Side-Effects</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Anabolic Androgenic Steroids</strong></td>
              <td>Rapid muscle mass &amp; strength gain</td>
              <td>Liver damage, heart disease, aggression, hormonal imbalance, infertility</td>
            </tr>
            <tr>
              <td><strong>Stimulants</strong> (Amphetamines)</td>
              <td>Alertness, masked fatigue, fast reaction</td>
              <td>Hypertension, arrhythmias, heatstroke, addiction</td>
            </tr>
            <tr>
              <td><strong>Peptide Hormones (EPO)</strong></td>
              <td>Stimulates RBC production &amp; <span class="note-formula">VO<sub>2</sub> max</span></td>
              <td>Blood thickening, stroke, heart attack</td>
            </tr>
            <tr>
              <td><strong>Diuretics (Masking Agents)</strong></td>
              <td>Rapid weight cut &amp; hiding other drugs in urine</td>
              <td>Severe dehydration, electrolyte imbalance, kidney failure</td>
            </tr>
            <tr>
              <td><strong>Beta-Blockers</strong></td>
              <td>Reduces hand tremors &amp; heart rate (archery/shooting)</td>
              <td>Dangerously low blood pressure, dizziness, bronchospasm</td>
            </tr>
            <tr>
              <td><strong>Blood Doping &amp; Gene Doping</strong></td>
              <td>Artificial RBC transfusion / genetic enhancement</td>
              <td>Clotting, infection, immune reactions, cancer risk</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Case &amp; Exam Traps</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case — Training Load &amp; Anti-Doping Compliance</span>
          <p><strong>Case:</strong> A state-level boxer takes an unprescribed over-the-counter "weight-loss diuretic" before weigh-in and skips cooling down after sparring. Identify two violations/risks.</p>
          <p><strong>Solution:</strong> (1) Diuretics are strictly prohibited by <strong>WADA/NADA</strong> both as weight-cutting shortcuts and masking agents; under WADA's <em>Strict Liability</em> principle, the athlete is responsible even for OTC products. (2) Skipping <strong>limbering down</strong> delays lactic acid removal and increases post-session muscle stiffness and dizziness.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution Points</span>
          <ul>
            <li><strong>Static Stretching Timing:</strong> Perform <em>dynamic</em> movements in warm-up and save prolonged <em>static stretching</em> for limbering down (cool-down) to avoid temporarily reducing explosive power before competition.</li>
            <li><strong>WADA vs NADA Founding Years:</strong> WADA = <strong>1999</strong> (headquarters Montreal, Canada); NADA India = <strong>2005</strong> (headquarters New Delhi).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Training & Doping — Principles & WADA Banned Classes Sheet",
          description: "Quick revision of training principles, cool-down benefits, and WADA substances.",
          htmlContent: `
            <h2>Training &amp; Doping — Quick Sheet</h2>
            <ul>
              <li><strong>Training Principles:</strong> Overload, Progression, Specificity, Reversibility, Continuity, Individuality.</li>
              <li><strong>Warm-up vs Limbering Down:</strong> Warm-up prepares body &amp; raises temperature; Limbering down clears lactic acid &amp; prevents blood pooling.</li>
              <li><strong>Agencies:</strong> WADA (1999, Montreal); NADA (2005, New Delhi).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which training principle explains why a swimmer loses aerobic endurance and stroke efficiency after taking a complete 6-week break from the pool?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Principle of Specificity" },
            { id: "b", text: "Principle of Reversibility" },
            { id: "c", text: "Principle of Overload" },
            { id: "d", text: "Principle of Individuality" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The Principle of Reversibility ('Use it or lose it') states that fitness adaptations reverse when training stimulus stops.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Limbering down (cooling down) after vigorous competition helps clear accumulated lactic acid and prevents venous blood pooling in the lower limbs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Gentle active recovery and stretching during limbering down maintain circulation to flush metabolites and gradually lower heart rate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which prohibited substance is abused by endurance athletes to boost red blood cell count and oxygen-carrying capacity, risking dangerous blood thickening and stroke?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Erythropoietin (EPO)" },
            { id: "b", text: "Beta-blocker" },
            { id: "c", text: "Vitamin C" },
            { id: "d", text: "Ibuprofen" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "EPO (Erythropoietin) stimulates bone marrow RBC production, elevating blood viscosity and stroke/cardiac risk.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding WADA, NADA, and prohibited doping substances:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "WADA stands for World Anti-Doping Agency, established in 1999." },
            { id: "b", text: "NADA is India's National Anti-Doping Agency, established in 2005." },
            { id: "c", text: "Diuretics are banned partly because they act as masking agents to hide other drugs." },
            { id: "d", text: "Anabolic steroids are permitted freely in all Olympic throwing events." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "WADA (1999), NADA (2005), and the ban on diuretics as masking agents are all correct. Anabolic steroids are strictly prohibited in all Olympic sports.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What distinguishes an athlete's 'Style' from 'Technique' in sports training?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Technique is the scientific/biomechanical execution; Style is the athlete's personal expression of that technique" },
            { id: "b", text: "Style is governed by WADA rules while Technique is illegal" },
            { id: "c", text: "Technique applies only to team games and Style only to swimming" },
            { id: "d", text: "There is no difference; both mean warming up" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Technique is the scientifically efficient standard method of executing a skill, whereas Style is the unique individual manner in which an athlete performs it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sports training principle dictates that a marathon runner must progressively increase weekly mileage or pace over training cycles to keep stimulating physiological adaptations?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Principle of Overload and Progression" },
            { id: "b", text: "Principle of Reversibility" },
            { id: "c", text: "Principle of Individual Differences" },
            { id: "d", text: "Principle of Warm-Up Only" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "To improve fitness, training stress must exceed habitual demand (Overload) and increase gradually (Progression) without causing overtraining injury.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do archers, shooters, and gymnasts sometimes illegally abuse Beta-blockers, and why are they banned by WADA in those precision sports?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They slow heart rate and reduce hand tremors, providing an unfair steadiness advantage" },
            { id: "b", text: "They rapidly build bulky skeletal muscle hypertrophy" },
            { id: "c", text: "They raise VO2 max by doubling red blood cell production" },
            { id: "d", text: "They mask urine tests as diuretics only" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Beta-blockers suppress adrenaline effects, lowering heart rate and calming fine motor tremors—unfairly aiding precision sports like archery and shooting.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Performing a general and sport-specific warm-up before intense competition reduces muscle strain injuries and improves reaction speed. Reason (R): Raising muscle temperature increases tissue elasticity, boosts synovial fluid lubrication, and accelerates nerve impulse conduction.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Warm-up elevates muscle temperature, lowers viscosity, increases blood flow and O2 dissociation, and primes neuromuscular pathways.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Diuretics are prohibited by WADA because athletes misuse them for rapid artificial weight loss in weight-class sports (such as boxing/wrestling) and to dilute urine to mask other banned drugs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Diuretics act as masking agents and induce severe dehydration, electrolyte imbalance, and kidney damage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements distinguishing 'Tactics' and 'Strategy' and safe training principles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Strategy is the overarching pre-match/pre-tournament game plan formulated before competition." },
            { id: "b", text: "Tactics are real-time on-field decisions and adjustments made during play in response to an opponent." },
            { id: "c", text: "Anabolic androgenic steroids increase muscle mass but risk liver toxicity, hypertension, hormonal imbalance, and aggressive mood swings." },
            { id: "d", text: "Principle of Specificity states that heavy bicep curls alone maximally improve 10,000m running VO2 max." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are core CBSE training & anti-doping concepts. (d) violates Specificity: training adaptations are specific to the muscles, energy systems, and movement patterns trained.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
