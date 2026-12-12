import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS10_COMPUTER_AI: SeedSubjectSpec = {
  name: "Computer Applications & Artificial Intelligence",
  description:
    "CBSE Class 10 Computer Applications (Code 165) & Artificial Intelligence (Code 417) — Networking Protocols & Cyber Ethics, HTML5, CSS3, AI Domains, AI Project Cycle, Computer Vision, NLP (BoW & TF-IDF), Model Evaluation Metrics & Confusion Matrix, and Python for Data & AI.",
  books: [
    {
      title: "Class 10 Computer Applications & AI (CBSE 165/417) — Board Guide",
      author: "EduPulse CS & AI Faculty",
      publisher: "EduPulse CBSE Board Series",
      language: "English",
      description:
        "Complete board handbook covering TCP/IP, HTTP/HTTPS, SMTP/POP3/FTP/SSH, Cyber Ethics & IPR, HTML5 tables/forms, CSS Box Model, AI Project Cycle, CV kernels, NLP TF-IDF, Confusion Matrix Precision/Recall/F1 formulas, and Python NumPy/Pandas scripting.",
      fileName: "class10-computer-ai-board-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part A: Computer Applications (CBSE Code 165)",
          lines: [
            "1. Networking & Protocols: WWW vs Internet, TCP/IP, HTTP/HTTPS, SMTP/POP3/IMAP, FTP/SFTP, SSH, Telnet; IPR, Plagiarism, Open Source vs Proprietary, Digital Divide.",
            "2. HTML5: <!DOCTYPE html>, semantic tags, <ul>/<ol>/<dl>, <table> (rowspan/colspan), <a href>, <img>, <audio>/<video>, <form> inputs.",
            "3. CSS3: Inline/Internal/External stylesheets, element/class/id selectors, specificity, Box Model (content, padding, border, margin), typography & layout.",
          ],
        },
        {
          heading: "Part B: Artificial Intelligence (CBSE Code 417)",
          lines: [
            "4. AI & Domains: Multiple intelligences, ML vs DL, Statistical Data, Computer Vision, NLP.",
            "5. AI Project Cycle: 4Ws Canvas, Training/Testing split, Rule-based vs Learning-based (Supervised/Unsupervised/Reinforcement).",
            "6. Computer Vision: RGB/grayscale pixels (0-255), image features, edges/corners, Convolution kernel intuition, classification/object detection.",
            "7. NLP: Sentence segmentation, tokenisation, stopword removal, stemming vs lemmatisation, Bag of Words (BoW), TF-IDF.",
            "8. Evaluation: Confusion Matrix (TP, FP, FN, TN), Accuracy, Precision, Recall, F1 Score; overfitting vs underfitting.",
            "9. Python for Data & AI: Dictionaries, functions, file handling/CSV, NumPy arrays, Pandas DataFrames & Matplotlib charts.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 Computer Applications — Networking, HTML5 & CSS Board Exam",
      description:
        "CBSE Code 165 assessment covering Internet Protocols, Cyber Ethics, HTML5 tags/forms, and CSS Box Model.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Networking, Internet Protocols (TCP/IP, HTTP, SMTP, POP3) & Cyber Ethics",
        "HTML5: Document Structure, Lists, Tables, Hyperlinks & Forms",
        "Cascading Style Sheets (CSS): Selectors, Box Model & Styling",
      ],
    },
    {
      title: "Class 10 Artificial Intelligence — CV, NLP, Evaluation & Python Board Exam",
      description:
        "CBSE Code 417 assessment covering AI Domains, Project Cycle, Computer Vision, NLP, Confusion Matrix Metrics, and Python Scripting.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Introduction to Artificial Intelligence & Three Domains (Data, CV, NLP)",
        "AI Project Cycle: Problem Scoping (4Ws) to Modelling",
        "Computer Vision (Pixels, Convolution Intuition, Applications)",
        "Natural Language Processing (Text Normalisation, Bag of Words, TF-IDF)",
        "Model Evaluation Metrics (Accuracy, Precision, Recall, F1 Score & Confusion Matrix)",
        "Python Scripting for Data & AI",
      ],
    },
  ],
  chapters: [
    {
      title: "Networking, Internet Protocols (TCP/IP, HTTP, SMTP, POP3) & Cyber Ethics",
      description:
        "Internet services, TCP/IP packet switching, HTTP/HTTPS, SMTP, POP3, IMAP, FTP, SSH/Telnet, Intellectual Property Rights (IPR), plagiarism, open-source licences, and e-commerce safety.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Internet Architecture</h2>
        <p>Every web request, email, and video call relies on standardised communication rules called <strong>protocols</strong>. In CBSE Code 165, understanding which protocol handles which Internet service—and practising ethical digital citizenship—is a high-weightage board topic.</p>

        <h2>2. Essential Internet Protocols</h2>
        <table>
          <thead>
            <tr>
              <th>Protocol</th>
              <th>Full Form</th>
              <th>Primary Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>TCP/IP</strong></td>
              <td>Transmission Control Protocol / Internet Protocol</td>
              <td>Breaks data into packets, assigns IP addresses, and reassembles packets reliably at destination</td>
            </tr>
            <tr>
              <td><strong>HTTP / HTTPS</strong></td>
              <td>HyperText Transfer Protocol (Secure)</td>
              <td>Transfers web pages between web servers and browsers; HTTPS encrypts traffic via TLS/SSL</td>
            </tr>
            <tr>
              <td><strong>SMTP</strong></td>
              <td>Simple Mail Transfer Protocol</td>
              <td><strong>Sends / pushes</strong> outgoing emails from client to mail server and between servers</td>
            </tr>
            <tr>
              <td><strong>POP3 / IMAP</strong></td>
              <td>Post Office Protocol v3 / Internet Message Access Protocol</td>
              <td><strong>Receives / retrieves</strong> incoming emails (POP3 downloads locally; IMAP syncs across devices)</td>
            </tr>
            <tr>
              <td><strong>FTP / SFTP</strong></td>
              <td>File Transfer Protocol (Secure)</td>
              <td>Uploads and downloads bulk website/server files</td>
            </tr>
            <tr>
              <td><strong>SSH / Telnet</strong></td>
              <td>Secure Shell / Teletype Network</td>
              <td>Remote login to another server (SSH is encrypted; Telnet is unencrypted)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Cyber Ethics, IPR &amp; Digital Licences</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Ethical &amp; Legal Pillars</span>
          <ul>
            <li><strong>Netiquette:</strong> Polite, respectful online communication; no spamming, flame wars, or shouting in ALL CAPS.</li>
            <li><strong>Plagiarism:</strong> Presenting someone else's code, text, or artwork as your own without attribution. Always cite sources!</li>
            <li><strong>Intellectual Property Rights (IPR):</strong> Legal protections for creations—<strong>Copyright</strong> (books, software, music), <strong>Patent</strong> (inventions), and <strong>Trademark</strong> (brand logos/names).</li>
            <li><strong>Open Source vs. Proprietary:</strong> Open-source licences (GPL, MIT, Apache) permit inspecting and modifying source code (e.g., Linux, Python), whereas Proprietary software restricts source access (e.g., Windows, Adobe Photoshop).</li>
            <li><strong>Digital Divide:</strong> The socioeconomic gap between communities with reliable Internet/devices and those without access.</li>
          </ul>
        </div>

        <h2>4. Worked Board Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Tracing an Email Journey</span>
          <p><strong>Scenario:</strong> Aarav sends an email with a project PDF to Meera, who reads it on both her phone and laptop.</p>
          <p><strong>Protocols Used:</strong> Aarav's mail client sends the mail via <strong>SMTP</strong>; Meera retrieves and keeps it synchronised across her phone and laptop via <strong>IMAP</strong> (whereas POP3 would typically download to one device).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Why SSH Replaced Telnet</span>
          <p><strong>Explanation:</strong> Both SSH and Telnet provide remote command-line access to servers. However, Telnet transmits usernames and passwords in <em>plain text</em> (vulnerable to packet sniffing), whereas <strong>SSH</strong> encrypts the entire session.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Software Freedom vs. Freeware</span>
          <p><strong>Distinction:</strong> <strong>Freeware</strong> costs &#8377;0 to download (e.g., proprietary free PDF reader) but hides source code. <strong>Open-Source Software (FOSS)</strong> grants freedom to read, modify, and redistribute source code.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Frequency Board Confusion</span>
          <p>Students frequently mix up <strong>SMTP</strong> and <strong>POP3/IMAP</strong>: remember <strong>S</strong>MTP = <strong>S</strong>ending mail; POP3 / IMAP = Receiving/Reading mail!</p>
        </div>
      `,
      questions: [
        {
          text: "Which protocol is strictly responsible for SENDING outgoing email from a user's mail app to a mail server?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "POP3" },
            { id: "b", text: "SMTP (Simple Mail Transfer Protocol)" },
            { id: "c", text: "IMAP" },
            { id: "d", text: "FTP" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "SMTP handles sending/relaying outgoing emails, whereas POP3 and IMAP retrieve incoming messages.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which remote-login protocol encrypts commands and passwords over an insecure network, unlike plain-text Telnet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "HTTP" },
            { id: "b", text: "SSH (Secure Shell)" },
            { id: "c", text: "POP3" },
            { id: "d", text: "DNS" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "SSH uses cryptographic encryption for remote terminal sessions, replacing insecure plain-text Telnet.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Freeware software always includes full permission to inspect, edit, and redistribute its source code.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Freeware is free of monetary cost but usually proprietary (closed source). Open-source (FOSS) provides source-code rights.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid examples of Intellectual Property Rights (IPR) and ethical digital practices:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Copyright protects original literary works, textbooks, and software code" },
            { id: "b", text: "Trademarks protect distinctive brand names and logos" },
            { id: "c", text: "Citing original authors avoids plagiarism" },
            { id: "d", text: "Copying a classmate's project verbatim without credit is allowed under Netiquette" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Copyright, trademarks, patents, and proper attribution uphold IPR and cyber ethics; uncredited copying is plagiarism.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the TCP/IP suite, what is the primary job of TCP when transmitting a large file?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rendering HTML tags into blue headings" },
            { id: "b", text: "Splitting data into numbered packets, verifying delivery, and reassembling them in order" },
            { id: "c", text: "Translating URLs into domain names" },
            { id: "d", text: "Designing CSS box borders" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "TCP ensures reliable, ordered packet delivery and retransmission of lost packets, while IP handles packet addressing and routing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which protocol secures web communication between a browser and a web server using SSL/TLS encryption (indicated by a padlock icon)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "HTTP" },
            { id: "b", text: "HTTPS" },
            { id: "c", text: "FTP" },
            { id: "d", text: "Telnet" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "HTTPS (HyperText Transfer Protocol Secure) wraps HTTP traffic inside SSL/TLS encryption so sensitive form data and passwords cannot be eavesdropped in transit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Ananya checks her email across her laptop, smartphone, and tablet, and needs her inbox folders and read/unread statuses to stay synchronised on the mail server. Which incoming email protocol should she configure instead of POP3?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "SMTP" },
            { id: "b", text: "IMAP (Internet Message Access Protocol)" },
            { id: "c", text: "FTP" },
            { id: "d", text: "SSH" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "IMAP keeps messages and folder states synchronised on the mail server across multiple devices, whereas POP3 typically downloads emails to a single local device.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does the Internet fundamentally differ from the World Wide Web (WWW)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Internet is a single web browser, while WWW is a search engine" },
            { id: "b", text: "The Internet is the global physical network of interconnected computers using TCP/IP, whereas WWW is a service of interlinked hypertext pages accessed via HTTP/HTTPS" },
            { id: "c", text: "WWW invented TCP/IP hardware routers in 1969" },
            { id: "d", text: "They are two completely unrelated networks that never interact" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Internet is the global infrastructure (cables, routers, servers, TCP/IP), while the WWW (invented by Tim Berners-Lee) is one application-layer service running over the Internet alongside email and file transfer.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: The 'Digital Divide' refers to the gap between individuals or regions that have ready access to computers and reliable Internet and those that do not.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bridging the Digital Divide involves expanding affordable broadband, digital literacy, and device access to underserved communities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which practices protect users against cyber threats such as phishing, malware, and identity theft?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Verifying sender domains and URLs before clicking urgent login links" },
            { id: "b", text: "Using strong unique passwords combined with Two-Factor Authentication (2FA)" },
            { id: "c", text: "Keeping operating systems, browsers, and antivirus patches updated" },
            { id: "d", text: "Sharing one-time passwords (OTPs) over phone calls with unverified callers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Checking URLs, enabling 2FA, and installing security updates defend against phishing and exploits; OTPs must never be shared with anyone.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "HTML5: Document Structure, Lists, Tables, Hyperlinks & Forms",
      description:
        "HTML5 boilerplate, headings & formatting tags, ordered/unordered/description lists, tables with rowspan & colspan, hyperlinks & images, audio/video embedding, and interactive forms.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; HTML5 Skeleton</h2>
        <p><strong>HTML5 (HyperText Markup Language)</strong> defines the semantic structure of every web page using paired container tags (e.g., <code>&lt;p&gt;...&lt;/p&gt;</code>) and empty void tags (e.g., <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>).</p>
        <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
  &lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;My Board Page&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Welcome&lt;/h1&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>

        <h2>2. Lists, Links, Media &amp; Tables</h2>
        <table>
          <thead>
            <tr>
              <th>Element / Attribute</th>
              <th>Syntax &amp; Key Attributes</th>
              <th>Board Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Lists</strong></td>
              <td><code>&lt;ul&gt;</code> (bullets), <code>&lt;ol type="A" start="3"&gt;</code>, <code>&lt;dl&gt;&lt;dt&gt;&lt;dd&gt;</code></td>
              <td>Ordered steps, bulleted menus, or glossary definitions</td>
            </tr>
            <tr>
              <td><strong>Hyperlinks</strong></td>
              <td><code>&lt;a href="url" target="_blank"&gt;Text&lt;/a&gt;</code>; <code>mailto:</code></td>
              <td>External links, same-page <code>#id</code> anchors, or email links</td>
            </tr>
            <tr>
              <td><strong>Images &amp; Media</strong></td>
              <td><code>&lt;img src="pic.jpg" alt="Desc" width="200"&gt;</code>; <code>&lt;audio controls&gt;</code>; <code>&lt;video controls&gt;</code></td>
              <td><code>alt</code> provides accessibility text if image fails to load</td>
            </tr>
            <tr>
              <td><strong>Tables</strong></td>
              <td><code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;th&gt;</code>, <code>&lt;td&gt;</code>; <code>colspan</code>, <code>rowspan</code></td>
              <td>Merges cells horizontally (<code>colspan</code>) or vertically (<code>rowspan</code>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. HTML5 Forms for User Input</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Form Controls</span>
          <ul>
            <li><code>&lt;form action="/submit" method="POST"&gt;</code> groups controls.</li>
            <li><code>&lt;input type="text | password | email | number | radio | checkbox | submit | reset"&gt;</code></li>
            <li><strong>Crucial Radio Rule:</strong> Radio buttons in the same group MUST share the same <code>name</code> attribute so only one option can be selected!</li>
            <li><code>&lt;select&gt;&lt;option&gt;...&lt;/option&gt;&lt;/select&gt;</code> creates dropdown lists; <code>&lt;textarea&gt;</code> handles multi-line feedback.</li>
          </ul>
        </div>

        <h2>4. Worked HTML5 Board Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Table with <code>colspan</code></span>
          <pre><code>&lt;table border="1"&gt;
  &lt;tr&gt;&lt;th colspan="2"&gt;Class 10 Marks&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;Maths&lt;/td&gt;&lt;td&gt;96&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</code></pre>
          <p><strong>Explanation:</strong> The header cell stretches across both columns because of <code>colspan="2"</code>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Ordered List Starting at 'C'</span>
          <pre><code>&lt;ol type="A" start="3"&gt;
  &lt;li&gt;HTML5&lt;/li&gt;
  &lt;li&gt;CSS3&lt;/li&gt;
&lt;/ol&gt;</code></pre>
          <p><strong>Output:</strong> Displays <code>C. HTML5</code> and <code>D. CSS3</code>. Note that <code>start</code> ALWAYS takes a numeric integer (<code>3</code>), even when <code>type="A"</code>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Accessible Radio Group</span>
          <pre><code>&lt;label&gt;&lt;input type="radio" name="stream" value="ai"&gt; AI&lt;/label&gt;
&lt;label&gt;&lt;input type="radio" name="stream" value="ca"&gt; Computer Apps&lt;/label&gt;</code></pre>
          <p>Both buttons use <code>name="stream"</code>, enforcing mutually exclusive single selection.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Top HTML5 Exam Traps</span>
          <ul>
            <li>The attribute on <code>&lt;a&gt;</code> is <code>href</code> (NOT <code>src</code>), whereas on <code>&lt;img&gt;</code> it is <code>src</code> (NOT <code>href</code>)!</li>
            <li><code>&lt;h1&gt;</code> is the largest/highest-priority heading and <code>&lt;h6&gt;</code> is the smallest (not the reverse!).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "HTML5 & CSS3 Board Tag and Property Cheat Sheet",
          description: "Quick board exam reference for HTML5 tags, attributes, and CSS selectors.",
          htmlContent: `
            <h2>HTML5 High-Yield Tags</h2>
            <table>
              <thead><tr><th>Tag</th><th>Type</th><th>Key Attributes</th></tr></thead>
              <tbody>
                <tr><td><code>&lt;a&gt;</code></td><td>Container</td><td><code>href</code>, <code>target="_blank"</code></td></tr>
                <tr><td><code>&lt;img&gt;</code></td><td>Empty</td><td><code>src</code>, <code>alt</code>, <code>width</code>, <code>height</code></td></tr>
                <tr><td><code>&lt;td&gt;</code> / <code>&lt;th&gt;</code></td><td>Container</td><td><code>colspan</code>, <code>rowspan</code></td></tr>
                <tr><td><code>&lt;ol&gt;</code></td><td>Container</td><td><code>type</code> (1, A, a, I, i), <code>start</code> (integer)</td></tr>
                <tr><td><code>&lt;input&gt;</code></td><td>Empty</td><td><code>type</code>, <code>name</code>, <code>value</code>, <code>required</code></td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which HTML5 tag and attributes create an ordered list using lowercase Roman numerals starting at 'iv' (4)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "<ol type='i' start='iv'>" },
            { id: "b", text: "<ol type='i' start='4'>" },
            { id: "c", text: "<ul type='i' start='4'>" },
            { id: "d", text: "<ol type='I' begin='4'>" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "type='i' selects lowercase Roman numerals, and start always expects a numeric integer ('4').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "To allow a user to select ONLY ONE option among three radio buttons in an HTML form, what must all three <input type='radio'> elements share?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Identical id attributes" },
            { id: "b", text: "Identical name attributes" },
            { id: "c", text: "Identical value attributes" },
            { id: "d", text: "Identical placeholder attributes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Radio buttons with the same 'name' form a mutually exclusive group; 'id' must be unique per element, and 'value' holds each option's distinct submitted value.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In an HTML table, the 'rowspan' attribute merges cells horizontally across multiple columns.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. 'colspan' merges horizontally across columns, whereas 'rowspan' merges vertically across rows.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements about HTML5 elements and attributes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "<img> is an empty (void) element requiring 'src' and recommended 'alt' attributes" },
            { id: "b", text: "target='_blank' on an <a> tag opens the linked page in a new browser tab/window" },
            { id: "c", text: "<dl>, <dt>, and <dd> build a description/definition list" },
            { id: "d", text: "<h6> renders larger heading text than <h1> by default" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "<h1> is the largest top-level heading and <h6> is the smallest. Statements a, b, and c are standard HTML5 behaviour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which attribute inside an HTML5 <img> tag supplies descriptive fallback text for screen readers and displays when the image fails to load?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "src" },
            { id: "b", text: "alt" },
            { id: "c", text: "href" },
            { id: "d", text: "caption" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The alt (alternative text) attribute improves web accessibility for visually impaired users and acts as fallback text when the image URL cannot be loaded.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: A student writes <a href=\"https://ncert.nic.in\" target=\"_blank\">NCERT Portal</a> in her project page. What is the effect of target=\"_blank\"?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It downloads the website automatically as a blank PDF" },
            { id: "b", text: "It opens the linked page in a new browser tab or window" },
            { id: "c", text: "It hides the hyperlink text from users" },
            { id: "d", text: "It disables the link permanently" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Setting target=\"_blank\" instructs the browser to open the destination URL in a separate new tab or window, keeping the current page open.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In an HTML5 <form>, why should a login form use method=\"POST\" instead of method=\"GET\"?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "GET appends form inputs visibly into the URL query string, exposing passwords in browser history" },
            { id: "b", text: "GET cannot send any text fields at all" },
            { id: "c", text: "POST automatically converts HTML tables into CSS grids" },
            { id: "d", text: "POST bypasses server validation completely" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "method=\"GET\" exposes submitted fields in the URL bar (e.g., ?user=a&pass=123), whereas method=\"POST\" sends form data inside the HTTP request body.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In HTML5, a description list (<dl>) uses <dt> to define the term and <dd> to provide its description.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. HTML5 supports unordered lists (<ul>), ordered lists (<ol>), and description lists (<dl> with <dt> and <dd> pairs).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which HTML5 tags are semantic structural elements introduced to clearly describe page regions to browsers and screen readers?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "<header> and <footer>" },
            { id: "b", text: "<nav> and <main>" },
            { id: "c", text: "<article> and <section>" },
            { id: "d", text: "<font> and <center>" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "<header>, <footer>, <nav>, <main>, <article>, and <section> are HTML5 semantic layout tags; <font> and <center> are obsolete presentational tags.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Cascading Style Sheets (CSS): Selectors, Box Model & Styling",
      description:
        "Inline, internal, and external CSS; element, class (.), id (#), and universal (*) selectors; CSS Box Model (content, padding, border, margin); text, font, background, and border properties.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Separating Structure from Style</h2>
        <p>While HTML defines <em>what</em> content is (headings, paragraphs, tables), <strong>CSS (Cascading Style Sheets)</strong> controls <em>how</em> it looks—colours, typography, spacing, borders, and responsive layout—from a single central stylesheet.</p>

        <h2>2. Three Ways to Apply CSS</h2>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>Where Written</th>
              <th>Best Use Case</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Inline CSS</strong></td>
              <td>Inside an element's <code>style="..."</code> attribute</td>
              <td>Quick one-off override (highest inline priority; hard to maintain)</td>
            </tr>
            <tr>
              <td><strong>Internal CSS</strong></td>
              <td>Inside <code>&lt;style&gt;...&lt;/style&gt;</code> in <code>&lt;head&gt;</code></td>
              <td>Single-page styling</td>
            </tr>
            <tr>
              <td><strong>External CSS</strong></td>
              <td>Separate <code>styles.css</code> linked via <code>&lt;link rel="stylesheet" href="styles.css"&gt;</code></td>
              <td>Multi-page websites (cleanest, industry standard!)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. CSS Selectors &amp; Specificity</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Selectors</span>
          <ul>
            <li><strong>Universal (<code>*</code>):</strong> Targets every element (e.g., reset margins).</li>
            <li><strong>Element / Tag (<code>p</code>, <code>h1</code>):</strong> Targets all matching HTML tags.</li>
            <li><strong>Class (<code>.card</code>):</strong> Prefix with a dot <code>.</code>; reusable on <em>many</em> elements.</li>
            <li><strong>ID (<code>#banner</code>):</strong> Prefix with a hash <code>#</code>; targets one <em>unique</em> element.</li>
          </ul>
          <p><strong>Specificity Order (Highest &rarr; Lowest):</strong> <span class="note-formula">Inline style &gt; #id &gt; .class &gt; tag</span></p>
        </div>

        <h2>4. The CSS Box Model</h2>
        <p>Every HTML element is rendered as a rectangular box wrapped in four concentric layers (innermost to outermost):</p>
        <p><span class="note-formula">Content &rarr; Padding (inner space) &rarr; Border &rarr; Margin (outer space separating neighbours)</span></p>
        <p>By default (<code>box-sizing: content-box</code>), total rendered width is:</p>
        <p><span class="note-formula">Total Width = width + left/right padding + left/right border + left/right margin</span></p>

        <h2>5. Worked CSS Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Box Model Width Calculation</span>
          <p><strong>Rule:</strong> <code>.box { width: 200px; padding: 15px; border: 5px solid navy; margin: 10px; }</code></p>
          <p><strong>Step 1 (Border-box visual width):</strong> <code>200 + 2(15) + 2(5) = 200 + 30 + 10 = 240px</code>.</p>
          <p><strong>Step 2 (Total space including outer margin):</strong> <code>240 + 2(10) = 260px</code>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Resolving CSS Specificity Conflict</span>
          <p><strong>Given:</strong> <code>&lt;p id="intro" class="lead"&gt;Hello&lt;/p&gt;</code> with CSS: <code>p { color: black; }</code>, <code>.lead { color: blue; }</code>, <code>#intro { color: green; }</code>.</p>
          <p><strong>Result:</strong> Text appears <strong>green</strong> because an ID selector (<code>#intro</code>) outweighs both class (<code>.lead</code>) and tag (<code>p</code>) selectors.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Linking External Stylesheet &amp; Typography</span>
          <pre><code>/* styles.css */
body { font-family: Arial, sans-serif; background-color: #f8fafc; }
.highlight { color: #1d4ed8; text-align: center; border-radius: 8px; }</code></pre>
          <p>Linked in HTML <code>&lt;head&gt;</code> using: <code>&lt;link rel="stylesheet" href="styles.css"&gt;</code>.</p>
        </div>

        <h2>6. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Syntax &amp; Property Traps</span>
          <ul>
            <li>The CSS property for text colour is <code>color</code> (American spelling, NOT <code>font-color</code> or <code>colour</code>!), and background colour is <code>background-color</code>.</li>
            <li>Never forget semicolons (<code>;</code>) between declarations inside <code>{ ... }</code>, and remember <code>padding</code> is <em>inside</em> the border while <code>margin</code> is <em>outside</em> the border.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which CSS selector targets elements having class='alert-box'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "#alert-box" },
            { id: "b", text: ".alert-box" },
            { id: "c", text: "*alert-box" },
            { id: "d", text: "alert-box[]" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A period (.) prefix denotes a CSS class selector, whereas '#' denotes an ID selector.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct order of layers in the CSS Box Model from INSIDE (content) to OUTSIDE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Content -> Margin -> Border -> Padding" },
            { id: "b", text: "Content -> Padding -> Border -> Margin" },
            { id: "c", text: "Padding -> Content -> Margin -> Border" },
            { id: "d", text: "Border -> Padding -> Content -> Margin" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Padding cushions the content inside the border; Margin adds empty space outside the border.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An element has: width: 100px; padding: 10px; border: 2px solid black; margin: 5px; (with default content-box). What is its visible box width up to the outer edge of the border (excluding margin)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "112px" },
            { id: "b", text: "124px" },
            { id: "c", text: "134px" },
            { id: "d", text: "100px" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Visible border-box width = 100 + (10 * 2) + (2 * 2) = 100 + 20 + 4 = 124px (including margin would be 134px).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In CSS specificity, a class selector (.btn) overrides an ID selector (#submit-btn) if it appears later in the file.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. An ID selector always has higher specificity than a class selector regardless of rule order.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid statements about CSS stylesheets and properties:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "External CSS is linked inside <head> using <link rel='stylesheet' href='...'>" },
            { id: "b", text: "The 'color' property sets foreground text colour" },
            { id: "c", text: "Margins create transparent spacing outside an element's border" },
            { id: "d", text: "External CSS requires rewriting style rules inside every single HTML tag" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "External CSS centralises styling across all pages without repeating inline attributes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which CSS Box Model property controls the transparent space INSIDE an element's border, separating its text content from the border line?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "margin" },
            { id: "b", text: "padding" },
            { id: "c", text: "outline" },
            { id: "d", text: "border-spacing" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "padding adds inner breathing space between the content box and the border, whereas margin creates outer space outside the border.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: A paragraph has an inline style <p style=\"color: red;\">, an internal rule p { color: blue; }, and an external rule p { color: green; }. Which text colour will render in the browser?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Red" },
            { id: "b", text: "Blue" },
            { id: "c", text: "Green" },
            { id: "d", text: "Black (default)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In the CSS cascade (without !important), inline styles directly on the element override internal and external stylesheet rules.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A card element has: width: 200px; padding: 15px; border: 5px solid #333; margin: 20px; box-sizing: border-box;. What is its rendered width up to the outer edge of the border?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "200px" },
            { id: "b", text: "230px" },
            { id: "c", text: "240px" },
            { id: "d", text: "280px" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "With box-sizing: border-box, the declared width (200px) already includes content, padding, and border, so the outer border width remains exactly 200px.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In CSS, the universal selector (*) matches every HTML element in the document.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The universal selector * is commonly used for global resets such as * { box-sizing: border-box; }.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe CSS selectors and styling properties?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "An ID selector starts with # (e.g., #navbar) and targets a unique element" },
            { id: "b", text: "background-color fills the area behind an element's content and padding" },
            { id: "c", text: "margin: 10px 20px; sets 10px top/bottom margin and 20px left/right margin" },
            { id: "d", text: "text-align: center; automatically makes text bold" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "ID selectors use #, background-color covers content + padding, and two-value margin shorthand sets vertical then horizontal spacing. Making text bold requires font-weight: bold.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Introduction to Artificial Intelligence & Three Domains (Data, CV, NLP)",
      description:
        "AI vs ML vs Deep Learning, Gardner's multiple intelligences, Statistical Data, Computer Vision, and Natural Language Processing applications in daily life.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; AI, ML, and Deep Learning</h2>
        <p>In CBSE Class 10 AI (Code 417), AI is viewed as an umbrella discipline containing Machine Learning and Deep Learning:</p>
        <p><span class="note-formula">Artificial Intelligence (broadest) &sup; Machine Learning (learns from data) &sup; Deep Learning (multi-layer neural networks)</span></p>
        <table>
          <thead>
            <tr>
              <th>Layer</th>
              <th>Core Mechanism</th>
              <th>Data &amp; Hardware Need</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Artificial Intelligence (AI)</strong></td>
              <td>Any technique enabling machines to mimic human intelligence (rule-based or learning)</td>
              <td>Small rules to massive datasets</td>
            </tr>
            <tr>
              <td><strong>Machine Learning (ML)</strong></td>
              <td>Algorithms improve accuracy automatically with experience/data without explicit rules</td>
              <td>Moderate structured datasets, CPUs</td>
            </tr>
            <tr>
              <td><strong>Deep Learning (DL)</strong></td>
              <td>Artificial Neural Networks inspired by human neurons automatically extracting features</td>
              <td>Huge datasets (images/text), GPUs</td>
            </tr>
          </tbody>
        </table>

        <h2>2. The Three Core Domains of AI</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Data &bull; Computer Vision &bull; NLP</span>
          <ul>
            <li><strong>1. Data Sciences (Statistical Data):</strong> Collects, cleans, and analyses numeric/tabular data to forecast prices, detect credit-card fraud, or recommend movies (e.g., Rock-Paper-Scissors frequency predictor, dynamic flight pricing).</li>
            <li><strong>2. Computer Vision (CV):</strong> Enables machines to acquire, process, and understand visual imagery—self-driving lane detection, facial attendance, agricultural drone scans, X-ray diagnosis.</li>
            <li><strong>3. Natural Language Processing (NLP):</strong> Bridges human languages and computers—smart assistants (Alexa/Siri), spam email filtering, sentiment analysis on reviews, and real-time translation.</li>
          </ul>
        </div>

        <h2>3. Human Intelligence Diversity (Howard Gardner)</h2>
        <p>Humans exhibit diverse intelligences—<em>Linguistic, Logical-Mathematical, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, Intrapersonal, and Naturalist</em>. Modern AI combines NLP (linguistic), Data (logical), and CV (spatial), yet still lacks true self-awareness and empathy.</p>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Mapping Smart Apps to AI Domains</span>
          <ul>
            <li><strong>Google Lens reading a signboard &amp; translating it:</strong> Uses <strong>Computer Vision</strong> (OCR to read text in image) + <strong>NLP</strong> (translating language).</li>
            <li><strong>E-commerce "Customers also bought" recommendations:</strong> Uses <strong>Statistical Data</strong> (purchase history patterns).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — ML vs. Deep Learning Selection</span>
          <p><strong>Case:</strong> Predicting house prices from 500 tabular rows (area, bedrooms, locality) vs. classifying 500,000 chest X-ray scans.</p>
          <p><strong>Choice:</strong> Classical <strong>ML</strong> (Linear Regression / Decision Tree) works well and transparently on 500 tabular rows; <strong>Deep Learning (CNNs)</strong> excels on 500,000 raw pixel X-rays.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Identifying True AI vs. Simple Automation</span>
          <p><strong>Question:</strong> Is a Google Nest thermostat that learns your weekly arrival times AI, or is an old bimetallic iron thermostat AI?</p>
          <p><strong>Answer:</strong> The learning Nest thermostat uses pattern learning (AI/ML); the bimetallic strip merely bends mechanically at a fixed temperature (non-AI physics).</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Venn Diagram Fact</span>
          <p>All Deep Learning is Machine Learning, and all Machine Learning is AI—but NOT all AI is Deep Learning (for instance, rule-based expert systems are AI without Deep Learning).</p>
        </div>
      `,
      questions: [
        {
          text: "Which relationship accurately represents the hierarchy among AI, Machine Learning (ML), and Deep Learning (DL)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Deep Learning is the broadest umbrella containing AI and ML" },
            { id: "b", text: "AI contains Machine Learning, and Machine Learning contains Deep Learning" },
            { id: "c", text: "ML and AI are completely unrelated fields" },
            { id: "d", text: "Rule-based chatbots are a subset of Deep Learning" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "AI is the widest field, ML is a subset of AI that learns from data, and DL is a specialised subset of ML using multi-layer neural networks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An e-commerce app analyses thousands of customer reviews to determine whether buyers are happy or frustrated with a phone battery. Which AI domain is primarily used?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Computer Vision" },
            { id: "b", text: "Natural Language Processing (NLP — Sentiment Analysis)" },
            { id: "c", text: "HTML5 Styling" },
            { id: "d", text: "Hardware Virtualisation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Extracting sentiment (positive/negative/neutral) from human written text is a classic Natural Language Processing task.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A single real-world smart application (like autonomous driving or visual translation) can combine multiple AI domains such as Computer Vision, Data Science, and NLP.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Modern systems frequently combine domains—for example, voice navigation combines Speech/NLP with map data analytics.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL characteristics of Deep Learning compared to classical Machine Learning:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Inspired by interconnected layers of artificial neurons (neural networks)" },
            { id: "b", text: "Automatically learns hierarchical features from raw pixels or audio" },
            { id: "c", text: "Typically achieves best accuracy when trained on very large datasets" },
            { id: "d", text: "Never requires numerical weights or matrix computations" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Deep Learning relies heavily on weighted matrix operations across neural layers and thrives on large datasets.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which AI domain focuses on collecting, analysing, and extracting patterns or forecasts from large numerical and tabular datasets (such as predicting crop yields from rainfall logs)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Computer Vision" },
            { id: "b", text: "Statistical Data (Data Science)" },
            { id: "c", text: "Natural Language Processing" },
            { id: "d", text: "HTML Styling" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Statistical Data (Data Science) trains models on structured numeric/categorical datasets to uncover trends, detect anomalies, and generate forecasts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: An agritech drone captures high-resolution photographs of tomato leaves and automatically flags early blight infection spots. Which AI domain primarily powers this visual inspection?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Natural Language Processing" },
            { id: "b", text: "Computer Vision (CV)" },
            { id: "c", text: "Database Indexing" },
            { id: "d", text: "Email Routing" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Computer Vision equips machines to acquire, process, and interpret visual information from images and video streams.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is a conventional digital calculator or a fixed-timer washing machine NOT classified as Artificial Intelligence?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because they run on electricity instead of batteries" },
            { id: "b", text: "Because they execute fixed pre-programmed rules without learning from data or adapting autonomously" },
            { id: "c", text: "Because they are too fast at arithmetic" },
            { id: "d", text: "Because they lack a colour monitor" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Traditional automation follows rigid deterministic instructions written by humans; AI systems perceive complex inputs, learn patterns from experience/data, and make adaptive decisions.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: AI Ethics includes checking training datasets for unfair bias, protecting user privacy, and ensuring transparency in automated decisions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Responsible AI requires fairness (mitigating dataset bias), accountability, data privacy, and explainability.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In CBSE's introduction to Multiple Intelligences (Howard Gardner), which are recognised types of human intelligence?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Linguistic and Logical-Mathematical intelligence" },
            { id: "b", text: "Spatial and Musical intelligence" },
            { id: "c", text: "Interpersonal and Intrapersonal intelligence" },
            { id: "d", text: "Electromagnetic and Gravitational intelligence" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Gardner's model includes Linguistic, Logical-Mathematical, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, Intrapersonal, and Naturalistic intelligences.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "AI Project Cycle: Problem Scoping (4Ws) to Modelling",
      description:
        "Complete Class 10 AI Project Cycle: 4Ws Problem Canvas, Problem Statement Template, Data Acquisition & System Maps, Data Exploration, Rule-Based vs Learning-Based Modelling (Supervised, Unsupervised, Reinforcement).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Problem Scoping with the 4Ws</h2>
        <p>Every successful AI solution begins with <strong>Problem Scoping</strong>—identifying a genuine problem, stakeholders, and measurable success criteria before writing a single line of code. The <strong>4Ws Problem Canvas</strong> feeds directly into the standard Problem Statement Template:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">CBSE Problem Statement Template</span>
          <p><em>"Our <strong>[Who — stakeholders]</strong> have a problem that <strong>[What — the problem]</strong> when/while <strong>[Where — context/location]</strong>. An ideal solution would <strong>[Why — benefit/value]</strong>."</em></p>
        </div>

        <h2>2. Data Acquisition, Features &amp; System Maps</h2>
        <ul>
          <li><strong>Data Features:</strong> Individual input attributes used to predict a target (e.g., to predict crop yield: rainfall, soil pH, temperature, fertiliser amount).</li>
          <li><strong>System Maps:</strong> Visual cause-and-effect diagrams using loops (<code>+</code> positive reinforcement or <code>-</code> inverse relation) to see how variables interact in a real system.</li>
          <li><strong>Data Split:</strong> Dataset is split into <strong>Training Data</strong> (~70–80%) to learn patterns and <strong>Testing Data</strong> (~20–30%) to evaluate unseen accuracy.</li>
        </ul>

        <h2>3. AI Modelling Paradigms</h2>
        <table>
          <thead>
            <tr>
              <th>Approach</th>
              <th>Sub-types / Examples</th>
              <th>How It Learns</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rule-Based Approach</strong></td>
              <td>Fixed decision trees / expert systems</td>
              <td>Developer hard-codes static rules; does not adapt when new unseen data arrives</td>
            </tr>
            <tr>
              <td><strong>Supervised Learning</strong></td>
              <td><strong>Classification</strong> (Spam/Ham) &amp; <strong>Regression</strong> (House price)</td>
              <td>Learns from <em>labelled</em> training data (input + known answer tag)</td>
            </tr>
            <tr>
              <td><strong>Unsupervised Learning</strong></td>
              <td><strong>Clustering</strong> (Customer segments) &amp; <strong>Association</strong></td>
              <td>Finds hidden groupings in <em>unlabelled</em> data without predefined answers</td>
            </tr>
            <tr>
              <td><strong>Reinforcement Learning</strong></td>
              <td>Game bots, robotics navigation</td>
              <td>Learns trial-and-error actions by maximising cumulative rewards and avoiding penalties</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Classification vs. Regression</span>
          <p><strong>Task A:</strong> Predict whether a student's scholarship application will be <em>Approved</em> or <em>Rejected</em> &rarr; <strong>Classification</strong> (discrete category output).</p>
          <p><strong>Task B:</strong> Predict tomorrow's exact maximum temperature in &deg;C (e.g., 34.6&deg;C) &rarr; <strong>Regression</strong> (continuous numeric output).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Supervised vs. Unsupervised Choice</span>
          <p><strong>Scenario:</strong> A music app has 1 million songs with NO genre tags and wants to group similar-sounding tracks into 10 mood playlists.</p>
          <p><strong>Solution:</strong> Because the data is <em>unlabelled</em>, use <strong>Unsupervised Learning (Clustering)</strong> such as K-Means.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why Rule-Based Fails on Dynamic Problems</span>
          <p><strong>Case:</strong> Writing manual <code>if "lottery" in email</code> rules fails as soon as spammers write <code>"l0ttery"</code> or <code>"prize"</code>. A <strong>Learning-Based</strong> classifier continuously adapts to new patterns.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Exam Distinction</span>
          <p><strong>Classification</strong> predicts discrete classes/labels (Yes/No, Dog/Cat, Grade A/B/C), while <strong>Regression</strong> predicts continuous numbers (salary, temperature, marks out of 100)—and BOTH belong to <strong>Supervised Learning</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "Predicting the exact price (in rupees) of a used car based on its age, mileage, and engine size is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Unsupervised Clustering" },
            { id: "b", text: "Supervised Regression" },
            { id: "c", text: "Supervised Classification" },
            { id: "d", text: "Reinforcement Learning" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Car prices are continuous numerical values predicted from labelled historical sales records, making it Supervised Regression.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which learning paradigm discovers natural groupings inside UNLABELLED data (for example, grouping shoppers with similar buying habits without pre-assigned category names)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rule-Based Scripting" },
            { id: "b", text: "Supervised Classification" },
            { id: "c", text: "Unsupervised Clustering" },
            { id: "d", text: "Regression" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Clustering algorithms find inherent structure and similarity groups in unlabelled datasets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a Rule-Based AI model, the machine automatically updates its own decision rules whenever new unseen edge cases appear, without developer intervention.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Rule-based models follow static human-written rules and cannot adapt automatically; learning-based models learn from new data.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL elements included in the 4Ws Problem Canvas:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Who — identifying stakeholders affected by the problem" },
            { id: "b", text: "What — defining the nature of the problem and supporting evidence" },
            { id: "c", text: "Where & Why — context/location and value of solving the problem" },
            { id: "d", text: "Which GPU brand — picking Nvidia vs AMD hardware before defining the problem" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The 4Ws are Who, What, Where, and Why; hardware procurement is not part of Problem Scoping.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct chronological order of the core stages in the CBSE AI Project Cycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Modelling -> Evaluation -> Problem Scoping -> Data Acquisition -> Data Exploration" },
            { id: "b", text: "Problem Scoping -> Data Acquisition -> Data Exploration -> Modelling -> Evaluation" },
            { id: "c", text: "Data Exploration -> Problem Scoping -> Evaluation -> Modelling -> Data Acquisition" },
            { id: "d", text: "Evaluation -> Data Acquisition -> Modelling -> Problem Scoping -> Data Exploration" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An AI project starts by scoping the problem (4Ws), acquiring reliable data, exploring patterns visually, building models, and finally evaluating performance before deployment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: A bank trains a model on past customer loan records labelled as 'Repaid' or 'Defaulted' to predict whether a new applicant will default. Which machine learning task is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Supervised Learning — Classification" },
            { id: "b", text: "Unsupervised Learning — Clustering" },
            { id: "c", text: "Unsupervised Learning — Dimensionality Reduction" },
            { id: "d", text: "Hard-coded Rule-Based Table" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because historical records carry known discrete class labels ('Repaid'/'Defaulted'), predicting a category for new records is Supervised Classification.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is it essential to hold out a separate Testing dataset instead of evaluating a trained AI model on the exact same Training dataset?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Testing on training data only verifies memorisation, whereas unseen test data measures real-world generalisation" },
            { id: "b", text: "Testing data cannot contain any numbers" },
            { id: "c", text: "Training data is always deleted automatically before evaluation" },
            { id: "d", text: "Testing data makes the training loop run twice as fast" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An overfitted model can score nearly 100% on training examples it has already seen while failing badly on fresh unseen inputs; a separate test split reveals true generalisation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: During the Data Exploration stage, visual charts such as histograms, bar charts, and scatter plots help detect trends, outliers, and missing values.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Data Exploration visualises distributions and feature relationships before selecting and training an AI model.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately distinguish Supervised, Unsupervised, and Reinforcement Learning?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Supervised learning trains on labelled input-output pairs" },
            { id: "b", text: "Unsupervised learning discovers hidden clusters or associations in unlabelled data" },
            { id: "c", text: "Reinforcement learning learns optimal actions through trial-and-error rewards and penalties" },
            { id: "d", text: "Regression models always output unordered text categories rather than continuous values" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Supervised learning uses labelled data (classification for categories, regression for continuous numbers); unsupervised finds structure in unlabelled data; reinforcement learning optimises cumulative rewards.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Computer Vision (Pixels, Convolution Intuition, Applications)",
      description:
        "How digital images are stored as pixel grids (grayscale 0–255 and RGB 3-channel), resolution, image features (edges/corners), Convolution kernels/filters, CNN layers, and CV tasks.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; How Computers 'See' Images</h2>
        <p>Humans instantly recognise a mango or a stop sign, but a computer sees an image purely as a <strong>2D or 3D matrix of numbers</strong> called <strong>pixels</strong> (Picture Elements). <strong>Computer Vision (CV)</strong> extracts meaningful information from these pixel matrices.</p>

        <h2>2. Pixels, Resolution, Grayscale &amp; RGB Images</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Digital Image Representation</span>
          <ul>
            <li><strong>Pixel Intensity (8-bit):</strong> Each pixel value ranges from <span class="note-formula">0 (pure black) to 255 (pure white / full brightness)</span> (256 levels = <code>2⁸</code>).</li>
            <li><strong>Grayscale Image:</strong> 1 channel (height &times; width matrix).</li>
            <li><strong>RGB Colour Image:</strong> 3 stacked channels—<strong>Red, Green, Blue</strong> (height &times; width &times; 3). E.g., <code>(255, 0, 0)</code> is pure Red; <code>(0, 0, 0)</code> is Black; <code>(255, 255, 255)</code> is White.</li>
            <li><strong>Resolution:</strong> Total pixels (Width &times; Height), e.g., Full HD <code>1920 &times; 1080</code> &approx; 2.07 megapixels.</li>
          </ul>
        </div>

        <h2>3. Image Features &amp; Convolution Intuition (CNNs)</h2>
        <p>Why are <strong>corners and edges</strong> far better features than flat patches of sky? Because flat regions look identical in every direction, whereas edges and corners pinpoint shapes! A <strong>Convolutional Neural Network (CNN)</strong> uses sliding small matrices called <strong>Kernels (Filters)</strong> to detect features automatically:</p>
        <table>
          <thead>
            <tr>
              <th>CNN Component</th>
              <th>Operation</th>
              <th>Intuitive Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Convolution Layer</strong></td>
              <td>Slides a 3&times;3 kernel over pixels, computing dot-product (multiply &amp; sum)</td>
              <td>Produces <em>Feature Maps</em> highlighting edges, textures, eyes, wheels</td>
            </tr>
            <tr>
              <td><strong>ReLU Activation</strong></td>
              <td>Replaces negative numbers with <code>0</code>: <code>max(0, x)</code></td>
              <td>Adds non-linearity so network learns complex shapes</td>
            </tr>
            <tr>
              <td><strong>Pooling Layer (Max Pooling)</strong></td>
              <td>Takes the maximum value in each 2&times;2 patch</td>
              <td>Shrinks spatial size, cuts computation, makes detection shift-tolerant</td>
            </tr>
            <tr>
              <td><strong>Fully Connected Layer</strong></td>
              <td>Combines high-level features to output class probabilities</td>
              <td>Decides final label (e.g., 94% Cat, 6% Dog)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked CV Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Counting Total Values in an RGB Image</span>
          <p><strong>Problem:</strong> A small colour icon is <code>64 &times; 64</code> pixels in RGB format. How many numeric intensity values does the computer store?</p>
          <p><strong>Solution:</strong> Each pixel has 3 channels (R, G, B). Total values = <code>64 &times; 64 &times; 3 = 4096 &times; 3 = 12,288</code> numbers!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Computing One Step of Convolution &amp; Max Pooling</span>
          <p><strong>Step A (Convolution):</strong> Given top-left 3&times;3 image patch with values all <code>10</code> and an edge kernel <code>[[1,0,-1],[1,0,-1],[1,0,-1]]</code>: multiplying element-wise gives <code>10+0-10 + 10+0-10 + 10+0-10 = 0</code>! Because the patch is completely uniform, an edge filter outputs <strong>0</strong> (no edge)!</p>
          <p><strong>Step B (2&times;2 Max Pooling):</strong> Given patch <code>[[2, 8], [5, 3]]</code>, Max Pooling keeps only <code>max(2, 8, 5, 3) = 8</code>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Classification vs. Object Detection</span>
          <p><strong>Distinction:</strong> <strong>Image Classification</strong> says <em>"This photo contains a Dog"</em> (single label). <strong>Object Detection</strong> draws bounding boxes around multiple items: <em>"Car at (x1,y1), Pedestrian at (x2,y2), Traffic Light at (x3,y3)"</em>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Pixel Value Range Alert</span>
          <p>In standard 8-bit images, <strong>0 = Black</strong> (zero light) and <strong>255 = White</strong> (maximum brightness)—do not reverse them! And remember RGB images have <strong>3 channels</strong>, not 1.</p>
        </div>
      `,
      questions: [
        {
          text: "In an 8-bit grayscale image, what do the pixel intensity values 0 and 255 represent respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0 = Pure White, 255 = Pure Black" },
            { id: "b", text: "0 = Pure Black, 255 = Pure White" },
            { id: "c", text: "0 = Pure Red, 255 = Pure Blue" },
            { id: "d", text: "0 = Transparent, 255 = Blurred" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "0 represents absence of light (black) and 255 represents full intensity (white) across 256 discrete shades (0–255).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many individual channel intensity numbers are stored for a 100 × 100 pixel RGB colour image?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10,000" },
            { id: "b", text: "20,000" },
            { id: "c", text: "30,000" },
            { id: "d", text: "255,000" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An RGB image has 3 channels (Red, Green, Blue) per pixel: 100 × 100 × 3 = 30,000 numbers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a Convolutional Neural Network (CNN), what is the primary job of a Convolution Kernel (Filter)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Deleting all colours from the hard disk" },
            { id: "b", text: "Sliding across the image to extract local visual features such as edges, corners, and textures" },
            { id: "c", text: "Translating text paragraphs into French" },
            { id: "d", text: "Compressing zip files" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Convolution multiplies kernel weights over local pixel patches to produce feature maps highlighting edges and patterns.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Object Detection goes beyond Image Classification by both identifying multiple objects in a scene AND locating each one with a bounding box.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Classification assigns one class to an image, whereas Object Detection locates and labels multiple objects using bounding boxes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL real-world applications powered by Computer Vision:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Autonomous vehicles detecting pedestrians and lane markings" },
            { id: "b", text: "Automated screening of retinal or X-ray medical images" },
            { id: "c", text: "Smartphone face-unlock authentication" },
            { id: "d", text: "Calculating =SUM(A1:A10) in a spreadsheet" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Self-driving perception, medical imaging diagnostics, and facial recognition are flagship CV applications.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the smallest individual addressable dot (picture element) that makes up a digital raster image?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kernel" },
            { id: "b", text: "Pixel" },
            { id: "c", text: "Token" },
            { id: "d", text: "Epoch" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A pixel (picture element) is the smallest unit of a raster image storing brightness or colour intensity values.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: A radiology AI scans brain MRI slices and shades the exact pixel-by-pixel boundary of a tumour rather than drawing a rectangular box around it. Which Computer Vision task is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Image Classification" },
            { id: "b", text: "Image Segmentation" },
            { id: "c", text: "Stopword Removal" },
            { id: "d", text: "Text Tokenisation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Image Segmentation classifies each individual pixel into regions/objects, producing exact boundary masks rather than coarse bounding boxes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is a Pooling layer (such as Max Pooling) commonly placed after Convolution layers in a Convolutional Neural Network (CNN)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To double the image resolution and add random noise" },
            { id: "b", text: "To downsample feature maps, reducing computation while retaining the strongest detected features" },
            { id: "c", text: "To convert RGB images into HTML tables" },
            { id: "d", text: "To delete all edge features from the image" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Max Pooling summarises small spatial patches (e.g., 2 × 2) by keeping the maximum activation, shrinking spatial size, lowering parameter count, and making features less sensitive to tiny shifts.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In a standard 8-bit RGB colour image, pixel values (0, 0, 0) represent pure black and (255, 255, 255) represent pure white.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Zero intensity in Red, Green, and Blue gives black (absence of light), while maximum intensity (255) across all three additive primaries gives white.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe pixels, grayscale, and RGB images in Computer Vision?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "An 8-bit grayscale pixel stores a single integer from 0 to 255" },
            { id: "b", text: "Every RGB pixel stores three intensity values: Red, Green, and Blue" },
            { id: "c", text: "Higher image resolution provides more pixels and captures finer visual detail" },
            { id: "d", text: "A grayscale image always stores three separate colour channels per pixel" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Grayscale images use 1 channel (0-255) per pixel, whereas RGB images use 3 channels (Red, Green, Blue); higher pixel resolution preserves finer spatial detail.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Natural Language Processing (Text Normalisation, Bag of Words, TF-IDF)",
      description:
        "NLP challenges (syntax vs semantics), complete Text Normalisation pipeline (segmentation, tokenisation, stopwords, stemming vs lemmatisation), Bag of Words (BoW), and TF-IDF calculations.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Why Human Language Is Hard for AI</h2>
        <p>Unlike clean numbers, human language is messy, ambiguous, and context-dependent (e.g., <em>"bank"</em> can mean a river edge or a financial institution; sarcasm flips literal meaning). <strong>Natural Language Processing (NLP)</strong> converts unstructured text into numerical vectors so machine learning models can classify, translate, or summarise it.</p>

        <h2>2. The Text Normalisation Pipeline (Step-by-Step)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Standard Preprocessing Steps</span>
          <ol>
            <li><strong>Sentence Segmentation:</strong> Splits a whole paragraph/corpus into individual sentences.</li>
            <li><strong>Tokenisation:</strong> Splits each sentence into words/tokens (also punctuation or subwords).</li>
            <li><strong>Removing Stopwords, Punctuation &amp; Lowercasing:</strong> Drops ultra-common filler words like <em>the, is, at, in, on, and</em> that carry little topic meaning.</li>
            <li><strong>Stemming vs. Lemmatisation:</strong> Reduces inflected words to their root form!
              <ul>
                <li><strong>Stemming:</strong> Fast heuristic suffix-chopping—may produce <em>non-dictionary</em> stems (e.g., <code>studies &rarr; studi</code>, <code>caring &rarr; car</code>!).</li>
                <li><strong>Lemmatisation:</strong> Uses vocabulary/grammar rules to return a valid dictionary root word called a <strong>lemma</strong> (e.g., <code>studies &rarr; study</code>, <code>better &rarr; good</code>).</li>
              </ul>
            </li>
          </ol>
        </div>

        <h2>3. Bag of Words (BoW) &amp; TF-IDF</h2>
        <p>After normalisation, text becomes numbers using:</p>
        <ul>
          <li><strong>Bag of Words (BoW):</strong> Builds a vocabulary of unique words across all documents, then represents each document as a vector of <strong>word frequencies</strong> (ignoring grammar and word order).</li>
          <li><strong>TF-IDF (Term Frequency – Inverse Document Frequency):</strong> Measures how <em>important</em> a word is to a specific document relative to the whole collection (corpus). Words appearing frequently in one document but rarely across other documents get the <strong>highest TF-IDF score</strong>!</li>
        </ul>
        <p><span class="note-formula">TF(t, d) = (Count of term t in doc d) / (Total terms in doc d) &nbsp;|&nbsp; IDF(t) = log(N / df(t)) &nbsp;|&nbsp; TF-IDF = TF &times; IDF</span></p>
        <p>(In CBSE textbook convention, <code>IDF(t) = log(Total documents N / Number of documents containing t)</code>, and unscaled TF can be raw count in BoW comparisons.)</p>

        <h2>4. Worked NLP Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Stemming vs. Lemmatisation Comparison</span>
          <table>
            <thead><tr><th>Original Word</th><th>Stemming Output</th><th>Lemmatisation Output (Valid Word)</th></tr></thead>
            <tbody>
              <tr><td><code>healing, healed, heals</code></td><td><code>heal</code></td><td><code>heal</code></td></tr>
              <tr><td><code>studies, studying</code></td><td><code>studi</code> (not a real word!)</td><td><code>study</code></td></tr>
              <tr><td><code>wolves / mice</code></td><td><code>wolv / mic</code></td><td><code>wolf / mouse</code></td></tr>
            </tbody>
          </table>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Building a Bag of Words (BoW) Vector</span>
          <p><strong>Corpus (after stopword removal):</strong></p>
          <ul>
            <li>Doc 1: <code>"aman likes ai"</code></li>
            <li>Doc 2: <code>"aman likes python ai"</code></li>
          </ul>
          <p><strong>Vocabulary:</strong> <code>[aman, likes, ai, python]</code></p>
          <p><strong>Vectors:</strong> Doc 1 = <code>[1, 1, 1, 0]</code>; Doc 2 = <code>[1, 1, 1, 1]</code>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why TF-IDF Down-weights Common Words</span>
          <p><strong>Case:</strong> Across 100 science articles, the word <code>"science"</code> appears in all 100 documents (<code>df = 100</code>), while <code>"photosynthesis"</code> appears in only 3 documents (<code>df = 3</code>).</p>
          <p><strong>Calculation:</strong> <code>IDF("science") = log(100/100) = log(1) = 0</code>! So <code>TF-IDF("science") = 0</code>—automatically filtering out ubiquitous corpus words while boosting rare, topic-defining keywords like <code>"photosynthesis"</code>!</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Crucial Exam Warning</span>
          <p>Do NOT blindly delete stopwords like <em>"not"</em> in <strong>Sentiment Analysis</strong>! Turning <em>"The movie was not good"</em> into <em>"movie good"</em> flips a negative review into positive!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "NLP Text Normalisation & TF-IDF Formula Sheet",
          description: "Step-by-step CBSE Class 10 NLP preprocessing pipeline, Stemming vs Lemmatisation, and TF-IDF guide.",
          htmlContent: `
            <h2>NLP Pipeline &amp; Key Formulas</h2>
            <p><span class="note-formula">Corpus &rarr; Sentence Segmentation &rarr; Tokenisation &rarr; Lowercase &amp; Stopword Removal &rarr; Stemming/Lemmatisation &rarr; BoW / TF-IDF</span></p>
            <table>
              <thead><tr><th>Concept</th><th>Key Takeaway</th></tr></thead>
              <tbody>
                <tr><td><strong>Stemming</strong></td><td>Faster, chops suffixes crudely (e.g., <code>caring &rarr; car</code>)</td></tr>
                <tr><td><strong>Lemmatisation</strong></td><td>Slower, dictionary-aware, outputs valid root lemma (e.g., <code>caring &rarr; care</code>)</td></tr>
                <tr><td><strong>Bag of Words</strong></td><td>Counts word occurrence; ignores word order</td></tr>
                <tr><td><strong>TF-IDF Peak</strong></td><td>Highest when word appears frequently in 1 doc and rarely across all other docs</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which preprocessing technique always produces a valid dictionary root word (e.g., transforming 'studies' -> 'study' and 'better' -> 'good')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Stemming" },
            { id: "b", text: "Lemmatisation" },
            { id: "c", text: "Sentence Segmentation" },
            { id: "d", text: "Stopword Insertion" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Lemmatisation uses morphological analysis and dictionaries to return a meaningful lemma, whereas stemming crudely strips suffixes (e.g., 'studi').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a word appears in EVERY single document of a 50-document corpus (df = 50, N = 50), what is its IDF value log(N/df) and TF-IDF score?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Maximum possible TF-IDF" },
            { id: "b", text: "0 (because log(1) = 0)" },
            { id: "c", text: "50" },
            { id: "d", text: "Undefined / infinity" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "IDF = log(50/50) = log(1) = 0, so TF-IDF = TF × 0 = 0. Words appearing in every document carry no distinguishing value.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The Bag of Words (BoW) model preserves the exact grammatical word order of a sentence so 'Dog bites man' and 'Man bites dog' produce different vectors.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. BoW treats a document as an unordered 'bag' of word counts—both sentences yield identical frequency vectors [1, 1, 1].",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about NLP Text Normalisation and TF-IDF:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tokenisation breaks sentences into smaller units such as words or tokens" },
            { id: "b", text: "TF-IDF assigns higher importance to words frequent in one document but rare across the corpus" },
            { id: "c", text: "Stemming is typically faster than lemmatisation though less linguistically accurate" },
            { id: "d", text: "Stopwords like 'the' and 'is' always carry the highest TF-IDF scores" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Common words like 'the' and 'is' appear across nearly all documents, giving them very low/zero IDF scores.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In NLP text normalisation, splitting a multi-sentence paragraph into individual sentences is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sentence Segmentation" },
            { id: "b", text: "Stemming" },
            { id: "c", text: "Convolution" },
            { id: "d", text: "Recall" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sentence Segmentation breaks raw text into individual sentences (often at punctuation like '.', '!', '?') as the first step before word tokenisation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: In a 100-document corpus (N = 100), the keyword 'algorithm' appears in only 10 documents (df = 10). Using base-10 logarithm, what is its Inverse Document Frequency IDF = log10(N / df)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0" },
            { id: "b", text: "1" },
            { id: "c", text: "10" },
            { id: "d", text: "100" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "IDF = log10(N / df) = log10(100 / 10) = log10(10) = 1. Rare words receive higher IDF weights than ubiquitous words.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is removing stopwords (such as 'the', 'is', 'and', 'in') useful before building a Bag of Words model for news topic classification?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Stopwords appear frequently across almost all topics and add noise without helping distinguish themes" },
            { id: "b", text: "Stopwords cannot be stored in UTF-8 text files" },
            { id: "c", text: "Removing stopwords turns Bag of Words into an image classifier" },
            { id: "d", text: "Stopwords always carry the highest TF-IDF scores" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because common function words occur in nearly every document regardless of subject, stripping them lowers dimensionality and lets topic-bearing keywords stand out.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Stemming strips suffixes heuristically (such as 'caring' -> 'car'), so the resulting stem is not always a valid dictionary word.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Stemming is fast rule-based affix chopping that can leave non-words (e.g., 'studies' -> 'studi'), whereas lemmatisation uses vocabulary/grammar to return a true dictionary lemma.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are real-world applications of Natural Language Processing (NLP)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Email spam detection and customer-review sentiment analysis" },
            { id: "b", text: "Voice assistants and automated machine translation" },
            { id: "c", text: "Smart search auto-complete and text summarisation" },
            { id: "d", text: "Measuring the focal length of a glass lens using a metre scale" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Spam filtering, sentiment analysis, voice assistants, translation, auto-complete, and summarisation all process human language via NLP.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Model Evaluation Metrics (Accuracy, Precision, Recall, F1 Score & Confusion Matrix)",
      description:
        "Confusion Matrix (TP, FP, FN, TN), exact formulas and interpretations for Accuracy, Precision, Recall, and F1 Score, choosing Precision vs Recall in medical/spam/disaster AI, and Overfitting vs Underfitting.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Why Evaluation Matters</h2>
        <p>Training an AI model is only half the job—the final stage of the AI Project Cycle is <strong>Evaluation</strong> on unseen testing data. Relying blindly on raw Accuracy can be fatal when classes are imbalanced (e.g., 99% healthy patients, 1% cancer cases)!</p>

        <h2>2. The Confusion Matrix</h2>
        <p>For a binary classifier (<strong>Positive = 1 / Yes</strong>, <strong>Negative = 0 / No</strong>), predictions vs. actual reality form a 2&times;2 <strong>Confusion Matrix</strong>:</p>
        <table>
          <thead>
            <tr>
              <th>Actual &darr; / Predicted &rarr;</th>
              <th>Predicted YES (1)</th>
              <th>Predicted NO (0)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Reality YES (1)</strong></td>
              <td><strong>TP</strong> (True Positive — Correct hit)</td>
              <td><strong>FN</strong> (False Negative — Missed alarm!)</td>
            </tr>
            <tr>
              <td><strong>Reality NO (0)</strong></td>
              <td><strong>FP</strong> (False Positive — False alarm!)</td>
              <td><strong>TN</strong> (True Negative — Correct rejection)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. The Four Core Evaluation Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Memorise These 4 Board Equations</span>
          <ul>
            <li><strong>Accuracy:</strong> Overall fraction of correct predictions:
              <br><span class="note-formula">Accuracy = (TP + TN) / (TP + TN + FP + FN)</span></li>
            <li><strong>Precision:</strong> Out of all <em>predicted</em> Positives, how many were truly Positive? (Minimises <strong>FP</strong> / False Alarms):
              <br><span class="note-formula">Precision = TP / (TP + FP)</span></li>
            <li><strong>Recall (Sensitivity):</strong> Out of all <em>actual</em> Positives, how many did the model catch? (Minimises <strong>FN</strong> / Missed Cases):
              <br><span class="note-formula">Recall = TP / (TP + FN)</span></li>
            <li><strong>F1 Score:</strong> Harmonic mean balancing Precision and Recall (ideal when both FP and FN matter):
              <br><span class="note-formula">F1 Score = 2 &times; (Precision &times; Recall) / (Precision + Recall)</span></li>
          </ul>
        </div>

        <h2>4. Overfitting vs. Underfitting</h2>
        <ul>
          <li><strong>Underfitting:</strong> Model is too simple—performs poorly on BOTH training data and testing data.</li>
          <li><strong>Overfitting:</strong> Model memorises training noise—scores 99% on training data but fails badly on unseen test data!</li>
        </ul>

        <h2>5. Worked Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Complete Confusion Matrix Calculation</span>
          <p><strong>Given Test Results (100 emails):</strong> <code>TP = 40</code>, <code>FP = 10</code>, <code>FN = 10</code>, <code>TN = 40</code>.</p>
          <ul>
            <li><strong>Accuracy:</strong> <code>(40 + 40) / 100 = 80 / 100 = 0.80</code> (<strong>80%</strong>)</li>
            <li><strong>Precision:</strong> <code>40 / (40 + 10) = 40 / 50 = 0.80</code> (<strong>80%</strong>)</li>
            <li><strong>Recall:</strong> <code>40 / (40 + 10) = 40 / 50 = 0.80</code> (<strong>80%</strong>)</li>
            <li><strong>F1 Score:</strong> <code>2 &times; (0.80 &times; 0.80) / (0.80 + 0.80) = 1.28 / 1.60 = 0.80</code></li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Asymmetric Matrix (Precision &ne; Recall)</span>
          <p><strong>Given:</strong> <code>TP = 30</code>, <code>FP = 10</code>, <code>FN = 20</code>, <code>TN = 40</code> (Total = 100).</p>
          <ul>
            <li><strong>Precision:</strong> <code>30 / (30 + 10) = 30 / 40 = 0.75</code></li>
            <li><strong>Recall:</strong> <code>30 / (30 + 20) = 30 / 50 = 0.60</code></li>
            <li><strong>F1 Score:</strong> <code>2 &times; (0.75 &times; 0.60) / (0.75 + 0.60) = 0.90 / 1.35 = 0.667</code> (notice harmonic mean is closer to the lower metric!).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Choosing Precision vs. Recall in High-Stakes AI</span>
          <ul>
            <li><strong>Cancer Screening / Forest Fire Detection:</strong> A <strong>False Negative (FN)</strong> (missing a real cancer or fire) can cost a life! Prioritise high <strong>Recall</strong>!</li>
            <li><strong>Important Spam Filter / Fraud Account Freeze:</strong> A <strong>False Positive (FP)</strong> blocks a legitimate job-offer email or innocent customer's card! Prioritise high <strong>Precision</strong>!</li>
          </ul>
        </div>

        <h2>6. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Don't Fall for the Accuracy Paradox!</span>
          <p>If 990 out of 1000 transactions are legitimate and a lazy model predicts "Legitimate" for ALL 1000, it gets <strong>99% Accuracy</strong>—yet catches 0% of frauds (<code>Recall = 0</code>)! Always inspect Precision, Recall, and F1 Score on imbalanced datasets.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "AI Evaluation Metrics & Confusion Matrix Formula Sheet",
          description: "Quick CBSE Class 10 board reference for TP, FP, FN, TN, Accuracy, Precision, Recall, and F1 Score.",
          htmlContent: `
            <h2>Confusion Matrix &amp; Metric Selection Cheat Sheet</h2>
            <p><span class="note-formula">Accuracy = (TP+TN)/Total | Precision = TP/(TP+FP) | Recall = TP/(TP+FN) | F1 = 2PR/(P+R)</span></p>
            <table>
              <thead><tr><th>Priority Scenario</th><th>Dangerous Error</th><th>Key Metric to Maximise</th></tr></thead>
              <tbody>
                <tr><td>Disease / Tsunami / Fire alert</td><td><strong>False Negative (FN)</strong></td><td><strong>Recall</strong></td></tr>
                <tr><td>Spam filter / Safe-content filter</td><td><strong>False Positive (FP)</strong></td><td><strong>Precision</strong></td></tr>
                <tr><td>Balanced overall quality</td><td>Both FP &amp; FN</td><td><strong>F1 Score</strong></td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "A forest-fire AI model produces: TP = 18, FP = 2, FN = 12, TN = 68. What are its Precision and Recall respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Precision = 0.60, Recall = 0.90" },
            { id: "b", text: "Precision = 0.90, Recall = 0.60" },
            { id: "c", text: "Precision = 0.86, Recall = 0.86" },
            { id: "d", text: "Precision = 0.18, Recall = 0.30" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Precision = TP/(TP+FP) = 18/(18+2) = 18/20 = 0.90. Recall = TP/(TP+FN) = 18/(18+12) = 18/30 = 0.60.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In an AI model screening patients for a life-threatening disease, missing an actual sick patient (False Negative) is far costlier than calling a healthy patient in for a retest. Which metric MUST be prioritised?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Recall" },
            { id: "b", text: "Precision only" },
            { id: "c", text: "Training Accuracy only" },
            { id: "d", text: "False Positive Rate" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Recall = TP/(TP+FN) directly penalises False Negatives, ensuring genuine positive cases are rarely missed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Calculate the F1 Score when Precision = 0.50 and Recall = 0.50.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.25" },
            { id: "b", text: "0.50" },
            { id: "c", text: "1.00" },
            { id: "d", text: "0.75" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "F1 = 2 * (0.5 * 0.5) / (0.5 + 0.5) = 0.5 / 1.0 = 0.50.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A model scoring 99% on training data but only 54% on unseen testing data is exhibiting Overfitting.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Overfitting occurs when a model memorises training patterns/noise and fails to generalise to new test data.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about the Confusion Matrix and F1 Score:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Accuracy = (TP + TN) / (TP + TN + FP + FN)" },
            { id: "b", text: "F1 Score is the harmonic mean of Precision and Recall" },
            { id: "c", text: "Spam filters prioritise high Precision so genuine emails are not falsely sent to Spam" },
            { id: "d", text: "F1 Score equals 1.0 even when Precision is 1.0 and Recall is 0.0" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "When Recall = 0, F1 = 2*(1*0)/(1+0) = 0 (never 1.0!). Statements a, b, and c are accurate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A spam-filter AI produces: TP = 40, FP = 10, FN = 5, TN = 45. What is the overall Accuracy of the model?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.80 (80%)" },
            { id: "b", text: "0.85 (85%)" },
            { id: "c", text: "0.89 (89%)" },
            { id: "d", text: "0.95 (95%)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Accuracy = (TP + TN) / (TP + FP + FN + TN) = (40 + 45) / (40 + 10 + 5 + 45) = 85 / 100 = 0.85 (85%).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: In a corporate email filter, flagging an important interview-offer email as spam (False Positive) causes serious harm, whereas letting an occasional spam mail into the inbox is tolerable. Which evaluation metric should be maximised?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Precision" },
            { id: "b", text: "Recall" },
            { id: "c", text: "False Positive Rate" },
            { id: "d", text: "Training Loss only" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Precision = TP / (TP + FP). When False Positives (false alarms) carry a very high cost, maximising Precision ensures flagged positives are genuinely positive.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why can overall Accuracy be dangerously misleading on an imbalanced dataset where 99% of bank transactions are genuine and only 1% are fraudulent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A trivial model that always predicts 'Genuine' achieves 99% Accuracy while catching 0% of actual frauds (Recall = 0)" },
            { id: "b", text: "Accuracy cannot be computed when TN is non-zero" },
            { id: "c", text: "Accuracy is always lower than Precision on imbalanced datasets" },
            { id: "d", text: "Fraud detection models do not have a Confusion Matrix" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "With heavy class imbalance, predicting only the majority class yields high Accuracy yet fails completely on the minority positive class; Precision, Recall, and F1 Score reveal that failure.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: F1 Score is the harmonic mean of Precision and Recall, given by 2 × (Precision × Recall) / (Precision + Recall).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because it uses the harmonic mean, F1 Score stays high only when BOTH Precision and Recall are high.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the four cells of a binary Confusion Matrix?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "True Positive (TP): Actual is Positive and Predicted is Positive" },
            { id: "b", text: "False Positive (FP): Actual is Negative and Predicted is Positive" },
            { id: "c", text: "False Negative (FN): Actual is Positive and Predicted is Negative" },
            { id: "d", text: "True Negative (TN): Actual is Positive and Predicted is Negative" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "TP, FP, and FN are correctly defined in (a)-(c); True Negative (TN) occurs when Actual is Negative AND Predicted is Negative (Actual Positive & Predicted Negative is FN).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Python Scripting for Data & AI",
      description:
        "Functions, dictionaries & tuples, reading CSV/files, NumPy vectorised arrays, Pandas DataFrames (head, describe, filtering), Matplotlib plotting, and Scikit-learn workflow intuition.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Python Data Ecosystem</h2>
        <p>Moving from beginner scripts to real AI pipelines requires structured data containers (<strong>dictionaries, tuples</strong>), modular <strong>functions</strong>, and Python's three standard data-science libraries: <strong>NumPy</strong>, <strong>Pandas</strong>, and <strong>Matplotlib</strong>.</p>

        <h2>2. Dictionaries, Functions &amp; File Handling</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Scripting Building Blocks</span>
          <ul>
            <li><strong>Dictionaries (<code>dict</code>):</strong> Key–value mappings ideal for JSON/metadata: <code>student = {"name": "Riya", "score": 94}</code>.</li>
            <li><strong>Tuples (<code>tuple</code>):</strong> Immutable ordered sequences like image dimensions <code>(1920, 1080, 3)</code>.</li>
            <li><strong>Functions (<code>def</code>):</strong> Reusable logic blocks accepting parameters and returning outputs with <code>return</code>.</li>
            <li><strong>Safe File Context (<code>with open(...)</code>):</strong> Automatically closes CSV/text files after reading or writing.</li>
          </ul>
        </div>

        <h2>3. Essential AI &amp; Data Libraries in Python</h2>
        <table>
          <thead>
            <tr>
              <th>Library</th>
              <th>Primary Data Structure</th>
              <th>Common Operations</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>NumPy</strong> (<code>import numpy as np</code>)</td>
              <td><code>ndarray</code> (fast N-dimensional numeric array)</td>
              <td><code>np.mean()</code>, <code>arr * 2</code> (vectorised math), <code>arr.shape</code></td>
            </tr>
            <tr>
              <td><strong>Pandas</strong> (<code>import pandas as pd</code>)</td>
              <td><code>Series</code> (1D) &amp; <code>DataFrame</code> (2D table)</td>
              <td><code>pd.read_csv()</code>, <code>df.head()</code>, <code>df.describe()</code>, <code>df.isnull().sum()</code></td>
            </tr>
            <tr>
              <td><strong>Matplotlib</strong> (<code>import matplotlib.pyplot as plt</code>)</td>
              <td>Figures &amp; Axes</td>
              <td><code>plt.plot()</code>, <code>plt.bar()</code>, <code>plt.scatter()</code>, <code>plt.show()</code></td>
            </tr>
            <tr>
              <td><strong>Scikit-learn</strong> (<code>sklearn</code>)</td>
              <td>Estimators &amp; Metrics</td>
              <td><code>train_test_split()</code>, <code>confusion_matrix()</code>, classifiers/regressors</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Python Data &amp; AI Scripts</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Writing a Precision Helper Function</span>
          <pre><code>def compute_precision(tp, fp):
    if tp + fp == 0:
        return 0.0
    return round(tp / (tp + fp), 2)

print(compute_precision(45, 5))   # Output: 0.9</code></pre>
          <p><strong>Key Insight:</strong> Guarding against zero division prevents runtime <code>ZeroDivisionError</code> in production AI evaluation scripts.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Vectorised NumPy Array vs. Python List</span>
          <pre><code>import numpy as np
pixels = np.array([0, 128, 255])
normalised = pixels / 255.0
print(normalised)   # [0.0, 0.50196..., 1.0]</code></pre>
          <p><strong>Why NumPy?</strong> Dividing a Python list by <code>255.0</code> throws a <code>TypeError</code>, whereas NumPy normalises millions of pixels in milliseconds via element-wise vectorisation!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Exploring a Student Dataset with Pandas</span>
          <pre><code>import pandas as pd
df = pd.read_csv("marks.csv")
print(df.isnull().sum())          # Count missing values per column
top_students = df[df["ai_score"] &gt;= 85]
print(top_students.describe())    # Mean, std, min, quartiles, max</code></pre>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Scripting Mistakes</span>
          <ul>
            <li>A Python function without a <code>return</code> statement implicitly returns <code>None</code>—don't confuse <code>print()</code> inside a function with <code>return</code>!</li>
            <li>In Pandas, selecting rows matching a condition uses double-brackets/boolean indexing: <code>df[df["age"] &gt; 15]</code>.</li>
            <li>Always split data into training and testing sets <strong>before</strong> fitting/normalising parameters to prevent data leakage!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Python library provides the 2D tabular 'DataFrame' structure along with read_csv(), describe(), and isnull() for data exploration?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Matplotlib" },
            { id: "b", text: "Pandas" },
            { id: "c", text: "Turtle" },
            { id: "d", text: "CSS3" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Pandas is the standard Python library for loading, cleaning, filtering, and summarising tabular datasets via DataFrames.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What happens when you execute: import numpy as np; a = np.array([10, 20, 30]); print(a * 2)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "[10, 20, 30, 10, 20, 30]" },
            { id: "b", text: "[20 40 60]" },
            { id: "c", text: "TypeError" },
            { id: "d", text: "[12, 22, 32]" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "NumPy arrays support element-wise vectorised arithmetic ([20 40 60]), whereas multiplying a standard Python list by 2 repeats the list elements.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Python, a tuple like (1920, 1080) is mutable, meaning its elements can be modified in-place after creation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Tuples are immutable sequences; lists are mutable.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid best practices in Python scripting for Data & AI:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Use 'with open(...) as f:' so files close cleanly even if an error occurs" },
            { id: "b", text: "Use return statements in reusable calculation functions rather than only print()" },
            { id: "c", text: "Split datasets into training and testing subsets using train_test_split()" },
            { id: "d", text: "Use Matplotlib solely to replace SQL databases" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Matplotlib is a plotting/visualisation library, not a database. Options a, b, and c are standard Python AI engineering practices.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the output of: def add_one(x): y = x + 1\nresult = add_one(5)\nprint(result)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6" },
            { id: "b", text: "None" },
            { id: "c", text: "5" },
            { id: "d", text: "SyntaxError" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because add_one() has no 'return' statement, Python implicitly returns None.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Python library is widely used to plot line graphs, bar charts, histograms, and scatter plots via functions such as plt.plot() and plt.show()?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Matplotlib (matplotlib.pyplot)" },
            { id: "b", text: "csv" },
            { id: "c", text: "math" },
            { id: "d", text: "random" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "matplotlib.pyplot (commonly imported as plt) is Python's standard 2D plotting library for Data Science and AI visualisation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: What does the following Python code print?\nscores = {\"Asha\": 92, \"Ravi\": 85}\nprint(scores.get(\"Meera\", 0))",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "KeyError" },
            { id: "b", text: "None" },
            { id: "c", text: "0" },
            { id: "d", text: "92" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "dict.get(key, default) safely returns the specified default value (0) when 'Meera' is not present in the dictionary, preventing a KeyError.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a Pandas DataFrame df containing missing entries (NaN), how does df.dropna() differ from df.fillna(0)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "df.dropna() removes rows/columns with NaN values, whereas df.fillna(0) replaces NaN entries with 0" },
            { id: "b", text: "df.dropna() sorts values alphabetically, whereas df.fillna(0) deletes the CSV file" },
            { id: "c", text: "Both methods delete the entire DataFrame" },
            { id: "d", text: "df.fillna(0) removes rows with zeros" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "dropna() drops records containing missing values, while fillna(0) imputes missing entries with 0 so dataset row count is preserved.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In Python, list slicing nums[1:4] returns elements at indices 1, 2, and 3, excluding index 4.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Python slices follow half-open intervals [start : stop), so the start index is inclusive and the stop index is exclusive.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true about Python data structures and file handling in Data & AI workflows?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Python lists ([1, 2, 3]) are ordered and mutable, supporting .append() and in-place updates" },
            { id: "b", text: "Using 'with open(\"data.csv\", \"r\") as f:' guarantees the file closes automatically after the block" },
            { id: "c", text: "NumPy arrays support fast vectorised element-wise arithmetic without explicit loops" },
            { id: "d", text: "Python dictionary keys can be mutable lists such as {[1, 2]: \"pair\"}" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Lists are mutable, 'with open(...)' safely manages file closing, and NumPy supports vectorised math. Dictionary keys must be immutable/hashable (lists raise TypeError: unhashable type).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
