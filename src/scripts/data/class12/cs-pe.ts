import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS12_COMPUTER_SCIENCE: SeedSubjectSpec = {
  name: "Computer Science",
  description:
    "NCERT/CBSE Class 12 Computer Science (Code 083, 2026–27) — Complete mastery of Python Exception & File Handling (Text, Binary, CSV), Stack Data Structure, Relational Database & SQL (DDL, DML, Aggregates, Joins), Python-MySQL Connectivity, Computer Networks, Cyber Security, and CBSE 5-Mark Case-Study Tracing.",
  books: [
    {
      title: "Class 12 Computer Science (083) — Python, SQL & Networking Board Mastery Compendium",
      author: "EduPulse Computer Science Faculty",
      publisher: "EduPulse CBSE Senior Secondary Series",
      language: "English",
      description:
        "Downloadable revision handbook covering Exception & File Handling, Stack & Postfix evaluation, SQL syntax & Aggregate/Join rules, Python mysql.connector API, Computer Network devices/protocols, and 5-Mark Networking Case-Study rules.",
      fileName: "class12-computer-science-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit I: Python Exception Handling, File Handling & Stack",
          lines: [
            "1. Exception Handling: try -> except (Specific -> Generic) -> else (runs only if NO exception) -> finally (ALWAYS runs); raise Exception('msg'); assert condition, 'msg'. Built-ins: ZeroDivisionError, ValueError, TypeError, IndexError, KeyError, FileNotFoundError, EOFError.",
            "2. Text Files: open(path, mode) with r/r+/w/w+/a/a+; read(n), readline(), readlines() -> list; write(str), writelines(list); tell() returns byte offset, seek(offset, 0/1/2) repositions pointer; always use 'with open(...) as f:'.",
            "3. Binary & CSV Files: import pickle; pickle.dump(obj, f) and pickle.load(f) inside while True + try/except EOFError. CSV: import csv; open(file, 'w', newline=''); csv.reader(f) and csv.writer(f) with writerow()/writerows().",
            "4. Stack (LIFO): Operations push (append), pop (pop with Underflow check len(S)==0), peek (S[-1]), isEmpty. Infix-to-Postfix operator precedence: () > ** > *,/,//,% > +,-; Postfix evaluation scans left-to-right pushing operands and popping top-2 on operators.",
          ],
        },
        {
          heading: "Unit II: Relational Database, SQL & Python-MySQL Connectivity",
          lines: [
            "1. Relational Model: Relation=Table, Tuple=Row, Attribute=Column, Degree=No. of attributes, Cardinality=No. of tuples, Domain=Allowed values. Keys: Candidate (minimal unique) -> Primary (chosen) + Alternate (remaining); Foreign Key links to Primary Key of parent.",
            "2. DDL & DML: CREATE TABLE, ALTER TABLE (ADD/MODIFY/DROP), DROP TABLE; INSERT INTO, SELECT DISTINCT, WHERE, BETWEEN (inclusive), IN, LIKE (% multi-char, _ single-char), IS NULL, ORDER BY ASC/DESC, UPDATE SET, DELETE FROM.",
            "3. Aggregates & Joins: COUNT(*) counts all rows including NULLs; COUNT(col)/SUM/AVG/MIN/MAX ignore NULLs. GROUP BY groups rows; HAVING filters groups (not WHERE). Equi-join keeps duplicate join columns; NATURAL JOIN removes duplicate column.",
            "4. Python-SQL: import mysql.connector; con = connect(host, user, password, database); cur = con.cursor(); cur.execute(sql); cur.fetchall()/fetchone()/fetchmany(n); con.commit() mandatory after INSERT/UPDATE/DELETE; con.close().",
          ],
        },
        {
          heading: "Unit III: Computer Networks, Cyber Security & Board Exam Rules",
          lines: [
            "1. Networks: ARPANET (1969) -> NSFNET -> Internet; Switching: Circuit vs Packet; PAN/LAN/MAN/WAN; Topologies: Bus, Star (central hub/switch), Tree, Mesh; Media: Twisted Pair, Coaxial, Optical Fibre (TIR, immune to EMI), Radio/Microwave/Satellite.",
            "2. Devices & Protocols: Modem (Modulate/Demodulate), Switch (intelligent unicast via MAC), Router (IP packet routing across networks), Gateway (dissimilar networks), Repeater (>70-100m signal boost). Protocols: TCP/IP, HTTP/HTTPS, FTP, SMTP (send), POP3/IMAP (receive), VoIP, DNS.",
            "3. Cyber Security: Virus, Worm (self-replicates), Trojan, Ransomware, Spyware, Phishing, Firewall, Cookies, IT Act 2000. 5-Mark Case Study: Server in block with MAX computers; Star topology cable layout; Switch in every block; Repeater if distance > 70m.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Computer Science — Unit I: Python Exception, File Handling & Stack Exam",
      description:
        "Covers Chapters 1 to 3: Exception Handling (try-except-else-finally, raise, assert), Text/Binary/CSV File Handling, and Stack LIFO operations & Postfix evaluation.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Exception Handling in Python",
        "File Handling in Python",
        "Stack Data Structure",
      ],
    },
    {
      title: "Class 12 Computer Science — Unit II & III: RDBMS, SQL & Computer Networks Exam",
      description:
        "Covers Chapters 4 to 9: Relational Data Model, SQL DDL/DML, Aggregate Functions & Joins, Python-MySQL Connectivity, Networks, Protocols, Security & Board Case-Study Tracing.",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Database Concepts and Relational Data Model",
        "Structured Query Language (SQL) — DDL & DML",
        "SQL Aggregate Functions, Joins & Python-SQL Connectivity",
        "Computer Networks — Topologies, Devices & Media",
        "Network Protocols, Web Services & Cyber Security",
        "CBSE Board Exam Tracing, SQL Output & Practical Guide",
      ],
    },
  ],
  chapters: [
    {
      title: "Exception Handling in Python",
      description:
        "Syntax vs Runtime errors, built-in Python exceptions, try-except-else-finally execution flow, raising exceptions with raise and assert, and board output tracing.",
      htmlContent: `
        <h2>1. Learning Objectives & Error Categories</h2>
        <p>Robust Python programs must anticipate invalid inputs, missing files, or division by zero without crashing abruptly. In CBSE Class 12 Computer Science (Code 083), you must distinguish <strong>syntax errors</strong> (caught during parsing before execution) from <strong>exceptions</strong> (runtime errors detected during execution).</p>
        <ul>
          <li>Identify standard built-in Python exceptions and their exact triggers.</li>
          <li>Trace execution paths across <span class="note-formula">try</span>, <span class="note-formula">except</span>, <span class="note-formula">else</span>, and <span class="note-formula">finally</span> blocks.</li>
          <li>Explicitly trigger exceptions using <span class="note-formula">raise</span> and validate preconditions with <span class="note-formula">assert</span>.</li>
        </ul>

        <h2>2. Built-in Exceptions & The try-except-else-finally Model</h2>
        <table>
          <thead><tr><th>Exception Class</th><th>When It Is Raised</th><th>Concrete Example</th></tr></thead>
          <tbody>
            <tr><td><strong>SyntaxError</strong></td><td>Invalid Python grammar before code runs</td><td>Missing colon after <code>if x &gt; 5</code></td></tr>
            <tr><td><strong>ValueError</strong></td><td>Right data type, inappropriate value</td><td><code>int("abc")</code></td></tr>
            <tr><td><strong>TypeError</strong></td><td>Operation applied to incompatible type</td><td><code>"age: " + 18</code></td></tr>
            <tr><td><strong>ZeroDivisionError</strong></td><td>Divisor equals zero in <code>/</code>, <code>//</code>, <code>%</code></td><td><code>25 // 0</code></td></tr>
            <tr><td><strong>IndexError</strong></td><td>Sequence index out of valid range</td><td><code>[10, 20][5]</code></td></tr>
            <tr><td><strong>KeyError</strong></td><td>Dictionary key not found</td><td><code>{"a": 1}["b"]</code></td></tr>
            <tr><td><strong>FileNotFoundError</strong></td><td>Opening non-existent file in read mode</td><td><code>open("ghost.txt", "r")</code></td></tr>
            <tr><td><strong>EOFError</strong></td><td><code>input()</code> or <code>pickle.load()</code> hits end-of-file</td><td>Reading past last pickled record</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Execution Flow of try / except / else / finally</span>
          <ol>
            <li><strong>try:</strong> Risky statements execute here. On an error, Python skips remaining lines inside <code>try</code> and searches matching <code>except</code> blocks top-to-bottom.</li>
            <li><strong>except:</strong> Handles matched exception(s). Always place <em>specific</em> exceptions before a generic <code>except Exception:</code> or bare <code>except:</code>.</li>
            <li><strong>else:</strong> Executes <strong>ONLY if the <code>try</code> block raised NO exception</strong>.</li>
            <li><strong>finally:</strong> <strong>ALWAYS executes</strong>—whether an exception occurred, was caught, went uncaught, or even if <code>return</code> ran! Ideal for closing files/DB connections.</li>
          </ol>
        </div>

        <h2>3. Raising Exceptions: raise & assert</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Using raise and assert for Validation</span>
          <p><strong>raise:</strong> Forces a specified exception: <span class="note-formula">if marks &lt; 0: raise ValueError("Negative marks invalid")</span>. Re-raising inside <code>except</code> uses bare <code>raise</code>.</p>
          <p><strong>assert:</strong> Evaluates a boolean condition; if <code>False</code>, raises <code>AssertionError</code> with optional message: <span class="note-formula">assert total &gt; 0, "Total must be positive"</span>.</p>
        </div>

        <h2>4. Worked Examples & Board Tracing Drills</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Tracing try-except-else-finally Output</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">def divide(a, b):
    try:
        res = a // b
    except ZeroDivisionError:
        print("Cannot divide by zero")
    else:
        print("Quotient:", res)
    finally:
        print("Done")

divide(15, 3)   # Output: Quotient: 5  then  Done
divide(15, 0)   # Output: Cannot divide by zero  then  Done</pre>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Multiple except & assert Precondition</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">def avg_score(scores):
    try:
        assert len(scores) &gt; 0, "Empty list"
        return sum(scores) / len(scores)
    except AssertionError as e:
        print("Validation:", e)
    except TypeError:
        print("Non-numeric entry found")
    finally:
        print("Audit logged")</pre>
          <p>Calling <code>avg_score([])</code> triggers <code>AssertionError</code> -> prints <code>Validation: Empty list</code>, then <code>Audit logged</code>, and returns <code>None</code>.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Never place a bare <code>except:</code> before specific handlers—Python raises a <code>SyntaxError</code> ("default 'except:' must be last"). Also remember: if <code>try</code> contains <code>return 10</code> and <code>finally</code> contains <code>return 20</code>, <code>finally</code> overrides the return value and returns <code>20</code>!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 1 — Python Exception Handling Quick-Revision Cheat Sheet",
          description:
            "One-page summary of exception hierarchy, block execution rules, raise vs assert, and common board traps.",
          htmlContent: `
            <h2>Exception Handling Rapid Matrix</h2>
            <table>
              <thead><tr><th>Clause / Keyword</th><th>Runs When?</th><th>Key Board Rule</th></tr></thead>
              <tbody>
                <tr><td><code>try</code></td><td>Always starts execution</td><td>Must be paired with at least one <code>except</code> or <code>finally</code></td></tr>
                <tr><td><code>except E as e</code></td><td>When exception <code>E</code> occurs in <code>try</code></td><td>Specific handlers first; generic/bare <code>except:</code> strictly last</td></tr>
                <tr><td><code>else</code></td><td>ONLY when <code>try</code> succeeds with zero errors</td><td>Must appear AFTER all <code>except</code> blocks and BEFORE <code>finally</code></td></tr>
                <tr><td><code>finally</code></td><td>ALWAYS (error, no error, or <code>return</code>)</td><td>Used for cleanup; overrides prior <code>return</code> if it also returns</td></tr>
                <tr><td><code>raise</code> / <code>assert</code></td><td>Programmer-triggered error checks</td><td><code>assert cond, msg</code> raises <code>AssertionError</code> if <code>cond</code> is False</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "In a Python try-except-else-finally construct, when does the 'else' block execute?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Whenever an exception is caught by the except block" },
            { id: "b", text: "Only when the try block completes without raising any exception" },
            { id: "c", text: "Always, immediately after the finally block" },
            { id: "d", text: "Only when a ValueError occurs inside try" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The optional else clause executes exclusively when the try suite finishes normally with no exceptions raised; finally executes unconditionally afterward.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What will be printed when int('45.6') is executed inside Python?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "45" },
            { id: "b", text: "TypeError is raised" },
            { id: "c", text: "ValueError is raised" },
            { id: "d", text: "SyntaxError is raised" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Passing a string is the correct type for int(), so TypeError is not raised; however, '45.6' is not a valid base-10 integer literal, so Python raises ValueError.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Python, a bare 'except:' clause may be placed before 'except ZeroDivisionError:' as long as a 'finally:' block follows.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Python strictly forbids a default bare 'except:' before specific exception handlers and immediately raises a SyntaxError.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding 'raise', 'assert', and 'finally' in Python?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "assert cond, 'msg' raises AssertionError when cond evaluates to False" },
            { id: "b", text: "The finally block executes even if an unhandled exception occurs inside try" },
            { id: "c", text: "raise can be used without arguments inside an except block to re-raise the active exception" },
            { id: "d", text: "else can be placed before all except blocks in a try construct" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, b, and c are valid Python rules. The else block must always come AFTER all except clauses, not before.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Consider: try: print('A', end=''); x = 10 // 0; except ZeroDivisionError: print('B', end=''); else: print('C', end=''); finally: print('D'). What is the exact output?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ABCD" },
            { id: "b", text: "ABD" },
            { id: "c", text: "ACD" },
            { id: "d", text: "AD" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'A' prints before 10 // 0 raises ZeroDivisionError; 'B' prints in except; else ('C') is skipped; finally ('D') always runs -> ABD.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "File Handling in Python",
      description:
        "Text files (modes, read/readline/readlines, write/writelines, seek & tell), Binary files with pickle (dump/load, EOFError), and CSV files (reader/writer, newline='').",
      htmlContent: `
        <h2>1. Learning Objectives & File Types</h2>
        <p>Permanent storage in Python uses three file formats tested heavily in CBSE board exams: <strong>Text files</strong> (human-readable ASCII/Unicode characters with EOL markers), <strong>Binary files</strong> (raw byte streams via <code>pickle</code>), and <strong>CSV files</strong> (Comma-Separated Values for tabular data).</p>

        <h2>2. Text Files: Access Modes, Methods & Random Access</h2>
        <table>
          <thead><tr><th>Mode</th><th>Operation</th><th>File Absent?</th><th>Initial Pointer</th><th>Truncates Existing?</th></tr></thead>
          <tbody>
            <tr><td><code>"r"</code> / <code>"r+"</code></td><td>Read / Read &amp; Write</td><td>FileNotFoundError</td><td>Beginning (0)</td><td>No</td></tr>
            <tr><td><code>"w"</code> / <code>"w+"</code></td><td>Write / Write &amp; Read</td><td>Creates new file</td><td>Beginning (0)</td><td><strong>Yes (overwrites!)</strong></td></tr>
            <tr><td><code>"a"</code> / <code>"a+"</code></td><td>Append / Append &amp; Read</td><td>Creates new file</td><td>End of file</td><td>No (adds at end)</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Text Reading, Writing & File Pointer Control</span>
          <ul>
            <li><strong>read(n):</strong> Reads <code>n</code> characters (or entire file as one <code>str</code> if omitted).</li>
            <li><strong>readline():</strong> Reads a single line including trailing <code>\\n</code>; returns <code>""</code> at EOF.</li>
            <li><strong>readlines():</strong> Returns a <code>list</code> of all lines (each ending with <code>\\n</code>).</li>
            <li><strong>write(s) / writelines(seq):</strong> <code>writelines()</code> does NOT auto-insert newlines—include <code>\\n</code> explicitly!</li>
            <li><strong>tell() &amp; seek(offset, whence):</strong> <code>tell()</code> returns current byte position. <code>seek(offset, 0/1/2)</code> moves relative to start (<code>0</code>), current (<code>1</code>), or end (<code>2</code>). Note: in text mode, non-zero offsets from 1 or 2 are restricted; full relative seeking works in binary (<code>"rb"</code>) mode.</li>
          </ul>
        </div>

        <h2>3. Binary Files (pickle) & CSV Files (csv module)</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Serialization with pickle & Tabular I/O with csv</span>
          <p><strong>Binary (pickle):</strong> <span class="note-formula">pickle.dump(obj, file_obj)</span> serializes Python objects (lists/dicts) to bytes; <span class="note-formula">obj = pickle.load(file_obj)</span> reconstructs one object per call. Always loop inside <code>while True:</code> with <code>try ... except EOFError: break</code>.</p>
          <p><strong>CSV:</strong> Always open with <span class="note-formula">newline=""</span> on Windows to prevent blank extra rows! Use <code>csv.writer(f)</code> with <code>writerow(row)</code> / <code>writerows(rows)</code> and <code>csv.reader(f)</code> (returns list of strings per row).</p>
        </div>

        <h2>4. Solved Board Coding Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Text File Word & Line Counter</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">def count_vowels_and_lines():
    with open("story.txt", "r") as f:
        lines = f.readlines()
        words = sum(len(line.split()) for line in lines)
        print("Lines:", len(lines), "Words:", words)</pre>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Binary Search & Update Using seek()/tell()</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">import pickle
def search_student(roll):
    with open("stud.dat", "rb") as f:
        try:
            while True:
                rec = pickle.load(f)   # rec = [roll, name, marks]
                if rec[0] == roll:
                    print("Found:", rec)
        except EOFError:
            pass</pre>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Writing & Filtering a CSV File</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">import csv
with open("items.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["ID", "Name", "Price"])
    w.writerows([[101, "Mouse", 450], [102, "Keyboard", 950]])</pre>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Common board mistakes: (1) Forgetting <code>newline=""</code> in <code>open(..., "w", newline="")</code> for CSV; (2) Using <code>"r"</code> mode with <code>pickle.load()</code> instead of <code>"rb"</code>; (3) Forgetting to cast CSV string fields like <code>int(row[2]) &gt; 500</code> during numeric filtering; (4) Omitting <code>with</code> or <code>f.close()</code>, which leaves buffered writes unsaved.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 2 — Text, Binary & CSV File Handling Syntax Matrix",
          description:
            "Quick comparison of file modes, functions, seek/tell usage, and board coding patterns.",
          htmlContent: `
            <h2>File Handling Board Comparison Table</h2>
            <table>
              <thead><tr><th>Feature</th><th>Text File</th><th>Binary File</th><th>CSV File</th></tr></thead>
              <tbody>
                <tr><td><strong>Module</strong></td><td>Built-in (no import)</td><td><code>import pickle</code></td><td><code>import csv</code></td></tr>
                <tr><td><strong>Modes</strong></td><td><code>r, w, a, r+, w+, a+</code></td><td><code>rb, wb, ab, rb+, wb+</code></td><td><code>r, w, a</code> with <code>newline=""</code></td></tr>
                <tr><td><strong>Read API</strong></td><td><code>read / readline / readlines</code></td><td><code>pickle.load(f)</code></td><td><code>csv.reader(f)</code> (yields list of strings)</td></tr>
                <tr><td><strong>Write API</strong></td><td><code>write(str) / writelines(list)</code></td><td><code>pickle.dump(obj, f)</code></td><td><code>w.writerow(list) / w.writerows(nested)</code></td></tr>
                <tr><td><strong>EOF Signal</strong></td><td>Returns <code>""</code> or <code>[]</code></td><td>Raises <code>EOFError</code></td><td>Iterator stops cleanly</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which parameter should be passed to open() when creating a CSV file in Python to avoid blank empty rows between records on Windows?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "delimiter=''" },
            { id: "b", text: "newline=''" },
            { id: "c", text: "encoding='csv'" },
            { id: "d", text: "buffering=0" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "csv.writer manages line endings internally; passing newline='' prevents Python's universal newline translation from turning \\r\\n into \\r\\r\\n.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What data type does f.readlines() return when reading a non-empty text file?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A single string containing the entire file" },
            { id: "b", text: "A tuple of characters" },
            { id: "c", text: "A list of strings, one element per line" },
            { id: "d", text: "A dictionary keyed by line number" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "read() returns a single str, readline() returns one line as a str, whereas readlines() returns a list of line strings including trailing newline characters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Opening an existing file in 'w+' mode preserves its previous contents and positions the file pointer at the end.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Both 'w' and 'w+' truncate (erase) an existing file immediately upon opening and place the pointer at byte 0. Use 'a+' to preserve content and position at the end.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are CORRECT regarding Python binary file handling and file pointers?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "pickle.dump(data, f) requires the file to be opened in a binary write/append mode such as 'wb' or 'ab'" },
            { id: "b", text: "f.tell() returns an integer representing the current byte position of the file pointer" },
            { id: "c", text: "When pickle.load(f) reaches the end of the file, it raises EOFError" },
            { id: "d", text: "f.seek(0, 2) moves the pointer to the beginning of the file" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Whence=2 represents the END of the file, so seek(0, 2) moves to the end, not the beginning (seek(0, 0) moves to the beginning).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In csv.reader(f), if a row in marks.csv is 101,Riya,94, what is the type of row[2] when read?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "int (94)" },
            { id: "b", text: "float (94.0)" },
            { id: "c", text: "str ('94')" },
            { id: "d", text: "bytes (b'94')" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "csv.reader always returns every cell as a string (str). You must convert numeric values explicitly using int(row[2]) or float(row[2]) before comparisons.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Stack Data Structure",
      description:
        "LIFO principle, Push/Pop/Peek/isEmpty operations, Underflow & Overflow, Python list-based Stack implementation, and Infix-to-Postfix conversion & evaluation.",
      htmlContent: `
        <h2>1. Learning Objectives & The LIFO Principle</h2>
        <p>A <strong>Stack</strong> is a linear data structure following the <strong>LIFO (Last-In, First-Out)</strong> discipline: insertions and deletions occur at a single end called the <strong>TOP</strong>. Real-world examples include browser Back history, Undo/Redo stacks, function call stacks, and expression evaluation.</p>
        <ul>
          <li>Implement <code>Push</code>, <code>Pop</code>, <code>Peek</code>, <code>isEmpty</code>, and <code>Display</code> using Python lists.</li>
          <li>Detect <strong>Underflow</strong> (popping from an empty stack) and <strong>Overflow</strong> (pushing onto a fixed-capacity full stack).</li>
          <li>Trace <strong>Infix-to-Postfix</strong> conversion and <strong>Postfix expression evaluation</strong> step-by-step.</li>
        </ul>

        <h2>2. Stack Operations & Python List Implementation</h2>
        <table>
          <thead><tr><th>Operation</th><th>Meaning</th><th>Python List Code</th><th>Error / Edge Condition</th></tr></thead>
          <tbody>
            <tr><td><strong>Push(item)</strong></td><td>Insert element at TOP</td><td><code>stack.append(item)</code></td><td><strong>Overflow</strong> if fixed max size reached</td></tr>
            <tr><td><strong>Pop()</strong></td><td>Remove &amp; return TOP element</td><td><code>stack.pop()</code></td><td><strong>Underflow</strong> if <code>len(stack) == 0</code></td></tr>
            <tr><td><strong>Peek() / Top</strong></td><td>Inspect TOP without removing</td><td><code>stack[-1]</code></td><td>Check <code>if stack:</code> first</td></tr>
            <tr><td><strong>isEmpty()</strong></td><td>Check whether stack has 0 items</td><td><code>len(stack) == 0</code></td><td>Returns <code>True</code> / <code>False</code></td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">CBSE Board Pattern — Push & Pop on Filtered Records</span>
          <p>CBSE 3-mark questions commonly provide a dictionary or nested list (e.g., <code>emp = {"E1": 45000, "E2": 62000}</code>) and ask you to write two functions: <code>Push_Emp(stack, emp)</code> pushing names with salary &gt; 50000, and <code>Pop_Emp(stack)</code> popping and printing until empty, printing <code>"Stack Empty"</code> on Underflow.</p>
        </div>

        <h2>3. Infix, Prefix & Postfix Expressions</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Operator Precedence & Associativity</span>
          <p><strong>Highest to Lowest:</strong> <span class="note-formula">( )</span> &gt; <span class="note-formula">^ / **</span> (Right-to-Left) &gt; <span class="note-formula">* , / , // , %</span> (Left-to-Right) &gt; <span class="note-formula">+ , -</span> (Left-to-Right).</p>
          <p><strong>Postfix Advantage:</strong> Eliminates parentheses completely and is evaluated in a single left-to-right scan using one operand stack.</p>
        </div>

        <h2>4. Worked Examples & Step-by-Step Traces</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — CBSE Board Stack Functions (Book Price &gt; 500)</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">BookStack = []
def PushBook(books):          # books = {"Python": 650, "SQL": 420, "AI": 780}
    for title, price in books.items():
        if price &gt; 500:
            BookStack.append(title)

def PopBook():
    while len(BookStack) &gt; 0:
        print(BookStack.pop(), end=" ")
    print("Underflow")        # Output: AI Python Underflow</pre>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Infix to Postfix Conversion: (A + B) * C - D / E</span>
          <p>Scan tokens left-to-right: <code>(A+B)</code> -> <code>AB+</code>; multiply by <code>C</code> -> <code>AB+C*</code>; divide <code>D/E</code> -> <code>DE/</code>; subtract -> <span class="note-formula">AB+C*DE/-</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Postfix Evaluation Trace: 5 6 2 + * 12 4 / -</span>
          <table>
            <thead><tr><th>Token Scanned</th><th>Action Taken</th><th>Operand Stack (Bottom -&gt; Top)</th></tr></thead>
            <tbody>
              <tr><td><code>5, 6, 2</code></td><td>Push operands</td><td><code>[5, 6, 2]</code></td></tr>
              <tr><td><code>+</code></td><td>Pop 2 (right), 6 (left) -&gt; <code>6 + 2 = 8</code>; Push 8</td><td><code>[5, 8]</code></td></tr>
              <tr><td><code>*</code></td><td>Pop 8, 5 -&gt; <code>5 * 8 = 40</code>; Push 40</td><td><code>[40]</code></td></tr>
              <tr><td><code>12, 4</code></td><td>Push operands</td><td><code>[40, 12, 4]</code></td></tr>
              <tr><td><code>/</code></td><td>Pop 4 (right), 12 (left) -&gt; <code>12 / 4 = 3</code>; Push 3</td><td><code>[40, 3]</code></td></tr>
              <tr><td><code>-</code></td><td>Pop 3 (right), 40 (left) -&gt; <code>40 - 3 = 37</code>; Push 37</td><td><code>[37]</code> (Final Result: <strong>37</strong>)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>For non-commutative operators (<code>-</code>, <code>/</code>, <code>**</code>), the <strong>first popped</strong> item is ALWAYS the <strong>right operand (op2)</strong> and the <strong>second popped</strong> item is the <strong>left operand (op1)</strong>! Computing <code>op2 - op1</code> instead of <code>op1 - op2</code> is the #1 Postfix evaluation mistake.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 3 — Stack Operations & Postfix Evaluation Rules Sheet",
          description:
            "Board-ready checklist for Python list stack methods, Underflow guard, and Postfix evaluation operand order.",
          htmlContent: `
            <h2>Stack & Expression Evaluation Checklist</h2>
            <ul>
              <li><strong>LIFO Order:</strong> Push with <code>S.append(x)</code>; Pop with <code>S.pop()</code> (removes last item); Peek with <code>S[-1]</code>.</li>
              <li><strong>Underflow Guard:</strong> Always check <code>if len(S) == 0: print("Underflow")</code> before calling <code>S.pop()</code>.</li>
              <li><strong>Postfix Evaluation:</strong> On operator <code>op</code>, pop <code>B = S.pop()</code> then <code>A = S.pop()</code>, compute <code>A op B</code>, and push result back.</li>
              <li><strong>Infix-to-Postfix:</strong> Operands go straight to output; higher/equal precedence operators on stack are popped before pushing lower precedence ones.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "If elements 10, 20, 30, 40 are pushed sequentially onto an empty stack and two Pop() operations are performed, which element is now at the TOP (Peek)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10" },
            { id: "b", text: "20" },
            { id: "c", text: "30" },
            { id: "d", text: "40" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "After pushing 10, 20, 30, 40 the stack is [10, 20, 30, 40]. Two pops remove 40 and 30, leaving [10, 20] with 20 at the TOP.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Evaluate the Postfix expression: 8 2 3 * + 4 -",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10" },
            { id: "b", text: "26" },
            { id: "c", text: "18" },
            { id: "d", text: "6" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Push 8, 2, 3 -> '*' computes 2*3=6 (stack [8,6]) -> '+' computes 8+6=14 (stack [14]) -> push 4 -> '-' computes 14-4=10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Attempting to execute pop() on an empty stack causes Stack Overflow.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Popping from an empty stack causes Stack Underflow (and Python raises IndexError if unguarded). Overflow occurs when pushing onto a full fixed-size stack.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe Stack implementation and expression notation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In Python, list.append(item) pushes an element to the top in O(1) amortized time" },
            { id: "b", text: "In Postfix evaluation, the first popped operand is the right-hand operand of '-' or '/'" },
            { id: "c", text: "Postfix expressions require parentheses to specify operator precedence" },
            { id: "d", text: "A stack operates on the Last-In, First-Out (LIFO) principle" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, b, and d are true. Postfix (Reverse Polish) notation never needs parentheses because operator order is unambiguous.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the Postfix equivalent of the Infix expression: A + B * C - D?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "AB+C*D-" },
            { id: "b", text: "ABC*+D-" },
            { id: "c", text: "ABC+*D-" },
            { id: "d", text: "AB+CD-*" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "* has higher precedence than + and -: B*C becomes BC*, then A + (BC*) becomes ABC*+, and finally subtracting D gives ABC*+D-.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Database Concepts and Relational Data Model",
      description:
        "File system limitations vs DBMS, Relational terminology (Tuple, Attribute, Degree, Cardinality, Domain), Keys (Primary, Candidate, Alternate, Foreign), and Integrity Constraints.",
      htmlContent: `
        <h2>1. Learning Objectives & Why DBMS Over File Systems?</h2>
        <p>Traditional file systems suffer from <strong>data redundancy</strong> (duplicate files), <strong>data inconsistency</strong> (mismatched updates), <strong>data isolation</strong>, and weak security. A <strong>Relational Database Management System (RDBMS)</strong> such as MySQL organizes data into mathematically structured 2D tables called <strong>Relations</strong>.</p>

        <h2>2. Relational Data Model Terminology</h2>
        <table>
          <thead><tr><th>Formal RDBMS Term</th><th>Informal Name</th><th>Exact Definition &amp; Board Rule</th></tr></thead>
          <tbody>
            <tr><td><strong>Relation</strong></td><td>Table</td><td>Named 2D structure with unique column names and unordered rows</td></tr>
            <tr><td><strong>Tuple</strong></td><td>Row / Record</td><td>One complete horizontal entry representing a single entity instance</td></tr>
            <tr><td><strong>Attribute</strong></td><td>Column / Field</td><td>A named vertical property describing each tuple (e.g., <code>RollNo</code>, <code>Name</code>)</td></tr>
            <tr><td><strong>Domain</strong></td><td>Value Pool</td><td>Set of permissible atomic values an attribute may hold (e.g., 0–100 for marks)</td></tr>
            <tr><td><strong>Degree</strong></td><td>No. of Columns</td><td>Total count of attributes in a relation</td></tr>
            <tr><td><strong>Cardinality</strong></td><td>No. of Rows</td><td>Total count of tuples currently stored in a relation</td></tr>
          </tbody>
        </table>

        <h2>3. Relational Keys & Integrity Constraints</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Four Essential Keys (High-Frequency Board Topic)</span>
          <ul>
            <li><strong>Candidate Key:</strong> Any minimal attribute (or composite set) that <em>uniquely identifies every tuple</em> in a relation (e.g., <code>AdmNo</code>, <code>AadhaarNo</code>, <code>Email</code>).</li>
            <li><strong>Primary Key:</strong> The <strong>single Candidate Key chosen</strong> by the database designer as the primary identifier. Cannot be <code>NULL</code> or duplicate (<strong>Entity Integrity</strong>).</li>
            <li><strong>Alternate Key:</strong> <span class="note-formula">Alternate Keys = Candidate Keys - Primary Key</span>. All remaining candidate keys not picked as Primary Key.</li>
            <li><strong>Foreign Key:</strong> An attribute in a child table referencing the <strong>Primary Key</strong> of a parent table to enforce <strong>Referential Integrity</strong> (values must match an existing parent key or be <code>NULL</code>).</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Domain & Integrity Constraints in RDBMS</span>
          <p><strong>1. NOT NULL:</strong> Forbids missing values. <strong>2. UNIQUE:</strong> Ensures all non-null values are distinct. <strong>3. PRIMARY KEY:</strong> Combines <code>NOT NULL</code> + <code>UNIQUE</code>. <strong>4. DEFAULT:</strong> Supplies fallback value if omitted. <strong>5. CHECK:</strong> Validates logical condition (e.g., <code>CHECK (Age &gt;= 18)</code>).</p>
        </div>

        <h2>4. Worked Examples: Computing Degree, Cardinality & Keys</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Analysing a Relation Schema</span>
          <p>Consider table <strong>EMPLOYEE(EmpID, AadhaarNo, Email, Name, DeptID, Salary)</strong> containing 12 employee records, where <code>DeptID</code> links to <strong>DEPARTMENT(DeptID, DName)</strong>:</p>
          <ul>
            <li><strong>Degree:</strong> 6 (six columns); <strong>Cardinality:</strong> 12 (twelve rows).</li>
            <li><strong>Candidate Keys:</strong> <code>{EmpID}</code>, <code>{AadhaarNo}</code>, <code>{Email}</code> (assuming uniqueness).</li>
            <li><strong>Primary Key:</strong> <code>EmpID</code> (chosen). <strong>Alternate Keys:</strong> <code>AadhaarNo</code>, <code>Email</code>.</li>
            <li><strong>Foreign Key:</strong> <code>DeptID</code> referencing <code>DEPARTMENT(DeptID)</code>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Effect of Cartesian Product on Degree & Cardinality</span>
          <p>If Table <code>R</code> has Degree 4, Cardinality 5 and Table <code>S</code> has Degree 3, Cardinality 6:</p>
          <p><span class="note-formula">Degree(R x S) = 4 + 3 = 7</span> and <span class="note-formula">Cardinality(R x S) = 5 x 6 = 30</span>.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Students frequently swap <strong>Degree</strong> (columns) and <strong>Cardinality</strong> (rows). Trick: <strong>C</strong>ardinality = <strong>C</strong>ount of rows? Wait—better mnemonic: <strong>D</strong>egree has <strong>D</strong>ownward columns, <strong>C</strong>ardinality counts records (tuples)! Also: a table can have <em>multiple</em> Candidate, Alternate, and Foreign keys, but at most <strong>ONE Primary Key</strong>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 4 — Relational Algebra & Keys Formula Sheet",
          description:
            "Summary of Degree/Cardinality rules, Key hierarchy, and Cartesian Product formulas for 1-mark & 2-mark board questions.",
          htmlContent: `
            <h2>RDBMS Terms & Key Formulas</h2>
            <ul>
              <li><strong>Degree</strong> = Number of Attributes (Columns); <strong>Cardinality</strong> = Number of Tuples (Rows).</li>
              <li><strong>Alternate Keys</strong> = All Candidate Keys except the chosen Primary Key.</li>
              <li><strong>Cartesian Product (A x B):</strong> Degree = <code>Deg(A) + Deg(B)</code>; Cardinality = <code>Card(A) * Card(B)</code>.</li>
              <li><strong>Entity Integrity:</strong> Primary Key attribute cannot contain <code>NULL</code>.</li>
              <li><strong>Referential Integrity:</strong> Foreign Key value must exist in referenced Primary Key (or be <code>NULL</code>).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A table STUDENT has 7 columns and 45 rows. After adding 1 new column and deleting 5 rows, what are its new Degree and Cardinality?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Degree = 40, Cardinality = 8" },
            { id: "b", text: "Degree = 8, Cardinality = 40" },
            { id: "c", text: "Degree = 7, Cardinality = 40" },
            { id: "d", text: "Degree = 8, Cardinality = 45" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Degree is the number of columns (7 + 1 = 8) and Cardinality is the number of rows (45 - 5 = 40).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a relation has Candidate Keys {StudID, RegNo, Email} and StudID is chosen as the Primary Key, which attributes form the Alternate Keys?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "StudID only" },
            { id: "b", text: "RegNo and Email" },
            { id: "c", text: "All non-unique columns" },
            { id: "d", text: "Foreign keys from other tables" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Alternate Keys are all Candidate Keys that were not selected as the Primary Key: {RegNo, Email}.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A single relational table can have multiple Foreign Keys, whereas it can have only one Primary Key.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. A table has at most one Primary Key (which may be composite across multiple columns), while it can reference multiple parent tables via multiple Foreign Keys.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Table P has 3 columns and 4 rows; Table Q has 5 columns and 6 rows. Which statements are TRUE about their Cartesian Product (P x Q)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Degree of P x Q is 8" },
            { id: "b", text: "The Cardinality of P x Q is 24" },
            { id: "c", text: "The Degree of P x Q is 15" },
            { id: "d", text: "Every row of P is paired with every row of Q" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "In Cartesian Product, Degree adds (3 + 5 = 8) and Cardinality multiplies (4 * 6 = 24), pairing every tuple of P with every tuple of Q.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which integrity constraint ensures that a Foreign Key column in a child table cannot hold a value absent from the parent table's Primary Key (unless NULL)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Entity Integrity" },
            { id: "b", text: "Domain Integrity" },
            { id: "c", text: "Referential Integrity" },
            { id: "d", text: "Check Integrity" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Referential Integrity maintains consistency between linked tables by requiring Foreign Key values to match an existing Primary Key in the parent table (or be NULL).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Structured Query Language (SQL) — DDL & DML",
      description:
        "SQL DDL (CREATE, ALTER, DROP), data types (CHAR vs VARCHAR), DML (INSERT, SELECT, UPDATE, DELETE), WHERE operators (BETWEEN, IN, LIKE, IS NULL), and ORDER BY.",
      htmlContent: `
        <h2>1. Learning Objectives & DDL vs DML</h2>
        <p><strong>SQL (Structured Query Language)</strong> is the standard language for creating and querying relational databases. Board exams divide SQL commands into <strong>DDL (Data Definition Language)</strong>—which defines table structure—and <strong>DML (Data Manipulation Language)</strong>—which inserts, reads, modifies, and deletes rows.</p>

        <table>
          <thead><tr><th>Category</th><th>Commands</th><th>Key Distinction</th></tr></thead>
          <tbody>
            <tr><td><strong>DDL</strong></td><td><code>CREATE</code>, <code>ALTER</code>, <code>DROP</code></td><td>Modifies schema/structure; <code>DROP TABLE</code> removes data AND structure</td></tr>
            <tr><td><strong>DML</strong></td><td><code>INSERT</code>, <code>SELECT</code>, <code>UPDATE</code>, <code>DELETE</code></td><td>Modifies/reads rows; <code>DELETE FROM T;</code> deletes rows but keeps table structure</td></tr>
          </tbody>
        </table>

        <h2>2. Data Types, Table Creation & Schema Modification</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">CHAR(n) vs VARCHAR(n) & Core DDL Syntax</span>
          <ul>
            <li><strong>CHAR(n):</strong> Fixed-length string; pads unused spaces up to <code>n</code> characters (faster for fixed codes like <code>State CHAR(2)</code>).</li>
            <li><strong>VARCHAR(n):</strong> Variable-length string; stores only actual characters up to <code>n</code> (saves space for names/addresses).</li>
            <li><strong>ALTER TABLE:</strong> Add column: <span class="note-formula">ALTER TABLE Emp ADD Bonus INT DEFAULT 0;</span> | Modify type/size: <span class="note-formula">ALTER TABLE Emp MODIFY Name VARCHAR(50);</span> | Drop column: <span class="note-formula">ALTER TABLE Emp DROP COLUMN Bonus;</span></li>
          </ul>
        </div>

        <h2>3. Querying & Filtering Rows (SELECT, WHERE, LIKE, ORDER BY)</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Essential SQL Operators & Pattern Matching</span>
          <ul>
            <li><strong>DISTINCT:</strong> Eliminates duplicate values: <code>SELECT DISTINCT Dept FROM Emp;</code></li>
            <li><strong>BETWEEN a AND b:</strong> <strong>Inclusive</strong> of both endpoints (<code>Salary BETWEEN 30000 AND 50000</code> means <code>&gt;= 30000 AND &lt;= 50000</code>).</li>
            <li><strong>IN (v1, v2, ...):</strong> Matches any value in a list: <code>WHERE City IN ('Delhi', 'Pune')</code>.</li>
            <li><strong>LIKE Wildcards:</strong> <code>%</code> matches <strong>zero or more</strong> characters; <code>_</code> (underscore) matches <strong>exactly one</strong> character. Example: <code>Name LIKE 'A___'</code> matches 4-letter names starting with A.</li>
            <li><strong>IS NULL / IS NOT NULL:</strong> Never write <code>= NULL</code>! Always write <code>WHERE Bonus IS NULL</code>.</li>
            <li><strong>ORDER BY:</strong> Sorts output (default <code>ASC</code>; use <code>DESC</code> for descending).</li>
          </ul>
        </div>

        <h2>4. Worked SQL Examples (CBSE 4-Mark Format)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — CREATE TABLE with Constraints</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">CREATE TABLE STUDENT (
    RollNo INT PRIMARY KEY,
    SName  VARCHAR(30) NOT NULL,
    Stream CHAR(10) DEFAULT 'Science',
    Marks  DECIMAL(5,2) CHECK (Marks &gt;= 0 AND Marks &lt;= 100)
);</pre>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Filtering, Sorting & Updating</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">-- 1. Students scoring 80..95 whose name contains 'an', highest first:
SELECT SName, Marks FROM STUDENT
WHERE Marks BETWEEN 80 AND 95 AND SName LIKE '%an%'
ORDER BY Marks DESC;

-- 2. Give 5 grace marks to students with NULL Stream? Or update specific rows:
UPDATE STUDENT SET Marks = Marks + 5 WHERE Stream = 'Commerce' AND Marks &lt; 40;
DELETE FROM STUDENT WHERE Marks IS NULL;</pre>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Do NOT confuse <strong>UPDATE</strong> (DML: modifies row values, e.g., <code>UPDATE Emp SET Sal = Sal*1.1;</code>) with <strong>ALTER</strong> (DDL: modifies column structure, e.g., <code>ALTER TABLE Emp ADD Phone CHAR(10);</code>). Similarly, <strong>DELETE</strong> removes rows while <strong>DROP</strong> destroys the entire table schema!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 5 — SQL DDL & DML Command Syntax Cheat Sheet",
          description:
            "Rapid comparison of ALTER vs UPDATE, DELETE vs DROP, CHAR vs VARCHAR, and LIKE/BETWEEN/NULL rules.",
          htmlContent: `
            <h2>SQL DDL & DML Rapid Reference</h2>
            <table>
              <thead><tr><th>Pair Often Confused</th><th>Command 1 (Purpose)</th><th>Command 2 (Purpose)</th></tr></thead>
              <tbody>
                <tr><td><strong>ALTER vs UPDATE</strong></td><td><code>ALTER TABLE</code> (DDL: add/modify/drop columns)</td><td><code>UPDATE table SET</code> (DML: change data inside rows)</td></tr>
                <tr><td><strong>DROP vs DELETE</strong></td><td><code>DROP TABLE</code> (DDL: deletes table + rows permanently)</td><td><code>DELETE FROM</code> (DML: removes rows, keeps empty table)</td></tr>
                <tr><td><strong>CHAR vs VARCHAR</strong></td><td><code>CHAR(n)</code>: fixed-width padded spaces</td><td><code>VARCHAR(n)</code>: variable-width, stores exact length</td></tr>
                <tr><td><strong>% vs _ (LIKE)</strong></td><td><code>%</code>: 0, 1, or many characters</td><td><code>_</code>: strictly 1 character</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which SQL command is used to increase the Salary of all 'IT' department employees by 10%?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ALTER TABLE Emp SET Salary = Salary * 1.1 WHERE Dept = 'IT';" },
            { id: "b", text: "UPDATE Emp SET Salary = Salary * 1.1 WHERE Dept = 'IT';" },
            { id: "c", text: "MODIFY Emp SET Salary = Salary * 1.1 WHERE Dept = 'IT';" },
            { id: "d", text: "INSERT INTO Emp Salary = Salary * 1.1 WHERE Dept = 'IT';" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Updating existing row data is a DML operation performed using UPDATE <table_name> SET <col>=<expr> WHERE <condition>.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pattern with the LIKE operator matches every 5-character city name that starts with 'K' and ends with 'a'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "LIKE 'K%a'" },
            { id: "b", text: "LIKE 'K___a'" },
            { id: "c", text: "LIKE 'K____a'" },
            { id: "d", text: "LIKE 'K?a'" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Each underscore (_) matches exactly one character. 'K' + 3 underscores + 'a' totals 5 characters (e.g., 'Kota ' or 'Kalka').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In SQL, the condition 'WHERE Bonus = NULL' correctly returns all rows where Bonus has no value.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. NULL represents an unknown value, so '=' comparisons with NULL yield UNKNOWN (never true). You must use 'WHERE Bonus IS NULL'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding SQL DDL and DML commands?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "BETWEEN 100 AND 200 includes both 100 and 200 in the result" },
            { id: "b", text: "DELETE FROM Orders; removes all rows while preserving the Orders table definition" },
            { id: "c", text: "ALTER TABLE Student ADD Email VARCHAR(60); adds a new column to Student" },
            { id: "d", text: "ORDER BY Price sorts rows in descending order by default" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "ORDER BY sorts in ascending (ASC) order by default; you must explicitly write ORDER BY Price DESC for descending order.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the key difference between CHAR(20) and VARCHAR(20) when storing the string 'Delhi' (5 characters)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "CHAR(20) reserves space for 20 characters (padded), whereas VARCHAR(20) uses space for only 5 characters (plus length overhead)" },
            { id: "b", text: "VARCHAR(20) cannot store letters, only digits" },
            { id: "c", text: "CHAR(20) automatically converts strings to uppercase" },
            { id: "d", text: "There is no storage difference between CHAR and VARCHAR" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "CHAR is fixed-length (pads trailing spaces to 20), whereas VARCHAR is variable-length (stores only the 5 characters entered).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "SQL Aggregate Functions, Joins & Python-SQL Connectivity",
      description:
        "COUNT(*)/COUNT(col)/SUM/AVG/MIN/MAX, NULL behavior, GROUP BY & HAVING vs WHERE, Equi-Join vs Natural Join, and Python mysql.connector API.",
      htmlContent: `
        <h2>1. Learning Objectives & Aggregate Functions</h2>
        <p>Aggregate (multiple-row) functions summarize groups of rows into a single value. Understanding how they handle <code>NULL</code> values and interact with <code>GROUP BY</code> and <code>HAVING</code> is essential for 4-mark SQL output questions.</p>

        <table>
          <thead><tr><th>Function</th><th>Purpose</th><th>Behavior with NULLs</th></tr></thead>
          <tbody>
            <tr><td><code>COUNT(*)</code></td><td>Total rows in table/group</td><td><strong>Counts ALL rows</strong>, even if every column is NULL</td></tr>
            <tr><td><code>COUNT(col)</code></td><td>Non-null entries in <code>col</code></td><td><strong>Ignores NULLs</strong></td></tr>
            <tr><td><code>SUM(col)</code> / <code>AVG(col)</code></td><td>Total / Average of numeric values</td><td><strong>Ignores NULLs</strong> (AVG divides by non-null count!)</td></tr>
            <tr><td><code>MIN(col)</code> / <code>MAX(col)</code></td><td>Smallest / Largest value</td><td>Works on numbers, dates, and strings; ignores NULLs</td></tr>
          </tbody>
        </table>

        <h2>2. GROUP BY, HAVING & Table Joins</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">WHERE vs HAVING & Join Types</span>
          <ul>
            <li><strong>Clause Order:</strong> <span class="note-formula">SELECT -&gt; FROM -&gt; WHERE -&gt; GROUP BY -&gt; HAVING -&gt; ORDER BY</span>.</li>
            <li><strong>WHERE vs HAVING:</strong> <code>WHERE</code> filters <em>individual rows</em> BEFORE grouping (cannot use aggregates); <code>HAVING</code> filters <em>groups</em> AFTER <code>GROUP BY</code> (uses aggregates like <code>HAVING COUNT(*) &gt; 2</code>).</li>
            <li><strong>Equi-Join:</strong> Joins tables on equality condition (<code>WHERE E.DeptID = D.DeptID</code>); retains <strong>both</strong> join columns in output.</li>
            <li><strong>Natural Join:</strong> Automatically joins on identically named columns (<code>SELECT * FROM E NATURAL JOIN D;</code>) and keeps only <strong>one</strong> copy of the common column.</li>
          </ul>
        </div>

        <h2>3. Python–MySQL Connectivity (mysql.connector)</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">6-Step Python-SQL Workflow</span>
          <ol>
            <li><code>import mysql.connector as mc</code></li>
            <li><code>con = mc.connect(host="localhost", user="root", password="pwd", database="school")</code></li>
            <li><code>cur = con.cursor()</code></li>
            <li><code>cur.execute("SELECT * FROM Student WHERE Marks &gt;= %s", (80,))</code></li>
            <li>Retrieve results: <code>cur.fetchall()</code> (list of tuples), <code>cur.fetchone()</code> (single tuple or <code>None</code>), <code>cur.fetchmany(n)</code>, and <code>cur.rowcount</code>.</li>
            <li>For DML (<code>INSERT/UPDATE/DELETE</code>), call <span class="note-formula">con.commit()</span> before <code>con.close()</code>!</li>
          </ol>
        </div>

        <h2>4. Worked Examples: SQL Aggregates, Joins & Python Code</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — NULL Trap in AVG() and COUNT()</span>
          <p>Suppose table <code>EMP</code> has 4 rows with <code>Bonus</code> values: <code>[1000, NULL, 2000, NULL]</code>.</p>
          <ul>
            <li><code>SELECT COUNT(*), COUNT(Bonus), SUM(Bonus), AVG(Bonus) FROM EMP;</code></li>
            <li><strong>Result:</strong> <code>COUNT(*) = 4</code>, <code>COUNT(Bonus) = 2</code>, <code>SUM(Bonus) = 3000</code>, <code>AVG(Bonus) = 3000 / 2 = 1500</code> (NOT 3000/4 = 750!).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — GROUP BY + HAVING + Equi-Join</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">SELECT D.DName, COUNT(*) AS TotalEmp, MAX(E.Salary)
FROM EMP E, DEPT D
WHERE E.DeptID = D.DeptID
GROUP BY D.DName
HAVING COUNT(*) &gt;= 3;</pre>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>In Python-MySQL code, forgetting <span class="note-formula">con.commit()</span> after <code>INSERT/UPDATE/DELETE</code> leaves changes uncommitted (lost when connection closes). Also remember: in <code>SELECT Dept, SUM(Salary) FROM EMP GROUP BY Dept</code>, every non-aggregated column in <code>SELECT</code> MUST appear in <code>GROUP BY</code>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 6 — SQL Aggregates, Joins & mysql.connector Quick Sheet",
          description:
            "Summary of SQL clause execution order, COUNT(*) vs COUNT(col), Equi vs Natural Join, and cursor methods.",
          htmlContent: `
            <h2>Aggregates, Joins & Cursor API Summary</h2>
            <ul>
              <li><strong>AVG(col)</strong> divides <code>SUM(col)</code> by <code>COUNT(col)</code> (non-NULL rows only).</li>
              <li><strong>Equi-Join:</strong> <code>WHERE A.id = B.id</code> (shows duplicate <code>id</code> columns); <strong>Natural Join:</strong> <code>A NATURAL JOIN B</code> (shows common column once).</li>
              <li><strong>Cursor Methods:</strong> <code>fetchone()</code> -> 1 tuple or <code>None</code>; <code>fetchmany(k)</code> -> list of up to <code>k</code> tuples; <code>fetchall()</code> -> list of all remaining tuples.</li>
              <li><strong>con.commit():</strong> Required after <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>; NOT needed for <code>SELECT</code>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A table SALES has 5 rows with Discount values: (100, NULL, 200, NULL, 300). What does SELECT COUNT(*), AVG(Discount) FROM SALES; return?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 and 120" },
            { id: "b", text: "3 and 200" },
            { id: "c", text: "5 and 200" },
            { id: "d", text: "5 and NULL" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "COUNT(*) counts all 5 rows including NULLs (= 5). AVG(Discount) ignores NULLs and computes (100 + 200 + 300) / 3 = 200.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which SQL clause is specifically used to filter groups created by GROUP BY based on an aggregate condition such as SUM(Marks) > 250?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "WHERE" },
            { id: "b", text: "HAVING" },
            { id: "c", text: "ORDER BY" },
            { id: "d", text: "DISTINCT" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "WHERE filters individual rows before grouping and cannot contain aggregate functions; HAVING filters aggregated groups after GROUP BY.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In Python's mysql.connector, calling con.commit() is required after executing an INSERT or UPDATE query to persist changes in the MySQL database.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. MySQL connector disables autocommit by default, so DML changes (INSERT/UPDATE/DELETE) are rolled back on disconnect unless con.commit() is called.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding Joins and mysql.connector cursor methods?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Natural Join eliminates duplicate copies of identically named joining columns in the result" },
            { id: "b", text: "cur.fetchall() returns a list of tuples representing all remaining rows of the query result" },
            { id: "c", text: "cur.fetchone() returns None when no more rows remain to be fetched" },
            { id: "d", text: "Equi-join automatically deletes rows from the parent table" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Natural join merges common columns, fetchall() returns a list of tuples, and fetchone() returns None at EOF. Joins are read-only SELECT operations and never delete rows.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Python-MySQL connectivity, which attribute of the cursor object returns the number of rows retrieved or affected by the last execute() call?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "cur.length" },
            { id: "b", text: "cur.rowcount" },
            { id: "c", text: "cur.count()" },
            { id: "d", text: "con.rows" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "cursor.rowcount is an integer attribute giving the count of rows affected by DML or fetched by SELECT.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Computer Networks — Topologies, Devices & Media",
      description:
        "ARPANET & Internet evolution, Switching (Circuit vs Packet), PAN/LAN/MAN/WAN, Topologies (Bus, Star, Tree, Mesh), Transmission Media, and Network Devices.",
      htmlContent: `
        <h2>1. Learning Objectives & Evolution of Networking</h2>
        <p>Computer networking began in <strong>1969 with ARPANET</strong> (Advanced Research Projects Agency Network), followed by <strong>NSFNET (1980s)</strong> and the modern public <strong>Internet (TCP/IP)</strong>. Networks transfer data using either <strong>Circuit Switching</strong> (dedicated physical path before data flows, e.g., PSTN voice calls) or <strong>Packet Switching</strong> (data split into independent packets routed dynamically—used by the Internet).</p>

        <h2>2. Network Types & Topologies</h2>
        <table>
          <thead><tr><th>Type / Topology</th><th>Coverage / Structure</th><th>Advantages &amp; Limitations</th></tr></thead>
          <tbody>
            <tr><td><strong>PAN / LAN</strong></td><td>Up to 10 m (Bluetooth) / Up to 1–2 km (Building/Campus)</td><td>High speed, low error rate, privately owned</td></tr>
            <tr><td><strong>MAN / WAN</strong></td><td>City (up to 50 km, Cable TV) / Global (Internet)</td><td>Connects multiple LANs across cities/continents</td></tr>
            <tr><td><strong>Bus Topology</strong></td><td>Single backbone coaxial cable with terminators</td><td>Low cable cost; entire network fails if backbone breaks</td></tr>
            <tr><td><strong>Star Topology</strong></td><td>All nodes connect to a central <strong>Hub/Switch</strong></td><td>Easy fault isolation &amp; expansion; central device is single point of failure</td></tr>
            <tr><td><strong>Tree / Mesh</strong></td><td>Hierarchical star-bus / Every node linked to every other</td><td>Tree suits multi-building campuses; Mesh offers highest fault tolerance at high cable cost</td></tr>
          </tbody>
        </table>

        <h2>3. Guided vs Unguided Transmission Media</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Transmission Media Comparison (Key for 5-Mark Case Studies)</span>
          <ul>
            <li><strong>Twisted Pair (Cat5e/Cat6):</strong> Inexpensive copper pairs; used in LANs up to <strong>100 m</strong>.</li>
            <li><strong>Coaxial Cable:</strong> Better shielding than twisted pair; used in cable TV &amp; bus networks.</li>
            <li><strong>Optical Fibre:</strong> Carries light pulses via <strong>Total Internal Reflection</strong>; highest bandwidth, longest distance without repeaters, completely <strong>immune to electromagnetic interference (EMI)</strong>.</li>
            <li><strong>Unguided (Wireless):</strong> <strong>Radio Waves</strong> (omnidirectional, penetrates walls—Wi-Fi/FM), <strong>Microwaves</strong> (line-of-sight towers, high speed), <strong>Infrared</strong> (short range, cannot pass walls—TV remote), <strong>Satellite</strong> (links remote/hilly regions where laying cables is impossible).</li>
          </ul>
        </div>

        <h2>4. Network Devices & Their Exact Roles</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Hub vs Switch vs Repeater vs Router vs Gateway</span>
          <ul>
            <li><strong>Modem:</strong> Modulator–Demodulator; converts digital signals to analog for telephone lines and vice versa.</li>
            <li><strong>Ethernet Card (NIC) &amp; RJ45:</strong> NIC provides a unique 48-bit physical <strong>MAC address</strong>; RJ45 is the 8-pin connector on UTP Ethernet cables.</li>
            <li><strong>Repeater:</strong> Regenerates (amplifies) attenuated signals when cable length exceeds ~<strong>70–100 metres</strong>.</li>
            <li><strong>Hub vs Switch:</strong> A <strong>Hub</strong> broadcasts incoming frames to ALL ports (collisions, slow); a <strong>Switch</strong> is an intelligent device that reads the destination MAC address and sends data <em>only to the target port</em>.</li>
            <li><strong>Router &amp; Gateway:</strong> A <strong>Router</strong> forwards IP packets between different networks using routing tables; a <strong>Gateway</strong> connects two <em>dissimilar networks</em> using different protocols.</li>
          </ul>
        </div>

        <h2>5. Worked Case-Study Decisions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example — Selecting Devices & Media for a Campus</span>
          <p>A school campus has Admin (80 PCs, 120 m from Library), Library (25 PCs), and Science Block (40 PCs, 60 m from Admin):</p>
          <ul>
            <li><strong>Server Block:</strong> Admin (maximum 80 computers — 80-20 traffic rule).</li>
            <li><strong>Device inside every block:</strong> <strong>Switch</strong> (connects PCs cleanly without broadcast collisions).</li>
            <li><strong>Repeater needed?</strong> Yes, between Admin and Library (120 m &gt; 100 m limit for Cat6 UTP); NO repeater needed for 60 m.</li>
            <li><strong>High-speed campus backbone:</strong> Optical Fibre cable; for hilly remote branch 40 km away: Radio Wave / Satellite link.</li>
          </ul>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Always differentiate <strong>Switch</strong> (connects devices within a LAN using MAC addresses) from <strong>Router</strong> (connects LAN to WAN/Internet using IP addresses) and <strong>Repeater</strong> (regenerates weak signal over distance). Never write "Hub" when the question asks for an <em>intelligent</em> device to connect computers inside a building!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 7 — Network Topologies, Media & Devices Revision Table",
          description:
            "Compact board lookup chart for switching methods, cable distance/EMI rules, and device functions.",
          htmlContent: `
            <h2>Networking Hardware & Media Cheat Sheet</h2>
            <table>
              <thead><tr><th>Device / Medium</th><th>Layer / Scope</th><th>One-Line CBSE Exam Function</th></tr></thead>
              <tbody>
                <tr><td><strong>Switch</strong></td><td>Inside a LAN</td><td>Intelligently forwards frames to specific destination MAC port</td></tr>
                <tr><td><strong>Hub</strong></td><td>Inside a LAN</td><td>Broadcasts incoming signal to all connected ports</td></tr>
                <tr><td><strong>Repeater</strong></td><td>Long cable (&gt;70–100m)</td><td>Regenerates attenuated signals to restore strength</td></tr>
                <tr><td><strong>Router</strong></td><td>LAN to WAN</td><td>Routes IP packets across networks along optimal paths</td></tr>
                <tr><td><strong>Gateway</strong></td><td>Network entry/exit</td><td>Translates between dissimilar networks/protocol stacks</td></tr>
                <tr><td><strong>Optical Fibre</strong></td><td>High-speed backbone</td><td>Transmits light pulses; EMI-immune, highest bandwidth</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which networking device inspects the destination MAC address of an incoming frame and forwards it only to the specific intended port rather than broadcasting to all ports?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hub" },
            { id: "b", text: "Repeater" },
            { id: "c", text: "Switch" },
            { id: "d", text: "Modem" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Unlike a passive/broadcast Hub, a Switch maintains a MAC address table and performs intelligent unicast forwarding to the target port.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which wired transmission medium carries data as light pulses, supports the highest bandwidth, and is completely immune to electromagnetic interference (EMI)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shielded Twisted Pair (STP)" },
            { id: "b", text: "Coaxial Cable" },
            { id: "c", text: "Optical Fibre Cable" },
            { id: "d", text: "Cat5e Unshielded Twisted Pair" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Optical fibre transmits laser/LED light via total internal reflection through glass/plastic strands, making it immune to electrical noise and EMI.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Packet switching establishes a dedicated, continuous physical path between sender and receiver for the entire duration of communication.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. That describes Circuit Switching (e.g., traditional telephone network). Packet switching breaks data into packets that travel independently across shared links.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are TRUE about Network Topologies and Devices?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A Repeater is installed when Ethernet cable distance exceeds roughly 70–100 metres to prevent signal attenuation" },
            { id: "b", text: "A Gateway connects two dissimilar networks operating under different protocols" },
            { id: "c", text: "In Star topology, failure of one node cable disables every other computer on the network" },
            { id: "d", text: "Infrared waves are line-of-sight and cannot penetrate solid walls" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "In Star topology, a single node cable failure affects only that node (not the whole network, unlike Bus backbone failure). Statements a, b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which type of network covers a single building or campus up to roughly 1–2 km, such as a school computer lab and office interconnected by Ethernet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "PAN (Personal Area Network)" },
            { id: "b", text: "LAN (Local Area Network)" },
            { id: "c", text: "MAN (Metropolitan Area Network)" },
            { id: "d", text: "WAN (Wide Area Network)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A LAN spans a room, building, or compact campus; PAN is <10m, MAN covers a city, and WAN spans countries/continents.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Network Protocols, Web Services & Cyber Security",
      description:
        "Bandwidth & DTR, TCP/IP, HTTP/HTTPS, FTP, SMTP, POP3, VoIP, DNS, HTML vs XML, Web Hosting, Malware, Phishing, Cookies, Firewall, and IT Act 2000.",
      htmlContent: `
        <h2>1. Learning Objectives & Data Communication Concepts</h2>
        <p>Every online action—from loading a web page to sending email—relies on standardized <strong>protocols</strong> (rules governing format, timing, and error handling). Signal capacity is measured by <strong>Bandwidth</strong> (frequency range in <strong>Hz / kHz / MHz</strong>) and <strong>Data Transfer Rate (DTR)</strong> (bits per second: <strong>bps, Kbps, Mbps, Gbps</strong>).</p>

        <h2>2. Essential Network Protocols</h2>
        <table>
          <thead><tr><th>Protocol</th><th>Full Form</th><th>Primary Function</th></tr></thead>
          <tbody>
            <tr><td><strong>TCP/IP</strong></td><td>Transmission Control / Internet Protocol</td><td>Splits data into packets, numbers &amp; reassembles reliably (TCP); routes via IP addresses (IP)</td></tr>
            <tr><td><strong>HTTP / HTTPS</strong></td><td>HyperText Transfer Protocol (Secure)</td><td>Fetches web pages; <strong>HTTPS</strong> adds TLS/SSL encryption for banking/logins</td></tr>
            <tr><td><strong>FTP</strong></td><td>File Transfer Protocol</td><td>Uploads and downloads files between client and remote server</td></tr>
            <tr><td><strong>SMTP</strong></td><td>Simple Mail Transfer Protocol</td><td><strong>Sends/pushes</strong> outgoing email from client to mail server and between servers</td></tr>
            <tr><td><strong>POP3 / IMAP</strong></td><td>Post Office Protocol v3 / Internet Message Access</td><td><strong>Retrieves</strong> incoming mail (POP3 downloads &amp; often deletes; IMAP syncs across devices)</td></tr>
            <tr><td><strong>VoIP / Telnet</strong></td><td>Voice over IP / Teletype Network</td><td>Voice calls over Internet (Zoom/WhatsApp) / Remote text-based login (SSH is secure)</td></tr>
          </tbody>
        </table>

        <h2>3. Web Services, DNS & HTML vs XML</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">World Wide Web Architecture</span>
          <ul>
            <li><strong>DNS (Domain Name System):</strong> Translates human-friendly domain names (e.g., <code>cbse.gov.in</code>) into numeric <strong>IP addresses</strong> (Domain Name Resolution).</li>
            <li><strong>URL:</strong> Uniform Resource Locator (e.g., <code>https://example.com/notes/cs.pdf</code>).</li>
            <li><strong>HTML vs XML:</strong> <strong>HTML</strong> uses predefined tags to <em>display/format</em> web pages; <strong>XML</strong> (eXtensible Markup Language) uses user-defined tags to <em>store and transport structured data</em> cleanly across platforms.</li>
            <li><strong>Web Hosting:</strong> Service providing server space and connectivity to publish websites on the Internet (Shared, VPS, Dedicated, Cloud).</li>
          </ul>
        </div>

        <h2>4. Cyber Security, Malware & Legal Safeguards</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Threats & Defenses</span>
          <ul>
            <li><strong>Malware:</strong> <strong>Virus</strong> (needs host file/human trigger), <strong>Worm</strong> (self-replicates across networks autonomously), <strong>Trojan Horse</strong> (disguised as legitimate app), <strong>Ransomware</strong> (encrypts files &amp; demands payment), <strong>Spyware/Adware</strong> (tracks activity/displays ads).</li>
            <li><strong>Phishing &amp; Eavesdropping:</strong> Fraudulent lookalike emails/sites stealing credentials (Phishing); unauthorized interception of live network traffic (Snooping/Eavesdropping).</li>
            <li><strong>Cookies &amp; Firewall:</strong> <strong>Cookies</strong> are small text files stored by a browser to remember sessions/preferences. A <strong>Firewall</strong> (hardware/software) monitors and filters incoming/outgoing traffic per security rules.</li>
            <li><strong>IT Act 2000 &amp; IPR:</strong> India's legal framework recognizing digital signatures and penalizing hacking, identity theft, and cybercrime; IPR covers Copyright, Patent, and Trademark.</li>
          </ul>
        </div>

        <h2>5. Worked Protocol & Security Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example — Matching Real-World Actions to Protocols</span>
          <ul>
            <li><strong>Uploading a 200 MB project archive to a college server:</strong> <span class="note-formula">FTP</span></li>
            <li><strong>Sending an email from Gmail web/app to a recipient's server:</strong> <span class="note-formula">SMTP</span></li>
            <li><strong>Making an audio-video call over the school broadband:</strong> <span class="note-formula">VoIP</span></li>
            <li><strong>Checking whether a shopping site encrypts credit card checkout:</strong> Look for <span class="note-formula">HTTPS</span></li>
          </ul>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Never confuse <strong>SMTP</strong> (outgoing mail push) with <strong>POP3/IMAP</strong> (incoming mail pull). Also distinguish <strong>Virus</strong> (attaches to a host file) from <strong>Worm</strong> (standalone program that self-replicates over networks consuming bandwidth).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 8 — Protocols, Web Technologies & Cyber Security Sheet",
          description:
            "Full forms and core differences for all CBSE networking protocols, HTML vs XML, and malware types.",
          htmlContent: `
            <h2>Protocols & Security Quick Reference</h2>
            <ul>
              <li><strong>Mail Protocols:</strong> <code>SMTP</code> = Send mail; <code>POP3</code> / <code>IMAP</code> = Receive mail.</li>
              <li><strong>Web &amp; Files:</strong> <code>HTTP</code> / <code>HTTPS</code> (Web pages), <code>FTP</code> (File transfer), <code>VoIP</code> (Internet calls), <code>DNS</code> (Domain -&gt; IP resolution).</li>
              <li><strong>HTML vs XML:</strong> HTML = Fixed tags, presentation/display; XML = Custom tags, data transport/storage, case-sensitive.</li>
              <li><strong>Malware Trio:</strong> Virus (needs host), Worm (self-replicates via network), Trojan (disguised useful software).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which protocol is specifically responsible for sending (pushing) outgoing emails from a client to a mail server and between mail servers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "POP3" },
            { id: "b", text: "SMTP" },
            { id: "c", text: "FTP" },
            { id: "d", text: "VoIP" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "SMTP (Simple Mail Transfer Protocol) handles outgoing email transmission, while POP3 and IMAP retrieve incoming messages.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the primary role of DNS (Domain Name System) on the Internet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Encrypting credit card numbers during online checkout" },
            { id: "b", text: "Translating human-readable domain names into numeric IP addresses" },
            { id: "c", text: "Blocking unauthorized incoming network packets" },
            { id: "d", text: "Compressing multimedia video streams" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "DNS acts as the Internet's directory, resolving domain names such as ncert.nic.in into their corresponding IP addresses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Unlike HTML, XML allows users to define custom tags and is designed primarily to store and transport structured data rather than style web pages.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. HTML uses predefined presentation tags (<p>, <h1>, <table>), whereas XML (eXtensible Markup Language) is tag-extensible and platform-independent for data exchange.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding Cyber Security threats and safeguards?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A Worm is standalone malware that self-replicates across networks without needing a host program" },
            { id: "b", text: "Phishing uses deceptive emails or lookalike websites to trick users into revealing passwords or bank details" },
            { id: "c", text: "A Firewall filters incoming and outgoing network traffic based on predefined security rules" },
            { id: "d", text: "Cookies are malicious hardware devices installed inside routers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Cookies are small text files stored on the user's browser by websites to preserve session/login preferences—not malicious hardware.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which protocol enables real-time voice and multimedia telephone calls over broadband IP networks?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Telnet" },
            { id: "b", text: "VoIP" },
            { id: "c", text: "IMAP" },
            { id: "d", text: "PPP" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "VoIP (Voice over Internet Protocol) packetizes voice audio for real-time transmission over IP networks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "CBSE Board Exam Tracing, SQL Output & Practical Guide",
      description:
        "Complete 5-mark Networking Case-Study decision rules, SQL output & query-writing drills, Python random/slicing/file/stack code tracing, and Practical Exam blueprint.",
      htmlContent: `
        <h2>1. Learning Objectives & Board Paper Blueprint</h2>
        <p>The CBSE Class 12 Computer Science (083) theory exam (70 marks) rewards structured, exact answers on three high-weightage patterns: the <strong>5-mark Networking Case Study</strong>, <strong>SQL Output &amp; Query Tracing</strong>, and <strong>Python File/Stack &amp; Random-Module Output Tracing</strong>.</p>

        <h2>2. The 5-Mark Networking Case-Study Formula</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Guaranteed Rules for Full Marks</span>
          <ol>
            <li><strong>Q(i) Best Block for Server:</strong> Pick the block with the <strong>maximum number of computers</strong> (reduces network traffic over long inter-building links).</li>
            <li><strong>Q(ii) Cable Layout:</strong> Draw a <strong>Star topology</strong> radiating from the Server block to all others using the <em>shortest total cable distance</em> (usually minimum spanning paths).</li>
            <li><strong>Q(iii) Device in Every Block:</strong> Write <strong>Switch</strong> (to interconnect computers within each block).</li>
            <li><strong>Q(iv) Repeater / Internet / Firewall:</strong> Suggest a <strong>Repeater</strong> on any link exceeding <strong>70–100 m</strong>; suggest <strong>Modem/Router</strong> for Internet connectivity and <strong>Firewall</strong> for security.</li>
            <li><strong>Q(v) Media for Hilly / Overseas Link:</strong> For remote hilly areas (&gt;few km) -&gt; <strong>Radio Waves</strong> or <strong>Satellite</strong>; for high-speed campus WAN/LAN backbone -&gt; <strong>Optical Fibre</strong>; for 300 m line-of-sight -&gt; <strong>Microwave/Laser/Optical Fibre</strong>.</li>
          </ol>
        </div>

        <h2>3. Worked 5-Mark Networking Case Study</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Apex Tech Campus (4 Blocks)</span>
          <p>Blocks &amp; PCs: <strong>HR (15)</strong>, <strong>Dev (110)</strong>, <strong>Finance (30)</strong>, <strong>Training (25)</strong>. Distances: Dev–HR = 50 m, Dev–Finance = 120 m, Dev–Training = 80 m, HR–Finance = 160 m.</p>
          <ul>
            <li><strong>Server Placement:</strong> <strong>Dev</strong> (110 PCs — highest count).</li>
            <li><strong>Layout:</strong> Star centred at Dev: <code>Dev—HR (50m)</code>, <code>Dev—Training (80m)</code>, <code>Dev—Finance (120m)</code> (Total = 250 m).</li>
            <li><strong>Device per block:</strong> <strong>Switch</strong> in HR, Dev, Finance, Training.</li>
            <li><strong>Repeater needed:</strong> On <strong>Dev–Finance (120 m)</strong> link (exceeds 100 m Cat6 limit).</li>
            <li><strong>Link to Head Office 1,200 km away:</strong> <strong>WAN / Satellite or Leased Line (Optical Fibre)</strong> via Router.</li>
          </ul>
        </div>

        <h2>4. Worked SQL Output & Python Tracing Drills</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Tracing Python random.randint() Bounds</span>
          <pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.88em;line-height:1.45;">import random
AR = [20, 30, 40, 50, 60, 70]
FROM = random.randint(1, 3)   # Inclusive: {1, 2, 3}
TO   = random.randint(2, 4)   # Inclusive: {2, 3, 4}
for K in range(FROM, TO + 1):
    print(AR[K], end="#")</pre>
          <p><strong>Key Rule:</strong> <code>randint(a, b)</code> includes <em>both</em> <code>a</code> and <code>b</code>! Minimum output occurs when <code>FROM=3, TO=2</code> (empty loop); maximum valid span is indices <code>1..4</code> -&gt; <code>30#40#50#60#</code>. Notice <code>20</code> (index 0) and <code>70</code> (index 5) can NEVER print!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — 30-Mark CBSE Practical Exam Breakdown</span>
          <table>
            <thead><tr><th>Component</th><th>Marks</th><th>Must-Know Focus</th></tr></thead>
            <tbody>
              <tr><td><strong>Lab Test (Python + SQL)</strong></td><td>8 + 4 = 12</td><td>Text/Binary/CSV or Stack in Python (8); 4 SQL queries on 1–2 tables (4)</td></tr>
              <tr><td><strong>Report File + Project</strong></td><td>7 + 8 = 15</td><td>15 Python programs, 5 SQL sets, 2 Python-MySQL programs + Working Project</td></tr>
              <tr><td><strong>Viva Voce</strong></td><td>3</td><td>Explain <code>newline=""</code>, <code>pickle</code>, <code>commit()</code>, Stack Underflow, Primary vs Foreign Key</td></tr>
            </tbody>
          </table>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>In <code>random.randrange(1, 4)</code>, the upper bound <code>4</code> is <strong>excluded</strong> (<code>{1, 2, 3}</code>), whereas in <code>random.randint(1, 3)</code>, <code>3</code> is <strong>included</strong> (<code>{1, 2, 3}</code>). Mixing these two up costs easy 2-mark tracing questions!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 9 — Last-Minute CBSE 083 Board Exam Survival Checklist",
          description:
            "Compact verification list for Networking 5-marker, random.randint vs randrange, SQL aggregates, and Python file/stack templates.",
          htmlContent: `
            <h2>Board Day Final Checklist (Code 083)</h2>
            <ol>
              <li><strong>Networking 5-Marker:</strong> Server -&gt; Max PCs; Layout -&gt; Star/Shortest cable; Block device -&gt; Switch; Distance &gt; 70–100m -&gt; Repeater; Remote hills -&gt; Radio/Satellite.</li>
              <li><strong>Random Module:</strong> <code>randint(a,b)</code> includes <code>b</code>; <code>randrange(a,b)</code> excludes <code>b</code>.</li>
              <li><strong>SQL Output:</strong> Check <code>DISTINCT</code>, <code>NULL</code> exclusion in <code>AVG/COUNT(col)</code>, and <code>ASC/DESC</code> in <code>ORDER BY</code>.</li>
              <li><strong>Python Coding:</strong> Always check Underflow in Stack <code>pop()</code> and use <code>with open(..., newline="")</code> for CSV.</li>
            </ol>
          `,
        },
      ],
      questions: [
        {
          text: "In a 5-mark CBSE Networking case study with four campus blocks—Admin (25 PCs), Lab (95 PCs), Hostel (40 PCs), and Accounts (15 PCs)—which block should house the main Server?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Accounts (fewest PCs, minimal distraction)" },
            { id: "b", text: "Lab (maximum number of computers: 95)" },
            { id: "c", text: "Admin (purely because of its name)" },
            { id: "d", text: "Hostel (farthest from main gate)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "CBSE networking design places the server in the building with the maximum number of computers (Lab = 95) so most traffic remains local.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Given SCORE = [10, 20, 30, 40, 50] and val = random.randrange(1, 4), which values can SCORE[val] possibly print?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10, 20, 30, 40" },
            { id: "b", text: "20, 30, 40" },
            { id: "c", text: "20, 30, 40, 50" },
            { id: "d", text: "10, 20, 30" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "random.randrange(1, 4) generates an integer from {1, 2, 3} (4 is excluded). Thus SCORE[1]=20, SCORE[2]=30, and SCORE[3]=40.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When interconnecting two campus buildings 140 metres apart via Cat6 Ethernet twisted-pair cable, a Repeater should be recommended to prevent signal degradation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Standard twisted-pair Ethernet cable reliably carries signals up to ~100 metres; at 140 m, a Repeater (or Optical Fibre) is required.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which design recommendations are CORRECT for a CBSE Networking Case Study?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Install a Switch inside each building block to connect its internal computers" },
            { id: "b", text: "Recommend Satellite or Radio Waves to connect an isolated hilly branch 80 km away" },
            { id: "c", text: "Use a Hardware/Software Firewall to block unauthorized access from the Internet" },
            { id: "d", text: "Place the Switch only outside the campus gate on the public road" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Switches belong inside each block/LAN; Radio/Satellite links serve remote hilly terrain; Firewalls protect against unauthorized WAN traffic.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If x = random.randint(0, 2) and L = ['P', 'Q', 'R', 'S'], which character in L can NEVER be returned by L[x]?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'P'" },
            { id: "b", text: "'Q'" },
            { id: "c", text: "'R'" },
            { id: "d", text: "'S'" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "random.randint(0, 2) returns 0, 1, or 2 (both endpoints inclusive), producing 'P', 'Q', or 'R'. Index 3 ('S') can never be chosen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS12_PHYSICAL_EDUCATION: SeedSubjectSpec = {
  name: "Physical Education",
  description:
    "NCERT/CBSE Class 12 Physical Education (Code 048, 2026–27) — Complete mastery across Management of Sporting Events (Knock-Out & League Fixtures), Children & Women in Sports, Yoga for Lifestyle Diseases, CWSN (Divyang), Sports Nutrition, Testing & Measurement (Khelo India, Rikli-Jones), Physiology & Injuries (PRICE), Biomechanics, Sports Psychology, and Sports Training.",
  books: [
    {
      title: "Class 12 Physical Education (048) — Fixtures, Yoga, Biomechanics & Training Compendium",
      author: "EduPulse Physical Education Faculty",
      publisher: "EduPulse CBSE Senior Secondary Series",
      language: "English",
      description:
        "Downloadable revision handbook covering all 10 chapters of Class 12 Physical Education: Knock-Out/League formulas, Postural Deformities, Yoga Asanas & Contraindications, CWSN classification, Macro/Micronutrients & BMI, Khelo India & Rikli-Jones batteries, Cardiac Output & PRICE, Newton's Laws & Levers, Big Five OCEAN, and Training Cycles.",
      fileName: "class12-physical-education-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Units 1 to 5: Event Management, Women/Children, Yoga, CWSN & Nutrition",
          lines: [
            "1. Management of Sporting Events: Planning/Organising/Staffing/Directing/Controlling; Committees (Pre, During, Post); Knock-Out: Matches = N-1, Byes = 2^k - N, Upper Half = (N+1)/2, Lower Half = (N-1)/2 (odd N); League Matches = N(N-1)/2 (Single) or N(N-1) (Double); Staircase & Cyclic methods.",
            "2. Children & Women in Sports: WHO exercise guidelines; Postural Deformities: Knock Knees (Genu Valgum -> Padmasana/horse riding), Bow Legs (Genu Varum -> Garudasana), Flat Foot, Scoliosis, Kyphosis (Bhujangasana/Chakrasana), Lordosis (Paschimottanasana/Halasana); Menarche, Menstrual Dysfunction, Female Athlete Triad (Low Energy Availability/Eating Disorder, Amenorrhea, Osteoporosis).",
            "3. Yoga for Lifestyle Diseases: Obesity (Vajrasana, Hastasana, Trikonasana), Diabetes (Bhujangasana, Paschimottanasana, Pawanmuktasana), Asthma (Sukhasana, Chakrasana, Gomukhasana, Anulom-Vilom), Hypertension (Tadasana, Shavasana, Bhujangasana), Back Pain (Tadasana, Ardha Matsyendrasana, Bhujangasana).",
            "4. CWSN (Divyang): Paralympics (IPC, 1960 Rome), Deaflympics (ICSD, 1924 Paris), Special Olympics Bharat (1987/2001, Divisioning); Classification (Paralympics) vs Divisioning (Special Olympics).",
            "5. Sports & Nutrition: Macros (Carbs 4 kcal/g, Protein 4 kcal/g, Fats 9 kcal/g), Micros (Vitamins A/B/C/D/E/K, Minerals Ca/Fe/I/K/Na); BMI = Weight(kg)/Height(m)^2 (Healthy 18.5-24.9); Non-nutritive (Fibre, Water, Phytochemicals); Food Myths & Intolerance.",
          ],
        },
        {
          heading: "Units 6 to 10: Testing, Physiology, Biomechanics, Psychology & Training",
          lines: [
            "6. Test & Measurement: SAI Khelo India Ages 5-8 (BMI, Flamingo Balance, Plate Tapping) vs Ages 9-18 (BMI, 50m Dash, 600m Run/Walk, Sit & Reach, Partial Curl Up, Push Ups/Modified Push Ups); Rikli & Jones Senior Citizen Test (6 items); Harvard Step Test (100*duration/(2*sum of 3 recovery pulses)); Johnson-Metheny.",
            "7. Physiology & Injuries: Stroke Volume (70-90 mL rest), Cardiac Output = HR x SV, VO2 Max, Tidal Volume, Slow-twitch (Type I, aerobic) vs Fast-twitch (Type II, anaerobic); Soft tissue (Abrasion, Contusion, Laceration, Incision, Sprain=ligament, Strain=muscle/tendon), Hard tissue (Fractures: Greenstick, Comminuted, Transverse, Oblique, Impacted), PRICE.",
            "8. Biomechanics: Newton's 3 Laws (Inertia, F=ma, Action-Reaction); Levers: Class I (Fulcrum middle: neck/see-saw), Class II (Load middle: calf raise/standing on toes), Class III (Effort middle: bicep curl—most common in body); Equilibrium (Static/Dynamic, Centre of Gravity), Friction, Projectile (45 deg optimal on level ground).",
            "9. Psychology & Sports: Jung (Introvert, Extrovert, Ambivert), Sheldon (Endomorph, Mesomorph, Ectomorph); Big Five OCEAN (Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism); Aggression (Hostile vs Instrumental vs Assertive); Motivation (Intrinsic vs Extrinsic).",
            "10. Training in Sports: Periodization (Macrocycle months-year, Mesocycle weeks-month, Microcycle 3-10 days); Strength (Isometric, Isotonic, Isokinetic-Cybex), Endurance (Continuous, Interval, Fartlek 'speed play'), Speed (Acceleration, Pace runs), Flexibility (Static, Dynamic, PNF), Coordinative abilities.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Physical Education — Units 1–5: Planning, Yoga, CWSN & Nutrition Exam",
      description:
        "Covers Chapters 1 to 5: Sporting Event Fixtures & Committees, Women & Postural Deformities, Yoga Therapy, CWSN Disability Sports, and Sports Nutrition.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Management of Sporting Events",
        "Children and Women in Sports",
        "Yoga as Preventive Measure for Lifestyle Disease",
        "Physical Education and Sports for CWSN (Divyang)",
        "Sports and Nutrition",
      ],
    },
    {
      title: "Class 12 Physical Education — Units 6–10: Testing, Physiology, Biomechanics & Training Exam",
      description:
        "Covers Chapters 6 to 10: Khelo India & Rikli-Jones Tests, Exercise Physiology & Sports Injuries, Biomechanics & Levers, Sports Psychology, and Training Methods.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Test and Measurement in Sports",
        "Physiology and Injuries in Sport",
        "Biomechanics and Sports",
        "Psychology and Sports",
        "Training in Sports",
      ],
    },
  ],
  chapters: [
    {
      title: "Management of Sporting Events",
      description:
        "Functions of sports management, Pre/During/Post tournament committees, Knock-Out fixture formulas (Byes, Halves, Quarters), and League fixtures (Staircase & Cyclic).",
      htmlContent: `
        <h2>1. Learning Objectives & Management Functions</h2>
        <p>Successful tournaments—from school intramurals to Olympic Championships—depend on five management functions: <strong>Planning, Organising, Staffing, Directing, and Controlling</strong>. Organisers divide tasks across <strong>Pre-Tournament</strong> (Publicity, Finance, Ground &amp; Equipment, Reception), <strong>During-Tournament</strong> (Technical/Officials, Transport, Refreshments, First Aid), and <strong>Post-Tournament</strong> (Prize Distribution, Accounts Settlement, Feedback) committees.</p>

        <h2>2. Knock-Out Tournament Formulas & Seeding</h2>
        <table>
          <thead><tr><th>Parameter</th><th>Formula (N = Total Teams)</th><th>Odd vs Even N Rule</th></tr></thead>
          <tbody>
            <tr><td><strong>Total Matches</strong></td><td><span class="note-formula">N - 1</span></td><td>Same for both odd and even <code>N</code></td></tr>
            <tr><td><strong>Total Rounds</strong></td><td><span class="note-formula">k</span> where <span class="note-formula">2^k &gt;= N</span></td><td>Smallest power of 2 &gt;= <code>N</code></td></tr>
            <tr><td><strong>Total Byes (NB)</strong></td><td><span class="note-formula">2^k - N</span></td><td>0 if <code>N</code> is exact power of 2</td></tr>
            <tr><td><strong>Upper / Lower Half Teams</strong></td><td>Even: <code>N/2</code> each | Odd: Upper <code>(N+1)/2</code>, Lower <code>(N-1)/2</code></td><td>Upper half always takes the extra team when odd</td></tr>
            <tr><td><strong>Upper / Lower Half Byes</strong></td><td>Even NB: <code>NB/2</code> each | Odd NB: Upper <code>(NB-1)/2</code>, Lower <code>(NB+1)/2</code></td><td>Lower half gets the extra bye!</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Standard 4-Step Bye Allotment Order (Mandatory in Board Exams!)</span>
          <ol>
            <li><strong>1st Bye:</strong> Last team of the <strong>Lower Half</strong>.</li>
            <li><strong>2nd Bye:</strong> First team of the <strong>Upper Half</strong>.</li>
            <li><strong>3rd Bye:</strong> First team of the <strong>Lower Half</strong>.</li>
            <li><strong>4th Bye:</strong> Last team of the <strong>Upper Half</strong> (cycle repeats for 5th, 6th...).</li>
          </ol>
          <p><strong>Seeding:</strong> Placing strong teams in separate halves/quarters so they do not clash in Round 1. <strong>Special Seeding:</strong> Seeded teams directly enter Quarter-finals or Semi-finals.</p>
        </div>

        <h2>3. League (Round-Robin) Tournaments</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Staircase, Cyclic & Points Methods</span>
          <ul>
            <li><strong>Single League Matches:</strong> <span class="note-formula">N(N - 1) / 2</span> | <strong>Double League Matches:</strong> <span class="note-formula">N(N - 1)</span>.</li>
            <li><strong>Cyclic Method:</strong> If <code>N</code> is even, fix Team 1 at top-right and rotate others clockwise; Rounds = <span class="note-formula">N - 1</span>. If <code>N</code> is odd, place <strong>"BYE"</strong> fixed at top-right and rotate all <code>N</code> teams; Rounds = <span class="note-formula">N</span>.</li>
            <li><strong>Staircase Method:</strong> Pairings arranged like steps (<code>1-2, 1-3...</code> down to <code>N-1 vs N</code>); no byes needed even for odd <code>N</code>.</li>
            <li><strong>Winner Determination:</strong> British Method (<span class="note-formula">Percentage = (Points Obtained / Max Possible Points) x 100</span>) or American Method (<span class="note-formula">Matches Won / Matches Played x 100</span>).</li>
          </ul>
        </div>

        <h2>4. Worked Fixture Calculations (5-Mark Board Standard)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Knock-Out Calculations for N = 19 Teams</span>
          <ul>
            <li><strong>Total Matches:</strong> <code>19 - 1 = 18</code>.</li>
            <li><strong>Rounds:</strong> Next power of 2 &gt;= 19 is <code>32 = 2^5</code> -&gt; <strong>5 Rounds</strong>.</li>
            <li><strong>Total Byes (NB):</strong> <code>32 - 19 = 13 Byes</code>.</li>
            <li><strong>Teams in Halves:</strong> Upper = <code>(19 + 1)/2 = 10</code>; Lower = <code>(19 - 1)/2 = 9</code>.</li>
            <li><strong>Byes in Halves:</strong> Upper = <code>(13 - 1)/2 = 6 Byes</code>; Lower = <code>(13 + 1)/2 = 7 Byes</code>.</li>
            <li><strong>Teams playing Round 1:</strong> <code>19 - 13 = 6 teams</code> (3 matches in Round 1).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Single League for 7 Teams (Cyclic Method)</span>
          <p><code>N = 7</code> (odd) -&gt; Total matches = <span class="note-formula">7(7 - 1) / 2 = 21 matches</span>; Rounds = <strong>7</strong> (each team plays 6 matches and gets 1 bye). Every round fixes <code>BYE</code> and rotates teams 1–7 clockwise.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Never flip the odd-number +/- 1 signs! For <strong>Teams</strong>, Upper Half gets <code>(N+1)/2</code> (+1); for <strong>Byes</strong>, <strong>Lower Half</strong> gets <code>(NB+1)/2</code> (+1). Also remember: in <strong>Intramural</strong> sports, competition happens <em>within</em> the institution ("intra = inside"); <strong>Extramural</strong> happens <em>between</em> different schools/institutions.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 1 — Tournament Fixture Formulas Quick Sheet",
          description:
            "All Knock-Out, League, Cyclic, and British/American points formulas for 5-mark board fixture numericals.",
          htmlContent: `
            <h2>Fixture Calculation Formula Sheet</h2>
            <table>
              <thead><tr><th>Metric</th><th>Knock-Out</th><th>Single League</th></tr></thead>
              <tbody>
                <tr><td><strong>Matches</strong></td><td><code>N - 1</code></td><td><code>N(N - 1) / 2</code></td></tr>
                <tr><td><strong>Rounds</strong></td><td><code>k</code> where <code>2^k &gt;= N</code></td><td>Even <code>N</code>: <code>N - 1</code>; Odd <code>N</code>: <code>N</code></td></tr>
                <tr><td><strong>Byes</strong></td><td><code>2^k - N</code></td><td>0 (Staircase); 1 per round if odd (Cyclic)</td></tr>
                <tr><td><strong>Odd Halves</strong></td><td>Upper: <code>(N+1)/2</code>; Lower: <code>(N-1)/2</code></td><td>Not applicable</td></tr>
                <tr><td><strong>Odd Byes</strong></td><td>Upper: <code>(NB-1)/2</code>; Lower: <code>(NB+1)/2</code></td><td>Not applicable</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "In a Knock-Out tournament of 23 teams, how many total Byes and how many matches will be played in the entire tournament?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7 Byes and 22 Matches" },
            { id: "b", text: "9 Byes and 22 Matches" },
            { id: "c", text: "9 Byes and 23 Matches" },
            { id: "d", text: "8 Byes and 21 Matches" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Next power of 2 >= 23 is 32, so Byes = 32 - 23 = 9. Total matches in any N-team knock-out = N - 1 = 23 - 1 = 22.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If 15 Byes are to be distributed in a Knock-Out fixture, how many Byes go to the Upper Half and Lower Half respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 in Upper Half, 7 in Lower Half" },
            { id: "b", text: "7 in Upper Half, 8 in Lower Half" },
            { id: "c", text: "10 in Upper Half, 5 in Lower Half" },
            { id: "d", text: "7.5 in each half" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "For odd NB = 15: Upper Half Byes = (NB - 1)/2 = 14/2 = 7; Lower Half Byes = (NB + 1)/2 = 16/2 = 8.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In a Single League tournament of 9 teams using the Cyclic Method, 36 matches are played over 9 rounds.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Single league matches = N(N-1)/2 = 9*8/2 = 36. Because N=9 is odd, 'BYE' is fixed and total rounds equal N = 9.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are CORRECT regarding Tournament Management and Bye Allotment?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The 1st Bye is always given to the last team of the Lower Half" },
            { id: "b", text: "The 2nd Bye is given to the first team of the Upper Half" },
            { id: "c", text: "Intramural competitions are held strictly between teams from different schools or states" },
            { id: "d", text: "Double League tournament matches equal N(N - 1)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Intramural means INSIDE the walls of a single institution; competitions between different institutions are Extramural. Statements a, b, and d are accurate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which committee is primarily responsible during the tournament for arranging referees, umpires, score-sheets, and enforcing rules of play?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Publicity Committee" },
            { id: "b", text: "Technical Committee" },
            { id: "c", text: "Boarding & Lodging Committee" },
            { id: "d", text: "Finance Committee" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Technical Committee handles officials, rules, equipment inspection, and smooth conduct of matches.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Children and Women in Sports",
      description:
        "WHO physical activity guidelines, Postural Deformities (Knock Knees, Bow Legs, Flat Foot, Scoliosis, Kyphosis, Lordosis) with corrective exercises, Menarche, Menstrual Dysfunction & Female Athlete Triad.",
      htmlContent: `
        <h2>1. Learning Objectives & WHO Physical Activity Guidelines</h2>
        <p>Age-appropriate physical activity develops motor skills, bone mineral density, and cardiovascular health. According to WHO guidelines, children and adolescents aged <strong>5–17 years</strong> should accumulate at least <strong>60 minutes of moderate-to-vigorous physical activity daily</strong>, including muscle- and bone-strengthening activities at least 3 days per week.</p>

        <h2>2. Common Postural Deformities & Corrective Measures</h2>
        <table>
          <thead><tr><th>Deformity</th><th>Anatomical Feature</th><th>Causes</th><th>Corrective Exercises / Asanas</th></tr></thead>
          <tbody>
            <tr><td><strong>Knock Knees (Genu Valgum)</strong></td><td>Knees touch/overlap while standing; gap between ankles</td><td>Rickets (Vit D/Ca deficiency), obesity, weak ligaments</td><td><strong>Padmasana</strong>, <strong>Gomukhasana</strong>, horse riding, pillow between knees</td></tr>
            <tr><td><strong>Bow Legs (Genu Varum)</strong></td><td>Wide outward gap between knees when feet touch</td><td>Rickets, early walking force, Vitamin D deficiency</td><td><strong>Garudasana</strong>, <strong>Ardha Matsyendrasana</strong>, walking on inner edge of feet</td></tr>
            <tr><td><strong>Flat Foot (Pes Planus)</strong></td><td>Medial longitudinal foot arch collapses flat onto floor</td><td>Weak intrinsic foot muscles, improper footwear, obesity</td><td>Walking on heels/toes, picking marbles with toes, skipping, <strong>Vajrasana</strong></td></tr>
            <tr><td><strong>Kyphosis</strong></td><td>Excessive outward thoracic curve ("hunchback")</td><td>Carrying heavy loads, weak back muscles, slouching</td><td><strong>Bhujangasana</strong>, <strong>Chakrasana</strong>, <strong>Dhanurasana</strong>, backward bending</td></tr>
            <tr><td><strong>Lordosis</strong></td><td>Excessive inward lumbar lower-back curve ("swayback")</td><td>Obesity, weak abdominal muscles, improper posture</td><td><strong>Paschimottanasana</strong>, <strong>Halasana</strong>, sit-ups, toe-touching</td></tr>
            <tr><td><strong>Scoliosis</strong></td><td>Lateral (sideways) S- or C-shaped spinal curvature</td><td>Uneven shoulder bags, congenital/one-sided sports</td><td><strong>Trikonasana</strong>, hanging on horizontal bar, breaststroke swimming</td></tr>
          </tbody>
        </table>

        <h2>3. Women in Sports: Menarche, Menstrual Dysfunction & Triad</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Special Physiological Considerations for Female Athletes</span>
          <ul>
            <li><strong>Menarche:</strong> First occurrence of menstruation (typically ages 11–15); intense endurance training with low body fat can delay menarche slightly, though moderate exercise improves overall reproductive health.</li>
            <li><strong>Menstrual Dysfunction:</strong> Irregular, heavy, or absent cycles (<strong>Amenorrhea</strong>—absence of menstruation for 3+ months).</li>
            <li><strong>Psychological &amp; Social Barriers:</strong> Lack of family support, safety/facility gaps, media under-coverage, and gender stereotypes historically limited participation—rapidly improving through Khelo India &amp; Olympic role models.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Female Athlete Triad (High-Yield 5-Mark Board Question)</span>
          <p>A dangerous interconnected syndrome seen in female athletes driven by excessive training and caloric restriction:</p>
          <ol>
            <li><strong>Low Energy Availability / Eating Disorders:</strong> Insufficient calorie intake vs expenditure; manifests as <strong>Anorexia Nervosa</strong> (starvation/body-image distortion) or <strong>Bulimia Nervosa</strong> (binge-eating followed by purging).</li>
            <li><strong>Amenorrhea:</strong> Suppression of oestrogen due to energy deficit, causing missed menstrual periods.</li>
            <li><strong>Osteoporosis:</strong> Low oestrogen + low calcium/Vitamin D causes porous, brittle bones prone to stress fractures.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Case Study — Diagnosing & Correcting Deformity</span>
          <p><strong>Case:</strong> A 14-year-old student complains of lower-back arch curving excessively inward with protruding abdomen.</p>
          <p><strong>Diagnosis:</strong> <strong>Lordosis</strong> (lumbar hyper-curvature). <strong>Remedial Plan:</strong> Strengthen abdominal flexors via sit-ups and forward-bending asanas like <strong>Paschimottanasana</strong> and <strong>Halasana</strong> (do NOT prescribe backward bends like Bhujangasana, which worsen lumbar arching!).</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Memorize the directional opposites: <strong>Kyphosis</strong> (rounded upper back) needs <em>backward</em> bends (Bhujangasana, Chakrasana); <strong>Lordosis</strong> (inward lower back) needs <em>forward</em> bends (Paschimottanasana, Halasana). Also keep Knock Knees (Padmasana/horse riding) distinct from Bow Legs (Garudasana/inner-foot walking).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 2 — Postural Deformities & Female Athlete Triad Sheet",
          description:
            "Quick mapping of all 6 postural deformities to corrective asanas plus the 3 components of Female Athlete Triad.",
          htmlContent: `
            <h2>Postural Deformities & Triad Cheat Sheet</h2>
            <ul>
              <li><strong>Kyphosis (Hunchback):</strong> Backward bends — Bhujangasana, Dhanurasana, Chakrasana.</li>
              <li><strong>Lordosis (Hollow lower back):</strong> Forward bends — Paschimottanasana, Halasana, sit-ups.</li>
              <li><strong>Scoliosis (Sideways S/C spine):</strong> Trikonasana, horizontal bar hanging.</li>
              <li><strong>Knock Knees / Bow Legs / Flat Foot:</strong> Padmasana &amp; horse riding / Garudasana / Toe-heel walking.</li>
              <li><strong>Female Athlete Triad:</strong> (1) Low Energy Availability (Anorexia/Bulimia), (2) Amenorrhea, (3) Osteoporosis.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which spinal postural deformity involves an excessive sideways (lateral) S- or C-shaped curvature of the vertebral column?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kyphosis" },
            { id: "b", text: "Lordosis" },
            { id: "c", text: "Scoliosis" },
            { id: "d", text: "Genu Valgum" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Scoliosis is a lateral (sideways) deviation of the spine; Kyphosis is excessive upper-back rounding and Lordosis is excessive inward lumbar arching.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which corrective exercise or asana is MOST suitable for managing Knock Knees (Genu Valgum)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Padmasana and horse riding" },
            { id: "b", text: "Halasana and sit-ups" },
            { id: "c", text: "Picking marbles with toes" },
            { id: "d", text: "Heavy overhead shoulder presses" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Padmasana, Gomukhasana, and horse riding gently stretch tight inner-thigh adductors and strengthen outer muscles to separate touching knees.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Paschimottanasana and Halasana are recommended corrective asanas for Lordosis because they flex the lumbar spine forward and stretch tight lower-back muscles.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Lordosis is an exaggerated inward lumbar arch; forward-bending asanas like Paschimottanasana and Halasana help flatten and balance that curvature.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which three interconnected conditions make up the Female Athlete Triad?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Low energy availability / Disordered eating (e.g., Anorexia or Bulimia)" },
            { id: "b", text: "Amenorrhea (absence or dysfunction of menstruation)" },
            { id: "c", text: "Osteoporosis (low bone mineral density)" },
            { id: "d", text: "Scoliosis (lateral curvature of the spine)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The Female Athlete Triad consists of Low Energy Availability (eating disorders), Amenorrhea, and Osteoporosis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to WHO guidelines, how much moderate-to-vigorous physical activity should children and adolescents aged 5–17 accumulate daily?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "At least 15 minutes daily" },
            { id: "b", text: "At least 60 minutes daily" },
            { id: "c", text: "At least 180 minutes twice a week" },
            { id: "d", text: "5 minutes before bedtime" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "WHO recommends an average of at least 60 minutes per day of moderate-to-vigorous aerobic activity for ages 5–17, plus 3 days/week of muscle- and bone-strengthening activity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Yoga as Preventive Measure for Lifestyle Disease",
      description:
        "Therapeutic yoga protocols for Obesity, Diabetes, Asthma, Hypertension, and Back Pain — specific Asanas, step-by-step procedures, physiological benefits, and crucial contraindications.",
      htmlContent: `
        <h2>1. Learning Objectives & Preventive Yoga</h2>
        <p>Sedentary habits, high stress, and processed diets drive chronic lifestyle disorders—<strong>Obesity, Diabetes, Asthma, Hypertension, and Back Pain</strong>. Therapeutic <em>Asanas</em> and <em>Pranayama</em> restore autonomic balance, improve insulin sensitivity, expand thoracic lung capacity, and decompress spinal vertebrae.</p>

        <h2>2. Lifestyle Diseases: Asanas, Benefits & Contraindications</h2>
        <table>
          <thead><tr><th>Lifestyle Disease</th><th>Recommended Asanas</th><th>Key Physiological Benefits</th><th>Major Contraindications (Avoid If...)</th></tr></thead>
          <tbody>
            <tr><td><strong>Obesity</strong></td><td><strong>Tadasana</strong>, <strong>Katichakrasana</strong>, <strong>Pawanmuktasana</strong>, <strong>Matsyasana</strong>, <strong>Halasana</strong>, <strong>Paschimottanasana</strong>, <strong>Dhanurasana</strong></td><td>Boosts basal metabolism, massages abdominal viscera, trims visceral fat</td><td>Avoid Halasana/Dhanurasana in severe slip disc, hernia, recent abdominal surgery, pregnancy</td></tr>
            <tr><td><strong>Diabetes</strong></td><td><strong>Bhujangasana</strong>, <strong>Paschimottanasana</strong>, <strong>Pawanmuktasana</strong>, <strong>Ardha Matsyendrasana</strong>, <strong>Mandukasana</strong>, <strong>Kapalbhati</strong></td><td>Stimulates pancreas (beta cells) to secrete insulin, improves glucose uptake</td><td>Avoid Mandukasana/Bhujangasana in peptic ulcer, hernia, high BP (Kapalbhati)</td></tr>
            <tr><td><strong>Asthma</strong></td><td><strong>Tadasana</strong>, <strong>Urdhva Hastottanasana</strong>, <strong>Uttanmandukasana</strong>, <strong>Bhujangasana</strong>, <strong>Dhanurasana</strong>, <strong>Gomukhasana</strong>, <strong>Anulom-Vilom</strong></td><td>Expands rib cage, clears bronchial passages, calms vagal bronchospasm</td><td>Avoid Dhanurasana/Chakrasana during acute asthma attack, severe back/neck injury, high BP</td></tr>
            <tr><td><strong>Hypertension (High BP)</strong></td><td><strong>Tadasana</strong>, <strong>Katichakrasana</strong>, <strong>Uttanpadasana</strong>, <strong>Ardha Halasana</strong>, <strong>Sarala Matsyasana</strong>, <strong>Shavasana</strong>, <strong>Nadi Shodhana</strong></td><td>Reduces sympathetic tone, lowers cortisol and systolic/diastolic pressure</td><td>Avoid intense inversions (Sirsasana), fast Kapalbhati, or forceful breath-holding (Kumbhaka)</td></tr>
            <tr><td><strong>Back Pain &amp; Arthritis</strong></td><td><strong>Tadasana</strong>, <strong>Urdhva Hastottanasana</strong>, <strong>Ardha Chakrasana</strong>, <strong>Vakrasana</strong>, <strong>Bhujangasana</strong>, <strong>Shalabhasana</strong></td><td>Strengthens erector spinae, aligns intervertebral discs, relieves sciatica</td><td>Avoid deep forward bends (Paschimottanasana) in acute lumbar slip disc/sciatica!</td></tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Procedure & Contraindication Depth</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Procedure Spotlight — Ardha Matsyendrasana (Diabetes & Obesity)</span>
          <ol>
            <li>Sit with legs extended forward (<em>Dandasana</em>). Bend the left knee, placing the left heel near the right buttock.</li>
            <li>Cross the right foot over the left thigh, placing the sole flat beside the outer left knee.</li>
            <li>Inhale, lengthen the spine; exhale, twist torso to the right, locking the left arm outside the right knee to hold the right ankle/big toe while placing the right hand behind the back.</li>
            <li>Hold 20–30 seconds breathing steadily; repeat symmetrically on the opposite side.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Procedure Spotlight — Shavasana & Anulom-Vilom (Hypertension)</span>
          <p><strong>Shavasana:</strong> Lie supine with arms 15° from torso, palms up, feet slightly apart, eyes closed. Consciously relax toes to crown while observing slow diaphragmatic breaths for 5–10 minutes.</p>
          <p><strong>Anulom-Vilom:</strong> Alternate-nostril breathing without forceful breath retention—balances parasympathetic nervous tone and drops blood pressure safely.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Board Question — Selecting Safe Asanas for Comorbid Conditions</span>
          <p><strong>Question:</strong> A 52-year-old patient has both <em>Hypertension</em> and <em>lower Back Pain</em>. Should they practice Kapalbhati and Paschimottanasana?</p>
          <p><strong>Answer:</strong> <strong>No!</strong> Vigorous <em>Kapalbhati</em> spikes blood pressure, and deep forward flexion in <em>Paschimottanasana</em> compresses lumbar discs. Instead prescribe <strong>Tadasana</strong>, gentle <strong>Bhujangasana</strong> (without strain), <strong>Shavasana</strong>, and slow <strong>Anulom-Vilom</strong>.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>CBSE board rubrics award 1 dedicated mark for <strong>Contraindications</strong> in every 3-mark or 5-mark Yoga question! Never leave contraindications blank: always note <em>pregnancy, hernia, recent abdominal surgery, severe hypertension, and acute slip disc</em> where applicable.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 3 — Yoga Asanas vs Lifestyle Diseases Master Matrix",
          description:
            "At-a-glance mapping of all 5 CBSE lifestyle diseases to key asanas and primary contraindications.",
          htmlContent: `
            <h2>Yoga Therapy Quick-Revision Matrix</h2>
            <table>
              <thead><tr><th>Condition</th><th>Top 3 Asanas</th><th>Key Contraindication</th></tr></thead>
              <tbody>
                <tr><td><strong>Obesity</strong></td><td>Pawanmuktasana, Halasana, Paschimottanasana</td><td>Hernia, slip disc, pregnancy</td></tr>
                <tr><td><strong>Diabetes</strong></td><td>Bhujangasana, Mandukasana, Ardha Matsyendrasana</td><td>Peptic ulcer, recent abdominal surgery</td></tr>
                <tr><td><strong>Asthma</strong></td><td>Gomukhasana, Chakrasana, Anulom-Vilom</td><td>Acute asthma attack, severe spinal pain</td></tr>
                <tr><td><strong>Hypertension</strong></td><td>Shavasana, Tadasana, Ardha Halasana</td><td>Avoid inversions &amp; fast Kapalbhati</td></tr>
                <tr><td><strong>Back Pain</strong></td><td>Bhujangasana, Shalabhasana, Vakrasana</td><td>Avoid deep forward bending in slip disc</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which pair of yoga practices is considered safest and most effective for lowering blood pressure in a Hypertension patient?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shavasana and slow Anulom-Vilom" },
            { id: "b", text: "Rapid Kapalbhati and Sirsasana (headstand)" },
            { id: "c", text: "Mayurasana and vigorous Surya Namaskar sprints" },
            { id: "d", text: "Chakrasana held with forceful breath retention" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Shavasana and slow alternate-nostril breathing (Anulom-Vilom) activate the parasympathetic nervous system and safely lower blood pressure without raising intracranial or arterial pressure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is Bhujangasana (Cobra Pose) and Mandukasana commonly prescribed in preventive yoga for Type-2 Diabetes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They compress and massage the abdominal region, stimulating pancreatic beta cells to improve insulin secretion" },
            { id: "b", text: "They block all carbohydrate absorption in the stomach" },
            { id: "c", text: "They replace insulin injections immediately in Type-1 patients" },
            { id: "d", text: "They increase blood sugar by elevating adrenaline" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Abdominal compression/stretching poses stimulate pancreatic circulation and improve peripheral glucose utilization alongside diet and medical care.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Patients suffering from an acute lumbar slip disc or severe sciatica should avoid deep forward-bending asanas such as Paschimottanasana.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Deep lumbar flexion increases posterior disc pressure and can worsen herniation or sciatic nerve irritation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which asanas are specifically recommended in the CBSE syllabus for managing Asthma?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Gomukhasana (opens chest and shoulders)" },
            { id: "b", text: "Chakrasana / Bhujangasana (expands thoracic cavity)" },
            { id: "c", text: "Uttanmandukasana & Anulom-Vilom" },
            { id: "d", text: "Holding breath forcefully for 3 minutes during an active wheezing episode" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Gomukhasana, Chakrasana, Bhujangasana, Uttanmandukasana, and Anulom-Vilom expand lung volume and calm airways; forceful breath retention during wheezing is dangerous.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who should strictly avoid Halasana (Plough Pose) and Dhanurasana (Bow Pose) when using yoga for Obesity management?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Individuals with hernia, severe cervical/lumbar slip disc, or pregnant women" },
            { id: "b", text: "Healthy college athletes warming up" },
            { id: "c", text: "Students with mild flat foot" },
            { id: "d", text: "Persons needing gentle hamstring flexibility" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Halasana and Dhanurasana exert intense spinal flexion/extension and abdominal pressure, making them contraindicated in hernia, pregnancy, and severe spinal injury.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Physical Education and Sports for CWSN (Divyang)",
      description:
        "Organizations promoting disability sports (Paralympics, Deaflympics, Special Olympics Bharat), Classification vs Divisioning, Inclusion & Adapted Physical Education strategies.",
      htmlContent: `
        <h2>1. Learning Objectives & Adapted Physical Education</h2>
        <p><strong>Adapted Physical Education (APE)</strong> modifies rules, equipment, and environments so <strong>Children With Special Needs (CWSN / Divyang)</strong> participate safely and meaningfully alongside peers. Inclusive physical activity builds motor coordination, self-esteem, social integration, and independence.</p>

        <h2>2. Three Global Disability Sports Organizations</h2>
        <table>
          <thead><tr><th>Organization / Games</th><th>Governing Body &amp; Origin</th><th>Target Athletes &amp; Key Motto / Symbol</th></tr></thead>
          <tbody>
            <tr><td><strong>Paralympic Games</strong></td><td><strong>International Paralympic Committee (IPC)</strong>; 1st Games: <strong>Rome, 1960</strong> (vision of Sir Ludwig Guttmann, Stoke Mandeville)</td><td>Physical, visual &amp; intellectual impairments; Symbol: <strong>Three Agitos</strong> (red, blue, green); Motto: <em>"Spirit in Motion"</em></td></tr>
            <tr><td><strong>Deaflympics</strong></td><td><strong>ICSD</strong> (formerly CISS); 1st Games: <strong>Paris, 1924</strong> (oldest disabled sports event!)</td><td>Deaf/hard-of-hearing athletes (hearing loss &gt;= 55 dB in better ear; NO hearing aids allowed during play); visual start lights/flags used</td></tr>
            <tr><td><strong>Special Olympics Bharat</strong></td><td>Affiliated to Special Olympics Inc. (founded <strong>Eunice Kennedy Shriver, 1968</strong>; India 1987, SOB 2001)</td><td>Children &amp; adults with <strong>Intellectual Disabilities</strong>; Oath: <em>"Let me win. But if I cannot win, let me be brave in the attempt."</em></td></tr>
          </tbody>
        </table>

        <h2>3. Classification vs Divisioning (Crucial Distinction!)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Ensuring Fair Competition</span>
          <ul>
            <li><strong>Classification (Paralympics):</strong> Grouping athletes by the <strong>degree of activity limitation</strong> resulting from an impairment (physical/visual/intellectual) so competition reflects athletic skill—not disability severity (e.g., T11–T13 track visual classes, T42–T47 limb deficiency).</li>
            <li><strong>Divisioning (Special Olympics):</strong> Grouping athletes into competitive heat/divisions based on three criteria: <strong>Age</strong>, <strong>Gender</strong>, and <strong>Ability / Preliminary Performance Score</strong> (so every athlete has a fair chance to win!).</li>
          </ul>
        </div>

        <h2>4. Inclusion & Strategies to Make Physical Activities Accessible</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">6 Practical School Inclusion Strategies</span>
          <ol>
            <li><strong>Medical Check-Up:</strong> Assess physical/sensory limitations before assigning intensity.</li>
            <li><strong>Adapted Equipment:</strong> Larger/lighter balls, brightly coloured or audible sound balls (goalball/blind cricket).</li>
            <li><strong>Modified Rules &amp; Space:</strong> Lower baskets, shorter distances, extra bounces, buddy/guide runners.</li>
            <li><strong>Multi-Sensory Instruction:</strong> Visual cue cards, sign language, tactile boundaries, clear short demos.</li>
            <li><strong>Inclusive Environment:</strong> Wheelchair ramps, flat non-slip courts, peer-buddy support.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Case Study — Designing an Inclusive Athletics Meet</span>
          <p><strong>Scenario:</strong> A school has a visually impaired sprinter, a wheelchair basketball player, and a student with Down syndrome (intellectual disability).</p>
          <p><strong>Action Plan:</strong> Pair the visually impaired sprinter with a sighted <strong>guide runner</strong> using a tether (Paralympic T11 rule); ensure accessible ramps and adapted rim height/lightweight ball for wheelchair play; apply Special Olympics <strong>Divisioning</strong> (age + gender + ability) for the student with intellectual disability.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Do NOT confuse <strong>Classification</strong> (used by IPC/Paralympics based on impairment type &amp; functional impact) with <strong>Divisioning</strong> (used by Special Olympics based on Age + Gender + Ability). Also remember: Deaflympics (1924) began 36 years <em>before</em> the first official Paralympics (1960), and athletes must remove hearing aids/cochlear external processors during Deaflympic competition!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 4 — Paralympics, Deaflympics & Special Olympics Cheat Sheet",
          description:
            "Exact years, governing bodies, mottos, Classification vs Divisioning rules for CBSE MCQs.",
          htmlContent: `
            <h2>CWSN Sports Organizations Comparison</h2>
            <ul>
              <li><strong>Deaflympics (1924, Paris):</strong> ICSD; >= 55 dB hearing loss; visual flags/lights replace whistles/starter guns.</li>
              <li><strong>Paralympics (1960, Rome):</strong> IPC; Three Agitos symbol; Motto "Spirit in Motion"; uses <strong>Classification</strong>.</li>
              <li><strong>Special Olympics (1968; SOB 2001):</strong> Intellectual disabilities; Eunice Kennedy Shriver; uses <strong>Divisioning</strong> (Age + Gender + Ability).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which criteria are used in Special Olympics 'Divisioning' to place athletes with intellectual disabilities into fair competitive heats?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Age, Gender, and Ability (preliminary performance score)" },
            { id: "b", text: "Height, Weight, and Body Mass Index only" },
            { id: "c", text: "Hearing decibel loss and wheelchair tyre size" },
            { id: "d", text: "Nationality and jersey colour" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Special Olympics Divisioning matches athletes of similar age, same gender, and comparable ability so every competitor has a realistic chance of winning.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which international multi-sport event for athletes with disabilities is the oldest (first held in Paris in 1924) and replaces auditory whistles/guns with visual light/flag cues?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Paralympic Games" },
            { id: "b", text: "Deaflympics" },
            { id: "c", text: "Special Olympics World Games" },
            { id: "d", text: "Invictus Games" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Deaflympics (originally International Silent Games) began in Paris in 1924 under CISS/ICSD, predating the 1960 Rome Paralympics.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Deaflympic athletes are required to wear their electronic hearing aids during official track and swimming competitions to maintain fairness.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. External hearing aids and cochlear implant processors are strictly prohibited during Deaflympic competition to keep all athletes on an equal footing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are TRUE regarding Paralympic Games and Adapted Physical Education?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The first official Paralympic Games took place in Rome in 1960" },
            { id: "b", text: "The Paralympic symbol consists of three colourful crescents called 'Agitos' (Spirit in Motion)" },
            { id: "c", text: "Paralympic Classification groups athletes by the functional impact of their impairment on a given sport" },
            { id: "d", text: "Special Olympics Bharat serves exclusively athletes with visual impairment and blindness" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Special Olympics Bharat serves athletes with intellectual disabilities (not solely visual impairment). Statements a, b, and c are accurate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which modification BEST improves basketball or cricket accessibility for students with visual impairments?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Using an audible bell/rattling ball, bright high-contrast markers, and a sighted guide" },
            { id: "b", text: "Dimming all gymnasium lights and removing boundary lines" },
            { id: "c", text: "Increasing ball speed and using smaller dark-coloured balls" },
            { id: "d", text: "Eliminating verbal coaching cues" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Audible equipment, high-contrast visual cues (for partial sight), and guide assistance enable safe sensory participation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Sports and Nutrition",
      description:
        "Balanced diet, Macronutrients vs Micronutrients (Vitamins & Minerals), Non-nutritive components, BMI calculation & healthy weight management, Pitfalls of dieting, Food Intolerance & Food Myths.",
      htmlContent: `
        <h2>1. Learning Objectives & Balanced Diet</h2>
        <p>A <strong>balanced diet</strong> supplies all essential nutrients in right proportions to fuel training, repair tissues, and sustain immunity. Nutrients split into <strong>Macronutrients</strong> (needed in large gram quantities for energy &amp; structure) and <strong>Micronutrients</strong> (needed in mg/µg for metabolic regulation).</p>

        <h2>2. Macronutrients vs Micronutrients</h2>
        <table>
          <thead><tr><th>Category</th><th>Key Nutrients</th><th>Energy / Primary Role &amp; Deficiency</th></tr></thead>
          <tbody>
            <tr><td><strong>Carbohydrates</strong></td><td>Simple (glucose, sucrose) &amp; Complex (starch, glycogen)</td><td><span class="note-formula">4 kcal/g</span>; primary rapid athletic fuel (55–60% of calories)</td></tr>
            <tr><td><strong>Proteins</strong></td><td>20 amino acids (9 essential) — meat, eggs, pulses, soy</td><td><span class="note-formula">4 kcal/g</span>; muscle repair, enzymes, haemoglobin (Kwashiorkor/Marasmus)</td></tr>
            <tr><td><strong>Fats (Lipids)</strong></td><td>Saturated, Unsaturated (MUFA/PUFA), Trans fats (avoid)</td><td><span class="note-formula">9 kcal/g</span>; sustained endurance fuel, cushions organs, absorbs Vit A,D,E,K</td></tr>
            <tr><td><strong>Fat-Soluble Vitamins</strong></td><td><strong>Vit A, D, E, K</strong></td><td>A (vision/night blindness), D (Ca absorption/rickets), E (antioxidant), K (blood clotting)</td></tr>
            <tr><td><strong>Water-Soluble Vitamins</strong></td><td><strong>Vit B-Complex &amp; Vit C</strong></td><td>B-complex (energy metabolism, Beriberi/Pellagra); Vit C (collagen, immunity, Scurvy)</td></tr>
            <tr><td><strong>Minerals</strong></td><td>Macro (Ca, K, Na, P, Mg) &amp; Micro (Fe, I, Zn, Cu)</td><td>Ca (bones), Fe (haemoglobin/anaemia), I (thyroid/goitre), Na/K (fluid &amp; nerve balance)</td></tr>
          </tbody>
        </table>

        <h2>3. Non-Nutritive Components, BMI & Weight Control</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Non-Nutritive Components & Body Mass Index (BMI)</span>
          <ul>
            <li><strong>Non-Nutritive (0 kcal, vital functions):</strong> <strong>Water</strong> (thermoregulation, 60–70% body weight), <strong>Roughage/Fibre</strong> (bowel motility, lowers cholesterol), <strong>Phytochemicals</strong> (antioxidants in fruits/veggies), <strong>Colour &amp; Flavour compounds</strong>.</li>
            <li><strong>BMI Formula:</strong> <span class="note-formula">BMI = Weight (kg) / [Height (m)]^2</span>.</li>
            <li><strong>WHO Categories:</strong> Underweight (&lt; 18.5), <strong>Normal / Healthy (18.5 – 24.9)</strong>, Overweight (25.0 – 29.9), Obesity Class I (30.0 – 34.9), Class II (35.0 – 39.9), Class III (&gt;= 40).</li>
          </ul>
        </div>

        <h2>4. Pitfalls of Dieting, Food Intolerance & Myths</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Why Crash Diets Fail & Distinguishing Intolerance vs Allergy</span>
          <p><strong>Pitfalls of Dieting:</strong> Extreme calorie restriction slows basal metabolic rate, triggers muscle loss, nutrient deficiency, fatigue, and rebound weight gain.</p>
          <p><strong>Food Intolerance vs Allergy:</strong> <strong>Food Intolerance</strong> is a digestive enzyme inability (e.g., <em>lactose intolerance</em>—gas/bloating due to missing lactase enzyme), whereas <strong>Food Allergy</strong> is an immediate <em>immune system</em> reaction (IgE antibodies, hives/anaphylaxis).</p>
          <p><strong>Common Food Myths Busted:</strong> "Potatoes make you fat" (boiled potatoes are low-fat complex carbs—frying adds fat); "Drinking water during meals causes weight gain" (water has zero calories); "Skipping meals helps weight loss" (lowers metabolism and triggers overeating).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Numerical — Computing BMI & Classification</span>
          <p>An athlete weighs <strong>72 kg</strong> and stands <strong>1.80 m</strong> tall. Compute BMI:</p>
          <p><span class="note-formula">BMI = 72 / (1.80 x 1.80) = 72 / 3.24 = 22.22 kg/m^2</span> -&gt; Classified as <strong>Healthy / Normal Weight</strong> (18.5–24.9).</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Always convert height from centimetres to <strong>metres</strong> before squaring in BMI (e.g., <code>175 cm = 1.75 m</code>)! Also remember <strong>Fats</strong> yield more than double the energy per gram (<span class="note-formula">9 kcal/g</span>) compared to Carbs and Proteins (<span class="note-formula">4 kcal/g</span>), and <strong>ADEK</strong> are fat-soluble while <strong>B &amp; C</strong> are water-soluble.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 5 — Nutrients, Vitamins, Minerals & BMI Quick Sheet",
          description:
            "Caloric yields, fat vs water soluble vitamins, mineral deficiencies, and BMI classification cutoffs.",
          htmlContent: `
            <h2>Sports Nutrition Rapid Reference</h2>
            <ul>
              <li><strong>Caloric Yields:</strong> Carbs = <code>4 kcal/g</code> | Protein = <code>4 kcal/g</code> | Fat = <code>9 kcal/g</code> | Water &amp; Fibre = <code>0 kcal</code>.</li>
              <li><strong>Fat-Soluble Vitamins:</strong> A, D, E, K (stored in liver/adipose). <strong>Water-Soluble:</strong> B-complex, C (excreted daily).</li>
              <li><strong>Key Deficiencies:</strong> Vit C -&gt; Scurvy; Vit D -&gt; Rickets; Iron -&gt; Anaemia; Iodine -&gt; Goitre; Vit K -&gt; Delayed clotting.</li>
              <li><strong>BMI Formula:</strong> <code>kg / m^2</code> | Healthy = <code>18.5–24.9</code> | Overweight = <code>25–29.9</code> | Obese &gt;= <code>30</code>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "An athlete weighs 64 kg and is 160 cm (1.60 m) tall. What is their BMI and WHO weight category?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20.0 kg/m^2 — Normal Weight" },
            { id: "b", text: "25.0 kg/m^2 — Overweight" },
            { id: "c", text: "22.5 kg/m^2 — Normal Weight" },
            { id: "d", text: "40.0 kg/m^2 — Obese" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "BMI = 64 / (1.60)^2 = 64 / 2.56 = 25.0 kg/m^2, which falls at the start of the Overweight range (25.0–29.9).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which set consists strictly of Fat-Soluble Vitamins?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vitamins B1, B12, and C" },
            { id: "b", text: "Vitamins A, D, E, and K" },
            { id: "c", text: "Vitamins C, D, and B6" },
            { id: "d", text: "Vitamins A, B2, and C" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Vitamins A, D, E, and K are fat-soluble; Vitamin B-complex and Vitamin C are water-soluble.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Roughage (dietary fibre) and water are classified as non-nutritive components of diet because they supply zero calories, yet remain essential for digestion and thermoregulation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Water, dietary fibre, phytochemicals, and natural flavour/colour compounds provide no caloric energy (non-nutritive) while performing vital physiological roles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding Macronutrients and Food Intolerance?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "One gram of fat yields 9 kcal, more than double the 4 kcal/g yielded by carbohydrates or proteins" },
            { id: "b", text: "Food intolerance is a digestive difficulty (such as lactase deficiency), unlike food allergy which involves an immune reaction" },
            { id: "c", text: "Iron deficiency reduces haemoglobin synthesis and causes anaemia, impairing oxygen delivery in athletes" },
            { id: "d", text: "Drinking plain water during meals automatically converts dietary carbohydrates into body fat" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "That drinking water during meals causes fat gain is a classic food myth. Statements a, b, and c are scientifically accurate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Deficiency of which vitamin impairs collagen synthesis, delays wound healing, and leads to bleeding gums (Scurvy)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vitamin A" },
            { id: "b", text: "Vitamin C" },
            { id: "c", text: "Vitamin D" },
            { id: "d", text: "Vitamin K" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Vitamin C (ascorbic acid) is essential for collagen formation and immunity; its deficiency causes Scurvy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Test and Measurement in Sports",
      description:
        "SAI Khelo India Fitness Assessment (Ages 5–8 & 9–18), Rikli and Jones Senior Citizen Fitness Test (all 6 items), Harvard Step Test (Cardiovascular Fitness Index), and Johnson-Metheny Motor Educability.",
      htmlContent: `
        <h2>1. Learning Objectives & Fitness Assessment Batteries</h2>
        <p>Standardized fitness tests measure baseline physical capabilities, track training progress, and identify talent objectively. CBSE Class 12 focuses on three landmark test batteries: <strong>SAI Khelo India Fitness Assessment</strong>, <strong>Rikli &amp; Jones Senior Citizen Fitness Test</strong>, and <strong>Harvard Step Test / Johnson-Metheny</strong>.</p>

        <h2>2. SAI Khelo India Fitness Assessment (School Students)</h2>
        <table>
          <thead><tr><th>Age Group</th><th>Test Items</th><th>Fitness Component Measured</th></tr></thead>
          <tbody>
            <tr><td><strong>Ages 5–8 yrs (Classes 1–3)</strong></td><td>1. <strong>BMI</strong><br/>2. <strong>Flamingo Balance Test</strong> (60 s one-leg beam stand)<br/>3. <strong>Plate Tapping Test</strong> (25 full cycles)</td><td>Body Composition; Static Balance; Speed &amp; Limb Coordination</td></tr>
            <tr><td><strong>Ages 9–18 yrs (Classes 4–12)</strong></td><td>1. <strong>BMI</strong><br/>2. <strong>50m Standing Start Dash</strong><br/>3. <strong>600m Run/Walk</strong><br/>4. <strong>Sit &amp; Reach Test</strong><br/>5. <strong>Partial Curl-Up</strong> (30 s)<br/>6. <strong>Push-Ups (Boys) / Modified Push-Ups (Girls)</strong></td><td>Body Comp; Speed; Cardiovascular Endurance; Lower-back/Hamstring Flexibility; Abdominal Strength; Upper-body Strength Endurance</td></tr>
          </tbody>
        </table>

        <h2>3. Rikli & Jones Senior Citizen Fitness Test (6-Item Battery)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Functional Fitness for Ages 60–94 (Know Every Item & What It Measures!)</span>
          <ol>
            <li><strong>Chair Stand Test (30 s):</strong> Lower-body strength (full stands from armless chair in 30 seconds).</li>
            <li><strong>Arm Curl Test (30 s):</strong> Upper-body strength (5 lb dumbbell for women / 8 lb for men).</li>
            <li><strong>Chair Sit &amp; Reach Test:</strong> Lower-body (hamstring) flexibility (distance in inches/cm past or short of toes).</li>
            <li><strong>Back Scratch Test:</strong> Upper-body (shoulder) flexibility (gap or overlap between middle fingers behind back).</li>
            <li><strong>8-Foot Up &amp; Go Test:</strong> Agility, speed, and dynamic balance (time to stand, walk around cone at 8 ft, and sit back).</li>
            <li><strong>6-Minute Walk Test (or 2-Min Step Test):</strong> Aerobic endurance (total distance walked in 6 minutes along 50-yard course).</li>
          </ol>
        </div>

        <h2>4. Harvard Step Test & Johnson-Metheny Test</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Cardiovascular Efficiency & Motor Educability</span>
          <p><strong>Harvard Step Test (Brouha, 1943):</strong> Step up and down on a <strong>20-inch (men) / 16-inch (women)</strong> bench at <strong>30 steps/min for 5 minutes (300 s)</strong>. Count heartbeats during 3 recovery windows: <code>1–1.5 min</code> (Pulse 1), <code>2–2.5 min</code> (Pulse 2), and <code>3–3.5 min</code> (Pulse 3).</p>
          <p><span class="note-formula">Fitness Index (Long Form) = (100 x Test Duration in sec) / (2 x Sum of 3 Recovery Pulse Counts)</span></p>
          <p><strong>Johnson–Metheny Test:</strong> Measures neuromuscular motor educability via four stunts on a 15-ft mat: <em>Front Roll, Back Roll, Jumping Half-Turns, Jumping Full-Turns</em>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Numerical — Harvard Step Test Fitness Index</span>
          <p>A student completes the full <strong>300 seconds</strong> step test. Recovery pulse counts are: 1–1.5 min = <strong>65</strong>, 2–2.5 min = <strong>55</strong>, 3–3.5 min = <strong>50</strong>.</p>
          <p><span class="note-formula">Fitness Index = (100 x 300) / [2 x (65 + 55 + 50)] = 30000 / (2 x 170) = 30000 / 340 = 88.24</span> (Good/High Average fitness).</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Keep the two age bands of Khelo India crystal clear: <strong>Flamingo Balance</strong> &amp; <strong>Plate Tapping</strong> belong to <strong>5–8 years</strong> (NOT 9–18!). In Rikli &amp; Jones, remember the dumbbell weights: <strong>5 lbs (women) / 8 lbs (men)</strong> for Arm Curl, and <strong>8 feet</strong> for Up &amp; Go!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 6 — Khelo India, Rikli-Jones & Harvard Step Quick Sheet",
          description:
            "Complete test-to-component mapping and Harvard Step Test formula for board numericals and MCQs.",
          htmlContent: `
            <h2>Fitness Testing Master Lookup</h2>
            <ul>
              <li><strong>Khelo India (5–8 yrs):</strong> BMI, Flamingo Balance (static balance), Plate Tapping (limb speed/coordination).</li>
              <li><strong>Khelo India (9–18 yrs):</strong> BMI, 50m Dash (speed), 600m Run/Walk (endurance), Sit &amp; Reach (flexibility), Partial Curl-Up (core), Push-Ups/Modified (upper strength).</li>
              <li><strong>Rikli &amp; Jones (Seniors):</strong> Chair Stand (lower strength), Arm Curl (upper strength, 5/8 lb), Chair Sit &amp; Reach (lower flex), Back Scratch (shoulder flex), 8-Ft Up &amp; Go (agility), 6-Min Walk (aerobic).</li>
              <li><strong>Harvard Step Index:</strong> <code>(100 * duration_sec) / (2 * (P1 + P2 + P3))</code>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which fitness tests are part of the SAI Khelo India Fitness Assessment specifically for children aged 5 to 8 years (Classes 1–3)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Body Mass Index (BMI)" },
            { id: "b", text: "Flamingo Balance Test" },
            { id: "c", text: "Plate Tapping Test" },
            { id: "d", text: "600m Run/Walk and Partial Curl-Up" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Ages 5–8 undergo BMI, Flamingo Balance, and Plate Tapping. The 600m Run/Walk and Partial Curl-Up belong to the 9–18 years battery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the Rikli and Jones Senior Citizen Fitness Test, which item evaluates agility, speed, and dynamic balance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Back Scratch Test" },
            { id: "b", text: "8-Foot Up and Go Test" },
            { id: "c", text: "Arm Curl Test" },
            { id: "d", text: "Chair Sit and Reach Test" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The 8-Foot Up and Go Test times how quickly a senior stands up, walks 8 feet around a cone, and returns to a seated position—measuring agility and dynamic balance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student performs the Harvard Step Test for 300 seconds with recovery pulse counts of 60, 50, and 40 during 1–1.5, 2–2.5, and 3–3.5 minutes. What is their Fitness Index?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50.0" },
            { id: "b", text: "100.0" },
            { id: "c", text: "75.0" },
            { id: "d", text: "85.0" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Fitness Index = (100 x 300) / (2 x (60 + 50 + 40)) = 30000 / (2 x 150) = 30000 / 300 = 100.0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In the Rikli & Jones Arm Curl Test, both men and women use an identical 10-pound dumbbell for 60 seconds.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Arm Curl Test lasts 30 seconds and uses a 5-pound dumbbell for women and an 8-pound dumbbell for men.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the Back Scratch Test in the Rikli and Jones battery measure?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Upper-body (shoulder) flexibility" },
            { id: "b", text: "Aerobic lung capacity" },
            { id: "c", text: "Hamstring and ankle strength" },
            { id: "d", text: "Static abdominal endurance" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Back Scratch Test measures upper-body/shoulder range of motion by measuring how close one hand reaches the other behind the back.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Physiology and Injuries in Sport",
      description:
        "Physiological factors determining strength/speed/endurance/flexibility, Cardiovascular & Respiratory adaptations (VO2 max, Stroke Volume, Cardiac Output), Muscle Fibres, and Soft/Hard Tissue Injuries + PRICE.",
      htmlContent: `
        <h2>1. Learning Objectives & Muscle Fibre Types</h2>
        <p>Exercise physiology explains how muscular, cardiovascular, and respiratory systems adapt to regular training. Skeletal muscle contains two primary fibre types whose genetic ratio strongly influences athletic specialization:</p>
        <ul>
          <li><strong>Slow-Twitch Fibres (Type I, Red):</strong> High myoglobin &amp; mitochondria; contract slowly, resist fatigue; ideal for <strong>aerobic endurance</strong> (marathon, 10,000 m, cycling).</li>
          <li><strong>Fast-Twitch Fibres (Type II, White):</strong> High glycolytic enzymes &amp; rapid force; fatigue quickly; ideal for <strong>explosive anaerobic power</strong> (100 m sprint, shot put, high jump).</li>
        </ul>

        <h2>2. Cardiovascular & Respiratory Adaptations to Exercise</h2>
        <table>
          <thead><tr><th>Physiological Parameter</th><th>Formula / Definition</th><th>Long-Term Training Effect</th></tr></thead>
          <tbody>
            <tr><td><strong>Stroke Volume (SV)</strong></td><td>Blood pumped per beat by left ventricle (~70 mL rest)</td><td><strong>Increases</strong> (cardiac hypertrophy) -&gt; 100+ mL rest, 160+ mL exercise</td></tr>
            <tr><td><strong>Resting Heart Rate (HR)</strong></td><td>Beats per minute (~72 bpm untrained)</td><td><strong>Decreases</strong> (athletic bradycardia, ~45–55 bpm)</td></tr>
            <tr><td><strong>Cardiac Output (Q)</strong></td><td><span class="note-formula">Cardiac Output = HR x Stroke Volume</span> (~5 L/min rest)</td><td>Maximal Q jumps from ~20 L/min to 30–35 L/min</td></tr>
            <tr><td><strong>VO2 Max &amp; Tidal Volume</strong></td><td>Max O2 uptake (mL/kg/min); Air per normal breath (~500 mL)</td><td>Both <strong>increase</strong>; vital capacity &amp; alveolar capillary density rise</td></tr>
          </tbody>
        </table>

        <h2>3. Sports Injuries: Classification & PRICE Protocol</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Soft Tissue vs Hard Tissue (Bone & Joint) Injuries</span>
          <ul>
            <li><strong>Soft Tissue Injuries:</strong> <strong>Abrasion</strong> (skin scrape), <strong>Contusion</strong> (bruise/bleeding under intact skin from blunt blow), <strong>Laceration</strong> (jagged tear), <strong>Incision</strong> (clean cut), <strong>Sprain</strong> (stretched/torn <strong>ligament</strong>—bone-to-bone), <strong>Strain</strong> (stretched/torn <strong>muscle or tendon</strong>—muscle-to-bone).</li>
            <li><strong>Hard Tissue Injuries:</strong> <strong>Dislocation</strong> (bone slips out of joint socket). <strong>Fractures:</strong> <em>Greenstick</em> (partial bend/crack in children), <em>Comminuted</em> (shattered into 3+ fragments), <em>Transverse</em> (straight across), <em>Oblique</em> (diagonal), <em>Impacted</em> (broken ends driven into each other).</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Immediate First-Aid: The PRICE Protocol (Acute Soft Tissue Injury)</span>
          <ol>
            <li><strong>P — Protection:</strong> Stop play immediately; splint/shield the injured limb from further impact.</li>
            <li><strong>R — Rest:</strong> Immobilize area for 24–48 hours to prevent internal re-bleeding.</li>
            <li><strong>I — Ice:</strong> Apply wrapped cold pack 15–20 min every 2–3 hrs (vasoconstriction curbs swelling &amp; pain).</li>
            <li><strong>C — Compression:</strong> Wrap gently with elastic crepe bandage from distal to proximal to limit oedema.</li>
            <li><strong>E — Elevation:</strong> Raise injured limb above heart level using pillows to promote venous drainage.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Numerical — Cardiac Output Comparison</span>
          <p>An untrained person has resting HR = <code>72 bpm</code>, SV = <code>70 mL</code> -&gt; <span class="note-formula">Q = 72 x 70 = 5,040 mL/min (~5.04 L/min)</span>. An endurance runner at rest has HR = <code>50 bpm</code>, SV = <code>100 mL</code> -&gt; <span class="note-formula">Q = 50 x 100 = 5,000 mL/min (~5.0 L/min)</span>—delivering the same resting flow with far less cardiac strain!</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Mnemonic for the #1 injury confusion: <strong>S</strong>p<strong>r</strong>ain = Ligament (connects bone to bone; e.g., twisted ankle), <strong>St</strong>rain = Muscle/<strong>T</strong>endon ("<strong>T</strong>" for <strong>T</strong>endon!). Also never apply heat or massage during the first 48 hours of an acute sprain—use <strong>PRICE</strong> (Ice), not heat!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 7 — Physiology Formulas, Injuries & PRICE Sheet",
          description:
            "Key physiological parameters, Sprain vs Strain, Fracture types, and PRICE protocol summary.",
          htmlContent: `
            <h2>Physiology & First-Aid Rapid Reference</h2>
            <ul>
              <li><strong>Cardiac Output:</strong> <code>Q = HR x SV</code>; training lowers resting HR and raises SV &amp; VO2 max.</li>
              <li><strong>Muscle Fibres:</strong> Type I (Slow-twitch, red, aerobic); Type II (Fast-twitch, white, anaerobic sprint/power).</li>
              <li><strong>Sprain vs Strain:</strong> Sprain = Ligament injury; Strain = Muscle or Tendon injury.</li>
              <li><strong>Greenstick Fracture:</strong> Incomplete bend/crack common in soft bones of children.</li>
              <li><strong>PRICE:</strong> Protection, Rest, Ice, Compression, Elevation (first 48 hours).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which soft-tissue injury specifically involves stretching or tearing of a ligament (the tissue connecting bone to bone at a joint)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Strain" },
            { id: "b", text: "Sprain" },
            { id: "c", text: "Contusion" },
            { id: "d", text: "Abrasion" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Sprain is an injury to a ligament (commonly ankle or knee), whereas a Strain injures a muscle or tendon.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During maximal exercise, an athlete's Heart Rate reaches 190 bpm and Stroke Volume reaches 150 mL. What is their Cardiac Output?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "28.5 Litres/minute" },
            { id: "b", text: "15.0 Litres/minute" },
            { id: "c", text: "34.0 Litres/minute" },
            { id: "d", text: "5.0 Litres/minute" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Cardiac Output = HR x SV = 190 x 150 mL/min = 28,500 mL/min = 28.5 L/min.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Regular long-term aerobic endurance training increases resting Heart Rate and decreases Stroke Volume.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Endurance training enlarges and strengthens the left ventricle, INCREASING Stroke Volume and DECREASING resting Heart Rate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are CORRECT regarding Sports Injuries and Muscle Fibres?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A Greenstick fracture is a partial bend/crack commonly seen in children whose bones are still pliable" },
            { id: "b", text: "In the PRICE protocol, 'I' stands for Ice and 'E' stands for Elevation above heart level" },
            { id: "c", text: "Slow-twitch (Type I) muscle fibres are rich in mitochondria and suit marathon runners" },
            { id: "d", text: "A Comminuted fracture occurs when a bone bends without breaking into fragments" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A Comminuted fracture shatters the bone into three or more fragments. Statements a, b, and c are accurate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which fracture occurs when a bone shatters into three or more separate fragments due to high-impact trauma?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Greenstick fracture" },
            { id: "b", text: "Comminuted fracture" },
            { id: "c", text: "Transverse fracture" },
            { id: "d", text: "Hairline stress fracture" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a Comminuted fracture, the bone breaks or crushes into multiple (3+) pieces.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Biomechanics and Sports",
      description:
        "Newton's Three Laws of Motion in sports, Human Levers (Class I, II, III), Equilibrium & Centre of Gravity, Friction types & optimization, and Projectile Trajectory.",
      htmlContent: `
        <h2>1. Learning Objectives & Newton's Laws in Sports</h2>
        <p><strong>Biomechanics</strong> applies mechanical principles to living movement to maximize athletic efficiency and prevent injury. Every throw, sprint, and jump obeys <strong>Newton's Three Laws of Motion</strong>:</p>
        <ul>
          <li><strong>1st Law (Inertia):</strong> A body stays at rest or constant velocity unless acted on by an external force. <em>Sports example:</em> Sprinters stay stationary in starting blocks until leg extension overcomes inertia; a rolling football stops due to grass friction.</li>
          <li><strong>2nd Law (Acceleration, <span class="note-formula">F = m x a</span>):</strong> Acceleration is proportional to net force and inversely proportional to mass. <em>Sports example:</em> Pushing a 7.26 kg shot put requires greater force than throwing a 156 g cricket ball for equal acceleration; wicketkeepers pull hands back to increase stopping time and cut impact force.</li>
          <li><strong>3rd Law (Action–Reaction):</strong> Every action has an equal and opposite reaction. <em>Sports example:</em> Swimmers push water backward to propel forward; basketball players press downward on court to jump upward.</li>
        </ul>

        <h2>2. Levers in the Human Body (Class I, II & III)</h2>
        <table>
          <thead><tr><th>Lever Class</th><th>Middle Component (Mnemonic: 1-2-3 = F-L-E)</th><th>Mechanical Advantage</th><th>Human Body &amp; Sports Example</th></tr></thead>
          <tbody>
            <tr><td><strong>Class I</strong></td><td><strong>Fulcrum (F)</strong> in middle (<code>L — F — E</code>)</td><td>Balanced force or speed depending on arm lengths</td><td>Head nodding at atlas joint (neck flexion/extension); see-saw; triceps extension</td></tr>
            <tr><td><strong>Class II</strong></td><td><strong>Load / Resistance (L)</strong> in middle (<code>F — L — E</code>)</td><td><strong>Force Advantage</strong> (&gt;1; lifts heavy load easily)</td><td>Standing on tiptoes / calf raise (ball of foot = F, body weight = L, gastrocnemius = E); push-up</td></tr>
            <tr><td><strong>Class III</strong></td><td><strong>Effort (E)</strong> in middle (<code>F — E — L</code>)</td><td><strong>Speed &amp; Range Advantage</strong> (&lt;1; most common in human body!)</td><td><strong>Bicep curl</strong> (elbow = F, biceps insertion = E, dumbbell = L); kicking a football; rowing/cricket bat</td></tr>
          </tbody>
        </table>

        <h2>3. Equilibrium, Friction & Projectile Motion</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Centre of Gravity (COG) & Stability Principles</span>
          <ul>
            <li><strong>Static Equilibrium:</strong> Sum of forces = 0 at rest (handstand, archery aim). <strong>Dynamic Equilibrium:</strong> Balanced while moving (cartwheel, skiing).</li>
            <li><strong>Stability Increases When:</strong> (1) <strong>COG is lowered</strong> (wrestler bending knees); (2) <strong>Base of Support is widened</strong> (boxer's staggered stance); (3) Body mass is greater; (4) Line of gravity stays inside base.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Friction & Projectile Trajectory</span>
          <p><strong>Friction:</strong> Opposes relative sliding motion (Static &gt; Sliding &gt; Rolling). Beneficial in spikes on track, gymnastic chalk, and tyre tread; reduced intentionally via ice-skate blades, waxing skis, and aerodynamic cycling helmets.</p>
          <p><strong>Projectile Factors:</strong> Horizontal range depends on (1) <strong>Initial Velocity</strong>, (2) <strong>Angle of Release</strong> (theoretically <span class="note-formula">45 deg</span> on level ground; slightly ~40–42° in shot put because release height &gt; landing height!), (3) <strong>Height of Release</strong>, (4) <strong>Gravity</strong>, and (5) <strong>Air Resistance / Spin</strong> (Magnus effect).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Application — Why Shot Putters Release Near 41° Instead of 45°</span>
          <p>When launch height equals landing height, <span class="note-formula">45 deg</span> maximizes range. However, a shot putter releases the sphere ~2 m above the ground! Because launch height exceeds landing height, a slightly flatter angle (~40–42°) balances horizontal speed and flight time for maximum throw distance.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Use the golden mnemonic <strong>"1-2-3 = F-L-E"</strong> (Class 1: <strong>F</strong>ulcrum middle; Class 2: <strong>L</strong>oad middle; Class 3: <strong>E</strong>ffort middle). Class <strong>III</strong> is the most abundant lever in human limbs because sports prioritize high distal speed over heavy mechanical leverage!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 8 — Newton's Laws, Levers (F-L-E) & Projectile Quick Sheet",
          description:
            "Mnemonic table for Lever Classes I/II/III, stability rules, and projectile factors.",
          htmlContent: `
            <h2>Biomechanics Rapid Reference</h2>
            <ul>
              <li><strong>Levers (1-2-3 = F-L-E):</strong> Class I (Fulcrum mid: neck nod); Class II (Load mid: calf raise/tiptoes); Class III (Effort mid: bicep curl, kicking—speed advantage).</li>
              <li><strong>Newton's Laws:</strong> 1st = Inertia (starting block); 2nd = <code>F = m*a</code> (catching ball with soft hands); 3rd = Action-Reaction (swimming stroke, jump).</li>
              <li><strong>Stability:</strong> Lower COG + Wider Base of Support = Greater Stability.</li>
              <li><strong>Projectile:</strong> <code>45 deg</code> max range on level ground; affected by velocity, angle, height, gravity, and air resistance.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which class of lever is represented during a dumbbell bicep curl at the elbow joint, and what mechanical advantage does it provide?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Class I lever — equal force and speed" },
            { id: "b", text: "Class II lever — heavy load lifting advantage" },
            { id: "c", text: "Class III lever — speed and range of motion advantage" },
            { id: "d", text: "Class IV lever — zero friction" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a bicep curl, the elbow is the Fulcrum, the biceps tendon inserts in the middle (Effort), and the dumbbell in the hand is the Load (F-E-L = Class III), prioritizing speed and range.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A wicketkeeper pulls their hands backward while catching a fast cricket ball to increase stopping time and reduce impact force. Which of Newton's Laws directly explains this technique?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "First Law (Law of Inertia)" },
            { id: "b", text: "Second Law (Law of Acceleration / Momentum change, F = ma)" },
            { id: "c", text: "Third Law (Action–Reaction)" },
            { id: "d", text: "Law of Universal Gravitation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "By increasing impact duration Δt, the deceleration (a = Δv/Δt) decreases, reducing the force F = m*a felt by the hands (Newton's Second Law).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Raising one's Centre of Gravity and narrowing the base of support increases static stability in wrestling and judo.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Stability increases when the Centre of Gravity is LOWERED and the base of support is WIDENED.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding Levers, Friction, and Projectile Motion?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Standing on tiptoes (calf raise) is a Class II lever with Load between Fulcrum and Effort" },
            { id: "b", text: "Rolling friction is generally smaller than sliding friction" },
            { id: "c", text: "When release height equals landing height in vacuum, 45° produces maximum horizontal projectile range" },
            { id: "d", text: "Gymnasts apply magnesium carbonate chalk on hands solely to eliminate all friction" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Gymnasts use chalk to INCREASE grip friction and absorb sweat—not eliminate it. Statements a, b, and c are biomechanically sound.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is Class III the most common lever system found in the human musculoskeletal system?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Human sports require rapid limb speed and wide range of motion at the hands and feet" },
            { id: "b", text: "Class III levers produce the highest possible force multiplication with minimal muscle contraction" },
            { id: "c", text: "Bones cannot form Class I or Class II levers anywhere in the body" },
            { id: "d", text: "It keeps the Centre of Gravity outside the body" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because muscles insert close to joints (Effort in middle), a small muscle shortening produces fast, wide movement at the distal end (hand/foot).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Psychology and Sports",
      description:
        "Personality theories (Jung's classification, Sheldon's somatotypes, Big Five OCEAN model), Motivation (Intrinsic vs Extrinsic) & Goal Setting, Aggression types, and Psychological Attributes (Self-Esteem, Mental Imagery, Self-Talk).",
      htmlContent: `
        <h2>1. Learning Objectives & Personality Frameworks</h2>
        <p>Sports psychology optimizes focus, resilience, and motivation under competitive pressure. You must master three classic personality classifications plus aggression and mental-skills techniques:</p>

        <table>
          <thead><tr><th>Theory / Author</th><th>Categories / Dimensions</th><th>Sports Relevance</th></tr></thead>
          <tbody>
            <tr><td><strong>Carl Jung</strong></td><td><strong>Introvert</strong> (quiet, solitary focus), <strong>Extrovert</strong> (outgoing, social energy), <strong>Ambivert</strong> (balanced mix)</td><td>Introverts often excel in precision individual sports (archery/shooting); extroverts thrive in interactive team sports</td></tr>
            <tr><td><strong>William Sheldon (Somatotypes)</strong></td><td><strong>Endomorph</strong> (round, soft, high fat), <strong>Mesomorph</strong> (muscular, broad shoulders), <strong>Ectomorph</strong> (lean, tall, slender)</td><td>Endomorphs: sumo/heavyweight throws; Mesomorphs: sprinters, gymnastics, football; Ectomorphs: marathon, high jump</td></tr>
            <tr><td><strong>Big Five Model (OCEAN)</strong></td><td><strong>O</strong>penness, <strong>C</strong>onscientiousness, <strong>E</strong>xtraversion, <strong>A</strong>greeableness, <strong>N</strong>euroticism</td><td>High <strong>Conscientiousness</strong> predicts disciplined training; low <strong>Neuroticism</strong> predicts calm clutch performance</td></tr>
          </tbody>
        </table>

        <h2>2. Motivation & Goal-Setting Techniques</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Intrinsic vs Extrinsic Motivation & SMART Goals</span>
          <ul>
            <li><strong>Intrinsic Motivation:</strong> Driven from within—joy of mastery, personal pride, love of sport (most durable long-term).</li>
            <li><strong>Extrinsic Motivation:</strong> Driven by external rewards—medals, trophies, prize money, applause, fear of punishment.</li>
            <li><strong>Motivation Techniques:</strong> <strong>SMART Goal Setting</strong> (Specific, Measurable, Achievable, Realistic, Time-bound), positive feedback, spectators/crowds, motivational music, role models, and knowledge of results.</li>
          </ul>
        </div>

        <h2>3. Types of Aggression & Mental Preparation Skills</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Hostile vs Instrumental Aggression vs Assertive Behaviour</span>
          <ul>
            <li><strong>Hostile (Reactive) Aggression:</strong> Primary aim is to <em>inflict physical or psychological harm</em> driven by anger (e.g., retaliatory elbow or tackling maliciously—illegal and penalized).</li>
            <li><strong>Instrumental Aggression:</strong> Forceful contact used as a <em>means to achieve a sporting goal</em> (e.g., hard legal rugby tackle or aggressive boxing punch without personal malice).</li>
            <li><strong>Assertive Behaviour:</strong> High-energy, legitimate verbal/physical effort within rules with <em>zero intent to harm</em> (e.g., intense court defence or sledging-free hustle).</li>
          </ul>
          <p><strong>Psychological Attributes:</strong> <strong>Self-Esteem</strong> (self-worth), <strong>Mental Imagery</strong> (visualizing flawless execution before play), <strong>Self-Talk</strong> (positive instructional cues like <em>"smooth release"</em>), and <strong>Goal Setting</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Case Study — Distinguishing Aggression & Personality</span>
          <p><strong>Case:</strong> In a hockey final, Player X delivers a hard legal shoulder check to win possession (Case A), while Player Y swings a stick at an opponent out of frustration after conceding a goal (Case B).</p>
          <p><strong>Analysis:</strong> Case A = <strong>Instrumental Aggression</strong> (force used to achieve a tactical goal); Case B = <strong>Hostile Aggression</strong> (anger-driven intent to injure).</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Remember <strong>OCEAN</strong> accurately: <strong>N</strong> stands for <strong>Neuroticism</strong> (emotional instability/anxiety), NOT "Neutrality"! Also distinguish Sheldon's body types clearly: <strong>Endo</strong> = round/fat, <strong>Meso</strong> = muscular/athletic, <strong>Ecto</strong> = tall/thin.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 9 — OCEAN, Sheldon, Jung & Aggression Cheat Sheet",
          description:
            "Summary of personality models, Intrinsic vs Extrinsic motivation, and the 3 aggression types.",
          htmlContent: `
            <h2>Sports Psychology Rapid Matrix</h2>
            <ul>
              <li><strong>Jung:</strong> Introvert (inward), Extrovert (outward/team), Ambivert (balanced).</li>
              <li><strong>Sheldon:</strong> Endomorph (round), Mesomorph (muscular), Ectomorph (lean/linear).</li>
              <li><strong>Big Five (OCEAN):</strong> Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism.</li>
              <li><strong>Aggression:</strong> Hostile (intent to harm) vs Instrumental (force to win goal) vs Assertive (legal high effort, no intent to harm).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "In the Big Five personality model (OCEAN), which trait reflects discipline, organization, punctuality, and goal-directed persistence in training?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Neuroticism" },
            { id: "b", text: "Conscientiousness" },
            { id: "c", text: "Agreeableness" },
            { id: "d", text: "Openness to Experience" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Conscientiousness measures self-discipline, thoroughness, and goal persistence—strongly predicting consistent athletic practice.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to William Sheldon's somatotype classification, which body type is characterized by broad shoulders, narrow waist, well-developed musculature, and natural suitability for sprinting and gymnastics?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Endomorph" },
            { id: "b", text: "Mesomorph" },
            { id: "c", text: "Ectomorph" },
            { id: "d", text: "Ambivert" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mesomorphs possess athletic muscular builds suited to power, speed, and agility sports; Endomorphs are rounder and Ectomorphs are lean/linear.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Playing for cash prizes, trophies, and social fame is an example of Intrinsic Motivation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. External rewards such as prize money, medals, and praise represent Extrinsic Motivation; Intrinsic Motivation comes from internal enjoyment and self-mastery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately distinguish types of sporting behaviour and mental skills?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hostile aggression is driven by anger with the primary goal of injuring or harming an opponent" },
            { id: "b", text: "Instrumental aggression uses forceful physical contact purely as a tactical means to achieve a sporting objective" },
            { id: "c", text: "Mental imagery involves rehearsing a skill vividly in one's mind before physical execution" },
            { id: "d", text: "Carl Jung classified people physically into Endomorph, Mesomorph, and Ectomorph" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "William Sheldon (not Carl Jung) proposed Endomorph/Mesomorph/Ectomorph; Carl Jung proposed Introvert/Extrovert/Ambivert.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A marathon runner visualizing themselves maintaining relaxed stride rhythm over the final 5 km before race morning is practicing which psychological skill?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mental Imagery" },
            { id: "b", text: "Hostile Aggression" },
            { id: "c", text: "Neuroticism" },
            { id: "d", text: "Extrinsic Punishment" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mental Imagery (visualization) reinforces neural motor pathways and builds confidence prior to competition.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Training in Sports",
      description:
        "Talent Identification & Periodization (Micro, Meso, Macro cycles), Strength (Isometric, Isotonic, Isokinetic), Endurance (Continuous, Interval, Fartlek), Speed, Flexibility (Static/Dynamic/PNF) & Coordinative Abilities.",
      htmlContent: `
        <h2>1. Learning Objectives & Periodization Cycles</h2>
        <p>Scientific sports training systematically builds peak performance while preventing overtraining. <strong>Periodization</strong> divides the training calendar into three nested cycles, alongside structured <strong>Talent Identification</strong> (screening motor traits early) and <strong>Circuit Training</strong>:</p>
        <ul>
          <li><strong>Macrocycle:</strong> Longest plan spanning <strong>several months to 1–4 years</strong> (e.g., an annual season or Olympic cycle) divided into Preparatory, Competition, and Transition phases.</li>
          <li><strong>Mesocycle:</strong> Medium block lasting <strong>2 to 6 weeks</strong> targeting one specific adaptation (e.g., aerobic base or maximum strength).</li>
          <li><strong>Microcycle:</strong> Shortest weekly block lasting <strong>3 to 10 days</strong> detailing daily workouts and recovery.</li>
        </ul>

        <h2>2. Strength, Endurance, Speed & Flexibility Methods</h2>
        <table>
          <thead><tr><th>Motor Component</th><th>Sub-Types / Methods</th><th>Key Mechanism &amp; Sports Example</th></tr></thead>
          <tbody>
            <tr><td><strong>Strength</strong><br/>(Max, Explosive, Endurance)</td><td><strong>Isometric</strong> (no visible length change)<br/><strong>Isotonic</strong> (concentric/eccentric movement)<br/><strong>Isokinetic</strong> (constant angular velocity on Cybex)</td><td><strong>Isometric:</strong> Plank, pushing wall (rehab); <strong>Isotonic:</strong> Squats, dumbbell curls; <strong>Isokinetic:</strong> Specialized machines resisting equally throughout ROM</td></tr>
            <tr><td><strong>Endurance</strong><br/>(Basic, Speed, Strength)</td><td><strong>Continuous</strong> (steady slow/fast pace, no rest)<br/><strong>Interval</strong> (incomplete recovery—<em>heart rate 180 -&gt; 120 bpm</em>)<br/><strong>Fartlek</strong> ("Speed Play" in varied natural terrain)</td><td>Continuous builds aerobic base; Interval trains heart &amp; lactate tolerance; <strong>Fartlek</strong> (developed by Gösta Holmér, Sweden) varies pace across hills/trails</td></tr>
            <tr><td><strong>Speed</strong></td><td><strong>Acceleration Runs</strong> (0 to max speed) &amp; <strong>Pace Runs</strong> (constant high speed over fixed distance)</td><td>Develops reaction ability, explosive start, and stride frequency</td></tr>
            <tr><td><strong>Flexibility</strong></td><td><strong>Passive</strong> (external aid) vs <strong>Active</strong> (own muscle force: <em>Static</em> &amp; <em>Dynamic</em>) + <strong>PNF</strong></td><td><strong>PNF</strong> (Proprioceptive Neuromuscular Facilitation): contract-relax stretch for maximal ROM gains</td></tr>
          </tbody>
        </table>

        <h2>3. Coordinative Abilities (7 Types)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Nervous System Control Over Movement</span>
          <ol>
            <li><strong>Orientation Ability:</strong> Determining body position in space/time (gymnast in mid-air flip).</li>
            <li><strong>Coupling Ability:</strong> Coordinating separate limb movements smoothly (badminton footwork + smash).</li>
            <li><strong>Reaction Ability:</strong> Simple (gun start in 100 m) vs Complex (table tennis return).</li>
            <li><strong>Balance Ability:</strong> Static (handstand) &amp; Dynamic (skating, wrestling).</li>
            <li><strong>Rhythm Ability:</strong> Observing and executing rhythmic timing (hurdles, synchronised swimming).</li>
            <li><strong>Adaptation Ability:</strong> Adjusting motor plan mid-action as opponent/terrain shifts.</li>
            <li><strong>Differentiation Ability:</strong> Achieving fine spatial/force accuracy (basketball free-throw touch).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example — Designing an Interval & Circuit Session</span>
          <p><strong>Interval Training Rule:</strong> Run 400 m at 85% effort until HR hits ~<strong>180 bpm</strong>; jog/walk gently until HR drops to <strong>120–130 bpm</strong> (incomplete recovery!), then repeat. Meanwhile, <strong>Circuit Training</strong> (Morgan &amp; Adamson, 1957) rotates across 6–10 stations (push-ups, jump squats, burpees, shuttle run) targeting alternating muscle groups.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Remember the root meanings of the three strength modes: <strong>Iso-metric</strong> = same length (no joint movement); <strong>Iso-tonic</strong> = same tension (visible joint shortening/lengthening); <strong>Iso-kinetic</strong> = same speed (Cybex/specialized machines). Also know that <strong>Fartlek</strong> literally means <strong>"Speed Play"</strong> in Swedish!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Chapter 10 — Periodization & Training Methods Quick Sheet",
          description:
            "Summary of Macro/Meso/Micro cycles, Strength trio, Endurance trio, and 7 Coordinative abilities.",
          htmlContent: `
            <h2>Sports Training Quick Revision</h2>
            <ul>
              <li><strong>Cycles:</strong> Macrocycle (months–years) &gt; Mesocycle (2–6 weeks) &gt; Microcycle (3–10 days).</li>
              <li><strong>Strength:</strong> Isometric (no movement, plank), Isotonic (concentric/eccentric weights), Isokinetic (constant speed machines).</li>
              <li><strong>Endurance:</strong> Continuous (no breaks), Interval (incomplete rest 180-&gt;120 bpm), Fartlek ("Speed Play", unscheduled pace shifts on natural terrain).</li>
              <li><strong>PNF Stretching:</strong> Contract–relax technique producing fastest flexibility gains.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which endurance training method literally translates from Swedish as 'Speed Play' and involves varying running pace organically across natural terrain like hills and trails?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Isokinetic Training" },
            { id: "b", text: "Fartlek Training" },
            { id: "c", text: "Slow Continuous Training" },
            { id: "d", text: "Isometric Training" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Developed by Gösta Holmér in Sweden, Fartlek ('Speed Play') blends continuous running with spontaneous fast/slow bursts over varied terrain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In an Isometric strength exercise such as holding a wall-sit or plank:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Muscle tension changes while overall muscle length and joint angle remain unchanged" },
            { id: "b", text: "The joint moves rapidly at a constant angular velocity on a hydraulic machine" },
            { id: "c", text: "The muscle visibly shortens and lengthens against a moving barbell" },
            { id: "d", text: "Heart rate must reach 220 bpm before starting" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Iso-metric' means same length: the muscle generates force without visible joint motion or external displacement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In sports training periodization, a Microcycle spans an entire year or Olympic quadrennial, whereas a Macrocycle lasts 3 to 7 days.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is the reverse: Macrocycle is the longest cycle (months to years), Mesocycle lasts weeks (2–6 weeks), and Microcycle is the shortest weekly cycle (3–10 days).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding Strength, Speed, Flexibility, and Coordinative training?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Isokinetic exercises maintain constant movement speed across the full range of motion using specialized machines" },
            { id: "b", text: "Interval training relies on incomplete recovery periods, resuming the next bout around ~120 bpm" },
            { id: "c", text: "PNF (Proprioceptive Neuromuscular Facilitation) combines passive stretch with isometric contraction to rapidly boost flexibility" },
            { id: "d", text: "Simple Reaction Ability refers to responding unpredictably to varied opponent fakes in badminton" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Responding to unpredictable opponent fakes is COMPLEX Reaction Ability; Simple Reaction Ability responds to a known signal like a 100 m starter gun. Statements a, b, and c are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which coordinative ability enables a basketball player to precisely calibrate the force and arc of a free throw, or a footballer to gauge pass weight?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Differentiation Ability" },
            { id: "b", text: "Rhythm Ability" },
            { id: "c", text: "Static Balance Ability" },
            { id: "d", text: "Simple Reaction Ability" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Differentiation Ability gives fine, economical accuracy in spatial, temporal, and force parameters of individual movement phases.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
