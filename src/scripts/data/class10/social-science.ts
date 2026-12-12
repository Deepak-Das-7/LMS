import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS10_HISTORY: SeedSubjectSpec = {
  name: "Social Science — History",
  description:
    "India and the Contemporary World – II (NCERT Class 10 History) — Nationalism in Europe & India, Global World, Industrialisation, and Print Culture.",
  books: [
    {
      title: "Class 10 History — Timelines, Treaties & Board Q&A Guide",
      author: "EduPulse Social Science Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "Complete timeline and revision guide covering Europe 1789–1871, Indian Freedom Movement (1915–1947), Silk Routes to Bretton Woods, Industrialisation, and Print Revolution.",
      fileName: "class10-history-board-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Chapters 1 & 2: Nationalism in Europe & India",
          lines: [
            "1789 French Revolution -> 1804 Napoleonic Code -> 1815 Treaty of Vienna -> 1848 Revolutions -> 1861 Victor Emmanuel II (Italy) -> 1871 Kaiser William I (Germany).",
            "1915 Gandhi returns -> 1917 Champaran & Kheda -> 1918 Ahmedabad -> 1919 Rowlatt Act & Jallianwala Bagh -> 1920-22 Non-Cooperation -> 1930 Dandi March -> 1931 Gandhi-Irwin Pact -> 1932 Poona Pact.",
          ],
        },
        {
          heading: "Chapters 3, 4 & 5: Global World, Industrialisation & Print Culture",
          lines: [
            "Silk Routes, Columbian Exchange (potatoes, maize), Rinderpest (1890s Africa), 1929 Great Depression, 1944 Bretton Woods (IMF & World Bank).",
            "Proto-industrialisation, Spinning Jenny, Gomasthas, Manchester vs. Indian weavers, Swadeshi advertisements.",
            "Woodblock printing (China/Japan) -> Gutenberg printing press (1448) -> Protestant Reformation -> Vernacular Press Act (1878).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 History — Complete Board Revision Exam",
      description:
        "Board-pattern assessment spanning Nationalism in Europe, Nationalism in India, Global World, Industrialisation, and Print Culture.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
    },
  ],
  chapters: [
    {
      title: "The Rise of Nationalism in Europe",
      description:
        "French Revolution, Napoleonic Code, 1815 Treaty of Vienna, Revolutions of 1830 & 1848, Unification of Germany and Italy, Allegories, and Balkan nationalism.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Sorrieu's Vision (1848)</h2>
        <p>Frédéric Sorrieu's 1848 series of four prints visualised a world of <strong>democratic and social Republics</strong>, marching past the Statue of Liberty holding the torch of Enlightenment and Charter of the Rights of Man. Nationalism replaced dynastic empires with <strong>nation-states</strong> sharing common identity and history.</p>

        <h2>2. Chronological Milestones (1789–1871)</h2>
        <table>
          <thead>
            <tr>
              <th>Year / Event</th>
              <th>Key Development &amp; Figures</th>
              <th>Historical Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1789</strong></td>
              <td>French Revolution</td>
              <td><em>La patrie</em>, <em>le citoyen</em>, tricolour flag, Estates General &rarr; National Assembly, metric system</td>
            </tr>
            <tr>
              <td><strong>1804</strong></td>
              <td>Civil Code (Napoleonic Code)</td>
              <td>Abolished privileges by birth, equality before law, secured property rights, freed peasants from serfdom</td>
            </tr>
            <tr>
              <td><strong>1815</strong></td>
              <td>Treaty of Vienna (Duke Metternich)</td>
              <td>Restored Bourbon monarchy; Conservative order; created buffer states around France</td>
            </tr>
            <tr>
              <td><strong>1834</strong></td>
              <td><em>Zollverein</em> (Customs Union)</td>
              <td>Initiated by Prussia; abolished tariff barriers and reduced 30+ currencies to 2</td>
            </tr>
            <tr>
              <td><strong>1848</strong></td>
              <td>Frankfurt Parliament &amp; Liberal Revolution</td>
              <td>Middle-class drafted constitution; rejected by Friedrich Wilhelm IV of Prussia</td>
            </tr>
            <tr>
              <td><strong>1866–1871</strong></td>
              <td>Unification of Germany (Otto von Bismarck)</td>
              <td>Three wars over 7 years (Austria, Denmark, France); <strong>Jan 1871: Kaiser William I</strong> proclaimed at Versailles</td>
            </tr>
            <tr>
              <td><strong>1859–1870</strong></td>
              <td>Unification of Italy (Mazzini, Cavour, Garibaldi)</td>
              <td>Sardinia-Piedmont led by Cavour &amp; Garibaldi's Red Shirts; <strong>1861: Victor Emmanuel II</strong> proclaimed king</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Visualising the Nation &amp; the Balkans</span>
          <ul>
            <li><strong>Allegories:</strong> <strong>Marianne</strong> (France—red cap, tricolour, cockade) and <strong>Germania</strong> (Germany—crown of oak leaves representing <em>heroism</em>).</li>
            <li><strong>Britain ("Strange Case"):</strong> Unified gradually through parliamentary Acts rather than revolution—<strong>Act of Union (1707)</strong> joined England and Scotland; Ireland was forcibly incorporated in <strong>1801</strong>.</li>
            <li><strong>Balkans (Powder Keg of Europe):</strong> Under declining Ottoman Empire, Slavic nationalities competed for territory while major powers (Russia, Germany, England, Austro-Hungary) intervened, sparking <strong>World War I (1914)</strong>.</li>
          </ul>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Impact of Napoleonic Code in Conquered Territories</span>
          <p><strong>Answer:</strong> Initially welcomed as harbingers of liberty, French rule soon faced hostility because administrative freedom did not bring political freedom: <strong>increased taxation, censorship, and forced conscription</strong> into French armies outweighed administrative reforms.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Role of Culture &amp; Romanticism</span>
          <p><strong>Answer:</strong> Romanticism (e.g., Johann Gottfried Herder's <em>das Volk</em> and <em>Volksgeist</em>) emphasised folk songs, poetry, and vernacular language over cold reason. In partitioned Poland, Karol Kurpinski used operas and folk dances (polonaise, mazurka) as nationalist symbols, and clergy used Polish language against Russian rule.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Greek War of Independence (1821–1832)</span>
          <p><strong>Answer:</strong> Mobilised European sympathies as the "cradle of European civilisation" (Lord Byron raised funds and fought). The <strong>Treaty of Constantinople (1832)</strong> recognised Greece as an independent nation.</p>
        </div>
      `,
      questions: [
        {
          text: "Who hosted the Congress of Vienna in 1815?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Giuseppe Mazzini" },
            { id: "b", text: "Duke Metternich (Austrian Chancellor)" },
            { id: "c", text: "Otto von Bismarck" },
            { id: "d", text: "Count Cavour" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Austrian Chancellor Duke Metternich hosted the Congress of Vienna (1815) after Napoleon's defeat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What did the crown of oak leaves worn by Germania symbolise?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Willingness to make peace" },
            { id: "b", text: "Heroism" },
            { id: "c", text: "Beginning of a new era" },
            { id: "d", text: "Being freed" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In German allegory symbols, the German oak stands for heroism; olive branch stands for willingness to make peace; broken chains mean being freed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which figures played a direct role in the unification of Italy?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Giuseppe Mazzini (Young Italy)" },
            { id: "b", text: "Chief Minister Cavour" },
            { id: "c", text: "Giuseppe Garibaldi (Red Shirts)" },
            { id: "d", text: "Otto von Bismarck" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Mazzini, Cavour, and Garibaldi unified Italy; Bismarck was the architect of German unification.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The Zollverein customs union formed in 1834 reduced over thirty German currencies to just two and abolished tariff barriers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Prussia initiated the Zollverein in 1834, binding German states economically into a unified market.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who famously remarked, \"When France sneezes, the rest of Europe catches cold\"?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Giuseppe Mazzini" },
            { id: "b", text: "Duke Metternich" },
            { id: "c", text: "Otto von Bismarck" },
            { id: "d", text: "Napoleon Bonaparte" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Austrian Chancellor Duke Metternich made this remark in 1830 when the July Revolution in France sparked nationalist uprisings across Europe (such as in Brussels).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): After Napoleon's defeat in 1815, the Treaty of Vienna restored the Bourbon dynasty to power in France.\nReason (R): The conservative European powers aimed to undo most changes brought about during the Napoleonic wars and restore traditional monarchies.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Guided by conservatism at the 1815 Congress of Vienna, Britain, Russia, Prussia, and Austria restored the Bourbons and created buffer states around France to prevent future expansion.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did the Balkan region become the most explosive source of nationalist tension in Europe after 1871?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It was an uninhabited desert with no Slavic nationalities" },
            { id: "b", text: "Romantic nationalism among Slavic peoples met the disintegrating Ottoman Empire alongside fierce big-power rivalries" },
            { id: "c", text: "The Zollverein banned all Balkan railways" },
            { id: "d", text: "Italy and Spain fought for control of the Rhine river" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "As the Ottoman Empire weakened, Balkan nationalities claimed independence while Russia, Germany, England, and Austro-Hungary competed for influence, eventually igniting World War I.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In France, the female allegory of the nation was christened 'Marianne', featuring the red cap, the tricolour, and the cockade.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Just as Germania became the allegory of the German nation, Marianne personified the French people's nation on public statues, coins, and stamps.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which measures did French revolutionaries introduce in 1789 to forge a sense of collective identity among the French people?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Promoting the ideals of la patrie (the fatherland) and le citoyen (the citizen)" },
            { id: "b", text: "Adopting a new tricolour French flag to replace the royal standard" },
            { id: "c", text: "Establishing a centralised administration with uniform laws and standard weights and measures" },
            { id: "d", text: "Reimposing internal customs duties and feudal privileges across provinces" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "French revolutionaries abolished internal customs duties and regional feudal dues while uniting citizens under la patrie, the tricolour, uniform laws, and common French language.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Nationalism in India",
      description:
        "First World War impact, Satyagraha, Rowlatt Act & Jallianwala Bagh, Non-Cooperation Movement, Civil Disobedience (Salt March), Poona Pact, and Sense of Collective Belonging.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Early Satyagrahas (1915–1919)</h2>
        <p>Mahatma Gandhi returned from South Africa in <strong>January 1915</strong> with the weapon of <strong>Satyagraha</strong> (truth and non-violence). World War I sparked sharp inflation, forced recruitment, and crop failure, uniting Indians against colonial rule.</p>
        <table>
          <thead>
            <tr>
              <th>Year</th>
              <th>Event / Movement</th>
              <th>Key Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1917</strong></td>
              <td>Champaran (Bihar) &amp; Kheda (Gujarat)</td>
              <td>Indigo planters' oppression (Champaran); revenue relaxation after crop failure &amp; plague (Kheda)</td>
            </tr>
            <tr>
              <td><strong>1918</strong></td>
              <td>Ahmedabad Mill Strike</td>
              <td>Cotton mill workers' wages</td>
            </tr>
            <tr>
              <td><strong>1919</strong></td>
              <td>Rowlatt Act &amp; Jallianwala Bagh (13 April)</td>
              <td>2-year detention without trial; General Dyer fired on Baisakhi crowd in Amritsar</td>
            </tr>
            <tr>
              <td><strong>1920–1922</strong></td>
              <td>Non-Cooperation–Khilafat Movement</td>
              <td>Surrender of titles, boycott of schools/courts/foreign cloth; withdrawn after <strong>Chauri Chaura (Feb 1922)</strong> violence</td>
            </tr>
            <tr>
              <td><strong>1930–1934</strong></td>
              <td>Civil Disobedience Movement (Dandi March)</td>
              <td>12 March–6 April 1930 (240 miles, 78 volunteers); breaking Salt Law; Gandhi-Irwin Pact (1931)</td>
            </tr>
            <tr>
              <td><strong>Sept 1932</strong></td>
              <td>Poona Pact</td>
              <td>Gandhi &amp; Dr. B.R. Ambedkar agreed on <strong>reserved seats</strong> (in general electorate) instead of separate electorates for Depressed Classes</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Differing Strands Inside the Movements</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Different Social Groups Interpreted Swaraj</span>
          <ul>
            <li><strong>Awadh Peasants (Baba Ramchandra):</strong> Against <em>talukdars</em>, high rents, and <em>begar</em> (forced unpaid labour); formed Oudh Kisan Sabha (1920).</li>
            <li><strong>Gudem Hills Tribals (Alluri Sitaram Raju):</strong> Guerilla warfare against forest enclosure laws; Raju admired Gandhi's khadi/temperance yet believed India could only be liberated by force.</li>
            <li><strong>Assam Plantation Workers:</strong> Wanted freedom to leave tea gardens under the Inland Emigration Act (1859).</li>
            <li><strong>Civil Disobedience Participants:</strong> Rich peasants (Patidars, Jats) wanted lower revenue; Business classes (FICCI, Purshottamdas Thakurdas, G.D. Birla) wanted protection against imports; Women participated in thousands in salt marches and picketing.</li>
          </ul>
        </div>

        <h2>3. Sense of Collective Belonging &amp; Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Non-Cooperation vs. Civil Disobedience</span>
          <p><strong>Answer:</strong> In Non-Cooperation (1921–22), people refused to cooperate with British institutions (boycott); in Civil Disobedience (1930–34), people went further and actively <strong>broke colonial laws</strong> (such as making salt and refusing forest/chowkidari taxes).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Salt Became a Powerful Unifying Symbol</span>
          <p><strong>Answer:</strong> Salt was consumed by rich and poor alike as an essential food item. The British government monopoly and tax on salt exposed the most oppressive face of colonial rule, uniting every class and community behind Gandhi's 11 demands to Viceroy Irwin.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Cultural Icons Shaping National Identity</span>
          <p><strong>Answer:</strong> Bankim Chandra Chattopadhyay wrote <em>Vande Mataram</em> (in <em>Anandamath</em>); Abanindranath Tagore painted <em>Bharat Mata</em> as a calm ascetic figure; Rabindranath Tagore &amp; Natesa Sastri revived folklore (<em>The Folklore of Southern India</em>); the Swaraj flag (1921) featured a spinning wheel representing self-help.</p>
        </div>
      `,
      questions: [
        {
          text: "Which incident led Mahatma Gandhi to abruptly call off the Non-Cooperation Movement in February 1922?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jallianwala Bagh massacre" },
            { id: "b", text: "Chauri Chaura incident in Gorakhpur" },
            { id: "c", text: "Arrival of Simon Commission" },
            { id: "d", text: "Poona Pact" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "A peaceful demonstration at Chauri Chaura turned violent, burning a police station and killing policemen, prompting Gandhi to halt the movement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Poona Pact of September 1932 was signed between:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mahatma Gandhi and Lord Irwin" },
            { id: "b", text: "Mahatma Gandhi and Dr. B.R. Ambedkar" },
            { id: "c", text: "Jawaharlal Nehru and Muhammad Ali Jinnah" },
            { id: "d", text: "Subhas Chandra Bose and C.R. Das" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Gandhi and Dr. Ambedkar signed the Poona Pact giving Depressed Classes reserved seats in provincial and central legislative councils voted by the general electorate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are accurate about the Salt March (Dandi March) of 1930?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Started from Sabarmati Ashram to coastal town of Dandi." },
            { id: "b", text: "Gandhi walked 240 miles accompanied by 78 trusted volunteers." },
            { id: "c", text: "It marked the beginning of the Civil Disobedience Movement on 6 April 1930." },
            { id: "d", text: "It forced the British to abolish the Rowlatt Act in 1930." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The 24-day march (240 miles, 78 volunteers) from Sabarmati to Dandi launched Civil Disobedience when Gandhi boiled seawater to make salt on 6 April 1930.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Lahore Congress Session of December 1929 under Jawaharlal Nehru formalised the demand for 'Purna Swaraj' (full independence).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The Lahore Congress (Dec 1929) declared Purna Swaraj and designated 26 January 1930 as Independence Day.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who composed the famous song 'Vande Mataram' in the 1870s as a hymn to the motherland, later included in the novel Anandamath?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rabindranath Tagore" },
            { id: "b", text: "Bankim Chandra Chattopadhyay" },
            { id: "c", text: "Abanindranath Tagore" },
            { id: "d", text: "Subramania Bharati" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Bankim Chandra Chattopadhyay wrote 'Vande Mataram' in the 1870s and included it in Anandamath; Abanindranath Tagore later painted the famous image of Bharat Mata.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Rich peasant communities such as the Patidars of Gujarat and the Jats of Uttar Pradesh actively supported the Civil Disobedience Movement in 1930. What was their main grievance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They demanded total abolition of private land ownership" },
            { id: "b", text: "Falling crop prices during the Great Depression made it impossible to pay the government's high land revenue demand" },
            { id: "c", text: "They wanted higher import duties on European silk only" },
            { id: "d", text: "They opposed the Salt March from Sabarmati to Dandi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "As cash incomes collapsed during the Depression, rich peasants could not pay high colonial revenue assessments; for them, Swaraj meant a struggle against high revenues.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How did the tribal movement in the Gudem Hills of Andhra Pradesh under Alluri Sitaram Raju differ from Mahatma Gandhi's strict Non-Cooperation path?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Raju rejected khadi and urged tribals to wear British mill cloth" },
            { id: "b", text: "Though inspired by Gandhi's ideals like wearing khadi and giving up drinking, Raju asserted India could be liberated only by the use of force and led guerrilla raids" },
            { id: "c", text: "Raju supported the British forest closures in Gudem Hills" },
            { id: "d", text: "The movement took place inside Calcutta's jute mills" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In the Gudem Hills, enraged by colonial forest laws and forced begar for road building, rebels under Alluri Sitaram Raju attacked police stations and waged guerrilla warfare.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Mahatma Gandhi organised his first Satyagraha in India at Champaran (Bihar) in 1917 to inspire indigo peasants to struggle against the oppressive plantation system.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Gandhi led Champaran (1917) for indigo farmers, followed by Kheda (1917) for revenue remission and Ahmedabad (1918) for cotton mill workers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which major events took place in the year 1919 during India's freedom movement?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Enactment of the Rowlatt Act allowing two-year detention of political prisoners without trial" },
            { id: "b", text: "The Jallianwala Bagh massacre in Amritsar on 13 April 1919" },
            { id: "c", text: "Formation of the Khilafat Committee in Bombay in March 1919" },
            { id: "d", text: "Signing of the Gandhi-Irwin Pact" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The Rowlatt Act, Jallianwala Bagh massacre, and Bombay Khilafat Committee all occurred in 1919; the Gandhi-Irwin Pact was signed much later in March 1931.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Making of a Global World",
      description:
        "Pre-modern Silk Routes, food travels (Columbian Exchange), conquest/disease, 19th-century global economy, indentured labour, Great Depression, and Bretton Woods institutions.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Pre-Modern Globalisation</h2>
        <p>Globalisation has deep roots. For centuries before 1500 CE, traders, pilgrims, and travellers carried goods, ideas, technologies, and germs across continents.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Silk Routes, Food Travels &amp; Germs</span>
          <ul>
            <li><strong>Silk Routes:</strong> Vibrant pre-modern trade and cultural networks linking Asia with Europe and northern Africa—carrying Chinese silk &amp; pottery, Indian spices &amp; textiles, and European gold/silver, alongside Buddhism, Christianity, and Islam.</li>
            <li><strong>Food Travels:</strong> Spaghetti/noodles travelled from China; potatoes, soya, groundnuts, maize, tomatoes, and chillies reached Europe and Asia from the Americas after Columbus (1492)—the Irish Potato Famine (1845–49) showed Europe's dependence on the humble potato!</li>
            <li><strong>Biological Warfare by Accident:</strong> European conquerors carried <strong>smallpox</strong> germs to America; isolated Native Americans lacked immunity, devastating entire populations before weapons even fired.</li>
          </ul>
        </div>

        <h2>2. The 19th-Century Economy, Depression &amp; Post-War Order</h2>
        <table>
          <thead>
            <tr>
              <th>Theme / Era</th>
              <th>Key Mechanism &amp; Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Three Flows (1815–1914)</strong></td>
              <td>Flow of <strong>Trade</strong> (goods), Flow of <strong>Labour</strong> (migration), Flow of <strong>Capital</strong> (investments)</td>
            </tr>
            <tr>
              <td><strong>Corn Laws &amp; Technology</strong></td>
              <td>Abolition of Britain's Corn Laws flooded UK with cheap food imports; railways, steamships, and <strong>refrigerated ships</strong> made frozen meat affordable in Europe</td>
            </tr>
            <tr>
              <td><strong>Rinderpest (1890s Africa)</strong></td>
              <td>Cattle plague killed 90% of Africa's cattle, destroying livelihoods and forcing Africans into colonial mine/plantation wage labour</td>
            </tr>
            <tr>
              <td><strong>Indentured Labour</strong></td>
              <td>Contracted workers from UP/Bihar/Tamil Nadu sent to Caribbean (Trinidad, Guyana), Mauritius, Fiji; blended cultures into Chutney music &amp; Hosay</td>
            </tr>
            <tr>
              <td><strong>Great Depression (1929–mid 1930s)</strong></td>
              <td>US stock crash &amp; withdrawal of loans collapsed world trade; India's wheat prices fell 50%, yet British kept revenue taxes high—Indian peasant distress</td>
            </tr>
            <tr>
              <td><strong>Bretton Woods (1944)</strong></td>
              <td>Created <strong>IMF</strong> and <strong>World Bank</strong> ("Bretton Woods twins") for post-WWII stability; developing countries later formed <strong>G-77</strong> demanding a New International Economic Order (NIEO)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — What Was the Role of Refrigerated Ships?</span>
          <p><strong>Answer:</strong> Before the 1870s, live animals were shipped from America to Europe, wasting space and losing weight or dying en route. Refrigerated ships enabled animals to be slaughtered in America/Australia/New Zealand and transported as <strong>frozen meat</strong>, slashing prices and improving European workers' diets.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Did MNCs Shift Production to Low-Wage Asian Countries from the 1970s?</span>
          <p><strong>Answer:</strong> Collapse of fixed exchange rates, rising industrial wages in the West, and availability of cheap skilled labour in countries like China and India led MNCs to relocate manufacturing, integrating global supply chains.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Did India Help Finance British Trade Deficits?</span>
          <p><strong>Answer:</strong> Britain ran a trade <em>surplus</em> with India (exporting machine-made cotton while importing Indian raw cotton/opium) and used those surpluses to settle its deficits with other industrialised nations—making India pivotal in the 19th-century multilateral settlement system.</p>
        </div>
      `,
      questions: [
        {
          text: "Which deadly disease wiped out nearly 90% of Africa's cattle population in the 1890s, forcing locals into colonial wage labour?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Smallpox" },
            { id: "b", text: "Rinderpest" },
            { id: "c", text: "Bubonic plague" },
            { id: "d", text: "Spanish flu" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Rinderpest (cattle plague) arrived in Africa with infected cattle imported for Italian soldiers in Eritrea and devastated African livestock.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which two institutions are famously known as the 'Bretton Woods Twins'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "UNESCO and UNICEF" },
            { id: "b", text: "IMF and World Bank (IBRD)" },
            { id: "c", text: "WTO and WHO" },
            { id: "d", text: "G-77 and UNSC" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The International Monetary Fund (IMF) and the International Bank for Reconstruction and Development (World Bank) were established at Bretton Woods in 1944.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which crops originated in the Americas and spread to the Old World only after Columbus's voyages?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Potatoes" },
            { id: "b", text: "Maize" },
            { id: "c", text: "Tomatoes and chillies" },
            { id: "d", text: "Wheat and rice" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Potatoes, maize, tomatoes, chillies, soya, and groundnuts came from the Americas; wheat and rice were Old World staples.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: During the Great Depression (1929-1934), India became an exporter of precious gold, helping Britain's economic recovery.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Falling agricultural prices forced Indian peasants to sell gold jewellery to pay rent/taxes, leading to massive gold exports that aided Britain's recovery.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which pre-modern overland and maritime trade network linked Asia with Europe and northern Africa, carrying Chinese silk, Indian spices/textiles, and European gold and silver?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Trans-Siberian Pipeline" },
            { id: "b", text: "The Silk Routes" },
            { id: "c", text: "Bretton Woods Corridor" },
            { id: "d", text: "Zollverein Customs Line" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The Silk Routes operated from before the Christian Era until the fifteenth century as vibrant networks of trade and cultural/religious exchange (including Buddhism).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): European conquest of the Americas in the sixteenth century was not solely the result of superior military firepower.\nReason (R): Deadly germs such as smallpox carried by European conquerors wiped out vast indigenous American populations who had no immunity after centuries of isolation.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Smallpox proved Europe's deadliest biological weapon in the Americas, devastating communities ahead of Spanish and Portuguese armies.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What were Britain's 'Corn Laws', and why were they abolished in the mid-nineteenth century?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Laws subsidising Indian spice exports; abolished by Indian weavers" },
            { id: "b", text: "Laws restricting cheap grain imports to protect British landlords; scrapped after protests by industrialists and urban dwellers over high food prices" },
            { id: "c", text: "Laws banning potato cultivation in Ireland" },
            { id: "d", text: "Laws creating the IMF and World Bank" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Under pressure from powerful landed groups, Britain restricted corn imports; once abolished, cheaper imported food flowed in, reshaping global agriculture and transport.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In the nineteenth century, hundreds of thousands of Indian and Chinese indentured labourers migrated under contracts to work on plantations, mines, and railway projects worldwide.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Often described as a 'new system of slavery', indentured migration sent workers from eastern UP, Bihar, central India, and Tamil Nadu to the Caribbean, Mauritius, Fiji, and Malaya.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which impacts did the Great Depression (1929-1934) have on colonial India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "India's exports and imports nearly halved between 1928 and 1934" },
            { id: "b", text: "Wheat prices in India plunged by roughly 50%, sinking peasants deeper into debt" },
            { id: "c", text: "The British colonial government refused to reduce land revenue demands" },
            { id: "d", text: "Indian jute growers earned unprecedented record profits throughout 1930-1934" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Global price crashes devastated Indian cultivators (jute and wheat prices collapsed), trade halved, and unyielding colonial taxes forced peasants to sell savings and jewellery.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Age of Industrialisation",
      description:
        "Proto-industrialisation, pace of industrial change in Britain, hand labour vs. steam power, East India Company gomasthas, early Indian factories, and advertisements.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Proto-Industrialisation</h2>
        <p>Industrialisation did not begin abruptly with factories. Long before steam engines, there was large-scale <strong>proto-industrialisation</strong> across Europe—urban merchants advanced money to rural peasant families who spun yarn and wove cloth in their cottages for international markets.</p>

        <h2>2. Hand Labour vs. Steam Power &amp; Indian Textiles</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Key Historical Reality</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Pace of Change in Britain</strong></td>
              <td>Cotton and metals led growth, yet even in the 1840s under 20% of workers were in modern factories; traditional industries kept growing</td>
            </tr>
            <tr>
              <td><strong>Why Victorian Industrialists Preferred Hand Labour</strong></td>
              <td>Abundant cheap seasonal labour; intricate seasonal designs (e.g., 500 varieties of hammers/axes) could not be made by standard machines; upper classes preferred handmade luxury goods</td>
            </tr>
            <tr>
              <td><strong>Spinning Jenny Opposition</strong></td>
              <td>Invented by James Hargreaves (1764); women spinning wool attacked it fearing unemployment</td>
            </tr>
            <tr>
              <td><strong>East India Company &amp; <em>Gomasthas</em></strong></td>
              <td>EIC appointed paid supervisors (<em>gomasthas</em>) to inspect cloth, give advances, and prevent weavers from selling to rivals—often clashing violently with villagers</td>
            </tr>
            <tr>
              <td><strong>Early Indian Entrepreneurs</strong></td>
              <td>Dwarkanath Tagore (Bengal), Dinshaw Petit &amp; Jamsetjee Nusserwanjee Tata (Bombay), Seth Hukumchand (first Indian jute mill, Calcutta 1917), G.D. Birla</td>
            </tr>
            <tr>
              <td><strong>Swadeshi &amp; WWI Boost</strong></td>
              <td>Boycott of foreign cloth + WWI diverted British mills to war supplies, letting Indian mills capture the domestic market</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Two Problems Faced by Indian Weavers in the 1850s–1860s</span>
          <p><strong>Answer:</strong> (1) Export markets collapsed and local markets were flooded with cheap machine-made Manchester cotton imports; (2) During the American Civil War (1861–65), Britain turned to India for raw cotton, driving raw cotton prices sky-high so Indian weavers could no longer afford raw materials.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Role of the Jobber in Early Indian Mills</span>
          <p><strong>Answer:</strong> Industrialists hired a trusted old worker called a <strong>jobber</strong> to recruit workers from his home village, arrange housing, and lend money in crisis—giving the jobber immense power and demanding gifts/money in return.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Advertisements Created New Consumers</span>
          <p><strong>Answer:</strong> Manchester manufacturers put "MADE IN MANCHESTER" labels and images of Indian gods/goddesses (like Krishna or Saraswati) and emperors on cloth bundles to make foreign products appear familiar and trustworthy; later, Indian mills used nationalist Swadeshi symbols on calendars and labels.</p>
        </div>
      `,
      questions: [
        {
          text: "Who were the 'Gomasthas' appointed by the British East India Company?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rural money-lenders in England" },
            { id: "b", text: "Paid servants appointed to supervise weavers, collect supplies, and examine cloth quality" },
            { id: "c", text: "Village recruitment agents in Bombay textile mills" },
            { id: "d", text: "French rival merchants in Surat" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The EIC appointed gomasthas to eliminate independent brokers and enforce exclusive supply contracts with Indian weavers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where was the first cotton mill in India established in 1854?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Calcutta" },
            { id: "b", text: "Bombay" },
            { id: "c", text: "Ahmedabad" },
            { id: "d", text: "Madras" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The first cotton mill in India came up in Bombay in 1854 (started production in 1856).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did many Victorian British industrialists prefer hand labour over expensive machines?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "No shortage of human labour kept wages low." },
            { id: "b", text: "Seasonal industries (gas works, breweries, bookbinding) needed flexible short-term workers." },
            { id: "c", text: "Aristocrats and bourgeoisie preferred intricate handmade goods." },
            { id: "d", text: "Steam engines were banned in London." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Cheap abundant labour, seasonal demand spikes, and elite preference for bespoke designs made hand labour attractive over costly machines.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: During the First World War, Indian industrial production surged because Manchester imports declined sharply.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "With British mills busy producing war supplies, Indian factories supplied jute bags, army uniforms, tents, and the home market.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who invented the Spinning Jenny in 1764, dramatically speeding up the spinning process and reducing labour demand?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Richard Arkwright" },
            { id: "b", text: "James Hargreaves" },
            { id: "c", text: "James Watt" },
            { id: "d", text: "Matthew Boulton" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "James Hargreaves devised the Spinning Jenny in 1764, enabling a single worker to turn a whole set of spindles simultaneously.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Why did women wool-spinners in late eighteenth-century Britain attack the newly introduced Spinning Jenny machines?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The machines produced only iron nails instead of yarn" },
            { id: "b", text: "A single machine replaced several hand-spinners, threatening their livelihood and causing fear of unemployment" },
            { id: "c", text: "They preferred steam engines over hand-cranked wheels" },
            { id: "d", text: "Parliament ordered workers to smash all cotton mills" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because one Spinning Jenny turned multiple spindles at once, women dependent on hand-spinning feared losing employment and resisted the new technology.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the term 'Proto-industrialisation' refer to in European economic history?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Automated robotics inside 21st-century factories" },
            { id: "b", text: "Large-scale industrial production for an international market NOT based on factories, organised by town merchants employing rural peasant families" },
            { id: "c", text: "Prohibition of all textile exports from Britain" },
            { id: "d", text: "Coal mining inside London city limits" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Even before factories dotted the landscape, town merchants unable to expand inside urban guild monopolies advanced money to countryside peasants to produce goods for international markets.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Early Indian entrepreneurs like Dwarkanath Tagore, Dinshaw Petit, and Jamsetjee Nusserwanjee Tata accumulated initial capital partly through trade with China and raw cotton exports.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Many pioneering Indian industrialists began as junior players in the British-China trade (opium, tea, cotton) before investing their profits in Indian mills and factories.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which marketing strategies did manufacturers use to advertise and sell cloth in late nineteenth-century India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Printing 'Made in Manchester' labels to signal quality and trust" },
            { id: "b", text: "Featuring images of Indian gods and goddesses on labels to give divine approval and familiarity" },
            { id: "c", text: "Distributing annual printed calendars carrying product illustrations and Swadeshi messages" },
            { id: "d", text: "Banning all newspapers and printed images across Indian cities" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "British and Indian manufacturers alike leveraged 'Made in Manchester' stamps, religious/royal imagery on cloth labels, and illustrated calendars to persuade even non-literate buyers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Print Culture and the Modern World",
      description:
        "East Asian woodblock printing, Gutenberg's press, Protestant Reformation & print mania, reading public, print in India, women/caste voices, and Vernacular Press Act (1878).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; From Woodblocks to Gutenberg</h2>
        <p>Print began in East Asia (China, Japan, Korea) using hand-carved <strong>woodblocks</strong> (c. 594 CE). The oldest Japanese printed book is the Buddhist <strong><em>Diamond Sutra</em> (868 CE)</strong>. Marco Polo brought woodblock printing to Italy in 1295, and in <strong>1448</strong> Johann Gutenberg of Strasbourg perfected the <strong>mechanical movable-type printing press</strong> (first major book: the <em>Bible</em>).</p>

        <h2>2. Impact of Print Revolution in Europe &amp; India</h2>
        <table>
          <thead>
            <tr>
              <th>Region / Theme</th>
              <th>Key Milestones &amp; Voices</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Religious Debate (Europe)</strong></td>
              <td>Martin Luther's <em>Ninety-Five Theses</em> (1517) sparked the Protestant Reformation ("Printing is the ultimate gift of God"); Catholic Church responded with the <em>Index of Prohibited Books</em> (1558)</td>
            </tr>
            <tr>
              <td><strong>Reading Mania &amp; French Revolution</strong></td>
              <td>Cheap <em>chapbooks</em> (England) &amp; <em>Bibliothèque Bleue</em> (France); Enlightenment writings of Voltaire &amp; Rousseau spread critical thinking</td>
            </tr>
            <tr>
              <td><strong>Early Print in India</strong></td>
              <td>Goa (mid-16th century, Portuguese missionaries); James Augustus Hickey's <em>Bengal Gazette</em> (1780) — first weekly English newspaper; Gangadhar Bhattacharya's Indian-owned <em>Bengal Gazette</em></td>
            </tr>
            <tr>
              <td><strong>Social &amp; Religious Reform</strong></td>
              <td>Rammohun Roy's <em>Sambad Kaumudi</em> (1821); Deoband Seminary fatwas; Naval Kishore Press (Lucknow) printed vernacular epics</td>
            </tr>
            <tr>
              <td><strong>Women &amp; Caste Reformers</strong></td>
              <td><strong>Rashsundari Debi</strong> (<em>Amar Jiban</em>, 1876—first full Bengali autobiography); <strong>Tarabai Shinde</strong> &amp; <strong>Pandita Ramabai</strong>; <strong>Jyotiba Phule</strong> (<em>Gulamgiri</em>, 1871); B.R. Ambedkar &amp; Periyar</td>
            </tr>
            <tr>
              <td><strong>Censorship</strong></td>
              <td><strong>Vernacular Press Act (1878)</strong> (modelled on Irish Press Laws) allowed British government to censor and seize printing machinery of nationalist vernacular papers</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did Some People Fear Print?</span>
          <p><strong>Answer:</strong> Monarchs, Church authorities, and conservative parents feared that uncontrolled print would spread rebellious, irreligious, or "corrupting" ideas—for instance, Menocchio (Italian miller) was executed by the Inquisition for reinterpreting the Bible.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Print and the Poor in 19th-Century India</span>
          <p><strong>Answer:</strong> Cheap small books were sold at crossroads in Madras towns; public libraries opened in cities and prosperous villages; Kanpur millworker <strong>Kashibaba</strong> wrote <em>Chhote Aur Bade Ka Sawal</em> (1938) linking caste and class exploitation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Vernacular Press Act (1878)</span>
          <p><strong>Answer:</strong> Enacted after the 1857 revolt as vernacular newspapers grew assertively nationalist. It empowered the colonial government to warn editors and confiscate presses if seditious reports were published; yet nationalist papers like <em>Amrita Bazar Patrika</em> turned overnight into English editions to evade it, and Tilak's <em>Kesari</em> inspired protests.</p>
        </div>
      `,
      questions: [
        {
          text: "Who wrote 'Amar Jiban' (1876), the first full-length autobiography published in Bengali?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tarabai Shinde" },
            { id: "b", text: "Rashsundari Debi" },
            { id: "c", text: "Pandita Ramabai" },
            { id: "d", text: "Begum Rokeya Sakhawat Hossein" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Rashsundari Debi, an orthodox Bengali housewife, secretly learned to read in her kitchen and published Amar Jiban in 1876.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which book was written by Jyotiba Phule in 1871 about the injustices of the caste system?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sambad Kaumudi" },
            { id: "b", text: "Gulamgiri" },
            { id: "c", text: "Chhote Aur Bade Ka Sawal" },
            { id: "d", text: "Istri Dharm Vichar" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Jyotiba Phule wrote Gulamgiri ('Slavery') in 1871 and dedicated it to Americans who fought to abolish slavery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true regarding the Vernacular Press Act of 1878?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It was modelled on the Irish Press Laws." },
            { id: "b", text: "It gave the British government extensive rights to censor reports in vernacular newspapers." },
            { id: "c", text: "Non-compliance could lead to seizure of the printing press and machinery." },
            { id: "d", text: "It applied exclusively to English-language newspapers." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The 1878 Act targeted vernacular (Indian-language) newspapers, not English newspapers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The oldest Japanese printed book, the Buddhist 'Diamond Sutra' (868 CE), contains six sheets of text and woodcut illustrations.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The Diamond Sutra, printed in 868 CE, is the oldest extant Japanese woodblock-printed book.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who developed the first known printing press with movable metal type in Strasbourg, Germany, during the 1430s–1448?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Marco Polo" },
            { id: "b", text: "Johann Gutenberg" },
            { id: "c", text: "Martin Luther" },
            { id: "d", text: "Erasmus" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Drawing on his knowledge of olive presses, goldsmithing, and lead moulds, Johann Gutenberg perfected the movable-type printing press by 1448 and printed the Bible.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Religious reformer Martin Luther praised print as \"the ultimate gift of God and the greatest one.\"\nReason (R): Print enabled Luther's Ninety-Five Theses to be reproduced and debated rapidly across Europe, sparking the Protestant Reformation.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Luther's German New Testament sold thousands of copies within weeks, proving how print turned theological criticism into a mass European movement.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did the Roman Catholic Church begin maintaining an 'Index of Prohibited Books' from 1558?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To promote cheap romantic novels across Italy" },
            { id: "b", text: "To curb heretical ideas and individual religious interpretations spreading via popular print (as seen in the case of Menocchio)" },
            { id: "c", text: "To encourage woodblock printing in China" },
            { id: "d", text: "To abolish Latin altogether" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Fearing rebellious and irreligious questioning fuelled by widely circulating books, the Church imposed strict controls on publishers and listed banned works from 1558.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In late eighteenth- and nineteenth-century Japan, illustrated woodblock prints depicting an elegant urban culture called 'ukiyo' (pictures of the floating world) flourished in Edo (Tokyo).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Kitagawa Utamaro and others contributed famously to ukiyo prints in Edo, influencing even European artists like Manet, Monet, and Van Gogh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately trace the early history of print in East Asia and India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hand-printing began in China from AD 594 onwards by rubbing paper against inked woodblocks" },
            { id: "b", text: "The printing press first arrived in Goa (India) with Portuguese missionaries in the mid-sixteenth century" },
            { id: "c", text: "James Augustus Hickey began editing the Bengal Gazette, a weekly English newspaper, in 1780" },
            { id: "d", text: "No books were printed anywhere in Asia prior to 1850" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "China pioneered woodblock print in AD 594, Portuguese Jesuits brought the press to Goa in the 1550s, and Hickey launched the Bengal Gazette in 1780.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};

export const CLASS10_GEOGRAPHY: SeedSubjectSpec = {
  name: "Social Science — Geography",
  description:
    "Contemporary India – II (NCERT Class 10 Geography) — Resources & Soils, Forests & Wildlife, Water Resources, Agriculture, Minerals & Energy, Manufacturing Industries, and Lifelines of National Economy.",
  books: [
    {
      title: "Class 10 Geography — Soils, Crops, Minerals & Map Master Guide",
      author: "EduPulse Social Science Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "Complete reference covering India's 6 major soils, biodiversity conservation, multipurpose dams, Kharif/Rabi/Zaid crops, iron/coal/nuclear belts, industrial locations, and ports/airports.",
      fileName: "class10-geography-board-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Ch. 1 - 4: Resources, Forests, Water & Agriculture",
          lines: [
            "Soils: Alluvial (Khadar/Bangar), Black/Regur (cotton), Red & Yellow, Laterite (tea/coffee/cashew), Arid, Forest.",
            "Wildlife Act 1972; Project Tiger 1973; Sacred Groves; Joint Forest Management (JFM).",
            "Dams: Bhakra Nangal, Hirakud, Sardar Sarovar, Tehri, Salal, Rana Pratap Sagar, Nagarjuna Sagar, Tungabhadra.",
            "Crops: Kharif (Rice, Maize, Cotton, Jute), Rabi (Wheat, Barley, Peas, Gram, Mustard), Zaid (Watermelon, Cucumber).",
          ],
        },
        {
          heading: "Ch. 5 - 7: Minerals, Industries & Lifelines",
          lines: [
            "Iron ore belts: Odisha-Jharkhand, Durg-Bastar-Chandrapur, Ballari-Chitradurga, Maharashtra-Goa.",
            "Coal: Gondwana (200M yrs) & Tertiary (55M yrs). Nuclear plants: Narora, Kakrapara, Tarapur, Kalpakkam.",
            "Industries: Cotton textiles, Jute (Hugli basin), Iron & Steel (Chotanagpur plateau), IT (Bengaluru).",
            "Golden Quadrilateral, Major Sea Ports (Kandla, Mumbai, Marmagao, New Mangalore, Kochi, Tuticorin, Chennai, Visakhapatnam, Paradip, Haldia).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 Geography — Complete Board Revision Exam",
      description:
        "Full-syllabus Geography test covering soils, conservation, water, agriculture, minerals, industries, and transport lifelines.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
    },
  ],
  chapters: [
    {
      title: "Resources and Development",
      description:
        "Resource planning, Agenda 21 (Rio 1992), land degradation & conservation, and classification of India's six major soil types.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Sustainable Resource Planning</h2>
        <p>Resources are not free gifts of nature—they are a function of human activities transforming materials through technology and institutions. The <strong>1992 Rio Earth Summit</strong> adopted <strong>Agenda 21</strong> for sustainable development (meeting present needs without compromising future generations). India uses a 3-step resource planning process: (1) Inventory &amp; mapping, (2) Planning structure with technology/institutions, and (3) Matching resource plans with national development goals.</p>

        <h2>2. Major Soil Types of India</h2>
        <table>
          <thead>
            <tr>
              <th>Soil Type</th>
              <th>Key Regions</th>
              <th>Nutrients, Texture &amp; Main Crops</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Alluvial Soil</strong></td>
              <td>Northern Plains, Eastern coastal deltas</td>
              <td>Rich in potash, phosphoric acid, lime; <strong>Bangar</strong> (old, <em>kankar</em> nodules) vs. <strong>Khadar</strong> (new, more fertile); Paddy, wheat, sugarcane</td>
            </tr>
            <tr>
              <td><strong>Black (Regur) Soil</strong></td>
              <td>Deccan Trap (Maharashtra, MP, Gujarat)</td>
              <td>Clayey, retains moisture, develops deep cracks when dry; rich in CaCO<sub>3</sub>, Mg, potash; poor in phosphoric content; ideal for <strong>Cotton</strong></td>
            </tr>
            <tr>
              <td><strong>Red &amp; Yellow Soil</strong></td>
              <td>Eastern/Southern Deccan, Odisha, Chhattisgarh</td>
              <td>Reddish due to diffusion of <strong>iron</strong> in crystalline/metamorphic rocks; yellow when hydrated</td>
            </tr>
            <tr>
              <td><strong>Laterite Soil</strong></td>
              <td>High rainfall/temp zones (Kerala, Karnataka, Assam)</td>
              <td>Intense leaching; low humus unless forested; great for <strong>tea, coffee, cashew nut</strong></td>
            </tr>
            <tr>
              <td><strong>Arid Soil</strong></td>
              <td>Western Rajasthan</td>
              <td>Sandy, saline, high evaporation, <em>kankar</em> layer restricts infiltration</td>
            </tr>
            <tr>
              <td><strong>Forest / Mountain Soil</strong></td>
              <td>Himalayan valleys &amp; slopes</td>
              <td>Loamy/silty in valley sides, coarse on upper slopes; acidic with low humus in snow areas</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Land Degradation &amp; Soil Conservation — Solved Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Causes of Land Degradation Across States</span>
          <p><strong>Answer:</strong> Mining/quarrying leaves deep scars in <strong>Jharkhand, Chhattisgarh, MP, Odisha</strong>; overgrazing degrades <strong>Gujarat, Rajasthan, MP, Maharashtra</strong>; and over-irrigation (waterlogging &amp; salinity) degrades <strong>Punjab, Haryana, Western UP</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Methods of Soil Conservation</span>
          <p><strong>Answer:</strong> <strong>Contour ploughing</strong> (along slope lines), <strong>Terrace cultivation</strong> (Western/Central Himalayas), <strong>Strip cropping</strong> (strips of grass break wind force), and <strong>Shelter belts</strong> (rows of trees stabilising sand dunes in desert regions).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Gullies &amp; Bad Land</span>
          <p><strong>Answer:</strong> Running water cuts deep channels through clayey soil creating <strong>gullies</strong>, turning land unfit for cultivation (<strong>bad land</strong>), notably called <em>ravines</em> in the <strong>Chambal basin</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which soil is also known as 'Regur soil' and is ideal for growing cotton?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alluvial soil" },
            { id: "b", text: "Black soil" },
            { id: "c", text: "Laterite soil" },
            { id: "d", text: "Arid soil" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Black (Regur) soil retains moisture and covers the Deccan trap, making it ideal for cotton.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which states has over-irrigation been the primary cause of land degradation through waterlogging and soil salinity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jharkhand and Odisha" },
            { id: "b", text: "Punjab, Haryana, and Western Uttar Pradesh" },
            { id: "c", text: "Gujarat and Rajasthan" },
            { id: "d", text: "Kerala and Tamil Nadu" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Excessive canal/tubewell irrigation in Punjab, Haryana, and Western UP increases soil salinity and alkalinity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which soil conservation methods are specifically effective against wind and water erosion?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Contour ploughing" },
            { id: "b", text: "Terrace farming on hill slopes" },
            { id: "c", text: "Shelter belts of trees in arid zones" },
            { id: "d", text: "Deep open-cast mining" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Contour ploughing, terrace cultivation, and shelter belts reduce water runoff and wind erosion; mining causes land degradation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Khadar (new alluvial soil) has finer particles and is more fertile than Bangar (old alluvial soil).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Khadar is renewed annually by river floods and contains finer, more fertile silt than Bangar.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where was the first International Earth Summit held in June 1992, where over 100 heads of states adopted Agenda 21 for sustainable development?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kyoto, Japan" },
            { id: "b", text: "Rio de Janeiro, Brazil" },
            { id: "c", text: "Stockholm, Sweden" },
            { id: "d", text: "Geneva, Switzerland" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The United Nations Conference on Environment and Development (UNCED) — the first Earth Summit — met in Rio de Janeiro in June 1992 and endorsed Agenda 21.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: A soil type develops on crystalline igneous rocks in areas of low rainfall in the eastern and southern parts of the Deccan Plateau, appearing reddish due to diffusion of iron and yellow when hydrated. Identify this soil.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Black (Regur) Soil" },
            { id: "b", text: "Red and Yellow Soils" },
            { id: "c", text: "Arid Soil" },
            { id: "d", text: "Alluvial Soil" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Red and Yellow soils form over crystalline igneous rocks in low-rainfall Deccan zones (Odisha, Chhattisgarh, Piedmont of Western Ghats) and owe their red tint to iron diffusion.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is Laterite soil generally low in humus yet highly suitable for cultivating tea, coffee, and cashew nuts in southern Indian states?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because it forms in sub-zero tundra glaciers" },
            { id: "b", text: "Intense leaching in tropical heavy-rain regions washes away nutrients, but with soil conservation techniques and manures in hilly Kerala, Karnataka, and Tamil Nadu it supports tea, coffee, and red laterite cashew crops" },
            { id: "c", text: "Because it is composed purely of desert sand dunes" },
            { id: "d", text: "Because it retains standing floodwater year-round like deltaic marshes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Laterite soil develops under tropical/subtropical alternating wet and dry seasons via intense leaching; well-managed hill slopes yield excellent tea, coffee, and cashew.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: According to the National Forest Policy (1952), at least 33% of India's geographical area is desired to be under forest cover for ecological balance.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The 33% forest-cover benchmark is essential for maintaining ecological stability and supporting forest-dependent livelihoods.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which human activities have caused severe land degradation in specific Indian states?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Deforestation due to mining and abandoned quarries in Jharkhand, Chhattisgarh, Madhya Pradesh, and Odisha" },
            { id: "b", text: "Overgrazing in Gujarat, Rajasthan, Madhya Pradesh, and Maharashtra" },
            { id: "c", text: "Over-irrigation causing waterlogging and salinity in Punjab, Haryana, and western UP" },
            { id: "d", text: "Planting shelter belts of trees to stabilise sand dunes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Mining scars, overgrazing, and over-irrigation degrade land across those states, whereas planting shelter belts is a soil conservation measure.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Forest and Wildlife Resources",
      description:
        "Biodiversity conservation, Indian Wildlife (Protection) Act 1972, Project Tiger, Reserved/Protected/Unclassed forests, and community-led conservation (Chipko, Beej Bachao, JFM).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Legislative Conservation</h2>
        <p>Forests are primary producers supporting complex ecological webs. To arrest rapid wildlife decline, India enacted the <strong>Indian Wildlife (Protection) Act in 1972</strong> (banning hunting, protecting habitats, restricting wildlife trade) and launched <strong>Project Tiger in 1973</strong> across reserves like Corbett (Uttarakhand), Sundarbans (WB), Bandhavgarh (MP), Sariska (Rajasthan), Manas (Assam), and Periyar (Kerala).</p>

        <h2>2. Classification of Forests &amp; Community Conservation</h2>
        <table>
          <thead>
            <tr>
              <th>Forest Category</th>
              <th>Ownership &amp; Protection Level</th>
              <th>Key Regions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Reserved Forests</strong></td>
              <td>More than half of total forest land; highest protection</td>
              <td>J&amp;K, Andhra Pradesh, Uttarakhand, Kerala, TN, WB, Maharashtra</td>
            </tr>
            <tr>
              <td><strong>Protected Forests</strong></td>
              <td>Nearly one-third of forest area; protected from further depletion</td>
              <td>Bihar, Haryana, Punjab, Himachal Pradesh, Odisha, Rajasthan</td>
            </tr>
            <tr>
              <td><strong>Unclassed Forests</strong></td>
              <td>Owned by government, private individuals, and communities</td>
              <td>All North-Eastern states and parts of Gujarat</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Community-Led Conservation &amp; Sacred Groves</span>
          <ul>
            <li><strong>Sariska Tiger Reserve (Rajasthan):</strong> Villagers fought mining by citing the Wildlife Protection Act.</li>
            <li><strong>Bhairodev Dakav 'Sonchuri':</strong> Alwar villagers declared 1,200 hectares of forest off-limits to hunting with self-made rules.</li>
            <li><strong>Chipko Movement &amp; Beej Bachao Andolan (Tehri) / Navdanya:</strong> Successfully resisted deforestation and promoted chemical-free diversified crops.</li>
            <li><strong>Joint Forest Management (JFM, Odisha 1988):</strong> Local village institutions protect degraded forest land and share non-timber produce and timber harvest revenues.</li>
            <li><strong>Sacred Groves:</strong> Mundas and Santhals worship Mahua and Kadamba; Odisha/Bihar tribals worship Tamarind &amp; Mango during weddings; Bishnois protect blackbuck, nilgai, and peacocks.</li>
          </ul>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Do We Need to Conserve Forests and Wildlife?</span>
          <p><strong>Answer:</strong> Conservation preserves ecological diversity, our life-support systems (air, water, soil), and genetic diversity of plants/animals for agriculture and fisheries.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — What Are Permanent Forest Estates?</span>
          <p><strong>Answer:</strong> Reserved and Protected forests together are called <em>permanent forest estates</em> maintained for producing timber, other forest produce, and protective cover. <strong>Madhya Pradesh</strong> has the largest area under permanent forests (about 75% of its total forest area).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Role of Joint Forest Management (JFM)</span>
          <p><strong>Answer:</strong> Launched formally in 1988 by Odisha, JFM proves that local communities must be central partners in restoring degraded forests: villagers get intermediate benefits like non-timber forest produce and a share in timber harvested through successful protection.</p>
        </div>
      `,
      questions: [
        {
          text: "In which year was the Indian Wildlife (Protection) Act implemented?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1952" },
            { id: "b", text: "1972" },
            { id: "c", text: "1973" },
            { id: "d", text: "1988" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The Indian Wildlife (Protection) Act was implemented in 1972; Project Tiger followed in 1973.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which state has the largest area under permanent forests (Reserved + Protected), constituting about 75% of its total forest area?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kerala" },
            { id: "b", text: "Madhya Pradesh" },
            { id: "c", text: "Odisha" },
            { id: "d", text: "Assam" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Madhya Pradesh holds the largest area under permanent forests in India.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which community-led initiatives successfully contributed to forest and biodiversity conservation in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Chipko Movement in the Himalayas" },
            { id: "b", text: "Beej Bachao Andolan in Tehri" },
            { id: "c", text: "Joint Forest Management (JFM) starting in Odisha" },
            { id: "d", text: "Bhairodev Dakav 'Sonchuri' in Alwar" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "All four are landmark NCERT examples of people-led conservation across India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Reserved and Protected forests are together referred to as permanent forest estates.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Reserved and protected forests constitute India's permanent forest estates.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which year was 'Project Tiger' launched in India as one of the world's most well-publicised wildlife campaigns to save endangered tigers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1965" },
            { id: "b", text: "1973" },
            { id: "c", text: "1986" },
            { id: "d", text: "1992" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Following the Wildlife (Protection) Act of 1972, Project Tiger was launched in 1973 to reverse the steep decline in India's tiger population.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: In the Sariska Tiger Reserve (Rajasthan), local villagers fought against destructive mining operations by:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Citing the Wildlife Protection Act (1972) to legally oppose mining" },
            { id: "b", text: "Clearing all forest trees to build highways" },
            { id: "c", text: "Exporting marble to Europe" },
            { id: "d", text: "Inviting commercial poachers into the reserve" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Villagers in Sariska invoked the Wildlife Protection Act to stop mining, demonstrating community-led conservation alongside initiatives like Alwar's Bhairodev Dakav 'Sonchuri'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do 'Unclassed Forests' differ from 'Reserved' and 'Protected' forests in India's forest classification?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Unclassed forests are found only in snow-covered Antarctica" },
            { id: "b", text: "Reserved and Protected forests are permanent forest estates, whereas Unclassed forests are other forests and wastelands owned by government and private individuals or communities" },
            { id: "c", text: "Unclassed forests enjoy stricter zero-entry bans than Reserved forests" },
            { id: "d", text: "Reserved forests belong solely to private corporations" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "All North-Eastern states and parts of Gujarat have a very high percentage of Unclassed forests managed largely by local communities, unlike Reserved/Protected permanent estates.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: The 'Beej Bachao Andolan' in Tehri and 'Navdanya' proved that adequate levels of diversified crop production are possible without synthetic chemicals.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Farmers and citizen groups in Tehri and Navdanya conserved traditional seed biodiversity and demonstrated economically viable ecological farming.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs of Indian National Parks / Tiger Reserves and their states are correctly matched?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Corbett National Park — Uttarakhand" },
            { id: "b", text: "Sunderbans National Park — West Bengal" },
            { id: "c", text: "Bandhavgarh National Park — Madhya Pradesh" },
            { id: "d", text: "Periyar Tiger Reserve — Assam" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Corbett (Uttarakhand), Sunderbans (West Bengal), and Bandhavgarh (Madhya Pradesh) are correctly matched; Periyar Tiger Reserve is in Kerala (Manas and Kaziranga are in Assam).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Water Resources",
      description:
        "Water scarcity causes, multi-purpose river valley projects (dams) pros & cons, Jal Jeevan Mission, and traditional rainwater harvesting systems across India.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Water Scarcity</h2>
        <p>Although three-fourths of Earth is water, freshwater is scarce due to <strong>over-exploitation, excessive agricultural groundwater pumping, industrialisation, urbanisation, and pollution</strong>. The <strong>Jal Jeevan Mission (JJM)</strong> aims to provide 55 litres per capita daily of potable piped water to every rural household.</p>

        <h2>2. Multi-Purpose River Projects ("Temples of Modern India")</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Pros &amp; Criticisms of Large Dams (e.g., Bhakra Nangal, Hirakud, Sardar Sarovar)</span>
          <ul>
            <li><strong>Advantages:</strong> Irrigation, hydroelectricity, domestic/industrial water supply, flood control, recreation, inland navigation, and fish breeding.</li>
            <li><strong>Disadvantages / Ecological Opposition:</strong> Regulating river flow causes excessive sedimentation in reservoirs, poorer natural silt fertilisation downstream, aquatic habitat fragmentation (blocking fish migration), submergence of forests/soils, displacement of communities (Narmada Bachao Andolan, Tehri Dam Andolan), and inter-state water disputes (e.g., Krishna–Godavari).</li>
          </ul>
        </div>

        <h2>3. Traditional Rainwater Harvesting Systems of India</h2>
        <table>
          <thead>
            <tr>
              <th>Region</th>
              <th>Traditional System</th>
              <th>How It Works</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Western Himalayas</td>
              <td><strong>Guls or Kuls</strong></td>
              <td>Diversion channels built for hill agriculture</td>
            </tr>
            <tr>
              <td>Semi-arid Rajasthan (Bikaner, Phalodi, Barmer)</td>
              <td><strong>Tankas</strong> (underground tanks)</td>
              <td>Connected to sloping roofs via pipes; first rain washes roof, subsequent rain stored as pure <em>palar pani</em></td>
            </tr>
            <tr>
              <td>Jaisalmer &amp; Arid Rajasthan</td>
              <td><strong>Khadins &amp; Johads</strong></td>
              <td>Agricultural fields converted into rain-fed storage structures moistening the soil</td>
            </tr>
            <tr>
              <td>Bengal Flood Plains</td>
              <td><strong>Inundation Channels</strong></td>
              <td>Floodwater channelled across fields for irrigation</td>
            </tr>
            <tr>
              <td>Meghalaya (Shillong / Khasi-Jaintia hills)</td>
              <td><strong>Bamboo Drip Irrigation</strong></td>
              <td>200-year-old bamboo pipe network carrying stream/spring water 18–20 L/min down to plant roots at 20–80 drops/min</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Tamil Nadu</strong> is the first Indian state to make <strong>rooftop rainwater harvesting compulsory</strong> for all houses across the state! Gendathur village (Mysuru, Karnataka) harvests ~1,00,000 litres annually across ~200 households.</p>

        <h2>4. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Did Dams Sometimes Trigger Floods Instead of Controlling Them?</span>
          <p><strong>Answer:</strong> Heavy sedimentation reduces reservoir capacity, forcing authorities to release sudden surges of water during intense monsoons—devastating downstream plains (as seen in Maharashtra and Gujarat in 2006) and causing extensive soil erosion.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Atal Bhujal Yojana &amp; Pradhan Mantri Krishi Sinchayee Yojana</span>
          <p><strong>Answer:</strong> PMKSY promotes <em>Har Khet Ko Pani</em> and <em>Per Drop More Crop</em> (micro-irrigation like drip/sprinklers), while Atal Bhujal Yojana improves community-led groundwater conservation in water-stressed blocks across 7 states.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — What Is 'Palar Pani'?</span>
          <p><strong>Answer:</strong> Rainwater stored in underground <em>tankas</em> in arid Rajasthan is called <strong>palar pani</strong> and is prized as the purest form of natural drinking water.</p>
        </div>
      `,
      questions: [
        {
          text: "Which Indian state was the first to make rooftop rainwater harvesting structures compulsory for all houses across the state?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rajasthan" },
            { id: "b", text: "Karnataka" },
            { id: "c", text: "Tamil Nadu" },
            { id: "d", text: "Meghalaya" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Tamil Nadu is the first state in India to mandate rooftop rainwater harvesting for every building.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On which river is the Hirakud Dam (major multipurpose project in Odisha) built?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Satluj" },
            { id: "b", text: "Mahanadi" },
            { id: "c", text: "Narmada" },
            { id: "d", text: "Krishna" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Hirakud Dam is constructed across the Mahanadi river in Odisha.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs of traditional water-harvesting systems and their regions are correctly matched?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Guls / Kuls — Western Himalayas" },
            { id: "b", text: "Khadins / Johads — Rajasthan" },
            { id: "c", text: "Bamboo Drip Irrigation — Meghalaya" },
            { id: "d", text: "Inundation channels — Thar Desert" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Inundation channels belong to the flood plains of Bengal, not the Thar Desert.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Rooftop rainwater harvesting has declined in western Rajasthan largely due to the availability of perennial water from the Indira Gandhi Canal.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Perennial water from the Indira Gandhi Canal reduced reliance on tankas in parts of western Rajasthan, though some households still keep them for taste.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who famously proclaimed multipurpose river-valley dams as the \"temples of modern India\"?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mahatma Gandhi" },
            { id: "b", text: "Jawaharlal Nehru" },
            { id: "c", text: "Sardar Vallabhbhai Patel" },
            { id: "d", text: "Dr. B.R. Ambedkar" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Jawaharlal Nehru called dams the 'temples of modern India' because they were expected to integrate agricultural/village development with rapid industrialisation and urban growth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: In the flood plains of Bengal, how did traditional farmers harness seasonal river floods to irrigate their agricultural fields?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By building underground desert qanats" },
            { id: "b", text: "By developing inundation channels to divert floodwater onto fields" },
            { id: "c", text: "By using bamboo drip pipes from mountain glaciers" },
            { id: "d", text: "By desalinating Bay of Bengal seawater" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In the Bengal flood plains, farmers built inundation channels that automatically fed nutrient-rich river overflow onto crop fields during floods.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why have large multipurpose dams (such as those opposed by the Narmada Bachao Andolan and Tehri Dam Andolan) drawn strong environmental and social criticism?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They eliminate hydroelectricity generation completely" },
            { id: "b", text: "They submerge forests and fertile soil, displace local communities without adequate rehabilitation, fragment rivers harming aquatic life, and can aggravate floods via reservoir sedimentation" },
            { id: "c", text: "They convert freshwater rivers into saltwater oceans" },
            { id: "d", text: "They stop all monsoon rainfall across India" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "While dams provide irrigation and power, huge reservoirs submerge habitats, displace tribal and peasant populations, trap natural silt, and disrupt river ecosystems.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In Meghalaya, a 200-year-old system of tapping stream and spring water using bamboo pipes is widely practised to irrigate black pepper and betel leaf crops.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bamboo drip irrigation efficiently delivers 18–20 litres per minute from hilltop springs down steep slopes to 20–80 drops per minute right at the plant roots.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe traditional rainwater harvesting in arid and semi-arid Rajasthan?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Underground tanks called 'tankas' stored pure drinking water ('palar pani') in Bikaner, Phalodi, and Barmer" },
            { id: "b", text: "Agricultural fields in Jaisalmer were converted into rain-fed storage structures called 'Khadins'" },
            { id: "c", text: "'Johads' are traditional earthen water-conservation structures in other parts of Rajasthan" },
            { id: "d", text: "'Kuls' are coastal tidal barrages built along Kerala's backwaters" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Tankas, Khadins, and Johads are classic Rajasthan rainwater systems; guls or kuls are diversion channels built in the Western Himalayas for hill agriculture.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Agriculture",
      description:
        "Types of farming (primitive subsistence, intensive, commercial), three cropping seasons (Rabi, Kharif, Zaid), major food and non-food crops, and Bhoodan–Gramdan & institutional reforms.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Farming Systems</h2>
        <p>India's agriculture ranges from <strong>Primitive Subsistence</strong> (slash-and-burn: <em>Jhumming</em> in NE India, <em>Bewar/Dahiya</em> in MP, <em>Podu</em> in AP, <em>Kumari</em> in Western Ghats) to <strong>Intensive Subsistence</strong> (high population pressure, small fragmented holdings) and <strong>Commercial Farming</strong> (HYV seeds, chemical inputs, and single-crop <strong>Plantations</strong> like tea, coffee, rubber, sugarcane, banana).</p>

        <h2>2. Three Cropping Seasons &amp; Major Crops Table</h2>
        <table>
          <thead>
            <tr>
              <th>Season</th>
              <th>Sowing &amp; Harvesting</th>
              <th>Major Crops</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rabi</strong></td>
              <td>Sown Oct–Dec (winter); Harvested Apr–Jun (summer)</td>
              <td>Wheat, barley, peas, gram, mustard (aided by winter western disturbances)</td>
            </tr>
            <tr>
              <td><strong>Kharif</strong></td>
              <td>Sown with onset of monsoon (Jun–Jul); Harvested Sep–Oct</td>
              <td>Paddy (Rice: Aus, Aman, Boro in Assam/WB/Odisha), maize, jowar, bajra, tur, moong, cotton, jute, groundnut, soyabean</td>
            </tr>
            <tr>
              <td><strong>Zaid</strong></td>
              <td>Short summer season (Mar–Jun) between Rabi &amp; Kharif</td>
              <td>Watermelon, muskmelon, cucumber, vegetables, fodder crops</td>
            </tr>
          </tbody>
        </table>

        <h3>Climatic Requirements of Key Crops</h3>
        <table>
          <thead>
            <tr>
              <th>Crop</th>
              <th>Temperature &amp; Rainfall</th>
              <th>Leading States / Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rice (Kharif)</strong></td>
              <td>&gt; 25&deg;C, high humidity, &gt; 100 cm rainfall</td>
              <td>West Bengal, UP, Punjab, Haryana, coastal deltas</td>
            </tr>
            <tr>
              <td><strong>Wheat (Rabi)</strong></td>
              <td>Cool growing season, bright sunshine at ripening, 50–75 cm rainfall</td>
              <td>Ganga-Satluj plains (Punjab, Haryana, UP, MP)</td>
            </tr>
            <tr>
              <td><strong>Millets (Jowar, Bajra, Ragi)</strong></td>
              <td>Coarse grains of very high nutritional value (Ragi rich in Fe, Ca)</td>
              <td>Maharashtra (Jowar), Rajasthan (Bajra), Karnataka (Ragi)</td>
            </tr>
            <tr>
              <td><strong>Tea &amp; Coffee</strong></td>
              <td>Frost-free moist climate, well-drained humus soils on slopes</td>
              <td>Tea: Assam, Darjeeling, Jalpaiguri; Coffee: Karnataka/Nilgiris (Arabica)</td>
            </tr>
            <tr>
              <td><strong>Cotton &amp; Jute</strong></td>
              <td>Cotton: high temp, light rain, 210 frost-free days (Black soil); Jute ("Golden Fibre"): fertile floodplains</td>
              <td>Cotton: Gujarat, Maharashtra; Jute: West Bengal, Bihar, Assam</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Reforms &amp; Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Institutional &amp; Technological Reforms in Indian Agriculture</span>
          <p><strong>Answer:</strong> Post-independence reforms included collectivisation, consolidation of holdings, abolition of zamindari, Green Revolution &amp; White Revolution (Operation Flood), <strong>Crop Insurance</strong>, <strong>Grameen Banks</strong>, <strong>Kisan Credit Card (KCC)</strong>, <strong>PAIS</strong> (Personal Accident Insurance Scheme), and Minimum Support Price (MSP) announcements.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — What Was the Bhoodan–Gramdan ("Blood-less Revolution")?</span>
          <p><strong>Answer:</strong> Initiated by <strong>Vinoba Bhave</strong> (Gandhi's spiritual heir) at Pochampalli (Telangana/AP) when Shri Ram Chandra Reddy donated 80 acres to landless villagers (<em>Bhoodan</em>), followed by zamindars donating entire villages (<em>Gramdan</em>).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Are Pulses Grown in Rotation?</span>
          <p><strong>Answer:</strong> Pulses (tur, urad, moong, masur, gram) are leguminous crops—except <em>arhar/tur</em>, they host nitrogen-fixing bacteria in root nodules and restore soil fertility naturally.</p>
        </div>
      `,
      questions: [
        {
          text: "Which one of the following is a Rabi crop?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rice" },
            { id: "b", text: "Gram" },
            { id: "c", text: "Millets" },
            { id: "d", text: "Cotton" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Gram, wheat, barley, peas, and mustard are Rabi (winter) crops; rice, millets, and cotton are Kharif crops.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which fibre crop is popularly known as the 'Golden Fibre' of India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cotton" },
            { id: "b", text: "Silk" },
            { id: "c", text: "Jute" },
            { id: "d", text: "Hemp" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Jute is called the Golden Fibre due to its golden sheen and high cash value in gunny bags, mats, and ropes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true about Cotton cultivation in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is a Kharif crop requiring 6 to 8 months to mature." },
            { id: "b", text: "It grows best in the drier black cotton soil of the Deccan plateau." },
            { id: "c", text: "It requires 210 frost-free days and bright sunshine." },
            { id: "d", text: "It requires over 200 cm of continuous standing floodwater." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Cotton needs high temperature, light rainfall/irrigation, 210 frost-free days, and black soil—not heavy floodwater.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Except Arhar (Tur), leguminous pulse crops help restore soil fertility by fixing atmospheric nitrogen.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Pulses (except arhar) fix nitrogen via Rhizobium bacteria in root nodules and are grown in rotation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is primitive slash-and-burn ('shifting') agriculture locally called in the North-Eastern states of Assam, Meghalaya, Mizoram, and Nagaland?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bewar" },
            { id: "b", text: "Podu" },
            { id: "c", text: "Jhumming" },
            { id: "d", text: "Kuruwa" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Slash-and-burn farming is called Jhumming in North-East India (Bewar/Dahiya in MP, Podu/Penda in Andhra Pradesh, Kuruwa in Jharkhand).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Tea cultivation is a labour-intensive plantation crop requiring a warm, moist, frost-free climate year-round.\nReason (R): Frequent showers evenly distributed over the year ensure continuous growth of tender tea leaves, and abundant cheap skilled labour is needed to pluck them.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tea bushes thrive on deep, fertile, well-drained acidic soils in warm humid slopes (Assam, Darjeeling, Nilgiris) with steady showers and manual plucking to preserve freshness.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which major Kharif staple crop of India requires high temperature (above 25°C), high humidity, and annual rainfall above 100 cm (or dense canal/tubewell irrigation in Punjab and Haryana)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wheat" },
            { id: "b", text: "Rice" },
            { id: "c", text: "Mustard" },
            { id: "d", text: "Gram" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rice is a Kharif crop requiring >25°C, high humidity, and >100 cm rainfall; wheat, mustard, and gram are cool-season Rabi crops.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Zaid is a short agricultural season during the summer months between Rabi and Kharif, producing watermelon, muskmelon, cucumber, vegetables, and fodder crops.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. India has three cropping seasons: Rabi (winter), Kharif (monsoon), and Zaid (short summer gap between Rabi harvest and Kharif sowing).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe Millets (Jowar, Bajra, and Ragi) cultivated in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "They are coarse grains with very high nutritional value (Ragi is rich in iron, calcium, and roughage)" },
            { id: "b", text: "Jowar is mostly a rain-fed crop grown in moist areas that hardly needs irrigation" },
            { id: "c", text: "Bajra grows well on sandy soils and shallow black soil" },
            { id: "d", text: "Millets require year-round standing floodwater like deep-water paddy" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Millets are hardy, rain-fed/dryland super-nutritious grains grown extensively across Maharashtra, Karnataka, Rajasthan, and Uttar Pradesh without needing flooded paddy fields.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Minerals and Energy Resources",
      description:
        "Mode of occurrence of minerals, ferrous & non-ferrous minerals (iron, manganese, copper, bauxite, mica), conventional vs. non-conventional energy, and conservation.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Occurrence of Minerals</h2>
        <p>Minerals are naturally occurring homogeneous substances with definable internal structures. They occur in: (1) <strong>Veins &amp; lodes</strong> in igneous/metamorphic rocks (tin, copper, zinc, lead), (2) <strong>Beds/layers</strong> in sedimentary rocks (coal, iron ore, gypsum, potash), (3) <strong>Residual weathered masses</strong> (bauxite), (4) <strong>Alluvial/placer deposits</strong> in valley sands (gold, silver, platinum), and (5) <strong>Ocean waters</strong> (salt, magnesium, bromine).</p>
        <p><strong>Rat-hole mining:</strong> Narrow tunnel mining in Jowai and Cherapunjee (Meghalaya), declared illegal by the National Green Tribunal.</p>

        <h2>2. Metallic, Non-Metallic &amp; Energy Resources Table</h2>
        <table>
          <thead>
            <tr>
              <th>Mineral / Fuel</th>
              <th>Key Features &amp; Grades</th>
              <th>Major Indian Belts / Sites</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Iron Ore</strong></td>
              <td><strong>Magnetite</strong> (70% Fe, magnetic) &amp; <strong>Haematite</strong> (50–60% Fe, industrial)</td>
              <td>Odisha–Jharkhand (Badampahar, Gua, Noamundi), Durg–Bastar–Chandrapur (Bailadila), Ballari–Chitradurga (Kudremukh), Maharashtra–Goa</td>
            </tr>
            <tr>
              <td><strong>Manganese &amp; Bauxite</strong></td>
              <td>Mn used for steel (10 kg/tonne); Bauxite yields Alumina &rarr; Aluminium</td>
              <td>Mn: MP, Maharashtra, Odisha; Bauxite: Amarkantak plateau, Maikal hills, Panchpatmali (Koraput, Odisha)</td>
            </tr>
            <tr>
              <td><strong>Copper &amp; Mica</strong></td>
              <td>Copper: ductile electrical conductor; Mica: splitting sheets, high dielectric strength</td>
              <td>Copper: Balaghat (MP), Khetri (Rajasthan), Singhbhum; Mica: Koderma–Gaya–Hazaribagh (Jharkhand), Ajmer, Nellore</td>
            </tr>
            <tr>
              <td><strong>Coal</strong></td>
              <td>Peat &rarr; Lignite (Neyveli, TN) &rarr; Bituminous (metallurgical) &rarr; Anthracite (highest)</td>
              <td>Gondwana (200M yrs: Damodar valley—Jharia, Raniganj, Bokaro) &amp; Tertiary (55M yrs: NE India)</td>
            </tr>
            <tr>
              <td><strong>Petroleum &amp; Natural Gas</strong></td>
              <td>Clean fuel &amp; petrochemicals</td>
              <td>Mumbai High, Ankleshwar (Gujarat), Digboi/Naharkatiya (Assam); HVJ Gas Pipeline</td>
            </tr>
            <tr>
              <td><strong>Nuclear &amp; Renewables</strong></td>
              <td>Uranium/Thorium (Monazite sands of Kerala); Solar, Wind, Biogas, Tidal, Geothermal</td>
              <td>Nuclear: Narora, Kakrapara, Tarapur, Kaiga, Kalpakkam; Geothermal: Parvati valley (HP) &amp; Puga valley (Ladakh)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is Mining Called a 'Killer Industry'?</span>
          <p><strong>Answer:</strong> Dust and noxious fumes inhaled by miners trigger pulmonary diseases; collapsing mine roofs, inundation, and fires pose constant fatal hazards, while mining waste pollutes nearby streams and degrades land.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Should We Conserve Minerals and Shift to Renewables?</span>
          <p><strong>Answer:</strong> Minerals require millions of years to form and are finite, non-renewable resources; extracting deeper, lower-grade ores raises cost and environmental damage. Recycling scrap metals and shifting to solar/wind energy ensures sustainability ("Energy saved is energy produced").</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Distinguishing Conventional vs. Non-Conventional Energy</span>
          <p><strong>Answer:</strong> Conventional sources (coal, petroleum, natural gas, firewood) are mostly exhaustible and polluting; non-conventional sources (solar, wind, tidal, geothermal, biogas) are renewable, abundant, and eco-friendly.</p>
        </div>
      `,
      questions: [
        {
          text: "Which is the finest quality iron ore with up to 70% iron content and excellent magnetic qualities?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Haematite" },
            { id: "b", text: "Magnetite" },
            { id: "c", text: "Limonite" },
            { id: "d", text: "Siderite" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Magnetite has up to 70% iron and strong magnetic properties, prized in the electrical industry.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Monazite sands of Kerala are rich in which nuclear mineral?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Uranium" },
            { id: "b", text: "Thorium" },
            { id: "c", text: "Bauxite" },
            { id: "d", text: "Manganese" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Kerala's coastal monazite sands contain rich reserves of Thorium.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which locations are major coal fields of India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Jharia (Jharkhand)" },
            { id: "b", text: "Raniganj (West Bengal)" },
            { id: "c", text: "Bokaro (Jharkhand)" },
            { id: "d", text: "Mumbai High (Arabian Sea)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Jharia, Raniganj, and Bokaro are prime Gondwana coal fields in the Damodar valley; Mumbai High is an offshore petroleum field.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Mica is indispensable in the electric and electronic industries due to its excellent dielectric strength and insulating properties.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Mica resists high voltage without breaking down and splits easily into ultra-thin sheets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which mineral is mined extensively in the Panchpatmali deposits of Koraput district (Odisha) and serves as the principal ore of aluminium?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Magnetite" },
            { id: "b", text: "Bauxite" },
            { id: "c", text: "Copper" },
            { id: "d", text: "Limestone" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Odisha is India's largest bauxite-producing state, with the Panchpatmali deposits in Koraput district being the most important bauxite deposit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Why is Natural Gas increasingly preferred as an environment-friendly transition fuel over coal and furnace oil?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because it produces double the sulphur dioxide and heavy fly ash" },
            { id: "b", text: "Because it emits significantly lower carbon dioxide (CO2) per unit energy and leaves no ash residue" },
            { id: "c", text: "Because it is extracted from open-cast limestone quarries" },
            { id: "d", text: "Because it contains 70% metallic iron" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Natural gas burns far more cleanly than coal or heavy petroleum, making it vital for power plants, CNG vehicles, and fertiliser/petrochemical feedstock.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is the 1,700-km Hazira–Vijaipur–Jagdishpur (HVJ) cross-country pipeline considered the arterial backbone of India's gas economy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It carries raw iron ore slurry from Kudremukh to Mangaluru" },
            { id: "b", text: "It links Mumbai High and Bassein offshore gas fields with fertiliser, power, and industrial complexes across western and northern India" },
            { id: "c", text: "It transports Himalayan glacial water to Tamil Nadu" },
            { id: "d", text: "It connects only coastal shipping ports in Kerala" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Built by GAIL, the HVJ pipeline turned gas into an accessible clean fuel and raw material for northern Indian power and fertiliser industries.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In India, Gondwana coal (over 200 million years old) is metallurgical coal concentrated mainly in the Damodar valley (Jharia, Raniganj, Bokaro).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Gondwana coal dominates India's metallurgical coalfields in the Damodar, Godavari, Mahanadi, Son, and Wardha valleys, whereas younger Tertiary coal (~55 million years old) occurs in the North-East.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which non-conventional (renewable) energy resources and their major Indian sites are correctly matched?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wind farm clusters — Tamil Nadu (Nagarcoil to Madurai) and Gujarat" },
            { id: "b", text: "Geothermal energy experimental projects — Parvati Valley (Manikaran, HP) and Puga Valley (Ladakh)" },
            { id: "c", text: "Tidal energy ideal conditions — Gulf of Khambhat, Gulf of Kuchchh (Gujarat), and Sunderbans delta" },
            { id: "d", text: "Solar energy is a non-renewable fossil fuel causing severe acid rain" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Tamil Nadu and Gujarat lead wind power clusters; Manikaran and Puga Valley host geothermal sites; Khambhat, Kuchchh, and Sunderbans suit tidal energy; solar energy is clean and renewable.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Manufacturing Industries",
      description:
        "Importance of manufacturing, classification of industries, agro-based (cotton, jute, sugar) and mineral-based (iron & steel, aluminium, IT) industries, and industrial pollution control.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Backbone of Development</h2>
        <p>Manufacturing transforms raw materials into higher-value finished goods (Secondary sector) and is considered the backbone of economic development because it modernises agriculture, reduces dependence on farm jobs, creates export earnings, and eliminates poverty. Agriculture and industry move <strong>hand in hand</strong>.</p>

        <h2>2. Major Indian Industries Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Industry</th>
              <th>Concentration / Hubs</th>
              <th>Key Locational Factors &amp; Challenges</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Cotton Textiles</strong></td>
              <td>Maharashtra &amp; Gujarat (Mumbai, Ahmedabad, Surat, Coimbatore)</td>
              <td>Raw cotton, moist climate, port access, transport, labour; spinning centralised, weaving decentralised</td>
            </tr>
            <tr>
              <td><strong>Jute Textiles</strong></td>
              <td>Hugli basin (West Bengal)</td>
              <td>Proximity to jute belt, cheap water transport, abundant water for processing, Kolkata port &amp; banking</td>
            </tr>
            <tr>
              <td><strong>Sugar Industry</strong></td>
              <td>UP, Bihar, shifting to Maharashtra &amp; South</td>
              <td>Bulky perishable sugarcane (sucrose drops in haulage); southern cane has higher sucrose content &amp; cooler climate + successful cooperatives</td>
            </tr>
            <tr>
              <td><strong>Iron &amp; Steel (Basic Industry)</strong></td>
              <td>Chotanagpur plateau (Jamshedpur, Bokaro, Rourkela, Durgapur, Bhilai)</td>
              <td>Inputs: Iron ore : Coking coal : Limestone in <strong>4 : 2 : 1</strong> ratio; low-cost ore, high-grade coal nearby</td>
            </tr>
            <tr>
              <td><strong>Aluminium, Chemicals &amp; IT</strong></td>
              <td>Odisha, Gujarat, Bengaluru (Electronic Capital)</td>
              <td>IT/Electronics boosts employment and foreign exchange; Software Technology Parks across India</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Controlling Industrial Environmental Degradation — Solved Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How to Reduce Industrial Water &amp; Air Pollution</span>
          <p><strong>Answer:</strong> (1) Minimise water use by reusing and recycling in successive stages; (2) Harvest rainwater; (3) Treat hot water &amp; effluents in <strong>three phases</strong> (Primary: screening/grinding/flocculation; Secondary: biological; Tertiary: biological/chemical/physical recycling); (4) Fit smokestacks with electrostatic precipitators, fabric filters, scrubbers, and switch from coal to oil/gas.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — NTPC's Proactive Environmental Model</span>
          <p><strong>Answer:</strong> NTPC (ISO 14001 certified) ensures optimum equipment utilisation, minimises waste via ash utilisation, maintains green belts, uses ash-pond management and liquid waste recycling, and monitors ecology around its power stations.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Is Iron &amp; Steel Called a Basic and Heavy Industry?</span>
          <p><strong>Answer:</strong> All other heavy, medium, and light industries depend on iron and steel for their machinery; it is called heavy because both raw materials (iron ore, coal, limestone) and finished steel are heavy and bulky, incurring high transport costs.</p>
        </div>
      `,
      questions: [
        {
          text: "Which city is known as the 'Electronic Capital of India'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hyderabad" },
            { id: "b", text: "Pune" },
            { id: "c", text: "Bengaluru" },
            { id: "d", text: "Chennai" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Bengaluru has emerged as the electronic capital of India due to its concentration of IT and electronics industries.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is the sugar industry gradually shifting from northern India toward Maharashtra and southern states?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lower taxes on sugar exports" },
            { id: "b", text: "Higher sucrose content in southern sugarcane, cooler climate for longer crushing, and successful cooperatives" },
            { id: "c", text: "Absence of rainfall in Maharashtra" },
            { id: "d", text: "Proximity to coal mines" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Peninsular cane has higher sucrose content, a cooler climate allows a longer crushing season, and cooperatives run more efficiently there.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which factors explain the high concentration of jute mills along the Hugli river basin in West Bengal?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Proximity to jute-producing areas" },
            { id: "b", text: "Inexpensive water transport and abundant water for processing raw jute" },
            { id: "c", text: "Cheap labour from West Bengal and neighbouring states" },
            { id: "d", text: "Access to limestone quarries along the Hugli" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Raw jute proximity, water transport/processing water, cheap labour, and Kolkata port/banking explain Hugli's dominance—limestone is unrelated.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In an integrated iron and steel plant, iron ore, coking coal, and limestone are required roughly in the ratio 4 : 2 : 1.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Iron ore, coking coal, and limestone are used in approximately a 4 : 2 : 1 ratio.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which industry is termed a 'basic' or 'key' industry because all other heavy, medium, and light industries depend on it for machinery?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sugar industry" },
            { id: "b", text: "Iron and Steel industry" },
            { id: "c", text: "Jute textile industry" },
            { id: "d", text: "Leather industry" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Steel is essential to manufacture engineering goods, construction materials, defence equipment, medical tools, and factory machinery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Aluminium smelting is the second most important metallurgical industry in India.\nReason (R): Aluminium is light, corrosion-resistant, a good conductor of heat, malleable, and gains strength when alloyed with other metals, serving as a substitute for steel, copper, zinc, and lead.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Aluminium's low density, strength, and conductivity make it indispensable in aircraft, electrical wires, and utensils, explaining its prominence after iron and steel.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does the Chotanagpur plateau region hold the maximum concentration of India's integrated iron and steel plants?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because steel requires high-altitude snowmelt" },
            { id: "b", text: "Because of low-cost iron ore, nearby high-grade coking coal and limestone, cheap labour, and vast home-market growth potential" },
            { id: "c", text: "Because no raw materials are heavy or bulky to transport" },
            { id: "d", text: "Because international ships dock directly at Ranchi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since iron ore, coal, and limestone are heavy weight-losing raw materials, locating steel mills right on the mineral-rich Chotanagpur plateau slashes freight costs.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: NTPC (National Thermal Power Corporation) holds ISO 14001 certification for Environment Management Systems and uses ash-pond management and green belts to curb environmental degradation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. NCERT highlights NTPC's proactive EMS practices including optimum equipment utilisation, ash-water recycling, liquid waste management, and afforestation green belts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which measures effectively control industrial pollution of rivers and the atmosphere?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Minimising water use by reusing and recycling water in two or more successive stages" },
            { id: "b", text: "Treating hot water and industrial effluents in primary, secondary, and tertiary stages before river discharge" },
            { id: "c", text: "Fitting factory smokestacks with electrostatic precipitators, fabric filters, and inertial separators" },
            { id: "d", text: "Injecting untreated chemical dyes directly into village groundwater wells" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Water recycling, three-stage effluent treatment, and particulate air scrubbers/precipitators cut industrial pollution, whereas dumping untreated dyes poisons aquifers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Lifelines of National Economy",
      description:
        "Roadways (Golden Quadrilateral, Border Roads), Railways, Pipelines, Waterways, Major Sea Ports, Airways, Communication, and International Trade & Tourism.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Transport Network</h2>
        <p>Efficient transport and communication link production centres with consumption centres, functioning as the lifelines of a nation's economy.</p>

        <h2>2. Modes of Transport &amp; Key Indian Hubs</h2>
        <table>
          <thead>
            <tr>
              <th>Mode</th>
              <th>Key Highways / Routes / Ports</th>
              <th>Special Advantage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Roadways</strong></td>
              <td>Golden Quadrilateral (Delhi–Mumbai–Chennai–Kolkata), N-S (Srinagar–Kanyakumari) &amp; E-W (Silchar–Porbandar) Corridors; BRO (Atal Tunnel)</td>
              <td>Lower construction cost, negotiates steep gradients (Himalayas), provides <strong>door-to-door service</strong>, feeds rail/air/sea ports</td>
            </tr>
            <tr>
              <td><strong>Railways</strong></td>
              <td>Principal mode for freight and passengers across 16+ zones; Broad, Metre &amp; Narrow gauges</td>
              <td>Bulk long-distance haulage; Konkan Railway connects steep Western Ghats despite landslides/sinking tracks</td>
            </tr>
            <tr>
              <td><strong>Pipelines</strong></td>
              <td>Upper Assam–Kanpur; Salaya–Jalandhar; <strong>HVJ (Hazira–Vijaipur–Jagdishpur)</strong> gas pipeline</td>
              <td>Low running cost, zero trans-shipment loss or delay</td>
            </tr>
            <tr>
              <td><strong>Inland Waterways</strong></td>
              <td>NW-1 (Ganga: Prayagraj–Haldia), NW-2 (Brahmaputra: Sadiya–Dhubri), NW-3 (West Coast Canal, Kerala)</td>
              <td>Cheapest, fuel-efficient, eco-friendly for heavy bulky goods</td>
            </tr>
            <tr>
              <td><strong>Major Sea Ports (12 Major)</strong></td>
              <td>West: <strong>Kandla (Deendayal, tidal)</strong>, Mumbai (largest), JNPT, Marmagao (iron ore), New Mangalore, Kochi.<br>East: Tuticorin, Chennai (oldest artificial), Visakhapatnam (deepest landlocked), Paradip, Kolkata/Haldia (riverine)</td>
              <td>95% of India's foreign trade volume moves by sea</td>
            </tr>
            <tr>
              <td><strong>Airways</strong></td>
              <td>Delhi (IGI), Mumbai (CSIA), Chennai (Meenambakkam), Kolkata (Netaji Subhas), Hyderabad, Bengaluru</td>
              <td>Fastest &amp; essential for difficult terrain (North-Eastern states with dense forests, big rivers, international borders)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Communication, Trade &amp; Solved Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is Road Transport Growing More Important Than Rail?</span>
          <p><strong>Answer:</strong> Roads cost far less to build than railway lines, traverse dissected undulating terrain easily, are economical for shorter distances and small loads, and provide seamless door-to-door loading/unloading.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Are Airways Preferred in North-Eastern India?</span>
          <p><strong>Answer:</strong> North-Eastern states are marked by big rivers, dissected relief, dense forests, frequent floods, and international frontiers—air travel bypasses these obstacles rapidly (Pawanhans helicopters also serve ONGC offshore and remote Himalayan hills).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Balance of Trade &amp; Tourism as a Trade</span>
          <p><strong>Answer:</strong> International trade is an index of economic prosperity ("economic barometer"). <strong>Favourable balance of trade</strong> means Exports &gt; Imports. Tourism brings foreign exchange, supports local handicrafts, and promotes national integration and cultural heritage.</p>
        </div>
      `,
      questions: [
        {
          text: "Which extreme cities are connected by the East-West Corridor of India's super highway network?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mumbai and Kolkata" },
            { id: "b", text: "Silchar (Assam) and Porbandar (Gujarat)" },
            { id: "c", text: "Srinagar and Kanyakumari" },
            { id: "d", text: "Delhi and Chennai" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The East-West Corridor connects Silchar in Assam to Porbandar in Gujarat; Srinagar-Kanyakumari is the North-South Corridor.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which is the deepest landlocked and well-protected port on India's eastern coast?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Haldia" },
            { id: "b", text: "Paradip" },
            { id: "c", text: "Visakhapatnam" },
            { id: "d", text: "Tuticorin" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Visakhapatnam is the deepest landlocked and well-protected port on the east coast.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are true about India's major sea ports and waterways?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kandla (Deendayal Port) in Kachchh was the first port developed soon after Independence." },
            { id: "b", text: "Chennai is one of the oldest artificial ports of India." },
            { id: "c", text: "Kolkata is an inland riverine port on the Hugli." },
            { id: "d", text: "National Waterway No. 1 runs along the Brahmaputra river." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "NW-1 runs on the Ganga (Prayagraj to Haldia), while NW-2 runs on the Brahmaputra (Sadiya to Dhubri).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Pipelines have high initial laying costs, but their subsequent running costs are minimal and they eliminate trans-shipment losses.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Once laid underground, pipelines operate continuously with very low running costs and zero trans-shipment loss.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which six-lane super highway project links Delhi, Kolkata, Chennai, and Mumbai to reduce travel time and distance between India's mega cities?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North-South Corridor" },
            { id: "b", text: "Golden Quadrilateral Super Highways" },
            { id: "c", text: "Konkan Railway" },
            { id: "d", text: "Pradhan Mantri Grameen Sadak Yojana" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Implemented by the National Highway Authority of India (NHAI), the Golden Quadrilateral connects Delhi–Kolkata–Chennai–Mumbai.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Why is air transport especially preferred for passenger and urgent cargo connectivity in India's North-Eastern states?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Air tickets are cheaper than local buses everywhere" },
            { id: "b", text: "The region has big rivers, dissected hilly terrain, dense forests, frequent floods, and international borders that hinder road/rail construction" },
            { id: "c", text: "North-Eastern states have no roads or rivers at all" },
            { id: "d", text: "Only seaplanes can land in deserts" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Airways overcome difficult Himalayan/Purvanchal relief, wide Brahmaputra tributaries, dense forests, and flood-prone plains with unmatched speed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sea port was the first port developed soon after Independence to ease trade pressure on Mumbai port after Karachi port went to Pakistan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Haldia Port" },
            { id: "b", text: "Kandla (Deendayal Port) in Kuchchh" },
            { id: "c", text: "Tuticorin Port" },
            { id: "d", text: "Marmagao Port" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Kandla (now Deendayal Port) in Gujarat is a tidal port built soon after Independence to handle grain, machinery, and industrial exports from northern and western India.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: National Waterway No. 1 runs along the Ganga river between Prayagraj (Allahabad) and Haldia (1,620 km).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. NW-1 (Ganga: Prayagraj–Haldia, 1620 km) and NW-2 (Brahmaputra: Sadiya–Dhubri, 891 km) are key inland waterways.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe India's transport, trade, and tourism lifelines?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The difference between a country's exports and imports is known as its Balance of Trade" },
            { id: "b", text: "Tourism promotes national integration, supports local handicrafts, and earns foreign exchange" },
            { id: "c", text: "Indian Railways is the largest public sector undertaking in the country, operating Broad, Metre, and Narrow gauges" },
            { id: "d", text: "The Border Roads Organisation (BRO) constructs and maintains only coastal container ports" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Balance of Trade = Exports - Imports; tourism supports heritage/artisans and forex; Indian Railways is India's largest PSU. BRO builds strategic roads in difficult northern/north-eastern border terrain.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};

export const CLASS10_POLITICAL_SCIENCE: SeedSubjectSpec = {
  name: "Social Science — Political Science",
  description:
    "Democratic Politics – II (NCERT Class 10 Civics) — Power-sharing, Federalism, Gender/Religion/Caste, Political Parties, and Outcomes of Democracy.",
  books: [
    {
      title: "Class 10 Political Science — Constitutional Concepts & Case Studies",
      author: "EduPulse Social Science Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "Complete Civics board guide covering Belgium vs. Sri Lanka, Union/State/Concurrent lists, decentralisation (1992 Amendment), secularism, party reforms, and democratic accountability.",
      fileName: "class10-political-science-board-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Chapters 1 - 5: Core Constitutional Frameworks",
          lines: [
            "1. Power-sharing: Horizontal (Legislature, Executive, Judiciary), Vertical (Union, State, Local), Community Govt (Belgium), Coalitions.",
            "2. Federalism: Coming together vs. Holding together; Union (Defence, Banking, Currency), State (Police, Agriculture), Concurrent (Education, Forests); 1992 Decentralisation.",
            "3. Gender, Religion & Caste: Nari Shakti Vandan Adhiniyam 2023 (33% reservation), Communalism, Secularism (Articles 25-28), Caste in politics vs. Politics in caste.",
            "4. Political Parties: Functions, One/Two/Multi-party systems, ECI National vs. State party criteria, 4 challenges & reforms (Anti-defection, Affidavits).",
            "5. Outcomes of Democracy: Accountable, responsive, legitimate; economic equality vs. political equality; dignity & freedom of citizens.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 Political Science — Complete Board Revision Exam",
      description:
        "Comprehensive Civics assessment on Power-sharing, Federalism, Gender/Religion/Caste, Political Parties, and Outcomes of Democracy.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
    },
  ],
  chapters: [
    {
      title: "Power-sharing",
      description:
        "Belgium accommodation model vs. Sri Lankan majoritarianism, prudential and moral reasons for power-sharing, and four forms of power-sharing.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Case Studies: Belgium vs. Sri Lanka</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Belgium (Accommodation)</th>
              <th>Sri Lanka (Majoritarianism)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ethnic Composition</strong></td>
              <td>59% Dutch (Flemish), 40% French (Wallonia), 1% German; Brussels: 80% French, 20% Dutch</td>
              <td>74% Sinhala-speakers (mostly Buddhist), 18% Tamil-speakers (13% SL Tamils, 5% Indian Tamils)</td>
            </tr>
            <tr>
              <td><strong>Policy Adopted</strong></td>
              <td>Constitution amended 4 times (1970–1993): equal Dutch/French ministers in Central Govt; strong State Govts; equal representation in Brussels; 3rd tier <strong>Community Government</strong> for culture/language</td>
              <td><strong>1956 Act</strong> made Sinhala the only official language; preferential university/govt jobs for Sinhalas; state protected Buddhism</td>
            </tr>
            <tr>
              <td><strong>Outcome</strong></td>
              <td>Avoided civic strife &amp; division; Brussels chosen as EU headquarters</td>
              <td>Alienated Tamils, civil war lasting decades until 2009</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Why Power-Sharing Is Desirable &amp; Its Four Forms</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Prudential vs. Moral Reasons</span>
          <ul>
            <li><strong>Prudential Reason:</strong> Reduces conflict between social groups, prevents political instability, and preserves national unity.</li>
            <li><strong>Moral Reason:</strong> Power-sharing is the <em>very spirit of democracy</em>—citizens have a right to be consulted on how they are governed.</li>
          </ul>
        </div>
        <ul>
          <li><strong>Horizontal (Checks &amp; Balances):</strong> Legislature, Executive, and Judiciary at the same level.</li>
          <li><strong>Vertical (Federalism):</strong> Union, State, and Local governments (municipalities/panchayats).</li>
          <li><strong>Social Groups:</strong> Community government in Belgium; reserved constituencies in India.</li>
          <li><strong>Political Parties &amp; Pressure Groups:</strong> Coalition governments and interest groups (traders, farmers, unions).</li>
        </ul>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is Horizontal Power-Sharing Called Checks and Balances?</span>
          <p><strong>Answer:</strong> None of the organs (Legislature, Executive, Judiciary) can exercise unlimited power: Ministers are responsible to Parliament, while independent judges appointed by the Executive can review and strike down unconstitutional laws or executive actions.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — What Is a Community Government in Belgium?</span>
          <p><strong>Answer:</strong> Elected by people belonging to one language community (Dutch, French, or German) regardless of where they live, with powers over cultural, educational, and language issues.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Majoritarianism Lesson</span>
          <p><strong>Answer:</strong> Imposing the will of the majority community over minorities looks attractive short-term, but undermines national unity and harms the majority itself in the long run.</p>
        </div>
      `,
      questions: [
        {
          text: "Which city was chosen as the headquarters of the European Union when many European countries came together?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Paris" },
            { id: "b", text: "Brussels" },
            { id: "c", text: "Geneva" },
            { id: "d", text: "Vienna" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Brussels (capital of Belgium) was chosen as the headquarters of the European Union.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Power shared among Legislature, Executive, and Judiciary is known as:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vertical distribution of power" },
            { id: "b", text: "Horizontal distribution of power (Checks and Balances)" },
            { id: "c", text: "Majoritarianism" },
            { id: "d", text: "Community government" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Sharing power among different organs at the same level is horizontal distribution (system of checks and balances).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which measures were included in the 1956 Sri Lankan Act that led to Tamil alienation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Recognising Sinhala as the only official language" },
            { id: "b", text: "Preferential policies favouring Sinhalas for university positions and government jobs" },
            { id: "c", text: "Constitutional duty of the state to protect and foster Buddhism" },
            { id: "d", text: "Creating a Tamil-speaking Community Government" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Sinhala-only language policy, preferential jobs/admissions, and state patronage of Buddhism alienated Sri Lankan Tamils.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Prudential reasons for power-sharing stress that it brings out better, stable outcomes by reducing social conflict.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Prudential reasons are based on careful calculation of gains and losses (reducing violence and instability).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the linguistic composition of Belgium's capital city, Brussels?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "80% Dutch-speaking and 20% French-speaking" },
            { id: "b", text: "80% French-speaking and 20% Dutch-speaking" },
            { id: "c", text: "59% German-speaking and 41% French-speaking" },
            { id: "d", text: "50% French-speaking and 50% German-speaking" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Nationally 59% of Belgians live in the Flemish region and speak Dutch while 40% speak French; inside capital Brussels, the minority nationally (French-speakers) formed an 80% majority vs 20% Dutch-speakers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Belgian leaders amended their constitution four times between 1970 and 1993 to craft an inclusive arrangement for all communities.\nReason (R): The Belgian model mandated equal Dutch- and French-speaking ministers in the central government, empowered regional governments, and created a separate 'community government' for cultural and language issues.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "By respecting minority rights at both central and Brussels levels and forming a community government, Belgium avoided civil strife and linguistic partition.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When no single political party wins a majority and two or more parties form an alliance to share executive authority in a Coalition Government, which form of power-sharing does this illustrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Power-sharing among different organs of government only" },
            { id: "b", text: "Power-sharing among political parties, pressure groups, and movements" },
            { id: "c", text: "Majoritarian domination by one ethnic group" },
            { id: "d", text: "Unitary dictatorship" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Multiparty competition ensures power does not stay in one hand; coalition alliances directly share power among parties representing diverse ideologies and social groups.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: 'Moral reasons' for power-sharing emphasise that power-sharing is the very spirit of democracy because citizens have a fundamental right to be consulted on how they are governed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Prudential reasons highlight stability and conflict reduction, whereas moral reasons stress that sharing power makes a government legitimate and genuinely democratic.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which forms of power-sharing are practised in modern democracies?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Horizontal distribution among Legislature, Executive, and Judiciary (checks and balances)" },
            { id: "b", text: "Vertical division among Union, State, and Local tiers of government" },
            { id: "c", text: "Sharing among social, linguistic, and religious groups (e.g., reserved constituencies or community government)" },
            { id: "d", text: "Concentrating all lawmaking, executive, and judicial powers in one hereditary ruler" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Modern democracies divide power horizontally across organs, vertically across tiers, among social groups, and across political parties/pressure groups—rejecting absolute concentration.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Federalism",
      description:
        "Key features of federalism, coming vs. holding together, Union/State/Concurrent lists, linguistic states & language policy, and 1992 Decentralisation Amendment.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; What Makes India Federal</h2>
        <p><strong>Federalism</strong> divides power constitutionally between a central authority and constituent units. Unlike unitary systems, neither level can unilaterally alter fundamental constitutional provisions; an independent judiciary settles disputes.</p>
        <ul>
          <li><strong>Coming Together Federations:</strong> Independent states pool sovereignty (USA, Switzerland, Australia)—all constituent states usually have equal power.</li>
          <li><strong>Holding Together Federations:</strong> Large country divides power between Centre and States (India, Spain, Belgium)—Centre tends to be stronger, and some units may have special provisions (e.g., Article 371 for NE states).</li>
        </ul>

        <h2>2. Three-Fold Distribution of Legislative Powers (7th Schedule)</h2>
        <table>
          <thead>
            <tr>
              <th>List</th>
              <th>Who Legislates</th>
              <th>Subject Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Union List</strong></td>
              <td>Union (Central) Govt alone</td>
              <td>Defence, foreign affairs, banking, communications, currency</td>
            </tr>
            <tr>
              <td><strong>State List</strong></td>
              <td>State Govt alone</td>
              <td>Police, trade, commerce, agriculture, irrigation</td>
            </tr>
            <tr>
              <td><strong>Concurrent List</strong></td>
              <td>Both Union &amp; State (Union prevails on conflict)</td>
              <td>Education, forest, trade unions, marriage, adoption, succession</td>
            </tr>
            <tr>
              <td><strong>Residuary Subjects</strong></td>
              <td>Union Govt (post-1950 subjects)</td>
              <td>Computer software, cyber laws, e-commerce</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Decentralisation in India (1992 Constitutional Amendment)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Key Steps of the 1992 73rd/74th Amendments</span>
          <ol>
            <li>Constitutionally mandatory to hold regular elections to local government bodies every 5 years.</li>
            <li>Seats reserved for SCs, STs, and OBCs.</li>
            <li>At least <strong>one-third (33%)</strong> of all positions reserved for women.</li>
            <li>Independent <strong>State Election Commission</strong> created in every state to conduct panchayat/municipal polls.</li>
            <li>State governments required to share powers and revenue with local bodies (Rural: Gram Panchayat &rarr; Panchayat Samiti &rarr; Zilla Parishad; Urban: Municipalities &amp; Municipal Corporations headed by Mayor).</li>
          </ol>
        </div>

        <h2>4. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — How Linguistic States Strengthened India</span>
          <p><strong>Answer:</strong> Initially feared to cause disintegration, creating states on linguistic lines (and later cultural/ethnic lines like Nagaland, Uttarakhand, Jharkhand) actually made administration easier and India more united.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — India's Language Policy</span>
          <p><strong>Answer:</strong> India has <strong>no national language</strong>. Hindi is the official language (spoken by ~40% as mother tongue), alongside <strong>22 Scheduled Languages</strong> in the 8th Schedule, and English continues as an associate official language for non-Hindi states—avoiding a Sri Lanka-style crisis.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Coalition Governments Since 1990</span>
          <p><strong>Answer:</strong> Rise of regional parties prevented any single party from winning an absolute Lok Sabha majority for decades, forcing national parties into coalitions and ushering in genuine respect for State autonomy.</p>
        </div>
      `,
      questions: [
        {
          text: "Which subjects belong exclusively to the Union List under the Indian Constitution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Police and agriculture" },
            { id: "b", text: "Education and forests" },
            { id: "c", text: "Defence, foreign affairs, banking, and currency" },
            { id: "d", text: "Irrigation and local trade" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Defence, foreign affairs, banking, communications, and currency are Union List subjects of national importance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who has the power to legislate on 'Residuary' subjects like computer software in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "State Legislatures" },
            { id: "b", text: "Union Government (Parliament)" },
            { id: "c", text: "Zilla Parishad" },
            { id: "d", text: "Supreme Court" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Subjects not falling in any of the three lists (residuary subjects) are governed by the Union Government.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which provisions were made mandatory by the 1992 Decentralisation Amendment?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Regular elections to local government bodies" },
            { id: "b", text: "At least one-third seats reserved for women" },
            { id: "c", text: "Establishment of an independent State Election Commission" },
            { id: "d", text: "Abolition of Gram Sabhas" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The 1992 amendment strengthened (not abolished) Gram Sabhas and mandated regular polls, 1/3rd women reservation, and State Election Commissions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Hindi is declared as the 'National Language' in the Constitution of India.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The Indian Constitution does not accord 'national language' status to any single language; Hindi is the official language alongside 22 Scheduled Languages.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Besides Hindi, how many other languages are recognised as Scheduled Languages in the Eighth Schedule of the Constitution of India (making 22 in total)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14" },
            { id: "b", text: "18" },
            { id: "c", text: "21" },
            { id: "d", text: "25" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "There are 22 Scheduled Languages in total in the Eighth Schedule — Hindi plus 21 other recognised languages.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: How does a 'Coming Together' federation (like the USA, Switzerland, and Australia) differ from a 'Holding Together' federation (like India, Spain, and Belgium)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "In 'Coming Together' federations, independent states pool sovereignty and retain equal power; in 'Holding Together' federations, a large country divides power between centre and states, often with a stronger centre" },
            { id: "b", text: "'Holding Together' federations forbid state elections permanently" },
            { id: "c", text: "'Coming Together' federations have only one unitary tier of government" },
            { id: "d", text: "Both models always abolish the Supreme Court" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In Coming Together federations constituent states usually hold equal power and stay strong vis-à-vis the federal government; Holding Together federations like India distribute powers asymmetrically with a strong Union.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did some national leaders initially fear the reorganisation of Indian states on linguistic lines in the 1950s, and what actually happened in practice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They feared disintegration of the country, but linguistic states actually made India more united and administration much easier" },
            { id: "b", text: "They feared economic growth, and states later banned regional languages" },
            { id: "c", text: "They feared unity, and linguistic states dissolved Parliament" },
            { id: "d", text: "No linguistic states were ever formed in India" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Contrary to fears of Balkanisation, respecting linguistic identities through states like Andhra Pradesh, Maharashtra, and Gujarat strengthened national unity and eased governance.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Under the Concurrent List of the Indian Constitution, if a State law conflicts with a Union law on a shared subject such as education or forests, the Union law prevails.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Both Parliament and State Legislatures can legislate on Concurrent List subjects (education, forests, trade unions, marriage, adoption), but in case of conflict, Union law overrides.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which are essential constitutional features of Federalism?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two or more tiers of government governing the same citizens, each with its own jurisdiction" },
            { id: "b", text: "Fundamental constitutional provisions cannot be unilaterally altered by one level of government alone" },
            { id: "c", text: "Independent courts interpret the Constitution and act as an umpire in Centre–State disputes" },
            { id: "d", text: "State governments have zero guaranteed financial revenue sources" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Federalism guarantees constitutionally specified tiers, bilateral/special-majority amendment safeguards, independent judicial arbitration, and clearly specified revenue sources for each tier.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Gender, Religion and Caste",
      description:
        "Sexual division of labour, feminist movements, Nari Shakti Vandan Adhiniyam, communalism vs. Indian secularism, and caste in politics & politics in caste.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Gender Politics</h2>
        <p>The <strong>sexual division of labour</strong> assigns housework/childcare to women and paid public work to men—even though women work longer hours on average (unpaid labour). Key indicators of gender inequality include lower female literacy, the <strong>Equal Remuneration Act (1976)</strong> not fully enforced, declining child sex ratio due to sex-selective abortion, and very low women's representation in Parliament (~14% in Lok Sabha).</p>
        <p>To transform representation, India passed the <strong>Nari Shakti Vandan Adhiniyam (Women's Reservation Act, 2023)</strong> providing <strong>33% reservation</strong> for women in Lok Sabha and State Legislative Assemblies.</p>

        <h2>2. Religion, Communalism &amp; Secular State</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Core Principle &amp; Forms</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Communalism</strong></td>
              <td>Belief that religion is the sole basis of a social community; leads to majoritarian dominance, political mobilisation on sacred symbols, and communal riots</td>
            </tr>
            <tr>
              <td><strong>Indian Secularism</strong></td>
              <td>No official state religion; freedom to profess, practise, and propagate any religion (or none); bans religious discrimination; allows state intervention in religious matters to guarantee equality (e.g., banning untouchability)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Caste and Politics (Two-Way Relationship)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Caste in Politics vs. Politics in Caste</span>
          <ul>
            <li><strong>Caste in Politics:</strong> Parties consider caste composition when nominating candidates and forming cabinets, yet <em>no parliamentary constituency has a single-caste majority</em>, so parties must build multi-caste coalitions!</li>
            <li><strong>Politics in Caste:</strong> Politics also reshapes caste—caste groups grow bigger by absorbing neighbouring sub-castes, enter coalitions with other castes, and split into "forward" and "backward" factions.</li>
            <li><strong>Decline of Caste Hierarchy:</strong> Driven by social reformers (Phule, Gandhi, Ambedkar, Periyar), urbanisation, literacy growth, occupational mobility, and constitutional prohibition of untouchability.</li>
          </ul>
        </div>

        <h2>4. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is Religion Not Inherently Bad in Politics?</span>
          <p><strong>Answer:</strong> Gandhiji said politics must be guided by ethics drawn from religion (morality, justice, care for all). Problems arise only when religion is used exclusively and pitted aggressively against other religions (<em>communalism</em>).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Give Two Arguments Showing Elections in India Are Not Solely About Caste</span>
          <p><strong>Answer:</strong> (1) No constituency has an absolute majority of any single caste; (2) No party wins votes of all voters of a caste ("vote bank"); sitting MPs/MLAs frequently lose elections despite caste arithmetic.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Positive &amp; Negative Sides of Caste Politics</span>
          <p><strong>Answer:</strong> Positive: gives disadvantaged communities (Dalits, OBCs) a space to demand dignity, land, and access to power. Negative: diverts focus from pressing issues like poverty, development, and corruption.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the main objective of the 'Nari Shakti Vandan Adhiniyam' passed in 2023?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Equal pay for equal work in private factories" },
            { id: "b", text: "33% reservation of seats for women in Lok Sabha and State Legislative Assemblies" },
            { id: "c", text: "Free college education for girls" },
            { id: "d", text: "Abolition of child marriage" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Women's Reservation Act 2023 (Nari Shakti Vandan Adhiniyam) provides 33% reservation for women in Lok Sabha, State Assemblies, and Delhi Assembly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following is NOT a feature of a secular state like India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "There is no official religion for the Indian state." },
            { id: "b", text: "All citizens have freedom to profess and practise any religion." },
            { id: "c", text: "The Constitution prohibits discrimination on grounds of religion." },
            { id: "d", text: "The state cannot intervene to ban untouchability or social evils within religions." },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Indian secularism explicitly empowers the state to intervene in religious practices to ensure equality (such as abolishing untouchability).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which factors have weakened the rigid old caste hierarchy in modern India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Urbanisation and occupational mobility" },
            { id: "b", text: "Growth of literacy and education" },
            { id: "c", text: "Work of social reformers like Phule, Gandhiji, Ambedkar, and Periyar" },
            { id: "d", text: "Constitutional ban on untouchability" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "All four socioeconomic and constitutional forces have steadily eroded traditional caste rigidity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In India, no parliamentary constituency has a clear majority of one single caste.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Because no constituency is single-caste dominated, every candidate needs support across multiple castes and communities to win.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the term 'Sexual Division of Labour' describe in society?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Equal pay for identical factory jobs" },
            { id: "b", text: "A system where all unpaid housework is done or organised by women while men work primarily outside the home" },
            { id: "c", text: "Reservation of 33% parliamentary seats for women" },
            { id: "d", text: "Prohibition of women from voting" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Sexual division of labour reflects social stereotypes rather than biology—women's domestic work goes unpaid and unvalued while men dominate public economic roles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Communal politics rests on the flawed idea that religion is the principal basis of social community.\nReason (R): When state power is used to establish the domination of one religious group over all others, it denies equal citizenship and threatens democracy.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Communalism assumes followers of one religion belong to a single community with identical secular interests and can escalate into majoritarianism or communal violence.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What did Mahatma Gandhi mean when he remarked that \"religion can never be separated from politics\"?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "India should declare one official state religion" },
            { id: "b", text: "Politics must be guided by ethical and moral values drawn from all religions, not narrow sectarian dogma" },
            { id: "c", text: "Only priests should contest Lok Sabha elections" },
            { id: "d", text: "Religious minorities should lose voting rights" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Gandhiji used 'religion' here to signify universal moral ethics common to all faiths, insisting politics without morality becomes corrupt and oppressive.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: The Equal Remuneration Act of 1976 mandates that equal wages should be paid to men and women for equal work.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Although the Equal Remuneration Act (1976) legally requires equal pay for equal work, gender wage gaps still persist in many informal and formal sectors.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately capture the two-way relationship between caste and politics in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Parties often factor in caste composition when choosing candidates and forming ministries" },
            { id: "b", text: "Universal adult franchise forced political leaders to mobilise and respect previously marginalised castes" },
            { id: "c", text: "Politics shapes caste too, pushing caste groups to form broader coalitions and negotiate with other communities" },
            { id: "d", text: "Every Indian voter blindly votes for a candidate of their own caste regardless of party or performance" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Both caste in politics and politics in caste operate simultaneously; however, voters weigh party loyalty, leadership performance, and economic interests rather than voting purely by caste.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Political Parties",
      description:
        "Functions and necessity of political parties, party systems, ECI criteria for National and State parties, challenges (dynasty, money/muscle, lack of choice), and reforms.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Why We Need Political Parties</h2>
        <p>A <strong>political party</strong> has three components: <strong>leaders, active members, and followers</strong>. Parties perform 7 essential functions: (1) Contest elections, (2) Put forward policies/programmes, (3) Make laws, (4) Form &amp; run governments, (5) Play the role of <strong>Opposition</strong>, (6) Shape public opinion, and (7) Provide access to government machinery and welfare schemes.</p>

        <h2>2. Party Systems &amp; ECI Recognition Criteria</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Election Commission of India (ECI) Criteria / Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>One-Party / Two-Party / Multi-Party</strong></td>
              <td>China (One-party, Communist); USA &amp; UK (Two-party); India (Multi-party with alliances like NDA, INDIA)</td>
            </tr>
            <tr>
              <td><strong>State (Regional) Party</strong></td>
              <td>Secures at least <strong>6%</strong> of total votes in State Legislative Assembly election AND wins at least <strong>2 seats</strong></td>
            </tr>
            <tr>
              <td><strong>National Party</strong></td>
              <td>Secures at least <strong>6%</strong> of total votes in Lok Sabha elections (or Assembly elections in 4 states) AND wins at least <strong>4 seats</strong> in Lok Sabha</td>
            </tr>
            <tr>
              <td><strong>Major National Parties (NCERT 2023+)</strong></td>
              <td>BJP, INC, BSP, CPI(M), AAP, National People's Party (NPP)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Challenges &amp; Reforms — Solved Board Q&amp;A</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Challenges Faced by Political Parties</span>
          <ol>
            <li><strong>Lack of internal democracy</strong> (concentration of power at top, no membership registers or internal elections).</li>
            <li><strong>Dynastic succession</strong> (family members inherit top leadership unfairly).</li>
            <li><strong>Growing role of money and muscle power</strong> (tickets given to rich candidates or criminals).</li>
            <li><strong>Lack of meaningful choice</strong> to voters due to shrinking ideological differences.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Reforms Already Implemented to Clean Up Parties</span>
          <p><strong>Answer:</strong> (1) <strong>Anti-Defection Law:</strong> Constitution amended so any MP/MLA changing parties loses their seat; (2) <strong>Supreme Court Affidavit Rule:</strong> Every candidate must file an affidavit disclosing property and pending criminal cases; (3) <strong>ECI Order:</strong> Parties must hold organisational elections and file Income Tax returns.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Suggestions for Further Reform</span>
          <p><strong>Answer:</strong> Regulate internal affairs by law, mandate a <strong>1/3rd minimum ticket quota for women</strong>, introduce state funding of elections, and increase public pressure via petitions, media, and citizen participation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Why Is No Party System Ideal for Every Country?</span>
          <p><strong>Answer:</strong> Party systems evolve over a long time depending on a nation's social diversity, history, and electoral laws; India's multi-party system reflects its vast social and geographical diversity.</p>
        </div>
      `,
      questions: [
        {
          text: "To be recognised as a 'National Party' by the Election Commission of India, a party must secure at least 6% of total votes in Lok Sabha (or 4 State Assembly elections) AND win at least:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 seats in the Lok Sabha" },
            { id: "b", text: "4 seats in the Lok Sabha" },
            { id: "c", text: "10 seats in the Lok Sabha" },
            { id: "d", text: "2 seats in a State Assembly" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "National party status requires >= 6% valid votes (LS or 4 states) plus at least 4 Lok Sabha seats.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which constitutional measure prevents elected MPs and MLAs from switching parties for personal gain after winning elections?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Right to Information Act" },
            { id: "b", text: "Anti-Defection Law" },
            { id: "c", text: "Mandatory Candidate Affidavit" },
            { id: "d", text: "State Funding of Elections" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The Anti-Defection Law (10th Schedule) disqualifies MPs or MLAs who defect from the party on whose ticket they were elected.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are the three structural components of a political party?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The leaders" },
            { id: "b", text: "The active members" },
            { id: "c", text: "The followers" },
            { id: "d", text: "The Supreme Court judges" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "A political party consists of leaders, active members, and followers; judges remain independent.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The Supreme Court of India made it mandatory for every election candidate to file an affidavit detailing their property and criminal cases pending against them.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The Supreme Court mandated candidate affidavits to curb money and muscle power and inform voters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which countries exemplify a 'Two-Party System', where power generally alternates between two dominant parties?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "China and North Korea" },
            { id: "b", text: "The United States of America (USA) and the United Kingdom (UK)" },
            { id: "c", text: "India and Belgium" },
            { id: "d", text: "Italy and Israel" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "China is a one-party system, India has a multiparty system, and the USA and UK are classic examples of two-party systems.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: In a parliamentary democracy, what essential role does the Opposition party play?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It rubber-stamps every government bill without debate" },
            { id: "b", text: "It voices alternative views, criticises government failures or wrong policies, and mobilises public opinion" },
            { id: "c", text: "It dissolves the Election Commission after elections" },
            { id: "d", text: "It appoints Supreme Court judges directly" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Parties that lose elections sit in Opposition, keeping the ruling government accountable through parliamentary questioning, policy critique, and offering voters an alternative.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which set correctly identifies the four major internal and systemic challenges faced by political parties in India and globally?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Excessive voter turnout, high literacy, zero campaign cost, and strict term limits" },
            { id: "b", text: "Lack of internal democracy, dynastic succession, growing role of money and muscle power, and lack of meaningful ideological choice" },
            { id: "c", text: "Absence of written constitutions and refusal to accept election symbols" },
            { id: "d", text: "Banning coalition governments and independent candidates" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "NCERT identifies those exact four challenges: top-down concentration without internal elections, family/dynastic control, money-muscle influence, and converging policies reducing voter choice.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: The Election Commission of India passed an order making it necessary for political parties to hold their organisational elections and file their income tax returns.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Alongside the Anti-Defection Law and mandatory candidate affidavits, the Election Commission mandated organisational elections and tax filings to improve transparency.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which vital functions do political parties perform in a representative democracy?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Contesting elections and presenting distinct policies and programmes to voters" },
            { id: "b", text: "Playing a decisive role in making laws and forming and running governments" },
            { id: "c", text: "Shaping public opinion and giving citizens access to government machinery and welfare schemes" },
            { id: "d", text: "Abolishing periodic elections permanently after winning once" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Political parties contest elections, aggregate policies, enact laws, form governments/oppositions, shape opinion, and connect citizens to welfare delivery.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Outcomes of Democracy",
      description:
        "Accountable, responsive and legitimate government, economic growth vs. inequality reduction, accommodation of social diversity, and dignity & freedom of citizens.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Assessing Democracy</h2>
        <p>Why do we prefer democracy over dictatorship even though democracies take longer to make decisions? Democracy is better because it promotes equality among citizens, enhances the <strong>dignity of the individual</strong>, improves decision quality through deliberation, resolves conflicts peacefully, and allows room to <strong>correct mistakes</strong>.</p>

        <h2>2. Five Outcomes Matrix</h2>
        <table>
          <thead>
            <tr>
              <th>Outcome Dimension</th>
              <th>Democracy's Record &amp; Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Accountable, Responsive &amp; Legitimate</strong></td>
              <td>Regular free/fair elections, open public debate, <strong>transparency</strong> (citizens can examine decision-making procedures, e.g., RTI). Legitimate because it is the <strong>people's own government</strong></td>
            </tr>
            <tr>
              <td><strong>2. Economic Growth &amp; Development</strong></td>
              <td>Dictatorships show slightly higher average growth rates, yet the gap with poor democracies is negligible—and economic growth depends on population size, global situation, and cooperation</td>
            </tr>
            <tr>
              <td><strong>3. Reduction of Inequality &amp; Poverty</strong></td>
              <td>Democracies guarantee <strong>political equality</strong> (one person, one vote, one value), but have NOT been very successful in reducing growing <strong>economic inequality</strong></td>
            </tr>
            <tr>
              <td><strong>4. Accommodation of Social Diversity</strong></td>
              <td>Requires two conditions: (a) Majority must always work with the minority; (b) Rule by majority must NOT become rule by majority community (religion/race/language)</td>
            </tr>
            <tr>
              <td><strong>5. Dignity &amp; Freedom of Citizens</strong></td>
              <td>Stands far superior to any other form—recognised legal &amp; moral equality for women and disadvantaged castes (even if struggles continue)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is Delay in Democratic Decision-Making Actually Worth It?</span>
          <p><strong>Answer:</strong> Non-democratic rulers skip deliberation and pass orders quickly, but such decisions may be unacceptable to people and cause resistance. Democracy follows deliberation and negotiation, so its decisions are more acceptable and effective long-term.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Are Public Complaints a Sign of Democracy's Success?</span>
          <p><strong>Answer:</strong> As people experience some benefits of democracy, their expectations rise and they critique power-holders publicly. That citizens have transformed from passive <em>subjects</em> into active, questioning <em>citizens</em> proves democracy's success!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Transparency in Democracy</span>
          <p><strong>Answer:</strong> Transparency means a citizen has the right and the means to examine whether a decision was taken through correct norms and procedures—a feature largely absent in non-democratic regimes.</p>
        </div>
      `,
      questions: [
        {
          text: "Which feature makes democracy decisively superior to dictatorship regarding citizens' status?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Guaranteed fastest GDP growth" },
            { id: "b", text: "Complete elimination of economic inequality" },
            { id: "c", text: "Dignity, freedom, and political equality of citizens" },
            { id: "d", text: "Instant decision-making without debate" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Democracy stands much superior in promoting dignity and freedom of individuals and guaranteeing political equality.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does 'transparency' in a democratic government mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Decisions are taken secretly by top ministers" },
            { id: "b", text: "Citizens have the right and means to examine the process of decision-making" },
            { id: "c", text: "Only the ruling party can access government files" },
            { id: "d", text: "Elections are held once in twenty years" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Transparency ensures citizens can check whether decisions followed due rules and procedures.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which two conditions must a democracy satisfy to successfully accommodate social diversity?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The majority always needs to work with the minority so governments represent a general view." },
            { id: "b", text: "Rule by majority must not become rule by the majority community (religion, race, or language)." },
            { id: "c", text: "Minorities should be barred from voting." },
            { id: "d", text: "Every citizen must belong to the same religion." },
          ],
          correctAnswers: ["a", "b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Majority-minority cooperation and ensuring every person has a chance of being in the majority at some point are essential for accommodating diversity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Constant complaints and rising expectations from citizens show that democracy is failing completely.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Public expectations and critical awareness show that people have evolved from passive subjects into empowered citizens—a testimony to democracy's success.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are decisions taken by democratic governments often more acceptable and effective even though they may take more time than authoritarian orders?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because citizens are forbidden from reading laws" },
            { id: "b", text: "Because democratic decisions follow due procedures, deliberation, and negotiation with stakeholders" },
            { id: "c", text: "Because democracies never hold parliamentary debates" },
            { id: "d", text: "Because military decrees are faster and always permanent" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Taking time to follow transparent norms and public debate reduces impulsive errors and earns broad public legitimacy when policies are implemented.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Democracies have been much more successful in establishing regular, free elections than in reducing sharp economic inequalities.\nReason (R): A small number of ultra-rich individuals continue to hold a highly disproportionate share of national wealth and income even in many democratic countries.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "While democracies achieve political equality (one person, one vote, one value), economic inequality often widens as wealth concentrates at the top and incomes of the poorest stagnate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which trio of core qualities best defines the expected political outcome of a democratic government towards its citizens?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Secretive, hereditary, and absolute" },
            { id: "b", text: "Accountable, responsive, and legitimate" },
            { id: "c", text: "Military, unopposed, and censored" },
            { id: "d", text: "Technocratic, unelected, and permanent" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Democracy's most fundamental political outcome is producing an Accountable (answerable via elections/RTI), Responsive (attentive to citizens' needs), and Legitimate (people's own) government.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Non-democratic regimes frequently suppress or turn a blind eye to internal social differences, whereas democracies evolve procedures to negotiate and accommodate them peacefully.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. No society can eliminate social conflicts forever, yet democracy teaches citizens to respect differences and resolve disputes through negotiation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately summarise the real-world outcomes of democracy regarding human dignity, equality, and economic development?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Democracy stands far superior to any other regime in promoting the dignity and freedom of the individual" },
            { id: "b", text: "Although dictatorships show slightly higher average historical growth rates, democracies do not lag behind non-democracies in economic development" },
            { id: "c", text: "Legal and moral recognition of women's rights and disadvantaged castes makes struggles against discrimination stronger" },
            { id: "d", text: "Democracy automatically eliminates all poverty overnight without public policy" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Democracy uniquely safeguards dignity and gives marginalised groups legal footing to demand equality, while matching dictatorships closely in economic outcomes among developing nations.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};

export const CLASS10_ECONOMICS: SeedSubjectSpec = {
  name: "Social Science — Economics",
  description:
    "Understanding Economic Development (NCERT Class 10 Economics) — Development & HDI, Sectors of Indian Economy, Money & Credit, Globalisation, and Consumer Rights.",
  books: [
    {
      title: "Class 10 Economics — Indicators, Sectors, Credit & Globalisation Guide",
      author: "EduPulse Social Science Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "Board exam handbook covering PCI/HDI/BMI, Primary/Secondary/Tertiary & MGNREGA, RBI/SHGs, MNCs/WTO/Liberalisation, and COPRA 1986 consumer courts.",
      fileName: "class10-economics-board-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Chapters 1 - 5: Key Concepts & Formulas",
          lines: [
            "1. Development: Per Capita Income = Total Income / Population. BMI = Weight(kg) / Height^2(m^2) (<18.5 undernourished, >25 overweight). UNDP HDI: Health + Education + Income.",
            "2. Sectors: GDP = value of FINAL goods/services only. Organised vs. Unorganised; MGNREGA 2005 (100 days guaranteed wage employment).",
            "3. Money & Credit: Double coincidence of wants -> Fiat money & Demand deposits; RBI supervises formal sector; Collateral & Terms of credit; Grameen Bank & SHGs.",
            "4. Globalisation: MNCs, Foreign Investment, Liberalisation (1991), WTO, SEZs, Fair Globalisation.",
            "5. Consumer Rights: COPRA 1986 -> 3-tier Redressal (District <= 1 Cr, State 1-10 Cr, National > 10 Cr); ISI, Agmark, Hallmark.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 Economics — Complete Board Revision Exam",
      description:
        "Board-style assessment covering Development, Sectors of Economy, Money & Credit, Globalisation, and Consumer Rights.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
    },
  ],
  chapters: [
    {
      title: "Development",
      description:
        "Conflicting developmental goals, income vs. non-material goals, World Bank Per Capita Income, UNDP Human Development Index (HDI), and sustainability.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Comparing Countries</h2>
        <p>Different persons can have different as well as <strong>conflicting</strong> developmental goals (e.g., an industrialist wants more dams for electricity, while displaced tribals oppose losing their land). Beyond income, people seek equal treatment, freedom, security, and respect.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">World Bank vs. UNDP Human Development Report (HDI)</span>
          <ul>
            <li><strong>World Bank (Per Capita Income):</strong> Total national income divided by total population. Useful average, yet <strong>hides income disparities</strong>!</li>
            <li><strong>UNDP HDI (Broader &amp; Better):</strong> Compares countries on <strong>Life Expectancy at birth (Health)</strong>, <strong>Mean Years of Schooling / Literacy (Education)</strong>, and <strong>Per Capita Income (PPP $)</strong>.</li>
            <li><strong>Body Mass Index (BMI):</strong> <span class="note-formula">Weight (kg) / [Height (m)]<sup>2</sup></span>. Below <strong>18.5</strong> = undernourished; above <strong>25</strong> = overweight.</li>
          </ul>
        </div>

        <h2>2. State Comparison &amp; Sustainability</h2>
        <table>
          <thead>
            <tr>
              <th>Indicator</th>
              <th>Why Haryana vs. Kerala Illustrates Income Limits</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Per Capita Income</strong></td>
              <td>Haryana ranks higher than Kerala</td>
            </tr>
            <tr>
              <td><strong>Infant Mortality Rate (IMR) &amp; Literacy</strong></td>
              <td><strong>Kerala</strong> has much lower IMR and higher Net Attendance Ratio because of superior <strong>public health &amp; education facilities</strong>! ("Money in your pocket cannot buy a pollution-free environment or protect you from infectious diseases.")</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — "The Earth Has Enough for Everyone's Need, Not Greed"</span>
          <p><strong>Answer:</strong> Groundwater in India is being overused in agriculturally prosperous Punjab/Western UP and hard-rock plateaus (nearly 1/3rd of districts). Crude oil reserves may last ~50 years. <strong>Sustainable development</strong> demands conserving renewable and non-renewable resources for future generations.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Are Public Facilities Cheaper and Essential?</span>
          <p><strong>Answer:</strong> Providing collective security, public schools, PDS ration shops, and clean water/sanitation jointly for a locality is far cheaper and more equitable than each family hiring private services individually.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Calculating &amp; Interpreting Average Income Trap</span>
          <p><strong>Answer:</strong> Two countries with identical average income of &#8377;10,000 can look totally different: Country A (9,500; 10,500; 9,800; 10,200) is equitable, while Country B (500; 500; 500; 38,500) hides extreme poverty behind one rich citizen.</p>
        </div>
      `,
      questions: [
        {
          text: "Which organisation publishes the Human Development Report (HDI) comparing countries on health, education, and per capita income?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "World Bank" },
            { id: "b", text: "UNDP (United Nations Development Programme)" },
            { id: "c", text: "IMF" },
            { id: "d", text: "WTO" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The UNDP publishes the Human Development Report using health (life expectancy), education, and per capita income.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Kerala has a much lower Infant Mortality Rate than Haryana primarily because:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kerala has higher per capita income" },
            { id: "b", text: "Kerala has adequate provision of basic public health and educational facilities" },
            { id: "c", text: "Kerala has more heavy industries" },
            { id: "d", text: "Kerala has zero rainfall" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Strong public healthcare, nutrition (PDS), and education give Kerala superior human development outcomes despite lower per capita income than Haryana.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which indicators are included in computing the UNDP Human Development Index (HDI)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Per Capita Income" },
            { id: "b", text: "Life expectancy at birth (Health)" },
            { id: "c", text: "Educational levels / Mean years of schooling" },
            { id: "d", text: "Number of military bases" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "HDI combines per capita income, health (life expectancy), and education indicators.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If a person's Body Mass Index (BMI) is 17.2, they are classified as undernourished.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A BMI below 18.5 indicates undernourishment; 18.5 to 25 is normal; above 25 is overweight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which single criterion does the World Bank use in its World Development Reports to classify countries into high-income and low-income categories?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Literacy Rate" },
            { id: "b", text: "Per Capita Income (Average Income)" },
            { id: "c", text: "Infant Mortality Rate" },
            { id: "d", text: "Body Mass Index" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The World Bank classifies nations primarily using Per Capita Income (total national income divided by total population).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Industrialists may welcome a large hydroelectric dam for cheap electricity, whereas local tribal families displaced from their ancestral forest homes strongly oppose it. What fundamental principle of development does this illustrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Everyone in a nation shares identical development goals" },
            { id: "b", text: "Different persons can have different as well as conflicting developmental goals—what is development for one may be destructive for another" },
            { id: "c", text: "Dams never generate electricity" },
            { id: "d", text: "Income is the only goal citizens care about" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Development goals vary across individuals and social groups and often conflict directly when one group's gain displaces another's livelihood.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What vital economic concept is underscored by the statement: \"We have not inherited the world from our forefathers — we have borrowed it from our children\"?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rapid depletion of crude oil reserves for short-term profit" },
            { id: "b", text: "Sustainability of development—using renewable and non-renewable resources responsibly without compromising future generations" },
            { id: "c", text: "Foreign exchange speculation" },
            { id: "d", text: "Double counting in GDP" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sustainable development warns against over-exploiting groundwater beyond natural recharge and exhausting finite fossil fuels without developing renewable alternatives.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: While Per Capita Income is useful for comparing averages across countries, it conceals severe inequalities in how income is actually distributed among citizens.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Two countries with the exact same average income can look vastly different if one distributes income fairly and the other concentrates wealth among a tiny elite.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which non-material goals and public facilities do citizens value alongside personal income for genuine development?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Equal treatment, freedom, security, and mutual respect" },
            { id: "b", text: "A pollution-free environment, clean drinking water, and reliable public healthcare" },
            { id: "c", text: "Accessible quality schools and safe working conditions" },
            { id: "d", text: "Eliminating all public hospitals and schools so only private billionaires survive" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Money alone cannot buy a pollution-free environment, protection from infectious disease, or social respect; collective public facilities remain vital.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Sectors of the Indian Economy",
      description:
        "Primary, Secondary, and Tertiary sectors; GDP calculation (final goods); disguised unemployment & MGNREGA 2005; Organised vs. Unorganised; Public vs. Private sectors.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Three Economic Sectors</h2>
        <table>
          <thead>
            <tr>
              <th>Sector</th>
              <th>Activity &amp; Examples</th>
              <th>Role in India's GDP &amp; Employment</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Primary (Agriculture &amp; Related)</strong></td>
              <td>Exploiting natural resources (farming, dairy, fishing, forestry, mining)</td>
              <td>Employs ~40%+ of workforce, yet contributes lowest share of GDP &rArr; widespread <strong>disguised unemployment</strong> (underemployment)!</td>
            </tr>
            <tr>
              <td><strong>Secondary (Industrial)</strong></td>
              <td>Transforming natural products into manufactured goods (sugar, textiles, steel)</td>
              <td>Generates value-added goods</td>
            </tr>
            <tr>
              <td><strong>Tertiary (Service)</strong></td>
              <td>Services supporting production &amp; consumers (transport, banking, teaching, IT, healthcare)</td>
              <td><strong>Largest contributor to India's GDP</strong> today!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Counting GDP Without Double Counting &amp; MGNREGA 2005</span>
          <ul>
            <li><strong>GDP Rule:</strong> Sum the value of <strong>final goods and services</strong> produced within a country in a given year—never add intermediate goods (like wheat and flour separately from biscuit value) to avoid double counting.</li>
            <li><strong>MGNREGA 2005 ("Right to Work"):</strong> Guarantees <strong>100 days of wage employment</strong> per year to all able/needy rural households in 625+ districts; if the government fails to provide work within 15 days, it pays an <strong>unemployment allowance</strong>!</li>
          </ul>
        </div>

        <h2>2. Organised vs. Unorganised &amp; Public vs. Private</h2>
        <ul>
          <li><strong>Organised Sector:</strong> Registered with government, fixed working hours, overtime pay, paid leave, provident fund, medical benefits, job security.</li>
          <li><strong>Unorganised Sector:</strong> Small/scattered units outside government control; low irregular wages, no paid leave or job security—needs protection through minimum wages, cheap credit, and raw-material support.</li>
          <li><strong>Public Sector:</strong> Government-owned (Railways, Post Office) aiming at public welfare; <strong>Private Sector:</strong> Profit-driven (TISCO, Reliance).</li>
        </ul>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is the Tertiary Sector Rising Rapidly in India?</span>
          <p><strong>Answer:</strong> (1) Basic services (hospitals, schools, police, courts, banks) are vital in a developing country; (2) Agriculture &amp; industry growth drives demand for transport, storage, and trade; (3) Rising incomes boost eating out, tourism, private hospitals/schools; (4) IT &amp; communication services have exploded globally.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Disguised Unemployment Explained</span>
          <p><strong>Answer:</strong> When more people work on a small farm than actually needed (e.g., 5 family members working where 2 could produce the exact same output), removing the extra 3 does not reduce total output—their hidden idleness is <em>disguised unemployment</em>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Creating More Rural &amp; Semi-Rural Jobs</span>
          <p><strong>Answer:</strong> Build irrigation canals/wells (enabling 2nd/3rd crops), rural roads &amp; cold storages, cheap agricultural bank credit, and agro-processing units (dal mills, honey collection, food processing).</p>
        </div>
      `,
      questions: [
        {
          text: "Which sector has become the largest contributor to India's Gross Domestic Product (GDP) in recent decades?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Primary sector" },
            { id: "b", text: "Secondary sector" },
            { id: "c", text: "Tertiary sector" },
            { id: "d", text: "Mining sector" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The Tertiary (service) sector contributes the largest share to India's GDP, even though Primary still employs the largest workforce.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under MGNREGA 2005, how many days of guaranteed wage employment in a year are promised to rural households?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50 days" },
            { id: "b", text: "100 days" },
            { id: "c", text: "150 days" },
            { id: "d", text: "200 days" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "MGNREGA 2005 guarantees 100 days of wage employment per year in rural areas.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which benefits are characteristic of the Organised Sector?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Security of employment and formal appointment letter" },
            { id: "b", text: "Fixed working hours and extra pay for overtime" },
            { id: "c", text: "Paid leave, provident fund, and medical benefits" },
            { id: "d", text: "Complete exemption from government labour laws" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Organised sector enterprises are registered and strictly follow government labour regulations like PF, paid leave, and fixed hours.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: While calculating GDP, the value of both intermediate goods and final goods is added together.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Only FINAL goods and services are counted in GDP because the value of intermediate goods is already embedded in the final product.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Economic activities such as farming, dairy, fishing, mining, and forestry—which produce goods directly by exploiting natural resources—belong to which sector?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Primary Sector" },
            { id: "b", text: "Secondary Sector" },
            { id: "c", text: "Tertiary Sector" },
            { id: "d", text: "Quaternary Sector only" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "The Primary (agriculture and related) sector forms the base for all other products by directly harnessing natural resources.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Laxmi owns two hectares of unirrigated farmland, and all five members of her family work on it year-round even though two of them could take outside jobs without lowering farm output. What type of unemployment is occurring?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Frictional unemployment" },
            { id: "b", text: "Disguised unemployment (Underemployment)" },
            { id: "c", text: "Open educated unemployment" },
            { id: "d", text: "Technological unemployment" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In disguised unemployment (underemployment), more people appear visibly employed on a task than are actually required, so each worker operates below full potential.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why are only the values of FINAL goods and services—and NOT intermediate goods like wheat and flour—counted when calculating Gross Domestic Product (GDP)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Intermediate goods have zero market price" },
            { id: "b", text: "The price of final goods already includes the value of all intermediate inputs used to make them; counting both would cause double counting" },
            { id: "c", text: "Intermediate goods are produced only outside India" },
            { id: "d", text: "Final goods are excluded from the Tertiary sector" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "For example, a biscuit's final price already incorporates the wheat and flour used to bake it; adding intermediate values separately would inflate GDP artificially.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Under MGNREGA 2005, if the government fails in its duty to provide guaranteed rural employment within 15 days, it must pay an unemployment allowance to the applicant.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. MGNREGA 2005 legally guarantees the 'Right to Work' in 625+ districts for 100 days per year, backed by an unemployment allowance if work is not provided.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately contrast the Public Sector and the Private Sector?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In the Public Sector, the government owns most assets and delivers services guided primarily by social welfare" },
            { id: "b", text: "Indian Railways and India Post are examples of Public Sector enterprises" },
            { id: "c", text: "In the Private Sector (such as Tata Iron & Steel Co. or Reliance), asset ownership and production lie with private individuals or companies driven by profit" },
            { id: "d", text: "Private companies build free rural bridges and subsidised ration shops for every village at a financial loss" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Infrastructure with massive upfront capital and low direct returns (railways, rural roads, public health, ration distribution) is funded by the Public Sector because profit-driven private firms would charge unaffordable prices or avoid it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Money and Credit",
      description:
        "Barter & double coincidence of wants, modern currency & demand deposits, RBI functions, formal vs. informal credit, terms of credit (collateral), and Self-Help Groups (SHGs).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Evolution of Money</h2>
        <p>Barter required a <strong>double coincidence of wants</strong> (both parties agreeing to buy and sell each other's goods). <strong>Money</strong> acts as a universal medium of exchange. Modern money includes paper notes &amp; coins (authorised by Govt of India, issued solely by the <strong>Reserve Bank of India</strong>) and <strong>Demand Deposits</strong> in banks (withdrawable on demand via <strong>cheques</strong> or UPI/cards).</p>

        <h2>2. Loan Activities of Banks &amp; Terms of Credit</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Banks Earn &amp; Terms of Credit</span>
          <ul>
            <li>Banks keep only a small fraction of cash (~15% in India) to pay daily withdrawers and lend out the remaining deposits—earning profit from the difference between <strong>higher interest charged to borrowers</strong> and <strong>lower interest paid to depositors</strong>.</li>
            <li><strong>Terms of Credit:</strong> Interest rate + <strong>Collateral</strong> (asset pledged as security like land, building, vehicle, bank deposits) + Documentation + Mode of repayment.</li>
            <li><strong>Debt Trap:</strong> When crop failure or crisis prevents repayment, a borrower sells assets or takes fresh high-interest loans, sinking worse off than before.</li>
          </ul>
        </div>

        <h2>3. Formal vs. Informal Credit &amp; Self-Help Groups (SHGs)</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Formal Sector (Banks &amp; Cooperatives)</th>
              <th>Informal Sector (Moneylenders, Traders, Relatives)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Supervision</strong></td>
              <td>Supervised by <strong>RBI</strong> (checks cash reserve &amp; ensures loans go to small farmers/industries too)</td>
              <td>No supervising authority!</td>
            </tr>
            <tr>
              <td><strong>Interest &amp; Collateral</strong></td>
              <td>Low affordable rates; requires collateral &amp; paperwork</td>
              <td>Very high interest rates; unfair recovery; no paperwork</td>
            </tr>
            <tr>
              <td><strong>Access Issue</strong></td>
              <td colspan="2">Rich urban households get ~85%+ from formal sector, while poor rural households rely heavily on informal lenders because they lack collateral!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Self-Help Groups (SHGs) — Empowering Rural Women</span>
          <p>An SHG brings together <strong>15–20 neighbourhood women</strong> who pool small regular savings (&#8377;25–&#8377;100+). Members take small low-interest loans from the group; after 1–2 years of regular saving, the group becomes eligible for a <strong>bank loan without individual collateral</strong>—breaking the moneylender grip and creating a platform to discuss health, nutrition, and domestic violence (inspired by Prof. Muhammad Yunus's <strong>Grameen Bank of Bangladesh</strong>).</p>
        </div>

        <h2>4. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Is Cheap and Affordable Credit Crucial for Country's Development?</span>
          <p><strong>Answer:</strong> High borrowing costs eat up most of a farmer's or small entrepreneur's earnings, pushing them into debt traps. Cheap formal credit allows people to grow crops, set up small workshops, buy equipment, and raise incomes.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Why Are Demand Deposits Considered Money?</span>
          <p><strong>Answer:</strong> Demand deposits share the essential feature of money: payments can be made directly via cheques or digital transfers from the bank account without needing physical cash.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How RBI Regulates Formal Lenders</span>
          <p><strong>Answer:</strong> RBI monitors that banks maintain a minimum cash balance, checks that banks lend not just to profit-making big businesses but also to small cultivators, small-scale industries, and small borrowers, and collects periodic lending reports.</p>
        </div>
      `,
      questions: [
        {
          text: "Which authority issues currency notes on behalf of the Central Government in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "State Bank of India" },
            { id: "b", text: "Ministry of Finance" },
            { id: "c", text: "Reserve Bank of India (RBI)" },
            { id: "d", text: "NITI Aayog" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "In India, the Reserve Bank of India issues currency notes on behalf of the Central Government.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is 'collateral' in a loan agreement?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A government subsidy on interest" },
            { id: "b", text: "An asset owned by the borrower pledged as a guarantee to the lender until the loan is repaid" },
            { id: "c", text: "A written cheque used to withdraw savings" },
            { id: "d", text: "A group of 20 women saving together" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Collateral (land, building, vehicle, deposits) is a security guarantee that the lender can sell if the borrower defaults.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which advantages do Self-Help Groups (SHGs) provide to rural poor women?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Help borrowers overcome the lack of collateral to get bank loans" },
            { id: "b", text: "Provide timely loans at reasonable interest rates" },
            { id: "c", text: "Foster financial self-reliance and provide a forum to discuss social issues like health and domestic violence" },
            { id: "d", text: "Charge higher interest than village moneylenders" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "SHGs pool savings, offer low-interest loans, unlock bank credit without individual collateral, and empower women socially.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Money eliminates the need for a double coincidence of wants in economic transactions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Acting as a medium of exchange, money lets anyone sell goods for cash and buy whatever they need separately.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are deposits held in bank savings or current accounts referred to as 'demand deposits'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because banks demand extra gold coins every month" },
            { id: "b", text: "Because depositors have the right to withdraw the money on demand whenever they need it" },
            { id: "c", text: "Because deposits remain locked permanently for 50 years" },
            { id: "d", text: "Because only the Reserve Bank Governor can withdraw them" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Since deposits in bank accounts can be withdrawn on demand via ATM, cheque, or bank counter, they are called demand deposits and serve alongside currency as modern money.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Small rural borrowers frequently fall into a severe 'debt trap' when borrowing from informal moneylenders.\nReason (R): Informal lenders charge very high interest rates with no RBI supervision, causing loan repayments to exceed income and forcing borrowers to sell land or assets.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Exorbitant interest rates, arbitrary terms, and crop failures leave small farmers (like Swapna in NCERT's case study) worse off than before borrowing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do commercial banks generate their primary income while mediating between depositors and borrowers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By printing unlimited new 500-rupee notes in every branch" },
            { id: "b", text: "They keep a small cash reserve (about 15% in India) for daily withdrawals, lend the rest at a higher interest rate than what they pay depositors, and earn the interest spread" },
            { id: "c", text: "They charge zero interest on loans and 50% fees on withdrawals" },
            { id: "d", text: "They confiscate all demand deposits every December" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Banks retain a fraction of deposits as liquid cash for routine withdrawals and channel major funds into loans; the difference between lending interest and deposit interest is their main revenue.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: A cheque is a paper instructing a bank to pay a specific amount from the issuer's account to the person named on the cheque, enabling cashless settlement.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Demand deposits share the essential payment feature of money because cheques and digital transfers settle transactions directly without physical currency notes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which elements together comprise the 'Terms of Credit' in a formal loan agreement?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Interest rate charged on the loan" },
            { id: "b", text: "Collateral (asset pledged as security)" },
            { id: "c", text: "Documentation requirements and mode/schedule of repayment" },
            { id: "d", text: "The borrower's favourite cricket team" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Interest rate, collateral, documentation, and repayment mode jointly form the Terms of Credit, which vary widely between formal banks/cooperatives and informal lenders.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Globalisation and the Indian Economy",
      description:
        "MNCs and global production chains, foreign trade vs. foreign investment, 1991 Liberalisation, WTO, Special Economic Zones (SEZs), and struggle for Fair Globalisation.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; MNC Interlinking</h2>
        <p><strong>Globalisation</strong> is the rapid integration or interconnection between countries through foreign trade and foreign investment by <strong>Multinational Corporations (MNCs)</strong>. MNCs set up factories and offices near markets, where skilled/unskilled labour is cheap, and where government policies favour them. They interlink production by: (1) setting up factories directly, (2) forming <strong>joint ventures</strong> with local firms, (3) <strong>buying up local companies</strong> (e.g., Cargill Foods bought Parakh Foods), and (4) placing orders with small dispersed producers worldwide (garments, footwear, sports goods).</p>

        <h2>2. Factors Enabling Globalisation &amp; 1991 Reforms</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Technology + Liberalisation + WTO</span>
          <ul>
            <li><strong>Technology:</strong> Containerisation for ships, cheaper air cargo, internet, and telecommunications enable instant global design, outsourcing (BPOs, call centres), and delivery.</li>
            <li><strong>Trade Barriers &amp; 1991 Liberalisation:</strong> Post-1947 India placed import taxes (trade barriers) and quotas to protect infant domestic industries. From <strong>1991</strong>, India adopted <strong>Liberalisation</strong>—removing barriers to foreign trade and investment so Indian firms would compete globally and improve quality.</li>
            <li><strong>WTO (World Trade Organisation):</strong> Establishes rules for international trade (~160+ members) to liberalise trade, though critics point out developed countries unfairly retain high agricultural subsidies while pushing developing countries to cut barriers.</li>
          </ul>
        </div>

        <h2>3. Impact in India &amp; Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Uneven Impact of Globalisation in India</span>
          <p><strong>Answer:</strong> <strong>Winners:</strong> Well-off consumers (greater choice, lower prices, better quality), top Indian MNCs (Tata Motors, Infosys, Ranbaxy, Asian Paints, Sundaram Fasteners), and IT/service professionals. <strong>Losers:</strong> Small manufacturers (batteries, plastics, toys, dairy) wiped out by cheap imports, and workers facing "flexible" temporary hiring with less job security.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — What Are Special Economic Zones (SEZs)?</span>
          <p><strong>Answer:</strong> Industrial zones built by central/state governments with world-class electricity, water, roads, and storage, offering <strong>5-year tax exemptions</strong> and flexible labour rules to attract foreign companies.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — How Can Government Ensure 'Fair Globalisation'?</span>
          <p><strong>Answer:</strong> By enforcing labour laws strictly, supporting small producers with infrastructure/credit until they become competitive, using selective trade barriers when needed, and teaming up with other developing nations at the WTO against unfair rich-country subsidies.</p>
        </div>
      `,
      questions: [
        {
          text: "Removing barriers or restrictions set by the government on foreign trade and foreign investment is known as:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nationalisation" },
            { id: "b", text: "Liberalisation" },
            { id: "c", text: "Protectionism" },
            { id: "d", text: "Barter system" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Liberalisation refers to removing government trade and investment barriers, initiated broadly in India in 1991.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Money spent by an MNC to buy assets such as land, buildings, machines, and other equipment in a foreign country is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Trade barrier" },
            { id: "b", text: "Foreign investment" },
            { id: "c", text: "Taxation" },
            { id: "d", text: "Subsidy" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Investment made by MNCs in productive assets abroad is called foreign investment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which ways do MNCs commonly use to spread and interlink their production across countries?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Setting up partnerships / joint ventures with local companies" },
            { id: "b", text: "Buying up local companies and expanding production" },
            { id: "c", text: "Placing orders for production with small local producers" },
            { id: "d", text: "Banning internet and container transport" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "MNCs expand via joint ventures, acquisitions, and global outsourcing orders, while relying heavily on IT and container shipping.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Tax on imports is an example of a trade barrier.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Import duties raise the price of imported goods to regulate or restrict foreign competition—hence a trade barrier.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which international organisation works to liberalise international trade and enforce multilateral rules on trade barriers among member nations?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "World Health Organisation (WHO)" },
            { id: "b", text: "World Trade Organisation (WTO)" },
            { id: "c", text: "Reserve Bank of India (RBI)" },
            { id: "d", text: "UNESCO" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Started at the initiative of developed countries, the WTO sets rules for international trade and monitors trade liberalisation across member economies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Why did India impose strict barriers on foreign trade and investment in the 1950s–1960s after Independence, before initiating liberalisation in 1991?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To protect fledgling domestic Indian industries from being wiped out by foreign competition while importing only essentials like machinery and fertilisers" },
            { id: "b", text: "Because India had zero factories or crops to sell" },
            { id: "c", text: "Because containers and ships did not exist in 1950" },
            { id: "d", text: "To encourage foreign monopolies to take over Indian farms" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Infant-industry protection shielded emerging Indian producers until 1991, when policymakers judged Indian firms ready to compete globally and raise quality.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What are Special Economic Zones (SEZs) established by central and state governments in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Protected wildlife sanctuaries banning all factories" },
            { id: "b", text: "Industrial zones equipped with world-class utilities where companies setting up production units receive an initial five-year tax exemption to attract FDI" },
            { id: "c", text: "Rural areas restricted solely to subsistence farming" },
            { id: "d", text: "District consumer courts handling defective goods claims" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "SEZs provide world-class power, water, roads, and storage alongside five-year tax holidays and flexible labour rules to draw multinational investment.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Rapid advances in Information and Communication Technology (ICT), the Internet, and containerised cargo transport have been key drivers accelerating globalisation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Containers drastically cut port-handling costs and shipping times, while telecommunications and the Internet allow instant global service delivery and coordination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately capture the uneven impact of globalisation in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Well-off urban consumers enjoy wider choice, improved quality, and competitive prices" },
            { id: "b", text: "Top Indian firms (such as Tata Motors, Infosys, and Asian Paints) have themselves expanded as multinationals" },
            { id: "c", text: "Many small domestic producers (e.g., toys, batteries, plastics) and casual workers have faced stiff competition and job insecurity" },
            { id: "d", text: "Every small workshop and informal labourer in India received permanent lifetime high-wage contracts from MNCs" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Globalisation created big winners among skilled professionals, urban buyers, and leading Indian corporations, while squeezing vulnerable small manufacturers and contract workers—calling for fairer globalisation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Consumer Rights",
      description:
        "Consumer exploitation, COPRA 1986 & 2019 updates, Six Consumer Rights, Three-tier Quasi-Judicial Redressal, and Quality Logos (ISI, Agmark, Hallmark).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Consumer Movement</h2>
        <p>Consumers face exploitation through underweight goods, adulteration, hoarding, black-marketing, false advertising, and refusal of after-sales service. In India, the consumer movement arose in the 1960s against food shortages and hoarding, culminating in the landmark <strong>Consumer Protection Act (COPRA) in 1986</strong> (updated in 2019). <strong>24 December</strong> is celebrated as <strong>National Consumers' Day</strong> in India (15 March is World Consumer Rights Day).</p>

        <h2>2. Six Consumer Rights &amp; Quality Certification Logos</h2>
        <table>
          <thead>
            <tr>
              <th>Consumer Right</th>
              <th>Protection / Real-Life Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Right to Safety</strong></td>
              <td>Protection against hazardous goods/services (e.g., LPG cylinders, pressure cookers, medicines, defective electrical wiring)</td>
            </tr>
            <tr>
              <td><strong>2. Right to be Informed</strong></td>
              <td>Details on ingredients, price (<strong>MRP</strong>), batch number, manufacturing &amp; expiry dates; strengthened by <strong>RTI Act (2005)</strong></td>
            </tr>
            <tr>
              <td><strong>3. Right to Choose</strong></td>
              <td>Freedom to select any brand/service without forced bundling (e.g., gas dealer forcing stove purchase)</td>
            </tr>
            <tr>
              <td><strong>4. Right to Seek Redressal</strong></td>
              <td>Compensation or replacement against unfair trade practices in consumer courts</td>
            </tr>
            <tr>
              <td><strong>5. Right to Represent</strong></td>
              <td>Right to be heard in consumer forums / courts</td>
            </tr>
            <tr>
              <td><strong>6. Right to Consumer Education</strong></td>
              <td>Awareness of rights and duties (<em>Jago Grahak Jago</em>)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Quality Logos &amp; Three-Tier Redressal Machinery</span>
          <ul>
            <li><strong>ISI Mark:</strong> Industrial &amp; electrical appliances, cement, LPG cylinders, helmets (mandatory for safety-critical items).</li>
            <li><strong>Agmark:</strong> Agricultural products (honey, spices, edible oils, pulses).</li>
            <li><strong>Hallmark:</strong> Gold and silver jewellery purity.</li>
            <li><strong>Three-Tier Consumer Courts (COPRA):</strong> <strong>District Commission</strong> (claims up to &#8377;1 crore), <strong>State Commission</strong> (&#8377;1 crore to &#8377;10 crore), <strong>National Commission</strong> (above &#8377;10 crore).</li>
          </ul>
        </div>

        <h2>3. Solved Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 1 — Why Are Rules &amp; Regulations Needed in the Marketplace?</span>
          <p><strong>Answer:</strong> Individual consumers are often in a weak position against powerful companies and misleading ads; without laws, sellers shift blame to buyers when defective goods cause injury or financial loss.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 2 — Duties of a Responsible Consumer</span>
          <p><strong>Answer:</strong> Always insist on a <strong>cash memo/bill</strong>, verify MRP and expiry date, check ISI/Agmark/Hallmark logos, never fall for fake prize traps, and file genuine complaints with Consumer Protection Councils or courts.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Q&amp;A 3 — Example of Right to Choose Violation</span>
          <p><strong>Answer:</strong> If a cooking-gas agency forces a customer to buy a gas stove from them as a condition for getting a new gas connection, it violates the customer's <strong>Right to Choose</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which quality certification mark should you look for when buying pure honey or spices?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ISI" },
            { id: "b", text: "Agmark" },
            { id: "c", text: "Hallmark" },
            { id: "d", text: "ISO 9001" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Agmark certifies agricultural food commodities (spices, honey, edible oils); ISI is for industrial goods; Hallmark is for jewellery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On which date is National Consumers' Day celebrated in India to mark the enactment of COPRA 1986?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15 March" },
            { id: "b", text: "24 December" },
            { id: "c", text: "2 October" },
            { id: "d", text: "26 January" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "India observes 24 December as National Consumers' Day because Parliament enacted COPRA on 24 December 1986.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which duties make a consumer well-protected when shopping?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Insisting on a cash memo / GST bill" },
            { id: "b", text: "Checking MRP, manufacturing date, and expiry date" },
            { id: "c", text: "Checking standard certification marks (ISI, Agmark, Hallmark)" },
            { id: "d", text: "Paying above MRP without questioning" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Taking a cash memo, verifying dates/MRP, and checking certification logos empower consumers to enforce their rights.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Under COPRA, consumers can seek redressal through a three-tier quasi-judicial machinery at District, State, and National levels.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "COPRA established District, State, and National Consumer Disputes Redressal Commissions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under the updated Consumer Protection Act (COPRA 2019), which consumer court handles claims exceeding ₹1 crore and up to ₹10 crore?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "District Commission" },
            { id: "b", text: "State Commission" },
            { id: "c", text: "National Commission" },
            { id: "d", text: "Gram Panchayat" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation:
            "Under the three-tier quasi-judicial hierarchy (updated in 2019), District Commissions hear claims up to ₹1 crore, State Commissions handle ₹1 crore to ₹10 crore, and the National Commission hears claims above ₹10 crore.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: A local cooking-gas dealer refuses to issue a new LPG connection unless the customer also buys a gas stove from that same shop. Which consumer right is being violated?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Right to Safety" },
            { id: "b", text: "Right to Choose" },
            { id: "c", text: "Right to Consumer Education" },
            { id: "d", text: "Right to Constitutional Remedies" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Forcing bundled purchases removes the customer's freedom to select products/services independently, directly violating the Right to Choose.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does the Right to Information (RTI Act, 2005) complement and strengthen consumer protection in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It forces buyers to pay above the printed MRP" },
            { id: "b", text: "It empowers citizens to demand transparent information about government services, public utilities, and official actions alongside product-level disclosures" },
            { id: "c", text: "It abolishes Agmark and Hallmark certification" },
            { id: "d", text: "It replaces cash memos with verbal promises" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "While COPRA ensures product disclosures (ingredients, MRP, expiry) under the Right to be Informed, the RTI Act 2005 extends citizen transparency rights to public departments and civic services.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: The Hallmark logo certifies the purity of gold and silver jewellery, whereas the ISI mark certifies safety-critical electrical appliances, cement, and LPG cylinders.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Hallmark verifies precious metal purity, ISI covers industrial/electrical safety goods, and Agmark certifies agricultural food items.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which mandatory consumer-information details must appear on packaged consumer goods under the Right to be Informed?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Maximum Retail Price (MRP) inclusive of all taxes" },
            { id: "b", text: "Date of manufacture and expiry / best-before date" },
            { id: "c", text: "Batch number, net quantity, and list of ingredients" },
            { id: "d", text: "The shopkeeper's personal bank account balance" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Packaged goods must legally display MRP, manufacturing/expiry dates, batch number, ingredients, and manufacturer address so buyers can make informed choices and seek redressal if defective.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
