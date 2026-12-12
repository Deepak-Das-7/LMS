import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS3_COMPUTER: SeedSubjectSpec = {
  name: "Computer & Digital Skills",
  description:
    "Preparatory ICT & Block Coding (Class 3) — Hardware vs software, Windows/OS basics, typing & formatting in WordPad/LibreOffice Writer, advanced Paint tools, Scratch visual coding (Sprites, Stage, Motion & Looks), and safe computer habits.",
  books: [
    {
      title: "Class 3 Computer & Digital Skills — Complete Hardware, Writer & Scratch Guide",
      author: "EduPulse Preparatory ICT Faculty",
      publisher: "EduPulse NCF-SE Study Series",
      language: "English",
      description:
        "Complete Class 3 ICT & Coding handbook covering Hardware vs Software, Operating System desktop basics, document formatting, Paint editing tools, Scratch Sprites/Stage, Motion & Looks blocks, and safe computer habits.",
      fileName: "class3-computer-digital-skills-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Hardware, OS & Word Processing (Ch. 1 - 4)",
          lines: [
            "1. Hardware vs Software: Hardware (physical parts you can touch: keyboard, CPU, printer, webcam); Software (programs/instructions: System Software like Windows/Linux, Application Software like Paint, Writer, Scratch).",
            "2. Windows / Operating System Basics: OS manages hardware and apps; Booting, Desktop, Taskbar, Start Menu, Window buttons (Minimize, Maximize/Restore, Close), Wallpaper & Date/Time.",
            "3. Typing & Editing in WordPad / LibreOffice Writer: Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), Font Family & Size, Text Colour, Undo/Redo, Saving with File -> Save (Ctrl+S).",
            "4. Advanced Paint Tools: Rectangular & Free-form Select, Crop (keep only selection), Resize/Skew, Rotate/Flip (90 deg, Horizontal/Vertical mirror).",
          ],
        },
        {
          heading: "Part II: Visual Block Coding in Scratch & Safety (Ch. 5 - 7)",
          lines: [
            "5. Visual Block Coding (Scratch / Blockly): Sprite (character), Stage (480x360 canvas with X/Y coordinates), Backdrop, Block Palette, Script Area, Green Flag (run) & Red Stop.",
            "6. Motion & Looks Blocks in Scratch: Motion (blue: move 10 steps, turn 15 deg, go to x: y:, glide, if on edge bounce); Looks (purple: say Hello!, think Hmm..., switch costume, change size, show/hide).",
            "7. Safe & Responsible Use of Computers: Ergonomic sitting posture, 20-20-20 eye rule, strong passwords, asking adults before downloading, avoiding suspicious links, and polite digital behaviour.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 3 Computer & Digital Skills — Unit Test 1 (Hardware, OS, Writer & Paint)",
      description:
        "Covers Chapters 1 to 4: Hardware vs Software, Operating System Basics, WordPad/Writer Formatting, and Advanced Paint Tools.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Hardware vs Software",
        "Introduction to Windows / Operating System Basics",
        "Typing & Editing in WordPad / LibreOffice Writer",
        "Advanced Paint Tools",
      ],
    },
    {
      title: "Class 3 Computer & Digital Skills — Unit Test 2 (Scratch Coding & Digital Safety)",
      description:
        "Covers Chapters 5 to 7: Visual Block Coding, Motion & Looks Blocks in Scratch, and Safe & Responsible Use of Computers.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Introduction to Visual Block Coding",
        "Motion & Looks Blocks in Scratch",
        "Safe & Responsible Use of Computers",
      ],
    },
  ],
  chapters: [
    {
      title: "Hardware vs Software",
      description:
        "Ch. 1 — Distinguishing physical Hardware peripherals (input, output, storage) from System Software and Application Software.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Two Halves of Every Computer</h2>
        <p>A computer needs two equal partners to work properly—just like a music player needs both a physical speaker <em>and</em> a song! In computing, the parts you can see and touch are called <strong>Hardware</strong>, while the invisible step-by-step programs that tell the hardware what to do are called <strong>Software</strong>.</p>
        <ul>
          <li>Define <strong>Hardware</strong> and classify peripheral devices into <strong>Input, Output, Processing,</strong> and <strong>Storage</strong>.</li>
          <li>Define <strong>Software</strong> and explain the two main types: <strong>System Software</strong> and <strong>Application Software</strong>.</li>
          <li>Explain why hardware and software cannot work without each other.</li>
        </ul>

        <h2>2. Hardware vs Software Explained</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Definitions</span>
          <ul>
            <li><strong>Hardware:</strong> All physical, touchable parts of a computer system—both outside peripherals (Monitor, Keyboard, Mouse, Printer, Webcam, Scanner, Speakers) and inside parts (CPU chip, Motherboard, Hard Disk).</li>
            <li><strong>Software:</strong> A set of computer programs and instructions that tells hardware how to perform tasks. You cannot touch software with your hands, yet you see it working on screen!</li>
            <li><strong>System Software:</strong> Controls and manages the whole computer hardware so everything runs smoothly (e.g., <em>Microsoft Windows, Ubuntu Linux, macOS, Android</em>).</li>
            <li><strong>Application Software:</strong> Programs built for users to do specific fun or useful jobs (e.g., <em>MS Paint, LibreOffice Writer, Scratch, Calculator, Tux Typing</em>).</li>
          </ul>
        </div>

        <p>Core formula: <span class="note-formula">Computer System = Hardware (Body) + Software (Instructions / Mind)</span></p>

        <h2>3. Hardware &amp; Software Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Hardware</th>
              <th>System Software</th>
              <th>Application Software</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Can you touch it?</strong></td>
              <td>Yes, physical objects</td>
              <td>No, digital programs</td>
              <td>No, digital programs</td>
            </tr>
            <tr>
              <td><strong>Main Job</strong></td>
              <td>Takes input, processes, stores, shows output</td>
              <td>Starts the computer &amp; manages hardware</td>
              <td>Helps users draw, type, code, or calculate</td>
            </tr>
            <tr>
              <td><strong>Examples</strong></td>
              <td>Monitor, CPU, Printer, Scanner, Pen Drive, Webcam</td>
              <td>Windows 11, Linux, macOS, iOS, Android</td>
              <td>MS Paint, WordPad, LibreOffice Writer, Scratch, VLC</td>
            </tr>
            <tr>
              <td><strong>If damaged / missing</strong></td>
              <td>Must be repaired or replaced physically</td>
              <td>Computer cannot boot or run apps</td>
              <td>Only that specific activity cannot run</td>
            </tr>
          </tbody>
        </table>

        <h3>Meet Helpful Hardware Peripherals</h3>
        <ul>
          <li><strong>Scanner:</strong> Copies a printed photo or drawing from paper into the computer (Input).</li>
          <li><strong>Webcam:</strong> Captures live video for online classes and family calls (Input).</li>
          <li><strong>Pen Drive:</strong> Small pocket storage hardware to carry saved files from home to school (Storage).</li>
          <li><strong>Projector:</strong> Displays your computer screen big on a classroom wall (Output).</li>
        </ul>

        <h2>4. Worked Examples &amp; Classification Drills</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Sorting Items into Hardware or Software</span>
          <p><strong>List:</strong> <em>Keyboard, MS Paint, Pen Drive, Windows 11, Printer, Scratch, Webcam</em>.</p>
          <ol>
            <li><strong>Hardware (touchable):</strong> Keyboard, Pen Drive, Printer, Webcam.</li>
            <li><strong>System Software:</strong> Windows 11.</li>
            <li><strong>Application Software:</strong> MS Paint, Scratch.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Does a New Computer Need an Operating System?</span>
          <p><strong>Question:</strong> Kabir buys a brand-new desktop with a CPU, Monitor, Keyboard, and Mouse, but there is no software installed yet. What will happen when he turns it ON?</p>
          <p><strong>Solution:</strong> Without <strong>System Software</strong> (an Operating System like Windows or Linux), the hardware will not know how to show the desktop, read keyboard presses, or open any app! Both Hardware and Software are essential.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Choosing the Right Peripheral &amp; App</span>
          <p><strong>Scenario:</strong> Diya wants to scan her handmade greeting card into the computer and add borders to it.</p>
          <p><strong>Solution:</strong> She needs <strong>Scanner hardware</strong> to copy the card inside the computer, and <strong>Paint / Image Editor application software</strong> to decorate it!</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Common Traps!</span>
          <ul>
            <li><strong>Pen Drive vs File inside it:</strong> The plastic Pen Drive itself is <em>Hardware</em>, whereas the poem or Scratch game saved inside it is <em>Software / Data</em>!</li>
            <li><strong>Monitor vs Windows:</strong> The glass screen is <em>Hardware</em>; the Windows desktop icons and Start Menu drawn on it belong to <em>System Software</em>.</li>
            <li><strong>Quick Check:</strong> Can you drop it on your toe? Then it's Hardware! Can you only open it on screen? Then it's Software!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Hardware vs Software — Sorting & Peripheral Worksheet",
          description: "Practice distinguishing hardware peripherals from system and application software.",
          htmlContent: `
            <h2>Hardware vs Software Practice Sheet</h2>
            <p><span class="note-formula">Hardware = Touchable Parts</span> | <span class="note-formula">System Software = OS</span> | <span class="note-formula">Application Software = User Tools</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Quick Match</span>
              <ul>
                <li>Scanner &rarr; <strong>Input Hardware</strong></li>
                <li>Projector &rarr; <strong>Output Hardware</strong></li>
                <li>Ubuntu Linux &rarr; <strong>System Software</strong></li>
                <li>LibreOffice Writer &rarr; <strong>Application Software</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following is an example of SYSTEM SOFTWARE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "MS Paint" },
            { id: "b", text: "Microsoft Windows" },
            { id: "c", text: "Scanner" },
            { id: "d", text: "Webcam" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Microsoft Windows is an Operating System (System Software) that manages hardware and runs application programs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which hardware peripheral helps you copy a paper photograph into the computer as a digital image?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Speakers" },
            { id: "b", text: "Scanner" },
            { id: "c", text: "Projector" },
            { id: "d", text: "Mouse" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A scanner converts paper documents or photographs into digital files inside the computer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A computer with perfect hardware can run games and drawing programs even if it has zero software installed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Hardware needs System Software and Application Software to know what tasks to perform.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL items that are APPLICATION SOFTWARE:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "MS Paint" },
            { id: "b", text: "Scratch" },
            { id: "c", text: "LibreOffice Writer" },
            { id: "d", text: "Pen Drive" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "MS Paint, Scratch, and LibreOffice Writer are application programs for specific tasks. A Pen Drive is physical storage hardware.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which hardware output peripheral displays your computer screen large onto a classroom wall?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Scanner" },
            { id: "b", text: "Projector" },
            { id: "c", text: "Keyboard" },
            { id: "d", text: "Pen Drive" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A projector is an output hardware device that projects images and videos from the computer onto a large wall or screen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Diya saved her poem inside a Pen Drive. Which statement correctly describes the Pen Drive and the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both the Pen Drive and the poem are Software" },
            { id: "b", text: "The Pen Drive is physical Hardware, while the saved poem file is Software/Data" },
            { id: "c", text: "The poem is Hardware, while the Pen Drive is System Software" },
            { id: "d", text: "Neither one is part of a computer system" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The plastic Pen Drive you can touch is storage hardware, whereas the digital poem file stored inside it is data/software.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Kabir switches on a brand-new desktop with a CPU, Monitor, Keyboard, and Mouse, but NO Operating System is installed yet. What will happen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It will automatically open MS Paint and draw a picture" },
            { id: "b", text: "The Monitor will print pages without a printer" },
            { id: "c", text: "It cannot show the desktop or run apps because System Software is missing" },
            { id: "d", text: "The Keyboard will work as a scanner" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Without System Software (an Operating System like Windows or Linux), hardware cannot boot to a desktop or run application programs.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The physical glass screen of a monitor is Hardware, while the Windows desktop and Start Menu displayed on it belong to System Software.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! You can touch the physical monitor (hardware), whereas the Windows desktop interface shown on it is System Software.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL items below that are physical HARDWARE devices:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keyboard" },
            { id: "b", text: "Webcam" },
            { id: "c", text: "Printer" },
            { id: "d", text: "Ubuntu Linux" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Keyboard, Webcam, and Printer are touchable physical hardware peripherals. Ubuntu Linux is System Software.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Introduction to Windows / Operating System Basics",
      description:
        "Ch. 2 — Exploring what an Operating System does during booting, navigating the Desktop, Taskbar, Start Menu, and managing Application Windows.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Meet the Computer's Manager</h2>
        <p>When you switch on your computer, it takes a few seconds to wake up, check its parts, and welcome you with the Desktop. Who is doing all that behind-the-scenes work? The <strong>Operating System (OS)</strong>—such as <strong>Microsoft Windows</strong> or <strong>Ubuntu Linux</strong>! Think of the OS as the friendly school principal who organises classrooms, bells, and teachers so every student can learn smoothly.</p>
        <ul>
          <li>Understand <strong>Booting</strong> and the role of an <strong>Operating System (OS)</strong>.</li>
          <li>Identify parts of the Desktop: <strong>Icons, Taskbar, System Tray (Notification Area), Start Menu, Search Bar</strong>.</li>
          <li>Control any open app using the <strong>Title Bar</strong> and <strong>Window Control Buttons</strong> (Minimize, Maximize/Restore, Close).</li>
        </ul>

        <h2>2. Booting &amp; Key Parts of the Windows Desktop</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">OS &amp; Desktop Vocabulary</span>
          <ul>
            <li><strong>Booting:</strong> The automatic startup process when a computer loads the Operating System into memory so it is ready to use.</li>
            <li><strong>Desktop:</strong> The main workspace screen after login, showing shortcuts (icons) and your chosen <strong>Wallpaper</strong>.</li>
            <li><strong>Taskbar:</strong> The bottom bar holding the <strong>Start Button</strong>, pinned/open app icons, and the <strong>System Tray</strong> (clock, Wi-Fi, speaker volume, battery).</li>
            <li><strong>Window:</strong> A rectangular frame on screen in which an app or folder opens. You can have several windows open at once!</li>
          </ul>
        </div>

        <h2>3. Window Control Buttons &amp; Desktop Parts Table</h2>
        <table>
          <thead>
            <tr>
              <th>Button / Part</th>
              <th>Symbol / Location</th>
              <th>What Happens When You Click It?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Minimize</strong></td>
              <td><code>&minus;</code> (Top-right of window)</td>
              <td>Shrinks the open window down onto the Taskbar without closing your work</td>
            </tr>
            <tr>
              <td><strong>Maximize / Restore</strong></td>
              <td><code>&#9633;</code> (Middle button)</td>
              <td>Expands the window to fill the whole screen, or restores it back to medium size</td>
            </tr>
            <tr>
              <td><strong>Close</strong></td>
              <td><code>&times;</code> (Red corner button)</td>
              <td>Closes the window completely (asks to save unsaved changes first!)</td>
            </tr>
            <tr>
              <td><strong>Title Bar</strong></td>
              <td>Top strip of a window</td>
              <td>Shows the file/app name; drag it to move the window around the screen</td>
            </tr>
            <tr>
              <td><strong>Start Menu / Search</strong></td>
              <td>Bottom-left / bottom-center</td>
              <td>Finds apps, opens settings, and provides Power options (Sleep, Restart, Shut down)</td>
            </tr>
          </tbody>
        </table>
        <p>Window control trick: <span class="note-formula">Minimize (&minus;) = Hide Temporarily | Close (&times;) = Exit App</span></p>

        <h2>4. Worked Examples &amp; Guided OS Tasks</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Switching Between Paint and Calculator</span>
          <p><strong>Scenario:</strong> Aarav is drawing in Paint and suddenly needs to check <code>24 &times; 6</code> in Calculator without losing his Paint window.</p>
          <ol>
            <li>Click the <strong>Minimize (&minus;)</strong> button at the top-right of Paint (do NOT click <code>&times;</code>!).</li>
            <li>Open <strong>Start &rarr; Calculator</strong>, solve <code>24 &times; 6 = 144</code>, and close Calculator.</li>
            <li>Click the Paint icon waiting on the <strong>Taskbar</strong>—his drawing pops right back!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Sleep vs Restart vs Shut Down</span>
          <p><strong>Question:</strong> When should you pick <em>Sleep</em>, <em>Restart</em>, or <em>Shut down</em> from the Start Power menu?</p>
          <ul>
            <li><strong>Sleep:</strong> Like taking a quick nap—use when stepping away for 10 minutes; open apps stay ready!</li>
            <li><strong>Restart:</strong> Turns off and boots right back ON—helpful if an app freezes or an update finishes.</li>
            <li><strong>Shut down:</strong> Completely closes all apps and powers off safely at the end of class.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Checking Time and Sound Volume</span>
          <p><strong>Question:</strong> Where on the screen can Meera check today's date, current time, and increase the speaker volume?</p>
          <p><strong>Solution:</strong> Look at the far-right end of the <strong>Taskbar</strong>—the <strong>System Tray (Notification Area)</strong> displays the digital clock, date, speaker icon, and Wi-Fi status!</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Don't Make These Window Mistakes!</span>
          <ul>
            <li><strong>Clicking Close (&times;) instead of Minimize (&minus;):</strong> If you only want to peek at another app, click <code>&minus;</code>! Clicking <code>&times;</code> shuts the program down.</li>
            <li><strong>Closing without saving:</strong> If a pop-up asks <em>"Do you want to save changes?"</em>, read carefully before clicking!</li>
            <li><strong>Quick Revision:</strong> OS starts via <em>Booting</em>; <em>Title Bar</em> moves windows; <em>Taskbar</em> holds open apps and the <em>System Tray</em>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Operating System Basics — Window & Taskbar Sheet",
          description: "Quick reference for Window buttons, Taskbar areas, and Power options.",
          htmlContent: `
            <h2>Windows OS Quick Reference</h2>
            <p><span class="note-formula">Booting = Starting the OS</span> | <span class="note-formula">&minus; Minimize</span> | <span class="note-formula">&#9633; Maximize</span> | <span class="note-formula">&times; Close</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Identify the Right Option</span>
              <ul>
                <li>Hides a window onto the Taskbar without exiting &rarr; <strong>Minimize (&minus;)</strong></li>
                <li>Shows clock, volume, and battery &rarr; <strong>System Tray</strong></li>
                <li>Turns off and boots back up automatically &rarr; <strong>Restart</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What is the process of starting a computer and loading the Operating System into memory called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Formatting" },
            { id: "b", text: "Booting" },
            { id: "c", text: "Cropping" },
            { id: "d", text: "Scrolling" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Booting is the startup sequence in which the computer checks hardware and loads the Operating System.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which button at the top-right corner of a window shrinks it down to the Taskbar without closing the program?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Close (x)" },
            { id: "b", text: "Minimize (-)" },
            { id: "c", text: "Start Button" },
            { id: "d", text: "Backspace" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Minimize (-) hides the window onto the Taskbar while keeping your program open in the background.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Dragging the Title Bar of a medium-sized window lets you move the window to another spot on the Desktop.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Grabbing and dragging the Title Bar at the top of a non-maximized window moves it smoothly across the screen.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL features commonly found on the Windows Taskbar:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Start Button" },
            { id: "b", text: "Icons of open/minimized apps" },
            { id: "c", text: "System Tray with date, time, and speaker volume" },
            { id: "d", text: "Paper feed tray of a printer" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The Taskbar holds the Start Button, open app buttons, and the System Tray (clock/volume/network).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Window control button expands a medium-sized window so that it fills the entire screen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Minimize (-)" },
            { id: "b", text: "Maximize (square icon)" },
            { id: "c", text: "Close (x)" },
            { id: "d", text: "Sleep" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Clicking Maximize (the square icon in the top-right corner) expands the window to fill the whole screen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where on the Windows Desktop should Meera look to check today's date, current time, and speaker volume?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inside the Title Bar of Calculator" },
            { id: "b", text: "In the System Tray (Notification Area) at the far right of the Taskbar" },
            { id: "c", text: "Inside the Close (x) button" },
            { id: "d", text: "Behind the desktop Wallpaper" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The System Tray on the right end of the Taskbar displays the digital clock, date, speaker volume, battery, and Wi-Fi status.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aarav is stepping away for 10 minutes and wants his open apps to stay ready while saving power. Which Start Power option should he pick?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shut down" },
            { id: "b", text: "Restart" },
            { id: "c", text: "Sleep" },
            { id: "d", text: "Delete" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Sleep puts the computer into a low-power nap while keeping open apps ready when you return, unlike Shut down or Restart.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Clicking the Close (x) button in the corner of Paint shrinks the window to the Taskbar without exiting the app.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Clicking Close (x) exits the app completely (and asks to save unsaved work). Minimize (-) shrinks it to the Taskbar.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Operating System windows and power options:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Restart turns the computer off and boots it right back on" },
            { id: "b", text: "Shut down closes all apps and powers off the computer safely" },
            { id: "c", text: "Wallpaper is the background picture behind your Desktop icons" },
            { id: "d", text: "Clicking Minimize deletes all your saved files" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Restart reboots the system, Shut down powers off safely, and Wallpaper is the Desktop background. Minimize simply hides a window on the Taskbar.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Typing & Editing in WordPad / LibreOffice Writer",
      description:
        "Ch. 3 — Creating neat documents using word processing tools: text selection, Bold/Italic/Underline, Fonts, Colours, Copy/Paste, and Saving.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Writing Smarter on Screen</h2>
        <p>When you write a story or class notice in a notebook, if you change your mind about a heading, you have to erase or rewrite the whole page! A <strong>Word Processor</strong> like <strong>WordPad</strong> or <strong>LibreOffice Writer</strong> lets you type cleanly, style headings in bold colours, fix mistakes in one click, and save your work forever.</p>
        <ul>
          <li>Identify key parts of a Word Processor window: <strong>Title Bar, Ribbon/Toolbar, Document Area, Cursor</strong>.</li>
          <li>Select text and format it with <strong>Bold (B)</strong>, <strong>Italic (I)</strong>, <strong>Underline (U)</strong>, <strong>Font Style</strong>, <strong>Font Size</strong>, and <strong>Text Colour</strong>.</li>
          <li>Use helpful shortcuts like <strong>Undo (Ctrl+Z)</strong>, <strong>Copy (Ctrl+C)</strong>, <strong>Paste (Ctrl+V)</strong>, and <strong>Save (Ctrl+S)</strong>.</li>
        </ul>

        <h2>2. Essential Formatting &amp; Editing Tools</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rule of Formatting: Select First, Style Second!</span>
          <p>Before changing the colour, size, or boldness of words already typed, you must <strong>highlight (select)</strong> them by dragging the mouse across them! Look at the main formatting tools:</p>
          <ul>
            <li><strong>Font Family:</strong> Changes the handwriting style of letters (e.g., <em>Arial, Calibri, Times New Roman, Comic Sans</em>).</li>
            <li><strong>Font Size:</strong> Makes text bigger for titles (e.g., <code>20 pt</code>) or neat for paragraphs (e.g., <code>12 pt</code>).</li>
            <li><strong>Bold (B):</strong> Makes letters thicker and darker so headings stand out.</li>
            <li><strong>Italic (I):</strong> Slants letters gently to the right—great for book titles or emphasis.</li>
            <li><strong>Underline (U):</strong> Draws a line underneath important words.</li>
          </ul>
        </div>

        <h2>3. Formatting &amp; Keyboard Shortcuts Table</h2>
        <table>
          <thead>
            <tr>
              <th>Action</th>
              <th>Toolbar Icon / Menu</th>
              <th>Keyboard Shortcut</th>
              <th>Example Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bold</strong></td>
              <td><strong>B</strong></td>
              <td><code>Ctrl + B</code></td>
              <td><strong>Save Water</strong></td>
            </tr>
            <tr>
              <td><strong>Italic</strong></td>
              <td><em>I</em></td>
              <td><code>Ctrl + I</code></td>
              <td><em>Save Water</em></td>
            </tr>
            <tr>
              <td><strong>Underline</strong></td>
              <td><u>U</u></td>
              <td><code>Ctrl + U</code></td>
              <td><u>Save Water</u></td>
            </tr>
            <tr>
              <td><strong>Copy &amp; Paste</strong></td>
              <td>Copy / Paste buttons</td>
              <td><code>Ctrl + C</code> then <code>Ctrl + V</code></td>
              <td>Duplicates selected text</td>
            </tr>
            <tr>
              <td><strong>Cut &amp; Paste</strong></td>
              <td>Scissors / Paste</td>
              <td><code>Ctrl + X</code> then <code>Ctrl + V</code></td>
              <td>Moves selected text to a new place</td>
            </tr>
            <tr>
              <td><strong>Undo</strong></td>
              <td>Curved left arrow</td>
              <td><code>Ctrl + Z</code></td>
              <td>Cancels your last mistake instantly</td>
            </tr>
            <tr>
              <td><strong>Save Document</strong></td>
              <td>Floppy / File &rarr; Save</td>
              <td><code>Ctrl + S</code></td>
              <td>Saves document safely to disk</td>
            </tr>
          </tbody>
        </table>
        <p>Remember: <span class="note-formula">Select Text &rarr; Apply Font / Size / B / I / U &rarr; Save (Ctrl + S)</span></p>

        <h2>4. Worked Examples &amp; Document Lab</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Styling a School Notice Heading</span>
          <p><strong>Goal:</strong> Make the heading <code>SCHOOL PICNIC DAY</code> large, bold, underlined, and dark blue, while keeping the rest of the paragraph normal black text.</p>
          <ol>
            <li>Type the heading and press <strong>Enter</strong>, then type the picnic details below.</li>
            <li>Drag the mouse over ONLY <code>SCHOOL PICNIC DAY</code> to select it.</li>
            <li>Set <strong>Font Size</strong> to <code>18</code>, click <strong>B (Bold)</strong> and <strong>U (Underline)</strong>, and choose Dark Blue from <strong>Text Colour</strong>.</li>
            <li>Click <strong>Ctrl + S</strong> and save as <code>PicnicNotice.docx</code> (or <code>.odt</code> / <code>.rtf</code>).</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Duplicate a Chorus Line Without Retyping!</span>
          <p><strong>Task:</strong> Tanya typed a poem whose first line <em>"Twinkle, twinkle, little star"</em> appears at both the start and end. How can she reuse it in 2 seconds?</p>
          <p><strong>Solution:</strong> Select the first line &rarr; press <strong>Ctrl + C (Copy)</strong> &rarr; click at the bottom of the poem &rarr; press <strong>Ctrl + V (Paste)</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Rescue After Accidental Deletion!</span>
          <p><strong>Problem:</strong> Rohan accidentally selected his whole paragraph and pressed Delete!</p>
          <p><strong>Solution:</strong> Don't panic and don't retype! Immediately press <strong>Ctrl + Z (Undo)</strong> (or click the Undo arrow) and the entire paragraph reappears!</p>
        </div>

        <h2>5. Common Mistakes &amp; Word Processing Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Formatting Mistakes</span>
          <ul>
            <li><strong>Forgetting to select text first:</strong> Clicking <strong>B</strong> or changing Font Colour with nothing selected only changes future typing—not existing words!</li>
            <li><strong>Word Wrap magic:</strong> You do NOT need to press <em>Enter</em> at the end of every single line in a paragraph—the word processor wraps words to the next line automatically! Only press <em>Enter</em> to start a new paragraph.</li>
            <li><strong>Cut vs Copy:</strong> <em>Copy</em> leaves the original behind; <em>Cut</em> removes the original and moves it elsewhere.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "WordPad & Writer — Shortcut & Formatting Sheet",
          description: "Quick shortcut card and formatting review for Class 3.",
          htmlContent: `
            <h2>Word Processor Shortcut Card</h2>
            <p><span class="note-formula">Ctrl+B = Bold</span> | <span class="note-formula">Ctrl+I = Italic</span> | <span class="note-formula">Ctrl+U = Underline</span> | <span class="note-formula">Ctrl+S = Save</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Quick Quiz Check</span>
              <ul>
                <li>To bring back accidentally deleted text &rarr; <strong>Ctrl + Z (Undo)</strong></li>
                <li>To move text from top to bottom &rarr; <strong>Cut (Ctrl+X) + Paste (Ctrl+V)</strong></li>
                <li>Automatic line wrapping in a paragraph &rarr; <strong>Word Wrap</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which formatting option makes selected text thicker and darker so headings stand out?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Italic (I)" },
            { id: "b", text: "Bold (B)" },
            { id: "c", text: "Copy" },
            { id: "d", text: "Word Wrap" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Bold (B / Ctrl+B) thickens and darkens selected text to emphasize headings or key words.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which keyboard shortcut helps you immediately bring back text you deleted by mistake?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ctrl + Z (Undo)" },
            { id: "b", text: "Ctrl + B (Bold)" },
            { id: "c", text: "Ctrl + C (Copy)" },
            { id: "d", text: "Ctrl + U (Underline)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ctrl + Z triggers Undo, reversing your most recent edit or accidental deletion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a word processor, you must press the Enter key at the end of every single line inside a paragraph.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Word Wrap automatically moves words to the next line when the margin is reached; Enter is only needed for new paragraphs or headings.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about editing in WordPad / LibreOffice Writer:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ctrl + S saves your document" },
            { id: "b", text: "Ctrl + C copies text and Ctrl + V pastes it" },
            { id: "c", text: "You should select existing text before changing its font colour" },
            { id: "d", text: "Italic turns all letters into numbers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Ctrl+S saves, Ctrl+C/V copies and pastes, and selecting text first is required to restyle existing words. Italic simply slants text.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which formatting option slants selected letters gently to the right, often used for book titles or emphasis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bold (B)" },
            { id: "b", text: "Italic (I)" },
            { id: "c", text: "Underline (U)" },
            { id: "d", text: "Save" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Italic (Ctrl + I) slants selected text to the right, whereas Bold thickens it and Underline draws a line below it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Tanya wants to move a sentence from the top of her story to the bottom so it no longer remains at the top. Which shortcuts should she use?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ctrl + C (Copy) then Ctrl + V (Paste)" },
            { id: "b", text: "Ctrl + X (Cut) then Ctrl + V (Paste)" },
            { id: "c", text: "Ctrl + B (Bold) then Ctrl + U (Underline)" },
            { id: "d", text: "Ctrl + Z (Undo) then Ctrl + S (Save)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Cut (Ctrl + X) removes the selected text from its original place, and Paste (Ctrl + V) places it in the new spot.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rohan typed a notice, did NOT highlight any existing words, and clicked Bold (B) and Red Text Colour. What happens?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The entire document turns bold and red automatically" },
            { id: "b", text: "Existing words stay normal, and only new words typed at the cursor turn bold and red" },
            { id: "c", text: "The document closes without saving" },
            { id: "d", text: "WordPad deletes the heading" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "By the Golden Rule of Formatting, you must select existing text first; otherwise formatting applies only to new text you type next.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Pressing Ctrl + U in a word processor draws a line underneath the selected text.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Ctrl + U is the keyboard shortcut for Underline (U).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct keyboard shortcut pairs in WordPad / LibreOffice Writer:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ctrl + B applies Bold formatting" },
            { id: "b", text: "Ctrl + I applies Italic formatting" },
            { id: "c", text: "Ctrl + S saves the document" },
            { id: "d", text: "Ctrl + Z permanently erases your hard disk" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Ctrl+B (Bold), Ctrl+I (Italic), and Ctrl+S (Save) are standard word-processing shortcuts. Ctrl+Z is Undo.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Advanced Paint Tools",
      description:
        "Ch. 4 — Editing images in MS Paint using Select (Rectangular & Free-Form), Crop, Resize, and Flip/Rotate tools.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Editing Like a Picture Designer</h2>
        <p>You already know how to draw shapes and pour colours in Paint. What if you drew a rocket on the left side of the canvas and want to move it to the right—or turn a fish around to swim the opposite way without redrawing it? Paint's <strong>Image Editing Tools</strong>—<strong>Select, Crop, Resize,</strong> and <strong>Flip/Rotate</strong>—let you rearrange and transform drawings in seconds!</p>
        <ul>
          <li>Pick out any part of a drawing using <strong>Rectangular Selection</strong> or <strong>Free-Form Selection</strong>.</li>
          <li>Trim away extra empty white canvas using the <strong>Crop</strong> tool.</li>
          <li>Make a drawing larger or smaller with <strong>Resize</strong>, and turn or mirror it with <strong>Rotate / Flip</strong>.</li>
        </ul>

        <h2>2. Four Powerful Image Tools in Paint</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Each Image Tool Works</span>
          <ul>
            <li><strong>Rectangular Selection:</strong> Draws a dotted rectangle around part of your drawing so you can move, copy, or delete it.</li>
            <li><strong>Free-Form Selection:</strong> Lets you draw a custom curvy outline around an irregular shape (like a flower near another tree) to lift only that shape!</li>
            <li><strong>Crop Tool:</strong> Cuts away everything <em>outside</em> your selected box so only the part you chose stays on the canvas!</li>
            <li><strong>Resize Tool:</strong> Scales your picture bigger or smaller (e.g., <code>50%</code> makes it half size; <code>200%</code> doubles its size!).</li>
            <li><strong>Rotate &amp; Flip:</strong> <em>Rotate Right/Left 90&deg;</em> or <em>180&deg;</em> turns a drawing clockwise or upside down; <em>Flip Horizontal</em> creates a left-right mirror image; <em>Flip Vertical</em> flips top-to-bottom!</li>
          </ul>
        </div>

        <h2>3. Tool &amp; Effect Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Tool</th>
              <th>When Do You Use It?</th>
              <th>What Happens to the Drawing?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rectangular Select</strong></td>
              <td>Moving/copying a boxy area (house, car, text box)</td>
              <td>Dotted rectangle surrounds the chosen region</td>
            </tr>
            <tr>
              <td><strong>Free-Form Select</strong></td>
              <td>Picking one irregular object close to other drawings</td>
              <td>Custom lasso-like dotted path selects just that object</td>
            </tr>
            <tr>
              <td><strong>Crop</strong></td>
              <td>Removing unwanted empty space around a drawing</td>
              <td>Canvas shrinks tightly around your selection</td>
            </tr>
            <tr>
              <td><strong>Resize</strong></td>
              <td>Shrinking or enlarging an image neatly</td>
              <td>Changes width/height by percentage or pixels</td>
            </tr>
            <tr>
              <td><strong>Flip Horizontal</strong></td>
              <td>Making two symmetrical halves or reversing facing direction</td>
              <td>Left side swaps with right side (mirror reflection)</td>
            </tr>
            <tr>
              <td><strong>Rotate 90&deg; / 180&deg;</strong></td>
              <td>Turning a rocket sideways or turning a picture upside down</td>
              <td>Turns the selection or whole canvas by 90&deg; or 180&deg;</td>
            </tr>
          </tbody>
        </table>
        <p>Symmetry shortcut: <span class="note-formula">Draw Half &rarr; Copy + Paste &rarr; Flip Horizontal &rarr; Join!</span></p>

        <h2>4. Worked Examples: Paint Tricks &amp; Fixes</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Making a Perfectly Symmetrical Butterfly!</span>
          <p><strong>Goal:</strong> Draw a butterfly whose left and right wings match 100%.</p>
          <ol>
            <li>Draw ONLY the <strong>left wing</strong> carefully with Pencil, Brush, and Fill Bucket.</li>
            <li>Use <strong>Rectangular Select</strong> around the left wing, press <strong>Ctrl + C</strong> (Copy), then <strong>Ctrl + V</strong> (Paste).</li>
            <li>Click <strong>Rotate &rarr; Flip horizontal</strong> on the pasted wing!</li>
            <li>Turn on <strong>Transparent selection</strong> (under Select) so white doesn't cover anything, and slide the flipped wing right next to the body!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Creating a Fleet of Five Clouds</span>
          <p><strong>Question:</strong> Aarav drew one fluffy cloud. How can he fill the sky with five identical clouds without drawing each one from scratch?</p>
          <p><strong>Solution:</strong> Select the cloud using <strong>Select</strong> &rarr; Copy (<strong>Ctrl + C</strong>) &rarr; Paste (<strong>Ctrl + V</strong>) four times, dragging each pasted cloud to a different spot in the sky! He can even use <strong>Resize</strong> on one cloud to make a smaller baby cloud.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Trimming Extra White Margin With Crop</span>
          <p><strong>Problem:</strong> Meera drew a small smiley badge in the middle of a huge white canvas and wants to save ONLY the badge without white borders.</p>
          <p><strong>Solution:</strong> Draw a tight box around the smiley badge with <strong>Rectangular Select</strong>, then click <strong>Crop</strong>! Everything outside the dotted box disappears cleanly.</p>
        </div>

        <h2>5. Common Mistakes &amp; Paint Editing Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out When Editing Images!</span>
          <ul>
            <li><strong>Crop deletes everything outside!</strong> Always check your dotted selection box before clicking <em>Crop</em>—if you cropped too much, press <strong>Ctrl + Z</strong> immediately.</li>
            <li><strong>White box covering nearby art?</strong> Turn ON <strong>Transparent selection</strong> in the Select dropdown so white pixels inside your selection box stay invisible!</li>
            <li><strong>Flip vs Rotate 180&deg;:</strong> <em>Flip Horizontal</em> mirrors left-to-right (like looking in a mirror); <em>Rotate 180&deg;</em> turns the object completely upside down!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Advanced Paint Tools — Action Guide",
          description: "Quick step reference for Select, Crop, Resize, and Flip/Rotate in Paint.",
          htmlContent: `
            <h2>Advanced Paint Tools Reference</h2>
            <p><span class="note-formula">Select + Crop = Trim Borders</span> | <span class="note-formula">Copy + Flip Horizontal = Mirror Art</span></p>
            <div class="note-box note-box-violet">
              <span class="note-box-title">Mini Challenge Answers</span>
              <ul>
                <li>Which selection tool traces around an odd-shaped leaf? &rarr; <strong>Free-Form Selection</strong></li>
                <li>Which option turns a left-facing car into a right-facing car? &rarr; <strong>Flip Horizontal</strong></li>
                <li>Which tool hides the white background around a dragged sticker? &rarr; <strong>Transparent Selection</strong></li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which Paint tool keeps ONLY the selected area and cuts away everything outside it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fill Bucket" },
            { id: "b", text: "Crop" },
            { id: "c", text: "Pencil" },
            { id: "d", text: "Magnifier" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Crop tool trims the canvas tightly around the selected area and removes everything outside it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "To turn a drawing of a fish facing LEFT so that it faces RIGHT (like a mirror reflection), which command should you use?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Flip Horizontal" },
            { id: "b", text: "Crop" },
            { id: "c", text: "Eraser" },
            { id: "d", text: "Resize to 100%" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Flip Horizontal mirrors an image left-to-right so a left-facing fish faces right.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Free-Form Selection lets you draw a custom curved outline around an irregular shape instead of only a rectangle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Free-Form Selection lets you trace any irregular path around a shape.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL tasks you can perform using Paint's advanced image tools:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Shrink or enlarge a drawing with Resize" },
            { id: "b", text: "Turn an object by 90 degrees or 180 degrees with Rotate" },
            { id: "c", text: "Copy and paste a selected object multiple times" },
            { id: "d", text: "Print a 3D chocolate cake directly from the monitor" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Resize, Rotate, and Copy/Paste of selections are all built-in Paint image editing features.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If you use the Resize tool in Paint and set the percentage to 50%, what happens to your drawing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It becomes twice as big" },
            { id: "b", text: "It shrinks to half its size" },
            { id: "c", text: "It flips upside down" },
            { id: "d", text: "It turns black and white" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Resizing to 50% scales the width and height to half of the original size, while 200% doubles it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Aarav copied a white-boxed cloud onto a blue sky in Paint, and the white box covered part of his sky. Which option hides that white background?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Transparent selection" },
            { id: "b", text: "Crop" },
            { id: "c", text: "Rotate 90 degrees" },
            { id: "d", text: "Pencil" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Turning ON 'Transparent selection' under the Select menu makes the background white pixels inside a selection box invisible.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Meera drew only the left wing of a butterfly in Paint. Which sequence creates a matching symmetrical right wing fastest?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Select left wing -> Crop -> Save" },
            { id: "b", text: "Select left wing -> Copy (Ctrl+C) -> Paste (Ctrl+V) -> Flip Horizontal" },
            { id: "c", text: "Select left wing -> Erase -> Resize to 200%" },
            { id: "d", text: "Use Fill Bucket on the empty white canvas" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Copying and pasting the left wing, then applying Flip Horizontal, creates an exact mirror-image right wing.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Using Flip Horizontal on a drawing gives the exact same result as Rotate 180 degrees.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Flip Horizontal mirrors left-to-right (staying upright), whereas Rotate 180 degrees turns the drawing upside down.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Paint's image-editing tools:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Flip Vertical flips a picture top-to-bottom" },
            { id: "b", text: "Crop removes everything outside your dotted selection box" },
            { id: "c", text: "Resize to 200% makes a drawing twice as large" },
            { id: "d", text: "Free-Form Selection can only draw straight squares" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Flip Vertical flips top-to-bottom, Crop trims outside the selection, and 200% doubles image dimensions. Free-Form Selection draws curved custom outlines.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to Visual Block Coding",
      description:
        "Ch. 5 — Stepping into Scratch / Blockly programming: understanding Sprites, Stage, X-Y coordinates, Backdrops, and snapping coding blocks together.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Coding Like Snapping LEGO Bricks!</h2>
        <p>Welcome to <strong>Visual Block Coding</strong>! Instead of typing difficult punctuation marks, programs like <strong>Scratch</strong> and <strong>Blockly</strong> let you snap colourful puzzle blocks together to build animations, interactive stories, and mini-games! Every block snaps cleanly into place so you can focus on big creative ideas.</p>
        <ul>
          <li>Identify the four main areas of the Scratch screen: <strong>Stage, Sprite List, Block Palette,</strong> and <strong>Scripts (Coding) Area</strong>.</li>
          <li>Explain what a <strong>Sprite</strong> and a <strong>Backdrop</strong> are.</li>
          <li>Understand how positions on the Stage work using the centre point <code>(x: 0, y: 0)</code>.</li>
        </ul>

        <h2>2. Inside the Scratch Workspace</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Scratch Words</span>
          <ul>
            <li><strong>Sprite:</strong> Any character or object that performs actions in your project (by default, the friendly orange <strong>Scratch Cat</strong>!). You can add animals, rockets, balls, or draw your own sprite.</li>
            <li><strong>Stage:</strong> The white theatre screen where your sprites move, talk, and play out your story!</li>
            <li><strong>Backdrop:</strong> The background scenery behind the sprites (like a jungle, space, classroom, or underwater reef).</li>
            <li><strong>Block Palette:</strong> Colour-coded categories of puzzle blocks on the left (e.g., Blue = Motion, Purple = Looks, Yellow = Events, Orange = Control).</li>
            <li><strong>Script Area:</strong> The middle workspace where you drag and snap blocks together into a <strong>Script</strong> (program).</li>
            <li><strong>Green Flag (&#9873;) &amp; Red Stop (&#9679;):</strong> Click the Green Flag to start your program, and the Red Octagon to stop it!</li>
          </ul>
        </div>

        <h2>3. Scratch Screen Parts &amp; Stage Coordinates Table</h2>
        <table>
          <thead>
            <tr>
              <th>Part / Concept</th>
              <th>What It Does</th>
              <th>Fun Analogy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Stage</strong></td>
              <td>Displays the animation (width: <code>-240</code> to <code>+240</code>, height: <code>-180</code> to <code>+180</code>)</td>
              <td>Theatre Stage</td>
            </tr>
            <tr>
              <td><strong>Sprite</strong></td>
              <td>Performs actions, talks, moves, changes costumes</td>
              <td>Actor on the Stage</td>
            </tr>
            <tr>
              <td><strong>Backdrop</strong></td>
              <td>Background scene of the Stage</td>
              <td>Painted Stage Scenery</td>
            </tr>
            <tr>
              <td><strong>Script</strong></td>
              <td>A stack of snapped blocks telling a sprite what to do</td>
              <td>Actor's Script / Recipe</td>
            </tr>
            <tr>
              <td><strong>Green Flag</strong></td>
              <td>Runs blocks starting with <code>when [green flag] clicked</code></td>
              <td>"Action!" Clapperboard</td>
            </tr>
          </tbody>
        </table>
        <p>Centre of Stage: <span class="note-formula">Centre = (x: 0, y: 0) | Right = +x | Left = -x | Up = +y | Down = -y</span></p>

        <h2>4. Worked Examples &amp; First Scratch Explorations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Bringing a Sprite Back to Centre Stage</span>
          <p><strong>Problem:</strong> Aarav dragged his Rocket sprite off near the top-right edge and wants it to start right in the middle of the Stage every time.</p>
          <p><strong>Solution:</strong> Look at the <strong>X</strong> and <strong>Y</strong> boxes below the Stage (or use a Motion block) and set <strong><code>x = 0</code></strong> and <strong><code>y = 0</code></strong>! Immediately the Rocket jumps to the exact centre of the Stage.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Why Didn't Anything Happen When I Clicked the Green Flag?</span>
          <p><strong>Problem:</strong> Ananya snapped <code>move 10 steps</code> onto the Script Area, clicked the Green Flag (&#9873;), and the Cat did not move!</p>
          <p><strong>Solution:</strong> A script only runs on the Green Flag if it has the yellow Hat block <strong><code>when [green flag] clicked</code></strong> snapped on top! Without that Event starter block, Scratch doesn't know <em>when</em> to start those steps.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Designing a Space Story Scene</span>
          <p><strong>Task:</strong> Pick the right Scratch ingredients to build a story about an astronaut floating near Saturn.</p>
          <p><strong>Solution:</strong> Choose a <strong>Stars / Nebula Backdrop</strong> for the Stage, add an <strong>Astronaut Sprite</strong> and a <strong>Planet Sprite</strong> from the Sprite Library, and snap coding blocks in each sprite's Script Area!</p>
        </div>

        <h2>5. Common Mistakes &amp; Coding Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Beginner Scratch Mistakes to Avoid</span>
          <ul>
            <li><strong>Coding inside the Stage instead of the Sprite!</strong> Each sprite has its own Script Area. Always click the sprite thumbnail first before adding Motion blocks.</li>
            <li><strong>Blocks not snapped together:</strong> If there is a gap between two blocks, the bottom block won't run. Wait for the white snap shadow before dropping!</li>
            <li><strong>Save your Scratch project:</strong> Give your project a clear name and save so you can continue next week!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Scratch Basics — Workspace & Coordinates Sheet",
          description: "Quick visual guide to Scratch workspace parts and Stage (x, y) coordinates.",
          htmlContent: `
            <h2>Scratch Workspace Cheat Sheet</h2>
            <p><span class="note-formula">Sprite = Actor</span> | <span class="note-formula">Stage = Screen</span> | <span class="note-formula">Backdrop = Background</span> | <span class="note-formula">Centre = (0, 0)</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Block Colour Memory Trick</span>
              <ul>
                <li><strong>Blue:</strong> Motion (moving &amp; turning)</li>
                <li><strong>Purple:</strong> Looks (talking, costumes, size)</li>
                <li><strong>Yellow:</strong> Events (starting triggers like Green Flag)</li>
                <li><strong>Orange:</strong> Control (wait, repeat loops)</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "In Scratch, what is a character or object that moves and performs actions on the Stage called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Backdrop" },
            { id: "b", text: "Sprite" },
            { id: "c", text: "Taskbar" },
            { id: "d", text: "Cursor" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A Sprite is an actor or object (such as the Scratch Cat) that runs scripts on the Stage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the (x, y) coordinates of the exact CENTRE of the Scratch Stage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(100, 100)" },
            { id: "b", text: "(0, 0)" },
            { id: "c", text: "(-240, 180)" },
            { id: "d", text: "(10, 20)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The centre point of the Scratch Stage is always x = 0, y = 0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A Backdrop in Scratch is the background image displayed behind the Sprites on the Stage.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Backdrops decorate the Stage background (e.g., forest, city, space).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Scratch visual coding:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Blocks snap together like puzzle pieces in the Script Area" },
            { id: "b", text: "The Green Flag starts scripts that begin with 'when green flag clicked'" },
            { id: "c", text: "Moving right increases x, while moving left decreases x" },
            { id: "d", text: "Scratch can only hold one single Sprite at a time" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Scratch snaps puzzle blocks, uses the Green Flag to run scripts, and moves along X/Y coordinates. You can add many sprites to one project!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which button in Scratch do you click to immediately stop all running scripts?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Green Flag" },
            { id: "b", text: "Red Stop octagon" },
            { id: "c", text: "Blue Motion circle" },
            { id: "d", text: "Backpack tab" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Clicking the Red Stop button next to the Green Flag stops all currently running Scratch scripts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Ananya dragged 'move 10 steps' into the Script Area and clicked the Green Flag, but the Cat did not move. Which block was missing on top?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "when [green flag] clicked" },
            { id: "b", text: "next costume" },
            { id: "c", text: "if on edge, bounce" },
            { id: "d", text: "hide" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A script only starts when the Green Flag is clicked if it begins with the yellow Event hat block 'when [green flag] clicked'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A Rocket sprite starts at the Stage centre (x: 0, y: 0). If you move it to (x: -120, y: 80), where does it go?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Right and downward from the centre" },
            { id: "b", text: "Left and upward from the centre" },
            { id: "c", text: "Right and upward from the centre" },
            { id: "d", text: "It stays at the exact centre" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Negative x (-120) moves left of centre, and positive y (+80) moves upward from centre.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "All Sprites in a Scratch project share one single Script Area, so you never need to select a Sprite before adding blocks.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Each Sprite (and the Stage) has its own separate Script Area, so you must click the Sprite first before coding it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct Scratch block category colour matches:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Blue = Motion blocks" },
            { id: "b", text: "Purple = Looks blocks" },
            { id: "c", text: "Yellow = Events blocks" },
            { id: "d", text: "Black = Backdrop erasing blocks" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "In Scratch, Motion is Blue, Looks is Purple, and Events is Yellow (Control is Orange).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Motion & Looks Blocks in Scratch",
      description:
        "Ch. 6 — Programming Sprites to walk, turn, bounce, speak, switch costumes, and grow or shrink using Motion (Blue) and Looks (Purple) blocks.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Making Sprites Come Alive!</h2>
        <p>Now that you know your way around the Scratch Stage, let's make your Sprite actually <strong>walk, turn, glide, talk in speech bubbles, change costumes, and grow!</strong> We do this using two exciting block families: <strong>Motion Blocks (Blue)</strong> and <strong>Looks Blocks (Purple)</strong>.</p>
        <ul>
          <li>Use <strong>Motion blocks</strong> (<code>move</code>, <code>turn</code>, <code>go to x: y:</code>, <code>glide</code>, <code>if on edge, bounce</code>).</li>
          <li>Use <strong>Looks blocks</strong> (<code>say</code>, <code>think</code>, <code>next costume</code>, <code>change size by</code>, <code>show</code> / <code>hide</code>).</li>
          <li>Combine Motion, Looks, and a short <code>wait</code> block to create a smooth walking or talking animation!</li>
        </ul>

        <h2>2. Blue Motion Blocks &amp; Purple Looks Blocks</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Motion vs Looks — What Each Category Controls</span>
          <ul>
            <li><strong>Motion Blocks (Blue):</strong> Control <em>where</em> a sprite is and <em>which direction</em> it faces. Negative steps (e.g., <code>move -10 steps</code>) walk backwards!</li>
            <li><strong>Looks Blocks (Purple):</strong> Control <em>how</em> a sprite appears and <em>what it says</em>—speech bubbles, costumes (walking poses!), size, colour effects, and visibility.</li>
          </ul>
        </div>

        <h2>3. Essential Motion &amp; Looks Blocks Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Block</th>
              <th>Category (Colour)</th>
              <th>What It Does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>move (10) steps</code></td>
              <td>Motion (Blue)</td>
              <td>Moves the sprite forward in the direction it is facing</td>
            </tr>
            <tr>
              <td><code>turn &#8635; (15) degrees</code></td>
              <td>Motion (Blue)</td>
              <td>Rotates the sprite clockwise (right) by 15 degrees</td>
            </tr>
            <tr>
              <td><code>go to x: (0) y: (0)</code></td>
              <td>Motion (Blue)</td>
              <td>Teleports the sprite instantly to exact Stage coordinates</td>
            </tr>
            <tr>
              <td><code>glide (1) secs to x: (100) y: (0)</code></td>
              <td>Motion (Blue)</td>
              <td>Slides the sprite smoothly over 1 second to the target spot</td>
            </tr>
            <tr>
              <td><code>if on edge, bounce</code></td>
              <td>Motion (Blue)</td>
              <td>Makes the sprite bounce back instead of walking off the Stage</td>
            </tr>
            <tr>
              <td><code>say [Hello!] for (2) seconds</code></td>
              <td>Looks (Purple)</td>
              <td>Shows a comic speech bubble for 2 seconds, then hides it</td>
            </tr>
            <tr>
              <td><code>next costume</code></td>
              <td>Looks (Purple)</td>
              <td>Switches to the sprite's next pose (creates walking/flapping!)</td>
            </tr>
            <tr>
              <td><code>change size by (10)</code> / <code>set size to (100)%</code></td>
              <td>Looks (Purple)</td>
              <td>Grows (positive) or shrinks (negative) the sprite</td>
            </tr>
            <tr>
              <td><code>show</code> / <code>hide</code></td>
              <td>Looks (Purple)</td>
              <td>Makes the sprite appear or turn invisible on the Stage</td>
            </tr>
          </tbody>
        </table>
        <p>Walking animation formula: <span class="note-formula">move (10) steps + next costume + wait (0.2) secs = Smooth Walk!</span></p>

        <h2>4. Worked Examples: Mini Scratch Scripts</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Greeting &amp; Walking Cat Script</span>
          <p><strong>Goal:</strong> When the Green Flag is clicked, Scratch Cat starts at the centre, says <em>"Let's go!"</em> for 2 seconds, and walks 50 steps forward.</p>
          <ol>
            <li><code>when [green flag] clicked</code> (Events - Yellow)</li>
            <li><code>go to x: (0) y: (0)</code> (Motion - Blue)</li>
            <li><code>say [Let's go!] for (2) seconds</code> (Looks - Purple)</li>
            <li><code>move (50) steps</code> (Motion - Blue)</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Making a Sprite Walk Backwards or Turn Around</span>
          <p><strong>Question:</strong> Diya's Bird sprite hit the right edge of the Stage and needs to fly smoothly back to the left edge <code>(-180, 50)</code> in 2 seconds. Which block makes it slide smoothly instead of teleporting?</p>
          <p><strong>Solution:</strong> Use <strong><code>glide (2) secs to x: (-180) y: (50)</code></strong>! Unlike <code>go to</code> (which jumps instantly), <code>glide</code> shows smooth movement across the sky. Adding <code>if on edge, bounce</code> also helps sprites bounce off walls automatically!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Growing Balloon Effect</span>
          <p><strong>Task:</strong> Make a Balloon sprite grow bigger three times when clicked, then reset to normal size.</p>
          <p><strong>Solution:</strong> Snap <code>when this sprite clicked</code> &rarr; <code>repeat (3) [ change size by (20) + wait (0.3) seconds ]</code>, and put <code>set size to (100)%</code> under <code>when [green flag] clicked</code> so it always starts normal size!</p>
        </div>

        <h2>5. Common Mistakes &amp; Scratch Debugging Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Motion &amp; Looks Bugs</span>
          <ul>
            <li><strong>Sprite disappeared and won't come back!</strong> If you used <code>hide</code> in a script, always add <strong><code>show</code></strong> right under <code>when [green flag] clicked</code> so it reappears next run!</li>
            <li><strong>Sprite flipped upside down when bouncing!</strong> Set the sprite's rotation style to <strong>Left-Right</strong> (using <code>set rotation style [left-right]</code>) so it turns around cleanly instead of walking on its head!</li>
            <li><strong>Too fast to see:</strong> Computers execute blocks in milliseconds—add a short <code>wait (0.2) seconds</code> inside animations so your eyes can see each costume change!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Scratch Motion & Looks — Script Builder Sheet",
          description: "Quick reference for building walking, talking, and bouncing scripts in Scratch.",
          htmlContent: `
            <h2>Motion &amp; Looks Script Sheet</h2>
            <p><span class="note-formula">Blue = Motion (Move, Turn, Glide)</span> | <span class="note-formula">Purple = Looks (Say, Costume, Size)</span></p>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Debug the Bug!</span>
              <ul>
                <li>Sprite is invisible on restart? &rarr; Add <strong><code>show</code></strong> at the start!</li>
                <li>Sprite walks upside down after bouncing? &rarr; Set rotation style to <strong>left-right</strong>!</li>
                <li>Want smooth sliding instead of instant jump? &rarr; Use <strong><code>glide</code></strong> instead of <code>go to</code>!</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "Which category colour do the 'say Hello!' and 'next costume' blocks belong to in Scratch?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Motion (Blue)" },
            { id: "b", text: "Looks (Purple)" },
            { id: "c", text: "Events (Yellow)" },
            { id: "d", text: "Operators (Green)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Speech bubbles ('say'), costumes ('next costume'), size, and show/hide belong to the purple Looks category.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Motion block slides a Sprite smoothly to a chosen (x, y) position over a set number of seconds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "glide (1) secs to x: ... y: ..." },
            { id: "b", text: "hide" },
            { id: "c", text: "think Hmm..." },
            { id: "d", text: "change size by 10" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The 'glide () secs to x: () y: ()' block animates smooth motion from the sprite's current spot to the target coordinates.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using 'move -10 steps' makes a Sprite move backwards in the opposite direction it is facing.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Positive numbers move forward; negative numbers like -10 move the sprite backwards.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL blocks that come from the Blue MOTION category in Scratch:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "move 10 steps" },
            { id: "b", text: "turn 15 degrees" },
            { id: "c", text: "if on edge, bounce" },
            { id: "d", text: "say Hello! for 2 seconds" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Move, turn, and 'if on edge, bounce' are Motion blocks; 'say' is a Looks block.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Purple Looks block makes a Sprite disappear (turn invisible) on the Stage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "show" },
            { id: "b", text: "hide" },
            { id: "c", text: "move 10 steps" },
            { id: "d", text: "next costume" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The 'hide' Looks block hides the sprite from view on the Stage, while 'show' makes it visible again.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which combination of blocks produces a smooth walking animation that you can clearly see on screen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "hide + stop all" },
            { id: "b", text: "move (10) steps + next costume + wait (0.2) seconds" },
            { id: "c", text: "set size to 0% + turn 180 degrees" },
            { id: "d", text: "go to x: 0 y: 0 + hide" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Moving forward, switching to the next walking pose ('next costume'), and pausing briefly ('wait 0.2 secs') creates a smooth animation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Diya's Bird sprite bounced off the Stage edge using 'if on edge, bounce' and started flying upside down! How can she fix it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Set the sprite's rotation style to 'left-right'" },
            { id: "b", text: "Delete the Stage Backdrop" },
            { id: "c", text: "Change 'move 10 steps' to 'hide'" },
            { id: "d", text: "Increase size to 500%" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Setting rotation style to 'left-right' makes the sprite flip horizontally at edges instead of rotating upside down.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The 'go to x: (0) y: (0)' block slides a Sprite slowly across the Stage over 2 seconds instead of jumping instantly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! 'go to x: y:' teleports the sprite instantly; 'glide () secs to x: () y: ()' slides it smoothly over time.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL blocks that belong to the Purple LOOKS category in Scratch:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "next costume" },
            { id: "b", text: "change size by (10)" },
            { id: "c", text: "show" },
            { id: "d", text: "turn 15 degrees" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'next costume', 'change size by', and 'show' are purple Looks blocks. 'turn 15 degrees' is a blue Motion block.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Safe & Responsible Use of Computers",
      description:
        "Ch. 7 — Healthy ergonomics, protecting your eyes (20-20-20 rule), keeping passwords private, avoiding strangers/pop-ups, and being kind online.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Smart, Healthy &amp; Safe Digital Citizens</h2>
        <p>Using computers for art, coding, and school projects is awesome—and just like we wear a helmet when riding a bicycle, we follow simple safety rules when using computers! Being a <strong>responsible digital user</strong> means caring for <em>your body</em>, <em>your computer</em>, and <em>other people's feelings</em>.</p>
        <ul>
          <li>Practise healthy sitting <strong>ergonomics</strong> and the <strong>20-20-20 eye rule</strong>.</li>
          <li>Keep personal details and <strong>passwords</strong> private and ask a trusted adult before clicking unknown links or downloads.</li>
          <li>Show respect for others' work and practise kindness whenever using shared school computers or online spaces.</li>
        </ul>

        <h2>2. Three Pillars of Safe &amp; Responsible Computing</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Health, Privacy &amp; Respect</span>
          <ul>
            <li><strong>Healthy Body &amp; Eyes (Ergonomics):</strong> Sit upright with your back supported, feet flat on the floor (or footrest), and monitor at arm's length and eye level.</li>
            <li><strong>The 20-20-20 Rule:</strong> Every <strong>20 minutes</strong>, look at something <strong>20 feet</strong> away for <strong>20 seconds</strong> so your eyes relax!</li>
            <li><strong>Privacy &amp; Password Safety:</strong> Never share your home address, phone number, school name, photo, or password with strangers online. A strong password mixes letters, numbers, and symbols (never <code>1234</code>!).</li>
            <li><strong>Pop-ups &amp; Unknown Downloads:</strong> Never click flashy pop-ups saying <em>"You won a free prize! Click here!"</em>—always ask a parent or teacher first.</li>
          </ul>
        </div>

        <h2>3. Safe vs Unsafe Habits Table</h2>
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Safe &amp; Responsible Habit</th>
              <th>Unsafe Habit to Avoid</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sitting Posture</strong></td>
              <td>Back straight, screen at arm's length, blinking often</td>
              <td>Hunching forward 5 inches from the monitor</td>
            </tr>
            <tr>
              <td><strong>Shared Lab Computer</strong></td>
              <td>Save in your own folder; log out when done; respect classmates' files</td>
              <td>Renaming, deleting, or peeking into someone else's files</td>
            </tr>
            <tr>
              <td><strong>Passwords</strong></td>
              <td>Keep passwords secret (share only with parents/teachers if needed)</td>
              <td>Telling friends your password or using <code>12345</code></td>
            </tr>
            <tr>
              <td><strong>Pop-Ups &amp; Links</strong></td>
              <td>Call a parent or teacher if a strange box pops up</td>
              <td>Clicking "Download Now!" on unknown game pop-ups</td>
            </tr>
            <tr>
              <td><strong>Screen Balance</strong></td>
              <td>Mix study screen time with outdoor play, reading, and sleep</td>
              <td>Staring at screens late at night right before bed</td>
            </tr>
          </tbody>
        </table>
        <p>Eye-care formula: <span class="note-formula">Every 20 min &rarr; Look 20 ft away &rarr; For 20 sec (20-20-20 Rule)</span></p>

        <h2>4. Worked Examples &amp; Real-Life Safety Decisions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Flashy "Free Toy!" Pop-Up</span>
          <p><strong>Scenario:</strong> While watching a school science video with his tablet, a bright flashing box pops up: <em>"CONGRATULATIONS! Click here and type your home address to claim a free bicycle!"</em> What should Kabir do?</p>
          <p><strong>Solution:</strong> <strong>Do NOT click it and NEVER type his home address!</strong> Close the pop-up or immediately call his parents or teacher to check it safely.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Choosing a Better Password</span>
          <p><strong>Question:</strong> Which password is safer for Meera's school learning portal: <code>meera123</code> or <code>BlueKite#48</code>?</p>
          <p><strong>Solution:</strong> <strong><code>BlueKite#48</code></strong> is much stronger! It is longer and mixes capital letters, small letters, a symbol (<code>#</code>), and numbers—whereas <code>meera123</code> uses her own name and easy digits that anyone could guess.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Respecting Classmates on a Shared Computer</span>
          <p><strong>Scenario:</strong> Rohan sits at Computer #4 in the school lab and sees Riya forgot to close her Paint drawing. What is the kind, responsible thing to do?</p>
          <p><strong>Solution:</strong> Do <strong>not</strong> scribble on or delete Riya's drawing! Tell the teacher or politely save/close it cleanly without altering her work.</p>
        </div>

        <h2>5. Common Mistakes &amp; Safety Checklist</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Stay Sharp &amp; Stay Kind!</span>
          <ul>
            <li><strong>Don't forget to blink!</strong> When staring at a screen, people blink less, making eyes dry. Follow the <strong>20-20-20 rule</strong>.</li>
            <li><strong>Never copy someone else's work and call it yours:</strong> Always give credit or create your own original drawings and stories.</li>
            <li><strong>If anything online feels confusing, scary, or mean:</strong> Stop right away and tell a trusted adult (parent or teacher)—you are never in trouble for asking for help!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Safe & Responsible Computing — Healthy & Cyber Checklist",
          description: "Ergonomics, password strength, and digital kindness checklist for Class 3.",
          htmlContent: `
            <h2>Digital Safety &amp; Ergonomics Checklist</h2>
            <p><span class="note-formula">20-20-20 Eye Rule</span> | <span class="note-formula">Private Info Stays Private</span> | <span class="note-formula">Ask an Adult First</span></p>
            <div class="note-box note-box-blue">
              <span class="note-box-title">4 Things Never to Share Online Without Parents</span>
              <ol>
                <li>Your full home address</li>
                <li>Your phone number</li>
                <li>Your school timetable / exact location</li>
                <li>Your account passwords</li>
              </ol>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What does the '20-20-20 Rule' recommend to keep your eyes healthy while using a computer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sit 20 inches from a TV for 20 hours" },
            { id: "b", text: "Every 20 minutes, look at something 20 feet away for 20 seconds" },
            { id: "c", text: "Type 20 words every 20 seconds" },
            { id: "d", text: "Restart the computer 20 times a day" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The 20-20-20 rule relieves eye strain by looking 20 feet away for 20 seconds every 20 minutes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following is the STRONGEST and safest password?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "123456" },
            { id: "b", text: "password" },
            { id: "c", text: "MangoTree#79" },
            { id: "d", text: "aaaaa" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "MangoTree#79 combines uppercase, lowercase, a symbol (#), and numbers, making it hard to guess.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If a flashing pop-up says 'You won a free tablet! Enter your home address!', you should immediately type your address.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Such pop-ups are often scams. Never share personal details or click suspicious pop-ups; ask a parent or teacher.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL safe and responsible computer habits:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sit upright with the monitor at eye level and arm's length" },
            { id: "b", text: "Ask a parent or teacher before downloading any file" },
            { id: "c", text: "Respect classmates' files on shared lab computers" },
            { id: "d", text: "Share your password with strangers in game chats" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Good posture, checking with adults before downloads, and respecting classmates' work are safe habits. Passwords must never be shared with strangers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When sitting at a desktop computer, where should the monitor be placed for healthy posture?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only 3 inches from your nose" },
            { id: "b", text: "About an arm's length away and at eye level" },
            { id: "c", text: "On the floor under your feet" },
            { id: "d", text: "High above your head so you bend your neck backward" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Keeping the monitor at arm's length and at eye level prevents neck and eye strain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Rohan sits at a shared lab computer and notices his classmate Riya forgot to close her Paint drawing. What is the responsible thing to do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Scribble over her drawing and delete it" },
            { id: "b", text: "Rename her file with his own name" },
            { id: "c", text: "Do not alter her work; tell the teacher or close it safely without deleting" },
            { id: "d", text: "Turn off the main power switch immediately" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Respecting classmates' files on shared computers means never altering or deleting their work.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is 'BlueKite#48' a much stronger password for Meera than 'meera123'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because it includes her first name so friends can guess it" },
            { id: "b", text: "Because it avoids her name and mixes uppercase, lowercase, a symbol (#), and numbers" },
            { id: "c", text: "Because it has only numbers" },
            { id: "d", text: "Because shorter passwords are always harder to guess" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Strong passwords avoid personal names and combine uppercase/lowercase letters, symbols, and digits.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When staring at a screen, people naturally blink less, so following the 20-20-20 rule helps stop eyes from getting dry and tired.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Taking regular 20-second breaks to look 20 feet away rests eye muscles and reminds you to blink.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL personal details you should NEVER share with strangers online without parents' permission:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Your full home address" },
            { id: "b", text: "Your phone number" },
            { id: "c", text: "Your account passwords" },
            { id: "d", text: "The fact that Earth orbits the Sun" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Home address, phone number, and passwords are private details that must never be shared with strangers online.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
