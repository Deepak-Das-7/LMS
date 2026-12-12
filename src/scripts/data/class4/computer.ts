import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS4_COMPUTER: SeedSubjectSpec = {
  name: "Computer & Digital Skills",
  description:
    "Preparatory ICT & Digital Literacy (Class 4) — Computer memory & storage (RAM, ROM, HDD/SSD, Pen Drive, Cloud), File Explorer & folder hierarchy, Word formatting & pictures, Presentations, Scratch Loops & Events, Internet & Browsers, and Cyber Hygiene.",
  books: [
    {
      title: "Class 4 Computer & Digital Skills — Storage, Productivity, Scratch & Cyber Guide",
      author: "EduPulse Preparatory ICT Faculty",
      publisher: "EduPulse NCF-SE Study Series",
      language: "English",
      description:
        "Complete Class 4 Computer handbook covering Memory & Storage units, File Explorer organization, Word Processor lists/alignment/images, Slide Presentations, Scratch Events & Loops, Web Browsers, and Cyber Hygiene.",
      fileName: "class4-computer-digital-skills-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Memory, Files, Word Processing & Slides (Ch. 1 - 4)",
          lines: [
            "1. Computer Memory & Storage: Bits & Bytes (8 bits = 1 Byte; KB, MB, GB, TB); Primary Memory (RAM - volatile workspace, ROM - permanent startup instructions); Secondary Storage (HDD, SSD, Pen Drive, Memory Card, Cloud Storage).",
            "2. Files, Folders & File Explorer: Folder hierarchy (tree structure), file extensions (.docx, .jpg, .mp3, .sb3), Create, Rename (F2), Copy, Move, Delete & Restore from Recycle Bin, Search.",
            "3. Document Formatting: Bulleted & Numbered lists, Alignment (Left, Center, Right, Justify), Line Spacing, Page Setup (Margins, Portrait/Landscape Orientation), Inserting & Wrapping Pictures.",
            "4. Creating Presentations: Slide deck, Title & Content layouts, Themes, inserting clear bullet points & pictures, Slide Sorter & Slide Show (F5).",
          ],
        },
        {
          heading: "Part II: Scratch Loops & Events, Internet & Cyber Hygiene (Ch. 5 - 7)",
          lines: [
            "5. Block Coding with Loops & Events: Events (when green flag clicked, when key pressed, when sprite clicked, broadcast message); Loops (repeat N, forever, nested loops for geometric patterns).",
            "6. Internet & Web Browsers: Network of networks, Website, Webpage, URL (web address), Hyperlink, Search Engine, Browser controls (Back, Forward, Refresh, Tabs, Bookmarks).",
            "7. Cyber Hygiene & Digital Kindness: Strong passwords, Privacy settings, Anti-cyberbullying (Think Before You Post: T-H-I-N-K), verifying information before sharing.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 4 Computer & Digital Skills — Unit Test 1 (Memory, File Explorer, Docs & Slides)",
      description:
        "Covers Chapters 1 to 4: Computer Memory & Storage, File Explorer, Word Document Formatting, and Creating Presentations.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Computer Memory & Storage Devices",
        "Working with Files, Folders & File Explorer",
        "Document Formatting in Word Processor",
        "Creating Presentations",
      ],
    },
    {
      title: "Class 4 Computer & Digital Skills — Unit Test 2 (Scratch Loops, Internet & Cyber Kindness)",
      description:
        "Covers Chapters 5 to 7: Block Coding with Loops & Events, Introduction to the Internet & Web Browsers, and Cyber Hygiene & Digital Kindness.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Block Coding with Loops & Events",
        "Introduction to the Internet & Web Browsers",
        "Cyber Hygiene & Digital Kindness",
      ],
    },
  ],
  chapters: [
    {
      title: "Computer Memory & Storage Devices",
      description:
        "Ch. 1 — Exploring Bits & Bytes, Primary Memory (RAM vs ROM), and Secondary/Cloud Storage devices (HDD, SSD, Pen Drive, Memory Card, Cloud).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; How Computers Remember!</h2>
        <p>Where do your saved Scratch games, photos, and school essays live inside a computer—and why do unsaved files vanish if the power cuts off suddenly? Every computer uses two different kinds of memory: fast <strong>Primary Memory</strong> for active work right now, and spacious <strong>Secondary Storage</strong> to keep files safe for years!</p>
        <ul>
          <li>Explain how computers measure data in <strong>Bits, Bytes, KB, MB, GB,</strong> and <strong>TB</strong>.</li>
          <li>Compare <strong>Primary Memory (RAM and ROM)</strong> and explain what <em>volatile</em> means.</li>
          <li>Choose the right <strong>Secondary or Cloud Storage</strong> device (HDD, SSD, Pen Drive, Memory Card, Cloud).</li>
        </ul>

        <h2>2. Data Units &amp; Primary vs Secondary Memory</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Memory Ladder: Bits to Terabytes</span>
          <p>Computers think using only two tiny digits—<strong>0</strong> and <strong>1</strong>—called <strong>Binary Digits (Bits)</strong>!</p>
          <ul>
            <li><span class="note-formula">8 Bits = 1 Byte</span> (stores 1 letter like <code>A</code>)</li>
            <li><span class="note-formula">1,024 Bytes = 1 Kilobyte (KB)</span> (a short text page)</li>
            <li><span class="note-formula">1,024 KB = 1 Megabyte (MB)</span> (a crisp photo or MP3 song)</li>
            <li><span class="note-formula">1,024 MB = 1 Gigabyte (GB)</span> (a full-length movie or large app)</li>
            <li><span class="note-formula">1,024 GB = 1 Terabyte (TB)</span> (huge hard drive holding lakhs of files!)</li>
          </ul>
        </div>

        <h3>Primary Memory (Inside the Motherboard)</h3>
        <ul>
          <li><strong>RAM (Random Access Memory):</strong> The computer's <em>study desk</em>! It holds the apps and files you are currently using so the CPU can reach them super fast. RAM is <strong>Volatile</strong>—when power turns off, everything in RAM is erased!</li>
          <li><strong>ROM (Read-Only Memory):</strong> Stores permanent built-in instructions that wake up the computer when you press Power (booting). ROM is <strong>Non-Volatile</strong>—it keeps its data even with zero power!</li>
        </ul>

        <h2>3. Memory &amp; Storage Devices Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Memory / Storage</th>
              <th>Type</th>
              <th>Volatile?</th>
              <th>Best Use / Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>RAM</strong></td>
              <td>Primary (Temporary)</td>
              <td>Yes (clears on power off)</td>
              <td>Running open apps like Paint, Browser, Scratch smoothly</td>
            </tr>
            <tr>
              <td><strong>ROM</strong></td>
              <td>Primary (Permanent)</td>
              <td>No (stays forever)</td>
              <td>Startup instructions to boot the OS</td>
            </tr>
            <tr>
              <td><strong>HDD (Hard Disk Drive)</strong></td>
              <td>Secondary (Spinning disk)</td>
              <td>No</td>
              <td>Large desktop storage (500 GB – 4 TB) for files &amp; games</td>
            </tr>
            <tr>
              <td><strong>SSD (Solid State Drive)</strong></td>
              <td>Secondary (Fast flash chips)</td>
              <td>No</td>
              <td>Modern laptops/PCs—boots Windows &amp; opens apps super fast!</td>
            </tr>
            <tr>
              <td><strong>Pen Drive / USB Flash</strong></td>
              <td>Portable Secondary</td>
              <td>No</td>
              <td>Carrying a school presentation from home to computer lab</td>
            </tr>
            <tr>
              <td><strong>Memory Card (SD Card)</strong></td>
              <td>Portable Secondary</td>
              <td>No</td>
              <td>Cameras, tablets, and smartphones</td>
            </tr>
            <tr>
              <td><strong>Cloud Storage</strong></td>
              <td>Online Storage (Internet)</td>
              <td>No (stored on secure servers)</td>
              <td>Google Drive / OneDrive—access homework from any device!</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples &amp; Storage Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Why Did My Unsaved Drawing Disappear?</span>
          <p><strong>Problem:</strong> Aarav drew for 20 minutes in Paint without clicking Save, and his laptop battery died completely. When he plugged it back in, his drawing was gone! Why?</p>
          <p><strong>Solution:</strong> While he was still drawing, the picture only lived in <strong>RAM</strong> (volatile temporary memory). Because he didn't click <strong>Save</strong> to copy it onto his permanent <strong>SSD / Hard Disk</strong>, RAM cleared when power went out!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Comparing File Sizes</span>
          <p><strong>Task:</strong> Arrange these storage units from <em>smallest</em> to <em>largest</em>: <code>500 MB, 2 TB, 400 KB, 8 GB</code>.</p>
          <p><strong>Solution:</strong> Remember <code>KB &lt; MB &lt; GB &lt; TB</code>! So from smallest to largest:<br/>
          <strong>400 KB &lt; 500 MB &lt; 8 GB &lt; 2 TB</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Pen Drive vs Cloud Storage</span>
          <p><strong>Question:</strong> Meera wants to submit her science project at school even if she forgets her Pen Drive at home. Which storage helps her?</p>
          <p><strong>Solution:</strong> <strong>Cloud Storage</strong> (like Google Drive or OneDrive)! If she saves her file to the Cloud at home, she can log in safely at school over the Internet and open it right away.</p>
        </div>

        <h2>5. Common Mistakes &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Memory Mix-Ups!</span>
          <ul>
            <li><strong>RAM vs Hard Disk/SSD:</strong> Saying "My laptop has 8 GB storage" when it actually has <em>8 GB RAM</em> and a <em>512 GB SSD</em>! RAM is your working desk size; SSD/HDD is your bookshelf size.</li>
            <li><strong>1 Byte = 8 Bits (not 10):</strong> Computer units grow by powers of 2 (8 bits; 1,024 per step for KB, MB, GB, TB).</li>
            <li><strong>Volatile = Forgetful without power:</strong> Only <strong>RAM</strong> is volatile; ROM, HDD, SSD, and Pen Drives keep data safely when switched off.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Memory & Storage — Unit Ladder & Quiz Sheet",
          description: "Quick comparison of RAM, ROM, SSD/HDD, and data size units.",
          htmlContent: `
            <h2>Memory &amp; Storage Quick Sheet</h2>
            <p><span class="note-formula">Bit &lt; Byte (8 bits) &lt; KB &lt; MB &lt; GB &lt; TB</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Memory Match</span>
              <ul>
                <li>Volatile temporary workspace &rarr; <strong>RAM</strong></li>
                <li>Permanent startup boot instructions &rarr; <strong>ROM</strong></li>
                <li>Fast flash internal drive (no moving disks) &rarr; <strong>SSD</strong></li>
                <li>Online storage accessed via Internet &rarr; <strong>Cloud Storage</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which type of computer memory is VOLATILE (loses all unsaved data when power turns off)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ROM" },
            { id: "b", text: "RAM" },
            { id: "c", text: "Pen Drive" },
            { id: "d", text: "SSD" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "RAM (Random Access Memory) is volatile temporary working memory; unsaved data in RAM disappears on power loss.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many Bits make 1 Byte?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 bits" },
            { id: "b", text: "8 bits" },
            { id: "c", text: "16 bits" },
            { id: "d", text: "100 bits" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "One Byte consists of 8 binary digits (bits).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which storage capacity is the LARGEST among the four options?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "500 KB" },
            { id: "b", text: "256 MB" },
            { id: "c", text: "64 GB" },
            { id: "d", text: "1 TB" },
          ],
          correctAnswers: ["d"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "1 Terabyte (TB) equals 1,024 Gigabytes (GB), making it larger than 64 GB, 256 MB, and 500 KB.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An SSD (Solid State Drive) stores files using fast electronic flash chips instead of spinning magnetic disks.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! SSDs have no moving mechanical parts, making them faster and more shock-resistant than older HDDs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL examples of NON-VOLATILE secondary or online storage:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hard Disk Drive (HDD)" },
            { id: "b", text: "Pen Drive" },
            { id: "c", text: "Cloud Storage (e.g., Google Drive)" },
            { id: "d", text: "RAM" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "HDD, Pen Drive, and Cloud Storage keep files permanently even when your computer is turned off; RAM is volatile.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does ROM stand for, and what is its main job inside a computer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Read-Only Memory — stores permanent startup instructions to boot the computer" },
            { id: "b", text: "Random Open Memory — deletes all files every night" },
            { id: "c", text: "Rapid Online Mouse — controls pointer speed" },
            { id: "d", text: "Removable Output Media — prints photos on paper" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "ROM stands for Read-Only Memory. It is non-volatile primary memory that keeps permanent boot instructions even without power.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which option arranges these storage sizes correctly from SMALLEST to LARGEST: 500 MB, 2 TB, 400 KB, 8 GB?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "400 KB < 500 MB < 8 GB < 2 TB" },
            { id: "b", text: "500 MB < 400 KB < 8 GB < 2 TB" },
            { id: "c", text: "8 GB < 2 TB < 400 KB < 500 MB" },
            { id: "d", text: "2 TB < 8 GB < 500 MB < 400 KB" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Following the memory ladder KB < MB < GB < TB, 400 KB is smallest, followed by 500 MB, 8 GB, and 2 TB.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aarav drew in Paint for 20 minutes without clicking Save, and his laptop battery died completely. Why was his drawing lost when he turned it back on?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "His drawing was only in volatile RAM and was never saved to permanent SSD/HDD storage" },
            { id: "b", text: "His ROM erased the Paint app permanently" },
            { id: "c", text: "Monitor screens delete saved files when unplugged" },
            { id: "d", text: "Pen drives erase pictures whenever batteries run low" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Unsaved work stays in temporary, volatile RAM. Clicking Save copies the file onto non-volatile secondary storage like an SSD or HDD.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "1 Kilobyte (KB) is equal to 1,024 Bytes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Computer storage units increase in steps of 1,024: 1 KB = 1,024 Bytes, 1 MB = 1,024 KB, and so on.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements comparing Primary Memory and Secondary Storage:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "RAM acts like a temporary study desk holding open apps for fast CPU access" },
            { id: "b", text: "Cloud Storage lets you access saved homework over the Internet from different devices" },
            { id: "c", text: "Memory cards (SD cards) are portable storage commonly used in cameras and smartphones" },
            { id: "d", text: "RAM keeps all unsaved work forever even when power is switched off" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "RAM is a fast temporary workspace, Cloud Storage works online across devices, and SD cards store data for cameras/phones. RAM is volatile and clears when power turns off.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Working with Files, Folders & File Explorer",
      description:
        "Ch. 2 — Organising school work cleanly using File Explorer: folder trees, file extensions, renaming (F2), copying, moving, searching, and restoring deleted files.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Becoming an Organisation Pro</h2>
        <p>Imagine throwing all your English notebooks, Science worksheets, maths tests, and art drawings into one giant messy pile on the floor—finding anything would take forever! Computers stay neat thanks to <strong>File Explorer</strong>, where you build tidy <strong>Folder Trees</strong> and recognise file types at a glance.</p>
        <ul>
          <li>Navigate <strong>File Explorer</strong> (Address Bar, Navigation Pane, File List, Search Box).</li>
          <li>Organise files in a logical <strong>Folder &amp; Subfolder hierarchy</strong>.</li>
          <li>Identify common <strong>file extensions</strong> (<code>.docx</code>, <code>.jpg</code>, <code>.mp3</code>, <code>.pdf</code>, <code>.sb3</code>).</li>
          <li>Perform file operations safely: <strong>Create, Rename (F2), Copy, Move, Search, Delete,</strong> and <strong>Restore</strong>.</li>
        </ul>

        <h2>2. Inside File Explorer &amp; Understanding File Extensions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">File Explorer Parts &amp; Hierarchy</span>
          <ul>
            <li><strong>Navigation Pane (Left):</strong> Shows drives (<code>C:</code>, <code>D:</code>) and main folders (<em>Desktop, Documents, Pictures, Downloads</em>) like a map.</li>
            <li><strong>Address Bar (Top):</strong> Shows your exact folder path, such as <code>Documents &gt; Class 4 &gt; Science</code>!</li>
            <li><strong>Subfolder:</strong> A folder tucked inside another folder to keep topics separate.</li>
            <li><strong>File Extension:</strong> The short 3- or 4-letter code after the dot (<code>.</code>) in a file's name that tells the OS which app should open it!</li>
          </ul>
        </div>

        <h2>3. Common File Extensions &amp; File Operations Table</h2>
        <table>
          <thead>
            <tr>
              <th>File Extension</th>
              <th>What Type of File Is It?</th>
              <th>Example Name</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>.docx</code> / <code>.odt</code></td>
              <td>Word Processor Document</td>
              <td><code>SolarSystem_Essay.docx</code></td>
            </tr>
            <tr>
              <td><code>.jpg</code> / <code>.png</code></td>
              <td>Picture / Drawing Image</td>
              <td><code>Butterfly_Paint.png</code></td>
            </tr>
            <tr>
              <td><code>.mp3</code> / <code>.wav</code></td>
              <td>Audio / Music / Voice Recording</td>
              <td><code>SchoolAnthem.mp3</code></td>
            </tr>
            <tr>
              <td><code>.mp4</code></td>
              <td>Video File</td>
              <td><code>ScienceExperiment.mp4</code></td>
            </tr>
            <tr>
              <td><code>.pdf</code></td>
              <td>Portable Document Format (Read-friendly book/sheet)</td>
              <td><code>Class4_Timetable.pdf</code></td>
            </tr>
            <tr>
              <td><code>.sb3</code></td>
              <td>Scratch 3 Coding Project</td>
              <td><code>SpaceGame.sb3</code></td>
            </tr>
          </tbody>
        </table>
        <p>Quick file shortcuts: <span class="note-formula">F2 = Rename | Ctrl+C = Copy | Ctrl+X = Cut (Move) | Ctrl+V = Paste | Ctrl+F = Search</span></p>

        <h2>4. Worked Examples &amp; File Explorer Missions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Building a Clean Class 4 Folder Tree</span>
          <p><strong>Goal:</strong> Organise Riya's files for English, Maths, and Scratch inside <code>Documents</code>.</p>
          <ol>
            <li>Open <strong>File Explorer</strong> (<code>Win + E</code>) and click <strong>Documents</strong>.</li>
            <li>Click <strong>New Folder</strong> and name it <code>Class 4</code>, then double-click to open it.</li>
            <li>Inside <code>Class 4</code>, create three <strong>subfolders</strong>: <code>English</code>, <code>Mathematics</code>, and <code>Scratch Projects</code>.</li>
            <li>Now <code>Documents &gt; Class 4 &gt; Mathematics</code> holds only Maths files!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Copy vs Move (Cut)</span>
          <p><strong>Question:</strong> Kabir wants a copy of <code>RepublicDay.png</code> on his Pen Drive to show at school, while ALSO keeping the original on his home computer. Should he use <em>Copy</em> or <em>Cut</em>?</p>
          <p><strong>Solution:</strong> Use <strong>Copy (Ctrl + C)</strong> and <strong>Paste (Ctrl + V)</strong> onto the Pen Drive! <em>Copy</em> creates a second duplicate while leaving the original safe at home, whereas <em>Cut (Ctrl + X)</em> would remove it from the computer.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Finding a Misplaced File Fast</span>
          <p><strong>Problem:</strong> Sanya saved <code>VolcanoNotes.docx</code> somewhere in <code>Documents</code> last week and forgot which subfolder it is in.</p>
          <p><strong>Solution:</strong> Open <code>Documents</code> in File Explorer, click the <strong>Search box</strong> at the top-right, type <code>Volcano</code>, and press <strong>Enter</strong>! File Explorer searches every subfolder automatically.</p>
        </div>

        <h2>5. Common Mistakes &amp; File Safety Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out When Renaming or Deleting!</span>
          <ul>
            <li><strong>Never delete or alter the dot extension</strong> (like changing <code>.png</code> to <code>.mp3</code>) when renaming—just edit the name part before the dot!</li>
            <li><strong>Permanent Delete Trap:</strong> Normal <code>Delete</code> moves files to the <em>Recycle Bin</em> (recoverable), whereas <code>Shift + Delete</code> deletes them permanently! Avoid <code>Shift + Delete</code> unless you are 100% certain.</li>
            <li><strong>Always Eject Safely:</strong> Before pulling out a Pen Drive, click <em>Safely Remove Hardware &amp; Eject</em> on the System Tray so files don't get corrupted.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "File Explorer & Extensions — Practice Sheet",
          description: "Quick match of file extensions, folder paths, and File Explorer shortcuts.",
          htmlContent: `
            <h2>File Explorer Quick Reference</h2>
            <p><span class="note-formula">Win+E = Open File Explorer</span> | <span class="note-formula">F2 = Rename</span> | <span class="note-formula">Ctrl+X = Move (Cut)</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Spot the File Type</span>
              <ul>
                <li><code>Tiger_Sketch.jpg</code> &rarr; <strong>Image File</strong></li>
                <li><code>MazeRunner.sb3</code> &rarr; <strong>Scratch 3 Project</strong></li>
                <li><code>Story_Draft.docx</code> &rarr; <strong>Word Document</strong></li>
                <li><code>Poem_Audio.mp3</code> &rarr; <strong>Audio File</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which key is the shortcut to RENAME a selected file or folder in Windows File Explorer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "F2" },
            { id: "b", text: "Spacebar" },
            { id: "c", text: "Caps Lock" },
            { id: "d", text: "Esc" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Pressing F2 lets you immediately rename the selected file or folder cleanly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If you see a file named 'SolarSystem.sb3', which program was used to create it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "MS Paint" },
            { id: "b", text: "Scratch 3" },
            { id: "c", text: "Calculator" },
            { id: "d", text: "Audio Recorder" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The .sb3 file extension stands for Scratch 3 coding projects.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using Cut (Ctrl + X) and Paste (Ctrl + V) creates a duplicate copy while leaving the original file in the old folder.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Cut + Paste MOVES the file to the new folder and removes it from the old folder. Copy (Ctrl + C) + Paste keeps both copies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about organising files in File Explorer:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A subfolder is a folder placed inside another folder" },
            { id: "b", text: "The Search box helps locate lost files across subfolders" },
            { id: "c", text: ".jpg and .png are common image file extensions" },
            { id: "d", text: "You should pull out a Pen Drive immediately while a file is still copying" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Subfolders, Search, and .jpg/.png extensions are all valid File Explorer concepts; always wait and safely eject a Pen Drive after copying finishes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where does a file go when you delete it normally using the Delete key (without holding Shift)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To the Recycle Bin, where it can still be restored" },
            { id: "b", text: "Straight onto a Pen Drive" },
            { id: "c", text: "Into the Control Panel" },
            { id: "d", text: "It is converted into an .mp3 audio file" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A normal Delete moves the file to the Recycle Bin so you can restore it if you deleted it by mistake.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In File Explorer, what does the Address Bar at the top of the window display?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Your exact current folder path, such as Documents > Class 4 > Science" },
            { id: "b", text: "Your home postal address" },
            { id: "c", text: "The battery percentage of your laptop" },
            { id: "d", text: "Only files that have been permanently erased" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Address Bar shows the breadcrumb path of folders leading to your currently opened location.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Kabir wants to put a copy of 'RepublicDay.png' onto his Pen Drive while ALSO keeping the original on his home computer. Which shortcuts should he use?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ctrl + C (Copy) and Ctrl + V (Paste)" },
            { id: "b", text: "Ctrl + X (Cut) and Ctrl + V (Paste)" },
            { id: "c", text: "Shift + Delete" },
            { id: "d", text: "F2 followed by Backspace" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Copy (Ctrl + C) and Paste (Ctrl + V) creates a duplicate on the Pen Drive while keeping the original file on the computer.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Pressing Shift + Delete sends a file to the Recycle Bin so you can easily restore it later.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Shift + Delete bypasses the Recycle Bin and deletes the file permanently.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct matches between file extensions and their file types:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: ".docx — Word Processor Document" },
            { id: "b", text: ".mp3 — Audio or music recording" },
            { id: "c", text: ".pdf — Portable Document Format book or sheet" },
            { id: "d", text: ".mp4 — Scratch 3 coding project" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            ".docx is a Word document, .mp3 is audio, and .pdf is a Portable Document Format file. .mp4 is a video file (Scratch 3 uses .sb3).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Document Formatting in Word Processor",
      description:
        "Ch. 3 — Formatting polished reports and posters using Bulleted & Numbered Lists, Text Alignment, Page Setup (Margins & Orientation), and Inserting Pictures.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Making Documents Look Magazine-Ready!</h2>
        <p>In Class 3, you learned how to make words bold, colourful, and underlined. Now in Class 4, let's learn how to structure an entire page like a real editor! Using <strong>Lists</strong>, <strong>Alignment</strong>, <strong>Page Setup</strong>, and <strong>Pictures</strong>, your science project or class magazine article will look crisp, balanced, and easy to read.</p>
        <ul>
          <li>Create neat <strong>Bulleted Lists</strong> (for points in any order) and <strong>Numbered Lists</strong> (for ordered steps).</li>
          <li>Align paragraphs neatly using <strong>Left, Center, Right,</strong> and <strong>Justify</strong>.</li>
          <li>Set up a page using <strong>Margins</strong> and <strong>Orientation (Portrait vs Landscape)</strong>.</li>
          <li>Insert pictures and adjust <strong>Text Wrapping</strong> so text flows cleanly around images.</li>
        </ul>

        <h2>2. Lists, Alignment, Page Setup &amp; Images</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Document Layout Tools</span>
          <ul>
            <li><strong>Bulleted List:</strong> Uses dots, ticks, or squares (&bull;) for items where order doesn't matter (e.g., packing list, fruit names).</li>
            <li><strong>Numbered List:</strong> Uses <code>1, 2, 3...</code> for steps or rankings where sequence matters (e.g., recipes, instructions).</li>
            <li><strong>Alignment:</strong> Controls how text lines up between the left and right margins.</li>
            <li><strong>Page Orientation:</strong> <strong>Portrait</strong> stands taller than wide (great for letters and essays); <strong>Landscape</strong> lies wider than tall (great for certificates, banners, and wide posters!).</li>
            <li><strong>Page Margins:</strong> The blank white border space around the four edges of the page so printed text doesn't touch the paper edge.</li>
          </ul>
        </div>

        <h2>3. Alignment &amp; Picture Wrapping Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Feature / Option</th>
              <th>Shortcut / Setting</th>
              <th>Best Used For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Align Left</strong></td>
              <td><code>Ctrl + L</code></td>
              <td>Normal paragraphs, letters, and story text</td>
            </tr>
            <tr>
              <td><strong>Center Align</strong></td>
              <td><code>Ctrl + E</code></td>
              <td>Main titles, poem stanzas, certificates, invitations</td>
            </tr>
            <tr>
              <td><strong>Align Right</strong></td>
              <td><code>Ctrl + R</code></td>
              <td>Dates, page numbers, or signature lines on the right</td>
            </tr>
            <tr>
              <td><strong>Justify</strong></td>
              <td><code>Ctrl + J</code></td>
              <td>Neat newspaper/textbook-style paragraphs straight on BOTH edges</td>
            </tr>
            <tr>
              <td><strong>Insert &rarr; Pictures</strong></td>
              <td>Toolbar / Insert tab</td>
              <td>Adding diagrams, photos, or school logos into a report</td>
            </tr>
            <tr>
              <td><strong>Text Wrapping (Square / Tight)</strong></td>
              <td>Layout Options on image</td>
              <td>Lets paragraph text wrap neatly beside a picture instead of leaving big gaps</td>
            </tr>
          </tbody>
        </table>
        <p>Alignment shortcuts: <span class="note-formula">Ctrl+L (Left) | Ctrl+E (Center) | Ctrl+R (Right) | Ctrl+J (Justify)</span></p>

        <h2>4. Worked Examples: Formatting Real Class Projects</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Formatting a Science Report on "Parts of a Plant"</span>
          <p><strong>Goal:</strong> Make a one-page report with a centred title, justified body text, bulleted plant parts, and a neat leaf picture beside the text.</p>
          <ol>
            <li>Select the title <code>Parts of a Plant</code> and press <strong>Ctrl + E</strong> to <strong>Center</strong> it.</li>
            <li>Select the intro paragraph and press <strong>Ctrl + J</strong> to <strong>Justify</strong> both edges cleanly.</li>
            <li>List Root, Stem, Leaf, Flower, and Fruit using a <strong>Bulleted List</strong>.</li>
            <li>Click <strong>Insert &rarr; Pictures</strong> to add a plant diagram, then set <strong>Wrap Text = Square</strong> so you can drag it smoothly to the right side of the bullets!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Picking Portrait vs Landscape Orientation</span>
          <p><strong>Question:</strong> Aarav is designing a wide <em>"Annual Sports Day Certificate"</em>, while Diya is typing a 2-page <em>"Essay on Clean India"</em>. Which Page Orientation should each choose?</p>
          <p><strong>Solution:</strong> Aarav should pick <strong>Landscape</strong> (wide sideways page) for his certificate, and Diya should keep <strong>Portrait</strong> (tall vertical page) for her essay!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Bulleted vs Numbered List</span>
          <p><strong>Question:</strong> Should you use a <em>Bulleted List</em> or a <em>Numbered List</em> for: (A) Ingredients to buy for lemonade, and (B) Steps to log into your school LMS?</p>
          <p><strong>Solution:</strong> (A) <strong>Bulleted List</strong> (you can buy lemons, sugar, and mint in any order); (B) <strong>Numbered List</strong> (you must open the site, enter username, then password in exact order!).</p>
        </div>

        <h2>5. Common Mistakes &amp; Editor Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Formatting Mistakes to Avoid!</span>
          <ul>
            <li><strong>Don't press Spacebar 20 times to centre a title!</strong> Spaces shift unevenly across screens and printers—always use <strong>Center Align (Ctrl + E)</strong>!</li>
            <li><strong>Resize pictures from the CORNER handles</strong> (not the top or side handles) so your photo doesn't get squished or stretched!</li>
            <li><strong>Notice Ctrl+E for Center:</strong> Remember <code>Ctrl + C</code> is already Copy, so Word Processors use <strong>Ctrl + E</strong> (c<u>E</u>nter) for Center alignment!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Word Formatting — Layout & Shortcut Sheet",
          description: "Quick reference for alignments, orientation, lists, and image wrapping.",
          htmlContent: `
            <h2>Word Document Layout Sheet</h2>
            <p><span class="note-formula">Ctrl+E = Center</span> | <span class="note-formula">Ctrl+J = Justify</span> | <span class="note-formula">Portrait = Tall</span> | <span class="note-formula">Landscape = Wide</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Pro Editor Rules</span>
              <ol>
                <li>Use <strong>Center Align</strong> instead of typing extra spaces.</li>
                <li>Resize images from the <strong>corner</strong> to keep proportions natural.</li>
                <li>Set <strong>Square / Tight</strong> text wrapping to place text neatly beside images.</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which keyboard shortcut aligns a selected title cleanly to the CENTER of the page?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ctrl + C" },
            { id: "b", text: "Ctrl + E" },
            { id: "c", text: "Ctrl + L" },
            { id: "d", text: "Ctrl + R" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ctrl + E applies Center Alignment (because Ctrl + C is reserved for Copy).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Page Orientation makes the page WIDER than it is tall (best for certificates and wide banners)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Portrait" },
            { id: "b", text: "Landscape" },
            { id: "c", text: "Justify" },
            { id: "d", text: "Bulleted" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Landscape orientation positions the page horizontally (wider than tall), while Portrait is vertical (taller than wide).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Pressing the Spacebar many times is the best way to centre a heading in a word processor.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Manual spaces cause uneven alignment; always use the Center Align tool (Ctrl + E).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about formatting documents:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Numbered lists are best for ordered step-by-step instructions" },
            { id: "b", text: "Justify (Ctrl + J) makes both left and right edges of a paragraph straight" },
            { id: "c", text: "Resizing an image from its corner keeps its natural proportions" },
            { id: "d", text: "Margins remove all white border space so text touches the paper edge" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Numbered lists show step order, Justify aligns both edges, and corner resizing prevents distortion. Margins add (not remove) clean white border space.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which type of list is best when writing items whose order does NOT matter, such as fruits to pack for a picnic?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bulleted List" },
            { id: "b", text: "Numbered List" },
            { id: "c", text: "Landscape Orientation" },
            { id: "d", text: "Right Alignment" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Bulleted lists use dots or symbols for unordered items, whereas Numbered lists (1, 2, 3...) are used for ordered steps.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which feature lets paragraph text flow neatly around an inserted picture instead of leaving big blank gaps?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Text Wrapping (such as Square or Tight)" },
            { id: "b", text: "Page Margins" },
            { id: "c", text: "Caps Lock" },
            { id: "d", text: "Shift + Delete" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Setting Text Wrapping to Square or Tight wraps paragraph lines smoothly beside the picture.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Diya is typing a 2-page school essay and wants the date neatly aligned to the right edge at the top. Which alignment shortcut and page orientation should she use?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ctrl + R for Right Align, and Portrait orientation for the essay" },
            { id: "b", text: "Ctrl + L for Right Align, and Landscape orientation for the essay" },
            { id: "c", text: "Ctrl + E for Right Align, and Square Wrapping for the essay" },
            { id: "d", text: "Ctrl + J for Right Align, and Spacebar for centering" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ctrl + R aligns text like dates or page numbers to the right edge, and Portrait (taller than wide) is standard for essays and letters.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a Word Processor, Ctrl + L aligns text to the Left margin.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Ctrl + L applies Left alignment, which is used for standard paragraphs and letters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL good formatting practices when creating a school science report in a Word Processor:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keep Page Margins so printed text has clean white borders around the edges" },
            { id: "b", text: "Use a Numbered List for step-by-step experiment instructions" },
            { id: "c", text: "Apply Center alignment (Ctrl + E) to the main report heading" },
            { id: "d", text: "Drag only the side handle of a photo so the image looks squished or stretched" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Margins protect page borders, Numbered lists show exact step order, and Ctrl+E centres titles cleanly. Always resize photos from corner handles to keep proportions natural.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Creating Presentations",
      description:
        "Ch. 4 — Designing clear, engaging slide decks in PowerPoint / LibreOffice Impress using slides, layouts, themes, concise bullet points, and images.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Storytelling With Slides!</h2>
        <p>Have you ever seen a teacher explain a chapter using big colourful screens with short points and clear diagrams? That is a <strong>Digital Presentation</strong> made with programs like <strong>Microsoft PowerPoint</strong>, <strong>LibreOffice Impress</strong>, or <strong>Google Slides</strong>! Unlike a long essay in Word, a presentation uses bite-sized pages called <strong>Slides</strong> to support a speaker.</p>
        <ul>
          <li>Understand the key parts of a presentation: <strong>Slide, Slide Deck, Placeholder, Theme,</strong> and <strong>Layout</strong>.</li>
          <li>Choose the right <strong>Slide Layout</strong> (Title Slide, Title &amp; Content, Two Content).</li>
          <li>Apply a consistent <strong>Theme</strong>, insert images neatly, and run a full-screen <strong>Slide Show (F5)</strong>.</li>
        </ul>

        <h2>2. Building Blocks of a Presentation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Presentation Vocabulary</span>
          <ul>
            <li><strong>Slide:</strong> One single screen/page inside a presentation.</li>
            <li><strong>Presentation (Slide Deck):</strong> A collection of slides arranged in order to explain a topic.</li>
            <li><strong>Placeholder:</strong> Dotted boxes on a new slide ready for you to click and type a Title, Bullet List, or add an Image.</li>
            <li><strong>Slide Layout:</strong> The arrangement of placeholders on a slide (e.g., <em>Title Slide</em> for Slide 1; <em>Title and Content</em> for normal slides).</li>
            <li><strong>Theme:</strong> A ready-made design package giving matching background colours, fonts, and styles to every slide!</li>
          </ul>
        </div>

        <h2>3. Slide Layouts &amp; View Modes Table</h2>
        <table>
          <thead>
            <tr>
              <th>Layout / View</th>
              <th>Shortcut / Where</th>
              <th>What It Is Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Title Slide</strong></td>
              <td>First slide (Slide 1)</td>
              <td>Big topic title + presenter's name &amp; class</td>
            </tr>
            <tr>
              <td><strong>Title and Content</strong></td>
              <td>Most inside slides</td>
              <td>Heading on top + 3 to 5 short bullet points (or a chart/image)</td>
            </tr>
            <tr>
              <td><strong>Two Content</strong></td>
              <td>Comparison slides</td>
              <td>Bullets on the left + matching diagram or photo on the right</td>
            </tr>
            <tr>
              <td><strong>New Slide</strong></td>
              <td><code>Ctrl + M</code></td>
              <td>Quickly adds a fresh slide to your deck</td>
            </tr>
            <tr>
              <td><strong>Normal View</strong></td>
              <td>Default workspace</td>
              <td>Editing individual slides with thumbnails on the left</td>
            </tr>
            <tr>
              <td><strong>Slide Sorter View</strong></td>
              <td>Bottom view bar</td>
              <td>Seeing all slides as mini cards to reorder or delete easily</td>
            </tr>
            <tr>
              <td><strong>Slide Show View</strong></td>
              <td>Press <code>F5</code> (<code>Esc</code> to exit)</td>
              <td>Full-screen presentation mode for the audience</td>
            </tr>
          </tbody>
        </table>
        <p>Golden presentation rule: <span class="note-formula">Short Bullets + Big Readable Font + Clear Picture = Great Slide!</span></p>

        <h2>4. Worked Examples: Designing an Awesome 4-Slide Deck</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Planning a "Solar System" Presentation</span>
          <p><strong>Goal:</strong> Build a neat 4-slide presentation for science class.</p>
          <ol>
            <li><strong>Slide 1 (Title Slide):</strong> Title: <code>Our Solar System</code>; Subtitle: <code>By Kabir, Class 4B</code>.</li>
            <li><strong>Slide 2 (Title &amp; Content):</strong> Heading: <code>The Sun &amp; Inner Planets</code> + 4 short bullets (Mercury, Venus, Earth, Mars).</li>
            <li><strong>Slide 3 (Two Content):</strong> Left box: 3 facts about Saturn's rings; Right box: crisp picture of Saturn.</li>
            <li><strong>Slide 4 (Title &amp; Content):</strong> <code>Thank You! Questions?</code> — then press <strong>F5</strong> to preview in full screen!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Fixing a Crowded "Wall of Text" Slide</span>
          <p><strong>Problem:</strong> Meera copied a 12-line paragraph onto Slide 2 in tiny <code>10 pt</code> text. Nobody sitting at the back of the room can read it!</p>
          <p><strong>Solution:</strong> Cut the paragraph down to <strong>4 short bullet points</strong> (around 5–7 words per bullet) and raise the font size to at least <strong>24 pt</strong>! Remember: slides show <em>key clues</em> while the speaker explains the full story aloud.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Reordering Mixed-Up Slides</span>
          <p><strong>Task:</strong> Rohan noticed his Slide 4 ("Conclusion") accidentally ended up as Slide 2! How can he fix the order fast?</p>
          <p><strong>Solution:</strong> Switch to <strong>Slide Sorter View</strong> (or drag the thumbnail in the left pane) and drag Slide 2 cleanly down to position 4!</p>
        </div>

        <h2>5. Common Mistakes &amp; Presentation Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Presentation Pitfalls to Avoid!</span>
          <ul>
            <li><strong>Too much text on one slide:</strong> Never paste full essays onto slides—follow the <em>"short bullets, big fonts"</em> rule!</li>
            <li><strong>Low colour contrast:</strong> Yellow text on a white background is nearly invisible! Use dark text on light backgrounds or bright white text on dark backgrounds.</li>
            <li><strong>Ctrl+M vs Ctrl+N:</strong> <code>Ctrl + N</code> opens a whole <em>new file</em>; <code>Ctrl + M</code> adds a <em>new slide</em> inside your current deck!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Presentations — Slide Design & Shortcuts Sheet",
          description: "Quick checklist of slide layouts, shortcuts, and design rules.",
          htmlContent: `
            <h2>Slide Design Quick Sheet</h2>
            <p><span class="note-formula">Ctrl+M = New Slide</span> | <span class="note-formula">F5 = Start Slide Show</span> | <span class="note-formula">Esc = Exit Show</span></p>
            <div class="note-box note-box-violet">
              <span class="note-box-title">5 Rules for Top-Notch Slides</span>
              <ol>
                <li>Start with a clean <strong>Title Slide</strong>.</li>
                <li>Use 1 consistent <strong>Theme</strong> across the whole deck.</li>
                <li>Keep bullets short and font size large (24 pt+).</li>
                <li>Use high-contrast text and background colours.</li>
                <li>Preview with <strong>F5</strong> before presenting to the class!</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which function key starts a full-screen Slide Show from the first slide in PowerPoint / LibreOffice Impress?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "F2" },
            { id: "b", text: "F5" },
            { id: "c", text: "Esc" },
            { id: "d", text: "Tab" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Pressing F5 launches Slide Show view from the beginning; Esc exits Slide Show view.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the dotted boxes on a blank slide layout where you click to type titles or add pictures called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Placeholders" },
            { id: "b", text: "Browsers" },
            { id: "c", text: "Routers" },
            { id: "d", text: "File Extensions" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Placeholders are the pre-positioned dotted containers on a slide layout for text, pictures, or charts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Pasting a full 15-line paragraph in tiny text onto a single slide makes a great presentation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Good slides use short bullet points in large, readable fonts alongside clear visuals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about creating presentations:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A Theme applies matching colours and fonts across your slides" },
            { id: "b", text: "Slide Sorter View lets you see all slides together and reorder them easily" },
            { id: "c", text: "Ctrl + M inserts a new slide into the current presentation" },
            { id: "d", text: "Light grey text on a white background gives the clearest contrast" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Themes keep design consistent, Slide Sorter helps reorder slides, and Ctrl+M adds a new slide. High contrast (dark on light or light on dark) is needed for readability.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Slide Layout is usually chosen for Slide 1 to display the main presentation title and the presenter's name?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Title Slide" },
            { id: "b", text: "Two Content" },
            { id: "c", text: "Blank Slide" },
            { id: "d", text: "Slide Sorter" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Title Slide layout gives prominent placeholders for the main topic title and subtitle (name and class).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the difference between pressing Ctrl + M and Ctrl + N in presentation software?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ctrl + M adds a new slide to the current deck, while Ctrl + N opens a brand-new presentation file" },
            { id: "b", text: "Ctrl + M deletes a slide, while Ctrl + N starts the Slide Show" },
            { id: "c", text: "Ctrl + M changes the font colour, while Ctrl + N prints the deck" },
            { id: "d", text: "Both shortcuts do the exact same thing" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ctrl + M inserts a new slide inside your open deck, whereas Ctrl + N creates an entirely new presentation file.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rohan wants to show 3 short facts about Saturn on the left side of a slide and a photo of Saturn on the right side. Which Slide Layout is built for this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Two Content" },
            { id: "b", text: "Title Slide" },
            { id: "c", text: "Slide Show View" },
            { id: "d", text: "Portrait Layout" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Two Content layout places two side-by-side placeholders, ideal for pairing bullet points with an image or comparing two items.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Pressing the Esc key exits full-screen Slide Show mode and returns you to editing mode.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! F5 starts the full-screen Slide Show from Slide 1, and Esc exits Slide Show view.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL design choices that make a presentation easy to read for classmates sitting at the back of the classroom:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Using short bullet points (around 5 to 7 words each) instead of long paragraphs" },
            { id: "b", text: "Keeping body text at 24 pt or larger" },
            { id: "c", text: "Using high-contrast colours such as dark text on a light background" },
            { id: "d", text: "Placing bright yellow text on a plain white background" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Short bullets, large 24 pt+ fonts, and high-contrast colours ensure clear readability. Yellow on white has poor contrast and is hard to see.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Block Coding with Loops & Events",
      description:
        "Ch. 5 — Leveling up in Scratch with Event triggers (key press, sprite click, broadcast), Repeat vs Forever loops, and drawing geometric shapes with Pen/Motion.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Making Interactive Stories &amp; Patterns</h2>
        <p>In Class 3, you ran scripts using the Green Flag and moved Sprites with Motion and Looks blocks. In Class 4, let's turn your animations into <strong>interactive games and geometric art</strong>! Using <strong>Events</strong> (triggers like pressing arrow keys or clicking a sprite) and <strong>Loops</strong> (<code>repeat</code> and <code>forever</code>), your Scratch sprites will respond to the player and draw stars, squares, and spirals automatically!</p>
        <ul>
          <li>Use multiple <strong>Event blocks</strong>: <code>when green flag clicked</code>, <code>when [key] pressed</code>, <code>when this sprite clicked</code>, and <code>broadcast</code>.</li>
          <li>Tell the difference between a <strong>Counted Loop (<code>repeat N</code>)</strong> and an <strong>Infinite Loop (<code>forever</code>)</strong>.</li>
          <li>Use the <strong>Turn angle formula</strong> (<code>360 &divide; number of sides</code>) inside a loop to draw regular polygons!</li>
        </ul>

        <h2>2. Events (Yellow) &amp; Loops (Orange)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Events &amp; Control Blocks</span>
          <ul>
            <li><strong>Event (Hat Block):</strong> Always sits at the very top of a script and waits for something to happen—like pressing the <strong>Spacebar</strong>, pressing an <strong>Arrow key</strong>, clicking a Sprite, or receiving a <strong>Broadcast message</strong> from another sprite!</li>
            <li><strong><code>repeat (N)</code> Loop (Counted Loop):</strong> Runs the blocks inside it an exact number of times (<code>N</code>), then moves on to whatever comes next.</li>
            <li><strong><code>forever</code> Loop (Infinite Loop):</strong> Keeps repeating the blocks inside nonstop until you click the Red Stop button (great for patrolling enemies or bouncing balls!).</li>
          </ul>
        </div>

        <h2>3. Events, Loops &amp; Polygon Angle Table</h2>
        <table>
          <thead>
            <tr>
              <th>Block / Shape</th>
              <th>Category / Rule</th>
              <th>How It Works</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>when [right arrow] key pressed</code></td>
              <td>Events (Yellow)</td>
              <td>Lets player steer a sprite using the keyboard!</td>
            </tr>
            <tr>
              <td><code>when this sprite clicked</code></td>
              <td>Events (Yellow)</td>
              <td>Runs script when user clicks that sprite (e.g., button or balloon)</td>
            </tr>
            <tr>
              <td><code>broadcast [StartGame]</code> &amp; <code>when I receive [StartGame]</code></td>
              <td>Events (Yellow)</td>
              <td>Lets one sprite send a hidden signal to wake up another sprite!</td>
            </tr>
            <tr>
              <td><code>repeat (4)</code></td>
              <td>Control (Orange)</td>
              <td>Repeats enclosed blocks 4 times and stops</td>
            </tr>
            <tr>
              <td><code>forever</code></td>
              <td>Control (Orange)</td>
              <td>Never stops on its own; note it has NO bottom notch to attach blocks below!</td>
            </tr>
            <tr>
              <td><strong>Draw Triangle / Square / Hexagon</strong></td>
              <td><code>Turn = 360 &divide; Sides</code></td>
              <td>Triangle: repeat 3, turn <code>120&deg;</code>; Square: repeat 4, turn <code>90&deg;</code>; Hexagon: repeat 6, turn <code>60&deg;</code></td>
            </tr>
          </tbody>
        </table>
        <p>Polygon angle formula: <span class="note-formula">Turn Angle = 360&deg; &divide; Number of Sides</span></p>

        <h2>4. Worked Examples: Code It Like a Game Maker!</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Steering a Rocket With Arrow Keys</span>
          <p><strong>Goal:</strong> Make a Rocket move right when the Right Arrow is pressed and left when the Left Arrow is pressed.</p>
          <ul>
            <li>Script 1: <code>when [right arrow] key pressed</code> &rarr; <code>change x by (10)</code></li>
            <li>Script 2: <code>when [left arrow] key pressed</code> &rarr; <code>change x by (-10)</code></li>
          </ul>
          <p>Why <code>change x by</code>? Because increasing <code>x</code> moves right, and decreasing <code>x</code> moves left cleanly without even needing to rotate the Rocket!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Drawing a Regular Pentagon Using a Loop</span>
          <p><strong>Question:</strong> A pentagon has <strong>5 equal sides</strong>. Using the Pen extension in Scratch, how many times should the loop repeat, and how many degrees should the Sprite turn after each side?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Repeat count = <strong>5 times</strong> (one per side).</li>
            <li>Turn angle = <code>360 &divide; 5</code> = <strong>72 degrees</strong>!</li>
            <li>Script: <code>pen down</code> &rarr; <code>repeat (5) [ move (80) steps, turn &#8635; (72) degrees ]</code>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Two Sprites Talking in Sync With Broadcast</span>
          <p><strong>Task:</strong> Sprite A says <em>"Ready?"</em> for 2 seconds, and ONLY THEN should Sprite B reply <em>"Yes, let's play!"</em>.</p>
          <p><strong>Solution:</strong> On Sprite A: <code>say [Ready?] for (2) seconds</code> &rarr; <code>broadcast [reply]</code>. On Sprite B: <code>when I receive [reply]</code> &rarr; <code>say [Yes, let's play!] for (2) seconds</code>! Broadcast keeps dialogues perfectly timed without guessing <code>wait</code> seconds.</p>
        </div>

        <h2>5. Common Mistakes &amp; Loop Debugging</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Loop &amp; Event Mistakes</span>
          <ul>
            <li><strong>Missing <code>wait</code> inside <code>forever</code> animations:</strong> Putting <code>next costume</code> inside <code>forever</code> without a tiny <code>wait (0.15) secs</code> makes the sprite flicker super fast!</li>
            <li><strong>Trying to snap a block UNDER <code>forever</code>:</strong> Notice the bottom of <code>forever</code> is smooth—nothing can run after an infinite loop! Use <code>repeat (N)</code> if something must run afterwards.</li>
            <li><strong>Total turn check:</strong> For any closed polygon loop, <code>Repeat Count &times; Turn Angle</code> must equal <strong>360&deg;</strong>!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Scratch Loops & Events — Coding Drill Sheet",
          description: "Polygon turn-angle table and event-trigger matching worksheet.",
          htmlContent: `
            <h2>Scratch Loops &amp; Events Cheat Sheet</h2>
            <p><span class="note-formula">Square: repeat 4, turn 90&deg;</span> | <span class="note-formula">Triangle: repeat 3, turn 120&deg;</span> | <span class="note-formula">Hexagon: repeat 6, turn 60&deg;</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Event Pickers</span>
              <ul>
                <li>Move character with keyboard &rarr; <strong>when [key] pressed</strong></li>
                <li>Click button on screen &rarr; <strong>when this sprite clicked</strong></li>
                <li>Send a signal from Sprite 1 to Sprite 2 &rarr; <strong>broadcast &amp; when I receive</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which Event block allows one Sprite in Scratch to send a signal that triggers a script in another Sprite?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "broadcast [message]" },
            { id: "b", text: "hide" },
            { id: "c", text: "move 10 steps" },
            { id: "d", text: "wait 1 seconds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The 'broadcast [message]' block sends a named signal that other sprites catch using 'when I receive [message]'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "To draw a 6-sided regular Hexagon using a 'repeat (6)' loop in Scratch, how many degrees must the Sprite turn at each corner?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "45 degrees" },
            { id: "b", text: "60 degrees" },
            { id: "c", text: "90 degrees" },
            { id: "d", text: "120 degrees" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Using Turn Angle = 360 / Number of sides: 360 / 6 = 60 degrees.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Scratch, you can snap extra blocks directly underneath a 'forever' loop block to run after it finishes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Because a 'forever' loop never finishes on its own, the bottom of the block is flat with no snap notch.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Events and Loops in Scratch:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'when [space] key pressed' is an Event hat block" },
            { id: "b", text: "'repeat (10)' runs the blocks inside it exactly 10 times" },
            { id: "c", text: "To draw a Square, repeat 4 times and turn 90 degrees each time" },
            { id: "d", text: "change x by (-10) moves a sprite upwards" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Key-press events, repeat(10), and 4x90=360 square loops are all correct. Changing x moves left/right; changing y moves up/down.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which colour-coded block category in Scratch contains Hat blocks like 'when green flag clicked' and 'when this sprite clicked'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Events (Yellow)" },
            { id: "b", text: "Motion (Blue)" },
            { id: "c", text: "Looks (Purple)" },
            { id: "d", text: "Sound (Pink)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Event blocks are yellow hat blocks that sit at the top of a script and wait for triggers like clicks or key presses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the polygon formula (Turn Angle = 360° ÷ Number of Sides), how many degrees should a Scratch sprite turn after each side to draw a regular Pentagon (5 equal sides)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "60 degrees" },
            { id: "b", text: "72 degrees" },
            { id: "c", text: "90 degrees" },
            { id: "d", text: "120 degrees" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A pentagon has 5 sides, so Turn Angle = 360° ÷ 5 = 72 degrees inside a 'repeat (5)' loop.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What happens if you put a 'next costume' block directly inside a 'forever' loop WITHOUT adding any 'wait' block?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The sprite switches costumes super fast and flickers rapidly" },
            { id: "b", text: "The sprite stops moving permanently" },
            { id: "c", text: "Scratch automatically draws a hexagon" },
            { id: "d", text: "The costume changes only once after 10 seconds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Without a small 'wait (0.15) secs' block inside the forever loop, Scratch runs 'next costume' many times per second, causing rapid flickering.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Scratch, running 'change x by (-10)' moves a sprite to the LEFT on the Stage.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Positive changes in x move a sprite right, while negative changes in x move it left.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL polygon loops in Scratch where Repeat Count × Turn Angle equals 360° to draw a closed regular shape:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Equilateral Triangle: repeat (3) and turn 120 degrees" },
            { id: "b", text: "Square: repeat (4) and turn 90 degrees" },
            { id: "c", text: "Regular Hexagon: repeat (6) and turn 60 degrees" },
            { id: "d", text: "Regular Pentagon: repeat (5) and turn 90 degrees" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "3×120=360, 4×90=360, and 6×60=360 all close neatly into regular polygons. For 5 sides, 5×90=450 (not 360); a pentagon needs 72 degrees.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to the Internet & Web Browsers",
      description:
        "Ch. 6 — Understanding what the Internet and World Wide Web are, key terms (Website, Webpage, URL, Hyperlink, Search Engine), and navigating Web Browsers safely.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Connecting the Whole World!</h2>
        <p>When you open an educational learning portal, watch a science video, or look up facts about tigers, how does that information travel from faraway computers straight to your screen? Through the <strong>Internet</strong>—a giant worldwide network connecting millions of computers—and a clever app called a <strong>Web Browser</strong>!</p>
        <ul>
          <li>Explain what the <strong>Internet</strong> and the <strong>World Wide Web (WWW)</strong> are in simple words.</li>
          <li>Define core web terms: <strong>Website, Webpage, Home Page, URL, Hyperlink,</strong> and <strong>Search Engine</strong>.</li>
          <li>Use standard <strong>Web Browser</strong> tools: Address Bar, Back, Forward, Refresh, Tabs, and Bookmarks.</li>
        </ul>

        <h2>2. Key Internet &amp; Web Browser Concepts</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Web Words Decoded</span>
          <ul>
            <li><strong>Internet:</strong> A global network of connected computers that share data and messages across cables, satellites, and Wi-Fi.</li>
            <li><strong>Webpage:</strong> One single digital page on the World Wide Web containing text, pictures, audio, or links.</li>
            <li><strong>Website:</strong> A collection of linked webpages belonging to one organisation or topic (e.g., NCERT website). The very first main page is the <strong>Home Page</strong>.</li>
            <li><strong>URL (Uniform Resource Locator):</strong> The unique web address of a page, like <code>https://ncert.nic.in</code>—just like a house address!</li>
            <li><strong>Hyperlink:</strong> A clickable word, button, or picture (often blue/underlined; the mouse pointer turns into a little hand &#9757;) that jumps you to another webpage!</li>
            <li><strong>Search Engine:</strong> A smart website (like <em>Google, Bing, DuckDuckGo, Kiddle</em>) that helps find webpages when you type keywords.</li>
          </ul>
        </div>

        <h2>3. Web Browser Controls &amp; Common Browsers Table</h2>
        <table>
          <thead>
            <tr>
              <th>Browser Control</th>
              <th>Icon / Shortcut</th>
              <th>What It Does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Address Bar</strong></td>
              <td>Long top bar (<code>Ctrl + L</code>)</td>
              <td>Type a known URL (web address) and press Enter to visit it</td>
            </tr>
            <tr>
              <td><strong>Back / Forward</strong></td>
              <td><code>&larr;</code> / <code>&rarr;</code></td>
              <td>Step back to the previous page you visited, or forward again</td>
            </tr>
            <tr>
              <td><strong>Refresh / Reload</strong></td>
              <td>Circular arrow <code>&#8635;</code> (<code>F5</code>)</td>
              <td>Reloads the current webpage if it got stuck or updated</td>
            </tr>
            <tr>
              <td><strong>New Tab</strong></td>
              <td><code>+</code> at the top (<code>Ctrl + T</code>)</td>
              <td>Opens another webpage inside the same browser window</td>
            </tr>
            <tr>
              <td><strong>Bookmark (Star)</strong></td>
              <td>Star &#9734; (<code>Ctrl + D</code>)</td>
              <td>Saves a favourite educational site so you can open it in one click</td>
            </tr>
            <tr>
              <td><strong>Padlock Icon (HTTPS)</strong></td>
              <td>Lock next to URL</td>
              <td>Shows the connection between your browser and the site is encrypted (safer!)</td>
            </tr>
          </tbody>
        </table>
        <p>Popular Web Browsers: <span class="note-formula">Google Chrome | Mozilla Firefox | Microsoft Edge | Apple Safari</span></p>

        <h2>4. Worked Examples &amp; Smart Web Navigation</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Website vs Webpage vs Browser</span>
          <p><strong>Analogy Check:</strong> Think of a library book! Match <em>Book, Single Page,</em> and <em>Your Eyes/Reading Glasses</em> to <em>Website, Webpage,</em> and <em>Web Browser</em>.</p>
          <ol>
            <li><strong>Web Browser</strong> (Chrome / Edge / Firefox) = Your reading tool to view pages.</li>
            <li><strong>Website</strong> = The entire book of linked pages on one topic.</li>
            <li><strong>Webpage</strong> = One single page inside that book!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Searching Safely for School Homework</span>
          <p><strong>Task:</strong> Ananya wants to read child-friendly facts about <em>"How rainbows form"</em> without getting messy adult-level pages.</p>
          <p><strong>Solution:</strong> Open a safe search engine (or kid-friendly search like Kiddle) and type specific keywords: <code>how rainbows form for kids</code>. Look for trusted educational links (<code>.edu</code>, <code>.gov</code>, <code>.org</code>, or known school encyclopaedias) and <strong>Bookmark</strong> helpful pages with the Star (&#9734;) icon!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Jumping Back After Clicking a Link</span>
          <p><strong>Question:</strong> Kabir clicked a blue hyperlink on his science page and landed on a glossary page. How does he return to his science page in 1 click?</p>
          <p><strong>Solution:</strong> Click the <strong>Back (&larr;)</strong> button at the top-left of the Web Browser!</p>
        </div>

        <h2>5. Common Mistakes &amp; Web Safety Reminders</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Web Myths &amp; Safety Tips!</span>
          <ul>
            <li><strong>Google is a Search Engine, Chrome is a Web Browser!</strong> Many students mix these up: <em>Chrome/Edge/Firefox</em> are the apps installed on your computer; <em>Google/Bing</em> are search websites inside them.</li>
            <li><strong>Not everything on the Internet is automatically true!</strong> Always double-check facts with your textbook, teacher, or trusted sites.</li>
            <li><strong>Check the Padlock (<code>https://</code>):</strong> Never type passwords or personal details on a page showing "Not Secure".</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Internet & Web Browsers — Key Terms Sheet",
          description: "Quick match of Internet vocabulary, browser buttons, and safe search habits.",
          htmlContent: `
            <h2>Internet &amp; Browser Quick Sheet</h2>
            <p><span class="note-formula">URL = Web Address</span> | <span class="note-formula">Ctrl+T = New Tab</span> | <span class="note-formula">Ctrl+D = Bookmark</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Browser vs Search Engine</span>
              <ul>
                <li><strong>Web Browsers (Apps):</strong> Chrome, Edge, Firefox, Safari</li>
                <li><strong>Search Engines (Websites):</strong> Google, Bing, DuckDuckGo, Kiddle</li>
                <li><strong>Hyperlink clue:</strong> Mouse arrow turns into a <strong>pointing hand</strong>!</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What does 'URL' stand for, and what is it used for on the Internet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Uniform Resource Locator — the unique web address of a webpage" },
            { id: "b", text: "Universal Robot Language — a drawing tool" },
            { id: "c", text: "Underlined Red Line — a spell-check mark" },
            { id: "d", text: "USB Reader Link — a Pen Drive slot" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "URL stands for Uniform Resource Locator—the unique address (like https://ncert.nic.in) used to open a webpage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following is a WEB BROWSER application (not a search engine website)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mozilla Firefox" },
            { id: "b", text: "MS Paint" },
            { id: "c", text: "LibreOffice Writer" },
            { id: "d", text: "Scratch" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Mozilla Firefox (along with Chrome, Edge, and Safari) is a Web Browser app used to open websites.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A Hyperlink is a clickable word or image on a webpage that takes you to another webpage when clicked.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Clicking a hyperlink navigates from one webpage or section to another.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Web Browsers and the Internet:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Back button returns you to the previous webpage" },
            { id: "b", text: "Bookmarks (Star icon) save favourite websites for quick access" },
            { id: "c", text: "The Home Page is the main starting page of a website" },
            { id: "d", text: "Everything published on any random website is guaranteed to be 100% true" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Back, Bookmarks, and Home Page work as described; you must always verify online facts with trusted sources.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the Refresh / Reload button (circular arrow or F5) in a web browser do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Reloads the current webpage if it got stuck or updated" },
            { id: "b", text: "Deletes all saved bookmarks forever" },
            { id: "c", text: "Turns off your computer's Wi-Fi" },
            { id: "d", text: "Renames a file in File Explorer" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Refresh / Reload fetches the current webpage again so updated content loads or a stalled page recovers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the small Padlock icon next to 'https://' in a web browser's Address Bar tell you?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The connection between your browser and the website is encrypted and safer" },
            { id: "b", text: "The website is completely offline and has no Internet" },
            { id: "c", text: "Your keyboard is locked and cannot type" },
            { id: "d", text: "You must pay money to open the Home Page" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The HTTPS padlock shows that data travelling between your browser and that website is encrypted.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which option correctly matches an example to Web Browser, Website, and Search Engine?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Google Chrome = Web Browser; NCERT portal = Website; DuckDuckGo = Search Engine" },
            { id: "b", text: "Google = Web Browser; Microsoft Edge = Search Engine; URL = Website" },
            { id: "c", text: "Kiddle = Web Browser; Apple Safari = Search Engine; Webpage = Router" },
            { id: "d", text: "Hyperlink = Web Browser; Mozilla Firefox = Search Engine; Tab = Website" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Chrome, Edge, Firefox, and Safari are Web Browser apps; NCERT is a Website; Google, Bing, DuckDuckGo, and Kiddle are Search Engines.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Pressing Ctrl + T in a web browser opens a New Tab inside the same browser window.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Ctrl + T opens a new tab so you can keep multiple webpages open neatly in one window.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL applications that are Web Browsers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Google Chrome" },
            { id: "b", text: "Microsoft Edge" },
            { id: "c", text: "Apple Safari" },
            { id: "d", text: "Google Search (a search engine website)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Chrome, Edge, and Safari (along with Firefox) are Web Browser apps installed on devices. Google Search is a search engine website opened inside a browser.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Cyber Hygiene & Digital Kindness",
      description:
        "Ch. 7 — Practising smart cyber hygiene (strong unique passwords, software updates, spotting tricks) and digital citizenship (kindness, anti-cyberbullying, THINK rule).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Keeping Clean Digital Habits!</h2>
        <p>Just like we wash our hands and brush our teeth every day for physical hygiene, we practise <strong>Cyber Hygiene</strong> to keep our devices, accounts, and personal information clean and safe! And just as important: behind every screen is a real human being with real feelings, so <strong>Digital Kindness</strong> matters every single day.</p>
        <ul>
          <li>Practise core <strong>Cyber Hygiene</strong> habits: strong passwords, locking screens, and keeping apps updated.</li>
          <li>Apply the <strong>T-H-I-N-K Rule</strong> before posting or sending any message online.</li>
          <li>Recognise <strong>cyberbullying</strong> and know the 3 steps to respond safely: <strong>Stop, Save, Tell an Adult</strong>.</li>
        </ul>

        <h2>2. Cyber Hygiene + The T-H-I-N-K Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Daily Cyber Hygiene Habits</span>
          <ul>
            <li><strong>Strong, Unique Passwords:</strong> Use a secret passphrase with uppercase, lowercase, numbers, and symbols (e.g., <code>GreenMango!42</code>)—and don't use the same password everywhere!</li>
            <li><strong>Log Out on Shared Computers:</strong> Always sign out of your school portal or email on lab computers before leaving your seat.</li>
            <li><strong>Keep Updates &amp; Antivirus Active:</strong> Updates fix security holes and antivirus software blocks harmful files called <strong>malware/viruses</strong>.</li>
            <li><strong>Protect Personal Information (PII):</strong> Never post your full address, phone number, birthday, school badge photo, or family travel plans publicly!</li>
          </ul>
        </div>

        <h3>Digital Kindness: Check With T-H-I-N-K Before You Post!</h3>
        <table>
          <thead>
            <tr>
              <th>Letter</th>
              <th>Ask Yourself Before Sending/Posting...</th>
              <th>Example Check</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>T</strong></td>
              <td>Is it <strong>True</strong>?</td>
              <td>Am I sharing a verified fact or an unverified rumour?</td>
            </tr>
            <tr>
              <td><strong>H</strong></td>
              <td>Is it <strong>Helpful</strong>?</td>
              <td>Does this comment help my classmate learn or feel supported?</td>
            </tr>
            <tr>
              <td><strong>I</strong></td>
              <td>Is it <strong>Inspiring</strong>?</td>
              <td>Does it encourage creativity and teamwork?</td>
            </tr>
            <tr>
              <td><strong>N</strong></td>
              <td>Is it <strong>Necessary</strong>?</td>
              <td>Do I really need to post this, or could it embarrass someone?</td>
            </tr>
            <tr>
              <td><strong>K</strong></td>
              <td>Is it <strong>Kind</strong>?</td>
              <td>Would I say these exact words kindly face-to-face?</td>
            </tr>
          </tbody>
        </table>
        <p>Response rule for mean messages: <span class="note-formula">Don't Reply Meanly &rarr; Block / Save Proof &rarr; Tell a Parent or Teacher!</span></p>

        <h2>4. Worked Examples &amp; Real Digital Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Handling a Mean Comment in a Class Chat</span>
          <p><strong>Scenario:</strong> Someone sends a rude message teasing Kabir about his drawing in an online school group. Kabir feels upset and wants to shout back in ALL CAPS.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong>Stop &amp; Don't Retaliate:</strong> Replying angrily only makes cyberbullying worse.</li>
            <li><strong>Save Evidence:</strong> Ask a parent or teacher to take a screenshot of the message.</li>
            <li><strong>Tell a Trusted Adult:</strong> Report it to his teacher or parent so the bully can be stopped safely!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Logging Out in the Computer Lab</span>
          <p><strong>Problem:</strong> Diya checked her class LMS quiz in the computer lab and heard the recess bell ring, so she ran out without signing out!</p>
          <p><strong>Solution:</strong> That is risky cyber hygiene! The next student could see her account or submit work under her name. Always click <strong>Log Out / Sign Out</strong> on shared devices before leaving!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Spotting an Unsafe Email Attachment</span>
          <p><strong>Scenario:</strong> You receive a strange email from an unknown sender saying <em>"Open FreeGame.exe attached!"</em></p>
          <p><strong>Solution:</strong> <strong>Never download or open unknown attachments</strong>—files ending in <code>.exe</code> from strangers can carry computer viruses! Delete it and inform a parent or teacher.</p>
        </div>

        <h2>5. Common Mistakes &amp; Golden Digital Citizenship Rules</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Cyber Mistakes!</span>
          <ul>
            <li><strong>"It was just a joke!"</strong> Teasing someone publicly online still hurts and counts as <strong>cyberbullying</strong>—always check with <strong>T-H-I-N-K</strong>!</li>
            <li><strong>Typing in ALL CAPS online</strong> feels like SHOUTING at people—use normal polite sentences.</li>
            <li><strong>Clicking "Remember Password" on a school/public computer:</strong> Only save passwords on your own private family device, never on shared lab PCs!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Cyber Hygiene & T-H-I-N-K — Pledge & Action Sheet",
          description: "Quick printable pledge and scenario response sheet for Class 4.",
          htmlContent: `
            <h2>Cyber Hygiene &amp; Digital Kindness Sheet</h2>
            <p><span class="note-formula">T-H-I-N-K: True, Helpful, Inspiring, Necessary, Kind</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">3-Step Anti-Cyberbullying Shield</span>
              <ol>
                <li><strong>Do NOT reply</strong> to mean or threatening messages.</li>
                <li><strong>Save / Screenshot</strong> the message as proof.</li>
                <li><strong>Block &amp; Tell</strong> a parent, guardian, or teacher right away.</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What does the 'K' stand for in the T-H-I-N-K rule before posting anything online?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Keyboard" },
            { id: "b", text: "Kind" },
            { id: "c", text: "Kilobyte" },
            { id: "d", text: "Keep" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "T-H-I-N-K stands for True, Helpful, Inspiring, Necessary, and Kind.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What should you ALWAYS do before leaving a shared computer in the school computer lab?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Click 'Remember Password' for your personal account" },
            { id: "b", text: "Log out / Sign out of your personal accounts" },
            { id: "c", text: "Pull out the power cable while the screen is on" },
            { id: "d", text: "Share your password with the next student" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Always sign out of your accounts on shared devices so no one else can access your private work.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If someone sends you a mean or bullying message online, the best response is to fight back with even angrier messages.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Do not reply angrily—save evidence (screenshot), block the sender, and tell a parent or teacher immediately.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that show strong Cyber Hygiene:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Using strong passwords with letters, numbers, and symbols" },
            { id: "b", text: "Keeping software updates and antivirus active" },
            { id: "c", text: "Not opening unknown email attachments" },
            { id: "d", text: "Posting your home address and phone number publicly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Strong passwords, updated software/antivirus, and avoiding suspicious attachments protect you; personal details should never be posted publicly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should you NEVER post your full home address, phone number, or family travel plans publicly online?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They are private Personal Information (PII) that strangers could misuse" },
            { id: "b", text: "Posting addresses makes your computer screen turn black" },
            { id: "c", text: "It uses up 1 TB of RAM immediately" },
            { id: "d", text: "Web browsers cannot display numbers" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Protecting Personal Information (PII) like your address, phone number, and school badge keeps you and your family safe online.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "You receive a strange email from an unknown sender with an attachment named 'FreeGame.exe'. What should you do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Do not open or download it; delete it and inform a parent or teacher" },
            { id: "b", text: "Double-click it immediately to see what game opens" },
            { id: "c", text: "Forward the .exe file to all your friends" },
            { id: "d", text: "Save it into your school homework folder" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Unknown .exe attachments from strangers can contain harmful malware or viruses. Never open them—alert a trusted adult.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the T-H-I-N-K rule for online posting, what does the letter 'N' remind you to check?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Is it Necessary — do I really need to post this, or could it embarrass someone?" },
            { id: "b", text: "Is it New — was it written today?" },
            { id: "c", text: "Is it Noisy — does it use ALL CAPS?" },
            { id: "d", text: "Is it Numeric — does it have numbers?" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "T-H-I-N-K stands for True, Helpful, Inspiring, Necessary, and Kind. Checking if a post is Necessary prevents hurtful or pointless comments.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Typing a message in ALL CAPITAL LETTERS online feels like shouting and is considered poor digital manners.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! ALL CAPS reads like shouting at people; normal polite sentences show digital kindness.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL steps in the 3-Step Anti-Cyberbullying Shield if someone sends a mean or threatening message online:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Stop and do NOT reply with angry or hurtful messages" },
            { id: "b", text: "Ask an adult to help save or screenshot the message as proof" },
            { id: "c", text: "Block the sender and tell a parent, guardian, or teacher right away" },
            { id: "d", text: "Forward the mean message to every classmate as a joke" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Do not retaliate, save evidence, and block & tell a trusted adult. Forwarding mean messages spreads cyberbullying further.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
