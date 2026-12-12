import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS1_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "सारंगी (Sarangi, NCERT Class 1) — सभी 5 इकाइयों के 19 पाठ, मात्रा ज्ञान, शब्द-अर्थ तालिकाएँ, कहानियाँ, कविताएँ और प्रश्न-उत्तर।",
  books: [
    {
      title: "Class 1 Sarangi Hindi — Complete Matra, Shabd-Arth & Story Guide",
      author: "EduPulse Primary Hindi Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Hindi",
      description:
        "Complete Class 1 Sarangi (Hindi) companion covering all 19 lessons across Units 1-5 with matra rules, word meanings, morals, and practice Q&A.",
      fileName: "class1-sarangi-hindi-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1: Parivaar (Ch. 1 - 5)",
          lines: [
            "1. Meena ka Parivaar: Joint family love, elders (Dada-Dadi, Chacha, Mata-Pita), Diwakar and Meena.",
            "2. Dada-Dadi: Respecting grandparents, joyful rhyming poem on Dada and Dadi.",
            "3. Reena ka Din: Daily healthy routine from morning wake-up to bedtime.",
            "4. Rani Bhi: Equal love for sister Rani and brother Ramesh; doing things together.",
            "5. Mithai: Squirrel, Donkey, Rabbit, Elephant and Fox deciding their favourite sweets; sharing.",
          ],
        },
        {
          heading: "Unit 2 & 3: Jeev-Jantu & Hamara Khaan-Paan (Ch. 6 - 12)",
          lines: [
            "6. Teen Saathi: Friendship among Elephant, Goat, and Rabbit helping each other.",
            "7. Waah Mere Ghode: Playful horse song, rhythm, and action words.",
            "8. Khatre mein Saanp: Nature awareness - snake trapped or in danger, saving animals safely.",
            "9. Aaloo ki Sadak: Clever story of a boy carrying a sack of potatoes with a hole to mark the way.",
            "10. Jhoolam-Jhooli: Joy of swinging on swings in the garden and courtyard.",
            "11. Bhutte: Roasted corn (bhutta) in monsoon, sweet and salty taste.",
            "12. Phooli Roti: How wheat turns into flour, dough, and soft puffed roti on tawa.",
          ],
        },
        {
          heading: "Unit 4 & 5: Tyohar, Mela & Prakriti (Ch. 13 - 19)",
          lines: [
            "13. Mela: Village fair sights, rides, sweets, toys, and staying safe with elders.",
            "14. Barkha aur Megha: Raindrops, dark clouds, paper boats, and cool weather.",
            "15. Holi: Festival of colours, gulal, singing, and spreading happiness.",
            "16. Janamdiwas par Ped Lagao: Planting a sapling on birthdays to protect nature.",
            "17. Hawa: Invisible breeze moving leaves, kites, and cooling us.",
            "18. Kitni Pyaari hai ye Duniya: Gratitude for sun, moon, trees, rivers, and flowers.",
            "19. Chaand ka Baccha: Loving lullaby poem about the moon, stars, and crescent moon.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 1 Hindi — सारंगी इकाई 1 व 2 परीक्षा (पाठ 1-9)",
      description:
        "परिवार, जीव-जंतु, मात्रा और शब्द-अर्थ पर आधारित प्रथम इकाई परीक्षा (पाठ 1 से 9)।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "मीना का परिवार",
        "दादा-दादी",
        "रीना का दिन",
        "रानी भी",
        "मिठाई",
        "तीन साथी",
        "वाह मेरे घोड़े",
        "खतरे में साँप",
        "आलू की सड़क",
      ],
    },
    {
      title: "Class 1 Hindi — सारंगी इकाई 3, 4 व 5 परीक्षा (पाठ 10-19)",
      description:
        "खान-पान, मेला, त्योहार और प्रकृति पर आधारित द्वितीय इकाई परीक्षा (पाठ 10 से 19)।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "झूलम-झूली",
        "भुट्टे",
        "फूली रोटी",
        "मेला",
        "बरखा और मेघा",
        "होली",
        "जन्मदिवस पर पेड़ लगाओ",
        "हवा",
        "कितनी प्यारी है ये दुनिया",
        "चाँद का बच्चा",
      ],
    },
  ],
  chapters: [
    {
      title: "मीना का परिवार",
      description:
        "इकाई 1 (परिवार), पाठ 1 — संयुक्त परिवार के सदस्य, आपसी प्रेम, आ की मात्रा (ा) और ई की मात्रा (ी) का अभ्यास।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>मीना का परिवार</strong> पाठ हमें एक प्यारे संयुक्त परिवार से मिलाता है। मीना के घर में दादा-दादी, माता-पिता, चाचा, भाई दिवाकर और छोटी बहन सब मिल-जुलकर प्यार से रहते हैं।</p>
        <ul>
          <li>परिवार के सदस्यों के नाम और रिश्ते पहचानना।</li>
          <li><strong>आ (ा)</strong> और <strong>ई (ी)</strong> की मात्रा वाले शब्दों को पढ़ना व लिखना।</li>
          <li>परिवार में बड़ों का सम्मान और एक-दूसरे की मदद करना सीखना।</li>
        </ul>

        <h2>2. पाठ का मुख्य सार</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मीना के परिवार में कौन-कौन हैं?</span>
          <p>मीना के परिवार में कुल <strong>सात सदस्य</strong> हैं—दादा जी, दादी जी, माता जी, पिता जी, चाचा जी, मीना और उसका छोटा भाई <strong>दिवाकर</strong>। मीना दिवाकर से बहुत प्यार करती है और उसके साथ खेलती है।</p>
        </div>

        <h2>3. शब्द-अर्थ और मात्रा अभ्यास तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ / पहचान</th>
              <th>मात्रा का ध्यान</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>परिवार</strong></td><td>घर में साथ रहने वाले लोग</td><td>प + रि (इ) + वा (आ) + र</td></tr>
            <tr><td><strong>दादा-दादी</strong></td><td>पिता के माता-पिता</td><td>आ (ा) और ई (ी) की मात्रा</td></tr>
            <tr><td><strong>चाचा</strong></td><td>पिता के छोटे भाई</td><td>च + आ + च + आ</td></tr>
            <tr><td><strong>प्यार</strong></td><td>स्नेह, दुलार</td><td>आधा प + या + र</td></tr>
            <tr><td><strong>साथ-साथ</strong></td><td>मिलकर</td><td>दोहरा शब्द</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर (अभ्यास उदाहरण)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — पाठ बोध</span>
          <p><strong>प्रश्न:</strong> मीना के भाई का क्या नाम है?</p>
          <p><strong>उत्तर:</strong> मीना के छोटे भाई का नाम <strong>दिवाकर</strong> है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — मात्रा पहचान</span>
          <p><strong>प्रश्न:</strong> 'माता', 'दादा', 'चाचा' में कौन-सी मात्रा बार-बार आई है?</p>
          <p><strong>उत्तर:</strong> इन सभी शब्दों में <strong>आ (ा)</strong> की मात्रा आई है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — विलोम (उलटे) शब्द</span>
          <p><strong>प्रश्न:</strong> इनके उलटे शब्द बताओ: <em>छोटा, दादा, माता</em>।</p>
          <p><strong>उत्तर:</strong> छोटा &harr; <strong>बड़ा</strong> | दादा &harr; <strong>दादी</strong> | माता &harr; <strong>पिता</strong>।</p>
        </div>

        <h2>5. नैतिक शिक्षा व ध्यान रखने योग्य बातें</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सीख व सावधानी</span>
          <ul>
            <li>परिवार के सभी सदस्यों की मदद करनी चाहिए और बड़ों को प्रणाम करना चाहिए।</li>
            <li>लिखते समय <strong>इ (ि)</strong> (बाईं ओर से) और <strong>ई (ी)</strong> (दाईं ओर से) की मात्रा में अंतर याद रखें।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "मीना का परिवार — मात्रा और रिश्तों का चार्ट",
          description: "आ, इ, ई की मात्रा और परिवार के रिश्तों का त्वरित अभ्यास।",
          htmlContent: `
            <h2>रिश्ते और मात्रा अभ्यास</h2>
            <ul>
              <li><strong>आ की मात्रा:</strong> दादा, माता, चाचा, मामा, नाना</li>
              <li><strong>ई की मात्रा:</strong> दादी, नानी, चाची, मामी, मीना</li>
              <li><strong>इ की मात्रा:</strong> पिता, दिवाकर, परिवार</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "मीना के छोटे भाई का क्या नाम था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रमेश" },
            { id: "b", text: "दिवाकर" },
            { id: "c", text: "सोहन" },
            { id: "d", text: "राजू" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पाठ के अनुसार मीना के छोटे भाई का नाम दिवाकर है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'दादा' शब्द में किस स्वर की मात्रा लगी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "इ (ि)" },
            { id: "b", text: "आ (ा)" },
            { id: "c", text: "उ (ु)" },
            { id: "d", text: "ए (े)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "दादा = द + ा + द + ा, इसमें आ (ा) की मात्रा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मीना अपने परिवार के साथ मिल-जुलकर रहती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मीना का पूरा परिवार एक साथ प्यार से रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "उन शब्दों को चुनें जिनमें 'ई (ी)' की मात्रा आई है:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दादी" },
            { id: "b", text: "मीना" },
            { id: "c", text: "नानी" },
            { id: "d", text: "दादा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "दादी, मीना और नानी में बड़ी ई (ी) की मात्रा है, जबकि दादा में आ (ा) की मात्रा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मीना का परिवार' पाठ में मीना के परिवार में कुल कितने सदस्य रहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सात (7)" },
            { id: "b", text: "तीन (3)" },
            { id: "c", text: "दो (2)" },
            { id: "d", text: "दस (10)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "मीना के संयुक्त परिवार में दादा जी, दादी जी, माता जी, पिता जी, चाचा जी, मीना और छोटा भाई दिवाकर—कुल 7 सदस्य रहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पिताजी के छोटे भाई को परिवार में क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चाचा जी" },
            { id: "b", text: "नाना जी" },
            { id: "c", text: "मामा जी" },
            { id: "d", text: "दादा जी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "पिताजी के छोटे भाई को चाचा जी कहते हैं, जबकि माँ के पिता को नाना जी और माँ के भाई को मामा जी कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मात्राओं के सही नियम के अनुसार, 'छोटी इ (ि)' और 'बड़ी ई (ी)' की मात्रा का कौन-सा कथन बिल्कुल सही है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "इ (ि) की मात्रा अक्षर के बाईं ओर से और ई (ी) की मात्रा दाईं ओर से लगती है" },
            { id: "b", text: "दोनों मात्राएँ केवल अक्षर के नीचे लगती हैं" },
            { id: "c", text: "ई (ी) की मात्रा हमेशा अक्षर के बाईं ओर से लगती है" },
            { id: "d", text: "दोनों मात्राओं में कोई अंतर नहीं होता" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "लिखते समय छोटी इ (ि) की मात्रा अक्षर के बाईं तरफ (जैसे 'दिवाकर') और बड़ी ई (ी) की मात्रा दाईं तरफ (जैसे 'मीना', 'दादी') लगती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'छोटा' का विलोम (उलटा) शब्द 'बड़ा' और 'माता' का विलोम शब्द 'पिता' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! छोटा-बड़ा, दादा-दादी और माता-पिता सही विलोम (उलटे शब्द) जोड़े हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "परिवार में अच्छे संस्कार दिखाने वाली सभी सही बातें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बड़ों को रोज़ सुबह प्रणाम और नमस्ते करना" },
            { id: "b", text: "छोटे भाई-बहन के साथ प्यार से खेलना" },
            { id: "c", text: "घर के छोटे कामों में सबकी मदद करना" },
            { id: "d", text: "बिना पूछे दूसरों की किताबें फाड़ देना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बड़ों का सम्मान, छोटों से प्यार और काम में हाथ बँटाना अच्छे पारिवारिक संस्कार हैं। किताबें फाड़ना गलत आदत है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "दादा-दादी",
      description:
        "इकाई 1, पाठ 2 — दादा-दादी पर मधुर कविता, तुकांत (मिलते-जुलते) शब्द और बुजुर्गों के प्रति सम्मान।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>दादा-दादी</strong> एक प्यारी कविता है जो हमें बताती है कि हमारे घर में दादा और दादी कितने प्यारे और खास होते हैं! दादा जी हमें घुमाने ले जाते हैं और दादी जी मीठी कहानियाँ सुनाती हैं।</p>
        <ul>
          <li>कविता को लय और हाव-भाव के साथ गाना।</li>
          <li><strong>तुकांत (Rhyming) शब्द</strong> पहचानना सीखना।</li>
          <li>दादा-दादी व नाना-नानी की सेवा और सम्मान करना।</li>
        </ul>

        <h2>2. कविता का भाव और मुख्य बिंदु</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">दादा-दादी का प्यार</span>
          <p>कविता में बच्चा अपने एक दादा और एक दादी के बारे में खुशी से बताता है। वे दोनों बच्चों के सबसे अच्छे दोस्त होते हैं—प्यार करते हैं, अच्छी आदतें सिखाते हैं और कहानियाँ सुनाते हैं।</p>
        </div>

        <h2>3. शब्द-अर्थ व तुकांत शब्द तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>तुकांत (मिलता-जुलता) शब्द</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>दादा</strong></td><td>पिताजी के पिता</td><td>आधा, सादा</td></tr>
            <tr><td><strong>दादी</strong></td><td>पिताजी की माता</td><td>शादी, वादी</td></tr>
            <tr><td><strong>नाना</strong></td><td>माँ के पिता</td><td>गाना, खाना, आना</td></tr>
            <tr><td><strong>नानी</strong></td><td>माँ की माता</td><td>पानी, कहानी, रानी</td></tr>
            <tr><td><strong>प्यारी</strong></td><td>दुलारी</td><td>न्यारी, क्यारी</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — रिश्ते पहचानो</span>
          <p><strong>प्रश्न:</strong> माँ के पिता को क्या कहते हैं और माँ की माता को क्या कहते हैं?</p>
          <p><strong>उत्तर:</strong> माँ के पिता को <strong>नाना जी</strong> और माँ की माता को <strong>नानी जी</strong> कहते हैं।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — तुकांत शब्द बनाओ</span>
          <p><strong>प्रश्न:</strong> 'नानी' और 'नाना' के दो-दो मिलते-जुलते शब्द लिखो।</p>
          <p><strong>उत्तर:</strong> नानी &rarr; <strong>पानी, कहानी</strong> | नाना &rarr; <strong>गाना, जाना</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — दादा-दादी की मदद</span>
          <p><strong>प्रश्न:</strong> हम अपने दादा-दादी को खुश कैसे रख सकते हैं?</p>
          <p><strong>उत्तर:</strong> रोज़ उन्हें नमस्ते कहकर, उनके पास बैठकर बातें करके और छोटा-मोटा सामान (जैसे चश्मा या पानी) लाकर हम उन्हें खुश रख सकते हैं।</p>
        </div>

        <h2>5. नैतिक शिक्षा व अभ्यास टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें!</span>
          <ul>
            <li>तुकांत शब्दों के आखिरी अक्षर की आवाज एक जैसी होती है (जैसे <em>कहानी - पानी</em>)।</li>
            <li>घर के बुजुर्गों से हमेशा मीठी आवाज़ में बात करें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "माँ के पिता को क्या कहा जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दादा जी" },
            { id: "b", text: "नाना जी" },
            { id: "c", text: "चाचा जी" },
            { id: "d", text: "मामा जी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "माँ के पिता को नाना जी और पिता के पिता को दादा जी कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कहानी' शब्द से मिलता-जुलता (तुकांत) शब्द कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कमल" },
            { id: "b", text: "पानी" },
            { id: "c", text: "सूरज" },
            { id: "d", text: "पेड़" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'कहानी' और 'पानी' दोनों के अंत में 'नी' की ध्वनि आती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हमें अपने दादा-दादी की बात ध्यान से सुननी चाहिए और उनका आदर करना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बड़ों का आदर करना और उनकी सेवा करना अच्छी आदत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'गाना' के सही तुकांत (मिलते-जुलते) शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आना" },
            { id: "b", text: "खाना" },
            { id: "c", text: "मेला" },
            { id: "d", text: "जाना" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "आना, खाना और जाना सभी के अंत में 'ना' है, इसलिए ये 'गाना' के तुकांत शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "माँ की माता जी को प्यार से क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नानी जी" },
            { id: "b", text: "दादी जी" },
            { id: "c", text: "चाची जी" },
            { id: "d", text: "बुआ जी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "माँ की माता जी को नानी जी और पिता की माता जी को दादी जी कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'प्यारी' शब्द का सही अर्थ क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दुलारी (बहुत अच्छी लगने वाली)" },
            { id: "b", text: "कड़वी" },
            { id: "c", text: "गुस्से वाली" },
            { id: "d", text: "सूखी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'प्यारी' का अर्थ दुलारी या बहुत स्नेही होता है, जैसे प्यारी दादी जी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "दिए गए शब्दों में से तुकांत (मिलती-जुलती ध्वनि वाले) शब्दों का सही जोड़ा कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "न्यारी - क्यारी और आधा - सादा" },
            { id: "b", text: "दादा - कहानी और प्यारी - खाना" },
            { id: "c", text: "नानी - सादा और गाना - क्यारी" },
            { id: "d", text: "चश्मा - दादी और पानी - आधा" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "तुकांत शब्दों के अंत की आवाज़ एक जैसी होती है—'न्यारी-क्यारी' के अंत में 'री' और 'आधा-सादा' के अंत में 'दा/धा' की लय मिलती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "दादा-दादी बच्चों को प्यार करते हैं, मीठी कहानियाँ सुनाते हैं और अच्छी आदतें सिखाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बिल्कुल सही! दादा-दादी बच्चों के सबसे प्यारे दोस्त और मार्गदर्शक होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अपने दादा-दादी को खुश रखने के सभी अच्छे तरीके चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रोज़ सुबह उन्हें मीठी आवाज़ में नमस्ते कहना" },
            { id: "b", text: "माँगने पर उन्हें चश्मा या पानी का गिलास लाकर देना" },
            { id: "c", text: "उनके पास बैठकर ध्यान से उनकी कहानियाँ सुनना" },
            { id: "d", text: "उनके पास बहुत तेज़ आवाज़ में चिल्लाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मीठा बोलना, छोटे कामों में मदद करना और कहानियाँ सुनना दादा-दादी को बहुत खुश करता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "रीना का दिन",
      description:
        "इकाई 1, पाठ 3 — रीना की सुबह से रात तक की दिनचर्या, अच्छी आदतें, समय और क्रिया शब्द।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>रीना का दिन</strong> पाठ हमें सिखाता है कि सुबह जल्दी उठकर नहाने, पढ़ने, खेलने और समय पर सोने से हमारा पूरा दिन कितना अच्छा बीतता है!</p>
        <ul>
          <li>सुबह, दोपहर, शाम और रात की <strong>दिनचर्या</strong> समझना।</li>
          <li>साफ-सफाई और अच्छी आदतों का महत्व जानना।</li>
          <li><strong>क्रिया शब्द</strong> (उठना, नहाना, खाना, पढ़ना, खेलना) पहचानना।</li>
        </ul>

        <h2>2. रीना की पूरी दिनचर्या</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">रीना सुबह से रात तक क्या करती है?</span>
          <ol>
            <li>रीना सुबह सूरज निकलने से पहले उठती है और ब्रश व स्नान करके तैयार होती है।</li>
            <li>वह घर में बड़ों को प्रणाम करती है, नाश्ता करती है और समय पर स्कूल जाती है।</li>
            <li>स्कूल में मन लगाकर पढ़ती है और मित्रों के साथ खेलती है।</li>
            <li>शाम को हाथ-पैर धोकर गृहकार्य करती है और रात को भोजन करके समय पर सो जाती है।</li>
          </ol>
        </div>

        <h2>3. समय व अच्छी आदतें तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>समय</th>
              <th>काम / क्रिया</th>
              <th>अच्छी आदत</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>सुबह (प्रातः)</strong></td><td>उठना, ब्रश करना, नहाना</td><td>दाँत साफ रखना, समय पर स्कूल जाना</td></tr>
            <tr><td><strong>दोपहर</strong></td><td>भोजन करना, आराम करना</td><td>खाना चबाकर खाना, पानी पीना</td></tr>
            <tr><td><strong>शाम</strong></td><td>खेलना, पढ़ाई करना</td><td>खेलने के बाद हाथ-मुँह धोना</td></tr>
            <tr><td><strong>रात</strong></td><td>रात्रि भोजन, सोना</td><td>सोने से पहले ब्रश करना</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — सही क्रम</span>
          <p><strong>प्रश्न:</strong> सही क्रम में लगाओ: <em>स्कूल जाना, ब्रश करना, सुबह उठना</em>।</p>
          <p><strong>उत्तर:</strong> 1. सुबह उठना &rarr; 2. ब्रश करना &rarr; 3. स्कूल जाना।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — दिन में कितनी बार ब्रश?</span>
          <p><strong>प्रश्न:</strong> हमें दिन में कितनी बार ब्रश करना चाहिए?</p>
          <p><strong>उत्तर:</strong> हमें दिन में <strong>दो बार</strong>—सुबह उठने के बाद और रात को सोने से पहले—ब्रश करना चाहिए।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — शब्द बनाओ</span>
          <p><strong>प्रश्न:</strong> 'रीना', 'दिन', 'स्कूल' में कौन-सी मात्राएँ हैं?</p>
          <p><strong>उत्तर:</strong> रीना में <strong>ई (ी)</strong> व <strong>आ (ा)</strong>; दिन में <strong>इ (ि)</strong>; स्कूल में <strong>ऊ (ू)</strong> की मात्रा है।</p>
        </div>

        <h2>5. सीख व सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">स्वस्थ दिनचर्या नियम</span>
          <ul>
            <li>रात को देर तक जागने से सुबह आँख नहीं खुलती, इसलिए समय पर सोएँ।</li>
            <li>खाने से पहले साबुन से हाथ धोना कभी न भूलें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "सुबह उठने के बाद सबसे अच्छी आदत क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ब्रश करना और नहाना" },
            { id: "b", text: "बिना मुँह धोए खेलना" },
            { id: "c", text: "रात तक सोना" },
            { id: "d", text: "किताबें फेंकना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सुबह उठकर ब्रश करना और नहाना शरीर को साफ और ताज़ा रखता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रात में आकाश में हमें क्या दिखाई देता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तेज़ धूप वाला सूरज" },
            { id: "b", text: "चाँद और तारे" },
            { id: "c", text: "इंद्रधनुष" },
            { id: "d", text: "दोपहर की धूप" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रात के समय आकाश में चाँद और तारे चमकते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हमें खाना खाने से पहले हाथ धोने चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हाथ धोने से हाथों की गंदगी और कीटाणु साफ हो जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से सभी अच्छी आदतों को चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "समय पर स्कूल जाना" },
            { id: "b", text: "दिन में दो बार ब्रश करना" },
            { id: "c", text: "नाखून दाँतों से काटना" },
            { id: "d", text: "बड़ों को नमस्ते करना" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "समय पर स्कूल जाना, दो बार ब्रश करना और बड़ों को नमस्ते करना अच्छी आदतें हैं। नाखून काटना बुरी आदत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हमें दिन में कम से कम कितनी बार दाँतों को ब्रश करना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दो बार (सुबह उठकर और रात को सोने से पहले)" },
            { id: "b", text: "सप्ताह में एक बार" },
            { id: "c", text: "कभी नहीं" },
            { id: "d", text: "केवल छुट्टी वाले दिन" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सुबह उठने के बाद और रात में सोने से पहले—दिन में दो बार ब्रश करने से दाँत साफ और मज़बूत रहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रीना की दिनचर्या को सही क्रम में लगाएँ: (1) स्कूल जाना, (2) सुबह जल्दी उठना, (3) ब्रश व स्नान करना।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 -> 3 -> 1" },
            { id: "b", text: "1 -> 2 -> 3" },
            { id: "c", text: "3 -> 1 -> 2" },
            { id: "d", text: "2 -> 1 -> 3" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सबसे पहले रीना सुबह उठती है (2), फिर ब्रश व स्नान करती है (3), और नाश्ता करके स्कूल जाती है (1)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'रीना', 'दिन' और 'स्कूल'—इन तीनों शब्दों में लगी मात्राओं का सही मिलान कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रीना (ई ी, आ ा) | दिन (इ ि) | स्कूल (ऊ ू)" },
            { id: "b", text: "रीना (इ ि) | दिन (ऊ ू) | स्कूल (ई ी)" },
            { id: "c", text: "तीनों शब्दों में केवल आ (ा) की मात्रा है" },
            { id: "d", text: "तीनों शब्दों में कोई मात्रा नहीं है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'रीना' में ई (ी) और आ (ा), 'दिन' में छोटी इ (ि), और 'स्कूल' में बड़े ऊ (ू) की मात्रा लगी है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "रात को बहुत देर तक जागने से सुबह आँख समय पर खुलती है और हम दिन भर तरोताज़ा रहते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "रात में देर तक जागने से सुबह उठने में आलस आता है, इसलिए हमेशा समय पर सो जाना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "रीना की दिनचर्या से जुड़े सभी 'क्रिया शब्द' (काम बताने वाले शब्द) चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उठना" },
            { id: "b", text: "नहाना" },
            { id: "c", text: "पढ़ना" },
            { id: "d", text: "बस्ता" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "उठना, नहाना और पढ़ना किसी काम के होने को बताते हैं (क्रिया शब्द), जबकि 'बस्ता' एक वस्तु का नाम है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "रानी भी",
      description:
        "इकाई 1, पाठ 4 — रानी और उसके भाई रमेश की कहानी, भाई-बहन की बराबरी और साथ-साथ खेलने व पढ़ने की खुशी।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>रानी भी</strong> एक बहुत ही सुंदर कहानी है! इसमें छोटी बहन <strong>रानी</strong> अपने बड़े भाई <strong>रमेश</strong> की तरह ही स्कूल जाना, पढ़ना और हर काम करना चाहती है।</p>
        <ul>
          <li>भाई-बहन के बीच प्रेम और <strong>समानता (बराबरी)</strong> का महत्व समझना।</li>
          <li><strong>भी</strong> शब्द के प्रयोग से वाक्य बनाना सीखना।</li>
          <li><strong>र</strong> अक्षर और <strong>ई (ी)</strong> / <strong>ए (े)</strong> की मात्रा का अभ्यास करना।</li>
        </ul>

        <h2>2. कहानी का सार</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">रानी हर जगह भाई के साथ!</span>
          <p>रमेश और रानी भाई-बहन हैं। रमेश रोज़ स्कूल जाता है—तो <strong>रानी भी</strong> स्कूल जाना चाहती है। रमेश चित्र बनाता है—<strong>रानी भी</strong> चित्र बनाती है। माँ-पापा दोनों को बराबर प्यार करते हैं और दोनों साथ मिलकर पढ़ते-खेलते हैं।</p>
        </div>

        <h2>3. शब्द-अर्थ व व्याकरण अभ्यास तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ / प्रयोग</th>
              <th>उदाहरण वाक्य</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>भी</strong></td><td>उसी की तरह / साथ ही</td><td>रमेश पढ़ता है, रानी <strong>भी</strong> पढ़ती है।</td></tr>
            <tr><td><strong>भाई-बहन</strong></td><td>माता-पिता के बेटा और बेटी</td><td>रमेश और रानी भाई-बहन हैं।</td></tr>
            <tr><td><strong>रंग</strong></td><td>लाल, नीला, पीला आदि</td><td>रानी रंग से चित्र भरती है।</td></tr>
            <tr><td><strong>साथ</strong></td><td>एक साथ मिलकर</td><td>दोनों साथ खाना खाते हैं।</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — कहानी से प्रश्न</span>
          <p><strong>प्रश्न:</strong> कहानी में रानी के भाई का क्या नाम है?</p>
          <p><strong>उत्तर:</strong> रानी के भाई का नाम <strong>रमेश</strong> है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — 'भी' लगाकर वाक्य पूरा करो</span>
          <p><strong>प्रश्न:</strong> दादा जी बाग में टहलते हैं। दादी जी ______ टहलती हैं।</p>
          <p><strong>उत्तर:</strong> दादी जी <strong>भी</strong> टहलती हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — समान अक्षर पहचान</span>
          <p><strong>प्रश्न:</strong> 'रानी' और 'रमेश' दोनों नाम किस अक्षर से शुरू होते हैं?</p>
          <p><strong>उत्तर:</strong> दोनों नाम <strong>र</strong> अक्षर से शुरू होते हैं। (जैसे: रथ, रस, रात)।</p>
        </div>

        <h2>5. नैतिक शिक्षा व अभ्यास टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें!</span>
          <ul>
            <li>लड़का और लड़की दोनों को पढ़ने और आगे बढ़ने का बराबर हक है।</li>
            <li>अपने भाई-बहन के साथ खिलौने और किताबें बाँटकर इस्तेमाल करें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'रानी भी' कहानी में रानी किसके साथ हर काम करना चाहती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अपने भाई रमेश के साथ" },
            { id: "b", text: "एक हाथी के साथ" },
            { id: "c", text: "एक बंदर के साथ" },
            { id: "d", text: "किसी के साथ नहीं" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रानी अपने भाई रमेश की तरह स्कूल जाना, पढ़ना और चित्र बनाना चाहती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'रानी' और 'रमेश' दोनों शब्द किस अक्षर से शुरू होते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "म" },
            { id: "b", text: "क" },
            { id: "c", text: "र" },
            { id: "d", text: "स" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रानी और रमेश दोनों के पहले अक्षर 'र' हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "लड़का और लड़की दोनों को बराबर पढ़ने और खेलने का अवसर मिलना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "यह पाठ समानता और साथ मिलकर सीखने की प्रेरणा देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से 'र' अक्षर से शुरू होने वाले सभी शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रथ" },
            { id: "b", text: "राजा" },
            { id: "c", text: "कमल" },
            { id: "d", text: "रोटी" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "रथ, राजा और रोटी 'र' से शुरू होते हैं। कमल 'क' से शुरू होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रमेश स्कूल में चित्र बनाता है, तो उसकी छोटी बहन रानी क्या करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रानी भी चित्र बनाती है" },
            { id: "b", text: "रानी चित्र फाड़ देती है" },
            { id: "c", text: "रानी पूरे दिन सोती रहती है" },
            { id: "d", text: "रानी बाहर भाग जाती है" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "रानी हर काम अपने बड़े भाई रमेश की तरह उत्साह से करती है—रमेश चित्र बनाता है तो रानी भी चित्र बनाती है!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही शब्द चुनकर वाक्य पूरा करें: 'दादा जी बाग में टहलते हैं। दादी जी ______ टहलती हैं।'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भी" },
            { id: "b", text: "नहीं" },
            { id: "c", text: "कल" },
            { id: "d", text: "कहाँ" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जब कोई दूसरा व्यक्ति भी वही काम करता है, तो 'भी' शब्द का उपयोग करते हैं: 'दादी जी भी टहलती हैं।'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "माँ-पापा रमेश को नया बस्ता देते हैं और रानी को भी नई किताबें व रंग देते हैं। यह बात परिवार के किस सुंदर मूल्य को दिखाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भाई-बहन में बराबरी और बराबर अवसर" },
            { id: "b", text: "केवल बड़े बच्चों को पढ़ाना" },
            { id: "c", text: "रंगों को छुपाकर रखना" },
            { id: "d", text: "स्कूल न जाने की ज़िद करना" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'रानी भी' कहानी बताती है कि लड़का और लड़की दोनों को पढ़ने, खेलने और आगे बढ़ने के बराबर अवसर मिलने चाहिए।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'रानी रंग से चित्र भरती है'—इस वाक्य में 'रंग' शब्द लाल, नीला, पीला जैसे रंगों के बारे में बताता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! चित्रों में लाल, नीला, पीला, हरा आदि रंग भरने से चित्र सुंदर बनते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भाई-बहन के बीच प्यार बढ़ाने वाली सभी अच्छी बातें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अपनी किताबें और खिलौने आपस में बाँटकर इस्तेमाल करना" },
            { id: "b", text: "साथ में बैठकर पढ़ाई और चित्रकारी करना" },
            { id: "c", text: "मुश्किल आने पर एक-दूसरे की मदद करना" },
            { id: "d", text: "हर बात पर झगड़ा करना और चीजें छीनना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मिल-बाँटकर खेलना, साथ पढ़ना और एक-दूसरे की मदद करना भाई-बहन का प्यार बढ़ाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "मिठाई",
      description:
        "इकाई 1, पाठ 5 — गधा, खरगोश, हाथी, गिलहरी और लोमड़ी की मज़ेदार कहानी, स्वाद की पहचान और मिल-बाँटकर खाना।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>नाम सुनते ही मुँह में पानी आ गया न—<strong>मिठाई</strong>! इस कहानी में एक <strong>गधे</strong> का मन कुछ मीठा खाने का हुआ। वह अपने दोस्तों—खरगोश, हाथी, भालू और गिलहरी—से पूछता है कि सबसे अच्छी मिठाई कौन-सी है!</p>
        <ul>
          <li>जानवरों के नाम और उनकी पसंदीदा चीज़ें जानना।</li>
          <li><strong>मीठा, खट्टा, नमकीन</strong> स्वाद पहचानना।</li>
          <li><strong>मिल-बाँटकर खाने</strong> और मित्रता की खुशी समझना।</li>
        </ul>

        <h2>2. कहानी का मज़ेदार क्रम</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">किस जानवर को क्या पसंद आया?</span>
          <ul>
            <li><strong>गधा:</strong> बोला, "आज मेरा कुछ मीठा खाने का मन है!"</li>
            <li><strong>भालू:</strong> बोला, "मेरे साथ <strong>शहद</strong> खाओ!" (गधे ने मना किया)।</li>
            <li><strong>खरगोश:</strong> बोला, "आओ <strong>गाजर</strong> खाएँ!"</li>
            <li><strong>हाथी:</strong> बोला, "आओ <strong>गन्ना</strong> चबाएँ!"</li>
            <li><strong>गिलहरी:</strong> बोली, "सबसे अच्छा है मीठा-मीठा <strong>हलवा / जलेबी</strong>!" अंत में सब दोस्तों ने मिलकर मिठाई की दुकान पर जलेबियाँ और लड्डू खाए!</li>
          </ul>
        </div>

        <h2>3. शब्द-अर्थ और स्वाद तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>खाद्य वस्तु / शब्द</th>
              <th>स्वाद</th>
              <th>किसने पसंद किया</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>शहद (मधु)</strong></td><td>मीठा और गाढ़ा</td><td>भालू</td></tr>
            <tr><td><strong>गाजर</strong></td><td>मीठी और कुरकुरी</td><td>खरगोश</td></tr>
            <tr><td><strong>गन्ना</strong></td><td>मीठा और रसीला</td><td>हाथी</td></tr>
            <tr><td><strong>जलेबी / लड्डू</strong></td><td>गरम-गरम मीठी मिठाई</td><td>सब दोस्तों ने मिलकर खाई</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — कहानी का प्रश्न</span>
          <p><strong>प्रश्न:</strong> गधे का मन क्या खाने का हुआ था?</p>
          <p><strong>उत्तर:</strong> गधे का मन कुछ <strong>मीठा (मिठाई)</strong> खाने का हुआ था।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — जानवर और भोजन का मिलान</span>
          <p><strong>प्रश्न:</strong> बताओ <em>शहद, गन्ना, गाजर</em> किसने सुझाए?</p>
          <p><strong>उत्तर:</strong> शहद &rarr; <strong>भालू</strong> | गन्ना &rarr; <strong>हाथी</strong> | गाजर &rarr; <strong>खरगोश</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — एक से अनेक (वचन)</span>
          <p><strong>प्रश्न:</strong> वचन बदलो: <em>मिठाई, जलेबी, लड्डू</em>।</p>
          <p><strong>उत्तर:</strong> मिठाई &rarr; <strong>मिठाइयाँ</strong> | जलेबी &rarr; <strong>जलेबियाँ</strong> | लड्डू &rarr; <strong>लड्डू</strong>।</p>
        </div>

        <h2>5. नैतिक शिक्षा व स्वास्थ्य टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सीख व सावधानी</span>
          <ul>
            <li>दोस्तों के साथ मिलकर खाने से खुशी दोगुनी हो जाती है।</li>
            <li>मीठी चीज़ें कम मात्रा में खाएँ और उसके बाद कुल्ला या ब्रश जरूर करें ताकि दाँत स्वस्थ रहें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'मिठाई' कहानी में गधे ने दोस्तों से क्या खाने की इच्छा बताई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कड़वी दवा" },
            { id: "b", text: "कुछ मीठा (मिठाई)" },
            { id: "c", text: "तीखी मिर्च" },
            { id: "d", text: "नमक" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गधे का मन कुछ मीठा खाने का हुआ था, इसलिए वह दोस्तों से पूछता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हाथी ने गधे को क्या खाने को कहा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गन्ना" },
            { id: "b", text: "केला" },
            { id: "c", text: "सेब" },
            { id: "d", text: "रोटी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हाथी को गन्ना बहुत पसंद होता है, उसने गन्ना खाने का सुझाव दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शहद स्वाद में खट्टा होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शहद स्वाद में बहुत मीठा होता है। नींबू और इमली खट्टे होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से स्वाद में मीठी लगने वाली चीज़ें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "जलेबी" },
            { id: "b", text: "शहद" },
            { id: "c", text: "हरी मिर्च" },
            { id: "d", text: "लड्डू" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "जलेबी, शहद और लड्डू मीठे होते हैं। हरी मिर्च तीखी होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'मिठाई' कहानी में भालू ने गधे को कौन-सी मीठी चीज़ खाने का सुझाव दिया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शहद" },
            { id: "b", text: "गाजर" },
            { id: "c", text: "गन्ना" },
            { id: "d", text: "अचार" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "कहानी में भालू को शहद बहुत पसंद था, इसलिए उसने गधे से कहा—'मेरे साथ शहद खाओ!'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कहानी के अंत में सब दोस्तों ने मिलकर मिठाई की दुकान पर क्या खाया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गरम-गरम जलेबियाँ और लड्डू" },
            { id: "b", text: "कच्चा करेला" },
            { id: "c", text: "खट्टा नींबू" },
            { id: "d", text: "सूखी घास" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "अंत में सभी दोस्तों ने मिलकर खुशी-खुशी गरम जलेबियाँ और लड्डू खाए!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मिठाई' और 'जलेबी' शब्दों के सही बहुवचन (एक से अनेक) रूप कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मिठाइयाँ और जलेबियाँ" },
            { id: "b", text: "मिठाईयाँ और जलेबीयाँ" },
            { id: "c", text: "मिठाओ और जलेबो" },
            { id: "d", text: "मीठा और जल" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "एक से अनेक बनाते समय बड़ी ई (ी) की मात्रा छोटी इ (ि) में बदल जाती है: मिठाई -> मिठाइयाँ तथा जलेबी -> जलेबियाँ।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "मीठी चीज़ें खाने के बाद हमें पानी से कुल्ला या ब्रश करना चाहिए ताकि दाँतों में कीड़े न लगें।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! मीठा खाने के बाद मुँह साफ करने से दाँत स्वस्थ और मज़बूत रहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कहानी के पात्रों और उनके सुझाए गए मीठे भोजन की सभी सही जोड़ियाँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "भालू -> शहद" },
            { id: "b", text: "खरगोश -> गाजर" },
            { id: "c", text: "हाथी -> गन्ना" },
            { id: "d", text: "गिलहरी -> हरी मिर्च" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "भालू ने शहद, खरगोश ने गाजर और हाथी ने गन्ना बताया; गिलहरी ने हलवा/जलेबी की बात की, हरी मिर्च की नहीं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "तीन साथी",
      description:
        "इकाई 2 (जीव-जंतु), पाठ 6 — हाथी, बकरी और खरगोश की सच्ची दोस्ती, एक-दूसरे की मदद और मुसीबत में साथ निभाना।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>इकाई 2 हमें प्यारे <strong>जीव-जंतुओं</strong> की दुनिया में ले जाती है! <strong>तीन साथी</strong> कहानी में एक बड़ा हाथी, एक चंचल बकरी और एक छोटा-सा खरगोश पक्के दोस्त बनते हैं और मुसीबत आने पर मिलकर समाधान निकालते हैं।</p>
        <ul>
          <li>छोटे या बड़े सभी प्राणियों का महत्व समझना।</li>
          <li>सच्ची मित्रता और मिल-जुलकर काम करने की शक्ति जानना।</li>
          <li>जंगल व पालतू जानवरों के अंतर और आवास पहचानना।</li>
        </ul>

        <h2>2. कहानी का सार</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">एकता में शक्ति है!</span>
          <p>हाथी, बकरी और खरगोश जंगल में साथ घूमने जाते हैं। रास्ते में जब कोई ऊँचे पेड़ का फल तोड़ना होता है तो बड़ा <strong>हाथी</strong> अपनी सूँड़ से मदद करता है, और जब सँकरी जगह से निकलना या खोजबीन करनी होती है तो फुर्तीला <strong>खरगोश</strong> व <strong>बकरी</strong> मदद करते हैं। तीनों मिलकर खुश रहते हैं।</p>
        </div>

        <h2>3. तीनों साथियों की विशेषताएँ तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>साथी</th>
              <th>आकार / खास अंग</th>
              <th>क्या काम कर सकता है</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>हाथी</strong></td><td>बहुत बड़ा, लंबी सूँड़</td><td>ऊँची डाल से फल लाना, भारी चीज़ उठाना</td></tr>
            <tr><td><strong>बकरी</strong></td><td>मध्यम, तेज़ नज़र</td><td>पत्तियाँ खाना, साथी का साथ देना</td></tr>
            <tr><td><strong>खरगोश</strong></td><td>छोटा, लंबे कान, तेज़ दौड़</td><td>फुर्ती से दौड़ना, छोटे बिल के पास जाना</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — पाठ का मुख्य संदेश</span>
          <p><strong>प्रश्न:</strong> कहानी में कौन-कौन से तीन साथी थे?</p>
          <p><strong>उत्तर:</strong> हाथी, बकरी और खरगोश तीन साथी थे।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — विलोम शब्द</span>
          <p><strong>प्रश्न:</strong> 'छोटा', 'दोस्त' और 'ऊँचा' के उलटे शब्द लिखो।</p>
          <p><strong>उत्तर:</strong> छोटा &harr; <strong>बड़ा</strong> | दोस्त &harr; <strong>दुश्मन</strong> | ऊँचा &harr; <strong>नीचा</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — मित्रता का गुण</span>
          <p><strong>प्रश्न:</strong> अगर आपका दोस्त कक्षा में पेंसिल लाना भूल जाए, तो आप क्या करेंगे?</p>
          <p><strong>उत्तर:</strong> हम अपनी दूसरी पेंसिल दोस्त के साथ बाँटकर उसकी मदद करेंगे।</p>
        </div>

        <h2>5. नैतिक शिक्षा</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सीख</span>
          <p>कभी किसी को छोटा या कमजोर समझकर मज़ाक नहीं उड़ाना चाहिए—हर किसी में कोई न कोई खास गुण होता है!</p>
        </div>
      `,
      questions: [
        {
          text: "'तीन साथी' कहानी में इनमें से कौन शामिल था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मगरमच्छ" },
            { id: "b", text: "हाथी" },
            { id: "c", text: "ऊँट" },
            { id: "d", text: "मछली" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हाथी, बकरी और खरगोश तीन अच्छे साथी थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हाथी अपने किस अंग से ऊँची डाली या भारी लकड़ी पकड़ सकता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सूँड़ से" },
            { id: "b", text: "पंख से" },
            { id: "c", text: "चोंच से" },
            { id: "d", text: "पूंछ से" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हाथी की लंबी सूँड़ उसे पानी पीने, फल तोड़ने और चीज़ें उठाने में मदद करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मुसीबत में एक-दूसरे की मदद करना सच्ची दोस्ती की पहचान है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सच्चे दोस्त सुख और दुख दोनों में एक-दूसरे का साथ निभाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही विलोम (उलटे शब्द) जोड़े चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बड़ा — छोटा" },
            { id: "b", text: "ऊँचा — नीचा" },
            { id: "c", text: "मोटा — पतला" },
            { id: "d", text: "मित्र — साथी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "बड़ा-छोटा, ऊँचा-नीचा और मोटा-पतला विलोम शब्द हैं। मित्र और साथी समान अर्थ वाले शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'तीन साथी' कहानी में कौन-सा साथी सबसे छोटा, लंबे कानों वाला और फुर्ती से दौड़ने वाला है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खरगोश" },
            { id: "b", text: "हाथी" },
            { id: "c", text: "बकरी" },
            { id: "d", text: "शेर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "तीनों साथियों में खरगोश आकार में सबसे छोटा, लंबे कानों वाला और बहुत तेज़ दौड़ने वाला है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "तीनों साथियों में से कौन हरी पत्तियाँ चरकर और तेज़ नज़र रखकर बाकी साथियों का साथ निभाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बकरी" },
            { id: "b", text: "मछली" },
            { id: "c", text: "चूहा" },
            { id: "d", text: "कछुआ" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाथी, बकरी और खरगोश—इन तीन साथियों में बकरी मध्यम आकार की और तेज़ नज़र वाली साथी है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अगर आपका दोस्त कक्षा में अपनी पेंसिल लाना भूल गया है, तो 'तीन साथी' पाठ के अनुसार सबसे अच्छा व्यवहार क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अपनी दूसरी पेंसिल उसे देकर उसकी मदद करना" },
            { id: "b", text: "उस पर हँसना और मज़ाक उड़ाना" },
            { id: "c", text: "अपनी पेंसिलें बस्ते में छिपा लेना" },
            { id: "d", text: "उसे कक्षा से बाहर बैठने को कहना" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सच्चे दोस्त जरूरत के समय अपनी चीज़ें बाँटकर एक-दूसरे की मदद करते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "हमें कभी भी किसी को छोटा या कमज़ोर समझकर उसका मज़ाक नहीं उड़ाना चाहिए क्योंकि हर किसी में कोई खास गुण होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बिल्कुल सही! हाथी बड़ा और बलवान था, पर छोटा खरगोश भी अपनी फुर्ती से बड़ी मदद कर सकता था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'तीन साथी' पाठ से मिलने वाली सभी सही सीख चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "एकता में बहुत शक्ति होती है" },
            { id: "b", text: "हर प्राणी के पास अपना अनोखा गुण होता है" },
            { id: "c", text: "मिल-जुलकर काम करने से कठिन काम भी आसान हो जाता है" },
            { id: "d", text: "बड़े जानवरों को छोटे जानवरों से दोस्ती नहीं करनी चाहिए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "एकता, सबके गुणों का सम्मान और मिल-जुलकर काम करना इस कहानी की मुख्य सीख हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "वाह मेरे घोड़े",
      description:
        "इकाई 2, पाठ 7 — घोड़े की चाल पर मज़ेदार गीत, ध्वनि शब्द (टप-टप) और ओ (ो) व ए (े) की मात्रा का अभ्यास।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>वाह मेरे घोड़े</strong> एक बहुत ही चुलबुला बाल-गीत है! इसमें बच्चा अपने घोड़े के साथ टप-टप दौड़ने, घास खिलाने और सैर करने का आनंद लेता है।</p>
        <ul>
          <li>ध्वनि वाले शब्द (<span class="note-formula">टप-टप</span>, <span class="note-formula">हिन-हिन</span>) बोलकर आनंद लेना।</li>
          <li><strong>ओ (ो)</strong> और <strong>ए (े)</strong> की मात्रा वाले शब्द सीखना।</li>
          <li>पालतू जानवरों की देखभाल व भोजन जानना।</li>
        </ul>

        <h2>2. गीत की लय और भाव</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">टप-टप चलता घोड़ा!</span>
          <p>घोड़ा तेज़ दौड़ता है तो उसके खुरों से <strong>"टप-टप"</strong> या <strong>"तबड़क-तबड़क"</strong> की आवाज़ आती है। बच्चे को घोड़े की सवारी बहुत भाती है। घोड़ा हरी घास और चना खाकर ताकतवर बनता है।</p>
        </div>

        <h2>3. मात्रा व ध्वनि शब्द तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>मात्रा / प्रकार</th>
              <th>उदाहरण शब्द</th>
              <th>अर्थ / पहचान</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>ओ (ो) की मात्रा</strong></td><td>घोड़ा, मोटा, रोटी, सोता</td><td>व्यंजन के बाद ो लगती है</td></tr>
            <tr><td><strong>ए (े) की मात्रा</strong></td><td>मेरे, तेरे, खेल, रेल</td><td>व्यंजन के ऊपर े लगती है</td></tr>
            <tr><td><strong>आवाज़ शब्द</strong></td><td>टप-टप, हिनहिनाना</td><td>घोड़े के दौड़ने और बोलने की आवाज़</td></tr>
            <tr><td><strong>घोड़े का भोजन</strong></td><td>चना, हरी घास</td><td>ताकत देने वाला भोजन</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — जानवर और बोली</span>
          <p><strong>प्रश्न:</strong> घोड़ा कैसे बोलता है और वह क्या खाता है?</p>
          <p><strong>उत्तर:</strong> घोड़ा <strong>हिनहिनाता</strong> है और वह <strong>चना व हरी घास</strong> खाता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — मात्रा जोड़ो</span>
          <p><strong>प्रश्न:</strong> मात्रा जोड़कर शब्द बनाओ: घ + ो + ड़ + ा = ?</p>
          <p><strong>उत्तर:</strong> <strong>घोड़ा</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — सवारी और घर</span>
          <p><strong>प्रश्न:</strong> घोड़े के रहने की जगह को क्या कहते हैं?</p>
          <p><strong>उत्तर:</strong> घोड़े के घर को <strong>अस्तबल (घुड़साल)</strong> कहते हैं।</p>
        </div>

        <h2>5. सीख व अभ्यास टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ध्यान दें!</span>
          <p><strong>ओ (ो)</strong> की मात्रा में नीचे एक खड़ी पाई और ऊपर एक मात्रा होती है (जैसे <em>घोड़ा</em>), जबकि <strong>ए (े)</strong> की मात्रा में खड़ी पाई नहीं होती, केवल ऊपर एक मात्रा होती है (जैसे <em>मेरे</em>)।</p>
        </div>
      `,
      questions: [
        {
          text: "घोड़े की बोली को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दहाड़ना" },
            { id: "b", text: "हिनहिनाना" },
            { id: "c", text: "भौंकना" },
            { id: "d", text: "टर्राना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घोड़ा हिनहिनाता है। शेर दहाड़ता है, कुत्ता भौंकता है और मेंढक टर्राता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'घोड़ा' शब्द में 'घ' पर किस स्वर की मात्रा लगी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ओ (ो)" },
            { id: "b", text: "उ (ु)" },
            { id: "c", text: "इ (ि)" },
            { id: "d", text: "ऐ (ै)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घ + ो + ड़ + ा = घोड़ा। इसमें 'ओ' की मात्रा लगी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "घोड़े के रहने की जगह को अस्तबल कहते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घोड़ा अस्तबल (घुड़साल) में रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से 'ओ (ो)' की मात्रा वाले सभी शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "घोड़ा" },
            { id: "b", text: "तोता" },
            { id: "c", text: "केला" },
            { id: "d", text: "मोर" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "घोड़ा, तोता और मोर में 'ओ' की मात्रा है। केला में 'ए' की मात्रा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "घोड़ा जब तेज़ दौड़ता है, तो उसके खुरों से कैसी आवाज़ आती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "टप-टप (तबड़क-तबड़क)" },
            { id: "b", text: "टिप-टिप" },
            { id: "c", text: "छुक-छुक" },
            { id: "d", text: "म्याऊँ-म्याऊँ" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गीत में घोड़े के दौड़ने पर खुरों से 'टप-टप' की आवाज़ आती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "घोड़े को ताकतवर बनाने वाला उसका पसंदीदा भोजन क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चना और हरी घास" },
            { id: "b", text: "बर्फ़ और नमक" },
            { id: "c", text: "मिट्टी और पत्थर" },
            { id: "d", text: "कागज और गोंद" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "घोड़ा हरी घास और चना खाकर बहुत ताकतवर और फुर्तीला बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'ओ (ो)' की मात्रा और 'ए (े)' की मात्रा को पहचानने का सही नियम क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ओ (ो) में नीचे एक खड़ी पाई और ऊपर एक मात्रा होती है, जबकि ए (े) में केवल ऊपर एक मात्रा होती है" },
            { id: "b", text: "दोनों मात्राएँ अक्षर के नीचे लगती हैं" },
            { id: "c", text: "ए (े) की मात्रा में नीचे दो खड़ी पाइयाँ होती हैं" },
            { id: "d", text: "दोनों मात्राएँ बिल्कुल एक जैसी दिखती हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'घोड़ा' में ओ (ो) की खड़ी पाई + ऊपर एक मात्रा है, जबकि 'मेरे' में केवल ऊपर एक मात्रा (े) लगती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'मेरे', 'तेरे', 'खेल' और 'रेल' शब्दों में ए (े) की मात्रा लगी हुई है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! इन चारों शब्दों के पहले अक्षर पर ए (े) की मात्रा लगी है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पालतू जानवरों की अच्छी देखभाल करने के सभी सही तरीके चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उन्हें समय पर स्वच्छ पानी और पौष्टिक भोजन देना" },
            { id: "b", text: "उनके रहने की जगह (जैसे अस्तबल) को साफ रखना" },
            { id: "c", text: "उनके साथ प्यार और दया का व्यवहार करना" },
            { id: "d", text: "उन्हें धूप में भूखा-प्यासा छोड़ देना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पालतू पशुओं को समय पर चारा-पानी देना, घर साफ रखना और उनसे प्यार करना हमारा कर्तव्य है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "खतरे में साँप",
      description:
        "इकाई 2, पाठ 8 — बगीचे या खेत में मुसीबत में फँसे साँप की कहानी, जीव-दया और खतरनाक जीवों से सुरक्षित दूरी बनाए रखना।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>खतरे में साँप</strong> एक बहुत ही रोचक चित्रकथा है! जब एक साँप किसी मुसीबत या खतरे में फँस जाता है (जैसे घड़े, जाल या बिल्ली/चील के बीच), तो हम सीखते हैं कि प्रकृति के सभी जीवों की रक्षा कैसे करें और साथ ही खुद भी सुरक्षित कैसे रहें।</p>
        <ul>
          <li>चित्रों को देखकर कहानी समझना और अपने शब्दों में बताना।</li>
          <li><strong>चंद्रबिंदु (ँ)</strong> वाले शब्दों (<span class="note-formula">साँप, चाँद, आँख</span>) का उच्चारण सीखना।</li>
          <li>वन्य जीवों से सुरक्षित दूरी रखने का नियम जानना।</li>
        </ul>

        <h2>2. मुख्य सीख व सुरक्षा नियम</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">जीव-दया और सुरक्षा साथ-साथ!</span>
          <p>साँप खेतों में चूहों को खाकर किसानों की फसलों की रक्षा भी करते हैं! लेकिन हमें कभी किसी साँप को हाथ से नहीं छूना चाहिए। यदि कोई साँप घर के पास दिखे या फँसा हो, तो तुरंत <strong>बड़ों को बुलाना</strong> चाहिए।</p>
        </div>

        <h2>3. चंद्रबिंदु (ँ) और शब्द-अर्थ तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>मात्रा / चिह्न</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>साँप</strong></td><td>बिना पैरों वाला रेंगने वाला जीव (सर्प)</td><td>आ (ा) + चंद्रबिंदु (ँ)</td></tr>
            <tr><td><strong>खतरा</strong></td><td>मुसीबत, संकट</td><td>ख + त + र + ा</td></tr>
            <tr><td><strong>बिल</strong></td><td>ज़मीन के अंदर साँप/चूहे का घर</td><td>ब + ि + ल</td></tr>
            <tr><td><strong>मदद</strong></td><td>सहायता करना</td><td>तीन अक्षर का सरल शब्द</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — साँप कहाँ रहता है?</span>
          <p><strong>प्रश्न:</strong> साँप ज़मीन में किस जगह रहता है और वह कैसे चलता है?</p>
          <p><strong>उत्तर:</strong> साँप <strong>बिल</strong> में रहता है और वह ज़मीन पर <strong>रेंगकर</strong> चलता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — चंद्रबिंदु (ँ) वाले शब्द</span>
          <p><strong>प्रश्न:</strong> 'साँप' की तरह चंद्रबिंदु (ँ) वाले तीन और शब्द लिखो।</p>
          <p><strong>उत्तर:</strong> <strong>चाँद, आँख, दाँत</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — सुरक्षा व्यवहार</span>
          <p><strong>प्रश्न:</strong> यदि खेलते समय झाड़ियों के पास साँप दिखाई दे तो आप क्या करेंगे?</p>
          <p><strong>उत्तर:</strong> हम तुरंत चुपचाप पीछे हटकर सुरक्षित जगह जाएँगे और <strong>बड़ों (माता-पिता या शिक्षक)</strong> को बताएँगे। उसे छेड़ेंगे नहीं।</p>
        </div>

        <h2>5. सावधानी व अभ्यास टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ज़रूरी सुरक्षा बात!</span>
          <ul>
            <li>साँप या किसी भी अनजान जीव को कभी पत्थर न मारें और न ही हाथ से पकड़ें।</li>
            <li>चंद्रबिंदु (ँ) बोलते समय आवाज़ मुँह और नाक दोनों से निकलती है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "साँप कैसे चलता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पंखों से उड़कर" },
            { id: "b", text: "ज़मीन पर रेंगकर" },
            { id: "c", text: "दो पैरों पर दौड़कर" },
            { id: "d", text: "उछल-उछल कर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "साँप के पैर नहीं होते, वह ज़मीन पर रेंगकर चलता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "खेलते समय साँप दिखने पर हमें सबसे पहले क्या करना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उसे हाथ से पकड़ लेना चाहिए" },
            { id: "b", text: "सुरक्षित दूर हटकर बड़ों को बताना चाहिए" },
            { id: "c", text: "उसके पास बैठ जाना चाहिए" },
            { id: "d", text: "उसकी पूँछ खींचनी चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "किसी भी साँप से सुरक्षित दूरी बनाकर बड़ों को सूचित करना सबसे सही व सुरक्षित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'साँप' शब्द के ऊपर चंद्रबिंदु (ँ) लगा होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! साँप, चाँद और आँख में चंद्रबिंदु (ँ) का प्रयोग होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चंद्रबिंदु (ँ) वाले सभी शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "साँप" },
            { id: "b", text: "दाँत" },
            { id: "c", text: "कमल" },
            { id: "d", text: "चाँद" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "साँप, दाँत और चाँद में चंद्रबिंदु (ँ) है। कमल में कोई मात्रा या बिंदु नहीं है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "साँप ज़मीन के अंदर कहाँ रहता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिल में" },
            { id: "b", text: "पेड़ के घोंसले में" },
            { id: "c", text: "अस्तबल में" },
            { id: "d", text: "छत्ते में" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "साँप ज़मीन के अंदर बने बिल में रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "साँप खेतों में किसानों की फसल की रक्षा किस प्रकार करते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फसल खराब करने वाले चूहों को खाकर" },
            { id: "b", text: "खेतों में पानी भरकर" },
            { id: "c", text: "बीज बोकर" },
            { id: "d", text: "ट्रैक्टर चलाकर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "साँप खेतों के चूहों को खा जाते हैं, जिससे किसानों की फसल बर्बाद होने से बचती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "चंद्रबिंदु (ँ) वाले शब्दों का उच्चारण करते समय हवा कहाँ से निकलती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मुँह और नाक दोनों से" },
            { id: "b", text: "केवल कान से" },
            { id: "c", text: "बिना मुँह खोले धीरे से" },
            { id: "d", text: "केवल गले से ज़ोर से" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चंद्रबिंदु (ँ) अनुनासिक ध्वनि है—इसे बोलते समय आवाज़ मुँह और नाक दोनों से एक साथ निकलती है (जैसे साँप, आँख, चाँद)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "हमें किसी भी अनजान जीव या साँप को कभी पत्थर नहीं मारना चाहिए और न ही हाथ से पकड़ना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! जीव-दया के साथ अपनी सुरक्षा भी ज़रूरी है—दूर रहकर बड़ों को बताना सबसे सुरक्षित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'खतरे में साँप' पाठ से जुड़े सही शब्द-अर्थ मिलान चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "खतरा -> मुसीबत या संकट" },
            { id: "b", text: "मदद -> सहायता करना" },
            { id: "c", text: "सर्प -> साँप" },
            { id: "d", text: "बिल -> आसमान में बादल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "खतरा = मुसीबत, मदद = सहायता और सर्प = साँप। बिल ज़मीन के अंदर साँप/चूहे का घर होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "आलू की सड़क",
      description:
        "इकाई 2, पाठ 9 — भालू और चतुर लड़के (नीलू) की मज़ेदार कहानी, सूझ-बूझ, उ/ऊ की मात्रा और रास्ता पहचानना।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>आलू की सड़क</strong> एक बड़ी मज़ेदार और बुद्धिमानी भरी कहानी है! एक लड़का अपने भालू दोस्त या रिश्तेदार के घर जा रहा था और उसके पास आलुओं से भरा बोरा था। बोरे में छोटा-सा छेद होने पर भी कैसे रास्ते में <strong>आलू की सड़क</strong> बन गई और उसने घर लौटने का रास्ता ढूँढ लिया—चलिए जानते हैं!</p>
        <ul>
          <li>कहानी में <strong>चतुराई और सूझ-बूझ</strong> का महत्व समझना।</li>
          <li><strong>आलू</strong> में लगी <strong>ऊ (ू)</strong> की मात्रा का अभ्यास करना।</li>
          <li>सब्ज़ियों के नाम और उनके रंग-रूप पहचानना।</li>
        </ul>

        <h2>2. कहानी का सार</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कैसे बनी आलू की सड़क?</span>
          <p>भालू को जंगल के रास्ते में घर लौटना था, पर वह रास्ता भूल सकता था। बोरे में एक छोटा छेद था जिससे हर कदम पर एक-एक <strong>आलू</strong> गिरता गया! लौटते समय आलुओं की कतार (आलू की सड़क) देखकर आसानी से सही रास्ता मिल गया!</p>
        </div>

        <h2>3. शब्द-अर्थ व मात्रा तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>मात्रा पहचान</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>आलू</strong></td><td>ज़मीन के नीचे उगने वाली एक सब्ज़ी</td><td>ल में बड़े ऊ (ू) की मात्रा</td></tr>
            <tr><td><strong>सड़क</strong></td><td>चलने का रास्ता</td><td>ड़ के नीचे बिंदु</td></tr>
            <tr><td><strong>बोरा</strong></td><td>अनाज या सब्ज़ी रखने का बड़ा थैला</td><td>ओ (ो) और आ (ा) की मात्रा</td></tr>
            <tr><td><strong>रास्ता</strong></td><td>मार्ग, पथ</td><td>आधा स + त</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — कहानी बोध</span>
          <p><strong>प्रश्न:</strong> रास्ते में आलू क्यों गिरते जा रहे थे?</p>
          <p><strong>उत्तर:</strong> आलुओं के बोरे में एक <strong>छोटा-सा छेद</strong> था, जिससे चलते समय एक-एक आलू गिरता गया और आलू की सड़क बन गई।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — ऊ (ू) की मात्रा वाले शब्द</span>
          <p><strong>प्रश्न:</strong> 'आलू' की तरह बड़े ऊ (ू) की मात्रा वाले तीन और शब्द लिखो।</p>
          <p><strong>उत्तर:</strong> <strong>भालू, फूल, दूध</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — आलू से बनने वाले पकवान</span>
          <p><strong>प्रश्न:</strong> आलू से बनने वाली कोई दो स्वादिष्ट चीज़ों के नाम बताओ।</p>
          <p><strong>उत्तर:</strong> आलू के पराँठे, आलू की सब्ज़ी और आलू टिक्की।</p>
        </div>

        <h2>5. सीख व अभ्यास टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ध्यान रखें!</span>
          <ul>
            <li>छोटे <strong>उ (ु)</strong> की आवाज़ जल्दी बोली जाती है (जैसे <em>पुड़िया, खुश</em>) और बड़े <strong>ऊ (ू)</strong> की आवाज़ थोड़ी लंबी होती है (जैसे <em>आलू, भालू</em>)।</li>
            <li>बाहर जाते समय हमेशा घर वालों के साथ ही चलें ताकि रास्ता न भटकें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "आलुओं के गिरने से रास्ते में किसकी सड़क बन गई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पत्थरों की" },
            { id: "b", text: "आलू की" },
            { id: "c", text: "फूलों की" },
            { id: "d", text: "कागज की" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बोरे में छेद होने से आलू गिरते गए और आलू की सड़क बन गई।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'आलू' और 'भालू' में कौन-सी मात्रा लगी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बड़े ऊ (ू) की" },
            { id: "b", text: "छोटी इ (ि) की" },
            { id: "c", text: "ए (े) की" },
            { id: "d", text: "ओ (ो) की" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आ + ल + ू = आलू और भ + ा + ल + ू = भालू; दोनों में बड़े ऊ (ू) की मात्रा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आलू पेड़ की ऊँची डाली पर लगने वाला एक फल है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आलू एक सब्ज़ी है जो मिट्टी (ज़मीन) के नीचे उगती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बड़े ऊ (ू) की मात्रा वाले सभी शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आलू" },
            { id: "b", text: "भालू" },
            { id: "c", text: "जूता" },
            { id: "d", text: "किताब" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "आलू, भालू और जूता में बड़े ऊ (ू) की मात्रा है। किताब में छोटी इ (ि) और आ (ा) की मात्रा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आलुओं को किस चीज़ में भरकर ले जाया जा रहा था जिसमें छोटा-सा छेद हो गया था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बोरे में" },
            { id: "b", text: "गिलास में" },
            { id: "c", text: "तवे पर" },
            { id: "d", text: "लिफ़ाफ़े में" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "आलुओं से भरे बोरे में एक छोटा-सा छेद था जिससे चलते समय एक-एक आलू गिरता गया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रास्ते में गिरे आलुओं की कतार (आलू की सड़क) से क्या फायदा हुआ?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वापस लौटते समय सही रास्ता पहचानने में मदद मिली" },
            { id: "b", text: "सड़क पर गाड़ियाँ रुक गईं" },
            { id: "c", text: "पेड़ों पर आलू उग आए" },
            { id: "d", text: "बारिश रुक गई" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "आलुओं की कतार देखकर जंगल में भटकने के बजाय वापस लौटने का सही रास्ता आसानी से मिल गया!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "छोटे उ (ु) और बड़े ऊ (ू) की मात्रा की आवाज़ में मुख्य अंतर क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "छोटे उ (ु) की आवाज़ जल्दी बोली जाती है (जैसे 'खुश'), और बड़े ऊ (ू) की आवाज़ लंबी होती है (जैसे 'आलू')" },
            { id: "b", text: "छोटे उ (ु) की आवाज़ बहुत लंबी होती है" },
            { id: "c", text: "बड़े ऊ (ू) की मात्रा अक्षर के ऊपर लगती है" },
            { id: "d", text: "दोनों की आवाज़ में कोई अंतर नहीं होता" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "छोटा उ (ु) जल्दी बोला जाता है (जैसे पुड़िया, खुश) और बड़ा ऊ (ू) थोड़ा खींचकर लंबा बोला जाता है (जैसे आलू, भालू, फूल)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "हमें बाहर जाते समय हमेशा बड़ों के साथ चलना चाहिए ताकि हम रास्ता न भटकें।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! माता-पिता या बड़ों के साथ रहने से हम सुरक्षित रहते हैं और रास्ता नहीं भूलते।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से आलू से बनने वाले सभी स्वादिष्ट पकवान चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आलू के पराँठे" },
            { id: "b", text: "आलू की सब्ज़ी" },
            { id: "c", text: "आलू टिक्की" },
            { id: "d", text: "आम का रस" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "आलू के पराँठे, आलू की सब्ज़ी और आलू टिक्की आलू से बनते हैं; आम का रस आम फल से बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "झूलम-झूली",
      description:
        "इकाई 3 (हमारा खान-पान व खेल), पाठ 10 — झूला झूलने का आनंद, लयबद्ध कविता और खेल-कूद से जुड़े शब्द।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>पेड़ की डाली पर रस्सी का झूला या पार्क का झूला—झूलने में कितना मज़ा आता है! <strong>झूलम-झूली</strong> कविता में बच्चे पेंग बढ़ाकर आसमान छूने जैसा अनुभव करते हैं।</p>
        <ul>
          <li>कविता को लय और पेंग की ताल के साथ गाना।</li>
          <li><strong>झ</strong> अक्षर और <strong>ऊ (ू)</strong> / <strong>ई (ी)</strong> की मात्रा का अभ्यास करना।</li>
          <li>पार्क में झूला झूलते समय सुरक्षित रहने के नियम जानना।</li>
        </ul>

        <h2>2. कविता का आनंद और खेल</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">झूले की पेंग</span>
          <p>जब हम झूले पर बैठकर आगे-पीछे झूलते हैं तो ठंडी हवा चेहरे को छूती है, धरती-आसमान झूलते लगते हैं और सभी बच्चे बारी-बारी से झूलकर खुश होते हैं।</p>
        </div>

        <h2>3. शब्द-अर्थ और खेल शब्द तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>वाक्य प्रयोग</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>झूला</strong></td><td>लटकने वाली सीट जिस पर झूलते हैं</td><td>आम के पेड़ पर झूला पड़ा है।</td></tr>
            <tr><td><strong>पेंग बढ़ाना</strong></td><td>झूले को तेज़ी से आगे-पीछे झुलाना</td><td>मैंने खूब ऊँची पेंग बढ़ाई।</td></tr>
            <tr><td><strong>डाली</strong></td><td>पेड़ की शाखा</td><td>मज़बूत डाली पर रस्सी बाँधी गई।</td></tr>
            <tr><td><strong>बारी-बारी</strong></td><td>एक के बाद एक</td><td>सब बच्चों ने बारी-बारी से झूला झूला।</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — झूला किस पर डालते हैं?</span>
          <p><strong>प्रश्न:</strong> गाँव या बगीचे में रस्सी का झूला किस पर डाला जाता है?</p>
          <p><strong>उत्तर:</strong> पेड़ की मज़बूत <strong>डाली</strong> पर।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — 'झ' से शब्द बनाओ</span>
          <p><strong>प्रश्न:</strong> 'झूला' की तरह 'झ' से शुरू होने वाले तीन शब्द लिखो।</p>
          <p><strong>उत्तर:</strong> <strong>झरना, झंडा, झाड़ी</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — बारी का इंतजार</span>
          <p><strong>प्रश्न:</strong> पार्क में कई बच्चे झूला झूलना चाहते हैं और झूला एक है, तो क्या करना चाहिए?</p>
          <p><strong>उत्तर:</strong> धक्का-मुक्की किए बिना <strong>बारी-बारी</strong> से झूलना चाहिए।</p>
        </div>

        <h2>5. सुरक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सुरक्षित झूलना</span>
          <p>झूले की रस्सी या जंजीर को दोनों हाथों से कसकर पकड़ें और चलते झूले के आगे या पीछे अचानक न आएँ।</p>
        </div>
      `,
      questions: [
        {
          text: "गाँव में रस्सी का झूला किस पर डाला जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फूल की पंखुड़ी पर" },
            { id: "b", text: "पेड़ की मज़बूत डाली पर" },
            { id: "c", text: "नदी के पानी पर" },
            { id: "d", text: "कागज पर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रस्सी का झूला पेड़ की मज़बूत डाली पर बाँधा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से कौन-सा शब्द 'झ' अक्षर से शुरू होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "झरना" },
            { id: "b", text: "कमल" },
            { id: "c", text: "मेला" },
            { id: "d", text: "रोटी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'झरना' शब्द 'झ' से शुरू होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "झूले पर बैठते समय हमें दोनों हाथों से रस्सी या जंजीर पकड़नी चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "दोनों हाथों से कसकर पकड़ने से हम गिरते नहीं हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'झ' अक्षर से शुरू होने वाले सभी शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "झूला" },
            { id: "b", text: "झंडा" },
            { id: "c", text: "झील" },
            { id: "d", text: "गेंद" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "झूला, झंडा और झील 'झ' से शुरू होते हैं। गेंद 'ग' से शुरू होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार 'पेंग बढ़ाना' का क्या मतलब होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "झूले को तेज़ी से ऊँचा और आगे-पीछे झुलाना" },
            { id: "b", text: "झूले से उतरकर घर चले जाना" },
            { id: "c", text: "रस्सी काट देना" },
            { id: "d", text: "ज़मीन पर बैठकर सोना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "झूले पर बैठकर पैर से ज़ोर लगाकर झूले को ऊँचा आगे-पीछे बढ़ाना 'पेंग बढ़ाना' कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अगर पार्क में कई बच्चे झूला झूलना चाहते हैं और झूला एक ही है, तो सबसे अच्छी बात क्या होगी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिना धक्का-मुक्की किए अपनी बारी-बारी से झूलना" },
            { id: "b", text: "अकेले पूरे समय झूले पर बैठे रहना" },
            { id: "c", text: "दूसरे बच्चों को धक्का देकर गिरा देना" },
            { id: "d", text: "चिल्लाकर झूला तोड़ देना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "खेल में बारी का इंतज़ार करना और मिल-जुलकर बारी-बारी से झूलना अच्छे खेल की पहचान है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से किस विकल्प में सभी शब्द 'झ' अक्षर से शुरू होते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "झरना, झंडा, झाड़ी" },
            { id: "b", text: "झूला, घर, छाता" },
            { id: "c", text: "जहाज, जल, जीप" },
            { id: "d", text: "झील, थैला, चश्मा" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'झरना', 'झंडा' और 'झाड़ी' तीनों ही 'झ' व्यंजन से शुरू होते हैं ('जहाज' में 'ज' है, 'झ' नहीं)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "चलते हुए झूले के ठीक आगे या पीछे अचानक भागकर आना सुरक्षित होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत! तेज़ चलते झूले से टकराने पर चोट लग सकती है, इसलिए चलते झूले से दूर खड़े होकर अपनी बारी का इंतज़ार करें।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "झूला झूलते समय ध्यान रखने वाली सभी सुरक्षा बातें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रस्सी या जंजीर को दोनों हाथों से कसकर पकड़ना" },
            { id: "b", text: "सीट पर ठीक से बैठकर झूलना" },
            { id: "c", text: "पेड़ की मज़बूत डाली पर ही झूला डालना" },
            { id: "d", text: "चलते झूले से अचानक नीचे कूद जाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मज़बूत डाली, दोनों हाथों से पकड़ना और आराम से बैठना सुरक्षा के नियम हैं। चलते झूले से कूदने पर चोट लग सकती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "भुट्टे",
      description:
        "इकाई 3, पाठ 11 — बरसात में गरम-गरम भुने भुट्टे की कहानी, मक्का के दाने और स्वादिष्ट स्वास्थ्यकर अनाज।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>रिमझिम बारिश में नींबू-नमक लगा गरम-गरम भुना हुआ <strong>भुट्टा</strong> किसे पसंद नहीं! <strong>भुट्टे</strong> पाठ में बच्चे और परिवार मिलकर मक्का (भुट्टा) भूनने व खाने का मज़ा लेते हैं और जानते हैं कि मक्का खेतों में कैसे उगता है।</p>
        <ul>
          <li>भुट्टे (मक्का) की फसल और इससे बनने वाले पकवान जानना।</li>
          <li><strong>ट</strong> और संयुक्त व्यंजन <strong>ट्ट</strong> वाले शब्द पढ़ना।</li>
          <li>खेत और किसान की मेहनत का आदर करना।</li>
        </ul>

        <h2>2. भुट्टे की खास बातें</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मक्का से पॉपकॉर्न तक!</span>
          <ul>
            <li>भुट्टे के ऊपर हरे पत्ते (छिलके) और सुनहरे रेशे (बाल) होते हैं।</li>
            <li>अंदर पीले-सुनहरे मोती जैसे <strong>मक्का के दाने</strong> सजे रहते हैं।</li>
            <li>कोयले पर भूनकर नींबू-नमक लगाकर भुट्टा खाया जाता है, और सूखे दानों से <strong>पॉपकॉर्न</strong> व <strong>मक्के की रोटी</strong> बनती है!</li>
          </ul>
        </div>

        <h2>3. शब्द-अर्थ व संयुक्त अक्षर तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ / जानकारी</th>
              <th>विशेषता</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>भुट्टा</strong></td><td>मक्का की बाली</td><td>आधा ट + ट (ट्ट)</td></tr>
            <tr><td><strong>भूनना</strong></td><td>आग या रेत में सेंकना</td><td>काम (क्रिया) शब्द</td></tr>
            <tr><td><strong>मीठा-खट्टा</strong></td><td>नींबू व मीठे दाने का स्वाद</td><td>दो स्वाद</td></tr>
            <tr><td><strong>किसान</strong></td><td>खेत में फसल उगाने वाला</td><td>इ (ि) और आ (ा)</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — भुट्टे का स्वाद</span>
          <p><strong>प्रश्न:</strong> भुने हुए भुट्टे पर क्या लगाकर खाने से स्वाद और बढ़ जाता है?</p>
          <p><strong>उत्तर:</strong> भुने हुए भुट्टे पर <strong>नींबू और नमक</strong> (या हल्का मसाला) लगाने से स्वाद बहुत बढ़ जाता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — 'ट्ट' वाले शब्द</span>
          <p><strong>प्रश्न:</strong> 'भुट्टा' की तरह 'ट्ट' (आधा ट + पूरा ट) वाले दो और शब्द बताओ।</p>
          <p><strong>उत्तर:</strong> <strong>खट्टा, पट्टा, लट्टू</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — मक्का से बने व्यंजन</span>
          <p><strong>प्रश्न:</strong> मक्का के दानों से कौन-सी दो चीज़ें बनती हैं?</p>
          <p><strong>उत्तर:</strong> <strong>पॉपकॉर्न</strong> और <strong>मक्के की रोटी</strong>।</p>
        </div>

        <h2>5. सीख</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें!</span>
          <p>भुट्टा और पॉपकॉर्न पैकेट के तले हुए चिप्स से कहीं अधिक सेहतमंद और पौष्टिक होते हैं!</p>
        </div>
      `,
      questions: [
        {
          text: "भुने हुए भुट्टे पर आमतौर पर स्वाद के लिए क्या लगाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नींबू और नमक" },
            { id: "b", text: "चीनी की चाशनी" },
            { id: "c", text: "साबुन" },
            { id: "d", text: "चॉकलेट" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गरम भुने भुट्टे पर नींबू और नमक लगाने से वह बहुत स्वादिष्ट लगता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मक्का के सूखे दानों को गरम करने पर क्या बनता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पॉपकॉर्न" },
            { id: "b", text: "जलेबी" },
            { id: "c", text: "बर्फ" },
            { id: "d", text: "चावल" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मक्का के दानों को गरम करने पर वे फूटकर पॉपकॉर्न बन जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भुट्टे के दाने अंदर मोतियों की तरह कतार में लगे होते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "छिलका हटाने पर भुट्टे में दाने सीधी कतारों में सजे दिखते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से संयुक्त अक्षर 'ट्ट' वाले शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "भुट्टा" },
            { id: "b", text: "खट्टा" },
            { id: "c", text: "लट्टू" },
            { id: "d", text: "गाजर" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "भुट्टा, खट्टा और लट्टू में 'ट्ट' का प्रयोग हुआ है। गाजर में नहीं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भुट्टे (मक्का) के ऊपर किस रंग के पत्ते (छिलके) और रेशे होते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हरे पत्ते और सुनहरे रेशे (बाल)" },
            { id: "b", text: "काले पत्ते और नीले पत्थर" },
            { id: "c", text: "केवल सफेद कागज" },
            { id: "d", text: "लोहे के तार" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "ताज़े भुट्टे के ऊपर हरे रंग के छिलके और मुलायम सुनहरे रेशे लगे होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "खेतों में भुट्टा (मक्का) और अन्य अनाज कौन उगाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किसान" },
            { id: "b", text: "बढ़ई" },
            { id: "c", text: "सुनार" },
            { id: "d", text: "चित्रकार" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हमारे किसान खेतों में कड़ी मेहनत करके मक्का, गेहूँ और चावल जैसी फसलें उगाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'भुट्टा' शब्द में किस प्रकार का संयुक्ताक्षर आया है, और यह किन दो अक्षरों से मिलकर बना है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'ट्ट' = आधा ट (ट्) + पूरा ट" },
            { id: "b", text: "'ट्ट' = आधा भ + पूरा उ" },
            { id: "c", text: "'ट्ट' = आधा क + पूरा त" },
            { id: "d", text: "'ट्ट' = दो अलग-अलग न" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'भुट्टा' में 'ट्ट' द्वित्व व्यंजन है, जो आधा ट (ट्) और पूरा ट मिलकर बनता है (जैसे खट्टा, पट्टा, लट्टू)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "ताज़ा भुना भुट्टा और पॉपकॉर्न पैकेट के तले हुए चिप्स से ज्यादा सेहतमंद और पौष्टिक होते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बिल्कुल सही! भुना भुट्टा प्राकृतिक अनाज है और बिना ज़्यादा तेल के बनता है, इसलिए यह सेहत के लिए बहुत अच्छा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "मक्का (भुट्टे) के दानों से बनने वाली सभी चीज़ें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पॉपकॉर्न" },
            { id: "b", text: "मक्के की रोटी" },
            { id: "c", text: "गरम भुना हुआ भुट्टा" },
            { id: "d", text: "नारियल की चटनी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पॉपकॉर्न, मक्के की रोटी और भुना भुट्टा मक्का से बनते हैं; नारियल की चटनी नारियल से बनती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "फूली रोटी",
      description:
        "इकाई 3, पाठ 12 — गेहूँ से आटा गूँथने और तवे पर गोल फूली रोटी बनने तक का पूरा सफर और भोजन के प्रति सम्मान।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>हमारी थाली में गरमा-गरम गोल <strong>फूली रोटी</strong> कैसे आती है? क्या रोटी अपने आप बन जाती है? नहीं! <strong>फूली रोटी</strong> पाठ हमें गेहूँ के खेत से लेकर चक्की, आटा गूँथने, बेलन-चकले से बेलने और तवे पर सेंकने तक की पूरी कहानी सिखाता है।</p>
        <ul>
          <li>रोटी बनाने के सभी चरणों को सही क्रम में जानना।</li>
          <li>रसोई की चीज़ों के नाम (चकला, बेलन, तवा, परात) सीखना।</li>
          <li>अन्न का सम्मान करना और भोजन बर्बाद न करना।</li>
        </ul>

        <h2>2. रोटी बनाने के 5 कदम</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">गेहूँ से फूली रोटी तक</span>
          <ol>
            <li><strong>कदम 1:</strong> खेत से <strong>गेहूँ</strong> के दाने आते हैं और चक्की में पिसकर <strong>आटा</strong> बनता है।</li>
            <li><strong>कदम 2:</strong> परात में आटे और थोड़ा पानी मिलाकर <strong>आटा गूँथते</strong> हैं।</li>
            <li><strong>कदम 3:</strong> गूँथे आटे की छोटी गोल <strong>लोई</strong> बनाते हैं।</li>
            <li><strong>कदम 4:</strong> <strong>चकले-बेलन</strong> से गोल रोटी बेलते हैं।</li>
            <li><strong>कदम 5:</strong> गरम <strong>तवे</strong> पर रखकर आँच पर सेंकते हैं—और रोटी गुब्बारे-सी <strong>फूल</strong> जाती है!</li>
          </ol>
        </div>

        <h2>3. रसोई शब्द-अर्थ तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>उपयोग / अर्थ</th>
              <th>आकार / गुण</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>परात</strong></td><td>आटा गूँथने की बड़ी थाली</td><td>गोल और गहरी</td></tr>
            <tr><td><strong>चकला</strong></td><td>गोल पटिया जिस पर रोटी बेलते हैं</td><td>गोल व सपाट</td></tr>
            <tr><td><strong>बेलन</strong></td><td>रोटी बेलने की लकड़ी</td><td>लंबी व बेलनाकार</td></tr>
            <tr><td><strong>तवा</strong></td><td>जिस पर रोटी सेंकी जाती है</td><td>लोहे का गोल तवा</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — रोटी किससे बनती है?</span>
          <p><strong>प्रश्न:</strong> रोटी बनाने के लिए आटा किस अनाज से पिसता है और उसे किस पर बेला जाता है?</p>
          <p><strong>उत्तर:</strong> आटा <strong>गेहूँ</strong> (या बाजरा, मक्का) से पिसता है और रोटी <strong>चकले-बेलन</strong> से बेली जाती है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — सही क्रम बताओ</span>
          <p><strong>प्रश्न:</strong> पहले क्या करते हैं: <em>रोटी सेंकना, आटा गूँथना, लोई बेलना</em>?</p>
          <p><strong>उत्तर:</strong> 1. आटा गूँथना &rarr; 2. लोई बेलना &rarr; 3. रोटी सेंकना।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — अन्न का सम्मान</span>
          <p><strong>प्रश्न:</strong> हमें थाली में उतना ही खाना क्यों लेना चाहिए जितना हम खा सकें?</p>
          <p><strong>उत्तर:</strong> क्योंकि रोटी और भोजन बनने में किसान और माता-पिता की बहुत मेहनत लगती है, इसलिए खाना कभी जूठा या बर्बाद नहीं करना चाहिए।</p>
        </div>

        <h2>5. सीख व सुरक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">रसोई सुरक्षा!</span>
          <p>गरम तवे और गैस के चूल्हे से बच्चों को दूर रहना चाहिए। रसोई के काम बड़ों की देख-रेख में ही सीखें।</p>
        </div>
      `,
      questions: [
        {
          text: "रोटी बेलने के लिए किन दो चीज़ों का उपयोग किया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चकला और बेलन" },
            { id: "b", text: "बल्ला और गेंद" },
            { id: "c", text: "पेन और किताब" },
            { id: "d", text: "कुर्सी और मेज़" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चकले पर लोई रखकर बेलन से गोल रोटी बेली जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रोटी बनाने के लिए सबसे पहले आटे में क्या मिलाकर गूँथते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रेत" },
            { id: "b", text: "पानी" },
            { id: "c", text: "स्याही" },
            { id: "d", text: "मिट्टी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आटे में पानी मिलाकर नरम आटा गूँथा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रोटी को गरम तवे पर रखकर सेंका जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बेलने के बाद रोटी गरम तवे पर दोनों तरफ से सेंकी जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रोटी बनाने में काम आने वाली सभी वस्तुएँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आटा" },
            { id: "b", text: "चकला-बेलन" },
            { id: "c", text: "तवा" },
            { id: "d", text: "साइकिल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "आटा, चकला-बेलन और तवा रोटी बनाने के काम आते हैं। साइकिल सवारी के लिए है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आटा गूँथने के लिए किस गोल और गहरे बर्तन का उपयोग किया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "परात" },
            { id: "b", text: "चम्मच" },
            { id: "c", text: "गिलास" },
            { id: "d", text: "चिमटा" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "परात एक बड़ी, गोल और गहरी थाली होती है जिसमें आटा और पानी मिलाकर आटा गूँथा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रोटी का आटा किस अनाज के दाने पिसवाकर बनता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गेहूँ" },
            { id: "b", text: "नींबू" },
            { id: "c", text: "टमाटर" },
            { id: "d", text: "सेब" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "खेत से आए गेहूँ के दानों को चक्की में पीसकर आटा बनाया जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "फूली रोटी बनाने के चरणों को बिल्कुल सही क्रम में चुनें: (1) आँच पर रोटी सेंकना, (2) परात में आटा गूँथना, (3) लोई बनाकर चकले-बेलन से बेलना।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 -> 3 -> 1" },
            { id: "b", text: "1 -> 2 -> 3" },
            { id: "c", text: "3 -> 1 -> 2" },
            { id: "d", text: "2 -> 1 -> 3" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सबसे पहले परात में आटा गूँथते हैं (2), फिर लोई बनाकर गोल रोटी बेलते हैं (3), और अंत में गरम तवे व आँच पर सेंकते हैं (1)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "हमें अपनी थाली में उतना ही भोजन लेना चाहिए जितना हम खा सकें और अन्न कभी बर्बाद नहीं करना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! थाली में रोटी तक पहुँचने में किसान और माता-पिता की बहुत मेहनत लगती है, इसलिए भोजन का सम्मान करना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "रसोई घर में सुरक्षा से जुड़े सभी सही नियम चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "गरम तवे और जलते गैस चूल्हे से दूर रहना" },
            { id: "b", text: "रसोई के काम बड़ों की देख-रेख में ही सीखना" },
            { id: "c", text: "खाना खाने से पहले हाथ धोना" },
            { id: "d", text: "जलती हुई आग के पास अकेले खेलना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "गरम तवे/गैस से दूर रहना, बड़ों की देख-रेख में सीखना और हाथ धोना सुरक्षित आदतें हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "मेला",
      description:
        "इकाई 4 (त्योहार और मेला), पाठ 13 — गाँव-शहर के मेले की रौनक, झूले, खिलौने, मिठाइयाँ, ए (े) की मात्रा और भीड़ में सावधानी।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>रंग-बिरंगे गुब्बारे, गोल घूमने वाला चर्खी-झूला, बांसुरी की तान और गरम जलेबियाँ—वाह, यह तो <strong>मेला</strong> है! इकाई 4 के पाठ <strong>मेला</strong> में बच्चे अपने माता-पिता और दोस्तों के साथ मेले की सैर करते हैं।</p>
        <ul>
          <li>मेले में दिखने वाली चीज़ों और दुकानों के नाम जानना।</li>
          <li><strong>ए (े)</strong> और <strong>ऐ (ै)</strong> की मात्रा वाले शब्द पहचानना।</li>
          <li>भीड़ में बड़ों का हाथ पकड़कर रहने का सुरक्षा नियम सीखना।</li>
        </ul>

        <h2>2. मेले की सैर</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मेले में क्या-क्या दिखा?</span>
          <ul>
            <li><strong>झूले:</strong> बड़ा गोल चर्खी-झूला और नाव वाला झूला।</li>
            <li><strong>खिलौने:</strong> गुब्बारे, बांसुरी, फिरकी (चकरी), मिट्टी के खिलौने।</li>
            <li><strong>खान-पान:</strong> जलेबी, चाट, कुल्फी और ठंडा शरबत।</li>
          </ul>
        </div>

        <h2>3. ए (े) व ऐ (ै) मात्रा तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>मात्रा</th>
              <th>उदाहरण शब्द</th>
              <th>अर्थ / पहचान</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>ए (े) की मात्रा</strong></td><td>मेला, केला, पेड़, जलेबी</td><td>ऊपर एक मात्रा</td></tr>
            <tr><td><strong>ऐ (ै) की मात्रा</strong></td><td>सैर, थैला, पैसा, मैना</td><td>ऊपर दो मात्राएँ</td></tr>
            <tr><td><strong>दुकानें</strong></td><td>मिठाई, खिलौना, गुब्बारा</td><td>मेले की रौनक</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — मेले में दिखने वाली चीज़ें</span>
          <p><strong>प्रश्न:</strong> मेले में मिलने वाले तीन खिलौनों के नाम बताओ।</p>
          <p><strong>उत्तर:</strong> गुब्बारा, बांसुरी और फिरकी (या खिलौना कार)।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — मात्रा अंतर</span>
          <p><strong>प्रश्न:</strong> 'मेला' और 'सैर' में किस-किस मात्रा का अंतर है?</p>
          <p><strong>उत्तर:</strong> 'मेला' में <strong>ए (े)</strong> की एक मात्रा है, और 'सैर' में <strong>ऐ (ै)</strong> की दो मात्राएँ हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — भीड़ में सुरक्षा</span>
          <p><strong>प्रश्न:</strong> मेले की भीड़ में खोने से बचने के लिए हमें क्या करना चाहिए?</p>
          <p><strong>उत्तर:</strong> हमेशा अपने माता-पिता या बड़ों का <strong>हाथ पकड़कर</strong> चलना चाहिए और कभी अकेले दूर नहीं भागना चाहिए।</p>
        </div>

        <h2>5. सीख व सुरक्षा नियम</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">मेले का सुनहरा नियम!</span>
          <p>मेले में खुले और मक्खी बैठे खाने की जगह ताज़ी, ढकी हुई चीज़ें ही खाएँ और अपने परिवार का मोबाइल नंबर व पता याद रखें।</p>
        </div>
      `,
      questions: [
        {
          text: "'मेला' शब्द के पहले अक्षर 'म' पर किसकी मात्रा लगी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आ (ा)" },
            { id: "b", text: "ए (े)" },
            { id: "c", text: "ओ (ो)" },
            { id: "d", text: "उ (ु)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "म + े + ल + ा = मेला। इसमें 'ए' (े) की मात्रा लगी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मेले की भीड़ में घूमते समय बच्चों को क्या करना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अकेले भीड़ में दौड़ जाना चाहिए" },
            { id: "b", text: "माता-पिता या बड़ों का हाथ पकड़कर चलना चाहिए" },
            { id: "c", text: "अनजान व्यक्ति के साथ चले जाना चाहिए" },
            { id: "d", text: "आँख बंद करके चलना चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "भीड़ में बड़ों का हाथ पकड़कर चलने से हम खोने से बचे रहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सैर' और 'पैसा' शब्दों में 'ऐ (ै)' की मात्रा लगी होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "स + ै + र = सैर और प + ै + स + ा = पैसा; दोनों में ऐ (ै) की दो मात्राएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मेले में आमतौर पर दिखाई देने वाली सभी चीज़ें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रंग-बिरंगे गुब्बारे" },
            { id: "b", text: "बड़ा गोल झूला" },
            { id: "c", text: "खिलौने और जलेबी की दुकान" },
            { id: "d", text: "बर्फ का पहाड़" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "मेले में गुब्बारे, झूले और खिलौने-जलेबी की दुकानें होती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मेले में हवा के साथ घूमने वाला कौन-सा रंग-बिरंगा खिलौना बच्चों को बहुत पसंद आता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फिरकी (चकरी)" },
            { id: "b", text: "तवा" },
            { id: "c", text: "हथौड़ा" },
            { id: "d", text: "झाड़ू" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "मेले में गुब्बारे, बांसुरी, मिट्टी के खिलौने और हवा में घूमने वाली फिरकी (चकरी) मिलती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मेले में खाने-पीने की कौन-सी बात स्वास्थ्य के लिए सबसे सुरक्षित है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ताज़ी और ढकी हुई चीज़ें ही खाना" },
            { id: "b", text: "मक्खी बैठा हुआ खुला सामान खाना" },
            { id: "c", text: "बिना हाथ धोए कुछ भी उठा लेना" },
            { id: "d", text: "बासी मिठाई खाना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "मेले में खुले और मक्खी बैठे भोजन से पेट खराब हो सकता है, इसलिए हमेशा ताज़ी और ढकी हुई चीज़ें खाएँ।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मेला' और 'सैर' शब्दों में लगी मात्राओं का बिल्कुल सही अंतर क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'मेला' में ए (े) की एक मात्रा है, और 'सैर' में ऐ (ै) की दो मात्राएँ हैं" },
            { id: "b", text: "'मेला' में दो मात्राएँ हैं और 'सैर' में एक मात्रा है" },
            { id: "c", text: "दोनों शब्दों में ओ (ो) की मात्रा है" },
            { id: "d", text: "दोनों शब्दों में कोई मात्रा नहीं है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "ए (े) की मात्रा में अक्षर के ऊपर एक तिरछी रेखा होती है (मेला, केला), जबकि ऐ (ै) की मात्रा में ऊपर दो रेखाएँ होती हैं (सैर, पैसा, थैला)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "मेले में जाते समय बच्चों को अपने परिवार का फोन नंबर और घर का पता याद रखना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! यह भीड़ में सुरक्षित रहने का बहुत ज़रूरी नियम है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से ए (े) की एक मात्रा वाले सभी शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "केला" },
            { id: "b", text: "पेड़" },
            { id: "c", text: "जलेबी" },
            { id: "d", text: "थैला" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "केला, पेड़ और जलेबी में ए (े) की एक मात्रा है; 'थैला' में ऐ (ै) की दो मात्राएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "बरखा और मेघा",
      description:
        "इकाई 4, पाठ 14 — वर्षा ऋतु में बरखा और मेघा की खुशी, काले बादल, कागज की नाव और वर्षा के लाभ।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>टिप-टिप बरसा पानी! <strong>बरखा और मेघा</strong> पाठ हमें वर्षा ऋतु (मानसून) के सुहावने दृश्य दिखाता है—जब आसमान में काले-काले बादल छा जाते हैं, मोर नाचते हैं, मेंढक टर्राते हैं और बच्चे पानी में कागज की नाव तैराते हैं।</p>
        <ul>
          <li>बरसात के मौसम के प्राकृतिक बदलाव पहचानना।</li>
          <li><strong>वर्षा</strong> के पर्यायवाची शब्द (बरखा, बारिश, मेघ, बादल) जानना।</li>
          <li>जल संरक्षण (बारिश का पानी बचाना) का महत्व समझना।</li>
        </ul>

        <h2>2. बारिश का सुंदर दृश्य</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">बरसात में क्या-क्या होता है?</span>
          <ul>
            <li>आसमान में काले <strong>मेघ (बादल)</strong> घिर आते हैं।</li>
            <li>बिजली चमकती है और ठंडी बूँदें बरसती हैं।</li>
            <li>बच्चे रंग-बिरंगी <strong>कागज की नाव</strong> बनाते हैं और छाता व रेनकोट पहनते हैं।</li>
            <li>खेतों में फसलें हरी-भरी हो जाती हैं!</li>
          </ul>
        </div>

        <h2>3. समान अर्थ वाले शब्द (पर्यायवाची) तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>समान अर्थ (पर्यायवाची)</th>
              <th>संबंधित दृश्य</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>बरखा</strong></td><td>बारिश, वर्षा, बरसात</td><td>टिप-टिप गिरती बूँदें</td></tr>
            <tr><td><strong>मेघ</strong></td><td>बादल, घन</td><td>आसमान में तैरते बादल</td></tr>
            <tr><td><strong>पानी</strong></td><td>जल, नीर</td><td>नदी, तालाब और फसल के लिए</td></tr>
            <tr><td><strong>नाव</strong></td><td>नौका, कश्ती</td><td>बच्चों की कागज की नाव</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — बारिश में बच्चे क्या बनाते हैं?</span>
          <p><strong>प्रश्न:</strong> बरसात के पानी में बच्चे क्या बनाकर तैराते हैं?</p>
          <p><strong>उत्तर:</strong> बच्चे <strong>कागज की नाव</strong> बनाकर पानी में तैराते हैं।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — बारिश से किसे लाभ?</span>
          <p><strong>प्रश्न:</strong> बारिश होने से पेड़-पौधों और किसानों को क्या फायदा होता है?</p>
          <p><strong>उत्तर:</strong> पेड़-पौधे हरे-भरे हो जाते हैं और किसानों की फसलों को सिंचाई के लिए पानी मिलता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — समान अर्थ</span>
          <p><strong>प्रश्न:</strong> 'मेघ' और 'बरखा' का एक-एक और नाम बताओ।</p>
          <p><strong>उत्तर:</strong> मेघ = <strong>बादल</strong> | बरखा = <strong>बारिश (वर्षा)</strong>।</p>
        </div>

        <h2>5. सीख व सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">बारिश में ध्यान रखें</span>
          <p>बारिश में भीगने से बचने के लिए <strong>छाता या रेनकोट</strong> का उपयोग करें और सड़क के गड्ढों से बचकर चलें।</p>
        </div>
      `,
      questions: [
        {
          text: "'बरखा' शब्द का समान अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धूप" },
            { id: "b", text: "बारिश (वर्षा)" },
            { id: "c", text: "आग" },
            { id: "d", text: "बर्फ" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बरखा, बारिश और वर्षा एक ही अर्थ वाले शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बारिश के पानी में बच्चे किस चीज़ की नाव बनाकर तैराते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कागज की" },
            { id: "b", text: "लोहे की" },
            { id: "c", text: "पत्थर की" },
            { id: "d", text: "काँच की" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बच्चे खुशी से कागज की नाव मोड़कर बारिश के पानी में चलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बारिश के मौसम में आसमान में काले बादल छा जाते हैं और कभी-कभी इंद्रधनुष भी दिखता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बारिश में बादल छाते हैं और धूप निकलने पर इंद्रधनुष बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से बारिश के मौसम से जुड़ी सभी चीज़ें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "छाता" },
            { id: "b", text: "कागज की नाव" },
            { id: "c", text: "मोर का नाचना" },
            { id: "d", text: "ऊनी स्वेटर और आग तापना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "छाता, कागज की नाव और मोर का नाचना बारिश से जुड़े हैं। स्वेटर और आग तापना सर्दी के मौसम से जुड़े हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से कौन-सा शब्द 'मेघ' का समान अर्थ (पर्यायवाची) है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बादल" },
            { id: "b", text: "सूरज" },
            { id: "c", text: "नाव" },
            { id: "d", text: "पत्थर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "मेघ, बादल और घन—तीनों का अर्थ एक ही है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बारिश होने से किसानों और खेतों को क्या बड़ा लाभ होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खेतों की फसलों को सिंचाई के लिए पानी मिलता है और पेड़ हरे-भरे होते हैं" },
            { id: "b", text: "खेत पूरी तरह सूख जाते हैं" },
            { id: "c", text: "नदियाँ खाली हो जाती हैं" },
            { id: "d", text: "पेड़-पौधे मुरझा जाते हैं" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "वर्षा के जल से खेतों की फसलें लहलहाती हैं और पेड़-पौधे हरे-भरे हो जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "निम्न में से पर्यायवाची (समान अर्थ वाले) शब्दों की कौन-सी जोड़ी बिल्कुल सही है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पानी - जल और नाव - नौका" },
            { id: "b", text: "बरखा - धूप और मेघ - नाव" },
            { id: "c", text: "बादल - सूखा और जल - आग" },
            { id: "d", text: "कश्ती - छतरी और घन - मोर" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पानी का समानार्थी 'जल/नीर' और नाव का समानार्थी 'नौका/कश्ती' होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "तेज़ बारिश में भीगने से बचने के लिए हम छाता या रेनकोट पहनते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! छाता और रेनकोट हमें बारिश की बूँदों से सूखा और सुरक्षित रखते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "समान अर्थ वाले शब्दों के सभी सही समूह चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बरखा = बारिश = वर्षा" },
            { id: "b", text: "मेघ = बादल = घन" },
            { id: "c", text: "नाव = नौका = कश्ती" },
            { id: "d", text: "पानी = रेत = पत्थर" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बरखा/बारिश/वर्षा, मेघ/बादल/घन और नाव/नौका/कश्ती सही पर्यायवाची समूह हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "होली",
      description:
        "इकाई 4, पाठ 15 — रंगों के त्योहार होली की खुशियाँ, गुलाल, गीत-संगीत, प्रेम-भाईचारा और प्राकृतिक रंगों का उपयोग।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>होली</strong> रंगों, प्रेम और भाईचारे का त्योहार है! इस पाठ में सभी बच्चे और बड़े मिलकर गुलाल लगाते हैं, गुझिया खाते हैं और गीत गाते हुए खुशियाँ मनाते हैं।</p>
        <ul>
          <li>होली के त्योहार का महत्व और परंपराएँ जानना।</li>
          <li>हिंदी में <strong>रंगों के नाम</strong> (लाल, पीला, हरा, नीला, गुलाबी) पढ़ना व लिखना।</li>
          <li><strong>सुरक्षित और पर्यावरण-मित्र होली</strong> (प्राकृतिक गुलाल, पानी की बचत) सीखना।</li>
        </ul>

        <h2>2. होली की खुशियाँ</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">रंगों और भाईचारे का त्योहार</span>
          <p>होली <strong>फाल्गुन</strong> मास (वसंत ऋतु) में मनाई जाती है। लोग पुराने झगड़े भूलकर एक-दूसरे को गले लगाते हैं, गुलाल लगाते हैं और मीठी <strong>गुझिया</strong> खिलाते हैं।</p>
        </div>

        <h2>3. रंग और त्योहार शब्द तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>रंग / शब्द</th>
              <th>कहाँ दिखता है</th>
              <th>होली से जुड़ाव</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>लाल</strong></td><td>गुलाब, टमाटर</td><td>गुलाल का मुख्य रंग</td></tr>
            <tr><td><strong>पीला</strong></td><td>गेंदा फूल, हल्दी</td><td>हल्दी व टेसू के फूल का रंग</td></tr>
            <tr><td><strong>हरा</strong></td><td>पत्ते, घास</td><td>पालक या पत्तों से बना प्राकृतिक रंग</td></tr>
            <tr><td><strong>गुझिया</strong></td><td>खोए-मेवे की मिठाई</td><td>होली का विशेष पकवान</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — त्योहार पहचानो</span>
          <p><strong>प्रश्न:</strong> रंगों का त्योहार किसे कहते हैं और इसमें कौन-सा पकवान खास तौर पर बनता है?</p>
          <p><strong>उत्तर:</strong> <strong>होली</strong> को रंगों का त्योहार कहते हैं और इसमें <strong>गुझिया</strong> खास तौर पर बनती है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — सुरक्षित होली</span>
          <p><strong>प्रश्न:</strong> हमें कैसी होली खेलनी चाहिए—पक्के रासायनिक रंगों से या फूलों के प्राकृतिक गुलाल से?</p>
          <p><strong>उत्तर:</strong> हमें फूलों (जैसे टेसू, गेंदा) से बने <strong>प्राकृतिक गुलाल</strong> से होली खेलनी चाहिए ताकि त्वचा और आँखें सुरक्षित रहें और पानी भी बचे।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — होली के रंग</span>
          <p><strong>प्रश्न:</strong> इंद्रधनुष या होली के किन्हीं चार रंगों के नाम हिंदी में लिखो।</p>
          <p><strong>उत्तर:</strong> <strong>लाल, पीला, हरा, नीला</strong> (और गुलाबी, नारंगी)।</p>
        </div>

        <h2>5. सुरक्षा व पर्यावरण टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">शुभ और सुरक्षित होली!</span>
          <ul>
            <li>किसी की आँखों में रंग या पानी के गुब्बारे कभी न मारें।</li>
            <li>पशु-पक्षियों (कुत्ते, गाय, चिड़िया) पर रंग कभी न डालें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "इनमें से किस त्योहार को 'रंगों का त्योहार' कहा जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "होली" },
            { id: "b", text: "दीवाली" },
            { id: "c", text: "रक्षाबंधन" },
            { id: "d", text: "पोंगल" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "होली को रंगों का त्योहार कहते हैं। दीवाली को दीपों का त्योहार कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "होली के अवसर पर कौन-सी मीठी चीज़ विशेष रूप से बनाई जाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गुझिया" },
            { id: "b", text: "नमकीन पापड़" },
            { id: "c", text: "खिचड़ी" },
            { id: "d", text: "दलिया" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "होली पर घरों में स्वादिष्ट मीठी गुझिया बनाई जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हमें पशु-पक्षियों पर होली का रंग नहीं डालना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रंग पशु-पक्षियों की आँखों और त्वचा को नुकसान पहुँचा सकता है, इसलिए उन पर रंग नहीं डालना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से सुरक्षित और अच्छी होली के तरीके चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्राकृतिक गुलाल से खेलना" },
            { id: "b", text: "पानी की बर्बादी रोकना" },
            { id: "c", text: "किसी की आँख में रंग डालना" },
            { id: "d", text: "प्यार से गले मिलकर शुभकामनाएँ देना" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "प्राकृतिक गुलाल, जल संरक्षण और प्रेम से बधाई देना सही तरीके हैं। आँखों में रंग डालना खतरनाक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "होली का त्योहार हिंदी महीने के अनुसार किस ऋतु और मास में मनाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वसंत ऋतु (फाल्गुन मास)" },
            { id: "b", text: "कड़ाके की सर्दी (पौष मास)" },
            { id: "c", text: "तेज़ बारिश (सावन मास)" },
            { id: "d", text: "बहुत गर्म लू (जेठ मास)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "होली फाल्गुन मास में वसंत ऋतु के सुहावने मौसम में मनाई जाती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सुरक्षित और पर्यावरण-मित्र होली खेलने के लिए पीला रंग किन फूलों या चीज़ों से बनाया जा सकता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "टेसू व गेंदे के फूलों और हल्दी से" },
            { id: "b", text: "काले धुएँ और पेंट से" },
            { id: "c", text: "कीचड़ और गंदे पानी से" },
            { id: "d", text: "रासायनिक तेज़ाब से" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "टेसू, गेंदे के फूल और हल्दी से बना प्राकृतिक पीला गुलाल त्वचा और आँखों के लिए सुरक्षित होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "होली हमें कौन-सा सबसे सुंदर सामाजिक संदेश देती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पुराने झगड़े भुलाकर प्रेम, भाईचारे और खुशी से गले मिलना" },
            { id: "b", text: "राहगीरों पर ज़बरदस्ती पानी के गुब्बारे फेंकना" },
            { id: "c", text: "खूब सारा पानी सड़क पर बर्बाद करना" },
            { id: "d", text: "किसी से बात न करके घर में छिप जाना" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "होली प्रेम और एकता का त्योहार है—लोग पुराने गिले-शिकवे भुलाकर गले मिलते हैं और गुलाल लगाते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "हमें किसी की आँखों में रंग या तेज़ी से पानी के गुब्बारे कभी नहीं मारने चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बिल्कुल सही! आँखों में रंग या गुब्बारा लगने से गंभीर चोट लग सकती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से होली के प्राकृतिक रंगों और उनके सही स्रोतों का मिलान चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हरा रंग -> पालक या हरी पत्तियाँ" },
            { id: "b", text: "पीला रंग -> हल्दी या गेंदा फूल" },
            { id: "c", text: "लाल रंग -> गुलाब की पंखुड़ियाँ या चुकंदर" },
            { id: "d", text: "नीला रंग -> कार का पेट्रोल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पालक/पत्तियाँ, हल्दी/गेंदा और गुलाब/चुकंदर से सुरक्षित प्राकृतिक रंग बनते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "जन्मदिवस पर पेड़ लगाओ",
      description:
        "इकाई 4, पाठ 16 — हर जन्मदिन पर एक पौधा लगाने का सुंदर संदेश, पेड़ों के लाभ और प्रकृति संरक्षण।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>अपने जन्मदिन पर केक और गुब्बारों के साथ अगर हम एक नन्हा-सा <strong>पौधा</strong> भी लगाएँ तो कितना अद्भुत होगा! <strong>जन्मदिवस पर पेड़ लगाओ</strong> पाठ हमें पेड़ों से दोस्ती करने और धरती को हरा-भरा बनाने की प्रेरणा देता है।</p>
        <ul>
          <li>पेड़ों से मिलने वाले लाभ (ऑक्सीजन, छाया, फल, फूल, बारिश) जानना।</li>
          <li><strong>एक-अनेक</strong> (<span class="note-formula">पौधा-पौधे, पेड़-पेड़</span>) और संयुक्ताक्षर (<span class="note-formula">न्म</span> = जन्म) समझना।</li>
          <li>नियमित रूप से पौधे को पानी देने की जिम्मेदारी निभाना।</li>
        </ul>

        <h2>2. पेड़ हमारे सच्चे मित्र क्यों हैं?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पेड़ों के अनमोल उपहार</span>
          <ul>
            <li>पेड़ हमें सांस लेने के लिए शुद्ध हवा (<strong>ऑक्सीजन</strong>) देते हैं।</li>
            <li>गर्मियों में ठंडी <strong>छाया</strong> और मीठे <strong>फल-फूल</strong> देते हैं।</li>
            <li>पक्षियों को घोंसला बनाने के लिए घर देते हैं और बादलों को बरसने में मदद करते हैं।</li>
          </ul>
        </div>

        <h2>3. शब्द-अर्थ व वचन तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>एक (एकवचन)</th>
              <th>अनेक (बहुवचन)</th>
              <th>अर्थ / उपयोग</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>पौधा</strong></td><td>पौधे</td><td>छोटा नन्हा पेड़</td></tr>
            <tr><td><strong>पत्ता</strong></td><td>पत्ते</td><td>पेड़ का हरा भाग</td></tr>
            <tr><td><strong>फूल</strong></td><td>फूल</td><td>खुशबूदार और रंगीन हिस्सा</td></tr>
            <tr><td><strong>डाली</strong></td><td>डालियाँ</td><td>पेड़ की शाखा</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — जन्मदिवस का अच्छा काम</span>
          <p><strong>प्रश्न:</strong> पाठ में जन्मदिवस पर क्या अच्छा काम करने की सलाह दी गई है?</p>
          <p><strong>उत्तर:</strong> पाठ में अपने जन्मदिवस पर कम से कम एक <strong>पेड़ (पौधा) लगाने</strong> और उसकी देखभाल करने की सलाह दी गई है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — पौधा बड़ा कैसे होता है?</span>
          <p><strong>प्रश्न:</strong> छोटे पौधे को बड़ा पेड़ बनने के लिए किन तीन चीज़ों की जरूरत होती है?</p>
          <p><strong>उत्तर:</strong> <strong>मिट्टी, पानी और सूरज की धूप</strong> (तथा हवा)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — एक से अनेक</span>
          <p><strong>प्रश्न:</strong> वचन बदलो: <em>पौधा, पत्ता, डाली</em>।</p>
          <p><strong>उत्तर:</strong> पौधा &rarr; <strong>पौधे</strong> | पत्ता &rarr; <strong>पत्ते</strong> | डाली &rarr; <strong>डालियाँ</strong>।</p>
        </div>

        <h2>5. पर्यावरण प्रतिज्ञा</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">हरियाली टिप!</span>
          <p>केवल पौधा लगाना काफी नहीं है—रोज़ उसमें थोड़ा पानी डालना और जानवरों से बचाना भी जरूरी है!</p>
        </div>
      `,
      questions: [
        {
          text: "इस पाठ के अनुसार हमें अपने जन्मदिवस पर क्या करना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पेड़ (पौधा) लगाना चाहिए" },
            { id: "b", text: "पत्ते तोड़ने चाहिए" },
            { id: "c", text: "फूल मसलने चाहिए" },
            { id: "d", text: "पेड़ काटना चाहिए" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पाठ हमें जन्मदिन पर पेड़ लगाकर धरती को हरा-भरा बनाने की सीख देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "एक छोटे पौधे को बढ़ने के लिए किसकी आवश्यकता होती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पानी, मिट्टी और धूप की" },
            { id: "b", text: "केवल प्लास्टिक की" },
            { id: "c", text: "अँधेरे कमरे की" },
            { id: "d", text: "गर्म तेल की" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पौधों को बढ़ने के लिए पानी, उपजाऊ मिट्टी, हवा और सूरज की धूप चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पेड़ हमें सांस लेने के लिए शुद्ध हवा और छाया देते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पेड़ ऑक्सीजन देते हैं, ठंडी छाया देते हैं और फल-फूल प्रदान करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पेड़ों से हमें मिलने वाले सभी उपहार चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शुद्ध हवा" },
            { id: "b", text: "मीठे फल और फूल" },
            { id: "c", text: "ठंडी छाया" },
            { id: "d", text: "प्लास्टिक की बोतल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पेड़ हमें हवा, फल, फूल और छाया देते हैं। प्लास्टिक कारखाने में बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'जन्मदिवस' शब्द में कौन-सा संयुक्ताक्षर (आधा अक्षर + पूरा अक्षर) आया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "न्म (आधा न + म)" },
            { id: "b", text: "ट्ट (आधा ट + ट)" },
            { id: "c", text: "च्च (आधा च + च)" },
            { id: "d", text: "क्त (आधा क + त)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'जन्म' शब्द में आधा न (न्) और पूरा म मिलकर 'न्म' बना है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'पौधा' और 'पत्ता' शब्दों के सही बहुवचन (अनेक) रूप क्या होंगे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पौधे और पत्ते" },
            { id: "b", text: "पौधाएँ और पत्ताएँ" },
            { id: "c", text: "पौधो और पत्तो" },
            { id: "d", text: "पौधिया और पत्तिया" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "एक से अनेक बनाने पर: एक पौधा -> अनेक पौधे, एक पत्ता -> अनेक पत्ते।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रिया ने अपने जन्मदिन पर एक नन्हा आम का पौधा लगाया, पर उसके बाद कई हफ्तों तक उसमें बिल्कुल पानी नहीं डाला। क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पौधा सूख जाएगा, क्योंकि पौधा लगाने के बाद रोज़ पानी और देखभाल ज़रूरी है" },
            { id: "b", text: "पौधा दो दिन में बड़ा पेड़ बन जाएगा" },
            { id: "c", text: "पौधा अपने आप पानी की बोतल ले आएगा" },
            { id: "d", text: "पौधे पर तुरंत 100 आम लग जाएँगे" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "केवल पौधा लगाना काफी नहीं होता—रोज़ पानी देना, धूप मिलना और जानवरों से बचाना भी उतना ही ज़रूरी है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "पेड़ पक्षियों को घोंसला बनाने के लिए सुरक्षित घर भी देते हैं और बादलों को बरसने में मदद करते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! पेड़ पक्षियों और गिलहरियों का घर होते हैं तथा बारिश लाने और हवा शुद्ध करने में मदद करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "एकवचन से बहुवचन की सभी सही जोड़ियाँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पौधा -> पौधे" },
            { id: "b", text: "पत्ता -> पत्ते" },
            { id: "c", text: "डाली -> डालियाँ" },
            { id: "d", text: "फूल -> फूलियाँ" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पौधा-पौधे, पत्ता-पत्ते और डाली-डालियाँ सही रूप हैं। 'फूल' का बहुवचन 'फूल' (जैसे अनेक फूल) होता है, फूलियाँ नहीं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "हवा",
      description:
        "इकाई 5 (आस-पास/प्रकृति), पाठ 17 — दिखाई न देने वाली पर महसूस होने वाली हवा, पतंग, पवनचक्की और हवा के उपयोग।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>क्या आपने कभी <strong>हवा</strong> को देखा है? हम हवा को देख नहीं सकते, पर जब पेड़ों के पत्ते सरसराते हैं, कपड़े सूखते हैं और पतंग आकाश में उड़ती है—तब हम हवा को <strong>महसूस</strong> करते हैं!</p>
        <ul>
          <li>हवा के गुण समझना (हवा हर जगह है, अदृश्य है, पर बल रखती है)।</li>
          <li><strong>हवा, पवन, समीर, वायु</strong> जैसे शब्द सीखना।</li>
          <li>स्वच्छ हवा (बिना धुएँ की हवा) का महत्व जानना।</li>
        </ul>

        <h2>2. हवा क्या-क्या करती है?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">हवा के कमाल</span>
          <ul>
            <li><strong>सांस लेना:</strong> सभी इंसान, जानवर और पेड़-पौधे हवा में सांस लेते हैं।</li>
            <li><strong>उड़ाना व चलाना:</strong> हवा पतंग उड़ाती है, नाव की पाल चलाती है और फिरकी घुमाती है।</li>
            <li><strong>सुखाना व ठंडक:</strong> गीले कपड़े हवा से सूखते हैं और ठंडी हवा गर्मी में आराम देती है।</li>
          </ul>
        </div>

        <h2>3. शब्द-अर्थ व गुण तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>हवा / वायु</strong></td><td>पृथ्वी के चारों ओर की गैस</td><td>हम शुद्ध वायु में सांस लेते हैं।</td></tr>
            <tr><td><strong>सरसराना</strong></td><td>हवा से पत्तों की आवाज़</td><td>पेड़ के पत्ते सरसरा रहे हैं।</td></tr>
            <tr><td><strong>फिरकी</strong></td><td>हवा में घूमने वाला खिलौना</td><td>तेज़ हवा से फिरकी घूमती है।</td></tr>
            <tr><td><strong>आँधी</strong></td><td>बहुत तेज़ चलने वाली हवा</td><td>आँधी में धूल उड़ती है।</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — हवा कैसे पता चलती है?</span>
          <p><strong>प्रश्न:</strong> हवा दिखाई नहीं देती, फिर हमें कैसे पता चलता है कि हवा चल रही है?</p>
          <p><strong>उत्तर:</strong> पेड़ों के पत्तों के हिलने, पतंग उड़ने और चेहरे पर ठंडक महसूस होने से पता चलता है कि हवा चल रही है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — हवा भरे खिलौने</span>
          <p><strong>प्रश्न:</strong> ऐसे दो खिलौनों के नाम बताओ जिनके अंदर हवा भरी जाती है।</p>
          <p><strong>उत्तर:</strong> <strong>गुब्बारा</strong> और <strong>फुटबॉल</strong> (या टायर/ट्यूब)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — हवा को साफ कैसे रखें?</span>
          <p><strong>प्रश्न:</strong> हवा को धुएँ से गंदा होने से बचाने के लिए क्या करना चाहिए?</p>
          <p><strong>उत्तर:</strong> अधिक से अधिक <strong>पेड़ लगाने</strong> चाहिए और कूड़ा या पटाखे नहीं जलाने चाहिए।</p>
        </div>

        <h2>5. सीख</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें!</span>
          <p>हवा हर जगह मौजूद है—खाली दिखने वाले गिलास और गुब्बारे में भी हवा होती है!</p>
        </div>
      `,
      questions: [
        {
          text: "इनमें से किस वस्तु को उड़ाने के लिए चलती हुई हवा की जरूरत होती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पतंग" },
            { id: "b", text: "ईंट" },
            { id: "c", text: "कुर्सी" },
            { id: "d", text: "पत्थर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पतंग और फिरकी हवा के सहारे आकाश में उड़ती व घूमती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बहुत तेज़ और धूल भरी चलने वाली हवा को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बरसात" },
            { id: "b", text: "आँधी" },
            { id: "c", text: "धूप" },
            { id: "d", text: "ओस" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जब हवा बहुत तेज़ी से धूल उड़ाते हुए चलती है तो उसे आँधी कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हवा हमें आँखों से साफ दिखाई देती है और उसका रंग नीला होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हवा अदृश्य (दिखाई न देने वाली) और रंगहीन होती है; हम केवल उसे महसूस कर सकते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हवा से जुड़े सभी सही कथन चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हवा गीले कपड़ों को सुखाती है।" },
            { id: "b", text: "सभी जीव हवा में सांस लेते हैं।" },
            { id: "c", text: "हवा से फिरकी और पवनचक्की घूमती है।" },
            { id: "d", text: "हवा केवल बंद अलमारी के अंदर होती है।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "हवा कपड़े सुखाती है, सांस लेने के काम आती है और फिरकी घुमाती है। हवा हर जगह मौजूद है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "हवा से जब पेड़ों के पत्ते हिलते हैं और हल्की आवाज़ करते हैं, तो उसे क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सरसराना" },
            { id: "b", text: "दहाड़ना" },
            { id: "c", text: "भौंकना" },
            { id: "d", text: "टिमटिमाना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हवा चलने पर पेड़ों के पत्तों के हिलने की आवाज़ को 'सरसराना' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से किन दोनों चीज़ों के अंदर हवा भरी जाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गुब्बारा और फुटबॉल" },
            { id: "b", text: "ईंट और पत्थर" },
            { id: "c", text: "लोहे की कील और कटोरी" },
            { id: "d", text: "किताब और पेंसिल" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गुब्बारे, फुटबॉल और साइकिल के टायर में हवा भरी जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हवा को धुएँ से गंदा (प्रदूषित) होने से बचाने का सबसे अच्छा उपाय क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अधिक से अधिक पेड़ लगाना और कूड़ा या पटाखे न जलाना" },
            { id: "b", text: "सड़क पर प्लास्टिक और सूखे पत्ते जलाना" },
            { id: "c", text: "सारे पेड़ काट देना" },
            { id: "d", text: "पास की दुकान जाने के लिए भी धुआँ छोड़ने वाली कार चलाना" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पेड़ हवा को शुद्ध रखते हैं, और कूड़ा-पटाखे न जलाने से हवा धुएँ से साफ रहती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "खाली दिखने वाले काँच के गिलास और कमरे के अंदर भी हर जगह हवा मौजूद होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! हवा अदृश्य है पर पृथ्वी के चारों ओर और खाली दिखने वाले बर्तनों में भी भरी होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'हवा' शब्द के सभी समान अर्थ वाले (पर्यायवाची) शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वायु" },
            { id: "b", text: "पवन" },
            { id: "c", text: "समीर" },
            { id: "d", text: "अग्नि" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वायु, पवन और समीर हवा के समान अर्थ वाले शब्द हैं। 'अग्नि' का अर्थ आग होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "कितनी प्यारी है ये दुनिया",
      description:
        "इकाई 5, पाठ 18 — सूरज, चाँद, नदियों, पहाड़ों, फूलों और चिड़ियों से सजी सुंदर धरती के प्रति कृतज्ञता और प्रकृति प्रेम।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>सुबह का सुनहरा सूरज, कल-कल बहती नदियाँ, चहकती चिड़ियाँ और रंग-बिरंगे फूल—सचमुच <strong>कितनी प्यारी है ये दुनिया</strong>! यह पाठ बच्चों को प्रकृति की सुंदरता को निहारने और उसकी रक्षा करने की भावना सिखाता है।</p>
        <ul>
          <li>प्रकृति की विभिन्न चीज़ों (पहाड़, नदी, झरने, सूरज, तारे, फूल) को पहचानना।</li>
          <li>हमारी धरती को साफ और सुंदर बनाए रखने के उपाय सीखना।</li>
          <li>कविता/पाठ के सुंदर वर्णन वाले शब्द पढ़ना।</li>
        </ul>

        <h2>2. प्रकृति के अनुपम नज़ारे</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">हमारी प्यारी धरती</span>
          <p>हमारी दुनिया में ऊँचे-ऊँचे <strong>पहाड़</strong>, मीठे पानी की <strong>नदियाँ</strong>, हरे-भरे <strong>जंगल</strong> और सुंदर <strong>जीव-जंतु</strong> हैं। इन सबके मिलकर रहने से ही यह धरती स्वर्ग जैसी प्यारी बनती है।</p>
        </div>

        <h2>3. प्राकृतिक बनाम मानव-निर्मित वस्तुएँ तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>प्रकृति ने बनाया (प्राकृतिक)</th>
              <th>इंसान ने बनाया (मानव-निर्मित)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>सूरज, चाँद, तारे</td><td>घर, सड़क, पुल</td></tr>
            <tr><td>नदी, झरना, समुद्र</td><td>कार, रेलगाड़ी, साइकिल</td></tr>
            <tr><td>पेड़, फूल, पहाड़</td><td>किताब, पेंसिल, खिलौने</td></tr>
            <tr><td>चिड़िया, तितली, हिरन</td><td>कुर्सी, मेज़, घड़ी</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — दुनिया प्यारी क्यों है?</span>
          <p><strong>प्रश्न:</strong> हमारी दुनिया को सुंदर और प्यारी बनाने वाली किन्हीं चार प्राकृतिक चीज़ों के नाम बताओ।</p>
          <p><strong>उत्तर:</strong> <strong>फूल, नदियाँ, पहाड़ और सूरज-चाँद</strong> (तथा पेड़-पौधे व पक्षी)।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — सही मिलान करो</span>
          <p><strong>प्रश्न:</strong> कौन कहाँ मिलता है: <em>मछली, चिड़िया, शेर</em> और <em>आकाश, पानी, जंगल</em>।</p>
          <p><strong>उत्तर:</strong> मछली &rarr; <strong>पानी</strong> | चिड़िया &rarr; <strong>आकाश / पेड़</strong> | शेर &rarr; <strong>जंगल</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — धरती की देखभाल</span>
          <p><strong>प्रश्न:</strong> अपनी इस प्यारी दुनिया को साफ रखने के लिए आप एक काम क्या करेंगे?</p>
          <p><strong>उत्तर:</strong> हम कूड़ा हमेशा <strong>कूड़ेदान (डस्टबिन)</strong> में डालेंगे और नदियों व बगीचे को गंदा नहीं करेंगे।</p>
        </div>

        <h2>5. सीख</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें!</span>
          <p>प्रकृति हमारी माँ जैसी है—हमें नदियाँ, हवा और जंगल साफ रखकर इस दुनिया को हमेशा प्यारा बनाए रखना है।</p>
        </div>
      `,
      questions: [
        {
          text: "इनमें से कौन-सी चीज़ प्रकृति (कुदरत) ने बनाई है, इंसान ने नहीं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "साइकिल" },
            { id: "b", text: "पहाड़ और नदियाँ" },
            { id: "c", text: "ट्रेन" },
            { id: "d", text: "टीवी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पहाड़, नदियाँ, पेड़ और सूरज प्राकृतिक चीज़ें हैं। साइकिल, ट्रेन और टीवी इंसान ने बनाए हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कागज या छिलका जैसे कचरे को हमें कहाँ डालना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नदी में" },
            { id: "b", text: "सड़क पर" },
            { id: "c", text: "कूड़ेदान (डस्टबिन) में" },
            { id: "d", text: "फूलों की क्यारी में" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कूड़ा हमेशा कूड़ेदान में डालने से हमारा आस-पास साफ और सुंदर रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चिड़ियाँ आकाश में उड़ती हैं और मछलियाँ पानी में तैरती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "यह बिल्कुल सही प्राकृतिक तथ्य है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से सभी प्राकृतिक वस्तुएँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सूरज" },
            { id: "b", text: "झरना" },
            { id: "c", text: "तितली" },
            { id: "d", text: "मेज़" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सूरज, झरना और तितली प्रकृति की देन हैं। मेज़ बढ़ई द्वारा बनाई जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इंसान द्वारा बनाई गई (मानव-निर्मित) वस्तु इनमें से कौन-सी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रेलगाड़ी" },
            { id: "b", text: "सूरज" },
            { id: "c", text: "नदी" },
            { id: "d", text: "पहाड़" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "रेलगाड़ी को इंसान ने बनाया है, जबकि सूरज, नदी और पहाड़ प्रकृति की देन हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कौन कहाँ रहता या मिलता है? सही जोड़ी चुनें: मछली - ______, शेर - ______।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मछली - पानी, शेर - जंगल" },
            { id: "b", text: "मछली - जंगल, शेर - पानी" },
            { id: "c", text: "मछली - आकाश, शेर - घोंसला" },
            { id: "d", text: "मछली - पेड़, शेर - तालाब" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "मछली पानी में तैरती है और शेर जंगल में रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "यदि कोई व्यक्ति नदी में प्लास्टिक की बोतलें फेंक रहा है और बगीचे के फूल तोड़ रहा है, तो हमें उसे 'कितनी प्यारी है ये दुनिया' पाठ के अनुसार क्या समझाना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नदी और बगीचा प्रकृति का हिस्सा हैं; कूड़ा डस्टबिन में डालें और फूलों की रक्षा करें" },
            { id: "b", text: "नदी में और ज़्यादा प्लास्टिक फेंक दें" },
            { id: "c", text: "सारे पेड़-पौधे उखाड़ दें" },
            { id: "d", text: "कचरा सड़क पर ही छोड़ दें" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "धरती को सुंदर और साफ बनाए रखने के लिए नदियों को स्वच्छ रखना, कूड़ा कूड़ेदान में डालना और पेड़-फूलों की देखभाल करना बहुत ज़रूरी है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "साइकिल, घर, किताब और पेंसिल प्राकृतिक चीज़ें हैं जिन्हें पहाड़ों और नदियों ने बनाया है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत! साइकिल, घर, किताब और पेंसिल इंसान द्वारा बनाई गई (मानव-निर्मित) वस्तुएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "इनमें से सभी मानव-निर्मित (इंसान द्वारा बनाई गई) वस्तुएँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सड़क और पुल" },
            { id: "b", text: "किताब और पेंसिल" },
            { id: "c", text: "कुर्सी और घड़ी" },
            { id: "d", text: "चाँद और तारे" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सड़क-पुल, किताब-पेंसिल और कुर्सी-घड़ी इंसान ने बनाई हैं; चाँद और तारे प्राकृतिक हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "चाँद का बच्चा",
      description:
        "इकाई 5, पाठ 19 — रात्रि आकाश, घटते-बढ़ते चाँद (दूज का चाँद व पूर्णिमा) और तारों की प्यारी कल्पनात्मक कविता।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>चाँद का बच्चा</strong> सारंगी पुस्तक का अंतिम और बेहद मनमोहक पाठ है! रात के नीले आकाश में कभी गोल चमकता पूरा चाँद और कभी पतला हँसिया जैसा टेढ़ा चाँद दिखता है—कविता में छोटे बच्चे उस नन्हे चाँद से बातें करते हैं।</p>
        <ul>
          <li>चाँद और तारों के बारे में कल्पनाशील कविता पढ़ना।</li>
          <li><strong>चाँद</strong> और <strong>अँधेरे-उजाले</strong> से जुड़े शब्द सीखना।</li>
          <li>चाँद के बदलते रूप (<strong>पूर्णिमा</strong> = पूरा गोल चाँद, <strong>अमावस्या</strong> = चाँद न दिखना) जानना।</li>
        </ul>

        <h2>2. कविता की कल्पना और रात का आकाश</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्यारा चंदा मामा!</span>
          <p>रात होने पर जब सूरज छिप जाता है, तब आसमान में <strong>चाँद</strong> और लाखों झिलमिलाते <strong>तारे</strong> निकलते हैं। बच्चे प्यार से चाँद को "चंदा मामा" कहते हैं। पतला मुड़ा हुआ चाँद ऐसा लगता है मानो बड़ा चाँद नहीं, बल्कि <em>चाँद का छोटा बच्चा</em> खेल रहा हो!</p>
        </div>

        <h2>3. आकाश व शब्द-अर्थ तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ / पहचान</th>
              <th>समान शब्द</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>चाँद</strong></td><td>रात का चमकता उपग्रह</td><td>चंदा, चंद्रमा, शशि</td></tr>
            <tr><td><strong>तारे</strong></td><td>आसमान में टिमटिमाते बिंदु</td><td>सितारे, नक्षत्र</td></tr>
            <tr><td><strong>आसमान</strong></td><td>ऊपर फैला नीला गगन</td><td>आकाश, नभ</td></tr>
            <tr><td><strong>पूर्णिमा</strong></td><td>जिस रात चाँद पूरा गोल दिखता है</td><td>पूनम की रात</td></tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 1 — चाँद कब दिखता है?</span>
          <p><strong>प्रश्न:</strong> चाँद और तारे हमें मुख्य रूप से किस समय चमकते हुए दिखाई देते हैं?</p>
          <p><strong>उत्तर:</strong> चाँद और तारे हमें <strong>रात के समय</strong> अंधेरे आसमान में चमकते हुए दिखाई देते हैं।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरण 2 — चाँद का आकार</span>
          <p><strong>प्रश्न:</strong> क्या चाँद हर रात एक जैसा गोल दिखता है?</p>
          <p><strong>उत्तर:</strong> <strong>नहीं!</strong> चाँद का आकार हर रात थोड़ा बदलता रहता है—कभी पतला हँसिए जैसा, कभी आधा और <strong>पूर्णिमा</strong> को पूरा गोल दिखता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरण 3 — विलोम शब्द</span>
          <p><strong>प्रश्न:</strong> इनके उलटे शब्द बताओ: <em>दिन, उजाला, छोटा</em>।</p>
          <p><strong>उत्तर:</strong> दिन &harr; <strong>रात</strong> | उजाला &harr; <strong>अँधेरा</strong> | छोटा &harr; <strong>बड़ा</strong>।</p>
        </div>

        <h2>5. सीख व रोचक तथ्य</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">मज़ेदार तथ्य!</span>
          <p>चाँद की अपनी रोशनी नहीं होती—वह सूरज की रोशनी से चमकता है! और भारत ने <strong>चंद्रयान</strong> मिशन से चाँद पर यान भी भेजा है।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "सारंगी कक्षा 1 — संपूर्ण मात्रा व विलोम शब्द संग्रह",
          description: "कक्षा 1 हिंदी की सभी मुख्य मात्राएँ और विलोम शब्दों की त्वरित सूची।",
          htmlContent: `
            <h2>कक्षा 1 मुख्य मात्राएँ</h2>
            <ul>
              <li><strong>आ (ा):</strong> दादा, मामा, आम | <strong>इ (ि):</strong> दिन, किताब | <strong>ई (ी):</strong> मीना, दादी</li>
              <li><strong>उ (ु):</strong> गुड़िया, खुश | <strong>ऊ (ू):</strong> आलू, भालू, झूला</li>
              <li><strong>ए (े):</strong> मेला, केला | <strong>ऐ (ै):</strong> सैर, पैसा | <strong>ओ (ो):</strong> घोड़ा, रोटी | <strong>चंद्रबिंदु (ँ):</strong> साँप, चाँद</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "जिस रात आकाश में पूरा गोल चाँद दिखाई देता है, उसे क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दोपहर" },
            { id: "b", text: "पूर्णिमा (पूनम)" },
            { id: "c", text: "भोर" },
            { id: "d", text: "साँझ" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पूर्णिमा की रात को चाँद पूरा गोल और खूब चमकदार दिखाई देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता और कहानियों में बच्चे प्यार से चाँद को क्या बुलाते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चंदा मामा" },
            { id: "b", text: "सूरज चाचा" },
            { id: "c", text: "बादल भाई" },
            { id: "d", text: "तारा भैया" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हिंदी बालगीतों में बच्चे चाँद को प्यार से 'चंदा मामा' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चाँद हर रात एक ही आकार का रहता है और कभी नहीं बदलता।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चाँद हर दिन धीरे-धीरे बढ़ता और घटता हुआ दिखाई देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से रात के आकाश में चमकने वाली चीज़ें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चाँद" },
            { id: "b", text: "तारे" },
            { id: "c", text: "इंद्रधनुष" },
            { id: "d", text: "चाँदनी रात" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "रात में चाँद, तारे और चाँदनी दिखाई देते हैं। इंद्रधनुष दिन में धूप और बारिश होने पर बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार पतला हँसिए जैसा मुड़ा हुआ चाँद बच्चों को कैसा लगता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मानो चाँद का छोटा-सा नन्हा बच्चा खेल रहा हो" },
            { id: "b", text: "मानो कोई लोहे का बड़ा पहिया टूट गया हो" },
            { id: "c", text: "मानो कोई गरम तवा आसमान में रखा हो" },
            { id: "d", text: "मानो कोई हाथी सो रहा हो" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जब चाँद बहुत पतला और छोटा दिखता है, तो बच्चों को प्यार से लगता है कि वह चाँद का छोटा बच्चा है!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चाँद को अपनी रोशनी कहाँ से मिलती है जिससे वह रात में चमकता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सूरज की रोशनी से" },
            { id: "b", text: "बिजली के बल्ब से" },
            { id: "c", text: "मोमबत्ती से" },
            { id: "d", text: "समुद्र के पानी से" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "चाँद के पास अपनी खुद की रोशनी नहीं होती; वह सूरज के प्रकाश से चमकता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आसमान के चाँद से जुड़े इन दो शब्दों 'पूर्णिमा' और 'अमावस्या' में सही अंतर क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पूर्णिमा को चाँद पूरा गोल दिखता है, और अमावस्या की रात चाँद दिखाई नहीं देता" },
            { id: "b", text: "पूर्णिमा को चाँद नहीं दिखता और अमावस्या को पूरा गोल दिखता है" },
            { id: "c", text: "दोनों रातों में चाँद आधा दिखाई देता है" },
            { id: "d", text: "पूर्णिमा और अमावस्या दिन के समय होते हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पूर्णिमा (पूनम) की रात चाँद पूरा गोल व चमकदार दिखता है, जबकि अमावस्या की रात चाँद आकाश में नहीं दिखाई देता।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'दिन' का विलोम (उलटा) शब्द 'रात' और 'उजाला' का विलोम शब्द 'अँधेरा' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हाँ! दिन-रात, उजाला-अँधेरा और छोटा-बड़ा बिल्कुल सही विलोम शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'चाँद' और 'आसमान' के सभी सही समान अर्थ वाले (पर्यायवाची) शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चाँद = चंदा, चंद्रमा" },
            { id: "b", text: "आसमान = आकाश, गगन" },
            { id: "c", text: "तारे = सितारे, नक्षत्र" },
            { id: "d", text: "चाँद = सागर, धरती" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चाँद के लिए चंदा/चंद्रमा, आसमान के लिए आकाश/गगन और तारों के लिए सितारे/नक्षत्र सही समानार्थी शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
