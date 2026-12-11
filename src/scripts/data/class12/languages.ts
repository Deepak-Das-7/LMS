import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS12_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "NCERT Class 12 English Core (2026–27) — Complete rationalized mastery of Flamingo (8 Prose + 5 Poetry) and Vistas (6 Supplementary) along with CBSE Board extract analysis, poetic devices, character sketches, and functional writing formats.",
  books: [
    {
      title: "Class 12 English Core — Flamingo, Vistas & Board Writing Compendium",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF guide summarizing all 19 rationalized Class 12 English chapters (Flamingo & Vistas), literary devices, central themes, character sketches, and CBSE writing formats (Notice, Invitations, Letter to Editor, Job Application, Article, Report).",
      fileName: "class12-english-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Flamingo Prose (Ch. 1 - 8): Themes & Key Takeaways",
          lines: [
            "1. The Last Lesson (Alphonse Daudet): Franco-Prussian War (1870-71); M. Hamel's final French lesson in Alsace; linguistic chauvinism vs cultural identity.",
            "2. Lost Spring (Anees Jung): Stolen childhood of Saheb-e-Alam (Seemapuri ragpickers) and Mukesh (Firozabad bangle-makers) trapped in poverty and middlemen exploitation.",
            "3. Deep Water (William Douglas): Overcoming hydro-phobia from YMCA pool near-drowning through systematic swimming coaching and willpower ('All we have to fear is fear itself').",
            "4. The Rattrap (Selma Lagerlof): Metaphor of the world as a rattrap; Edla Willmansson's selfless compassion transforms the peddler ('Captain von Stahle').",
            "5. Indigo (Louis Fischer): Champaran Satyagraha (1917); Rajkumar Shukla invites Gandhi; abolition of tinkathia 15% indigo sharecropping; civil disobedience & self-reliance.",
            "6. Poets and Pancakes (Asokamitran): Humorous memoir of Gemini Studios, Make-up Dept, Office Boy, Kothamangalam Subbu, Legal Adviser, MRA, and Stephen Spender.",
            "7. The Interview (Christopher Silvester & Umberto Eco): Ethics and paradoxes of celebrity interviews; Eco's 'interstices' (empty spaces) and success of The Name of the Rose.",
            "8. Going Places (A.R. Barton): Sophie's adolescent escapism and fantasy about footballer Danny Casey contrasted with Jansie's realism and her father's scepticism.",
          ],
        },
        {
          heading: "Flamingo Poetry (Ch. 9 - 13): Poetic Devices & Central Ideas",
          lines: [
            "9. My Mother at Sixty-six (Kamala Das): Fear of maternal ageing and separation; simile ('ashen like that of a corpse'), contrast of 'young trees sprinting' vs pale mother; parting smile.",
            "10. Keeping Quiet (Pablo Neruda): 12-second introspective silence for universal brotherhood, ecological pause, and 'green wars' critique; stillness != total inactivity.",
            "11. A Thing of Beauty (John Keats): Excerpt from Endymion; beauty as 'a joy forever', 'bower quiet', 'endless fountain of immortal drink' lifting despondence.",
            "12. A Roadside Stand (Robert Frost): Plight of rural poor ignored by 'polished traffic'; critique of 'greedy good-doers' and 'beneficent beasts of prey'; transferred epithet.",
            "13. Aunt Jennifer's Tigers (Adrienne Rich): Patriarchal oppression ('massive weight of Uncle's wedding band') vs fearless, prancing embroidered tigers enduring in art.",
          ],
        },
        {
          heading: "Vistas Supplementary (Ch. 14 - 19) & CBSE Writing Skills",
          lines: [
            "14. The Third Level (Jack Finney): Charley seeks 1894 Galesburg via Grand Central Station's imaginary Third Level to escape modern insecurity; Sam's first-day cover letter.",
            "15. The Tiger King (Kalki): Dramatic irony & satire on royal hubris; Maharaja of Pratibandapuram kills 99 tigers yet dies from a wooden toy tiger's sliver.",
            "16. Journey to the End of the Earth (Tishani Doshi): Students on Ice expedition to Antarctica aboard Akademik Shokalskiy; Gondwana history & phytoplankton warning.",
            "17. The Enemy (Pearl S. Buck): Dr. Sadao Hoki & Hana save wounded American POW Tom during WWII, rising above narrow nationalism to medical humanity.",
            "18. On the Face of It (Susan Hill): Acid-scarred Derry and tin-legged Mr. Lamb; overcoming isolation, fear, and societal prejudice.",
            "19. Memories of Childhood (Zitkala-Sa & Bama): Twin autobiographical accounts opposing cultural assimilation (cut hair) and caste untouchability (Annans's advice to study).",
            "Writing Formats (50/120-150 words): Notice (boxed, formal); Invitations (Card vs Letter) & Replies; Job Application (Cover Letter + Bio-data); Letter to Editor; Article & Report.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 English — Flamingo Prose Unit Exam",
      description:
        "Comprehensive CBSE Board assessment covering all 8 Flamingo prose chapters: themes, character analysis, and textual comprehension.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "The Last Lesson",
        "Lost Spring",
        "Deep Water",
        "The Rattrap",
        "Indigo",
        "Poets and Pancakes",
        "The Interview",
        "Going Places",
      ],
    },
    {
      title: "Class 12 English — Flamingo Poetry Unit Exam",
      description:
        "Assessment covering all 5 rationalized Flamingo poems, poetic devices, imagery, symbolism, and extract interpretation.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "My Mother at Sixty-six",
        "Keeping Quiet",
        "A Thing of Beauty",
        "A Roadside Stand",
        "Aunt Jennifer's Tigers",
      ],
    },
    {
      title: "Class 12 English — Vistas Supplementary Unit Exam",
      description:
        "Comprehensive unit exam covering all 6 rationalized Vistas stories: irony, moral dilemmas, historical & ecological themes.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "The Third Level",
        "The Tiger King",
        "Journey to the End of the Earth",
        "The Enemy",
        "On the Face of It",
        "Memories of Childhood",
      ],
    },
  ],
  chapters: [
    {
      title: "The Last Lesson",
      description:
        "Flamingo Prose Ch. 1 — Alphonse Daudet's poignant story on linguistic chauvinism, procrastination, and cultural identity during the Franco-Prussian War.",
      htmlContent: `
        <h2>1. Learning Objectives & Historical Setting</h2>
        <p>Set during the <strong>Franco-Prussian War (1870–1871)</strong> when Prussia (led by Otto von Bismarck) defeated France and annexed the districts of <strong>Alsace and Lorraine</strong>, Alphonse Daudet's <em>The Last Lesson</em> explores how people realize the true value of their mother tongue only when it is forcibly taken away.</p>
        <ul>
          <li>Understand the theme of <strong>linguistic chauvinism</strong> (imposing the conqueror's language to erase identity).</li>
          <li>Trace the psychological transformation of young <strong>Franz</strong> from carefree truancy to deep reverence for learning.</li>
          <li>Analyze <strong>M. Hamel's</strong> dignity, self-reproach, and emotional farewell after forty years of faithful service.</li>
        </ul>

        <h2>2. Core Plot, Characters & Symbolism</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Plot Turning Points</span>
          <ul>
            <li><strong>Unusual Silence at School:</strong> Instead of the usual bustle—opening desks, lessons repeated in unison, ruler rapping—the school is as quiet as a <em>"Sunday morning"</em>.</li>
            <li><strong>Village Elders on Back Benches:</strong> Old Hauser, the former mayor, and the former postmaster sit silently with an old primer to honour M. Hamel and atone for neglecting schooling.</li>
            <li><strong>Order from Berlin:</strong> Only German will be taught in the schools of Alsace and Lorraine from the very next day; this is M. Hamel's final French lesson.</li>
            <li><strong>"Vive La France!":</strong> Overcome by grief when the church clock strikes twelve and Prussian trumpets sound, M. Hamel writes <em>"Vive La France!"</em> in giant letters on the blackboard.</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Character / Symbol</th>
              <th>Key Trait / Textual Detail</th>
              <th>Thematic Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Franz</td>
              <td>Initially tempted by warm sunshine, chirping birds, and drilling Prussian soldiers; dreads participles</td>
              <td>Represents human tendency to procrastinate ("plenty of time") until loss awakens regret</td>
            </tr>
            <tr>
              <td>M. Hamel</td>
              <td>Wears green coat, frilled shirt, black silk cap (normally reserved for inspection/prize days)</td>
              <td>Embodies patriotic pride; blames parents, Franz, and himself equally for neglecting French</td>
            </tr>
            <tr>
              <td>The French Language</td>
              <td>Called the clearest, most beautiful, and most logical language in the world</td>
              <td>Acts as the <strong>"key to their prison"</strong> so long as enslaved people hold fast to it</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Who did M. Hamel blame for the neglect of learning in Alsace?</span>
          <p>With remarkable honesty, M. Hamel shared the blame across three groups: (1) <strong>Parents</strong>, who preferred sending children to work on farms or mills for a little extra money; (2) <strong>Students like Franz</strong>, who always put off learning until tomorrow; and (3) <strong>Himself</strong>, for sending students to water his flowers or declaring holidays when he wanted to go fishing.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Explain: "Will they make them sing in German, even the pigeons?"</span>
          <p>Hearing pigeons coo softly on the school roof, Franz poses this ironic, rhetorical question. It underscores the futility and absurdity of Prussian linguistic imperialism: conquerors may ban French in classrooms, but they cannot control nature or strip a people's innate spirit and mother tongue.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Q3 — Why were M. Hamel's words "a thunderclap" to Franz?</span>
          <p>Franz expected a scolding for arriving late and not knowing participles. Instead, the gentle announcement that this was his final French lesson shocked him—his heavy grammar and history books suddenly felt like <em>"old friends that I couldn't give up"</em>.</p>
        </div>

        <h2>4. Common Pitfalls & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">CBSE Exam Tip — Literary Irony & Quotes</span>
          <p>Do not write that M. Hamel was angry at Franz on the last day. Ironically, he was unusually patient and kind. Quote <span class="note-formula">"When a people are enslaved, as long as they hold fast to their language it is as if they had the key to their prison"</span> for 5-mark value-based questions.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "CBSE Class 12 English Writing Skills — Complete Format Sheet",
          description: "High-scoring board formats for Notice, Invitations, Letter to Editor, Job Application, Article & Report.",
          htmlContent: `
            <h2>1. Notice Writing (50 Words | 4 Marks)</h2>
            <div class="note-box note-box-blue">
              <span class="note-box-title">Mandatory Boxed Layout</span>
              <ul>
                <li>Line 1: <strong>NAME OF ISSUING INSTITUTION / ORGANISATION</strong> (Centred, ALL CAPS)</li>
                <li>Line 2: <strong>NOTICE</strong> (Centred) | Line 3: Date (Left-aligned, e.g., 14 October 2026)</li>
                <li>Line 4: <strong>Catchy Subject Heading</strong> (Centred)</li>
                <li>Body: Answer <em>What, When, Where, Who, Whom to contact</em> in third person; end with Signature, Name, and Designation inside a single closed box.</li>
              </ul>
            </div>
            <h2>2. Formal & Informal Invitations & Replies (50 Words)</h2>
            <table>
              <thead>
                <tr><th>Type</th><th>Pronoun &amp; Tone</th><th>Format</th></tr>
              </thead>
              <tbody>
                <tr><td>Formal Card (Mass Event)</td><td>Third person ("requests the pleasure of...")</td><td>Single boxed card, centred alignment, RSVP bottom-left</td></tr>
                <tr><td>Formal Letter (Chief Guest)</td><td>First/Second person ("We invite you...")</td><td>Standard formal letter layout (Sender &rarr; Date &rarr; Receiver &rarr; Subject)</td></tr>
                <tr><td>Formal Reply (Accept/Decline)</td><td>Third person ("Mrs. Verma thanks...")</td><td>Acknowledge date/event, confirm or cite polite regret</td></tr>
              </tbody>
            </table>
            <h2>3. Job Application (Letter + Bio-data) &amp; Article vs Report</h2>
            <div class="note-box note-box-emerald">
              <span class="note-box-title">Key Distinctions</span>
              <ul>
                <li><strong>Job Application:</strong> Cover letter citing advertisement source + separate <em>Bio-Data / Curriculum Vitae</em> (Personal details, Educational Qualifications in a table, Experience, Skills, 2 References).</li>
                <li><strong>Article:</strong> Title + Byline + 3–4 analytical paragraphs (Introduction, Causes/Impact, Solutions).</li>
                <li><strong>Report:</strong> Headline + Byline + Place &amp; Date + Past-tense factual account (<em>What, When, Where, How, Eyewitness/Outcome</em>).</li>
              </ul>
            </div>
          `,
        },
      ],
      questions: [
        {
          text: "What was the 'thunderclap' announcement M. Hamel made to the class?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The school was closing permanently due to lack of funds" },
            { id: "b", text: "An order had come from Berlin to teach only German in the schools of Alsace and Lorraine" },
            { id: "c", text: "Franz had failed his annual French examination" },
            { id: "d", text: "M. Hamel was retiring voluntarily after thirty years" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Berlin ordered that only German be taught in the annexed districts of Alsace and Lorraine, making M. Hamel's class the final French lesson.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to M. Hamel, who shared responsibility for the neglect of French learning in Alsace?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Parents who preferred sending children to work on farms or mills" },
            { id: "b", text: "Students like Franz who kept putting off learning till tomorrow" },
            { id: "c", text: "M. Hamel himself for occasionally giving holidays to go fishing" },
            { id: "d", text: "The village blacksmith Wachter for refusing to read the bulletin board" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "M. Hamel candidly blamed parents, the children's procrastination, and himself (for watering-flower tasks and fishing holidays)—not Wachter.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Franz's remark 'Will they make them sing in German, even the pigeons?' satirizes the limits of linguistic chauvinism.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The rhetorical remark highlights that Prussian authorities can impose decrees on schools, not on nature or the innermost cultural soul of people.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What did M. Hamel mean by saying that holding fast to one's language is like holding 'the key to their prison'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Speaking French would physically unlock Prussian jails" },
            { id: "b", text: "Preserving the mother tongue keeps cultural identity and unity alive, empowering people to regain freedom" },
            { id: "c", text: "Students could decode secret military maps written in French" },
            { id: "d", text: "German grammar was harder to memorize than French" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Language binds a community to its heritage, collective memory, and dignity—keeping the hope of liberation alive under foreign rule.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Lost Spring",
      description:
        "Flamingo Prose Ch. 2 — Anees Jung's poignant investigation of stolen childhood among Seemapuri ragpickers (Saheb) and Firozabad bangle-makers (Mukesh).",
      htmlContent: `
        <h2>1. Central Theme & Structure</h2>
        <p>Subtitled <em>"Stories of Stolen Childhood"</em>, Anees Jung's essay exposes how grinding poverty, social apathy, caste traditions, and systemic exploitation crush the dreams of Indian children. The chapter comprises two parallel narratives: <strong>"Sometimes I find a Rupee in the garbage"</strong> (Saheb) and <strong>"I want to drive a car"</strong> (Mukesh).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Worlds of Exploited Childhood</span>
          <ul>
            <li><strong>Part I — Saheb-e-Alam (Seemapuri, Delhi periphery):</strong> Displaced from Dhaka (Bangladesh) after storms destroyed their fields in 1971. 10,000 ragpickers live in mud structures without sewage or running water—possessing only ration cards for grain and votes.</li>
            <li><strong>Irony of Name:</strong> <em>Saheb-e-Alam</em> means "Lord of the Universe", yet he roams barefoot scrounging garbage.</li>
            <li><strong>Loss of Freedom:</strong> Taking a tea-stall job pays Rs. 800 and all meals, yet Saheb loses his carefree joy: <em>"The steel canister seems heavier than the plastic bag"</em> because the canister belongs to the shopkeeper while the bag was his own.</li>
          </ul>
        </div>

        <h2>2. Comparison: Saheb vs Mukesh</h2>
        <table>
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Saheb-e-Alam (Seemapuri)</th>
              <th>Mukesh (Firozabad)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Occupation &amp; Hazard</td>
              <td>Ragpicking (garbage = "gold" for survival; occasional coin/rupee for kids)</td>
              <td>Glass bangle-making in dark, dingy cells near high-temperature furnaces; many lose eyesight before adulthood</td>
            </tr>
            <tr>
              <td>Root Cause of Trap</td>
              <td>Displacement, lack of schooling, survival poverty</td>
              <td><em>Karam</em> (destiny), caste lineage, and vicious web of sahukars, middlemen, policemen, bureaucrats, and politicians</td>
            </tr>
            <tr>
              <td>Dream &amp; Agency</td>
              <td>Passively accepts tea-stall servitude; loses his "mastery"</td>
              <td>Determined to break the cycle and become a <strong>motor mechanic</strong> (dreams of cars, not airplanes)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — "Garbage to them is gold." Explain the paradox.</span>
          <p>For elders in Seemapuri, garbage is a daily means of survival—wrapping them in a roof over their heads, even if leaking, and putting food on the plate. For children like Saheb, it is even more: <em>"wrapped in wonder"</em>, as a stray ten-rupee note or silver coin keeps hope alive.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why are the bangle-makers of Firozabad unable to organize into a cooperative?</span>
          <p>Even if young men try to organize, they are hauled up by the police, beaten, and jailed for doing something illegal. Lacking a fearless leader to help them see things differently, they remain caught between family apathy and an oppressive nexus of middlemen and law enforcers.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Q3 — Explain: "Savita is a young girl in a drab pink dress..."</span>
          <p>As Savita solders glass pieces mechanically like tongs, the narrator wonders if she knows the sanctity of the bangles she helps make—symbols of an Indian woman's <em>suhaag</em> (marital auspiciousness). Ironically, like her grandmother who never enjoyed one full meal in her lifetime, Savita will only learn their meaning when she becomes a bride—likely losing her eyesight too.</p>
        </div>

        <h2>4. Exam Tips & Key Quotes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Scoring Contrast</span>
          <p>Highlight why Anees Jung notices Mukesh is content dreaming of cars rather than planes: <em>"Few airplanes fly over Firozabad."</em> His dream is grounded, practical, and reachable if he walks the long distance to a garage.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did the narrator feel that the steel canister was 'heavier' for Saheb than his plastic ragpicking bag?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The steel canister weighed more kilograms even when empty" },
            { id: "b", text: "The bag was his own, whereas the canister belonged to the tea-stall owner—symbolizing Saheb's lost freedom" },
            { id: "c", text: "Saheb had injured his shoulder playing tennis" },
            { id: "d", text: "He earned less money at the tea stall than ragpicking" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "As a ragpicker Saheb was his own master; at the tea stall he was bound to an employer and lost his carefree look.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which forces keep the bangle-makers of Firozabad trapped in generational poverty?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The stigma of caste and belief in 'karam' (destiny)" },
            { id: "b", text: "A vicious circle of sahukars, middlemen, policemen, bureaucrats, and politicians" },
            { id: "c", text: "Absence of a courageous leader to help them form cooperatives" },
            { id: "d", text: "Government subsidies forcing them to work only in glass factories" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Anees Jung explicitly identifies two distinct worlds: the family caught in poverty/caste and the oppressive nexus of middlemen and authorities.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Residents of Seemapuri had identity cards and ration cards primarily so they could travel abroad.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. They had ration cards (no identity permits) that got their names on voters' lists and enabled them to buy grain—survival mattered more than identity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the narrator's unintended irony when she asked Saheb if he would join a school if she started one?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She made a hollow promise she never meant seriously, in a world full of bleak promises to the poor" },
            { id: "b", text: "Saheb already attended a private English school" },
            { id: "c", text: "She forgot her own address in Seemapuri" },
            { id: "d", text: "Saheb refused to ever study" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "When Saheb eagerly asked days later if her school was ready, Anees Jung felt embarrassed because her half-joking promise mirrored all the unfulfilled promises made to poor children.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Deep Water",
      description:
        "Flamingo Prose Ch. 3 — William O. Douglas's autobiographical narrative of conquering crippling aquaphobia through methodical coaching and resolve.",
      htmlContent: `
        <h2>1. Author, Context & Theme</h2>
        <p>Excerpted from <em>Of Men and Mountains</em> by U.S. Supreme Court Justice <strong>William O. Douglas</strong>, <em>Deep Water</em> illustrates how a childhood trauma creates an irrational, paralyzing terror—and how systematic determination conquers even the fear of death.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Childhood Incidents Behind the Phobia</span>
          <ul>
            <li><strong>Age 3–4 (California Beach):</strong> Knocked down and buried under a huge surf wave while clinging to his father—implanted an initial terror of overpowering water.</li>
            <li><strong>Age 10–11 (YMCA Pool, Yakima):</strong> While sitting alone waiting for others, an 18-year-old muscular bruiser tossed Douglas into the 9-foot deep end.</li>
          </ul>
        </div>

        <h2>2. The Near-Drowning & Methodical Recovery</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>What Happened</th>
              <th>Psychological / Physical Lesson</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Three Attempts Underwater</td>
              <td>Planned to hit tiled bottom and spring up like a cork; came up slowly, swallowed water, screamed silently, felt paralyzed</td>
              <td>Panic replaces rational strategy; on third descent, struggle ceases and peaceful oblivion ("no more panic") sets in</td>
            </tr>
            <tr>
              <td>Years of Deprivation</td>
              <td>Avoided canoeing, fishing, swimming in Cascade lakes (Warm Lake, Tieton, Bumping River)</td>
              <td>Unconquered fear steals the simple joys of life</td>
            </tr>
            <tr>
              <td>October Coaching (5 days/week)</td>
              <td>Instructor used belt-pulley-rope across pool; taught exhaling underwater &amp; inhaling above; leg kicks</td>
              <td>Piece by piece ("bit by bit") the instructor built a swimmer over 6 months (Oct–April)</td>
            </tr>
            <tr>
              <td>Solo Proof (July)</td>
              <td>Swam 2 miles across Lake Wentworth (New Hampshire) &amp; Warm Lake</td>
              <td>Confronted residual terror head-on ("Well, Mr. Terror, what do you think you can do to me?")</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did Douglas go to Lake Wentworth and Warm Lake after finishing with his instructor?</span>
          <p>Although his instructor declared <em>"Now you can swim"</em>, Douglas worried that tiny vestiges of old terror might resurface when he was completely alone in open water. Swimming two miles across Lake Wentworth and diving across Warm Lake proved beyond doubt that he had conquered fear.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Explain Roosevelt's quote: "All we have to fear is fear itself."</span>
          <p>Douglas experienced both the physical sensation of dying and the sheer terror that the fear of death creates. Because death itself brings quietness, it is only the anticipatory panic—fear itself—that cripples human potential. Once faced courageously, fear dissolves.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Distinction in Board Answers</span>
          <p>Distinguish clearly between the <strong>instructor's role</strong> (systematic technical training using a belt/pulley for 6 months) and <strong>Douglas's personal triumph</strong> (testing himself alone in natural lakes to eradicate residual phobia).</p>
        </div>
      `,
      questions: [
        {
          text: "What was William Douglas's planned strategy as he sank to the nine-foot bottom of the YMCA pool?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wait calmly on the tiles until the lifeguard noticed him" },
            { id: "b", text: "Make a big jump from the bottom, come to the surface like a cork, lie flat, and paddle to the edge" },
            { id: "c", text: "Hold onto the drain pipe until the pool emptied" },
            { id: "d", text: "Scream loudly underwater so someone would dive in" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "On the way down he planned to spring off the bottom like a cork, lie flat on the surface, and thrash to the edge—but came up slowly in panic.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which steps did the swimming instructor use to train Douglas from October to April?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Put a belt around him attached to a rope running through an overhead pulley" },
            { id: "b", text: "Trained him to put his face underwater and exhale, then raise his nose and inhale" },
            { id: "c", text: "Held him at the side of the pool to kick his legs for weeks until relaxation" },
            { id: "d", text: "Pushed him abruptly into Lake Wentworth on day one to shock him out of fear" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The instructor used a patient, incremental step-by-step method—never shocking him—and then integrated all parts into swimming.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: During his third descent in the YMCA pool, Douglas experienced a calm blackness free of panic.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. On the third try, all effort ceased, his legs felt limp, blackness swept over his brain, and there was no more panic—only peace before he was rescued.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Douglas shout 'Well, Mr. Terror, what do you think you can do to me?' in the middle of Lake Wentworth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He was hallucinating because of cold water" },
            { id: "b", text: "He laughed off a brief return of the old sensation and swam on confidently" },
            { id: "c", text: "He was calling his swimming coach for help" },
            { id: "d", text: "He decided never to enter open lakes again" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "When a miniature trace of terror returned mid-lake, Douglas mocked it directly and continued swimming across.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Rattrap",
      description:
        "Flamingo Prose Ch. 4 — Selma Lagerlof's fable of how unconditional human kindness awakens essential goodness in a cynical vagabond.",
      htmlContent: `
        <h2>1. Story Arc & Central Metaphor</h2>
        <p>Swedish Nobel laureate <strong>Selma Lagerlöf</strong> sets her tale amidst the iron mines of Sweden to illustrate a timeless moral: <em>human beings possess latent goodness that can be awakened through understanding and compassion</em>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Rattrap Philosophy</span>
          <p>The hungry, ragged peddler invents a cynical theory: the whole world—its lands, seas, cities, and villages—is nothing but a <strong>giant rattrap</strong>. Riches, joys, shelter, and food are mere <em>baits</em>; the moment anyone touches the bait, the trap closes in on them.</p>
        </div>

        <h2>2. Contrast of Hosts & Transformation</h2>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>How They Treat the Peddler</th>
              <th>Peddler's Response</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Old Crofter</td>
              <td>Lonely, hospitable: shares porridge, tobacco, <em>mjölis</em> card game, and boasts about 30 kronor in a leather pouch</td>
              <td>Repays kindness by smashing windowpane and stealing the 30 kronor—then gets lost in the dark forest ("caught in the trap")</td>
            </tr>
            <tr>
              <td>Ironmaster (Ramsjö Ironworks)</td>
              <td>Mistakes him for old regimental comrade <em>Nils Olof (Captain von Stahle)</em>; invites him home, then angrily threatens sheriff when truth shows in daylight</td>
              <td>Initially declines ("entering the lion's den"), later defends his rattrap philosophy when exposed</td>
            </tr>
            <tr>
              <td>Edla Willmansson</td>
              <td>Compassionate, perceptive: notices his fear; persuades father to let a lonely wanderer enjoy <strong>one day of peace</strong> on Christmas Eve</td>
              <td>Deeply moved; sleeps in peace, steals nothing, returns the 30 kronor with a letter &amp; rattrap gift signed <em>"Captain von Stahle"</em></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did the peddler sign himself as "Captain von Stahle"?</span>
          <p>Edla treated him with the dignity and respect due to an honourable Captain even after discovering he was a tramp. By signing as <em>Captain von Stahle</em>, the peddler signifies that her trust elevated him above his petty thievery, giving him the moral strength to clear himself of the rattrap.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did Edla feel so dejected at church on Christmas morning, and why did her sadness turn to joy?</span>
          <p>At church, Edla and her father learned that a rattrap peddler had robbed an old crofter of 30 kronor, fearing their silverware would be gone too. On returning, the valet reported the guest had left empty-handed—and left behind a tiny rattrap containing the crumpled 30 kronor and a heartfelt note asking her to return it to the crofter.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Tone &amp; Irony Note</span>
          <p>Note the gentle humour and fairy-tale cadence ("Once upon a time..."). Edla is the moral catalyst—unlike the crofter (who sought company) and the ironmaster (who acted out of mistaken class pride), Edla acted out of pure empathy.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did the peddler steal the old crofter's thirty kronor despite receiving warm hospitality?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The crofter insulted his rattraps" },
            { id: "b", text: "Having been mistreated all his life, he yielded to the temptation ('bait') hung right before his eyes" },
            { id: "c", text: "The crofter owed him money for wire" },
            { id: "d", text: "He wanted to buy Edla a Christmas gift" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The crofter naively displayed the pouch with three ten-kronor bills hanging by the window frame, acting as an irresistible bait.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which reasons explain why Edla Willmansson persuaded her father to let the peddler stay for Christmas?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He walked all year long and was never welcome anywhere without fear of arrest" },
            { id: "b", text: "They had promised him Christmas cheer and invited him themselves" },
            { id: "c", text: "She wanted him to enjoy at least one day of genuine peace" },
            { id: "d", text: "She needed someone to repair the ironworks furnace" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Edla pleaded on purely humanitarian grounds—feeling it wrong to chase away a human being they had invited for Christmas.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The peddler eagerly agreed to go home with the Ironmaster the very moment he was invited at the forge.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Carrying the stolen 30 kronor, he feared going to the manor house would be 'throwing himself voluntarily into the lion's den'. Only Edla's gentleness won his trust.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the peddler's farewell gift—a small rattrap holding 30 kronor—symbolize?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mockery of Edla's hospitality" },
            { id: "b", text: "His moral redemption and escape from the world's trap of greed through Edla's kindness" },
            { id: "c", text: "Payment for his black ironmaster suit" },
            { id: "d", text: "An advertisement for his rattrap business" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "He literally calls it a Christmas present from 'a rat who would have been caught in this world's rattrap if he had not been raised to captain'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Indigo",
      description:
        "Flamingo Prose Ch. 5 — Louis Fischer's account of Gandhi's 1917 Champaran Satyagraha, blending civil disobedience with rural self-reliance.",
      htmlContent: `
        <h2>1. Historical Context & Champaran Timeline</h2>
        <p>Excerpted from Louis Fischer's <em>The Life of Mahatma Gandhi</em>, <strong>Indigo</strong> recounts how an ordinary, resolute peasant named <strong>Rajkumar Shukla</strong> brought Gandhi to Champaran (Bihar) in 1917—sparking the first triumph of Civil Disobedience in modern India.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Tinkathia Sharecropping System</span>
          <p>British landlords forced Champaran peasants under long-term agreements to plant <strong>15% (3/20ths)</strong> of their holdings with <strong>indigo</strong> and surrender the entire indigo harvest as rent. When Germany developed <strong>synthetic indigo</strong>, natural indigo became unprofitable—so landlords cunningly demanded monetary compensation from peasants to release them from the 15% obligation.</p>
        </div>

        <h2>2. Step-by-Step Turning Points in Champaran</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Event / Action</th>
              <th>Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Persistence</td>
              <td>Rajkumar Shukla follows Gandhi from Lucknow (Dec 1916) to Kanpur, Ahmedabad, and Calcutta</td>
              <td>Illiterate yet "resolute" peasant convinces Gandhi to visit Bihar</td>
            </tr>
            <tr>
              <td>2. Fact-Finding &amp; Defiance</td>
              <td>Gandhi visits Prof. Malkani's home (courageous for a govt teacher), then defies police notice to leave Motihari</td>
              <td>Spontaneous sea of peasants outside Motihari courthouse proves <em>"freedom from fear"</em>; Viceroy drops the case</td>
            </tr>
            <tr>
              <td>3. Inquiry &amp; Settlement</td>
              <td>Official commission (Gandhi sole peasant representative) gathers 10,000 testimonies; Gandhi agrees to <strong>25% refund</strong> (down from 50%)</td>
              <td>Amount mattered less than breaking landlords' prestige and proving peasants have rights &amp; defenders</td>
            </tr>
            <tr>
              <td>4. Social Upliftment</td>
              <td>Gandhi stays 7 months; opens primary schools in 6 villages, brings Kasturbai &amp; doctors (castor oil, quinine, sulphur ointment)</td>
              <td>Politics intertwined with practical daily hygiene, education, and self-reliance</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did Gandhi accept a 25% refund when he had originally demanded 50%?</span>
          <p>Gandhi explained that the amount of the refund was less important than the fact that British landlords had been obliged to surrender <strong>part of the money and, with it, part of their prestige</strong>. The deadlock was broken; peasants saw they had rights and defenders, learning courage. Within a few years, British planters abandoned their estates.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did Gandhi oppose taking help from Charles Freer Andrews?</span>
          <p>When Gandhi's lawyer friends suggested keeping the English pacifist C.F. Andrews in Champaran, Gandhi firmly refused: seeking an Englishman as a prop showed <em>"the weakness of your heart"</em>. Their cause was just, and Indians must learn <strong>self-reliance</strong> to win their own battle.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Three Pillars of Champaran</span>
          <p>Structure long answers around: (1) <strong>Freedom from fear</strong> (more crucial than legal relief), (2) <strong>Moral victory over prestige</strong> (25% refund), and (3) <strong>Self-reliance &amp; grassroots reform</strong> (rejecting Andrews; schools and healthcare).</p>
        </div>
      `,
      questions: [
        {
          text: "Why did British landlords in Champaran demand compensation from peasants to release them from the 15% indigo agreement?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because natural indigo prices had skyrocketed in Europe" },
            { id: "b", text: "Because Germany had developed synthetic indigo, making natural indigo plantation unprofitable for landlords" },
            { id: "c", text: "Because the British Parliament banned all agriculture in Bihar" },
            { id: "d", text: "Because Gandhi asked the landlords to sell their land" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Synthetic indigo undercut natural indigo profits, so landlords tried to extort compensation before peasants discovered the truth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which outcomes directly resulted from Gandhi's refusal to obey the Motihari court order to leave Champaran?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Thousands of peasants spontaneously demonstrated around the courthouse, marking liberation from fear" },
            { id: "b", text: "The Lieutenant-Governor later ordered the case against Gandhi to be dropped" },
            { id: "c", text: "Civil disobedience triumphed for the first time in modern India" },
            { id: "d", text: "Gandhi was immediately deported to South Africa" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Officials felt powerless without Gandhi's help to regulate the crowd, postponed sentencing, and eventually dropped the case.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: At Dr. Rajendra Prasad's house in Patna, servants mistook Gandhi for another peasant and forbade him from drawing water from the well.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Travelling with Shukla, Gandhi looked like an ordinary peasant, and the servants feared drops from his bucket might pollute the well due to untouchability prejudices.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What lesson did Gandhi teach his lawyer followers by refusing C.F. Andrews's assistance in Champaran?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Self-reliance—fighting a just cause without leaning on an Englishman as a crutch" },
            { id: "b", text: "Distrust of all pacifists" },
            { id: "c", text: "Preference for violent confrontation" },
            { id: "d", text: "That lawyers should double their consultation fees" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Gandhi declared that wanting an Englishman on their side betrayed weakness of heart and taught Indians self-reliance instead.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Poets and Pancakes",
      description:
        "Flamingo Prose Ch. 6 — Asokamitran's witty, gently ironic memoir of Gemini Studios, Kothamangalam Subbu, MRA, and Stephen Spender.",
      htmlContent: `
        <h2>1. Genre, Tone & Setting</h2>
        <p>Excerpted from <em>My Years with Boss</em> by Tamil writer <strong>Asokamitran</strong>, <em>Poets and Pancakes</em> offers an affectionate, dryly humorous insider look at <strong>Gemini Studios, Madras</strong> (founded by S.S. Vasan in 1940) during the golden era of Indian cinema.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Decoding the Title & Make-up Department</span>
          <ul>
            <li><strong>Pancake:</strong> Brand name of the thick make-up material bought by Gemini Studios in truckloads (used by Greta Garbo, Vyjayanthimala, etc.).</li>
            <li><strong>National Integration:</strong> Headed first by a Bengali, succeeded by a Maharashtrian, assisted by a Dharwar Kannadiga, an Andhra, a Madras Indian Christian, an Anglo-Burmese, and local Tamils.</li>
            <li><strong>"Fiery Misery":</strong> Incandescent lights around mirrors heated the make-up room horribly, while painters turned decent-looking actors into "hideous crimson hued monsters" so they looked natural on film stock.</li>
          </ul>
        </div>

        <h2>2. Key Personalities at Gemini Studios</h2>
        <table>
          <thead>
            <tr>
              <th>Person / Group</th>
              <th>Role &amp; Traits</th>
              <th>Asokamitran's Gentle Irony</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Narrator (Asokamitran)</td>
              <td>Worked in a cubicle cutting out newspaper clippings and filing them</td>
              <td>Everyone thought he did practically nothing, including the frustrated Office Boy</td>
            </tr>
            <tr>
              <td>The Office Boy</td>
              <td>In his early 40s; mixed paint for crowd players; frustrated poet</td>
              <td>Blamed his wasted literary talent on No. 2, Kothamangalam Subbu</td>
            </tr>
            <tr>
              <td>Kothamangalam Subbu</td>
              <td>No. 2 at Gemini; cheerful, loyal, versatile poet, novelist (<em>Thillana Mohanambal</em>), actor</td>
              <td>Could generate 14 film solutions instantly when the Boss hit a snag; seemed sycophantic yet genuinely generous and creative</td>
            </tr>
            <tr>
              <td>Legal Adviser (Story Dept)</td>
              <td>Wore pants and tie amidst khadi-clad Gandhians; coldly logical</td>
              <td>Ended a budding actress's career accidentally by recording her outburst; dissolved the Story Dept</td>
            </tr>
          </tbody>
        </table>

        <h2>3. The Two Mysteries Solved</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Who were the Moral Re-Armament (MRA) army and why did Gemini welcome them?</span>
          <p>Frank Buchman's 200-member international MRA group was a counter-movement to international Communism. Gemini Studios—whose staff wore khadi and respected Gandhi yet shared vague anti-Communist sentiment—hosted them warmly. Their polished plays (<em>Jotham Valley</em>, <em>The Forgotten Factor</em>) strongly influenced Tamil theatre's sunrise/sunset stage backdrops.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — How was the mystery of the English poet's visit solved years later?</span>
          <p>When English poet <strong>Stephen Spender</strong> addressed Gemini Studios, nobody understood his accent or what an English poet was doing at a Tamil film studio. Years later, Asokamitran saw a 50-paisa paperback <em>The God That Failed</em> at a sidewalk stall—identifying Spender as one of six writers recounting their disillusionment with Communism. Instantly, S.S. Vasan's invitation made sense!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Humour Style</span>
          <p>Asokamitran uses <strong>understatement and gentle satire</strong>—never malice. Highlight how even Subbu's enemies couldn't help noticing his effortless creativity and open-hearted hospitality.</p>
        </div>
      `,
      questions: [
        {
          text: "What was the narrator Asokamitran's actual job inside his cubicle at Gemini Studios?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Applying Pancake make-up to lead heroines" },
            { id: "b", text: "Cutting out newspaper clippings on varied subjects and storing them in files" },
            { id: "c", text: "Writing screenplays for Kothamangalam Subbu" },
            { id: "d", text: "Directing crowd scenes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "He tore up newspapers day in and day out, filing clippings—causing colleagues like the Office Boy to assume he had no real work.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe Kothamangalam Subbu?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He was tailor-made for films and could suggest fourteen alternate scene ideas in minutes" },
            { id: "b", text: "He was a talented Tamil poet and novelist who wrote Thillana Mohanambal" },
            { id: "c", text: "His house was a permanent residence for dozens of relations and acquaintances" },
            { id: "d", text: "He was an arrogant Communist who hated S.S. Vasan" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Subbu was intensely loyal to The Boss (Vasan), generous, versatile in cinema and literature, and remarkably resourceful.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The book 'The God That Failed' helped Asokamitran finally understand why Stephen Spender had visited Gemini Studios.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Spender was editor of The Encounter and contributor to The God That Failed, linking his visit to Gemini Studios' anti-Communist ethos.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the narrator call the Legal Adviser 'the opposite' of everyone else in the Story Department?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He wore trousers, shirt, and sometimes a tie, while all others wore khadi dhotis and oversized white shirts" },
            { id: "b", text: "He refused to read Tamil literature" },
            { id: "c", text: "He worked only at night" },
            { id: "d", text: "He was the Boss's younger brother" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Dress mirrored mindset: amid dreamy, Gandhi-inspired khadi-clad poets, the Legal Adviser was a cold man of logic in Western attire.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Interview",
      description:
        "Flamingo Prose Ch. 7 — Christopher Silvester's overview of celebrity interview ethics paired with Mukund Padmanabhan's lively interview of Umberto Eco.",
      htmlContent: `
        <h2>1. Structure of the Chapter</h2>
        <p>This two-part text pairs <strong>Part I</strong>—Christopher Silvester's introduction to the Penguin Book of Interviews analyzing the polarized debate around interviews since their 1859 origin—with <strong>Part II</strong>—<em>The Hindu</em> journalist Mukund Padmanabhan's engaging interview with Italian semiotician and novelist <strong>Umberto Eco</strong>.</p>

        <h2>2. Part I — Polarized Views on the Interview</h2>
        <table>
          <thead>
            <tr>
              <th>Perspective</th>
              <th>Key Figures</th>
              <th>Core Argument</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Positive / Admiring</td>
              <td>Supporters &amp; Denis Brian</td>
              <td>Supremely serviceable medium of communication; a source of truth and art; holds unprecedented power ("almost everything reaches us through one man asking questions of another")</td>
            </tr>
            <tr>
              <td>Hostile / Critical</td>
              <td>V.S. Naipaul, Lewis Carroll, Rudyard Kipling, H.G. Wells, Saul Bellow</td>
              <td>Unwarranted intrusion; feels like "losing part of oneself", "horror of the lionizer", "a crime/assault" (Kipling, though he interviewed Mark Twain!), "thumbprints on his windpipe" (Bellow)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Part II — Umberto Eco's Philosophy & Success</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Ideas from Umberto Eco</span>
          <ul>
            <li><strong>Philosophical Unity:</strong> Eco insists he isn't doing different things—all his academic work, children's books, and novels pursue the same ethical interests (non-violence, peace).</li>
            <li><strong>"Interstices" (Empty Spaces):</strong> Just as the universe has empty spaces between atoms, Eco uses tiny idle moments (e.g., waiting for an elevator to rise from the 1st to 3rd floor) to draft articles!</li>
            <li><strong>Narrative Academic Style:</strong> Inspired by his PhD examiner who praised how he told the <em>story</em> of his research (including false hypotheses and trials), Eco wrote his scholarly thesis—and later novels—with narrative flair.</li>
            <li><strong><em>The Name of the Rose</em> Mystery:</strong> Sold 10–15 million copies despite serious medieval theology and metaphysics. Eco believes readers aren't always seeking "trash" and that the novel's 1980 timing hit a cultural chord—any earlier or later, it might not have worked.</li>
          </ul>
        </div>

        <h2>4. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did Umberto Eco prefer being called an academic who writes novels on Sundays?</span>
          <p>Eco identified primarily as a university professor who attended academic conferences all week and wrote novels only on Sundays. Being labelled merely a "novelist" bothered him because his 40+ scholarly non-fiction works represented his main vocation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — What is the contradiction in Rudyard Kipling's attitude toward interviews?</span>
          <p>Kipling's wife recorded him condemning interviews as immoral, a crime, and cowardly—yet Kipling himself had interviewed Mark Twain just a few years earlier!</p>
        </div>
      `,
      questions: [
        {
          text: "What did Umberto Eco mean by 'interstices' when explaining how he writes so much?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ghostwriters employed at Bologna University" },
            { id: "b", text: "Tiny empty spaces of waiting time between daily tasks (like waiting for an elevator)" },
            { id: "c", text: "Secret medieval manuscripts found in monasteries" },
            { id: "d", text: "Annual six-month sabbaticals" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Eco compared daily life to the universe's empty spaces, utilizing brief waiting intervals to write articles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which famous writers expressed strong dislike or fear of interviews in Part I?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Lewis Carroll (just horror of the lionizer)" },
            { id: "b", text: "Saul Bellow (like thumbprints on his windpipe)" },
            { id: "c", text: "Rudyard Kipling (called it immoral and an assault)" },
            { id: "d", text: "Denis Brian (who praised the interviewer's power)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Carroll, Bellow, and Kipling opposed interviews; Denis Brian highlighted their immense communicative power.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Umberto Eco believed 'The Name of the Rose' succeeded purely because readers wanted easy, light detective trash.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Eco explicitly argued the opposite: its massive sales proved that millions of people actually appreciate difficult, serious reading experiences when timed right.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What did Roland Barthes regret before his death, according to Umberto Eco?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "That he was an essayist rather than a novelist, frustrated that he could not do creative writing" },
            { id: "b", text: "That he never learned Italian" },
            { id: "c", text: "That he gave too many television interviews" },
            { id: "d", text: "That his thesis was rejected" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Eco noted that unlike Barthes, he never felt frustrated—he satisfied his taste for narration through both narrative scholarly prose and later novels.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Going Places",
      description:
        "Flamingo Prose Ch. 8 — A.R. Barton's psychological study of adolescent hero-worship, working-class constraints, and daydreaming in Sophie.",
      htmlContent: `
        <h2>1. Central Theme & Psychological Conflict</h2>
        <p><strong>A.R. Barton</strong> explores the bittersweet gulf between <strong>adolescent fantasy and socio-economic reality</strong>. Teenager <strong>Sophie</strong> dreams of glamorous upward mobility, unable to reconcile herself to the modest biscuit-factory future awaiting her and her pragmatic friend <strong>Jansie</strong>.</p>

        <h2>2. Sophie vs Jansie & Family Dynamics</h2>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Outlook &amp; Reality</th>
              <th>Relationship with Sophie</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sophie</td>
              <td>Daydreamer: wants a boutique ("like Mary Quant"), or be an actress/fashion designer; invents meetings with Irish football star <strong>Danny Casey</strong></td>
              <td>Escapes suffocating home (dirty dishes, father's grime, mother's crooked back) into romantic make-believe</td>
            </tr>
            <tr>
              <td>Jansie</td>
              <td>Grounded, practical ("both earmarked for the biscuit factory"); chatty gossip</td>
              <td>Genuinely cares for Sophie and warns her to be sensible; Sophie hides secrets from her fearing she'll tell the whole neighbourhood</td>
            </tr>
            <tr>
              <td>Geoff (Elder Brother)</td>
              <td>Apprentice mechanic, taciturn ("words had to be prized out of him like stones out of the ground")</td>
              <td>Sophie's idol &amp; confidant; his silence lets her imagine exotic, glamorous worlds he inhabits</td>
            </tr>
            <tr>
              <td>Father &amp; Derek</td>
              <td>Blunt, realistic working-class father; younger brother Derek echoes scepticism</td>
              <td>Dismisses Sophie's "wild stories" ("One of these days you're going to stretch yourself into trouble")</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why was Sophie jealous of Geoff's silence?</span>
          <p>To Sophie, Geoff's quiet reserve masked thrilling, unknown places and interesting people outside her cramped street. She longed to share in that glamorous world, riding behind him on his motorcycle in a yellow dress while the world applauded.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Did Sophie actually meet Danny Casey? Give textual proof.</span>
          <p><strong>No.</strong> Every meeting happens only in Sophie's imagination: (1) Neither she nor Geoff had pen/paper at Royce's window; (2) No autograph ever existed; (3) At the canal bench ("lover's wharf"), she waits alone knowing Danny won't come, yet consoles herself with the memory of his "emerald eyes" and imaginary promise—trapped between reality and fantasy.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Dual Meaning of Title</span>
          <p><em>"Going Places"</em> means both (1) achieving great success/advancement in life (Sophie's ambition) and (2) mentally escaping to imaginary realms where reality cannot reach.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did Sophie NOT want Jansie to find out about her supposed meeting with Danny Casey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jansie did not like football" },
            { id: "b", text: "Jansie was 'nosey' and would tell the entire neighbourhood, ruining Sophie's private secret" },
            { id: "c", text: "Jansie had already met Danny Casey" },
            { id: "d", text: "Sophie wanted to sell the story to a newspaper" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sophie feared Jansie couldn't keep a secret and dreaded the humiliation of the whole street mocking or questioning her story—and her father's anger.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which career ambitions does Sophie fantasize about while walking home with Jansie?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Owning the most amazing boutique in the city" },
            { id: "b", text: "Becoming a manager straight away or a fashion designer like Mary Quant" },
            { id: "c", text: "Becoming an actress alongside running a boutique" },
            { id: "d", text: "Working permanently on the assembly line at the biscuit factory" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Sophie dreams of boutiques, management, fashion design, and acting—desperately rejecting the biscuit factory Jansie knows awaits them.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: While waiting by the canal at the end of the story, Sophie realizes Danny Casey will never arrive and accepts the 'hard burden' of sadness.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. As time passes on the wooden bench by the canal, she feels the pangs of doubt and knows he won't come—yet still slips back into imagining him at Saturday's match.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was Sophie's father's immediate reaction when Geoff told him Sophie met Danny Casey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He cheered proudly and asked for the autograph" },
            { id: "b", text: "He looked at her with disdain, calling it 'another of your wild stories' and warning she would land in trouble" },
            { id: "c", text: "He drove her to Royce's arcade to verify" },
            { id: "d", text: "He promised to buy her a boutique" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Knowing Sophie's habit of inventing tall tales, her father dismissed it sternly over his shepherd's pie.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "My Mother at Sixty-six",
      description:
        "Flamingo Poetry Ch. 9 — Kamala Das's deeply moving free-verse poem capturing filial love, ageing, and the quiet ache of impending separation.",
      htmlContent: `
        <h2>1. Poet, Form & Central Theme</h2>
        <p>Written by <strong>Kamala Das</strong> in a single flowing sentence punctuated only by commas, <em>My Mother at Sixty-six</em> captures a daughter's sudden, heart-wrenching realization of her mother's frailty while driving to the Cochin airport on a Friday morning.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Emotional Movement of the Poem</span>
          <ul>
            <li><strong>Shock of Mortality:</strong> Glancing at her dozing, open-mouthed mother beside her, the poet notices her face is <em>"ashen like that of a corpse"</em>.</li>
            <li><strong>Distraction Through Contrast:</strong> To push away the painful thought, she looks out the car window at <strong>"young trees sprinting"</strong> and <strong>"merry children spilling out of their homes"</strong>.</li>
            <li><strong>Airport Security Check:</strong> Looking back a few yards away, her mother's wan, pale face resembles a <strong>"late winter's moon"</strong>, reviving her <em>"old familiar ache, my childhood's fear"</em>.</li>
            <li><strong>Courageous Parting:</strong> Masking tears behind repeated smiles (<em>"smile and smile and smile..."</em>) and a hopeful promise: <em>"See you soon, Amma."</em></li>
          </ul>
        </div>

        <h2>2. Poetic Devices Table</h2>
        <table>
          <thead>
            <tr>
              <th>Line / Phrase</th>
              <th>Poetic Device</th>
              <th>Effect / Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>"face ashen like that of a corpse"</td>
              <td><strong>Simile</strong></td>
              <td>Conveys lifeless pallor and shock of approaching death</td>
            </tr>
            <tr>
              <td>"wan, pale as a late winter's moon"</td>
              <td><strong>Simile &amp; Imagery</strong></td>
              <td>Misty, dim winter moon mirrors fading strength and warmth of old age</td>
            </tr>
            <tr>
              <td>"Young Trees sprinting, the merry children spilling"</td>
              <td><strong>Personification &amp; Contrast</strong></td>
              <td>Vitality, speed, and youth outside sharply contrast with the mother's stillness and decay inside</td>
            </tr>
            <tr>
              <td>"smile and smile and smile......"</td>
              <td><strong>Repetition</strong></td>
              <td>Deliberate effort to hide grief and offer reassurance</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Extract & CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What is the poet's "childhood's fear"?</span>
          <p>Since childhood, every child fears losing their mother or being separated from her. Watching her sixty-six-year-old mother's pale, fragile face at the airport revives that primal helplessness—she fears this parting might be their last.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why does the poem end with "all I did was smile and smile and smile..."?</span>
          <p>Repeating "smile" shows a brave facade: words fail her, so she masks her inner agony behind an enduring smile to comfort her ageing mother and keep hope alive.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Class 12 Flamingo Poetry — Master Poetic Devices Sheet",
          description: "Quick reference of Simile, Metaphor, Transferred Epithet, Pun, Antithesis & Imagery across all 5 Class 12 poems.",
          htmlContent: `
            <h2>Master Table of Class 12 Poetic Devices</h2>
            <table>
              <thead>
                <tr><th>Poem</th><th>Device</th><th>Example Line</th></tr>
              </thead>
              <tbody>
                <tr><td>My Mother at Sixty-six</td><td>Simile, Repetition</td><td>"ashen like that of a corpse"; "smile and smile and smile"</td></tr>
                <tr><td>Keeping Quiet</td><td>Pun, Antithesis, Alliteration</td><td>"arms" (limbs/weapons); "Perhaps a huge silence"; "we will / sudden strangeness"</td></tr>
                <tr><td>A Thing of Beauty</td><td>Metaphor, Alliteration, Oxymoron</td><td>"endless fountain of immortal drink"; "noble natures"; "mighty dead"</td></tr>
                <tr><td>A Roadside Stand</td><td>Transferred Epithet, Personification, Oxymoron</td><td>"polished traffic", "selfish cars"; "sadness that lurks"; "greedy good-doers"</td></tr>
                <tr><td>Aunt Jennifer's Tigers</td><td>Alliteration, Irony, Symbolism</td><td>"fingers fluttering", "prancing, proud"; "ringed with ordeals"; tigers = freedom</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Why did Kamala Das look outside at 'young trees sprinting' and 'merry children spilling out'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She was annoyed by the slow traffic to Cochin" },
            { id: "b", text: "To divert her mind from the painful thought of her mother's ageing and approaching death" },
            { id: "c", text: "She wanted to photograph the scenery" },
            { id: "d", text: "Her mother asked her to check the weather" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Realizing her mother looked as old as she actually was pained her deeply, so she turned toward vibrant youth outside for emotional relief.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which poetic devices appear in the line 'wan, pale as a late winter's moon'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Simile (explicit comparison using 'as')" },
            { id: "b", text: "Visual imagery (dim, hazy winter moon)" },
            { id: "c", text: "Oxymoron" },
            { id: "d", text: "Symbolism of fading vitality in old age" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The comparison uses 'as' (simile), paints a vivid dim image, and symbolizes waning energy—there is no oxymoron.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The poem 'My Mother at Sixty-six' is written in strict rhyming couplets.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is written in free verse as a single continuous sentence mimicking an unbroken stream of anxious thought.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What contrast do the 'smile' and 'See you soon, Amma' create against the poet's inner feelings?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Indifference toward her mother" },
            { id: "b", text: "A tender emotional mask hiding her dread of never seeing her mother alive again" },
            { id: "c", text: "Relief at catching her flight on time" },
            { id: "d", text: "Excitement about moving abroad" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Beneath the reassuring words and repeated smiles lies her childhood fear of final separation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Keeping Quiet",
      description:
        "Flamingo Poetry Ch. 10 — Pablo Neruda's call for a brief global pause of introspective silence, ecological restraint, and universal brotherhood.",
      htmlContent: `
        <h2>1. Poet & Central Message</h2>
        <p>Chilean Nobel laureate <strong>Pablo Neruda</strong> urges humanity to pause for just <strong>twelve seconds</strong>—keep still, speak no language, and stop frantic destructive action—to rediscover empathy, inner peace, and harmony with Earth.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Clarifications by Neruda</span>
          <ul>
            <li><strong>Counting to Twelve:</strong> Symbolizes 12 hours on a clock or 12 months of the year—a brief, universal pause.</li>
            <li><strong>Not "Total Inactivity":</strong> Neruda explicitly clarifies: <em>"I want no truck with death"</em>—stillness is mindful reflection, NOT lifeless inertia.</li>
            <li><strong>Three Groups Transformed:</strong> (1) Fishermen in cold seas would stop harming whales; (2) Salt gatherers would pause to notice their hurt hands; (3) Warmongers ("green wars, wars with gas, wars with fire") would put on clean clothes and walk with their brothers in the shade, doing nothing.</li>
          </ul>
        </div>

        <h2>2. Key Symbols & Poetic Devices</h2>
        <table>
          <thead>
            <tr>
              <th>Expression</th>
              <th>Device</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>"not move our arms so much"</td>
              <td><strong>Pun</strong></td>
              <td><em>Arms</em> = both human limbs (restless activity) and military weapons</td>
            </tr>
            <tr>
              <td>"sudden strangeness" / "we will"</td>
              <td><strong>Alliteration</strong></td>
              <td>Musical emphasis on an unprecedented moment of shared unity</td>
            </tr>
            <tr>
              <td>"Earth can teach us / as when everything seems dead and later proves to be alive"</td>
              <td><strong>Personification &amp; Nature Metaphor</strong></td>
              <td>In winter Earth appears dormant/dead, yet regenerates life in spring—proving quiet stillness nurtures renewal</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What is the 'sadness' that Neruda refers to in the poem?</span>
          <p>Modern humans are trapped in a single-minded obsession with keeping our lives moving—rushing blindly without understanding ourselves. The <em>sadness</em> is this existential alienation: never pausing to reflect, and constantly threatening ourselves with self-destruction ("threatening ourselves with death").</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Explain: "victory with no survivors".</span>
          <p>In wars with gas and fire (chemical and nuclear warfare), devastation is total. Even the apparent victor inherits only a ruined planet and dead bodies—making "victory" hollow and meaningless.</p>
        </div>
      `,
      questions: [
        {
          text: "What does Pablo Neruda mean by 'I want no truck with death' in 'Keeping Quiet'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He refuses to write about funerals" },
            { id: "b", text: "His plea for stillness should NOT be confused with total inactivity or death; life is meant to be lived mindfully" },
            { id: "c", text: "He wants factories to double production" },
            { id: "d", text: "He believes humans are immortal" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Neruda draws a crisp line between reflective pause (life-affirming) and total inactivity (death).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to Neruda, what positive changes would a moment of collective silence bring?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Fishermen in the cold sea would not harm whales" },
            { id: "b", text: "The man gathering salt would look at his hurt hands" },
            { id: "c", text: "Those preparing green, gas, and fire wars would put on clean clothes and walk peacefully with brothers" },
            { id: "d", text: "All human speech and languages would be permanently abolished forever" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Neruda asks to stop speaking 'for once' (not permanently) so ecological harm, self-neglect, and warfare pause for reflection.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In 'not move our arms so much', the word 'arms' is a pun referring to both human limbs and weapons.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Neruda uses 'arms' cleverly to call for pausing both physical restlessness and armed violence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What lesson does Earth teach us in the concluding lines of 'Keeping Quiet'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Beneath apparent dormancy and stillness (like winter), vibrant life quietly prepares to bloom" },
            { id: "b", text: "Humans should abandon cities and stop farming" },
            { id: "c", text: "Nature is indifferent to human survival" },
            { id: "d", text: "Silence lasts forever without change" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Earth shows that apparent stillness is not death—quiet regeneration keeps life alive.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Thing of Beauty",
      description:
        "Flamingo Poetry Ch. 11 — John Keats's Romantic ode celebrating beauty as an eternal source of joy, solace, and spiritual nourishment.",
      htmlContent: `
        <h2>1. Poet, Source & Central Philosophy</h2>
        <p>Excerpted from Book I of English Romantic poet <strong>John Keats's</strong> epic poem <em>Endymion: A Poetic Romance</em> (1818), <em>A Thing of Beauty</em> affirms that true beauty never fades into nothingness; instead, its loveliness increases and shields our weary spirits against despair.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Humanity Needs Beauty</span>
          <p>Human life is shadowed by <strong>despondence</strong>, the <strong>inhuman dearth of noble natures</strong>, <strong>gloomy days</strong>, and <strong>unhealthy and o'er-darkened ways</strong>. Despite all sorrow, <em>"some shape of beauty moves away the pall from our dark spirits"</em>.</p>
        </div>

        <h2>2. Catalogue of Beautiful Things & Poetic Devices</h2>
        <table>
          <thead>
            <tr>
              <th>Element in Poem</th>
              <th>Poetic Device / Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>"a bower quiet for us, and a sleep / Full of sweet dreams, and health, and quiet breathing"</td>
              <td><strong>Metaphor:</strong> Beauty acts like a cool shady shelter granting restorative peace</td>
            </tr>
            <tr>
              <td>"wreathing a flowery band to bind us to the earth"</td>
              <td><strong>Metaphor:</strong> Every morning beauty weaves an emotional bond renewing our attachment to life</td>
            </tr>
            <tr>
              <td>Sun, moon, old &amp; young trees ("sprouting a shady boon for simple sheep"), daffodils, clear rills, musk-rose blooms</td>
              <td><strong>Visual &amp; Olfactory Imagery:</strong> Nature's generous, everyday gifts</td>
            </tr>
            <tr>
              <td>"grandeur of the dooms we have imagined for the mighty dead"</td>
              <td><strong>Oxymoron &amp; Allusion:</strong> Noble legends and sacrifices of great heroes inspire living souls</td>
            </tr>
            <tr>
              <td>"An endless fountain of immortal drink, / Pouring unto us from the heaven's brink"</td>
              <td><strong>Metaphor:</strong> Beauty is divine nectar continuously flowing from heaven</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why is "grandeur" associated with the "mighty dead"?</span>
          <p>The "mighty dead" refers to heroic, noble ancestors who sacrificed their lives for lofty ideals. Their inspiring tales ("all lovely tales that we have heard or read") possess timeless grandeur and continue to uplift humanity long after their passing.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Explain: "Its loveliness increases; it will never pass into nothingness."</span>
          <p>Unlike transient material possessions, a thing of beauty deepens in charm whenever we recall or experience it. Its memory nourishes our soul forever rather than vanishing with time.</p>
        </div>
      `,
      questions: [
        {
          text: "What does John Keats mean by saying we are 'wreathing a flowery band to bind us to the earth' every morrow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "People weave garlands only during spring festivals" },
            { id: "b", text: "Beautiful experiences give us renewed joy and reason every morning to stay connected to life despite sorrow" },
            { id: "c", text: "Nature traps humans against their will" },
            { id: "d", text: "Flowers cure physical fever" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Beauty creates a fresh bond of love and hope each day, keeping despair from breaking our spirit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sorrows of human life does Keats list that beauty helps lift away?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Despondence and gloomy days" },
            { id: "b", text: "The inhuman dearth of noble natures" },
            { id: "c", text: "Unhealthy and o'er-darkened ways" },
            { id: "d", text: "A shortage of industrial machines" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Keats explicitly cites despondence, scarcity of noble souls, gloomy days, and darkened moral paths.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In 'A Thing of Beauty', Keats includes 'lovely tales' of heroic ancestors alongside natural sights like daffodils and clear rills.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Both nature (sun, moon, trees, streams, musk-roses) and inspiring human legends ('mighty dead') form the endless fountain of beauty.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which poetic device dominates 'An endless fountain of immortal drink / Pouring unto us from the heaven's brink'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metaphor (comparing beauty to divine eternal nectar)" },
            { id: "b", text: "Simile" },
            { id: "c", text: "Pun" },
            { id: "d", text: "Satire" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Beauty is directly equated with an eternal heavenly fountain pouring spiritual nourishment without 'like' or 'as'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "A Roadside Stand",
      description:
        "Flamingo Poetry Ch. 12 — Robert Frost's searing social critique of urban indifference, hypocritical politicians, and rural poverty.",
      htmlContent: `
        <h2>1. Poet & Central Critique</h2>
        <p><strong>Robert Frost</strong> gives a compassionate voice to impoverished countryside folk who set up a modest shed ("roadside stand") beside a busy highway—not begging for charity, but pleading pathetically for a tiny share of the <em>"flower of cities"</em> (cash money) to uplift their bleak lives.</p>

        <h2>2. Urban Callousness & Political Hypocrisy</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Contrast Between Rural Sellers and City Motorists</span>
          <ul>
            <li><strong>Polished Traffic:</strong> Wealthy city drivers speed past with eyes fixed straight ahead. If anyone pauses, it is only to complain that clumsy 'N' and 'S' signs mar the landscape, to ask for directions, to back and turn around, or to ask for a gallon of gas!</li>
            <li><strong>Hollow Promises:</strong> Those in power ("greedy good-doers, beneficent beasts of prey") promise to relocate villagers into villages near theatres and stores where they won't have to think for themselves—actually soothing them to sleep while destroying their self-reliance and stealing peace.</li>
            <li><strong>Childish Longing in Vain:</strong> All day, farmers wait by the open window hoping for the sound of squealing brakes—only to face heartbreaking silence.</li>
          </ul>
        </div>

        <h2>3. Key Poetic Devices</h2>
        <table>
          <thead>
            <tr>
              <th>Phrase</th>
              <th>Device</th>
              <th>Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>"polished traffic" / "selfish cars"</td>
              <td><strong>Transferred Epithet</strong></td>
              <td>Epithets ("polished", "selfish") belong to wealthy urban passengers, transferred onto vehicles</td>
            </tr>
            <tr>
              <td>"greedy good-doers" / "beneficent beasts of prey"</td>
              <td><strong>Oxymoron &amp; Alliteration</strong></td>
              <td>Exposes politicians/welfare schemers pretending charity while exploiting rural poor</td>
            </tr>
            <tr>
              <td>"the sadness that lurks near the open window"</td>
              <td><strong>Personification</strong></td>
              <td>Waiting hope turns into lingering grief</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What was the plea of the folk who had put up the roadside stand?</span>
          <p>They did not ask for a "dole of bread" (charity); they sincerely wanted to earn honest money by selling wild berries in wooden quarts and crook-necked golden squash, so some city cash would keep their lives from sinking and fulfilling the movie-like prosperity promised by political parties.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did Frost momentarily wish to put the villagers "out of their pain", and how does he regain sanity?</span>
          <p>Overwhelmed by their endless, unfulfilled longing, Frost confesses a dark impulse to end their suffering at one stroke—until sober reflection reminds him he could never wish such harm, only desiring someone to gently relieve <em>his</em> pain the next day.</p>
        </div>
      `,
      questions: [
        {
          text: "What did the farmers at the roadside stand NOT want from the city dwellers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Honest cash in exchange for berries and squash" },
            { id: "b", text: "A 'dole of bread' (humiliating charity or alms)" },
            { id: "c", text: "Stopping cars to buy farm produce" },
            { id: "d", text: "Economic dignity" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Frost explicitly emphasizes 'It would not be fair to say for a dole of bread'—they sought fair trade, not alms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For which selfish reasons do city cars occasionally stop near the roadside stand?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "To use the yard to back and turn around" },
            { id: "b", text: "To ask the way to where the road is bound" },
            { id: "c", text: "To ask if they could buy a gallon of gas" },
            { id: "d", text: "To generously purchase all the wooden quarts of berries" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "None stop to buy farm produce; they stop only to turn, ask directions, or demand petrol.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The expressions 'greedy good-doers' and 'beneficent beasts of prey' are examples of oxymoron praising the government's rural welfare schemes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. They are oxymorons used sarcastically to condemn exploitative politicians and planners who profit while pretending to help.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What poetic device is used in 'polished traffic' and 'selfish cars'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Transferred Epithet" },
            { id: "b", text: "Simile" },
            { id: "c", text: "Onomatopoeia" },
            { id: "d", text: "Hyperbole" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Adjectives describing human qualities ('polished', 'selfish') are transferred from the rich drivers to the traffic and cars.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Aunt Jennifer's Tigers",
      description:
        "Flamingo Poetry Ch. 13 — Adrienne Rich's feminist lyric contrasting a timid wife's marital oppression with the immortal fearlessness of her art.",
      htmlContent: `
        <h2>1. Poet & Central Feminist Theme</h2>
        <p>American poet <strong>Adrienne Rich</strong> presents the quiet tragedy of <strong>Aunt Jennifer</strong>, trapped in an oppressive patriarchal marriage, who channels her suppressed yearning for freedom, grace, and courage into needlework tigers that will outlive her.</p>

        <h2>2. Contrast: Aunt Jennifer vs Her Tigers</h2>
        <table>
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Aunt Jennifer</th>
              <th>Her Embroidered Tigers</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nature &amp; Demeanour</td>
              <td>Terrified, nervous ("fingers fluttering through her wool")</td>
              <td>"Prance across a screen", fearless, confident ("do not fear the men beneath the tree"), "sleek chivalric certainty"</td>
            </tr>
            <tr>
              <td>Colour &amp; Imagery</td>
              <td>Pale, weighed down by domestic servitude</td>
              <td>"Bright topaz denizens of a world of green" (vibrant yellow-gold energy)</td>
            </tr>
            <tr>
              <td>Post-Mortem Fate</td>
              <td>"Terrified hands will lie / Still ringed with ordeals she was mastered by"</td>
              <td>"Will go on prancing, proud and unafraid" — art achieves immortality beyond human bondage</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Explain the pun and symbolism in "The massive weight of Uncle's wedding band".</span>
          <p>Physically, a gold wedding band is tiny and light; metaphorically, it feels "massive" because it symbolizes the heavy burden of patriarchal duties, fear, and loss of autonomy imposed on Aunt Jennifer—making even pulling an ivory needle exhausting.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Explain the double meaning of "ringed with ordeals".</span>
          <p><em>"Ringed"</em> plays on two meanings: (1) wearing the physical wedding <em>ring</em> even in her coffin, and (2) being <em>encircled/trapped</em> throughout her life by traumatic marital hardships from which only death frees her—yet her art remains proudly unafraid.</p>
        </div>
      `,
      questions: [
        {
          text: "Why do Aunt Jennifer's fingers 'flutter through her wool' while finding even the ivory needle hard to pull?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because the wool yarn is tangled" },
            { id: "b", text: "Because lifelong fear and the emotional burden of her oppressive marriage have broken her confidence" },
            { id: "c", text: "Because she dislikes embroidery" },
            { id: "d", text: "Because the room is freezing cold" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Her trembling fingers reflect psychological terror and exhaustion under 'the massive weight of Uncle's wedding band'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which qualities characterize Aunt Jennifer's embroidered tigers?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bright topaz colour in a world of green" },
            { id: "b", text: "Fearlessness before the men beneath the tree" },
            { id: "c", text: "Sleek, chivalric certainty—proud and unafraid" },
            { id: "d", text: "Cowering timidity mirroring Aunt Jennifer's real life" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The tigers embody everything Aunt Jennifer wishes she could be—bold, free, proud, and immortal through art.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: After Aunt Jennifer dies, her tigers also fade away and submit to Uncle's authority.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Even after her death, the tigers in the panel 'will go on prancing, proud and unafraid'—signifying the permanence of art over mortal oppression.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the phrase 'Still ringed with ordeals she was mastered by' imply?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She will be buried with diamonds" },
            { id: "b", text: "Both the literal wedding ring and the memory of lifelong subjugation remain tied to her even in death" },
            { id: "c", text: "She won a medal for tapestry" },
            { id: "d", text: "She divorced Uncle in her old age" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'Ringed' carries a poignant pun combining the physical ring on her finger with being encircled by painful trials.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Third Level",
      description:
        "Vistas Ch. 1 — Jack Finney's psychological sci-fi tale blending Grand Central Station with nostalgic escapism into 1894 Galesburg.",
      htmlContent: `
        <h2>1. Genre, Theme & Psychological Premise</h2>
        <p><strong>Jack Finney</strong> weaves time-travel fantasy with modern psychological anxiety. Thirty-one-year-old <strong>Charley</strong> claims to have stumbled onto a secret <strong>Third Level</strong> at New York's Grand Central Station (which officially has only two levels)—an escape hatch from a modern world <em>"full of insecurity, fear, war, worry and all the rest of it"</em>.</p>

        <h2>2. Reality vs Nostalgic Fantasy (1894 Galesburg)</h2>
        <table>
          <thead>
            <tr>
              <th>Clue / Detail</th>
              <th>Modern Reality (1950s)</th>
              <th>The Third Level (1894)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Station Architecture</td>
              <td>Busy, growing like a tree pushing out corridors; two levels</td>
              <td>Smaller rooms, fewer ticket windows, open-flame gaslights, brass spittoons, Currier &amp; Ives locomotive</td>
            </tr>
            <tr>
              <td>People &amp; Newspaper</td>
              <td>Modern suits; anxious commuters</td>
              <td>Derby hats, four-button suits, leg-of-mutton sleeves; <em>The World</em> dated <strong>June 11, 1894</strong> (lead story about President Cleveland)</td>
            </tr>
            <tr>
              <td>Why Galesburg, Illinois?</td>
              <td>Post-WWII tension</td>
              <td>Peaceful town, big old frame houses, summer evenings twice as long, 20 years before WWI and 40 years before WWII</td>
            </tr>
          </tbody>
        </table>

        <h2>3. The Twist: Sam Weiner's Letter</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What is a "First-Day Cover", and how does Sam's letter blur reality and fantasy?</span>
          <p>When a new stamp is issued, philatelists (stamp collectors) buy it on day one, mail a blank-paper envelope to themselves, and keep the postmarked envelope as a <em>first-day cover</em>. In his grandfather's collection, Charley finds an envelope postmarked <strong>July 18, 1894</strong> (Galesburg) carrying a 6-cent President Garfield stamp—inside is a letter signed by his psychiatrist friend <strong>Sam</strong>, urging Charley and Louisa to keep looking for the Third Level! Earlier, Charley noticed Sam had bought $800 worth of old-style currency—enough to set up a hay, feed, and grain business in 1894 since psychiatry didn't exist then!</p>
        </div>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Solved Q2 — What did Sam diagnose as a "waking-dream wish fulfillment"?</span>
          <p>Initially, Sam dismissed Charley's Third Level discovery (and even his stamp-collecting hobby) as a temporary refuge from reality—until Sam himself got caught up in Charley's nostalgic vision of peaceful 1894 Galesburg.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Vistas Supplementary — Master Irony & Character Sheet",
          description: "High-yield comparison of central ironies, moral dilemmas, and endings across all 6 Vistas chapters.",
          htmlContent: `
            <h2>Vistas Class 12 — Core Themes & Ironies</h2>
            <table>
              <thead>
                <tr><th>Story</th><th>Protagonist</th><th>Core Conflict / Irony</th></tr>
              </thead>
              <tbody>
                <tr><td>The Third Level</td><td>Charley &amp; Sam</td><td>Psychiatrist diagnosing escapism ends up escaping to 1894 himself!</td></tr>
                <tr><td>The Tiger King</td><td>Maharaja Jung Jung Bahadur</td><td>Kills 99 live tigers to defy fate, yet dies from a 2-anna wooden toy tiger's sliver</td></tr>
                <tr><td>Journey to the End of the Earth</td><td>Tishani Doshi</td><td>Tiny microscopic phytoplankton control the fate of Earth's whole food chain</td></tr>
                <tr><td>The Enemy</td><td>Dr. Sadao &amp; Hana</td><td>Patriotic Japanese surgeon risks treason to save an American enemy soldier's life</td></tr>
                <tr><td>On the Face of It</td><td>Mr. Lamb &amp; Derry</td><td>Old man who teaches a scarred boy not to fear life dies alone just as Derry returns</td></tr>
                <tr><td>Memories of Childhood</td><td>Zitkala-Sa &amp; Bama</td><td>Two marginalized girls resist cultural erasure &amp; caste stigma via education and spirit</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "What was psychiatrist Sam Weiner's initial diagnosis of Charley's claim about the Third Level?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A genuine portal built by Grand Central engineers" },
            { id: "b", text: "A 'waking-dream wish fulfillment' born of Charley's unhappiness and modern anxiety" },
            { id: "c", text: "A practical joke by Louisa" },
            { id: "d", text: "Optical illusion caused by electric lights" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sam argued the modern world is full of war, worry, and fear, making Charley invent an escape—even citing his stamp collecting as refuge.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which details convinced Charley at the Third Level that he had walked back into 1894?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Open-flame gaslights and brass spittoons on the floor" },
            { id: "b", text: "A small Currier & Ives locomotive with a funnel-shaped stack" },
            { id: "c", text: "A copy of 'The World' newspaper dated June 11, 1894" },
            { id: "d", text: "Digital departure screens and jet-plane posters" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Every visual detail—gaslights, 1890s fashion, Currier & Ives train, and the 1894 issue of The World—confirmed the 1894 setting.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Charley was able to purchase two tickets to Galesburg immediately at the Third Level ticket window.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The clerk stared at Charley's modern currency bills, thought he was trying to cheat him, and threatened arrest—so Charley fled.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Sam say he hoped to set up a 'hay, feed and grain business' in 1894 Galesburg?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because he hated medicine" },
            { id: "b", text: "Because psychiatry as a profession didn't exist in peaceful 1894 Galesburg" },
            { id: "c", text: "Because Charley's grandfather owned a farm" },
            { id: "d", text: "Because $800 couldn't buy paper" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sam noted he couldn't go back to his old business in 1894—not least because nobody needed a psychiatrist in peaceful 1894!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Tiger King",
      description:
        "Vistas Ch. 2 — Kalki's brilliant political satire on royal arrogance, sycophancy, and inescapable dramatic irony.",
      htmlContent: `
        <h2>1. Genre & Satirical Target</h2>
        <p>Tamil writer <strong>Kalki</strong> (Ramaswamy Krishnamurthy) uses hilarious hyperbole and dramatic irony to mock the whims of princely rulers who neglect public welfare to indulge egoistic superstitions—and the spineless courtiers who enable them.</p>

        <h2>2. Plot Ironies & Key Episodes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Prophecy & The Vow</span>
          <p>When the Maharaja of Pratibandapuram (Sir Jilani Jung Jung Bahadur) was just <strong>10 days old</strong>, astrologers foretold his death would come from a tiger (born in the hour of the Bull—enemy of the Tiger). The infant miraculously spoke: <em>"Let tigers beware!"</em> The Chief Astrologer added that he might kill 99 tigers, but must beware of the <strong>hundredth tiger</strong>.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Crisis</th>
              <th>Maharaja's Absurd Action</th>
              <th>Satirical Target</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>British Officer wants tiger photo</td>
              <td>Refuses permission; sends 50 diamond rings (~Rs. 3 lakh) to officer's wife (Duraisani) expecting her to pick 1–2—she keeps all 50!</td>
              <td>Bribery &amp; hollow colonial etiquette to save his throne</td>
            </tr>
            <tr>
              <td>Tigers extinct in Pratibandapuram (70 killed)</td>
              <td>Marries a princess from a state with a huge tiger population; kills 29 more on father-in-law visits</td>
              <td>Marriage reduced to a hunting convenience</td>
            </tr>
            <tr>
              <td>100th Tiger missing</td>
              <td>Doubles village tax, then threatens to fire the Dewan—who secretly brings an old zoo tiger from People's Park, Madras</td>
              <td>Sycopahancy &amp; abuse of state power; hunters shoot the fainted tiger quietly</td>
            </tr>
            <tr>
              <td>3rd Birthday Gift</td>
              <td>Buys a poorly carved 2-anna wooden tiger (shopkeeper fears telling true price, charges Rs. 300!)</td>
              <td>A tiny wooden sliver infects his right hand; famous Madras surgeons operate—"Operation successful. Maharaja is dead."</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Explain the dramatic irony in the ending: "The operation was successful. The Maharaja is dead."</span>
          <p>For the surgeons, the procedure went smoothly on technical terms, yet the patient died—echoing Kalki's dark comedy throughout the story. More profoundly, the Maharaja spent his entire life slaughtering 99 real tigers to defeat fate, only for the "hundredth tiger"—a lifeless wooden toy—to take its revenge.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did the Maharaja's hunters decide NOT to tell him he had missed the hundredth tiger?</span>
          <p>The old zoo tiger had merely fainted from the shock of the bullet whizzing past. Realizing the Maharaja would furiously dismiss them if he discovered the truth, one of the hunters shot the tiger dead from one foot away and celebrated a fake victory.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did the Maharaja send fifty expensive diamond rings to the British officer's wife (the duraisani)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It was a wedding gift for his own daughter" },
            { id: "b", text: "To appease the angry British officer after refusing him permission to hunt a tiger in Pratibandapuram" },
            { id: "c", text: "To reward her for catching the hundredth tiger" },
            { id: "d", text: "Because diamonds were worthless in his kingdom" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "He feared losing his kingdom over offending a high-ranking British officer, so he spent Rs. 3 lakh on diamond rings—all of which she greedily kept.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which ironies define the climax of 'The Tiger King'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Maharaja thought he killed the 100th tiger, whereas his bullet actually missed and a hunter shot it later" },
            { id: "b", text: "The actual fatal 'hundredth tiger' turned out to be a cheap wooden toy tiger" },
            { id: "c", text: "Three famous surgeons declared 'The operation was successful. The Maharaja is dead.'" },
            { id: "d", text: "The Chief Astrologer cut off his own tuft in shame because the king survived" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Fate fulfilled the Chief Astrologer's prophecy through a wooden sliver—he never had to cut his tuft!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Dewan arranged the hundredth tiger from the People's Park in Madras and pushed it into the forest near the Maharaja's camp.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Terrified of losing his post, the Dewan and his wife hauled an aged tiger from Madras in their car and left it in the forest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What motivated the Maharaja to marry a princess from another royal state?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Love for music and painting" },
            { id: "b", text: "Checking the tiger population statistics in her father's state so he could kill his remaining 30 tigers" },
            { id: "c", text: "Acquiring a larger army" },
            { id: "d", text: "Escaping British taxes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "He asked the Dewan to draw up tiger statistics across royal states first and married solely to hunt five or six tigers each time he visited his father-in-law.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Journey to the End of the Earth",
      description:
        "Vistas Ch. 3 — Tishani Doshi's Antarctic travelogue exploring Gondwana, climate change, and the 'Students on Ice' youth initiative.",
      htmlContent: `
        <h2>1. Expedition Context & Geological History</h2>
        <p>Traveling aboard the Russian research vessel <em>Akademik Shokalskiy</em>, <strong>Tishani Doshi</strong> crosses nine time zones, six checkpoints, and three bodies of water to reach Antarctica—the coldest, driest, windiest continent—to understand <strong>Earth's past, present, and future</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">650 Million Years Ago: Gondwana</span>
          <ul>
            <li>A giant southern supercontinent centred roughly around present-day Antarctica, enjoying a warm climate with lush flora and fauna long before humans arrived.</li>
            <li>About 500 million years later (around dinosaur extinction and mammal rise), Gondwana fractured: <strong>India pushed northwards</strong> jamming against Asia to buckle the <strong>Himalayas</strong>; South America drifted toward North America opening the freezing <strong>Drake Passage</strong> and creating the circumpolar current around Antarctica.</li>
          </ul>
        </div>

        <h2>2. Ecological Lessons & "Students on Ice"</h2>
        <table>
          <thead>
            <tr>
              <th>Key Concept</th>
              <th>Why It Matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Human Impact in 12,000 Years</td>
              <td>Humanity has created a disproportionate "ruckus"—dominating nature with villages/megacities and burning fossil fuels to trap carbon blankets</td>
            </tr>
            <tr>
              <td>Students on Ice (Geoff Green)</td>
              <td>Stopped taking wealthy retired celebrities who could give little back; instead takes high-school students—future policymakers—at an age ready to absorb and act</td>
            </tr>
            <tr>
              <td>Parable of Phytoplankton</td>
              <td>Single-celled microscopic marine grasses convert sunlight into food; ozone depletion could collapse phytoplankton, starving marine birds, mammals, and the global carbon cycle!</td>
            </tr>
            <tr>
              <td>Walk on the Ocean (65.55&deg; S)</td>
              <td>52 expedition members walk on a metre-thick ice pack above 180 metres of living ocean, witnessing Crabeater seals basking like stray dogs</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why is Antarctica the ideal place to study Earth's past, present, and future?</span>
          <p>Antarctica has never sustained a permanent human population, keeping it relatively pristine. More importantly, its half-million-year-old <strong>ice cores</strong> trap microscopic carbon records that reveal past climate shifts, while its visibly retreating glaciers and collapsing ice shelves warn us starkly about present and future global warming.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Explain the metaphor: "Take care of the small things and the big things will take care of themselves."</span>
          <p>Doshi applies this adage to <strong>phytoplankton</strong>: if we protect Earth's smallest, foundational organisms from ozone depletion and warming, the entire ocean food web and atmospheric balance will remain healthy.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did Canadian educator Geoff Green start taking high-school students rather than celebrities to Antarctica?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Students paid higher ticket prices" },
            { id: "b", text: "Retired celebrities could give back very little, whereas young students are future policymakers ready to absorb, learn, and act" },
            { id: "c", text: "Celebrities refused to board the Russian ship" },
            { id: "d", text: "Students were immune to seasickness" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Geoff Green felt high-schoolers offered an investment in future action when confronted directly with melting glaciers and ice shelves.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which facts about Antarctica and Gondwana are highlighted by Tishani Doshi?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Antarctica holds 90% of Earth's total ice volumes and has no trees, billboards, or buildings" },
            { id: "b", text: "Gondwana thrived with warm climate and rich flora/fauna before breaking up to form India/Himalayas and Antarctica" },
            { id: "c", text: "Antarctic ice cores preserve half-million-year-old carbon records" },
            { id: "d", text: "Antarctica supports large indigenous farming towns" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Antarctica has never sustained a human population—making its untouched ice cores vital geological archives.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Phytoplankton are large whale species living under Antarctic ice shelves.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Phytoplankton are microscopic single-celled plants that sustain the entire Southern Ocean food chain via photosynthesis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What realization struck Tishani Doshi while standing on the metre-thick ice pack at 65.55 degrees South?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "That human survival is completely independent of polar ecosystems" },
            { id: "b", text: "Everything in Earth's ecosystems—from tiny phytoplankton to global warming—is deeply interconnected" },
            { id: "c", text: "That Antarctica would soon turn into a tropical forest overnight" },
            { id: "d", text: "That tourism should expand rapidly there" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Seeing Crabeater seals and standing atop 180 m of breathing ocean convinced her that 'everything does indeed connect'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Enemy",
      description:
        "Vistas Ch. 4 — Pearl S. Buck's wartime moral drama in which Dr. Sadao Hoki upholds universal medical humanity above narrow nationalism.",
      htmlContent: `
        <h2>1. Wartime Setting & Moral Dilemma</h2>
        <p>Set along the foggy Japanese coast during World War II, Nobel laureate <strong>Pearl S. Buck's</strong> <em>The Enemy</em> places Japanese surgeon <strong>Dr. Sadao Hoki</strong> and his wife <strong>Hana</strong> in a life-threatening dilemma when a gravely wounded, unconscious American prisoner of war (<strong>Tom</strong>) washes onto their doorstep.</p>

        <h2>2. Conflicting Loyalties & Characters</h2>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Stance on the American POW</th>
              <th>Inner Conflict / Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dr. Sadao Hoki</td>
              <td>Trained in America; torn between patriotism ("all Americans are our enemy") and his Hippocratic duty as a surgeon</td>
              <td>Operates flawlessly to extract the bullet near the kidney; informs the General, then arranges the prisoner's silent escape when the General forgets</td>
            </tr>
            <tr>
              <td>Hana</td>
              <td>Anxious &amp; gentle; repelled by the enemy yet compassionate</td>
              <td>Washes the soldier herself after Yumi refuses; administers anaesthetic during surgery despite nausea</td>
            </tr>
            <tr>
              <td>The Servants (Yumi, Gardener, Cook)</td>
              <td>Superstitious &amp; rigidly nationalistic ("master ought not to heal the wound of this white man")</td>
              <td>Leave the household after a week out of fear and disapproval—yet remain discreet</td>
            </tr>
            <tr>
              <td>The Old General</td>
              <td>Selfish &amp; dependent solely on Sadao's surgical skill</td>
              <td>Promises to send private assassins to kill Tom quietly—but forgets due to his own gallbladder illness!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why was Dr. Sadao NOT sent to the battlefield with the troops?</span>
          <p>Two reasons: (1) Sadao was perfecting a surgical discovery to render wounds entirely clean, and (2) the aged, powerful General might suddenly require an emergency operation—and trusted only Sadao's skill.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did Dr. Sadao help Tom escape after informing the General?</span>
          <p>After three sleepless nights waiting for the General's assassins who never came, Sadao realized he could not bear the man's murder in his house—nor endanger his own family further. He equipped a boat with food, water, quilts, and a flashlight (instructing Tom to row to a nearby uninhabited island and catch a Korean fishing boat), letting humanity triumph.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Q3 — Explain Sadao's final reflection: "Strange... I wonder why I could not kill him?"</span>
          <p>Remembering prejudiced Americans he had met in the US (his loud landlady, the dull professor's wife), Sadao is baffled by his own moral instinct: despite cultural hatred during war, basic human compassion and his healer's conscience prevailed.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did Dr. Sadao decide to operate on the wounded American soldier despite knowing it could brand him a traitor?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He expected a huge financial reward from the US government" },
            { id: "b", text: "His professional training as a doctor compelled him not to let a dying man perish if he could save him" },
            { id: "c", text: "The servants ordered him to perform the surgery" },
            { id: "d", text: "He did not realize the man was an American until after the operation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "As soon as his fingers felt the bullet and blood, Sadao's trained surgeon's instinct took over—even while whispering 'I don't know why I am doing this'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the Old General fail to send private assassins to kill the American POW at Sadao's house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The General was arrested for treason" },
            { id: "b", text: "Preoccupied with his own severe pain and surgery, the General simply forgot his promise" },
            { id: "c", text: "The assassins could not locate Sadao's beach house" },
            { id: "d", text: "Hana bribed the assassins to go back" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Later, when Sadao confessed the prisoner had escaped, the General admitted he had been suffering terribly and 'forgot what I promised you'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which steps did Sadao take to ensure Tom escaped safely from his house?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Provided a stout boat stocked with food, bottled water, and two quilts" },
            { id: "b", text: "Gave him his own flashlight to signal only at dusk if food ran out—never after dark" },
            { id: "c", text: "Instructed him to row to a nearby unfortified island and wait for a Korean fishing boat" },
            { id: "d", text: "Dressed him in a Japanese army uniform and drove him to Tokyo port" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Sadao gave him Japanese clothes, wrapped his blond hair in a black cloth, supplied a boat/provisions/flashlight, and directed him to the deserted island.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When Yumi refused to wash the white American soldier, Hana bravely washed him herself.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Though trembling and indignant at Yumi's stubbornness, Hana stepped up with dignity to wash the wounded man and help Sadao operate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "On the Face of It",
      description:
        "Vistas Ch. 5 — Susan Hill's poignant one-act play exploring disability, social alienation, and healing friendship between Derry and Mr. Lamb.",
      htmlContent: `
        <h2>1. Dramatic Premise & Title Meaning</h2>
        <p>British playwright <strong>Susan Hill</strong> stages an intimate encounter in an overgrown garden between 14-year-old <strong>Derry</strong>—whose face was scarred on one side by acid—and elderly <strong>Mr. Lamb</strong>, who lost a leg in the war and walks on a tin leg. The title <em>"On the Face of It"</em> carries a double meaning: (1) superficial judgments made solely by outward appearance, and (2) things aren't what they seem "at first glance".</p>

        <h2>2. Contrast: Derry vs Mr. Lamb</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Derry (14 Years)</th>
              <th>Mr. Lamb (Old Man)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Physical Scar</td>
              <td>Acid burned half his face; hates people staring, pitying, or whispering ("a terrible thing")</td>
              <td>Tin leg blown off in war; kids shout "Lamey-Lamb", yet he remains cheerful</td>
            </tr>
            <tr>
              <td>Worldview</td>
              <td>Bitter, withdrawn, suspicious; even feels his mother kisses only his "other side"</td>
              <td>Open, optimistic: refuses curtains on windows, loves weeds alongside flowers ("it's all life"), hears bees <em>singing</em> rather than buzzing</td>
            </tr>
            <tr>
              <td>Turning Point</td>
              <td>Inspired by Mr. Lamb's parable of Beauty and the Beast &amp; the locked-room coward</td>
              <td>Encourages Derry to use his whole brain and legs to achieve more than others—without hatred ("Hatred burns inside worse than acid")</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What is the significance of Mr. Lamb's comparison between weeds and flowers?</span>
          <p>Pointing to his garden, Mr. Lamb asks why one green growing plant is called a "flower" and another a "weed"—both are living things, just like Derry and himself. Value depends on perspective, not arbitrary labels imposed by society.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why is the ending of the play tragic yet hopeful?</span>
          <p>Derry defies his anxious mother and runs back miles to help Mr. Lamb pick crab apples—proving Mr. Lamb succeeded in transforming the boy's spirit. Tragically, Mr. Lamb falls from the ladder alone and dies just as Derry arrives. Derry weeps beside him, yet Mr. Lamb's courage lives on in the transformed boy.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did Mr. Lamb never put curtains on the windows of his house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He could not afford cloth" },
            { id: "b", text: "He disliked shutting things out or in—he loved watching light, darkness, and listening to wind and people" },
            { id: "c", text: "He kept watch against crab-apple thieves" },
            { id: "d", text: "His tin leg got tangled in curtains" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Mr. Lamb's open, uncurtained windows symbolize his refusal to isolate himself from the world despite loneliness.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which arguments did Mr. Lamb use to heal Derry's bitterness about his acid-scarred face?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hatred burns a person inside much worse than acid burned Derry's face" },
            { id: "b", text: "Like weeds and flowers, all living beings have equal worth; beauty is relative" },
            { id: "c", text: "Locking oneself in a room out of fear (like the cautionary tale) brings only absurd ruin" },
            { id: "d", text: "Derry should avoid talking to everyone except his mother" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Mr. Lamb urged Derry to step out into the world, drop self-pity and hatred, and realize he has two arms, two legs, and a sharp mind.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Derry's mother happily encouraged him to spend his evenings with Mr. Lamb in the garden.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Overprotective and suspicious of town rumours, Derry's mother forbade him from returning—forcing Derry to stand up for himself for the first time.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What happens at the very end when Derry rushes back to Mr. Lamb's garden?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They bake crab-apple jelly together" },
            { id: "b", text: "Mr. Lamb has fallen from the ladder while picking apples and lies dead" },
            { id: "c", text: "Mr. Lamb has moved to London" },
            { id: "d", text: "Derry leaves without entering the gate" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "As Mr. Lamb reaches on the ladder to pull down crab apples, the branch snaps and he falls to his death just before Derry reaches him.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Memories of Childhood",
      description:
        "Vistas Ch. 6 — Twin autobiographical accounts by Zitkala-Sa and Bama confronting cultural assimilation and caste untouchability.",
      htmlContent: `
        <h2>1. Dual Voices Against Social Injustice</h2>
        <p><em>Memories of Childhood</em> pairs two powerful autobiographical excerpts from marginalized women across continents—Native American writer <strong>Zitkala-Sa (Gertrude Simmons Bonnin)</strong> and Tamil Dalit writer <strong>Bama (Faustina Mary Fatima Rani)</strong>—uniting around resistance to oppression and dignity of identity.</p>

        <h2>2. Parallel Comparison of the Two Accounts</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Part I: The Cutting of My Long Hair (Zitkala-Sa)</th>
              <th>Part II: We Too Are Human Beings (Bama)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Setting &amp; Form of Oppression</td>
              <td>Carlisle Indian School (snowy "land of apples"); forced Western assimilation—tight shoes, bell-driven eating-by-formula, stripping Indigenous culture</td>
              <td>Rural Tamil Nadu street; Bama (Class 3) sees a Dalit elder holding a vadai packet <em>by its string</em> without touching it for an upper-caste landlord</td>
            </tr>
            <tr>
              <td>Key Symbol</td>
              <td><strong>Shingled (short-cut) hair:</strong> Among Dakota Sioux, short hair was worn only by mourners or captured cowards</td>
              <td><strong>Vadai packet held by string:</strong> Innocent laughter turns to burning anger when Annan explains untouchability</td>
            </tr>
            <tr>
              <td>Resistance &amp; Weapon</td>
              <td>Hides under a bed in a dim room; kicks and scratches wildly until dragged out and tied to a chair</td>
              <td>Follows brother <strong>Annan's</strong> advice: study relentlessly, stand first in class, and force people to seek her friendship with dignity</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Board Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did Bama initially find the sight of the elder carrying the vadai packet funny, and why did she later feel sad?</span>
          <p>To young Bama, seeing a large, strong elder walk doubled over holding a tiny packet carefully by its string looked comical—she thought the vadai might drop out. When her elder brother Annan explained that upper-caste landlords treated Dalits as "polluting", her amusement turned to deep humiliation and fury: why should hardworking elders bow before wealthy people merely for food?</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Compare how Zitkala-Sa and Bama respond to injustice.</span>
          <p>Young Zitkala-Sa's resistance is instinctive and physical—fighting until overpowered—because her spirit refused passive surrender. Bama's resistance is channelled through her brother's wisdom into lifelong intellectual empowerment: excelling in education to dismantle caste indignities.</p>
        </div>
      `,
      questions: [
        {
          text: "Why was Zitkala-Sa terrified when her friend Judewin warned her that the authorities planned to cut her long hair?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It was freezing cold without long hair" },
            { id: "b", text: "In her Native American tribe, only unskilled warriors captured by the enemy or mourners wore short/shingled hair" },
            { id: "c", text: "She feared the scissors were rusty" },
            { id: "d", text: "Her mother forbade her from wearing hats" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Her mother had taught her that cowards wore shingled hair and mourners wore short hair; cutting it stripped her cultural honour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What advice did Annan give Bama to overcome caste discrimination and earn respect?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Quit school and confront the landlord physically" },
            { id: "b", text: "Study with care, learn everything possible, and stand first so people would come to her of their own accord" },
            { id: "c", text: "Move secretly to another country" },
            { id: "d", text: "Stop walking down the bazaar street" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Annan told Bama that because they were born into a marginalized community, they were denied honour—but education was the surest way to throw off those indignities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sensory hardships shocked Zitkala-Sa on her very first day at the boarding school?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Stiff, squeaking leather shoes and clinging dresses replacing soft moccasins and blankets" },
            { id: "b", text: "Eating by formula at a sequence of three shrill bells" },
            { id: "c", text: "The constant clatter of wooden shoes and harsh unknown language" },
            { id: "d", text: "Warm welcome speeches in the Dakota language" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Everything was mechanized, alien, and stripped of warmth—feeling like being tossed about like a wooden puppet.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Bama's elder brother Annan had already learned about caste prejudice when an upper-caste man questioned which street he lived on.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Annan recounted how one of the landlord's men politely asked his name and street solely to determine his caste.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS12_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "NCERT कक्षा 12 हिन्दी कोर (आरोह भाग-2 एवं वितान भाग-2, 2026–27) — काव्य खंड, गद्य खंड, पूरक पाठ्यपुस्तक, काव्य-सौंदर्य (रस, छंद, अलंकार) तथा अभिव्यक्ति और माध्यम का संपूर्ण बोर्ड पाठ्यक्रम।",
  books: [
    {
      title: "Class 12 Hindi Core — Aroh & Vitan Part 2 Complete Board Compendium",
      author: "EduPulse Hindi Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "Hindi",
      description:
        "Comprehensive downloadable PDF guide (English & IAST transliterated summaries) covering all 15 Aroh Part 2 chapters, 3 Vitan Part 2 chapters, Kavya Saundarya, and Abhivyakti aur Madhyam formats.",
      fileName: "class12-hindi-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Aroh Part 2 — Kavya Khand (Ch. 1 - 9)",
          lines: [
            "1. Atmaparichay / Ek Geet (Harivansh Rai Bachchan): Individual identity vs worldly burden ('jag jivan ka bhar'), love & 'din jaldi-jaldi dhalta hai' urgency.",
            "2. Patang (Alok Dhanwa): Childhood energy, autumn sky, rhythmic kite-flying & courage turning fear into resilience.",
            "3. Kavita ke Bahane / Baat Seedhi Thi Par (Kunwar Narayan): Infinite flight of poetry beyond flower/bird; simplicity vs artificial linguistic showmanship.",
            "4. Camere mein Band Apahij (Raghuvir Sahay): Sharp satire on insensitive TV media exploiting human suffering for TRP.",
            "5. Usha (Shamsher Bahadur Singh): Experimental Prayogvad imagery of dawn—'neele shakh', 'raakh se lipa chauka', 'kali sil'.",
            "6. Badal Raag (Suryakant Tripathi 'Nirala'): Cloud as revolutionary force uplifting downtrodden farmers while terrifying exploiters.",
            "7. Kavitavali / Lakshman-Murcha aur Ram ka Vilap (Tulsidas): Economic distress of Kaliyuga + Ram's deeply human lament & Hanuman's Sanjeevani.",
            "8. Rubaiyan (Firaq Gorakhpuri): Vatsalya rasa of mother-child bond during Rakshabandhan & Diwali.",
            "9. Chhota Mera Khet / Bagulon ke Pankh (Umashankar Joshi): Metaphor of poetry as timeless crop (ras ka akshay patra) & mesmerizing twilight cranes.",
          ],
        },
        {
          heading: "Aroh Gadya Khand (Ch. 10 - 15) & Vitan Part 2 (Ch. 16 - 18)",
          lines: [
            "10. Bhaktin (Mahadevi Verma): Memoir of Laxmin—resilience against rural widow exploitation & selfless devotion to Mahadevi.",
            "11. Bazar Darshan (Jainendra Kumar): Consumerism, 'bajarupan', purchasing power vs 'man khali' vs Bhagat ji's contentment.",
            "12. Kale Megha Pani De (Dharamvir Bharati): Scientific rationalism vs traditional belief ('Indrasena') & cultural sacrifice.",
            "13. Pahalwan ki Dholak (Phanishwar Nath Renu): Lutten Pahalwan's dholak battling cholera despair & fading feudal patronage.",
            "14. Shirish ke Phool (Hazari Prasad Dwivedi): Resilience of Shirish in scorching heat; comparison with Kabir & Gandhi's anasakta karma.",
            "15. Shram Vibhajan aur Jati-Pratha (B.R. Ambedkar): Critique of caste-based division of labour & ideal society of liberty, equality, fraternity.",
            "16-18. Vitan Part 2: Silver Wedding (Manohar Shyam Joshi: Yashodhar Babu's generation gap), Joojh (Anand Yadav: struggle for education), Ateet mein Dabe Paon (Om Thanvi: Mohenjo-daro & Harappa civic planning).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Hindi — Aroh Part 2 (Kavya Khand) Unit Exam",
      description:
        "आरोह भाग-2 काव्य खंड (पाठ 1 से 9) — भाव-सौंदर्य, शिल्प-सौंदर्य, अलंकार एवं बोर्ड प्रश्नों का मूल्यांकन।",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "आत्मपरिचय / एक गीत",
        "पतंग",
        "कविता के बहाने / बात सीधी थी पर",
        "कैमरे में बंद अपाहिज",
        "उषा",
        "बादल राग",
        "कवितावली / लक्ष्मण-मूर्च्छा और राम का विलाप",
        "रुबाइयाँ",
        "छोटा मेरा खेत / बगुलों के पंख",
      ],
    },
    {
      title: "Class 12 Hindi — Aroh Part 2 (Gadya Khand) Unit Exam",
      description:
        "आरोह भाग-2 गद्य खंड (पाठ 10 से 15) — संस्मरण, निबंध, कहानी एवं वैचारिक गद्य पर आधारित परीक्षा।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "भक्तिन",
        "बाजार दर्शन",
        "काले मेघा पानी दे",
        "पहलवान की ढोलक",
        "शिरीष के फूल",
        "श्रम विभाजन और जाति-प्रथा",
      ],
    },
    {
      title: "Class 12 Hindi — Vitan Part 2 (Supplementary) Unit Exam",
      description:
        "वितान भाग-2 (सिल्वर वैडिंग, जूझ, अतीत में दबे पाँव) पर आधारित संपूर्ण पूरक परीक्षा।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "सिल्वर वैडिंग",
        "जूझ",
        "अतीत में दबे पाँव",
      ],
    },
  ],
  chapters: [
    {
      title: "आत्मपरिचय / एक गीत",
      description:
        "आरोह काव्य पाठ 1 — हरिवंशराय बच्चन की हालावादी कविताएँ, जिनमें संसार से द्वंद्वात्मक प्रेम और समय की गतिशीलता का मर्म है।",
      htmlContent: `
        <h2>1. कवि परिचय एवं केंद्रीय भाव</h2>
        <p><strong>कवि:</strong> हरिवंशराय बच्चन (हालावाद के प्रवर्तक, 'निशा निमंत्रण' संग्रह)। <strong>'आत्मपरिचय'</strong> में कवि अपने और संसार के बीच खट्टे-मीठे संबंध को उजागर करते हैं कि <em>दुनिया को जानना सरल है, परंतु स्वयं को जानना अत्यंत कठिन</em>। दूसरी कविता <strong>'एक गीत (दिन जल्दी-जल्दी ढलता है)'</strong> समय के तीव्र प्रवाह में प्रेम और लक्ष्य की ऊर्जा का गीत है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मुख्य काव्य-संदेश</span>
          <ul>
            <li><strong>जग-जीवन का भार:</strong> सांसारिक दायित्वों के बावजूद कवि हृदय में <em>'प्यार लिए फिरता हूँ'</em>।</li>
            <li><strong>शीतल वाणी में आग:</strong> विरोधाभास—कवि की कोमल वाणी में भी व्यवस्था के विरुद्ध विद्रोह व प्रेम की तपन छिपी है।</li>
            <li><strong>निज उर के उद्गार:</strong> लोग जिसे कवि का गाना समझते हैं, वह वास्तव में उनके हृदय की पीड़ा का फूट पड़ना है।</li>
            <li><strong>दिन जल्दी-जल्दी ढलता है:</strong> लक्ष्य के प्रति उत्सुक पथिक और घोंसले में लौटते पक्षियों के पंखों में चंचलता आ जाती है, किंतु <em>'मुझसे मिलने को कौन विकल?'</em> सोचकर अकेले कवि के पद शिथिल हो जाते हैं।</li>
          </ul>
        </div>
        <h2>2. काव्य-सौंदर्य एवं शिल्प तालिका</h2>
        <table>
          <thead><tr><th>पंक्ति / पद</th><th>अलंकार / शिल्प</th><th>भावार्थ</th></tr></thead>
          <tbody>
            <tr><td>"शीतल वाणी में आग लिए फिरता हूँ"</td><td><strong>विरोधाभास अलंकार</strong></td><td>कोमल अभिव्यक्ति में छिपा तीव्र क्रांतिकारी/प्रेम भाव</td></tr>
            <tr><td>"बना-बना कितने जग रोज़ मिटाता"</td><td><strong>पुनरुक्ति प्रकाश</strong></td><td>कवि कल्पना से आदर्श संसार गढ़कर अस्वीकारता रहता है</td></tr>
            <tr><td>"रोदन में राग लिए फिरता हूँ"</td><td><strong>विरोधाभास + अनुप्रास</strong></td><td>पीड़ा के भीतर छिपा गहरा प्रेम-संगीत</td></tr>
            <tr><td>"दिन जल्दी-जल्दी ढलता है"</td><td><strong>पुनरुक्ति प्रकाश + गेय छंद</strong></td><td>समय के अविराम बीतने का अहसास</td></tr>
          </tbody>
        </table>
        <h2>3. महत्वपूर्ण बोर्ड प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — कवि संसार से अपने संबंध को 'प्रीति-कलह' जैसा क्यों मानता है?</span>
          <p>कवि सांसारिक वैभव और स्वार्थी बुद्धिजीवियों को ठुकराता है (<em>'मैं और, और जग और, कहाँ का नाता'</em>), परंतु संसार के बिना उनका अस्तित्व भी संभव नहीं है। इसलिए उनका जग से संबंध प्रेम और टकराव दोनों से भरा है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — बच्चे किस आशा में नीड़ों से झाँक रहे होंगे?</span>
          <p>चिड़ियों के छोटे बच्चे भूख, सुरक्षा और माँ के स्नेह की प्रत्याशा में घोंसलों से झाँक रहे होंगे—यही वात्सल्य-स्मृति चिड़ियों के परों में अद्भुत गति भर देती है।</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा सूत्र</span>
          <p>काव्य-सौंदर्य लिखते समय <span class="note-formula">खड़ी बोली + गेय मुक्तक + विरोधाभास/पुनरुक्ति अलंकार + शृंगार एवं वियोग रस</span> का उल्लेख अवश्य करें।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "कक्षा 12 हिन्दी — काव्य-सौंदर्य, रस, छंद एवं अलंकार सूत्र तालिका",
          description: "बोर्ड परीक्षा के काव्य-सौंदर्य प्रश्नों हेतु आरोह की सभी कविताओं के रस, छंद, भाषा एवं अलंकारों की त्वरित तालिका।",
          htmlContent: `
            <h2>काव्य-सौंदर्य त्वरित संदर्भ तालिका</h2>
            <table>
              <thead><tr><th>कविता</th><th>काव्य-धारा एवं भाषा</th><th>प्रमुख अलंकार</th></tr></thead>
              <tbody>
                <tr><td>आत्मपरिचय / एक गीत</td><td>हालावाद, सहज खड़ी बोली</td><td>विरोधाभास, पुनरुक्ति प्रकाश, अनुप्रास</td></tr>
                <tr><td>पतंग</td><td>बिंबात्मक, मुक्त छंद</td><td>मानवीकरण, उपमा, रूपक</td></tr>
                <tr><td>कविता के बहाने</td><td>नई कविता, खड़ी बोली</td><td>मानवीकरण, प्रश्न अलंकार, अनुप्रास</td></tr>
                <tr><td>उषा</td><td>प्रयोगवादी बिंब-विधान</td><td>उपमा, उत्प्रेक्षा, मानवीकरण</td></tr>
                <tr><td>बादल राग</td><td>छायावादी क्रांति-स्वर, तत्सम प्रधान</td><td>मानवीकरण, रूपक, पुनरुक्ति</td></tr>
                <tr><td>कवितावली / लक्ष्मण-मूर्च्छा</td><td>भक्तिकाल, ब्रज एवं अवधी (कवित्त/सवैया/दोहा-चौपाई)</td><td>अनुप्रास, उत्प्रेक्षा, करुण रस</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "'शीतल वाणी में आग लिए फिरता हूँ' पंक्ति में कौन-सा प्रमुख अलंकार है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "श्लेष अलंकार" },
            { id: "b", text: "विरोधाभास अलंकार" },
            { id: "c", text: "यमक अलंकार" },
            { id: "d", text: "अतिशयोक्ति अलंकार" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "शीतलता और आग परस्पर विरोधी दिखते हुए भी कवि के कोमल शब्दों में छिपे तीव्र भाव का बोध कराते हैं—अतः विरोधाभास अलंकार है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'दिन जल्दी-जल्दी ढलता है' गीत में किन कारणों से पथिक और पक्षी तीव्र गति से बढ़ते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पथिक को भय है कि कहीं मंज़िल से पहले ही रात न हो जाए" },
            { id: "b", text: "चिड़ियों को नीड़ों से झाँकते अपने बच्चों की स्मृति व्याकुल करती है" },
            { id: "c", text: "प्रेम और लक्ष्य-प्राप्ति की उत्सुकता कदमों व परों में स्फूर्ति भरती है" },
            { id: "d", text: "कवि को घर पहुँचकर अपने परिवार से मिलने की जल्दी है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "कवि स्वयं को एकाकी बताता है ('मुझसे मिलने को कौन विकल?'); जबकि पथिक और पक्षियों में लक्ष्य व स्नेह की प्रेरणा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'आत्मपरिचय' कविता में कवि स्वयं को 'जग का ध्यान' करने वाला आज्ञाकारी सांसारिक व्यक्ति मानता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। कवि स्पष्ट कहता है—'मैं कभी न जग का ध्यान किया करता हूँ' और दुनिया के स्वार्थी मानदंडों से ऊपर प्रेम को रखता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कवि ने अपने रोदन को संसार द्वारा 'गाना' कहे जाने से क्या आशय व्यक्त किया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दुनिया कवि के गहरे अंतर्द्वंद्व को केवल मनोरंजन व तुकबंदी समझ लेती है" },
            { id: "b", text: "कवि सदैव हँसी-मज़ाक के गीत लिखता है" },
            { id: "c", text: "कवि को संगीत का कोई ज्ञान नहीं है" },
            { id: "d", text: "लोग कवि से नाराज़ रहते हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "कवि के लिए कविता उसकी आंतरिक वेदना का सहज उद्गार है, जिसे संसार केवल सुरीला गीत समझता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "पतंग",
      description:
        "आरोह काव्य पाठ 2 — आलोक धन्वा की बिंबात्मक कविता, जिसमें शरद ऋतु और बच्चों के बाल-सुलभ उत्साह, कल्पना और निर्भय साहस का चित्रण है।",
      htmlContent: `
        <h2>1. कवि एवं ऋतु-बिंब</h2>
        <p><strong>आलोक धन्वा</strong> ('दुनिया रोज़ बनती है' संग्रह) की लंबी कविता <em>'पतंग'</em> भादों की अंधेरी वर्षा के बाद चमकती <strong>शरद ऋतु</strong> और रंग-बिरंगी पतंगें उड़ाते बच्चों की उमंग का सजीव दृश्य प्रस्तुत करती है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">शरद ऋतु का मानवीकरण एवं बाल-मनोविज्ञान</span>
          <ul>
            <li><strong>शरद आया पुलों को पार करते हुए:</strong> नई चमकीली साइकिल तेज़ चलाते, घंटी बजाते बालक की तरह शरद ऋतु आकाश को मुलायम बना देती है।</li>
            <li><strong>कपास जैसे कोमल पैर:</strong> बच्चे छतों के खतरनाक किनारों पर बिना भय दौड़ते हैं क्योंकि उनके लचीले शरीर में <em>'पृथ्वी घूमती हुई आती है उनके बेचैन पैरों के पास'</em>।</li>
            <li><strong>रोमांचित शरीर का संगीत:</strong> जब बच्चे छत के किनारों से गिरकर बच जाते हैं, तब वे पहले से अधिक निडर होकर <em>'सुनहले सूरज के सामने'</em> लौट आते हैं।</li>
          </ul>
        </div>
        <h2>2. बिंब-विधान तालिका</h2>
        <table>
          <thead><tr><th>बिंब प्रकार</th><th>काव्यांश</th><th>सौंदर्य</th></tr></thead>
          <tbody>
            <tr><td>दृश्य बिंब</td><td>"खरगोश की आँखों जैसा लाल सवेरा"</td><td>भादों बाद शरद की उजली चमक</td></tr>
            <tr><td>श्रव्य बिंब</td><td>"चमकीले इशारों से बुलाते हुए" / घंटी बजाना</td><td>ताज़गी और चंचल आवाहन</td></tr>
            <tr><td>स्पर्श बिंब</td><td>"सबसे पतला कागज़, सबसे पतली कमानी"</td><td>कोमलता और उड़ान की हल्की अनुभूति</td></tr>
          </tbody>
        </table>
        <h2>3. महत्वपूर्ण बोर्ड प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — 'जन्म से ही वे अपने साथ लाते हैं कपास' से क्या तात्पर्य है?</span>
          <p>कपास कोमलता, हल्केपन और आघात सहने की शक्ति का प्रतीक है। बच्चों का शरीर और मन इतना कोमल व लचीला होता है कि वे कठोर छतों पर दौड़ने की चोट व भय को सहजता से पार कर जाते हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — पतंग किसका प्रतीक है?</span>
          <p>पतंग बच्चों की असीम कल्पना, ऊँची आकांक्षाओं, स्वतंत्रता और उल्लास की उड़ान का प्रतीक है।</p>
        </div>
      `,
      questions: [
        {
          text: "आलोक धन्वा ने 'खरगोश की आँखों जैसा लाल सवेरा' किस ऋतु के आगमन पर कहा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ग्रीष्म ऋतु" },
            { id: "b", text: "शरद ऋतु (भादों की वर्षा बीतने के बाद)" },
            { id: "c", text: "शीत ऋतु" },
            { id: "d", text: "पावस ऋतु" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "तेज़ बौछारों वाला भादों बीत जाने पर चमकीली धूप वाली शरद ऋतु का सवेरा खरगोश की लाल आँखों जैसा उजला दिखता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "छतों के खतरनाक किनारों से गिरने से बच्चों को कौन-से तत्व बचाते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उनके ही रोमांचित शरीर का संगीत" },
            { id: "b", text: "पतंगों की धड़कती ऊँचाइयों से बँधा एक धागा (डोर)" },
            { id: "c", text: "जन्मजात कपास जैसी कोमलता और लचीलापन" },
            { id: "d", text: "अभिभावकों द्वारा छतों पर लगाए गए ऊँचे जाल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "कवि कहता है कि गिरने से उन्हें केवल उनके रोमांचित शरीर का संगीत और महज एक धागा थाम लेता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: एक बार खतरनाक किनारे से गिरकर बच जाने के बाद बच्चे डरकर पतंग उड़ाना छोड़ देते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। बच जाने के बाद वे और अधिक निडर होकर सुनहले सूरज के सामने आ जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'शरद आया पुलों को पार करते हुए / अपनी नई चमकीली साइकिल तेज़ चलाते हुए' में मुख्य अलंकार है:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मानवीकरण अलंकार" },
            { id: "b", text: "यमक अलंकार" },
            { id: "c", text: "संदेह अलंकार" },
            { id: "d", text: "श्लेष अलंकार" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "शरद ऋतु पर साइकिल चलाने और घंटी बजाने वाले बालक की मानवीय क्रियाओं का आरोप किया गया है—अतः मानवीकरण अलंकार है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "कविता के बहाने / बात सीधी थी पर",
      description:
        "आरोह काव्य पाठ 3 — कुँवर नारायण की दो कविताएँ: एक ओर कविता की असीम उड़ान, दूसरी ओर भाषा की सरलता बनाम शब्दजाल की विडंबना।",
      htmlContent: `
        <h2>1. दोनों कविताओं का केंद्रीय प्रतिपाद्य</h2>
        <p>नई कविता के प्रमुख हस्ताक्षर <strong>कुँवर नारायण</strong> की <strong>'कविता के बहाने'</strong> ('इन दिनों' संग्रह) यांत्रिक युग में कविता के अस्तित्व पर उठे संदेह का उत्तर देती है, जबकि <strong>'बात सीधी थी पर'</strong> ('कोई दूसरा नहीं' संग्रह) कथ्य की सहजता और भाषा के आडंबर के टकराव को उभारती है।</p>
        <table>
          <thead><tr><th>तुलना-बिंदु</th><th>चिड़िया / फूल / बच्चा</th><th>कविता</th></tr></thead>
          <tbody>
            <tr><td>चिड़िया बनाम कविता</td><td>चिड़िया की उड़ान 'इस घर से उस घर' तक सीमित है</td><td>कविता की कल्पना की उड़ान देश-काल से परे असीम है ("चिड़िया क्या जाने?")</td></tr>
            <tr><td>फूल बनाम कविता</td><td>फूल खिलकर अंततः मुरझा जाता है</td><td>कविता बिना मुरझाए सदियों तक सुगंध (रस) बिखेरती रहती है</td></tr>
            <tr><td>बच्चा बनाम कविता</td><td>बच्चा बिना भेदभाव के 'सब घर एक कर देता है'</td><td>कविता भी खेल की तरह सीमाओं को तोड़कर सबको जोड़ती है</td></tr>
          </tbody>
        </table>
        <h2>2. 'बात सीधी थी पर' — भाषा का पेच</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कथ्य और भाषा का संबंध</span>
          <p>कवि ने सीधी-सादी बात को प्रभावशाली दिखाने के चक्कर में भाषा को घुमाना-फिराना शुरू किया। जैसे बिना चूड़ी का ध्यान रखे <strong>पेच कसने</strong> पर उसकी चूड़ी मर जाती है और वह कील की तरह बेकार ठोक दिया जाता है—वैसे ही कृत्रिम शब्दजाल से <strong>बात और अधिक पेचीदा</strong> हो गई और भाव का कसाव टूट गया।</p>
        </div>
        <h2>3. हल प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "बात ने जो एक शरारती बच्चे की तरह मुझसे खेल रही थी" का आशय स्पष्ट कीजिए।</span>
          <p>जब कवि उलझी हुई बात को बनावटी शब्दों से सुलझाने में असफल हो गया, तब बात ने शरारती बच्चे की भाँति पसीना पोंछते कवि से पूछा—'क्या तुमने भाषा को सहूलियत से बरतना कभी नहीं सीखा?' अर्थात अच्छा लेखन आडंबर से नहीं, सहजता से सधता है।</p>
        </div>
      `,
      questions: [
        {
          text: "'कविता के बहाने' कविता में कवि ने कविता की समानता किससे की है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मुरझाने वाले फूल से" },
            { id: "b", text: "बिना भेदभाव सबको जोड़ने वाले बच्चे के खेल से" },
            { id: "c", text: "केवल पिंजरे के पक्षी से" },
            { id: "d", text: "व्यापारिक बाज़ार से" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "चिड़िया और फूल की सीमाएँ हैं, किंतु बच्चे के असीम और भेदभावरहित सपनों के खेल की तरह कविता भी सीमातीत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'बात सीधी थी पर' कविता के अनुसार भाषा को ज़बरदस्ती घुमाने-फिराने के क्या परिणाम हुए?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बात और अधिक पेचीदा होती चली गई" },
            { id: "b", text: "बात की चूड़ी मर गई और वह अर्थहीन होकर कील की तरह कस दी गई" },
            { id: "c", text: "अभिव्यक्ति का मूल भाव और प्रभाव नष्ट हो गया" },
            { id: "d", text: "सीधी बात अत्यंत स्पष्ट और सरस बन गई" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "बनावटी भाषा ने कथ्य के मर्म (चूड़ी) को समाप्त कर दिया और ऊपर से ठीक दिखते हुए भी भीतर कसाव नहीं रहा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'बिना मुरझाए महकने के माने फूल क्या जाने' पंक्ति में प्रश्न अलंकार है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। कवि प्रश्न पूछकर फूल की नश्वरता की तुलना में कविता की अमरता सिद्ध करता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बात की चूड़ी मर जाने पर कवि ने क्या किया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कविता लिखना बंद कर दिया" },
            { id: "b", text: "हारकर बात को उसी जगह कील की तरह ज़बरदस्ती ठोक दिया" },
            { id: "c", text: "शब्दकोश जला दिया" },
            { id: "d", text: "सरल शब्दों में नया गीत लिखा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "ऊपर से ठीक-ठाक दिखने वाले, किंतु भीतर से प्रभावहीन शब्दों में बात को अटका देना कील ठोकने जैसा था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "कैमरे में बंद अपाहिज",
      description:
        "आरोह काव्य पाठ 4 — रघुवीर सहाय का तीखा व्यंग्य, जो इलेक्ट्रॉनिक मीडिया की संवेदनहीन टीआरपी-संस्कृति को बेनकाब करता है।",
      htmlContent: `
        <h2>1. कवि परिचय एवं व्यंग्य का उद्देश्य</h2>
        <p><strong>रघुवीर सहाय</strong> ('लोग भूल गए हैं' संग्रह) ने इस कविता में दूरदर्शन/टीवी मीडिया के उस क्रूर चेहरे पर प्रहार किया है जो करुणा दिखाने के नाम पर एक <strong>दिव्यांग व्यक्ति की पीड़ा का व्यावसायिक तमाशा</strong> बनाता है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मीडिया की संवेदनहीनता के चरण</span>
          <ul>
            <li><strong>अहंकारी शुरुआत:</strong> <em>"हम समर्थ शक्तिवान, हम एक दुर्बल को लाएँगे।"</em></li>
            <li><strong>बेतुके, क्रूर प्रश्न:</strong> <em>"क्या आप अपाहिज हैं? तो आप क्यों अपाहिज हैं? आपका अपाहिजपन तो दुःख देता होगा? देता है?"</em></li>
            <li><strong>स्वार्थी लक्ष्य:</strong> निर्माता चाहता है कि दर्शक और अपाहिज दोनों एक साथ रो पड़ें—ताकि कार्यक्रम सफल हो!</li>
            <li><strong>बंद पर्दे पर मुस्कान:</strong> समय ("पर्दे पर वक्त की कीमत है") समाप्त होते ही संचालक मुस्कुराकर कहता है—<em>"आप देख रहे थे सामाजिक उद्देश्य से युक्त कार्यक्रम।"</em></li>
          </ul>
        </div>
        <h2>2. हल प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — कोष्ठकों (Brackets) का प्रयोग कविता में क्या अर्थ देता है?</span>
          <p>कवि ने <em>'(कैमरा दिखाओ इसे बड़ा-बड़ा)', '(यह अवसर खो देंगे?)', '(बस थोड़ी ही कसर रह गई)'</em> जैसे निर्देश कोष्ठकों में रखे हैं, जो कैमरे के पीछे चल रही निर्देशक की यांत्रिक, व्यावसायिक और अमानवीय सोच को सीधे दर्शाते हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — 'पर्दे पर वक्त की कीमत है' कहकर कवि क्या सिद्ध करना चाहता है?</span>
          <p>मीडिया के लिए किसी पीड़ित की भावनाओं से अधिक महत्वपूर्ण प्रसारण का समय और मुनाफा है। दर्शक को रुलाने में असफल रहने पर वह तुरंत मुस्कुराते हुए कार्यक्रम समाप्त कर देता है।</p>
        </div>
      `,
      questions: [
        {
          text: "'कैमरे में बंद अपाहिज' कविता में टीवी संचालक अपाहिज से बार-बार बेतुके प्रश्न क्यों पूछता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उसे सरकारी चिकित्सा सहायता दिलाने के लिए" },
            { id: "b", text: "उसे कैमरे के सामने रुलाकर दर्शकों की सहानुभूति व कार्यक्रम की टीआरपी बढ़ाने के लिए" },
            { id: "c", text: "उसकी आत्मकथा लिखने के लिए" },
            { id: "d", text: "खेल प्रतियोगिता में चुनने के लिए" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "कार्यक्रम का असली उद्देश्य करुणा का व्यापार करके दर्शक और अपाहिज दोनों को साथ रुलाना है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता में मीडिया-कर्मियों के किन अमानवीय व्यवहारों पर व्यंग्य किया गया है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "स्वयं को 'समर्थ शक्तिवान' और अतिथि को 'दुर्बल' समझना" },
            { id: "b", text: "फूली हुई आँख और होंठों की कसमसाहट की बड़ी तस्वीर ज़ूम करके दिखाना" },
            { id: "c", text: "पर्दे पर वक्त की कीमत का हवाला देकर अंत में मुस्कुराते हुए धन्यवाद कहना" },
            { id: "d", text: "अपाहिज की निजता का पूर्ण सम्मान करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "पूरी कविता करुणा के मुखौटे के पीछे छिपी मीडिया की संवेदनहीन क्रूरता को उजागर करती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'आप देख रहे थे सामाजिक उद्देश्य से युक्त कार्यक्रम' वाक्य में गहरा व्यंग्य निहित है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। यह कार्यक्रम सामाजिक संवेदना के नाम पर केवल व्यावसायिक क्रूरता था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अंत में 'बस थोड़ी ही कसर रह गई' से कार्यक्रम-निर्माता का क्या तात्पर्य है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अपाहिज और दर्शक एक साथ रो नहीं पाए, जिससे कार्यक्रम पूरी तरह 'हिट' होने से रह गया" },
            { id: "b", text: "कैमरे की बैटरी खत्म हो गई थी" },
            { id: "c", text: "अपाहिज को पुरस्कार नहीं मिल सका" },
            { id: "d", text: "स्टूडियो की लाइट बंद हो गई थी" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "निर्माता चाहता था कि दोनों रो पड़ें; वैसा न होने पर उसे बस इतनी ही 'कसर' का अफसोस रहता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "उषा",
      description:
        "आरोह काव्य पाठ 5 — शमशेर बहादुर सिंह के अनूठे प्रयोगवादी बिंब, जो सूर्योदय से पूर्व के बदलते आकाश को ग्रामीण जीवन से जोड़ते हैं।",
      htmlContent: `
        <h2>1. कवि एवं प्रयोगवादी शिल्प</h2>
        <p><strong>शमशेर बहादुर सिंह</strong> ('कवियों के कवि') की लघु कविता <em>'उषा'</em> भोर के पल-पल बदलते आकाश का शब्दचित्र है। इसमें पारंपरिक उपमानों के स्थान पर ठेठ <strong>ग्रामीण घरेलू उपमानों</strong> का प्रयोग हुआ है।</p>
        <table>
          <thead><tr><th>भोर का उपमान</th><th>अर्थ / प्राकृतिक दृश्य</th><th>बिंब &amp; अलंकार</th></tr></thead>
          <tbody>
            <tr><td>"बहुत नीला शंख जैसे"</td><td>सूर्योदय से ठीक पहले का गहरा नीला निर्मल आकाश</td><td><strong>उपमा अलंकार</strong></td></tr>
            <tr><td>"राख से लीपा हुआ चौका (अभी गीला पड़ा है)"</td><td>हल्के-सलेटी आकाश में भोर की नमी व पवित्रता</td><td>ग्रामीण स्वच्छता का बिंब</td></tr>
            <tr><td>"बहुत काली सिल ज़रा से लाल केसर से धुल गई हो"</td><td>अँधेरे आकाश में उगती हल्की लालिमा</td><td><strong>उत्प्रेक्षा अलंकार</strong></td></tr>
            <tr><td>"स्लेट पर या लाल खड़िया चाक मल दी हो किसी ने"</td><td>काले आकाश पर बाल-सुलभ लालिमा का फैलना</td><td><strong>उत्प्रेक्षा</strong></td></tr>
            <tr><td>"नील जल में या किसी की गौर झिलमिल देह जैसे हिल रही हो"</td><td>निर्मल नीले नभ में झिलमिलाता श्वेत-सूर्य प्रकाश</td><td><strong>उत्प्रेक्षा + मानवीय सौंदर्य</strong></td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "जादू टूटता है इस उषा का अब / सूर्योदय हो रहा है।" का आशय</span>
          <p>सूर्योदय से पहले आकाश रंगों और बिंबों का अद्भुत जादू रचता है—नीला, सलेटी, केसरिया, गौर झिलमिल। जैसे ही सूर्य निकलता है, तेज़ सुनहली धूप में वे सभी कोमल आभाएँ विलीन हो जाती हैं और 'उषा का जादू' टूट जाता है।</p>
        </div>
      `,
      questions: [
        {
          text: "'उषा' कविता में कवि ने भोर के आकाश की तुलना किस घरेलू कार्य से की है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धान कूटने से" },
            { id: "b", text: "राख से लीपे हुए गीले चौके से" },
            { id: "c", text: "चाँदी के बर्तन चमकाने से" },
            { id: "d", text: "चक्की पीसने से" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नमीयुक्त सलेटी भोर के आकाश को 'राख से लीपा हुआ चौका (अभी गीला पड़ा है)' कहा गया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भोर की लालिमा और बदलते आकाश के लिए शमशेर बहादुर सिंह ने कौन-से उपमान चुने हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बहुत नीला शंख" },
            { id: "b", text: "लाल केसर से धुली काली सिल" },
            { id: "c", text: "लाल खड़िया चाक मली हुई स्लेट" },
            { id: "d", text: "आधुनिक नियॉन बल्ब और ट्रैफिक लाइट" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "कविता के सभी उपमान प्राकृतिक और ग्रामीण परिवेश (शंख, चौका, सिल, स्लेट, खड़िया) से लिए गए हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: सूर्योदय होते ही उषा के बदलते रंगों का 'जादू' और अधिक गाढ़ा हो जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। 'जादू टूटता है इस उषा का अब, सूर्योदय हो रहा है'—प्रखर सूर्य-प्रकाश से भोर के रहस्यमय रंग समाप्त हो जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अभी गीला पड़ा है' कोष्ठक में जोड़ने से भोर के आकाश की किस विशेषता का बोध होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आकाश में भारी बाढ़ आ गई है" },
            { id: "b", text: "सुबह की ताज़गी, शीतल नमी और पवित्रता" },
            { id: "c", text: "शाम के अंधेरे का डर" },
            { id: "d", text: "दोपहर की तपती धूप" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "गीला चौका भोर की ओस, ताज़गी और निर्मल शीतलता को जीवंत करता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "बादल राग",
      description:
        "आरोह काव्य पाठ 6 — सूर्यकांत त्रिपाठी 'निराला' की प्रगतिशील क्रांति-कविता, जहाँ बादल शोषित कृषकों का रक्षक और पूँजीपतियों के लिए भय है।",
      htmlContent: `
        <h2>1. कवि एवं प्रगतिशील क्रांति-चेतना</h2>
        <p><strong>सूर्यकांत त्रिपाठी 'निराला'</strong> ('अनामिका' संग्रह) के छठे खंड में <strong>बादल</strong> केवल जल बरसाने वाला मेघ नहीं, बल्कि <strong>शोषण के विरुद्ध क्रांति का अग्रदूत</strong> है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">दो विरोधी वर्गों पर क्रांति-मेघ का प्रभाव</span>
          <ul>
            <li><strong>शोषक पूँजीपति वर्ग (अट्टालिका):</strong> बड़े-बड़े महल 'आतंक-भवन' हैं। वज्र-गर्जन से शोषक भयभीत होकर आँखें मूँद लेते हैं (<em>'हँसते हैं छोटे पौधे लघुभार... विकल हैं अंगना-अंग'</em>)।</li>
            <li><strong>शोषित कृषक वर्ग (जीर्ण बाहु):</strong> दुर्बल, हड्डियों का ढाँचा बने किसान व्याकुल होकर विप्लव के वीर बादल को पुकारते हैं—क्योंकि जल-विप्लव में कीचड़/निम्न भूमि (छोटे पौधे) ही खिलते हैं।</li>
            <li><strong>अस्थिर सुख पर दुःख की छाया:</strong> पूँजीपतियों का वैभव अन्याय पर टिका होने के कारण सदैव क्रांति के भय से काँपता रहता है।</li>
          </ul>
        </div>
        <h2>2. हल प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — 'विप्लव-रव से छोटे ही हैं शोभा पाते' से क्या आशय है?</span>
          <p>भीषण आँधी-तूफ़ान में बड़े और अहंकारी वृक्ष उखड़ जाते हैं, जबकि धरती से जुड़े छोटे पौधे झुककर बच जाते हैं और वर्षा से हरे-भरे होकर खिल उठते हैं। इसी प्रकार क्रांति से आम गरीब-किसान वर्ग लाभान्वित होता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — 'अट्टालिका नहीं है रे, आतंक-भवन' क्यों कहा गया?</span>
          <p>क्योंकि धनाढ्यों के ये ऊँचे महल गरीबों के खून-पसीने और शोषण की नींव पर खड़े हैं, इसलिए ये सुख के नहीं बल्कि भय और अन्याय के भवन हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "'बादल राग' कविता में निराला ने क्रांति के दूत बादल की गरजना से किसे भयभीत होकर मुँह छिपाते दिखाया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "छोटे पौधों और किसानों को" },
            { id: "b", text: "आतंक-भवनों (अट्टालिकाओं) में रहने वाले शोषक पूँजीपतियों को" },
            { id: "c", text: "समुद्र की लहरों को" },
            { id: "d", text: "जंगल के पक्षियों को" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "शोषक वर्ग का सुख अस्थिर है, इसलिए क्रांति के वज्र-हुंकार से वे भय से अंग ढक लेते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार वर्षा-विप्लव के समय कौन प्रसन्न और लाभान्वित होते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "छोटे पौधे (लघुभार) जो अपार हरियाली से हिल-हिलकर खिल उठते हैं" },
            { id: "b", text: "जीर्ण-शीर्ण कृषक जो बादल को आशा से बुला रहे हैं" },
            { id: "c", text: "धरती के भीतर सोए अंकुर जो नवजीवन पाकर सिर उठाते हैं" },
            { id: "d", text: "विशाल वृक्ष जो जड़ से उखड़ जाते हैं" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "छोटे पौधे, सोए अंकुर और शोषित कृषक क्रांति के बादल से नवजीवन पाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'जीर्ण बाहु, है शीर्ण शरीर' पंक्ति शोषित भारतीय किसान की दयनीय दशा को दर्शाती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। कृषक का सारा रक्त शोषण द्वारा चूस लिया गया है, केवल हड्डियों का ढाँचा शेष है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निराला ने बादल को 'रण-तरी भरी आकांक्षाओं से' किस प्रतीक के रूप में चित्रित किया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दमन के खिलाफ क्रांति और नवनिर्माण की आकांक्षाओं से भरी युद्ध-नौका" },
            { id: "b", text: "केवल व्यापारिक मालवाहक जहाज़" },
            { id: "c", text: "आलस्य का प्रतीक" },
            { id: "d", text: "सूखे और अकाल का कारण" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "बादल रूपी युद्ध-नौका शोषितों की आशाओं से लदी हुई है जो क्रांति का शंखनाद करती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "कवितावली / लक्ष्मण-मूर्च्छा और राम का विलाप",
      description:
        "आरोह काव्य पाठ 7 — गोस्वामी तुलसीदास द्वारा रचित कलियुगी आर्थिक त्रासदी का यथार्थ और श्रीराम के करुण मानवीय विलाप का मार्मिक प्रसंग।",
      htmlContent: `
        <h2>1. प्रथम भाग — कवितावली (उत्तरकांड से)</h2>
        <p><strong>भाषा:</strong> ब्रज | <strong>छंद:</strong> कवित्त व सवैया। तुलसीदास ने अपने युग के भीषण आर्थिक संकट, अकाल, बेरोज़गारी और जातिगत पाखंड का सजीव चित्रण किया है—जहाँ <em>'आगि बड़वागि तें बड़ी है आगि पेट की'</em> (पेट की आग समुद्र की आग से भी बड़ी है)।</p>
        <ul>
          <li>किसान, बनिया, भिखारी, भाट, नौकर, नट, चोर—सब पेट पालने के लिए उल्टे-सीधे व अधर्म के काम करने को विवश हैं।</li>
          <li><strong>समाधान:</strong> राम-भक्ति की घनश्याम-कृपा ही इस दारिद्र्य-रूपी रावण का नाश कर सकती है।</li>
          <li><strong>भक्त की निडरता (सवैया):</strong> <em>'धूत कहौ, अवधूत कहौ...'</em> — तुलसी को किसी की जाति या विवाह से कोई लेना-देना नहीं; वे मस्जिद में भी सो सकते हैं, उन्हें केवल राम के नाम का आसरा है।</li>
        </ul>

        <h2>2. द्वितीय भाग — लक्ष्मण-मूर्च्छा और राम का विलाप (रामचरितमानस — लंकाकांड)</h2>
        <p><strong>भाषा:</strong> अवधी | <strong>छंद:</strong> दोहा-चौपाई (बीच में सोरठा)। शक्तिबाण से मूर्च्छित लक्ष्मण को गोद में लेकर श्रीराम एक साधारण स्नेही भाई की तरह विलाप करते हैं—<em>'जथा पंख बिनु खग अति दीना'</em>।</p>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "सुत बित नारि भवन परिवारा। होहिं जाहिं जग बारहिं बारा॥" में राम क्या तर्क देते हैं?</span>
          <p>राम कहते हैं कि संसार में पुत्र, धन, पत्नी और परिवार बार-बार मिल सकते हैं, परंतु <strong>सगा सहोदर भाई</strong> दोबारा नहीं मिलता। इसी समय हनुमान जी संजीवनी पर्वत सहित प्रकट होते हैं—तुलसी कहते हैं मानो <strong>करुण रस में वीर रस का उदय</strong> हो गया हो!</p>
        </div>
      `,
      questions: [
        {
          text: "'कवितावली' में तुलसीदास ने किस आग को समुद्र की बड़वाग्नि से भी बड़ी बताया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जंगल की दावानल" },
            { id: "b", text: "पेट की आग (भूख और गरीबी की त्रासदी)" },
            { id: "c", text: "लंका दहन की आग" },
            { id: "d", text: "क्रोध की आग" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "तुलसी लिखते हैं—'आगि बड़वागि तें बड़ी है आगि पेट की'—भूख मनुष्य को कुछ भी करने पर विवश कर देती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "लक्ष्मण के मूर्च्छित होने पर श्रीराम के विलाप में कौन-से भाव उभरते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "माता सुमित्रा को कौन सा मुँह दिखाएँगे—इसकी गहरी चिंता" },
            { id: "b", text: "पत्नी के लिए अनुज को खो देने का अपयश सहने का दुःख" },
            { id: "c", text: "पुत्र-धन-नारी के पुनः मिलने किंतु सगे भाई के अप्राप्य होने का सत्य" },
            { id: "d", text: "लक्ष्मण से युद्ध छोड़कर अयोध्या भाग जाने का संकल्प" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "राम ने लोक-अपयश, माता के प्रति दायित्व और भ्रातृ-प्रेम की अद्वितीय मार्मिक व्यथा प्रकट की।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'कवितावली' के छंद अवधी भाषा में तथा 'लक्ष्मण-मूर्च्छा और राम का विलाप' ब्रज भाषा में रचित हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। ठीक उल्टा है—'कवितावली' ब्रज भाषा (कवित्त-सवैया) में और 'रामचरितमानस' का यह प्रसंग अवधी भाषा (चौपाई-दोहा-सोरठा) में है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "हनुमान जी के संजीवनी पर्वत सहित आगमन को तुलसीदास ने किस काव्य-रस के मिलन की उपमा दी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "करुण रस में वीर रस का प्रगट होना" },
            { id: "b", text: "हास्य रस में रौद्र रस" },
            { id: "c", text: "भयानक रस में शांत रस" },
            { id: "d", text: "अद्भुत रस में वीभत्स रस" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'हरषि राम भेंटेउ हनुमाना... प्रगट करुना महँ बीर रस'—करुण विलाप के बीच हनुमान का आना वीर रस का संचार था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "रुबाइयाँ",
      description:
        "आरोह काव्य पाठ 8 — फ़िराक़ गोरखपुरी के वात्सल्य रस से सराबोर उर्दू-हिन्दी लोकछंद, जिनमें माँ-शिशु के स्नेह, दीवाली और रक्षाबंधन की झलक है।",
      htmlContent: `
        <h2>1. शायर परिचय एवं रुबाई छंद</h2>
        <p><strong>फ़िराक़ गोरखपुरी</strong> (रघुपति सहाय) की ये <strong>रुबाइयाँ</strong> ('बज़्मे-ज़िंदगी रंगे-शायरी' से) पारंपरिक ईरानी-उर्दू शृंगार से हटकर भारतीय घर-आँगन के <strong>वात्सल्य रस</strong> और लोक-उत्सवों को जीवंत करती हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">रुबाई छंद की पहचान</span>
          <p><span class="note-formula">रुबाई = चार पंक्तियों (मिसरों) का छंद</span> जिसमें पहली, दूसरी और चौथी पंक्ति में तुक (काफ़िया) मिलती है, जबकि तीसरी पंक्ति स्वतंत्र होती है।</p>
        </div>
        <h2>2. प्रमुख दृश्य एवं भावार्थ</h2>
        <ul>
          <li><strong>आँगन में बाल-हठ:</strong> माँ बच्चे को उछालकर <em>'लोका लेती है'</em> (हाथों में लपक लेती है); नहाकर बाल कंघी करते समय शिशु माँ के मुख को निहारता है।</li>
          <li><strong>चाँद का टुकड़ा:</strong> बच्चा आकाश के चाँद के लिए मचलता है, तो माँ हाथ में <strong>दर्पण (आइना)</strong> दिखाकर कहती है—<em>'देख आइने में चाँद उतर आया है'</em>!</li>
          <li><strong>दीवाली व रक्षाबंधन:</strong> चीनी के खिलौने, मिट्टी के जगमगाते दीये और सावन में <strong>'राखी के लच्छे बिजली की तरह चमक रहे हैं'</strong>—भाई-बहन के पावन रिश्ते का सजीव चित्रण।</li>
        </ul>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "फ़िराक़ की रुबाइयों की भाषा और रस की विशेषता बताइए।"</span>
          <p>भाषा उर्दू-हिन्दी-लोकबोली ('लोका', 'गेसू', 'दामन', 'लच्छे') का सहज संगम है। इसमें श्रृंगार नहीं अपितु शुद्ध <strong>वात्सल्य रस</strong> की कोमल अभिव्यक्ति है।</p>
        </div>
      `,
      questions: [
        {
          text: "'रुबाइयाँ' कविता में माँ मचलते शिशु को चाँद देने के लिए कौन-सा चतुराई-भरा उपाय करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उसे चाँद के आकार की रोटी देती है" },
            { id: "b", text: "हाथ में दर्पण (आइना) दिखाकर चाँद का प्रतिबिंब दिखाती है" },
            { id: "c", text: "उसे सुला देती है" },
            { id: "d", text: "पानी की बाल्टी में चाँद दिखाती है" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'देती है वो दर्पण में उसे दिखला के / कहती है कि देख, आइने में चाँद उतर आया है।'—माँ आइने में चाँद दिखाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "फ़िराक़ की रुबाइयों में कौन-से भारतीय पर्वों और लोक-प्रतीकों का चित्रण हुआ है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रक्षाबंधन के चमकते लच्छे और सावन की घटाएँ" },
            { id: "b", text: "दीवाली पर मिट्टी के दीये और चीनी के खिलौने" },
            { id: "c", text: "माँ द्वारा बच्चे को हवा में उछालकर लपकना ('लोका देना')" },
            { id: "d", text: "होली के रंग और भांग" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "इन रुबाइयों में रक्षाबंधन, दीवाली और माँ-बच्चे की दैनिक क्रीड़ाओं का जीवंत वात्सल्य-चित्रण है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: रुबाई छंद में चार पंक्तियाँ होती हैं जिनमें पहली, दूसरी और चौथी पंक्ति में तुकबंदी होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। यही पारंपरिक रुबाई का छंद-विधान (तुक योजना: A-A-B-A) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रक्षाबंधन के अवसर पर राखी के धागों की चमक की तुलना किससे की गई है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चाँदी की पायल से" },
            { id: "b", text: "सावन के बादलों में चमकती बिजली से" },
            { id: "c", text: "सोने के हार से" },
            { id: "d", text: "दीपक की लौ से" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सावन की घटाएँ गगन में छायी हैं और भाई की कलाई पर राखी के लच्छे बिजली की तरह चमक रहे हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "छोटा मेरा खेत / बगुलों के पंख",
      description:
        "आरोह काव्य पाठ 9 — गुजराती कवि उमाशंकर जोशी की रूपकात्मक और प्रकृति-सौंदर्य की दो कविताएँ (रस का अक्षय पात्र एवं संध्या का आकाश)।",
      htmlContent: `
        <h2>1. 'छोटा मेरा खेत' — कविता और कृषि का रूपक</h2>
        <p><strong>उमाशंकर जोशी</strong> (रघुवीर चौधरी व भोलाभाई पटेल द्वारा अनूदित) ने कागज़ के चौकोर पन्ने को <strong>'छोटा-सा खेत'</strong> मानकर काव्य-सृजन की पूरी प्रक्रिया को खेती के रूप में चित्रित किया है:</p>
        <table>
          <thead><tr><th>कृषि-प्रक्रिया</th><th>काव्य-सृजन का अर्थ</th></tr></thead>
          <tbody>
            <tr><td>छोटा चौकोर खेत</td><td>कविता लिखने के लिए कागज़ का पन्ना</td></tr>
            <tr><td>अँधड़ (आँधी) &amp; बीज बोना</td><td>हृदय में उठी भावना की आँधी और विचार/शब्द रूपी बीज का वपन</td></tr>
            <tr><td>कल्पना का रसायन</td><td>बीज को गलाकर अंकुर फोड़ने वाली कल्पनाशीलता</td></tr>
            <tr><td>पल्लव-पुष्प से झुकना व अनंत कटाई</td><td>काव्य-रचना का पूर्ण होकर पाठकों को <strong>'रस का अक्षय पात्र'</strong> देना जो कभी समाप्त नहीं होता!</td></tr>
          </tbody>
        </table>
        <h2>2. 'बगुलों के पंख' — प्रकृति का जादू</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कजरारे बादलों पर श्वेत पाँति</span>
          <p>संध्या के समय काले-कजरारे बादलों की छाती पर <strong>पंख फैलाए उड़ते श्वेत बगुलों की पाँति</strong> कवि की आँखों को ऐसे चुरा लेती है कि वे मंत्रमुग्ध होकर कहते हैं—<em>'हौले-हौले जाती मुझे बाँध निज माया से, उसे कोई तनिक रोक रक्खो'</em>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — काव्य-रचना को 'रस का अक्षय पात्र' क्यों कहा गया है?</span>
          <p>खेत की फसल तो कटने और खाने से समाप्त हो जाती है, परंतु महान कविता का आनंद (रस) युगों-युगों तक करोड़ों पाठकों द्वारा पढ़े जाने पर भी कभी घटता नहीं—वह अनंत काल तक लुटता रहता है।</p>
        </div>
      `,
      questions: [
        {
          text: "'छोटा मेरा खेत' कविता में कवि ने 'अँधड़' और 'कल्पना के रसायन' का उपयोग किस प्रक्रिया को समझाने के लिए किया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धान की आधुनिक सिंचाई" },
            { id: "b", text: "कवि के मन में भावों के उद्गम और कल्पना द्वारा कविता के जन्म लेने की प्रक्रिया" },
            { id: "c", text: "रासायनिक खाद बनाने की विधि" },
            { id: "d", text: "मौसम की भविष्यवाणी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "भावों की आँधी से विचार रूपी बीज बोया जाता है और कल्पना के रसायन से शब्द अंकुरित होकर कविता बनते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कृषि और काव्य-सृजन की तुलना में कौन-से तत्व सही मेल खाते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कागज़ का पन्ना = छोटा चौकोना खेत" },
            { id: "b", text: "क्षण में बोया गया विचार/शब्द = बीज" },
            { id: "c", text: "साहित्य का असीम आनंद = रस का अक्षय पात्र" },
            { id: "d", text: "पल्लव-पुष्प का फल = केवल एक ही बार पढ़ने योग्य" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "काव्य-रूपी फसल एक बार नहीं बल्कि अनंत काल तक लुटने पर भी क्षीण नहीं होती।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'बगुलों के पंख' कविता में कवि की आँखों को कजरारे बादलों पर तैरती श्वेत बगुलों की पंक्ति चुरा लेती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। काले बादल और सफेद बगुलों का श्वेत-श्याम सौंदर्य कवि को सम्मोहित कर देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'बगुलों के पंख' में किस समय के आकाश का सौंदर्य वर्णित है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रातःकाल की धूप" },
            { id: "b", text: "संध्या (साँझ) के कजरारे बादलों से भरा आकाश" },
            { id: "c", text: "मध्यरात्रि की चाँदनी" },
            { id: "d", text: "दोपहर की लू" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'तैरती है साँझ की सतेज श्वेत काया' से स्पष्ट है कि यह संध्याकाल का मनोहारी दृश्य है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "भक्तिन",
      description:
        "आरोह गद्य पाठ 10 — महादेवी वर्मा का मर्मस्पर्शी संस्मरण, जिसमें सेविका लछमिन (भक्तिन) के संघर्ष, स्वाभिमान और अटूट समर्पण का चित्रण है।",
      htmlContent: `
        <h2>1. लेखिका परिचय एवं भक्तिन का जीवन-संघर्ष</h2>
        <p><strong>महादेवी वर्मा</strong> ('स्मृति की रेखाएँ' से संकलित) का यह प्रसिद्ध संस्मरण झूँसी की अहीर कन्या <strong>लछमिन (लक्ष्मी)</strong> के जीवन के चार परिच्छेदों और लेखिका के प्रति उसके निश्छल समर्पण को उजागर करता है।</p>
        <table>
          <thead><tr><th>जीवन-परिच्छेद</th><th>मुख्य घटनाएँ एवं सामाजिक यथार्थ</th></tr></thead>
          <tbody>
            <tr><td>1. बाल्यकाल व विवाह</td><td>5 वर्ष में विवाह, 9 वर्ष में गौना; विमाता के षड्यंत्र से पिता की मृत्यु तक छिपी रही</td></tr>
            <tr><td>2. गृहस्थी का संघर्ष</td><td>तीन बेटियाँ होने पर सास-जेठानियों के ताने; 29 वर्ष में विधवा होने पर भी कड़े परिश्रम से संपत्ति बचाई</td></tr>
            <tr><td>3. पंचायत का अन्याय</td><td>जेठ के साले द्वारा बड़ी बेटी की इज़्ज़त व संपत्ति हड़पने पर पंचायत ने अन्यायपूर्वक जबरन विवाह का निर्णय सुनाया—स्वाभिमानी भक्तिन शहर आ गई</td></tr>
            <tr><td>4. महादेवी की सेविका</td><td>कंठी-माला, घुटा सिर देख महादेवी ने नाम 'भक्तिन' रखा; पाककला देहाती (काली दाल, मोटी रोटी), पर सेवा में अद्वितीय</td></tr>
          </tbody>
        </table>
        <h2>2. महत्वपूर्ण बोर्ड प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — भक्तिन ने अपना असली नाम 'लछमिन' लोगों से क्यों छिपाया?</span>
          <p>लक्ष्मी नाम धन-वैभव का सूचक है, जबकि उसका जीवन अत्यंत निर्धनता और दुःख में बीता था। नाम और भाग्य के इस विरोधाभास से लज्जित होकर वह नहीं चाहती थी कि कोई उस पर उपहास करे।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — "मेरे और भक्तिन के बीच सेवक-स्वामी का संबंध कहना कठिन है"—स्पष्ट कीजिए।</span>
          <p>क्योंकि कोई भी स्वामी अपनी सेविका को इच्छा होने पर भी हटा न सके और कोई सेवक स्वामी के चले जाने पर भी साथ न छोड़े—ऐसा पारिवारिक व आत्मीय संबंध था। महादेवी उसे बदल नहीं सकीं, बल्कि स्वयं ही देहाती खाना खाकर उसके रंग में ढल गईं!</p>
        </div>
      `,
      questions: [
        {
          text: "भक्तिन का वास्तविक नाम क्या था जिसे वह लोगों को बताने से संकोच करती थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दुर्गा" },
            { id: "b", text: "लछमिन (लक्ष्मी)" },
            { id: "c", text: "गायत्री" },
            { id: "d", text: "श्यामा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लछमिन नाम समृद्धि का प्रतीक था जो उसके दरिद्र और संघर्षपूर्ण जीवन से मेल नहीं खाता था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भक्तिन के चरित्र की कौन-सी विशेषताएँ महादेवी वर्मा के संस्मरण में उभरती हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अटूट कर्तव्यनिष्ठा और स्वाभिमान" },
            { id: "b", text: "युद्ध काल में भी लेखिका के साथ गाँव जाकर रहने और कारावास तक साथ चलने की तत्परता" },
            { id: "c", text: "हर बात को अपनी सुविधा व शास्त्र-ज्ञान के तर्क से सही सिद्ध कर देना" },
            { id: "d", text: "सुविधा मिलने पर महादेवी को छोड़कर बड़े घर की नौकरी कर लेना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "भक्तिन ने कठिन समय में भी साथ नहीं छोड़ा और अपनी 'अठन्नी' तक महादेवी के काम में अर्पित करने को तत्पर रहती थी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: भक्तिन अपनी छोटी गलती पर भी तुरंत तर्क छोड़कर चुपचाप क्षमा माँग लेती थी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। भक्तिन के पास हर बात का तर्क था—जैसे सिर मुँडाने पर कहा करती थी 'तीरथ गए मुँडाए सिद्ध'।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गाँव की पंचायत ने भक्तिन की विधवा बड़ी बेटी के साथ अन्यायपूर्ण फैसला क्यों सुनाया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जेठ के निकम्मे तीतरबाज़ साले की संपत्ति हड़पने की साज़िश का समर्थन करते हुए उसे उससे विवाह के लिए बाध्य किया" },
            { id: "b", text: "भक्तिन ने पंचायत को बुलाया नहीं था" },
            { id: "c", text: "बेटी ने स्वयं शहर जाने की अर्जी दी थी" },
            { id: "d", text: "खेती में सूखा पड़ गया था" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पितृसत्तात्मक पंचायत ने कोठरी में जबरन घुसे तीतरबाज़ लठैत को दंड देने के बजाय उन्हीं का विवाह तय कर दिया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "बाजार दर्शन",
      description:
        "आरोह गद्य पाठ 11 — जैनेंद्र कुमार का वैचारिक निबंध, जो उपभोक्तावाद, क्रय-शक्ति के अहंकार और मन के संयम का मनोवैज्ञानिक विश्लेषण करता है।",
      htmlContent: `
        <h2>1. निबंध का केंद्रीय दर्शन</h2>
        <p><strong>जैनेंद्र कुमार</strong> ने अपने तीन परिचितों के अनुभवों से स्पष्ट किया है कि बाज़ार का जादू कब चलता है और सच्चे अर्थों में <strong>बाज़ार की सार्थकता</strong> क्या है।</p>
        <table>
          <thead><tr><th>पात्र / स्थिति</th><th>मन की अवस्था</th><th>परिणाम</th></tr></thead>
          <tbody>
            <tr><td>पहला मित्र (खरीदारी)</td><td>पत्नी के साथ ज़रूरत से ज़्यादा फालतू सामान ले आए—बहाना: <strong>'पैसे की गर्मी' (पर्चेज़िंग पावर)</strong></td><td>गर्व व प्रदर्शन (फैंसी चीजों का अपव्यय)</td></tr>
            <tr><td>दूसरा मित्र (खाली हाथ लौटना)</td><td><strong>मन खाली था, जेब भरी:</strong> सब कुछ लेने के लालच में कुछ भी न ले सके</td><td>संशय व असंतोष (चाह का कोई अंत नहीं)</td></tr>
            <tr><td>चूरन वाले भगत जी</td><td><strong>मन भरा हुआ (संतुष्ट):</strong> 6 आने कमाकर शेष चूरन बच्चों में मुफ्त बाँटते; पंसारी से केवल जीरा-नमक लेकर लौटते</td><td>बाज़ार का जादू उन पर बिल्कुल नहीं चलता!</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-blue">
          <span class="note-box-title">'बाज़ारूपन' और 'पर्चेज़िंग पावर'</span>
          <p>जब ग्राहक और विक्रेता आपसी ज़रूरत नहीं, बल्कि एक-दूसरे को ठगने और पैसे की शक्ति दिखाने के लिए बाज़ार जाएँ, तब <strong>'बाज़ारूपन'</strong> बढ़ता है—जो सद्भाव नष्ट कर कपट बढ़ाता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "मन खाली हो तब बाज़ार न जाओ" — लेखक ऐसा क्यों कहता है?</span>
          <p>मन खाली होने का अर्थ है लक्ष्यहीन होना। तब बाज़ार की चकाचौंध हर वस्तु को आवश्यक दिखाती है और व्यक्ति अनावश्यक वस्तुएँ खरीदकर कर्ज़ व असंतोष में डूब जाता है। जब मन लक्ष्य से भरा हो (जैसे भगत जी या लू में पानी पीने की स्पष्ट चाह), तब बाज़ार सच्ची सहायता करता है।</p>
        </div>
      `,
      questions: [
        {
          text: "जैनेंद्र कुमार के अनुसार बाज़ार का जादू मनुष्य पर सर्वाधिक कब चलता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जब जेब खाली और मन भरा हो" },
            { id: "b", text: "जब जेब भरी हो और मन खाली (लक्ष्यहीन) हो" },
            { id: "c", text: "जब बाज़ार में सामान कम हो" },
            { id: "d", text: "जब केवल आवश्यक वस्तु की सूची साथ हो" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पैसे की गर्मी (जेब भरी) और आवश्यकता की अस्पष्टता (मन खाली) होने पर बाज़ार का आकर्षण व्यक्ति को जकड़ लेता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चूरन वाले भगत जी के चरित्र की कौन-सी बातें उन्हें सच्चा संतोषी बनाती हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्रतिदिन छह आने कमाई पूरी होते ही बचा हुआ चूरन बच्चों को मुफ्त बाँट देना" },
            { id: "b", text: "चौक बाज़ार से गुज़रते हुए केवल पंसारी से जीरा व काला नमक लेकर लौट आना" },
            { id: "c", text: "पैसे के व्यंग्य से अछूते रहते हुए सबके प्रति सद्भाव रखना" },
            { id: "d", text: "चूरन का कारखाना खोलकर बाज़ार पर एकाधिकार जमाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "भगत जी की तृष्णा का न होना और मन का भरा होना उन्हें बाज़ार के जादू से मुक्त रखता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'पर्चेज़िंग पावर' का दुरुपयोग समाज में कपट बढ़ाता है और बाज़ार को सार्थकता नहीं दे पाता।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। बाज़ार की सार्थकता आवश्यकता की पूर्ति में है, न कि क्रय-शक्ति के घमंड (बाज़ारूपन) में।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'मन खाली न हो' से लेखक का आशय किस स्थिति से है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मन को शून्य या बंद कर लेना (हठयोग)" },
            { id: "b", text: "मन में अपनी निश्चित आवश्यकता और लक्ष्य की स्पष्टता होना" },
            { id: "c", text: "क्रोध से भरा रहना" },
            { id: "d", text: "बाज़ार का बहिष्कार करना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लेखक हठयोग से मन को बंद करने को नहीं, बल्कि अपनी जरूरत के प्रति सजग रहने को कहता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "काले मेघा पानी दे",
      description:
        "आरोह गद्य पाठ 12 — धर्मवीर भारती का संस्मरण, जिसमें लोक-प्रचलित विश्वास (इंदर सेना) और विज्ञान के तर्क के बीच सांस्कृतिक त्याग का मर्म उद्घाटित होता है।",
      htmlContent: `
        <h2>1. लोक-विश्वास बनाम वैज्ञानिक तर्क</h2>
        <p><strong>धर्मवीर भारती</strong> ने अपने किशोर जीवन के दो पात्रों—स्वयं (आर्यसमाजी संस्कार व वैज्ञानिक तर्क से प्रभावित) और अपनी स्नेही <strong>जीजी</strong>—के माध्यम से <strong>'मेढक मंडली' (इंदर सेना)</strong> पर पानी फेंकने की प्रथा पर बहस प्रस्तुत की है।</p>
        <table>
          <thead><tr><th>तर्कशील किशोर (लेखक)</th><th>श्रद्धालु जीजी (लोक-दर्शन)</th></tr></thead>
          <tbody>
            <tr><td>भयंकर सूखे में घड़े-घड़े पानी कीचड़ में बहाना घोर अंधविश्वास व पानी की बर्बादी है</td><td>यह बर्बादी नहीं <strong>'पानी की बुआई' (अर्घ्य/त्याग)</strong> है—कुछ पाने के लिए पहले अपनी प्रिय वस्तु का त्याग करना पड़ता है!</td></tr>
            <tr><td>अगर इंदर सेना सचमुच इंद्र से पानी दिलाती, तो पहले अपने घर का पानी क्यों नहीं लाती?</td><td><em>"बिना त्याग के दान नहीं होता"</em> — 5-7 लाख में से 5 रुपये देना दान नहीं; जब खुद प्यास लगी हो तब जो पानी दिया जाए वही सच्चा त्याग है</td></tr>
          </tbody>
        </table>
        <h2>2. हल प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — जीजी ने इंदर सेना पर पानी फेंके जाने को किस प्रकार सही ठहराया?</span>
          <p>जीजी ने खेती का उदाहरण देते हुए कहा कि जैसे किसान 30–40 मन गेहूँ पाने के लिए पहले 5–6 सेर अच्छा गेहूँ धरती में बोता है, वैसे ही हम सूखे में भी जल का अर्घ्य देकर प्रकृति और मेघ से वर्षा माँगते हैं—पहले त्याग तभी फल।</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">अंतिम समसामयिक व्यंग्य</span>
          <p>आज 50 साल बाद लेखक सोचता है कि आज हम माँगें बड़ी-बड़ी करते हैं, पर <strong>त्याग का नामोनिशान नहीं</strong>—हर कोई भ्रष्टाचार की बात करता है पर खुद उसी के अंग हैं; काले मेघा तो उमड़ते हैं पर गगरी फूटी की फूटी रह जाती है और बैल प्यासे रह जाते हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "'इंदर सेना' को जो लोग इस प्रथा से चिढ़ते थे, वे उन्हें किस नाम से पुकारते थे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आर्य समाज मंडली" },
            { id: "b", text: "मेढक-मंडली" },
            { id: "c", text: "कुमार-सुधार सभा" },
            { id: "d", text: "जल-रक्षक दल" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "कीचड़-कांदो में लथपथ होकर शोर मचाने के कारण विरोधी उन्हें 'मेढक-मंडली' कहते थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "जीजी के अनुसार सच्चे दान और 'पानी की बुआई' के मूल सिद्धांत क्या हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "जो चीज़ तुम्हारे पास बहुत कम हो और जिसकी खुद को सख्त ज़रूरत हो, उसे कल्याण के लिए देना ही त्याग है" },
            { id: "b", text: "ऋषि-मुनियों ने भी दान को सबसे ऊँचा स्थान दिया है क्योंकि बिना त्याग के दान नहीं होता" },
            { id: "c", text: "जैसे किसान बीज बोकर फसल पाता है, वैसे ही जल का अर्घ्य वर्षा का आह्वान है" },
            { id: "d", text: "लाखों की संपत्ति में से दो-चार पैसे दे देना ही सर्वोच्च त्याग है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "जीजी स्पष्ट कहती हैं कि अपार धन में से थोड़ा देने में कोई त्याग नहीं होता; अभाव में देना ही सच्चा दान है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: लेखक को पाठ के अंत में लगता है कि आधुनिक समाज में त्याग की भावना घटने और स्वार्थ बढ़ने से देश की समस्याएँ बनी हुई हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। 'गगरी फूटी की फूटी, बैल पियासे रह जाते हैं' कहकर लेखक भ्रष्टाचार व त्याग-शून्यता पर चिंता व्यक्त करता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बचपन में लेखक कुमार-सुधार सभा का उपमंत्री होने के नाते क्या कार्य करता था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेढक-मंडली को नहलाता था" },
            { id: "b", text: "सामाजिक अंधविश्वासों के खिलाफ जोश से प्रचार करता था" },
            { id: "c", text: "जन्मपत्री बनाता था" },
            { id: "d", text: "कपड़े बेचता था" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "आर्यसमाजी संस्कारों व कुमार-सुधार सभा के कारण लेखक अंधविश्वासों का प्रबल विरोधी था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "पहलवान की ढोलक",
      description:
        "आरोह गद्य पाठ 13 — फणीश्वरनाथ 'रेणु' की आंचलिक कहानी, जहाँ लुट्टन पहलवान की ढोलक महामारी की विभीषिका में संजीवनी शक्ति बनती है।",
      htmlContent: `
        <h2>1. आंचलिक कथानक एवं मुख्य बिंदु</h2>
        <p><strong>फणीश्वरनाथ 'रेणु'</strong> की यह मर्मस्पर्शी आंचलिक कहानी दो स्तरों पर चलती है—एक ओर श्यामनगर मेले में अनाथ देहाती युवक <strong>लुट्टन सिंह</strong> द्वारा नामी पहलवान <strong>चाँद सिंह</strong> को हराकर राज-पहलवान बनना, और दूसरी ओर 15 वर्ष बाद नए विलायत-पढ़े राजकुमार द्वारा उसे हटाया जाना व गाँव में <strong>हैजा-मलेरिया महामारी</strong> का प्रकोप।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">ढोलक का प्रतीकात्मक महत्व</span>
          <ul>
            <li><strong>गुरु कौन?:</strong> लुट्टन का कोई मानव गुरु नहीं था—<strong>ढोलक की थाप</strong> ही उसका गुरु थी ("चट् धा-गिड़ धा = आजा भिड़ जा"; "चटाक् चट् धा = उठा पटक दे")!</li>
            <li><strong>महामारी में संजीवनी:</strong> सियारों व उल्लुओं की डरावनी आवाज़ों से सहमे, दम तोड़ते ग्रामीणों के मन में लुट्टन की ढोलक रात भर <em>'लड़ने की जीवट शक्ति'</em> भरती थी।</li>
            <li><strong>पुत्रों की मृत्यु और अटूट साहस:</strong> अपने दोनों पहलवान बेटों की हैजे से मृत्यु के बाद भी उस अभागे पिता ने सारी रात ढोलक बजाई। अंततः चार-पाँच दिन बाद सियारों को नोचने के लिए उसकी देह भी शांत हो गई।</li>
          </ul>
        </div>
        <h2>2. हल प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — नए राजकुमार के आते ही लुट्टन पर क्या प्रभाव पड़ा?</span>
          <p>विलायत से लौटे नए राजकुमार ने कुश्ती के स्थान पर घुड़दौड़ को प्राथमिकता दी और मैनेजर की बात मानकर 'टैरिबल!' कहते हुए लुट्टन व उसके बेटों को राजदरबार से निकाल दिया—जो पुरानी लोक-कलाओं पर आधुनिक उपेक्षा का प्रतीक है।</p>
        </div>
      `,
      questions: [
        {
          text: "लुट्टन सिंह ने श्यामनगर दंगल में किसे हराकर 'राजा साहब' का आश्रित राज-पहलवान बनने का गौरव पाया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "काला खाँ को" },
            { id: "b", text: "पंजाब के नामी 'शेर के बच्चे' चाँद सिंह को" },
            { id: "c", text: "बादल सिंह को" },
            { id: "d", text: "गाँव के जमींदार को" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "चाँद सिंह को पछाड़कर लुट्टन सिंह ने न केवल इनाम पाया बल्कि राजदरबार में सम्मानजनक स्थान भी प्राप्त किया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "लुट्टन की ढोलक के बारे में कौन-से कथन सत्य हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "लुट्टन अपना गुरु किसी व्यक्ति को नहीं बल्कि ढोलक को मानता था" },
            { id: "b", text: "महामारी की भयावह रात्रि में ढोलक की आवाज़ मरते हुए गाँव वालों में जीने का हौसला जगाती थी" },
            { id: "c", text: "अपने दोनों बेटों की मौत वाले दिन भी उसने रात भर ढोलक बजाई" },
            { id: "d", text: "महामारी के दौरान ढोलक केवल धनी जमींदारों के महल में बजती थी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "ढोलक लुट्टन का गुरु और पूरे पीड़ित गाँव के लिए अंधेरी रात में संजीवनी शक्ति थी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: लुट्टन सिंह के दोनों बेटों को नए राजकुमार ने राजदरबार में बड़ा अधिकारी नियुक्त कर दिया था।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। नए राजकुमार ने कुश्ती बंद करवाकर लुट्टन व उसके दोनों बेटों को निकाल दिया था और बाद में वे दोनों महामारी में मारे गए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बचपन में लुट्टन पहलवानी का अभ्यास किस कारण से शुरू किया था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गाँव वालों द्वारा उसकी विधवा सास को दी जाने वाली तकलीफों का बदला लेने के लिए" },
            { id: "b", text: "विदेश जाने के लिए" },
            { id: "c", text: "पुलिस में भर्ती होने के लिए" },
            { id: "d", text: "गाय चराने से बचने के लिए" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नौ वर्ष में अनाथ होने पर उसकी सास ने उसे पाला, और गाँव वालों के अन्याय का जवाब देने के लिए वह पहलवान बना।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "शिरीष के फूल",
      description:
        "आरोह गद्य पाठ 14 — आचार्य हजारीप्रसाद द्विवेदी का ललित निबंध, जो प्रचंड जेठ की लू में भी खिलने वाले शिरीष से अनासक्त जिजीविषा की प्रेरणा देता है।",
      htmlContent: `
        <h2>1. निबंध की शैली एवं प्रतीक</h2>
        <p><strong>हजारीप्रसाद द्विवेदी</strong> ('कल्पलता' संग्रह) ने जेठ की दहकती धूप व लू के बीच फूटने वाले <strong>शिरीष वृक्ष</strong> के माध्यम से मनुष्य को संघर्षों के बीच भी सरस, अडिग और <strong>अनासक्त (कालजयी अवधूत)</strong> बने रहने का संदेश दिया है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">शिरीष की दो मुख्य विशेषताएँ</span>
          <ul>
            <li><strong>प्रचंड गर्मी में सरसता:</strong> जब पलाश व अमलतास सूख जाते हैं, तब शिरीष आषाढ़ से भादों तक कोमल फूलों से लदा रहता है—क्योंकि वह <em>वायुमंडल से रस खींचता</em> है।</li>
            <li><strong>फक्कड़ अवधूत (कबीर, कालिदास, गांधी से तुलना):</strong> पुराने कठोर फल झड़ने तक नए पत्तों को स्थान नहीं देते—जैसे जीवन में परिवर्तन को सहज स्वीकार न करने वाले पुराने नेता (राजनीति) समय की मार खाते हैं। महात्मा गांधी भी शिरीष की तरह बाहरी हिंसा की आंधी में भीतर से कोमल और अडिग थे।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — लेखक ने शिरीष की तुलना 'कालजयी अवधूत' से क्यों की है?</span>
          <p>अवधूत वह संन्यासी है जो सुख-दुःख और बाहरी ताप से ऊपर उठकर मस्त रहता है। शिरीष भी भयंकर लू रूपी काल की परवाह किए बिना रस ग्रहण कर प्रफुल्लित रहता है।</p>
        </div>
      `,
      questions: [
        {
          text: "आचार्य हजारीप्रसाद द्विवेदी ने शिरीष के फूलों की तुलना किस प्रकार के संन्यासी से की है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भयभीत तपस्वी" },
            { id: "b", text: "कालजयी अवधूत (सुख-दुःख में समरस रहने वाला संन्यासी)" },
            { id: "c", text: "क्रोधित ऋषि" },
            { id: "d", text: "संसार त्यागी राजा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लू और उमस के बीच भी मस्त और सरस रहने के कारण शिरीष को 'कालजयी अवधूत' कहा गया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निबंध में शिरीष के संदर्भ में किन महान व्यक्तित्वों का उल्लेख हुआ है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "महाकवि कालिदास (जिन्होंने शिरीष के कोमल पुष्प की महिमा गाई)" },
            { id: "b", text: "संत कबीरदास (फक्कड़ व अनासक्त स्वभाव)" },
            { id: "c", text: "महात्मा गांधी (कठोर अहिंसा-तप और भीतर से कोमल हृदय)" },
            { id: "d", text: "नेपोलियन बोनापार्ट" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "द्विवेदी जी ने कालिदास, कबीर और गांधी—तीनों के माध्यम से अनासक्त सौंदर्य व अडिग जिजीविषा को समझाया है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: शिरीष के सूखे फल वसंत में कोमल फूल निकलते ही अपने आप झड़कर नीचे गिर जाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। पुराने कठोर फल नए पत्तों-फूलों के धक्के दिए जाने तक खड़खड़ाते हुए डटे रहते हैं (जिसे लेखक ने सत्तालोलुप वृद्ध नेताओं से जोड़ा है)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कवि बनने के लिए द्विवेदी जी ने शिरीष और कालिदास से क्या गुण आवश्यक बताया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बहुत सारा धन" },
            { id: "b", text: "अनासक्त योगी की स्थिरता और विदग्ध हृदय" },
            { id: "c", text: "केवल व्याकरण का रटना" },
            { id: "d", text: "जंगल में अकेले रहना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लेखक के अनुसार वही महाकवि हो सकता है जो अनासक्त और स्थिर-प्रज्ञ होकर जीवन के ताप से रस खींच सके।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "श्रम विभाजन और जाति-प्रथा",
      description:
        "आरोह गद्य पाठ 15 — डॉ. भीमराव आंबेडकर का प्रसिद्ध भाषण ('एनिहिलेशन ऑफ कास्ट' का अंश) एवं 'मेरी कल्पना का आदर्श समाज' (स्वतंत्रता, समता, भ्रातृता)।",
      htmlContent: `
        <h2>1. पाठ-परिचय एवं वैचारिक आधार</h2>
        <p><strong>बाबासाहेब भीमराव आंबेडकर</strong> का यह क्रांतिकारी आलेख 'जाति-पाँति तोड़क मंडल' (लाहौर, 1936) के लिए तैयार अध्यक्षीय भाषण का अंश है। इसमें वे सिद्ध करते हैं कि <strong>जाति-प्रथा केवल श्रम विभाजन नहीं, बल्कि श्रमिकों का अस्वाभाविक विभाजन है</strong>।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">जाति-प्रथा के आर्थिक व मानवीय दोष</span>
          <ul>
            <li><strong>रुचि पर आधारित नहीं:</strong> माता-पिता के सामाजिक स्तर (गर्भ-धारण के समय ही) पेशा तय कर देने से व्यक्ति अपनी क्षमता व रुचि से काम नहीं चुन पाता।</li>
            <li><strong>बेरोज़गारी का कारण:</strong> औद्योगिक परिवर्तन होने पर भी हिंदू धर्म में पेशा बदलने की छूट न होने से भूखों मरने की नौबत आती है।</li>
            <li><strong>अरुचि और टालू काम:</strong> जब काम मजबूरी में हो तो दिल और दिमाग नहीं जुड़ता—आर्थिक हानि व अक्षमता बढ़ती है।</li>
          </ul>
        </div>
        <h2>2. मेरी कल्पना का आदर्श समाज (लोकतंत्र का आधार)</h2>
        <table>
          <thead><tr><th>स्तंभ</th><th>आंबेडकर द्वारा परिभाषा</th></tr></thead>
          <tbody>
            <tr><td><strong>स्वतंत्रता (Liberty)</strong></td><td>केवल आवागमन व जीवन की रक्षा ही नहीं, बल्कि अपना व्यवसाय और क्षमता विकसित करने की पूर्ण आज़ादी</td></tr>
            <tr><td><strong>समता (Equality)</strong></td><td>यद्यपि जन्म, वंश व प्रयास से मनुष्य भिन्न हो सकते हैं, पर समाज व शासन को सबको <em>समान अवसर व सम्मान</em> देना होगा</td></tr>
            <tr><td><strong>भ्रातृता (Fraternity)</strong></td><td>दूध-पानी के मिश्रण की तरह भाईचारा—जिसका दूसरा नाम <strong>लोकतंत्र</strong> (सामूहिक जीवनचर्या की एक रीति) है</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — डॉ. आंबेडकर 'समता' को काल्पनिक मानते हुए भी क्यों अनिवार्य बताते हैं?</span>
          <p>सभी मनुष्य शारीरिक वंश और सामाजिक परिवेश से एक जैसे नहीं हो सकते, परंतु एक राजनीतिज्ञ लाखों लोगों से व्यवहार करते समय हर किसी की अलग योग्यता मापने की अपेक्षा सबको समान मानकर अवसर दे—यही व्यावहारिक और न्यायसंगत मार्ग है।</p>
        </div>
      `,
      questions: [
        {
          text: "डॉ. भीमराव आंबेडकर के अनुसार जाति-प्रथा श्रम विभाजन से किस प्रकार भिन्न व दोषपूर्ण है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यह श्रमिकों की कुशलता बढ़ाती है" },
            { id: "b", text: "यह केवल श्रम का नहीं बल्कि श्रमिकों का ऊँच-नीच में अस्वाभाविक विभाजन कर देती है, जो रुचि के विरुद्ध है" },
            { id: "c", text: "यह सबको नया व्यवसाय चुनने की स्वतंत्रता देती है" },
            { id: "d", text: "यह बेरोज़गारी समाप्त करती है" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "जाति-प्रथा जन्म से पहले ही व्यक्ति का पेशा बांध देती है और ऊँच-नीच की श्रेणी बनाकर मानव क्षमता का दमन करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आंबेडकर के 'आदर्श समाज' के तीन मुख्य आधार कौन-से हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "स्वतंत्रता (व्यवसाय चुनने व विकास का अधिकार)" },
            { id: "b", text: "समता (समान अवसर और मानवीय व्यवहार)" },
            { id: "c", text: "भ्रातृता (दूध-पानी के मिश्रण जैसा भाईचारा / लोकतंत्र)" },
            { id: "d", text: "वंशानुगत पेशों का कठोर संरक्षण" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "स्वतंत्रता, समता और भ्रातृता ही लोकतांत्रिक आदर्श समाज के तीन स्तंभ हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: आंबेडकर के अनुसार मनुष्य की दैहिक समानता न होने पर भी समाज को सबको समान अवसर देने का व्यवहार अपनाना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। व्यवहार की सुविधा और न्याय दोनों की दृष्टि से समता ही सर्वोत्तम सिद्धांत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "प्रस्तुत पाठ मूलतः किस ऐतिहासिक भाषण के अंश से अनुवादित है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "संविधान सभा का समापन भाषण" },
            { id: "b", text: "एनिहिलेशन ऑफ कास्ट (लाहौर, 1936 के लिए तैयार भाषण)" },
            { id: "c", text: "गोलमेज सम्मेलन का वक्तव्य" },
            { id: "d", text: "पूना पैक्ट घोषणा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "यह अंश 'एनिहिलेशन ऑफ कास्ट' (हिंदी अनुवाद: ललई सिंह यादव 'जातिभेद का उच्छेद') से लिया गया है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "सिल्वर वैडिंग",
      description:
        "वितान भाग-2 पाठ 1 — मनोहर श्याम जोशी की लंबी कहानी, जिसमें यशोधर बाबू के पारंपरिक मूल्यों और आधुनिक पीढ़ी के बीच का द्वंद्व ('समहाउ इम्प्रॉपर') उभरता है।",
      htmlContent: `
        <h2>1. कथा-संदर्भ एवं द्वंद्व</h2>
        <p><strong>मनोहर श्याम जोशी</strong> की यह प्रसिद्ध कहानी सेक्शन ऑफिसर <strong>यशोधर पंत (वाइ.डी. पंत)</strong> की शादी की पच्चीसवीं सालगिरह (सिल्वर वैडिंग) के दिन घटती है। पूरी कथा दो पीढ़ियों के जीवन-मूल्यों के टकराव पर आधारित है।</p>
        <table>
          <thead><tr><th>चरित्र / प्रतीक</th><th>विशेषता एवं भूमिका</th></tr></thead>
          <tbody>
            <tr><td><strong>यशोधर बाबू</strong></td><td>कुमाऊँ मूल के सिद्धांतवादी व्यक्ति; आदर्श गुरु <strong>किशनदा (कृष्णानंद पांडे)</strong> के पदचिह्नों पर चलने वाले; तकियाकलाम: <em>"समहाउ इम्प्रॉपर"</em> और <em>"जो हुआ होगा"</em></td></tr>
            <tr><td><strong>पत्नी व बच्चे (भूषण, बेटी, बेटा)</strong></td><td>बेटा भूषण विज्ञापन कंपनी में ₹1500/माह कमाता है; बिना पूछे घर में सिल्वर वैडिंग पार्टी रखता है और पिता को <strong>ऊनी ड्रेसिंग गाउन</strong> उपहार देता है</td></tr>
            <tr><td><strong>पीढ़ी-अंतराल</strong></td><td>यशोधर बाबू चाहते हैं बच्चे उनके साथ बैठकर सलाह लें, रिश्तेदारों से जुड़ें, सादा जीवन जिएँ; जबकि परिवार आधुनिक उपभोक्तावाद में रमा है</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — यशोधर बाबू की पत्नी समय के साथ कैसे ढल गईं, और वे स्वयं क्यों नहीं ढल पाए?</span>
          <p>संयुक्त परिवार में कई बंधनों के कारण दुखी रही पत्नी बच्चों के पक्ष में खड़े होकर बिना आस्तीन का ब्लाउज, ऊँची हील और मेकअप अपनाकर आधुनिक बन गईं। किंतु यशोधर बाबू किशनदा के आदर्शों व पुराने संस्कारों को न छोड़ पाने के कारण अनिर्णय की स्थिति ('समहाउ इम्प्रॉपर') में फँसे रहे।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — कहानी के अंत में ड्रेसिंग गाउन पहनते हुए उनकी आँखों में नमी क्यों आई?</span>
          <p>बेटे ने गाउन देते समय तंज से कहा—'इसे पहनकर दूध लेने जाया कीजिए, फटा पुलोवर नहीं' (अर्थात स्वयं दूध लाने की बजाय बुज़ुर्ग की तरह पहनकर बैठने का ताना)। गाउन के भीतर यशोधर बाबू को मानो किशनदा उतर आए दिखे और अपने ही घर में उपेक्षित महसूस कर वे भावुक हो गए।</p>
        </div>
      `,
      questions: [
        {
          text: "यशोधर बाबू के जीवन के सबसे बड़े आदर्श कौन थे, जिनकी तरह वे सादा और सिद्धांतनिष्ठ जीवन जीते थे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चड्ढा जी" },
            { id: "b", text: "किशनदा (कृष्णानंद पांडे)" },
            { id: "c", text: "गिरीश जी" },
            { id: "d", text: "मेनन साहब" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "दिल्ली आने पर किशनदा ने ही यशोधर बाबू को शरण और नौकरी दिलाई थी; वे सदैव उन्हीं के संस्कारों को आदर्श मानते रहे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "यशोधर बाबू के तकियाकलाम और आदतों से जुड़े कौन-से कथन सही हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वे हर आधुनिक या असंगत बात पर 'समहाउ इम्प्रॉपर' कहते हैं" },
            { id: "b", text: "दफ्तर से पैदल चलकर बिड़ला मंदिर में प्रवचन सुनते और घर के लिए सब्ज़ी खरीदकर देर से लौटते हैं" },
            { id: "c", text: "वे अपनी सिल्वर वैडिंग पर केक काटने व पश्चिमी जश्न को 'गौरों के चोंचले' समझते हैं" },
            { id: "d", text: "वे अपने बेटे भूषण से अधिक वेतन पाते हैं और कार से दफ्तर जाते हैं" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "यशोधर बाबू साइकिल से दफ्तर जाते थे (बाद में पैदल) और उनका वेतन बेटे से कम था।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: यशोधर बाबू के बड़े बेटे भूषण ने उन्हें सिल्वर वैडिंग पर सोने की घड़ी उपहार में दी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। भूषण ने उन्हें ऊनी ड्रेसिंग गाउन भेंट किया और कहा—'सबेरे दूध लाने जाते वक्त पहन लिया कीजिए।' ",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कहानी में 'जो हुआ होगा' वाक्यांश का प्रयोग किसकी मृत्यु के रहस्य को दर्शाने के लिए हुआ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यशोधर बाबू की माता की" },
            { id: "b", text: "किशनदा के एकाकी और उपेक्षित अंत की" },
            { id: "c", text: "चड्ढा के भाई की" },
            { id: "d", text: "गिरीश के पिता की" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "अकेलेपन के बाद जब यशोधर ने किशनदा के बिरादर से उनकी मृत्यु का कारण पूछा, तो जवाब मिला—'जो हुआ होगा' (यानी किसी को परवाह न थी)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "जूझ",
      description:
        "वितान भाग-2 पाठ 2 — मराठी कथाकार आनंद यादव की आत्मकथात्मक कहानी, जो शिक्षा पाने के लिए एक ग्रामीण बालक के अद्भुत संघर्ष ('जूझ') को दर्शाती है।",
      htmlContent: `
        <h2>1. आत्मकथांश का केंद्रीय संघर्ष</h2>
        <p><strong>डॉ. आनंद यादव</strong> (हिंदी अनुवाद: केशव प्रथमवीर) ने इस पाठ में अपने बचपन का वह दौर उकेरा है जब उनके लापरवाह, क्रोधी पिता <strong>दादा</strong> ने कोल्हू पेरने के लिए उनकी पाँचवीं की पढ़ाई छुड़वा दी थी। बालक आनंदा ने माँ के सहयोग व गाँव के प्रतिष्ठित <strong>दत्ता जी राव देसाई</strong> की मदद से न केवल पुनः पाठशाला में प्रवेश पाया, बल्कि काव्य-रचना की ऊँचाइयों को छुआ।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">तीन निर्णायक पड़ाव</span>
          <ul>
            <li><strong>1. दत्ता जी राव की युक्ति:</strong> दादा की झूठी शिकायत और दबाव से आनंदा की पढ़ाई पुनः शुरू हुई—शर्त यह कि सुबह-शाम खेत का काम व ढोर चराने के बाद ही स्कूल जाएगा।</li>
            <li><strong>2. वसंत पाटिल से मित्रता:</strong> कक्षा के होशियार, शांत लड़के वसंत पाटिल की नकल कर आनंदा ने गणित व पढ़ाई में तीव्र प्रगति की और मॉनीटर बन गया।</li>
            <li><strong>3. मराठी अध्यापक न.वा. सौंदलगेकर:</strong> सुरीले कंठ और कविता-पाठ की भाव-भंगिमा से आनंदा का जीवन बदल गया—खेत में भैंस चराते व पानी देते समय वह तुकबंदी कर कविताएँ गढ़ने लगा (पत्थरों व भैंस की पीठ पर कंकड़ से लिखकर)।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — आनंदा के जीवन में अध्यापक सौंदलगेकर का क्या योगदान था?</span>
          <p>सौंदलगेकर मास्टर स्वयं कवि थे और मराठी के अनेक कवियों की कविताएँ सुनाते थे। उन्होंने आनंदा का आत्मविश्वास जगाया, छंद-अलंकार सिखाए और प्रेरित किया कि एक साधारण किसान-पुत्र भी खेती के दृश्यों पर सुंदर कविता लिख सकता है—जिससे आनंदा का अकेलापन समाप्त हो गया।</p>
        </div>
      `,
      questions: [
        {
          text: "आनंदा के पिता (दादा) ने किस कारण उसकी पाँचवीं कक्षा की पढ़ाई बीच में रुकवा दी थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्कूल घर से 20 किलोमीटर दूर था" },
            { id: "b", text: "खुद आवारा घूमने व खेतों व कोल्हू का काम बच्चे से करवाने के लिए" },
            { id: "c", text: "आनंदा परीक्षा में फेल हो गया था" },
            { id: "d", text: "मास्टर ने उसे निकाल दिया था" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "दादा खुद रखमाबाई के पास व बाजार में समय गँवाते थे और चाहते थे कि बेटा सुबह से शाम तक खेत और कोल्हू सँभाले।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आनंदा में कविता रचने की प्रतिभा विकसित होने में किन बातों की भूमिका रही?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मराठी शिक्षक श्री सौंदलगेकर का सुरीला काव्य-गायन व मार्गदर्शन" },
            { id: "b", text: "खेत में अकेले काम करते समय लय के साथ कविताएँ गुनगुनाना व गाना" },
            { id: "c", text: "पेंसिल-कागज़ न होने पर भैंस की पीठ या पत्थर पर कंकड़ से पंक्तियाँ लिख लेना" },
            { id: "d", text: "शहर की किसी बड़ी लाइब्रेरी में प्रतिदिन जाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "सौंदलगेकर मास्टर की प्रेरणा और आनंदा के निरंतर अभ्यास ने कठिन परिस्थितियों में भी उसे कवि बना दिया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: दत्ता जी राव देसाई के सामने आनंदा के दादा ने बड़ी चतुराई से पढ़ाई छुड़वाने की बात स्वीकार कर ली थी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। पहले दादा ने बेटे पर ही झूठे आरोप लगाए, पर आनंदा व देसाई की सख्ती के आगे झुककर स्कूल भेजने को तैयार हुए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठशाला में आनंदा ने पढ़ाई के लिए किसे अपना आदर्श बनाया था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शरारती चव्हाण को" },
            { id: "b", text: "शांत व होशियार सहपाठी वसंत पाटिल को" },
            { id: "c", text: "दत्ता जी राव के पुत्र को" },
            { id: "d", text: "गांव के सरपंच को" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "वसंत पाटिल की देखा-देखी आनंदा ने भी ध्यानपूर्वक गणित हल करना शुरू किया और कक्षा का मॉनीटर बना।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "अतीत में दबे पाँव",
      description:
        "वितान भाग-2 पाठ 3 — ओम थानवी का ऐतिहासिक यात्रा-वृत्तांत, जो मुअनजो-दड़ो (सिंधु घाटी सभ्यता) की अद्वितीय नगर-योजना और लो-प्रोफ़ाइल शांतिपूर्ण संस्कृति का दर्शन कराता है।",
      htmlContent: `
        <h2>1. मुअनजो-दड़ो : नगर-नियोजन एवं विशेषताएँ</h2>
        <p><strong>ओम थानवी</strong> द्वारा लिखित यह यात्रा-रिपोर्ताज विश्व की प्राचीनतम सुनियोजित नगरी <strong>मुअनजो-दड़ो (मुर्दों का टीला, सिंधु नदी के तट पर लगभग 5000 वर्ष पूर्व)</strong> के वैभव और उसकी अनूठी 'लो-प्रोफ़ाइल' सभ्यता का विश्लेषण करता है।</p>
        <table>
          <thead><tr><th>वास्तु / कला-अंग</th><th>सिंधु सभ्यता की विशेषता</th></tr></thead>
          <tbody>
            <tr><td><strong>नगर नियोजन (ग्रिड प्रणाली)</strong></td><td>बौद्ध स्तूप वाला ऊँचा गढ़ व निचला शहर; सीधी-आड़ी समकोण काटती सड़कें; पक्की ईंटों के घर जिनके द्वार मुख्य सड़क की बजाय गली में खुलते थे</td></tr>
            <tr><td><strong>महाकुंड (Great Bath)</strong></td><td>40×25 फुट व 7 फुट गहरा; पक्की ईंटें व जिप्सम का गारा ताकि पानी न रिसे; उत्तर-दक्षिण सीढ़ियाँ व स्नान-कोठरियाँ</td></tr>
            <tr><td><strong>जल निकासी (Drainage)</strong></td><td>हर घर में स्नानघर व ईंटों से ढकी हुई नालियाँ—इतनी उन्नत स्वच्छता व्यवस्था अन्य किसी प्राचीन सभ्यता में नहीं मिली</td></tr>
            <tr><td><strong>शस्त्र-रहित सभ्यता</strong></td><td>राजमहल, भव्य मंदिर, सम्राटों के मकबरे या बड़े युद्ध-हथियार नहीं मिले—केवल तांबे के साधारण औज़ार, सुई, काँसे की नर्तकी व पुजारी मूर्ति। यह <em>'अनुशासन से चलने वाली, आडंबर-रहित लो-प्रोफ़ाइल सभ्यता'</em> थी!</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "सिंधु सभ्यता की खूबी उसका सौंदर्य-बोध है, जो राज-पोषित या धर्म-पोषित न होकर समाज-पोषित था"—स्पष्ट कीजिए।</span>
          <p>मिस्र या मेसोपोटामिया की तरह यहाँ राजाओं के विशाल पिरामिड या भयावह देवमंदिर नहीं, बल्कि आम नागरिकों की सुविधा—ढकी नालियाँ, पक्के कुएँ, हवादार घर, अज्रख प्रिंट और कलात्मक मुहरें मिलीं। कला और स्वच्छता जन-सामान्य के जीवन का अंग थीं।</p>
        </div>
      `,
      questions: [
        {
          text: "ओम थानवी ने मुअनजो-दड़ो की सभ्यता को 'लो-प्रोफ़ाइल सभ्यता' क्यों कहा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि वह जमीन के बहुत नीचे दबी थी" },
            { id: "b", text: "क्योंकि वहाँ भव्य राजमहलों, सम्राटों के मकबरों या विनाशकारी हथियारों के बजाय सामान्य नागरिक सुख-सुविधा और सादगी का आडंबरहीन सौंदर्य मिला है" },
            { id: "c", text: "क्योंकि वहाँ के लोग लिखना-पढ़ना नहीं जानते थे" },
            { id: "d", text: "क्योंकि वहाँ केवल मिट्टी के कच्चे घर थे" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "राज-सत्ता या सैन्य प्रदर्शन की बजाय समाज-पोषित नगर व्यवस्था व आडंबरहीनता इसे लो-प्रोफ़ाइल बनाती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "मुअनजो-दड़ो के स्थापत्य और जल-प्रबंधन से संबंधित कौन-से तथ्य सही हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "नगर की सड़कें ग्रिड शैली में एक-दूसरे को समकोण पर काटती थीं" },
            { id: "b", text: "घरों का गंदा पानी पक्की व ढकी हुई ईंट की नालियों के माध्यम से बाहर निकलता था" },
            { id: "c", text: "महाकुंड में जल रिसाव रोकने के लिए ईंटों के बीच जिप्सम व चारकोल का उपयोग हुआ था" },
            { id: "d", text: "लगभग 700 से अधिक कुएँ मिले हैं जो इसे जल-संस्कृति का प्रमाण बनाते हैं" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 3,
          negativeMarks: 0,
          explanation: "ये चारों विशेषताएँ सिंधु घाटी सभ्यता की अद्वितीय इंजीनियरिंग और स्वच्छता-चेतना का प्रमाण हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: मुअनजो-दड़ो की खुदाई में बड़ी संख्या में लोहे के युद्ध-शस्त्र और रथों के अवशेष प्राप्त हुए हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। सिंधु सभ्यता कांस्य-युगीन थी (लोहे का ज्ञान नहीं था) और वहाँ युद्ध के हथियार नगण्य मिले हैं—अर्थात यह शांतिप्रिय सभ्यता थी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सिंधी भाषा में 'मुअनजो-दड़ो' का शाब्दिक अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सोने का नगर" },
            { id: "b", text: "मुर्दों का टीला" },
            { id: "c", text: "नदियों का संगम" },
            { id: "d", text: "बौद्ध विहार" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'मुअनजो-दड़ो' का अर्थ 'मुर्दों का टीला' है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS12_SANSKRIT: SeedSubjectSpec = {
  name: "Sanskrit",
  description:
    "NCERT कक्षा 12 संस्कृत (भास्वती भाग-2, 2026–27) — उपनिषद्, श्रीमद्भगवद्गीता, भास, कालिदास, अम्बिकादत्त व्यास, सुभाषित एवं ऐतिहासिक आख्यानों के साथ संस्कृत व्याकरण (सन्धि, समास, प्रत्यय, छन्द, अलंकार) का संपूर्ण अध्ययन।",
  books: [
    {
      title: "Class 12 Sanskrit — Bhaswati Part 2 Literature & Grammar Compendium",
      author: "EduPulse Sanskrit Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "Sanskrit",
      description:
        "Comprehensive downloadable PDF summary (transliterated Sanskrit & English notes) covering all 8 chapters of NCERT Bhaswati Part 2 along with Sandhi, Samas, Pratyaya, Chhanda, and Alankara grammar tables.",
      fileName: "class12-sanskrit-bhaswati-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Bhaswati Part 2 — Chapters 1 to 8 Summary",
          lines: [
            "1. Anushasanam (Taittiriya Upanishad): Acharya's convocation address to graduating students—Satyam vada, Dharmam chara, Matridevo bhava, Pitridevo bhava.",
            "2. Na Tvam Shochitumarhasi (Bhagavad Gita Ch. 2): Krishna teaches Arjuna about the immortal soul (Atman), Nishkama Karma, and Sthitaprajna wisdom.",
            "3. Maturajna Gariyasi (Bhasa's Pratimanatakam): Rama's cheerful acceptance of exile vs Sumantra's grief & Kaikeyi's command.",
            "4. Prajanuranjako Nripah (Kalidasa's Raghuvamsham): King Dilipa & Queen Sudakshina serving Kamadhenu's daughter Nandini; protecting subjects.",
            "5. Dauvarikasya Nishtha (Ambikadatta Vyasa's Shivarajavijayam): Loyal sentinel refuses the disguised Sannyasi's bribe to enter Chhatrapati Shivaji's fort.",
            "6. Sukti-Saurabham (Subhashita): Ethical aphorisms on vidya, vinaya, paropakara, satsanga, and self-restraint.",
            "7. Naikenapi Samam Gata Vasumati (Bhojaprabandha / Prabandhachintamani): King Bhoja's realization of transience of earthly empire & fame.",
            "8. Haldighati (Pt. Mathuraprasad Dikshit): Heroic ballad of Maharana Pratap, Chetak, and Bhama Shah at the 1576 Battle of Haldighati.",
          ],
        },
        {
          heading: "Class 12 Sanskrit Grammar & Prosody Reference",
          lines: [
            "Sandhi: Yan, Ayadi, Purvarupa, Jashtva, Chhatva, Anunasika, Visarga (Utva, Rutva, Lopa).",
            "Samasa: Avyayibhava, Tatpurusha (Vibhakti/Nañ), Karmadharaya, Dvigu, Dvandva, Bahuvrihi.",
            "Pratyaya: Krit (Tavya, Aniyar, Shatri, Shanach, Kta, Ktavatu, Tumun) & Taddhita (Matup, In, Thak, Tva, Tal); Stri (Tap, Ngip).",
            "Chhanda: Anushtubh, Indravajra, Upendravajra, Upajati, Vasantatilaka, Shardulavikridita.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Sanskrit — Bhaswati Part 2 Comprehensive Unit Exam",
      description:
        "भास्वती भाग-2 के सभी 8 पाठों (अनुशासनम् से हल्दीघाटी तक) के भावार्थ, व्याकरण, छन्द एवं प्रश्नोत्तर की समग्र परीक्षा।",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "अनुशासनम्",
        "न त्वं शोचितुमर्हसि",
        "मातुराज्ञा गरीयसी",
        "प्रजानुरञ्जको नृपः",
        "दौवारिकस्य निष्ठा",
        "सूक्ति-सौरभम्",
        "नैकेनापि समं गता वसुमती",
        "हल्दीघाटी",
      ],
    },
  ],
  chapters: [
    {
      title: "अनुशासनम्",
      description:
        "भास्वती भाग-2 पाठ 1 — तैत्तिरीयोपनिषदः शिक्षावल्ल्याः एकादशानुवाकात् संगृहीतः आचार्यस्य दीक्षान्त-उपदेशः।",
      htmlContent: `
        <h2>1. पाठ-परिचयः एवं वैदिक सन्दर्भः</h2>
        <p><strong>स्रोत:</strong> कृष्णयजुर्वेदीय <strong>तैत्तिरीयोपनिषद्</strong> (शिक्षावल्ली, एकादशोऽनुवाकः)। प्राचीन गुरुकुल में वेदाध्ययन पूर्ण कर गृहस्थ आश्रम में प्रवेश करते समय आचार्य अपने अन्तेवासी (शिष्य) को जीवन का शाश्वत <strong>दीक्षान्त-उपदेश</strong> देते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख वेद-सूक्तियाँ (दीक्षान्त वचन)</span>
          <ul>
            <li><span class="note-formula">सत्यं वद। धर्मं चर। स्वाध्यायान्मा प्रमदः।</span> — सत्य बोलो, धर्म (कर्तव्य) का आचरण करो, स्वाध्याय से प्रमाद मत करो।</li>
            <li><span class="note-formula">मातृदेवो भव। पितृदेवो भव। आचार्यदेवो भव। अतिथिदेवो भव।</span> — माता, पिता, गुरु और अतिथि को देवता मानकर सेवा करो।</li>
            <li><strong>सदाचार-चयन:</strong> <em>"यान्यनवद्यानि कर्माणि तानि सेवितव्यानि, नो इतराणि।"</em> — हमारे केवल निर्दोष (प्रशंसनीय) कर्मों का अनुसरण करो, दोषयुक्त कर्मों का नहीं।</li>
            <li><strong>श्रद्धा-दानम्:</strong> <span class="note-formula">श्रद्धया देयम्, अश्रद्धयाऽदेयम्, श्रिया देयम्, ह्रिया देयम्, भिया देयम्, संविदा देयम्।</span> — दान सदैव श्रद्धा, समृद्धि (शक्ति), विनय-लज्जा और विवेक से देना चाहिए।</li>
          </ul>
        </div>
        <h2>2. व्याकरण-विश्लेषण तालिका</h2>
        <table>
          <thead><tr><th>पदम्</th><th>सन्धि / समास / प्रत्यय</th><th>विग्रहः / विश्लेषणम्</th></tr></thead>
          <tbody>
            <tr><td>स्वाध्यायान्मा</td><td>अनुनासिक व्यञ्जन सन्धिः</td><td>स्वाध्यायात् + मा</td></tr>
            <tr><td>सत्यान्न</td><td>अनुनासिक व्यञ्जन सन्धिः</td><td>सत्यात् + न</td></tr>
            <tr><td>मातृदेवः</td><td>बहुव्रीहि समासः</td><td>माता देवः यस्य सः</td></tr>
            <tr><td>सेवितव्यानि</td><td>तव्यत् प्रत्ययः</td><td>सेव् + तव्यत् (नपुं. बहुवचन)</td></tr>
            <tr><td>अनवद्यानि</td><td>नञ् तत्पुरुषः</td><td>न अवद्यानि (दोषरहितानि)</td></tr>
          </tbody>
        </table>
        <h2>3. महत्वपूर्ण प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — संशय उत्पन्न होने पर शिष्य को कैसा आचरण करना चाहिए?</span>
          <p>यदि कर्म या वृत्त के विषय में कभी संदेह हो, तो समाज में जो विचारशील (सम्पर्शिनः), कर्तव्यनिष्ठ, अक्रूर और धर्मपरायण ब्राह्मण (विद्वान्) हों, उनके आचरण का अनुकरण करना चाहिए।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "कक्षा 12 संस्कृत — व्याकरण, सन्धि, समास एवं प्रत्यय त्वरित सारणी",
          description: "भास्वती भाग-2 के समस्त पाठों से सन्धि, समास एवं कृत्-तद्धित प्रत्ययों की बोर्ड पुनरावृत्ति तालिका।",
          htmlContent: `
            <h2>संस्कृत व्याकरण त्वरित तालिका</h2>
            <table>
              <thead><tr><th>प्रकार</th><th>उदाहरण</th><th>विच्छेद / नियम</th></tr></thead>
              <tbody>
                <tr><td>सन्धि (यण् / वृद्धि / जश्त्व)</td><td>इत्यादि / एकैकम् / जगदीशः</td><td>इति + आदि / एक + एकम् / जगत् + ईशः</td></tr>
                <tr><td>विसर्ग सन्धि (उत्व / रुत्व)</td><td>प्रजानुरञ्जको नृपः / धनुर्धरः</td><td>प्रजानुरञ्जकः + नृपः / धनुः + धरः</td></tr>
                <tr><td>समास</td><td>निष्कामः / धर्माधर्मौ / पीताम्बरः</td><td>निर्गतः कामः यस्मात् (बहुव्रीहि) / धर्मश्च अधर्मश्च (द्वन्द्व)</td></tr>
                <tr><td>प्रत्यय</td><td>शोचितुम् / गत्वा / सेवितव्यम् / दृष्टवान्</td><td>शुच्+तुमुन् / गम्+क्त्वा / सेव्+तव्यत् / दृश्+क्तवतु</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "'अनुशासनम्' पाठः कस्याः उपनिषदः संकलितः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ईशावास्योपनिषदः" },
            { id: "b", text: "तैत्तिरीयोपनिषदः (शिक्षावल्ल्याः)" },
            { id: "c", text: "कठोपनिषदः" },
            { id: "d", text: "केनोपनिषदः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "यह पाठ कृष्णयजुर्वेद की तैत्तिरीयोपनिषद् के शिक्षावल्ली (एकादश अनुवाक) से संकलित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आचार्येण अन्तेवासिनं प्रति उपदिष्टेषु कर्मसु कानि करणीयानि सन्ति?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सत्यं वद, धर्मं चर" },
            { id: "b", text: "स्वाध्यायात् कुशलात् भूत्यै च मा प्रमदः" },
            { id: "c", text: "मातृ-पितृ-आचार्य-अतिथिदेवो भव" },
            { id: "d", text: "आचार्याणां सावद्यानि (दोषयुक्तानि) कर्माणि अपि सेवस्व" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "आचार्य ने केवल अनवद्य (दोषरहित) कर्मों का ही सेवन करने का आदेश दिया है, दोषयुक्त कर्मों का नहीं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'अनवद्यानि' शब्द में नञ् तत्पुरुष समास है जिसका अर्थ 'प्रशंसनीय/दोषरहित' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। न अवद्यानि = अनवद्यानि (निन्दा से रहित श्रेष्ठ कर्म)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'श्रिया देयम्' अत्र 'श्रिया' पदस्य कः अर्थः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्रोधेन" },
            { id: "b", text: "समृद्ध्या / स्व-सामर्थ्यानुसारम् (धन-संपत्ति के अनुसार)" },
            { id: "c", text: "आलस्येन" },
            { id: "d", text: "अश्रद्धया" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "श्री का अर्थ ऐश्वर्य या समृद्धि है—अतः अपनी आर्थिक सामर्थ्य के अनुरूप उदारतापूर्वक दान देना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "न त्वं शोचितुमर्हसि",
      description:
        "भास्वती भाग-2 पाठ 2 — श्रीमद्भगवद्गीतायाः द्वितीय-अध्यायात् (सांख्ययोग) आत्म-अमरत्व एवं निष्काम कर्मयोगस्य उपदेशः।",
      htmlContent: `
        <h2>1. गीता-संदर्भः एवं दार्शनिक सारः</h2>
        <p><strong>स्रोत:</strong> महर्षि वेदव्यास विरचित महाभारतस्य भीष्मपर्वान्तर्गत <strong>श्रीमद्भगवद्गीता (अध्याय 2 — सांख्ययोग)</strong>। कुरुक्षेत्र युद्धभूमि में स्वजनों के मोह से विषादग्रस्त अर्जुन को श्रीकृष्ण आत्मा की नित्य-अविनाशी सत्ता और क्षत्रियोचित स्वधर्म का बोध कराते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख श्लोक एवं भावार्थ</span>
          <ul>
            <li><strong>अशोच्यानन्वशोचस्त्वम्:</strong> विद्वान् न तो जीवितों के लिए और न ही मृतकों के लिए शोक करते हैं (<em>गतासूनगतासूंश्च नानुशोचन्ति पण्डिताः</em>)।</li>
            <li><strong>वासांसि जीर्णानि यथा विहाय:</strong> जैसे मनुष्य पुराने वस्त्र त्यागकर नए वस्त्र धारण करता है, वैसे ही देही (आत्मा) जीर्ण शरीर त्यागकर नया शरीर ग्रहण करती है।</li>
            <li><strong>आत्मा की अजेयता:</strong> <span class="note-formula">नैनं छिन्दन्ति शस्त्राणि नैनं दहति पावकः। न चैनं क्लेदयन्त्यापो न शोषयति मारुतः॥</span></li>
            <li><strong>निष्काम कर्मयोग:</strong> <span class="note-formula">कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।</span> — कर्म करने में ही तुम्हारा अधिकार है, फल की कामना में नहीं।</li>
          </ul>
        </div>
        <h2>2. व्याकरण एवं छन्द-बोधः</h2>
        <table>
          <thead><tr><th>पदम्</th><th>विश्लेषणम्</th><th>अर्थ / व्याकरण</th></tr></thead>
          <tbody>
            <tr><td>शोचितुम्</td><td>शुच् + तुमुन्</td><td>शोक करने के लिए</td></tr>
            <tr><td>नैनम्</td><td>न + एनम् (वृद्धि सन्धिः)</td><td>इस (आत्मा) को नहीं</td></tr>
            <tr><td>देहिनः</td><td>देहिन् + षष्ठी एकवचन</td><td>शरीरधारी आत्मा के</td></tr>
            <tr><td>छन्दः</td><td><strong>अनुष्टुप् छन्दः</strong></td><td>प्रत्येक पाद में 8 अक्षर</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "'वासांसि जीर्णानि यथा विहाय...' श्लोकेन श्रीकृष्णः किं बोधयति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नूतन-वस्त्राणां व्यापारम्" },
            { id: "b", text: "आत्मनः पुनर्जन्म-प्रक्रिया (जीर्णदेहत्यागः नूतनदेहग्रहणम् च)" },
            { id: "c", text: "युद्ध-त्यागम्" },
            { id: "d", text: "धन-संचयस्य महत्वम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "जैसे मनुष्य फटे पुराने कपड़े बदलकर नए पहनता है, वैसे ही अमर आत्मा पुराना शरीर छोड़कर नया देह धारण करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आत्मनः स्वरूप-विषये गीतायां कानि कथनानि सत्यानि सन्ति?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आत्मा शस्त्रैः न छिद्यते, अग्निना न दह्यते" },
            { id: "b", text: "जलैः न क्लेद्यते, वायुना च न शुष्यति" },
            { id: "c", text: "आत्मा नित्यः, सर्वगतः, स्थाणुः, अचलः सनातनश्च अस्ति" },
            { id: "d", text: "देहस्य नाशे सति आत्मा अपि नश्यति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "शरीर नाशवान है किंतु आत्मा अजन्मा, नित्य और अविनाशी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन' निष्काम कर्मयोग का मूल मंत्र है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। फल की आसक्ति छोड़कर केवल कर्तव्य-कर्म करने को ही गीता में कर्मयोग कहा गया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'गतासून् अगतासून् च' — अत्र 'गतासून्' पदस्य कोऽर्थः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जीवित लोगों को" },
            { id: "b", text: "गतप्राणान् (मृत लोगों को)" },
            { id: "c", text: "शत्रुओं को" },
            { id: "d", text: "मित्रों को" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "गताः असवः (प्राणाः) येषां ते गतासवः, तान् गतासून्—अर्थात जिनके प्राण चले गए हैं (मृत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "मातुराज्ञा गरीयसी",
      description:
        "भास्वती भाग-2 पाठ 3 — महाकवि भास विरचित 'प्रतिमानाटकम्' से उद्धृत नाट्यांश, जहाँ राम पितृ-भक्ति व मातृ-आज्ञा की महिमा प्रकट करते हैं।",
      htmlContent: `
        <h2>1. नाटककार एवं नाट्यांश का सारः</h2>
        <p><strong>नाटककार:</strong> महाकवि भास (प्रसिद्ध कृति—<strong>प्रतिमानाटकम्</strong>, प्रथम व द्वितीय अंक का अंश)। कैकेयी के वरदान के कारण जब राज्याभिषेक रोककर श्रीराम को चौदह वर्ष का वनवास मिलता है, तब कंचुकी और दशरथ शोकमग्न हैं—परंतु राम अत्यंत प्रसन्नचित्त होकर इसे पिता के सत्य की रक्षा का अवसर मानते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">नाटकीय संवादों के मर्म-बिंदु</span>
          <ul>
            <li><strong>मुकुट और छत्र का त्याग:</strong> अभिषेक रुकने पर राम कहते हैं—मेरे लिए राजा न बनने से अधिक बड़ा लाभ क्या होगा कि <em>"मेरी अयोग्यता के बिना ही पिता का सत्य और भरत का राज्य सध गया!"</em></li>
            <li><strong>सीता और लक्ष्मण का अनुगमन:</strong> लक्ष्मण क्रोधित होकर धनुष उठाते हैं, पर राम उन्हें शांत करते हैं; सीता पति के साथ वन जाने को अपना धर्म मानती हैं।</li>
            <li><strong>मातुराज्ञा गरीयसी:</strong> कौशल्या और सुमित्रा से भी अधिक कैकेयी की आज्ञा को गुरुतर (श्रेष्ठ) मानकर राम सहर्ष वल्कल धारण करते हैं।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">व्याकरण एवं सूक्ति</span>
          <p><strong>मातुराज्ञा</strong> = मातुः + आज्ञा (विसर्ग-रुत्व सन्धिः); <strong>गरीयसी</strong> = गुरु + ईयसुन् + ङीप् (स्त्री.); <strong>धैर्यमवलम्ब्य</strong> = अव + लम्ब + ल्यप्।</p>
        </div>
      `,
      questions: [
        {
          text: "'मातुराज्ञा गरीयसी' पाठः महाकवेः भासस्य कस्मात् नाटकात् संगृहीतः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्वप्नवासवदत्तम्" },
            { id: "b", text: "प्रतिमानाटकम्" },
            { id: "c", text: "अभिज्ञानशाकुन्तलम्" },
            { id: "d", text: "मुद्राराक्षसम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "यह नाट्यांश भास के प्रसिद्ध रामायण-आधारित नाटक 'प्रतिमानाटकम्' से उद्धृत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "राज्याभिषेक के रुकने और वनवास मिलने पर श्रीराम ने किस प्रकार की भावना व्यक्त की?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अत्यंत धैर्य, प्रसन्नता और पिता के सत्य की रक्षा का संतोष" },
            { id: "b", text: "माता कैकेयी के प्रति बिना किसी द्वेष के आज्ञापालन" },
            { id: "c", text: "क्रोधित लक्ष्मण को शांत करके धर्म का उपदेश" },
            { id: "d", text: "भरत के विरुद्ध सैन्य विद्रोह की घोषणा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "राम ने बिना किसी क्षोभ के राज्याभिषेक त्यागा और लक्ष्मण के क्रोध को भी शांत किया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'गरीयसी' पद में 'गुरु' शब्द से 'ईयसुन्' एवं 'ङीप्' प्रत्यय जुड़ने से 'अत्यधिक श्रेष्ठ/गौरवमयी' अर्थ निकलता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। गुरु + ईयसुन् = गरीयस्, स्त्रीलिंग में 'गरीयसी' (माता की आज्ञा सबसे बढ़कर)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "श्रीराम के वन-गमन का समाचार सुनकर लक्ष्मण की प्रथम प्रतिक्रिया क्या थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वे हँसने लगे" },
            { id: "b", text: "वे क्रोध से व्याकुल होकर धनुष उठाकर अन्याय का प्रतिकार करने को उद्यत हो गए" },
            { id: "c", text: "वे राजसिंहासन पर बैठ गए" },
            { id: "d", text: "वे अयोध्या छोड़कर ननिहाल चले गए" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लक्ष्मण धर्म और वचन की विवशता से क्षुब्ध होकर बाण चलाने को तत्पर हुए, जिन्हें राम ने संयम सिखाया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "प्रजानुरञ्जको नृपः",
      description:
        "भास्वती भाग-2 पाठ 4 — महाकवि कालिदास विरचित 'रघुवंशम्' महाकाव्यस्य प्रथम-द्वितीय सर्गाभ्यां रघुवंशी राजा दिलीपस्य आदर्श-प्रजापालनम्।",
      htmlContent: `
        <h2>1. महाकाव्य परिचय एवं कथानक</h2>
        <p><strong>महाकवि कालिदास</strong> के महाकाव्य <strong>'रघुवंशम्'</strong> से संकलित इस पाठ में सूर्यवंशी महाराज <strong>दिलीप</strong> के आदर्श राजधर्म, त्याग और महर्षि वसिष्ठ के आश्रम में कामधेनु-पुत्री <strong>नन्दिनी</strong> गाय की निस्वार्थ सेवा का वर्णन है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">राजा दिलीप के प्रजापालन के आदर्श</span>
          <ul>
            <li><strong>प्रजानां विनयाधानात् रक्षणाद् भरणादपि स पिता:</strong> — राजा दिलीप अपनी प्रजा को शिक्षा, सुरक्षा और भरण-पोषण देने के कारण उनके सच्चे पिता थे।</li>
            <li><strong>सूर्य जैसा कर-ग्रहण:</strong> <span class="note-formula">प्रजानामेव भूत्यर्थं स ताभ्यो बलिमग्रहीत्। सहस्रगुणमुत्स्रष्टुमादत्ते हि रसं रविः॥</span> — जैसे सूर्य हजार गुना जल बरसाने के लिए पृथ्वी से थोड़ा-सा भाप ग्रहण करता है, वैसे ही राजा प्रजा के कल्याण हेतु ही कर (Tax) लेते थे।</li>
            <li><strong>नन्दिनी की परीक्षा:</strong> जब मायावी सिंह (कुम्भोदर) नन्दिनी पर आक्रमण करता है, तब दिलीप गाय की रक्षा हेतु अपना शरीर समर्पित कर देते हैं—प्रसन्न नन्दिनी उन्हें तेजस्वी पुत्र (रघु) का वरदान देती है!</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — राजा दिलीपः वसिष्ठाश्रमं किमर्थम् अगच्छत्?</span>
          <p>पुत्र-प्राप्ति न होने के कारण राजा दिलीप रानी सुदक्षिणा के साथ कुलगुरु वसिष्ठ के आश्रम गए, जहाँ गुरु के निर्देश से उन्होंने नन्दिनी गाय की छाया की भाँति 21 दिनों तक सेवा की।</p>
        </div>
      `,
      questions: [
        {
          text: "महाकवि कालिदास ने राजा दिलीप के कर-ग्रहण (Tax collection) की उपमा किससे दी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "समुद्र के खारे जल से" },
            { id: "b", text: "सूर्य से—जो सहस्र गुना जल वापस बरसाने के लिए पृथ्वी से जल ग्रहण करता है" },
            { id: "c", text: "जंगल की अग्नि से" },
            { id: "d", text: "चोर के अपहरण से" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'सहस्रगुणमुत्स्रष्टुमादत्ते हि रसं रविः'—सूर्य की तरह कर का उद्देश्य प्रजा के ही कल्याण में कई गुना वापस लौटाना था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "राजा दिलीप के चरित्र की कौन-सी विशेषताएँ 'प्रजानुरञ्जको नृपः' पाठ में वर्णित हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्रजा के लिए पिता के समान शिक्षा, रक्षा और पालन करने वाले" },
            { id: "b", text: "नन्दिनी गाय की रक्षा हेतु सिंह को अपना शरीर अर्पित करने को तत्पर" },
            { id: "c", text: "इन्द्र के समान वर्षा और प्रजा-हितैषी शासन चलाने वाले" },
            { id: "d", text: "केवल अपने सुख के लिए प्रजा पर भारी कर थोपने वाले" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "दिलीप आदर्श सूर्यवंशी सम्राट थे जो स्वार्थ नहीं, प्रजा और शरणागत की रक्षा के लिए प्राण न्योछावर करने को तैयार थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: सिंह का आक्रमण वास्तव में महर्षि वसिष्ठ के आश्रम के पास नन्दिनी गाय द्वारा राजा दिलीप की भक्ति की परीक्षा थी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। जब दिलीप नन्दिनी के बदले स्वयं को अर्पित करने को झुके, तब मायावी सिंह अदृश्य हो गया और नन्दिनी ने वरदान दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'प्रजानुरञ्जकः' पद का सन्धि-विच्छेद एवं अर्थ है:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रजा + अनुरञ्जकः (प्रजा को प्रसन्न रखने वाला)" },
            { id: "b", text: "प्र + जानु + रञ्जकः" },
            { id: "c", text: "प्रजा + अनु + रंजकः (शत्रु नाशक)" },
            { id: "d", text: "प्रजानाम् + रक्षकः" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "दीर्घ स्वर सन्धि (प्रजा + अनुरञ्जकः)—अर्थात अपनी प्रजा को सदैव अनुरक्त/प्रसन्न रखने वाला राजा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "दौवारिकस्य निष्ठा",
      description:
        "भास्वती भाग-2 पाठ 5 — पण्डित अम्बिकादत्त व्यास विरचित आधुनिक संस्कृत उपन्यास 'शिवराजविजयम्' से कर्त्तव्यनिष्ठ द्वारपाल की देशभक्ति एवं ईमानदारी।",
      htmlContent: `
        <h2>1. कृति एवं कथा-सन्दर्भः</h2>
        <p><strong>लेखक:</strong> पण्डित अम्बिकादत्त व्यास (आधुनिक संस्कृत गद्य सम्राट्, कृति: <strong>शिवराजविजयम्</strong>)। छत्रपति शिवाजी महाराज के एक साधारण <strong>दौवारिक (द्वारपाल)</strong> की अटूट कर्त्तव्यनिष्ठा और स्वामिभक्ति इस पाठ का प्राण है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कथानक एवं चरित्र-परीक्षा</span>
          <ul>
            <li><strong>रात्रि का प्रहर:</strong> बिना आज्ञा-पत्र के दुर्ग में किसी को प्रवेश न देने का कठोर आदेश। तभी काषायवस्त्रधारी एक संन्यासी (तुम्बी लेकर) भीतर आने का प्रयास करते हैं।</li>
            <li><strong>प्रलोभन बनाम निष्ठा:</strong> द्वारपाल स्पष्ट मना कर देता है—<em>"अद्य निशीथे महाराजस्य सकाशे प्रवेष्टुं न शक्नोषि"</em>। संन्यासी पहले शाप का भय, फिर स्वर्णमुद्राओं (पारसमणि/रसायन) का लालच देते हैं, पर द्वारपाल अडिग रहता है—<strong>"ईदृशीं निःस्पृहतां दृष्ट्वा संन्यासी प्रसन्नो भवति"</strong>।</li>
            <li><strong>रहस्योद्घाटन:</strong> वास्तव में संन्यासी वेष में स्वयं शिवाजी के गुप्तचर प्रमुख / दुर्ग-निरीक्षक <strong>गौरसिंह</strong> (या राज्याधिकारी) द्वारपाल की परीक्षा ले रहे थे—उसकी ईमानदारी से प्रसन्न होकर वे उसे बड़े पद का आश्वासन देते हैं।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">व्याकरण-बोधः</span>
          <p><strong>दौवारिकः</strong> = द्वारे नियुक्तः (द्वार + ठक्); <strong>प्रवेष्टुम्</strong> = प्र + विश् + तुमुन्; <strong>निःस्पृहः</strong> = निर्गता स्पृहा यस्मात् सः (निः + स्पृहा)।</p>
        </div>
      `,
      questions: [
        {
          text: "'शिवराजविजयम्' इति संस्कृत-उपन्यासस्य रचयिता कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बाणभट्टः" },
            { id: "b", text: "पण्डित अम्बिकादत्त व्यासः" },
            { id: "c", text: "दण्डी" },
            { id: "d", text: "कालिदासः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पण्डित अम्बिकादत्त व्यास द्वारा रचित 'शिवराजविजयम्' संस्कृत साहित्य का प्रथम ऐतिहासिक उपन्यास माना जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संन्यासी द्वारा द्वारपाल की परीक्षा लेने के क्रम में कौन-सी घटनाएँ घटीं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "द्वारपाल ने बिना राजा की आज्ञा के रात्रि में संन्यासी को भीतर जाने से रोका" },
            { id: "b", text: "संन्यासी ने उसे बहुमूल्य रसायन/स्वर्ण बनाने का लालच दिया" },
            { id: "c", text: "द्वारपाल ने स्पष्ट कहा कि हम जैसे सेवक धन के लालच में देश व स्वामी से विश्वासघात नहीं करते" },
            { id: "d", text: "द्वारपाल ने दस स्वर्णमुद्राएँ लेकर दुर्ग का द्वार खोल दिया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "द्वारपाल के निस्पृह और निर्भीक उत्तर ने उसकी अद्वितीय कर्तव्यनिष्ठा प्रमाणित कर दी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'दौवारिकः' शब्द का अर्थ छत्रपति शिवाजी का सेनापति होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। 'दौवारिकः' का अर्थ द्वारपाल (द्वार पर नियुक्त रक्षक) होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संन्यासी के वेष में वास्तव में द्वारपाल की ईमानदारी की परीक्षा कौन ले रहा था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मुगल सेनापति" },
            { id: "b", text: "शिवाजी के विश्वस्त उच्चाधिकारी (गौरसिंह)" },
            { id: "c", text: "एक विदेशी यात्री" },
            { id: "d", text: "गाँव का एक किसान" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "शिवाजी के प्रशासन में कर्मचारियों की निष्ठा परखने हेतु वेश बदलकर परीक्षा ली जाती थी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "सूक्ति-सौरभम्",
      description:
        "भास्वती भाग-2 पाठ 6 — विभिन्न नीति-ग्रन्थों (मनुस्मृति, चाणक्यनीति, भर्तृहरि, पञ्चतन्त्र, हितोपदेश) से संकलित जीवनोपयोगी सुभाषितानि।",
      htmlContent: `
        <h2>1. सुभाषित-संग्रहः एवं नैतिक मूल्यानि</h2>
        <p>इस पाठ में संस्कृत के विभिन्न नीति-ग्रंथों से संगृहीत अमूल्य <strong>सूक्तियाँ (सुन्दर वचन)</strong> हैं जो विद्या, विनय, परोपकार, सत्संगति, वाणी-संयम और उद्यम का संदेश देती हैं।</p>
        <table>
          <thead><tr><th>प्रमुख सूक्ति / भाव</th><th>जीवन-शिक्षा</th></tr></thead>
          <tbody>
            <tr><td><strong>विद्या ददाति विनयम्</strong></td><td>सच्ची विद्या अहंकार नहीं, विनम्रता, पात्रता, धन, धर्म और सुख देती है</td></tr>
            <tr><td><strong>परोपकाराय सतां विभूतयः</strong></td><td>जैसे नदियाँ स्वयं अपना जल नहीं पीतीं और वृक्ष स्वयं फल नहीं खाते, वैसे ही सज्जनों की संपत्ति परोपकार के लिए होती है</td></tr>
            <tr><td><strong>काव्यशास्त्रविनोदेन कालो गच्छति धीमताम्</strong></td><td>बुद्धिमान लोगों का समय साहित्य-अध्ययन में और मूर्खों का समय व्यसन, निद्रा व कलह में बीतता है</td></tr>
            <tr><td><strong>कोऽतिभारः समर्थानाम्?</strong></td><td>परिश्रमी व विद्वान व्यक्ति के लिए कोई कार्य दूर, कठिन या अपरिचित नहीं होता (<em>को विदेशः सविद्यानाम्</em>)</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "नदियाँ, वृक्ष और बादल हमें क्या सिखाते हैं?"</span>
          <p>नदियाँ स्वयं अपना जल नहीं पीतीं, वृक्ष स्वयं अपने फल नहीं खाते और बादल स्वयं उगाई फसल नहीं खाते—ये प्रकृति के उदाहरण हमें <strong>निःस्वार्थ परोपकार</strong> की शिक्षा देते हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "'परोपकाराय सतां विभूतयः' इति सूक्तेः प्रमुखं तात्पर्यं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सज्जनों की संपत्ति केवल उनके परिवार के उपभोग हेतु होती है" },
            { id: "b", text: "सज्जन पुरुषों का धन व सामर्थ्य सदैव दूसरों के कल्याण के लिए होता है" },
            { id: "c", text: "वृक्ष स्वयं अपने सारे फल खा जाते हैं" },
            { id: "d", text: "विद्वानों को कहीं सम्मान नहीं मिलता" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नदी, वृक्ष व मेघ के समान सज्जनों की विभूति (संपत्ति/सामर्थ्य) लोक-कल्याण के लिए होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सुभाषितों के अनुसार बुद्धिमान और मूर्ख व्यक्तियों के समय-व्यतीत करने में क्या अंतर है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "धीमताम् (विद्वानों) का समय काव्य और शास्त्र के आनंद में बीतता है" },
            { id: "b", text: "मूर्खों का समय बुरी लतों (व्यसन), अत्यधिक नींद और झगड़े (कलह) में बीतता है" },
            { id: "c", text: "प्रियवाक्य बोलने से सभी प्राणी संतुष्ट होते हैं" },
            { id: "d", text: "बुद्धिमान लोग केवल कलह में समय लगाते हैं" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "श्लोक स्पष्ट रूप से विद्वानों के काव्यशास्त्रविनोद और मूर्खों के व्यसन-निद्रा-कलह का भेद बताता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: 'सूक्ति-सौरभम्' के अनुसार मधुर वचन (प्रियवाक्यप्रदान) बोलने में दरिद्रता नहीं दिखानी चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। 'तस्मात् तदेव वक्तव्यं वचने का दरिद्रता'—क्योंकि मीठा बोलने में कोई धन खर्च नहीं होता।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "उद्यमी और मधुरभाषी विद्वान व्यक्ति के लिए 'को विदेशः' (कौन-सा स्थान पराये जैसा है?) का उत्तर है:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "संपूर्ण विश्व ही उसका मित्र/स्वदेश बन जाता है (कोई विदेश नहीं)" },
            { id: "b", text: "केवल अपने गाँव के बाहर सब विदेश है" },
            { id: "c", text: "समुद्र के पार का क्षेत्र" },
            { id: "d", text: "जहाँ धन न मिले" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सविद्या (विद्वान) और प्रियवादी व्यक्ति के लिए संसार में कोई भी स्थान पराया नहीं होता।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "नैकेनापि समं गता वसुमती",
      description:
        "भास्वती भाग-2 पाठ 7 — भोजप्रबन्ध / प्रबन्धचिन्तामणि पर आधारित ऐतिहासिक आख्यान, जो संपत्ति और साम्राज्य की नश्वरता तथा यश की अमरता सिखाता है।",
      htmlContent: `
        <h2>1. पाठ-परिचय एवं ऐतिहासिक कथा</h2>
        <p><strong>स्रोत:</strong> मेरुतुंगाचार्य कृत <em>प्रबन्धचिन्तामणि</em> / बल्लालसेन कृत <em>भोजप्रबन्ध</em>। मालव-नरेश महाराज <strong>मुञ्ज</strong> और उनके युवा भतीजे <strong>भोज</strong> (भावी राजा भोज) से जुड़ा यह प्रसिद्ध प्रसंग सत्ता के मद को दूर कर धरती की नश्वरता का बोध कराता है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कथा का मर्म-बिंदु</span>
          <ul>
            <li>ज्योतिषी की भविष्यवाणी से भयभीत राजा मुञ्ज युवा भोज के वध का आदेश देते हैं।</li>
            <li>मृत्यु से पूर्व बालक भोज वटपत्र पर रक्त से एक श्लोक लिखकर मुञ्ज को भेजते हैं—<strong>"मान्धाता च महीपतिः कृतयुगालङ्कारभूतो गतः... नैकेनापि समं गता वसुमती नूनं त्वया यास्यति।"</strong></li>
            <li><strong>भावार्थ:</strong> सत्ययुग के अलंकार सम्राट मान्धाता, राम-रावण, युधिष्ठिर आदि सब संसार से चले गए—यह पृथ्वी किसी एक राजा के भी साथ नहीं गई; तो हे मुञ्ज! क्या यह तुम्हारे साथ जाएगी?</li>
            <li>इस श्लोक को पढ़कर मुञ्ज का मोह व अहंकार भंग होता है और वे पश्चात्ताप कर भोज को गले लगाकर राज्य सौंपते हैं।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">व्याकरण-बोधः</span>
          <p><strong>नैकेनापि</strong> = न + एकेन + अपि (वृद्धि + दीर्घ सन्धिः); <strong>वसुमती</strong> = वसु + मतुप् + ङीप् (पृथ्वी); <strong>सत्त्वावतां</strong> = सत्त्व + मतुप् (षष्ठी बहुवचन)।</p>
        </div>
      `,
      questions: [
        {
          text: "'नैकेनापि समं गता वसुमती' इति श्लोकं कः कमपि प्रति लिखितवान्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "राजा मुञ्जः भोजं प्रति" },
            { id: "b", text: "युवा भोजः राजा मुञ्जं प्रति" },
            { id: "c", text: "कालिदासः दिलीपं प्रति" },
            { id: "d", text: "दिलीपः वसिष्ठं प्रति" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "वध-आदेश के समय वत्सराज भोज ने यह मर्मस्पर्शी श्लोक लिखकर राजा मुञ्ज को भेजा था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भोज के श्लोक में पृथ्वी की नश्वरता समझाने के लिए किन प्राचीन महापुरुषों/सम्राटों का उल्लेख हुआ है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सतयुग के चक्रवर्ती राजा मान्धाता" },
            { id: "b", text: "समुद्र पर सेतु बाँधने वाले श्रीराम एवं दशानन रावण" },
            { id: "c", text: "युधिष्ठिर आदि पाण्डव सम्राट" },
            { id: "d", text: "सिकन्दर और नेपोलियन" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "मान्धाता, राम, रावण और युधिष्ठिर जैसे महान शासक भी धरती को साथ नहीं ले जा सके।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'नैकेनापि' पद का सन्धि-विच्छेद 'न + एकेन + अपि' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। न + एकेन = नैकेन (वृद्धि सन्धि), तथा नैकेन + अपि = नैकेनापि (दीर्घ सन्धि)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भोज का मार्मिक श्लोक पढ़कर राजा मुञ्ज की हृदय-स्थिति कैसी हुई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उनका क्रोध दोगुना हो गया" },
            { id: "b", text: "गहरे पश्चात्ताप से उनका अहंकार गल गया और उन्होंने भोज को जीवित बचाकर राज्य सौंप दिया" },
            { id: "c", text: "वे राज्य छोड़कर भाग गए" },
            { id: "d", text: "उन्होंने श्लोक फाड़कर फेंक दिया" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सत्य और वैराग्य के इस बोध ने मुञ्ज का हृदय परिवर्तित कर दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "हल्दीघाटी",
      description:
        "भास्वती भाग-2 पाठ 8 — पण्डित मथुराप्रसाद दीक्षित विरचित ऐतिहासिक वीर-काव्य, जहाँ महाराणा प्रताप और स्वामिभक्त चेतक के शौर्य का वर्णन है।",
      htmlContent: `
        <h2>1. ऐतिहासिक पृष्ठभूमि एवं वीर-रस</h2>
        <p><strong>कवि/रचयिता:</strong> पण्डित मथुराप्रसाद दीक्षित (आधुनिक संस्कृत ऐतिहासिक काव्य/नाटक)। सन <strong>1576 ई.</strong> में मेवाड़ की स्वतंत्रता की रक्षा के लिए <strong>महाराणा प्रताप</strong> और मुगल सेनापति मानसिंह की विशाल सेना के मध्य हुआ <strong>हल्दीघाटी का युद्ध</strong> भारतीय शौर्य का अमर अध्याय है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख घटनाएँ एवं पात्र</span>
          <ul>
            <li><strong>प्रताप का संकल्प:</strong> अल्प सेना होते हुए भी मेवाड़ की स्वाधीनता के लिए अडिग युद्ध—<em>"स्वाधीनता-रक्षणाय प्राणार्पणमपि वरम्"</em>।</li>
            <li><strong>चेतक की स्वामीभक्ति:</strong> घायल होते हुए भी स्वामिभक्त अश्व <strong>चेतक</strong> ने भयंकर बरसाती नाला एक छलाँग में पार कर महाराणा प्रताप के प्राण बचाए और स्वयं वीरगति को प्राप्त हुआ।</li>
            <li><strong>भामाशाह का त्याग:</strong> धन-संपत्ति से राष्ट्र-रक्षा हेतु अपने समस्त कोष को प्रताप के चरणों में समर्पित कर पुनर्संगठन में योगदान दिया।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">काव्य-सौंदर्य एवं रस-बोधः</span>
          <p>संपूर्ण पाठ <strong>वीर रस</strong> और <strong>ओज गुण</strong> से ओतप्रोत है। <strong>चेतक</strong> और <strong>महाराणा प्रताप</strong> का वर्णन राष्ट्रीय गौरव एवं मातृभूमि-प्रेम की प्रेरणा देता है।</p>
        </div>
      `,
      questions: [
        {
          text: "हल्दीघाटी का ऐतिहासिक युद्ध महाराणा प्रताप और किस मुगल सेनापति की सेना के मध्य हुआ था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बाबर" },
            { id: "b", text: "अकबर के सेनापति मानसिंह" },
            { id: "c", text: "औरंगजेब" },
            { id: "d", text: "हुमायूँ" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1576 ई. में हल्दीघाटी में अकबर की ओर से मानसिंह के नेतृत्व वाली विशाल सेना से प्रताप का संग्राम हुआ था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'हल्दीघाटी' पाठ के संदर्भ में कौन-से तथ्य सत्य हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "इस पाठ में प्रमुख रूप से वीर रस और ओज गुण का संचार है" },
            { id: "b", text: "घायल अश्व चेतक ने विशाल नाला लाँघकर महाराणा प्रताप के प्राणों की रक्षा की" },
            { id: "c", text: "महाराणा प्रताप ने स्वदेश-स्वाधीनता के लिए सुख-सुविधाओं का त्याग कर संघर्ष किया" },
            { id: "d", text: "महाराणा प्रताप ने युद्धभूमि में मुगलों की अधीनता स्वीकार कर ली थी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation: "प्रताप जीवन भर अडिग स्वाधीनता-प्रेमी रहे और कभी अधीनता स्वीकार नहीं की।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: चेतक महाराणा प्रताप के स्वामिभक्त अश्व का नाम था जिसने हल्दीघाटी में अद्वितीय पराक्रम दिखाया।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। चेतक भारतीय इतिहास में स्वामीभक्ति और शौर्य का अमर प्रतीक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'हल्दीघाटी' पाठ के रचयिता कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पण्डित मथुराप्रसाद दीक्षितः" },
            { id: "b", text: "अम्बिकादत्त व्यासः" },
            { id: "c", text: "महाकवि भासः" },
            { id: "d", text: "हरिवंशराय बच्चनः" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "आधुनिक संस्कृत के प्रख्यात लेखक पण्डित मथुराप्रसाद दीक्षित इस पाठ के रचयिता हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
