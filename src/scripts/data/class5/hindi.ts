import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS5_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "Veena (वीणा — NCERT NCF-SE 2025–26) — प्रेरणादायक कहानियाँ, कविताएँ, यात्रा-वृतांत, लोक-संस्कृति, व्याकरण और शब्द-भंडार (12 अध्याय)।",
  books: [
    {
      title: "Class 5 Veena — Complete Hindi Grammar, Vocabulary & Summary Guide",
      author: "EduPulse Hindi Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Hindi",
      description:
        "Comprehensive downloadable PDF handbook covering chapter summaries, key moral lessons, word meanings, and Hindi Vyakaran essentials across Chapters 1 to 12 of Class 5 Veena.",
      fileName: "class5-veena-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Chapters 1 to 6 Summary (Veena)",
          lines: [
            "1. Kiran: Inspiring poem celebrating morning sunlight, hope, awakening, and positivity.",
            "2. Nyay Ki Kursi: Famous folk tale of Raja Vikramaditya's throne of justice teaching impartiality and truth.",
            "3. Chand Ka Kurta (Ramdhari Singh Dinkar): Playful dialogue poem where the Moon asks Mother for a kurta, teaching waxing and waning phases.",
            "4. Sangken: Cultural lesson on Sangken, the traditional water festival of Arunachal Pradesh celebrating peace and joy.",
            "5. Sundariya: Story nurturing kindness, sensitivity towards living beings, and environmental care.",
            "6. Chatur Chitrakar (Ramnaresh Tripathi): Humorous poem about a clever painter who outwits a lion using quick thinking.",
          ],
        },
        {
          heading: "Part II: Chapters 7 to 12 Summary (Veena)",
          lines: [
            "7. Mera Bachpan: Memoir reflecting childhood simplicity, discipline, curiosity, and values learned from family.",
            "8. Kaziranga Rashtriya Udyan Ki Yatra: Travelogue exploring Assam's Kaziranga National Park and the one-horned rhinoceros.",
            "9. Nyay: Moral story emphasizing fairness, honesty, and speaking without fear or favour.",
            "10. Teen Machhliyan: Panchatantra classic (Anagatvidhata, Pratyutpannamati, Yadbhavishya) highlighting foresight vs laziness.",
            "11. Hamare Ye Kalamandir: Cultural appreciation of India's timeless temple architecture, sculptures, and artistic heritage.",
            "12. Ganga Ki Kahani: River Ganga's autobiography tracing her journey from Gangotri in the Himalayas to the Bay of Bengal.",
          ],
        },
        {
          heading: "Class 5 Hindi Vyakaran Quick Reference",
          lines: [
            "- Sangya (Noun), Sarvanam (Pronoun), Visheshan (Adjective), Kriya (Verb).",
            "- Paryayvachi Shabd (Synonyms), Vilom Shabd (Antonyms), Vachan (Singular/Plural), Ling (Gender).",
            "- Muhavare (Idioms) and Vakya Rachna (Sentence Formation).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 5 Hindi — Veena Unit Assessment I (Ch. 1 to 6)",
      description:
        "किरन, न्याय की कुर्सी, चाँद का कुर्ता, साङकेन, सुंदरिया और चतुर चित्रकार पर आधारित अभ्यास परीक्षा।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "किरन",
        "न्याय की कुर्सी",
        "चाँद का कुर्ता",
        "साङकेन",
        "सुंदरिया",
        "चतुर चित्रकार",
      ],
    },
    {
      title: "Class 5 Hindi — Veena Unit Assessment II (Ch. 7 to 12)",
      description:
        "मेरा बचपन, काजीरंगा राष्ट्रीय उद्यान की यात्रा, न्याय, तीन मछलियाँ, हमारे ये कलामंदिर और गंगा की कहानी पर आधारित परीक्षा।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "मेरा बचपन",
        "काजीरंगा राष्ट्रीय उद्यान की यात्रा",
        "न्याय",
        "तीन मछलियाँ",
        "हमारे ये कलामंदिर",
        "गंगा की कहानी",
      ],
    },
  ],
  chapters: [
    {
      title: "किरन",
      description:
        "वीणा पाठ 1 — भोर की सुनहरी किरन, नई आशा, परिश्रम और प्रकृति की सुंदरता पर आधारित कविता।",
      htmlContent: `
        <h2>1. पाठ का परिचय एवं उद्देश्य</h2>
        <p><strong>"किरन"</strong> कविता प्रातःकाल की पहली सूर्य-किरण के आगमन का सुंदर वर्णन करती है। जैसे ही सुबह की सुनहरी किरण धरती पर पड़ती है, सोया हुआ संसार जाग उठता है—कलियाँ खिलती हैं, चिड़ियाँ चहचहाती हैं और हर जीव को नया उत्साह मिलता है।</p>
        <ul>
          <li>कविता का भावार्थ और लय-तुक समझना।</li>
          <li><strong>पर्यायवाची शब्द</strong> (किरन, सूरज, फूल, धरती) और <strong>विलोम शब्द</strong> का अभ्यास।</li>
          <li>प्रातःकाल के नियमित जीवन और सकारात्मक सोच का महत्व जानना।</li>
        </ul>

        <h2>2. मुख्य भाव एवं शब्दार्थ</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कविता का केंद्रीय भाव</span>
          <p>सूरज की पहली किरण बिना किसी भेदभाव के हर घर, पेड़, नदी और खेत को प्रकाश देती है। यह हमें सिखाती है कि आलस्य छोड़कर हर दिन नई उमंग, मुस्कान और मेहनत के साथ आगे बढ़ना चाहिए।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>पर्यायवाची शब्द</th>
              <th>विलोम शब्द</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>किरन (किरण)</td>
              <td>प्रकाश की रेखा</td>
              <td>रश्मि, अंशु, मयूख</td>
              <td>अँधेरा (तम)</td>
            </tr>
            <tr>
              <td>सूरज</td>
              <td>सूर्य</td>
              <td>रवि, दिनकर, भानु</td>
              <td>चाँद (विपरीत प्रतीकात्मक)</td>
            </tr>
            <tr>
              <td>भोर</td>
              <td>प्रातःकाल, सवेरा</td>
              <td>प्रभात, उषा, सबेरा</td>
              <td>साँझ / रात</td>
            </tr>
            <tr>
              <td>धरती</td>
              <td>पृथ्वी</td>
              <td>धरा, भूमि, वसुधा</td>
              <td>आकाश / गगन</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्न एवं व्याकरण उदाहरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — आशय स्पष्टीकरण</span>
          <p><strong>प्रश्न:</strong> सुबह की किरण धरती पर क्या-क्या बदलाव लाती है?</p>
          <p><strong>उत्तर:</strong> सुबह की किरण अँधेरे को दूर भगाती है, फूलों पर ओस की बूँदों को चमकाती है, पक्षियों को गाने की प्रेरणा देती है और सभी प्राणियों में काम करने की नई ऊर्जा जगाती है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — तुकांत (तुकबंदी) शब्द</span>
          <p><strong>प्रश्न:</strong> इन शब्दों के दो-दो तुकांत शब्द लिखिए: <em>रात, सवेरा, कली</em>।</p>
          <p><strong>उत्तर:</strong> रात &rarr; <strong>प्रात, बात</strong> | सवेरा &rarr; <strong>अँधेरा, डेरा</strong> | कली &rarr; <strong>गली, चली</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — विशेषण पहचानिए</span>
          <p><strong>वाक्य:</strong> <em>"सुबह की <u>सुनहरी</u> किरण ने <u>सोती हुई</u> धरती को जगा दिया।"</em></p>
          <p><strong>उत्तर:</strong> यहाँ <strong>सुनहरी</strong> (किरण की विशेषता) तथा <strong>सोती हुई</strong> (धरती की अवस्था/विशेषता) विशेषण हैं।</p>
        </div>

        <h2>4. परीक्षा उपयोगी मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ध्यान रखने योग्य बात</span>
          <p>कविता की भाषा में <strong>"किरण"</strong> को बोलचाल और लय के अनुसार <strong>"किरन"</strong> भी लिखा जाता है। दोनों का अर्थ प्रकाश की किरण ही है।</p>
        </div>
      `,
      questions: [
        {
          text: "‘किरन’ कविता हमें क्या संदेश देती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दिन भर सोते रहना चाहिए" },
            { id: "b", text: "आलस्य त्यागकर नई आशा और उत्साह से काम करना चाहिए" },
            { id: "c", text: "केवल रात में खेलना चाहिए" },
            { id: "d", text: "पेड़-पौधों को पानी नहीं देना चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "प्रातःकाल की किरण अँधेरा मिटाकर पूरे संसार में नई ऊर्जा, आशा और सक्रियता का संदेश लाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘रवि’ और ‘दिनकर’ शब्द ‘सूरज’ के पर्यायवाची हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सूर्य/सूरज के प्रमुख पर्यायवाची शब्द रवि, दिनकर, भानु और भास्कर हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘भोर’ शब्द का सही विलोम (विपरीतार्थक) शब्द कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रभात" },
            { id: "b", text: "साँझ" },
            { id: "c", text: "सबेरा" },
            { id: "d", text: "उषा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘भोर’ का अर्थ सुबह होता है, अतः इसका विलोम ‘साँझ’ (शाम) है; प्रभात, सबेरा और उषा इसके समानार्थी हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "निम्नलिखित में से ‘धरती’ के सभी सही पर्यायवाची शब्द चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "धरा" },
            { id: "b", text: "वसुधा" },
            { id: "c", text: "गगन" },
            { id: "d", text: "भूमि" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "धरा, वसुधा और भूमि धरती के पर्यायवाची हैं, जबकि गगन आकाश का पर्यायवाची है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘किरन’ शब्द के सही पर्यायवाची शब्द कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रश्मि, अंशु, मयूख" },
            { id: "b", text: "धरा, भूमि, वसुधा" },
            { id: "c", text: "रवि, दिनकर, भानु" },
            { id: "d", text: "साँझ, तम, अँधेरा" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘रश्मि’, ‘अंशु’ और ‘मयूख’ प्रकाश की किरण (किरन) के पर्यायवाची हैं; धरा-भूमि धरती के और रवि-दिनकर सूरज के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘सुबह की सुनहरी किरण ने सोती हुई धरती को जगा दिया।’ इस वाक्य में विशेषण शब्द कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किरण और धरती" },
            { id: "b", text: "सुनहरी और सोती हुई" },
            { id: "c", text: "सुबह और जगा" },
            { id: "d", text: "की और को" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘सुनहरी’ किरण की विशेषता बताता है और ‘सोती हुई’ धरती की अवस्था/विशेषता बताता है, इसलिए दोनों विशेषण हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘किरन’ कविता के अभ्यास में ‘रात’ और ‘सवेरा’ शब्दों के सही तुकांत (तुकबंदी) जोड़े कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रात — प्रात; सवेरा — अँधेरा" },
            { id: "b", text: "रात — दिन; सवेरा — सुबह" },
            { id: "c", text: "रात — कली; सवेरा — फूल" },
            { id: "d", text: "रात — गगन; सवेरा — धरा" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "तुकांत शब्दों के अंतिम ध्वनि-स्वर समान होते हैं: रात-प्रात और सवेरा-अँधेरा (तथा कली-गली) सुंदर तुकबंदी बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कविता की भाषा में लय के अनुसार ‘किरण’ को ‘किरन’ भी लिखा जाता है और दोनों का अर्थ प्रकाश की किरण ही है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! पद्य और बोलचाल की लय के कारण ‘किरण’ को ‘किरन’ लिखा गया है; दोनों का अर्थ एक ही है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सुबह की पहली किरण धरती पर कौन-कौन से बदलाव लाती है? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अँधेरे को दूर भगाती है" },
            { id: "b", text: "फूलों पर ओस की बूँदों को चमकाती है" },
            { id: "c", text: "पक्षियों को गाने की प्रेरणा और प्राणियों में काम करने की नई ऊर्जा जगाती है" },
            { id: "d", text: "केवल बड़े घरों को प्रकाश देकर खेतों और नदियों को छोड़ देती है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सूर्य की किरण बिना किसी भेदभाव के हर घर, पेड़, नदी और खेत को प्रकाश व नई ऊर्जा देती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "न्याय की कुर्सी",
      description:
        "वीणा पाठ 2 — राजा विक्रमादित्य के न्याय-सिंहासन से जुड़ी प्रसिद्ध लोककथा; सत्य, निष्पक्षता और विवेक का महत्व।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"न्याय की कुर्सी"</strong> राजा विक्रमादित्य की न्यायप्रियता से जुड़ी प्रसिद्ध कथा पर आधारित पाठ है। जब खेल-खेल में बच्चे एक ऊँचे टीले पर बैठकर निर्णय करते थे, तो उन बच्चों में भी अद्भुत निष्पक्षता आ जाती थी—परंतु जब एक स्वार्थी व्यक्ति उस सिंहासन पर बैठना चाहता है, तो सिंहासन उसे स्वीकार नहीं करता।</p>
        <ul>
          <li>सच्चे न्याय के लिए <strong>निष्पक्षता, निर्मल मन और सत्यनिष्ठा</strong> का महत्व समझना।</li>
          <li><strong>संज्ञा के भेद</strong> (व्यक्तिवाचक, जातिवाचक, भाववाचक) पहचानना।</li>
          <li>मुहावरों का वाक्यों में प्रयोग सीखना।</li>
        </ul>

        <h2>2. कथा का सार एवं नैतिक शिक्षा</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कहानी का मुख्य संदेश</span>
          <p>न्याय किसी ऊँची कुर्सी या सिंहासन से नहीं, बल्कि बैठने वाले के <strong>निर्मल हृदय, सत्य और निडर विवेक</strong> से होता है। मन में लोभ या पक्षपात रखने वाला व्यक्ति कभी सच्चा न्यायाधीश नहीं बन सकता।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>संज्ञा का भेद</th>
              <th>परिभाषा</th>
              <th>पाठ से उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>व्यक्तिवाचक संज्ञा</td>
              <td>किसी विशेष व्यक्ति, स्थान या वस्तु का नाम</td>
              <td>विक्रमादित्य, उज्जयिनी</td>
            </tr>
            <tr>
              <td>जातिवाचक संज्ञा</td>
              <td>पूरी जाति या वर्ग का बोध</td>
              <td>राजा, बालक, कुर्सी, टीला</td>
            </tr>
            <tr>
              <td>भाववाचक संज्ञा</td>
              <td>गुण, दशा या भाव का नाम</td>
              <td>न्याय, सत्य, ईमानदारी, बचपन</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — पात्र-विश्लेषण</span>
          <p><strong>प्रश्न:</strong> टीले पर बैठते ही ग्वाला बालक न्यायपूर्ण निर्णय कैसे करने लगा?</p>
          <p><strong>उत्तर:</strong> टीले के नीचे राजा विक्रमादित्य का प्राचीन न्याय-सिंहासन दबा था। साथ ही बालक का मन निष्कपट, निडर और लालच से मुक्त था, इसलिए वह दोनों पक्षों की बात सुनकर सच्चा फैसला देता था।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — भाववाचक संज्ञा बनाना</span>
          <p><strong>प्रश्न:</strong> इन शब्दों से भाववाचक संज्ञा बनाइए: <em>सच्चा, ईमानदार, बच्चा</em>।</p>
          <p><strong>उत्तर:</strong> सच्चा &rarr; <strong>सच्चाई</strong> | ईमानदार &rarr; <strong>ईमानदारी</strong> | बच्चा &rarr; <strong>बचपन</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — मुहावरे का प्रयोग</span>
          <p><strong>मुहावरा:</strong> <em>दूध का दूध, पानी का पानी करना</em> (अर्थ: बिल्कुल सही और निष्पक्ष न्याय करना)।</p>
          <p><strong>वाक्य:</strong> बुद्धिमान पंच ने दोनों भाइयों की बात सुनकर <strong>दूध का दूध और पानी का पानी कर दिया</strong>।</p>
        </div>

        <h2>4. त्वरित पुनरावृत्ति</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>जो व्यक्ति सच बोलता है और बिना भेदभाव के फैसला करता है, वही <strong>न्यायप्रिय</strong> कहलाता है।</p>
        </div>
      `,
      questions: [
        {
          text: "‘न्याय की कुर्सी’ कहानी किस प्रसिद्ध न्यायप्रिय राजा के सिंहासन से जुड़ी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "राजा भोज" },
            { id: "b", text: "राजा विक्रमादित्य" },
            { id: "c", text: "राजा दशरथ" },
            { id: "d", text: "राजा हरिश्चंद्र" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "यह प्रसिद्ध लोककथा उज्जयिनी के न्यायप्रिय राजा विक्रमादित्य के सिंहासन से जुड़ी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘ईमानदारी’ और ‘न्याय’ भाववाचक संज्ञा के उदाहरण हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जो शब्द किसी गुण, दशा या भाव का बोध कराते हैं, वे भाववाचक संज्ञा कहलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘दूध का दूध, पानी का पानी करना’ मुहावरे का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दूध में पानी मिलाना" },
            { id: "b", text: "सही और निष्पक्ष न्याय करना" },
            { id: "c", text: "खेल बीच में छोड़ देना" },
            { id: "d", text: "झगड़ा बढ़ा देना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "इस मुहावरे का अर्थ है सच और झूठ को स्पष्ट अलग करके बिल्कुल सही न्याय करना।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सच्चे न्यायाधीश में कौन-कौन से गुण होने चाहिए? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "निष्पक्षता" },
            { id: "b", text: "सत्यनिष्ठा" },
            { id: "c", text: "लालच और पक्षपात" },
            { id: "d", text: "निडर विवेक" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सच्चे न्याय के लिए निष्पक्षता, सत्यनिष्ठा और निडर विवेक आवश्यक हैं; लालच और पक्षपात न्याय को नष्ट करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘न्याय की कुर्सी’ कहानी में राजा विक्रमादित्य का प्राचीन न्याय-सिंहासन किस स्थान के नीचे दबा था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एक गहरे समुद्र में" },
            { id: "b", text: "एक ऊँचे टीले के नीचे" },
            { id: "c", text: "घने जंगल की गुफा में" },
            { id: "d", text: "नदी के पुल पर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गांव के ग्वाले बच्चे जिस ऊँचे टीले पर बैठकर खेल-खेल में निर्णय करते थे, उसके नीचे राजा विक्रमादित्य का प्राचीन न्याय-सिंहासन दबा था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘सच्चा’ और ‘बच्चा’ शब्दों से बनने वाली सही भाववाचक संज्ञाएँ क्रमशः कौन-सी हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सच्चाई और बचपन" },
            { id: "b", text: "सच्चे और बच्चे" },
            { id: "c", text: "सत्यता और बालक" },
            { id: "d", text: "सच्चापन और बचपनाई" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गुण या अवस्था का बोध कराने वाली भाववाचक संज्ञाएँ ‘सच्चा -> सच्चाई’ और ‘बच्चा -> बचपन’ होती हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संज्ञा के भेदों और पाठ के उदाहरणों का सही मिलान पहचानिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "व्यक्तिवाचक — विक्रमादित्य; जातिवाचक — राजा, बालक; भाववाचक — न्याय, सत्य" },
            { id: "b", text: "व्यक्तिवाचक — कुर्सी; जातिवाचक — उज्जयिनी; भाववाचक — टीला" },
            { id: "c", text: "व्यक्तिवाचक — बालक; जातिवाचक — ईमानदारी; भाववाचक — विक्रमादित्य" },
            { id: "d", text: "व्यक्तिवाचक — न्याय; जातिवाचक — सत्य; भाववाचक — राजा" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "विक्रमादित्य/उज्जयिनी विशेष नाम (व्यक्तिवाचक), राजा/बालक/कुर्सी पूरे वर्ग का बोध (जातिवाचक), और न्याय/सत्य/ईमानदारी गुण-भाव (भाववाचक) हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "स्वार्थी और लोभी व्यक्ति भी केवल किसी ऊँचे सिंहासन पर बैठने मात्र से सच्चा न्यायाधीश बन जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत! न्याय किसी ऊँची कुर्सी से नहीं, बल्कि बैठने वाले के निर्मल हृदय, सत्यनिष्ठा और निष्पक्ष विवेक से होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘न्याय की कुर्सी’ पाठ और व्याकरण के बारे में सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "टीले पर बैठने वाला ग्वाला बालक निष्कपट, निडर और लालच से मुक्त था" },
            { id: "b", text: "‘टीला’ और ‘कुर्सी’ जातिवाचक संज्ञा के उदाहरण हैं" },
            { id: "c", text: "जो बिना भेदभाव के दोनों पक्षों की बात सुनकर सच का फैसला करे, वही न्यायप्रिय है" },
            { id: "d", text: "‘ईमानदारी’ एक व्यक्तिवाचक संज्ञा है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बालक की निष्पक्षता, टीला/कुर्सी की जातिवाचक पहचान और न्यायप्रियता की परिभाषा सही हैं; ‘ईमानदारी’ भाववाचक संज्ञा है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "चाँद का कुर्ता",
      description:
        "वीणा पाठ 3 — रामधारी सिंह ‘दिनकर’ की प्रसिद्ध बाल-कविता; हठ, माँ-बेटे का संवाद और चंद्रमा की घटती-बढ़ती कलाएँ।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि</h2>
        <p><strong>"चाँद का कुर्ता"</strong> राष्ट्रकवि <strong>रामधारी सिंह ‘दिनकर’</strong> द्वारा रचित अत्यंत मनोरंजक बाल-कविता है। इसमें नन्हा चाँद अपनी माँ से जाड़े से बचने के लिए ऊनी झिंगोला (कुर्ता) सिलवाने की ज़िद करता है—परंतु माँ बड़ी चतुराई से बताती हैं कि चाँद का आकार हर रात बदलता रहता है!</p>
        <ul>
          <li>कविता में हास्य, वात्सल्य और संवाद-शैली का आनंद लेना।</li>
          <li>चंद्रमा की कलाओं (<strong>शुक्ल पक्ष, कृष्ण पक्ष, पूर्णिमा, अमावस्या</strong>) को समझना।</li>
          <li><strong>अनुस्वार (ं)</strong> और <strong>चंद्रबिंदु (ँ)</strong> के सही प्रयोग में अंतर करना।</li>
        </ul>

        <h2>2. संवाद का सार एवं खगोलीय तथ्य</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">माँ और चाँद का मज़ेदार संवाद</span>
          <p>चाँद कहता है—<em>"हठ कर बैठा चाँद एक दिन माता से यह बोला, सिलवा दो माँ मुझे ऊन का मोटा एक झिंगोला।"</em> आसमान में सनसन ठंडी हवा चलती है। माँ मुस्कुराकर उत्तर देती हैं कि तुम एक जैसे आकार के कभी रहते ही नहीं—कभी एक अंगुल चौड़े, कभी पूरे गोल (पूर्णिमा) और कभी बिल्कुल अदृश्य (अमावस्या) हो जाते हो! ऐसे में किस नाप का कुर्ता सिला जाए?</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>चाँद की अवस्था</th>
              <th>अर्थ</th>
              <th>कुर्ते की समस्या</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>बढ़ता आकार (शुक्ल पक्ष)</td>
              <td>अमावस्या से पूर्णिमा तक चाँद रोज़ बढ़ता है</td>
              <td>आज का नाप कल छोटा पड़ जाएगा!</td>
            </tr>
            <tr>
              <td><strong>पूर्णिमा</strong></td>
              <td>पूरा गोल चमकता चाँद</td>
              <td>सबसे बड़े नाप का कुर्ता चाहिए।</td>
            </tr>
            <tr>
              <td>घटता आकार (कृष्ण पक्ष)</td>
              <td>पूर्णिमा के बाद चाँद रोज़ घटता है</td>
              <td>कुर्ता ढीला पड़कर लटकने लगेगा।</td>
            </tr>
            <tr>
              <td><strong>अमावस्या</strong></td>
              <td>चाँद दिखाई नहीं देता</td>
              <td>उस दिन किसी नाप का कुर्ता पहनने की ज़रूरत ही नहीं!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — कविता की समझ</span>
          <p><strong>प्रश्न:</strong> चाँद माँ से ऊनी झिंगोला क्यों माँग रहा था?</p>
          <p><strong>उत्तर:</strong> चाँद खुले आसमान में बिना किसी कपड़े के ठंडी सनसन हवा में चलता है, इसलिए जाड़े से बचने के लिए उसने माँ से मोटा ऊनी झिंगोला सिलवाने की ज़िद की।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — अनुस्वार (ं) बनाम चंद्रबिंदु (ँ)</span>
          <p><strong>प्रश्न:</strong> सही स्थान पर ं या ँ लगाइए: <em>चाद, ठड, मा, बद</em>।</p>
          <p><strong>उत्तर:</strong> <strong>चाँद</strong> (चंद्रबिंदु), <strong>ठंड</strong> (अनुस्वार), <strong>माँ</strong> (चंद्रबिंदु), <strong>बंद</strong> (अनुस्वार)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — समानार्थी शब्द</span>
          <p><strong>शब्द:</strong> <em>झिंगोला</em> (ढाला-ढाला कुर्ता/चोगा), <em>हठ</em> (ज़िद), <em>जाड़ा</em> (सर्दी/शीत), <em>सनसन</em> (तेज़ हवा की ध्वनि—अनुकरणवाची शब्द)।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">कवि का नाम याद रखें</span>
          <p>‘चाँद का कुर्ता’ कविता के कवि <strong>रामधारी सिंह ‘दिनकर’</strong> हैं।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "चाँद का कुर्ता — भावार्थ व चंद्र कलाएँ संक्षिप्त नोट्स",
          description: "कविता के कठिन शब्द, चंद्रमा की कलाएँ और चंद्रबिंदु अभ्यास।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति पत्रक</h2>
            <ul>
              <li><strong>कवि:</strong> रामधारी सिंह ‘दिनकर’</li>
              <li><strong>झिंगोला:</strong> बच्चों का ढीला कुर्ता</li>
              <li><strong>पूर्णिमा:</strong> जब चाँद पूरा गोल दिखाई दे</li>
              <li><strong>अमावस्या:</strong> जब चाँद बिल्कुल दिखाई न दे</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "‘चाँद का कुर्ता’ कविता किस प्रसिद्ध कवि ने लिखी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मैथिलीशरण गुप्त" },
            { id: "b", text: "रामधारी सिंह ‘दिनकर’" },
            { id: "c", text: "सुभद्रा कुमारी चौहान" },
            { id: "d", text: "मुंशी प्रेमचंद" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘चाँद का कुर्ता’ रामधारी सिंह ‘दिनकर’ की प्रसिद्ध बाल-कविता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "माँ ने चाँद का कुर्ता न सिलने का कारण यह बताया कि उसका आकार हर दिन घटता-बढ़ता रहता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "चाँद कभी पतला, कभी पूरा गोल (पूर्णिमा) और कभी अदृश्य (अमावस्या) हो जाता है, इसलिए एक ही नाप का कुर्ता नहीं बन सकता।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हठ’ और ‘झिंगोला’ शब्दों के क्रमशः सही अर्थ क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खुशी और जूता" },
            { id: "b", text: "ज़िद और ढीला कुर्ता" },
            { id: "c", text: "डर और टोपी" },
            { id: "d", text: "हवा और बादल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘हठ’ का अर्थ ज़िद तथा ‘झिंगोला’ का अर्थ बच्चों का ढीला-ढाला कुर्ता होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "चंद्रमा से संबंधित सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पूर्णिमा की रात चाँद पूरा गोल दिखता है।" },
            { id: "b", text: "अमावस्या की रात चाँद दिखाई नहीं देता।" },
            { id: "c", text: "चाँद का आकार पूरे महीने बिल्कुल एक जैसा रहता है।" },
            { id: "d", text: "‘चाँद’ शब्द में चंद्रबिंदु (ँ) लगता है।" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पूर्णिमा को पूरा चाँद और अमावस्या को अंधेरी रात होती है; चाँद की वर्तनी में चंद्रबिंदु लगता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘चाँद का कुर्ता’ कविता में नन्हा चाँद सनसन ठंडी हवा से बचने के लिए माँ से क्या सिलवाने की ज़िद करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ऊन का मोटा एक झिंगोला" },
            { id: "b", text: "रेशम की एक पगड़ी" },
            { id: "c", text: "सूती मोज़े" },
            { id: "d", text: "कागज़ की टोपी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "चाँद खुले आसमान की ठंडी हवा से बचने के लिए माँ से “ऊन का मोटा एक झिंगोला” सिलवाने की हठ करता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "किस पक्ष में चाँद अमावस्या से पूर्णिमा तक प्रतिदिन आकार में बढ़ता जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कृष्ण पक्ष" },
            { id: "b", text: "शुक्ल पक्ष" },
            { id: "c", text: "अमावस्या पक्ष" },
            { id: "d", text: "शीत पक्ष" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "शुक्ल पक्ष में अमावस्या से पूर्णिमा तक चाँद रोज़ बढ़ता है, जबकि कृष्ण पक्ष में पूर्णिमा के बाद चाँद घटता जाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘चाद, ठड, मा, बद’ शब्दों में अनुस्वार (ं) और चंद्रबिंदु (ँ) लगाकर शुद्ध वर्तनी वाला समूह चुनिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चाँद, ठंड, माँ, बंद" },
            { id: "b", text: "चांद, ठँड, मां, बँद" },
            { id: "c", text: "चाँद, ठँड, माँ, बँद" },
            { id: "d", text: "चांद, ठंड, मां, बंद" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘चाँद’ और ‘माँ’ में चंद्रबिंदु (ँ) तथा ‘ठंड’ और ‘बंद’ में अनुस्वार (ं) का शुद्ध प्रयोग होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘सनसन’ शब्द तेज़ बहती हवा की ध्वनि को प्रकट करने वाला अनुकरणवाची शब्द है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! हवा की आवाज़ का अनुकरण करने के कारण ‘सनसन’ अनुकरणवाची शब्द है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘चाँद का कुर्ता’ कविता और चंद्रमा की कलाओं से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कृष्ण पक्ष में पूर्णिमा के बाद चाँद का आकार प्रतिदिन घटता जाता है" },
            { id: "b", text: "अमावस्या को चाँद दिखाई नहीं देता, इसलिए उस दिन किसी नाप के कुर्ते की ज़रूरत नहीं रहती" },
            { id: "c", text: "‘जाड़ा’ का समानार्थी ‘सर्दी/शीत’ और ‘हठ’ का अर्थ ‘ज़िद’ होता है" },
            { id: "d", text: "पूर्णिमा के दिन चाँद बिल्कुल अदृश्य रहता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कृष्ण पक्ष में चाँद घटता है, अमावस्या को चाँद नहीं दिखता, और जाड़ा=सर्दी/हठ=ज़िद हैं; पूर्णिमा को पूरा गोल चमकता चाँद दिखाई देता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "साङकेन",
      description:
        "वीणा पाठ 4 — अरुणाचल प्रदेश का पावन जल-उत्सव ‘साङकेन’; पूर्वोत्तर भारत की संस्कृति, सद्भाव और नववर्ष का आनंद।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p>भारत के पूर्वोत्तर राज्य <strong>अरुणाचल प्रदेश</strong> में खामती, सिंगफो और ताई-खामयांग समुदायों द्वारा मनाया जाने वाला <strong>"साङकेन" (Sangken)</strong> एक अनूठा और हर्षोल्लास भरा जल-पर्व है। यह उत्सव नववर्ष के स्वागत, शांति, शुद्धता और आपसी भाईचारे का प्रतीक है।</p>
        <ul>
          <li>पूर्वोत्तर भारत की सांस्कृतिक विविधता और साङकेन पर्व की परंपरा जानना।</li>
          <li><strong>विराम चिह्नों</strong> (पूर्ण विराम ।, प्रश्नवाचक ?, विस्मयादिबोधक !, योजक चिह्न -) का प्रयोग।</li>
          <li>पर्वों में स्वच्छता और जल के सम्मानपूर्ण उपयोग को समझना।</li>
        </ul>

        <h2>2. साङकेन पर्व की प्रमुख परंपराएँ</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">जल-पर्व का अर्थ और भावना</span>
          <p>अप्रैल के मध्य में तीन दिनों तक चलने वाले साङकेन पर्व में लोग बौद्ध मठों (विहारों) से भगवान बुद्ध की मूर्तियों को सजाए गए अस्थायी मंडप (क्योंग-फ्रा) में लाते हैं और सुगंधित स्वच्छ जल से स्नान कराते हैं। एक-दूसरे पर प्रेम और शुभकामना के रूप में पानी छिड़कना पुरानी कटुता भुलाकर नए वर्ष की शुभ शुरुआत करने का प्रतीक है।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>भारतीय क्षेत्र</th>
              <th>अप्रैल में मनाया जाने वाला नववर्ष/वसंत पर्व</th>
              <th>मुख्य विशेषता</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>अरुणाचल प्रदेश</td>
              <td><strong>साङकेन (Sangken)</strong></td>
              <td>स्वच्छ जल से बुद्ध-स्नान, जल-छिड़काव, शांति व मैत्री</td>
            </tr>
            <tr>
              <td>असम</td>
              <td>रोंगाली बिहू</td>
              <td>लोकनृत्य, ढोल-पेपा, फसल कटाई का उत्सव</td>
            </tr>
            <tr>
              <td>पंजाब</td>
              <td>बैसाखी</td>
              <td>नई फसल का स्वागत और भांगड़ा-गिद्दा</td>
            </tr>
            <tr>
              <td>केरल / तमिलनाडु</td>
              <td>विशु / पुथांडु</td>
              <td>नववर्ष, फूलों की सजावट और पारंपरिक व्यंजन</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — सांस्कृतिक प्रश्न</span>
          <p><strong>प्रश्न:</strong> साङकेन पर्व किस राज्य में मनाया जाता है और इसमें जल का क्या महत्व है?</p>
          <p><strong>उत्तर:</strong> साङकेन मुख्य रूप से अरुणाचल प्रदेश (और असम के कुछ भागों) में मनाया जाता है। यहाँ जल शुद्धता, शांति, मंगल कामना और नई शुरुआत का प्रतीक है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — योजक चिह्न (-) वाले शब्द-युग्म</span>
          <p><strong>प्रश्न:</strong> पाठ से मिलते-जुलते तीन शब्द-युग्म लिखिए और वाक्य बनाइए: <em>एक-दूसरे, हँसी-खुशी, नाच-गाना</em>।</p>
          <p><strong>उत्तर:</strong> साङकेन में लोग <strong>हँसी-खुशी</strong> से <strong>एक-दूसरे</strong> को शुभकामनाएँ देते हैं और <strong>नाच-गाना</strong> करते हैं।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — वचन परिवर्तन</span>
          <p><strong>परिवर्तन:</strong> मूर्ति &rarr; <strong>मूर्तियाँ</strong> | त्योहार &rarr; <strong>त्योहारों</strong> | बूंद &rarr; <strong>बूंदें</strong>।</p>
        </div>

        <h2>4. परीक्षा उपयोगी बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">संस्कृति और जल-संरक्षण</span>
          <p>उत्सव मनाते समय हमेशा स्वच्छ जल का संयम से उपयोग करना चाहिए और किसी को असुविधा नहीं पहुँचानी चाहिए।</p>
        </div>
      `,
      questions: [
        {
          text: "‘साङकेन’ मुख्य रूप से भारत के किस राज्य का पारंपरिक जल-पर्व है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "राजस्थान" },
            { id: "b", text: "अरुणाचल प्रदेश" },
            { id: "c", text: "गुजरात" },
            { id: "d", text: "गोवा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "साङकेन अरुणाचल प्रदेश के खामती और अन्य समुदायों द्वारा मनाया जाने वाला पावन जल-उत्सव और नववर्ष पर्व है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "साङकेन पर्व शांति, शुद्धता और आपसी भाईचारे के साथ नए वर्ष का स्वागत करता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "तीन दिवसीय साङकेन उत्सव नए वर्ष की मंगल कामना, शुद्धता और मैत्री का प्रतीक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘मूर्ति’ शब्द का सही बहुवचन रूप कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मूर्तियों" },
            { id: "b", text: "मूर्तियाँ" },
            { id: "c", text: "मूर्ते" },
            { id: "d", text: "मूर्ती" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "इकारांत स्त्रीलिंग शब्द ‘मूर्ति’ का बहुवचन ‘मूर्तियाँ’ होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शब्द-युग्मों (योजक चिह्न वाले शब्द) के सही उदाहरण चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "एक-दूसरे" },
            { id: "b", text: "हँसी-खुशी" },
            { id: "c", text: "नाच-गाना" },
            { id: "d", text: "अरुणाचल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "एक-दूसरे, हँसी-खुशी और नाच-गाना योजक चिह्न (-) से जुड़े शब्द-युग्म हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "साङकेन जल-पर्व मुख्यतः किस महीने में तीन दिनों तक हर्षोल्लास के साथ मनाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जनवरी के पहले सप्ताह में" },
            { id: "b", text: "अप्रैल के मध्य में" },
            { id: "c", text: "अगस्त के अंत में" },
            { id: "d", text: "दिसंबर के अंत में" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "साङकेन पर्व अप्रैल के मध्य में तीन दिनों तक नववर्ष के स्वागत के रूप में मनाया जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "साङकेन उत्सव में लोग बौद्ध मठों से भगवान बुद्ध की मूर्तियों को लाकर किस सजाए गए अस्थायी मंडप में विराजमान करते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंग-फ्रा" },
            { id: "b", text: "ढोल-पेपा" },
            { id: "c", text: "ताँगा-रथ" },
            { id: "d", text: "जलाशय-घट" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बुद्ध की मूर्तियों को सजाए गए अस्थायी मंडप ‘क्योंग-फ्रा’ में लाकर सुगंधित स्वच्छ जल से स्नान कराया जाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अप्रैल में मनाए जाने वाले भारतीय नववर्ष/वसंत पर्वों का सही मिलान चुनिए: असम — रोंगाली बिहू; पंजाब — बैसाखी; केरल — ______।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विशु" },
            { id: "b", text: "लोहड़ी" },
            { id: "c", text: "पोंगल" },
            { id: "d", text: "मकर संक्रांति" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "अप्रैल में असम में रोंगाली बिहू, पंजाब में बैसाखी, अरुणाचल में साङकेन तथा केरल में ‘विशु’ (और तमिलनाडु में पुथांडु) मनाया जाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "साङकेन में एक-दूसरे पर स्वच्छ जल छिड़कना पुरानी कटुता भुलाकर नए वर्ष की शुभ शुरुआत करने का प्रतीक है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! प्रेम और शुभकामना के रूप में जल छिड़कना शुद्धता, शांति और आपसी मैत्री का प्रतीक है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘साङकेन’ पाठ और व्याकरण के सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘त्योहार -> त्योहारों’ और ‘बूंद -> बूंदें’ सही वचन परिवर्तन हैं" },
            { id: "b", text: "अरुणाचल प्रदेश में खामती, सिंगफो और ताई-खामयांग समुदाय यह पर्व मनाते हैं" },
            { id: "c", text: "उत्सव मनाते समय स्वच्छ जल का संयम से उपयोग करना चाहिए और किसी को कष्ट नहीं देना चाहिए" },
            { id: "d", text: "साङकेन पर्व बिना जल के केवल अंधेरे कमरों में मनाया जाता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वचन परिवर्तन, अरुणाचल प्रदेश के समुदाय और जल-संयम की सीख सही हैं; साङकेन एक आनंदमय जल-पर्व है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "सुंदरिया",
      description:
        "वीणा पाठ 5 — संवेदनशीलता, जीव-दया, प्रकृति-प्रेम और दूसरों के प्रति करुणा सिखाने वाली मार्मिक कहानी।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"सुंदरिया"</strong> कहानी हमें सिखाती है कि धरती के प्रत्येक प्राणी और वृक्ष-लता के भीतर जीवन और भावनाएँ होती हैं। जब हम किसी जीव या प्रकृति के सुंदर रूप की देखभाल प्यार से करते हैं, तो हमारा जीवन भी सुंदर और संवेदनशील बनता है।</p>
        <ul>
          <li>जीवों व प्रकृति के प्रति <strong>करुणा, दया और देखभाल</strong> का भाव विकसित करना।</li>
          <li><strong>विशेषण और विशेष्य</strong> की पहचान करना।</li>
          <li>संवेदनशील संवाद और अनुच्छेद लेखन सीखना।</li>
        </ul>

        <h2>2. मुख्य मूल्य एवं भाषा-अध्ययन</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कहानी की मुख्य सीख</span>
          <p>सच्ची सुंदरता केवल बाहरी रूप में नहीं, बल्कि हमारे व्यवहार, प्रेम और दूसरों की रक्षा करने की भावना में बसती है। निर्बल या मूक प्राणियों को कभी सताना नहीं चाहिए।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>विशेषण (गुण बताने वाला शब्द)</th>
              <th>विशेष्य (जिसकी विशेषता बताई जाए)</th>
              <th>वाक्य प्रयोग</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>कोमल</td>
              <td>पत्ते / पंख</td>
              <td>पौधे के <strong>कोमल</strong> पत्ते हवा में लहरा रहे थे।</td>
            </tr>
            <tr>
              <td>दयालु</td>
              <td>बालिका / मन</td>
              <td><strong>दयालु</strong> बालिका ने घायल जीव की मदद की।</td>
            </tr>
            <tr>
              <td>स्वच्छ</td>
              <td>जल</td>
              <td>हमें पक्षियों के लिए <strong>स्वच्छ</strong> जल रखना चाहिए।</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — मूल्यपरक उत्तर</span>
          <p><strong>प्रश्न:</strong> हम अपने आस-पास के जीव-जंतुओं और पेड़-पौधों के प्रति संवेदनशीलता कैसे दिखा सकते हैं?</p>
          <p><strong>उत्तर:</strong> गर्मियों में पक्षियों के लिए पानी का कटोरा रखकर, पौधों को नियमित सींचकर, और किसी भी पशु-पक्षी को कष्ट न पहुँचाकर हम अपनी संवेदनशीलता दिखा सकते हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — उपसर्ग से नए शब्द बनाना</span>
          <p><strong>प्रश्न:</strong> ‘सु-’ (अच्छा) उपसर्ग जोड़कर तीन शब्द बनाइए।</p>
          <p><strong>उत्तर:</strong> सु + गंध = <strong>सुगंध</strong> | सु + विचार = <strong>सुविचार</strong> | सु + अवसर = <strong>सुअवसर</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — लिंग परिवर्तन</span>
          <p><strong>अभ्यास:</strong> बालक &rarr; <strong>बालिका</strong> | मोर &rarr; <strong>मोरनी</strong> | हिरण &rarr; <strong>हिरणी</strong>।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सुंदर + इया प्रत्यय</span>
          <p>‘सुंदरिया’ शब्द मूल शब्द <strong>‘सुंदर’</strong> में स्नेहवाचक प्रत्यय <strong>‘-इया’</strong> जुड़ने से बना है (जैसे गुड़िया, चिड़िया)।</p>
        </div>
      `,
      questions: [
        {
          text: "‘सुंदरिया’ पाठ मुख्य रूप से हमें किस भावना की प्रेरणा देता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्वार्थ और कठोरता" },
            { id: "b", text: "जीव-दया, करुणा और प्रकृति के प्रति प्रेम" },
            { id: "c", text: "जंगल काटने की आदत" },
            { id: "d", text: "दिखावा करने की प्रवृत्ति" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "यह पाठ बच्चों में जीवों और प्रकृति के प्रति संवेदनशीलता व दया का भाव जगाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘दयालु बालिका’ में ‘दयालु’ विशेषण है और ‘बालिका’ विशेष्य है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जो शब्द संज्ञा की विशेषता बताए वह विशेषण (दयालु) और जिसकी विशेषता बताई जाए वह विशेष्य (बालिका) कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘सुगंध’ शब्द में कौन-सा उपसर्ग जुड़ा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कु" },
            { id: "b", text: "सु" },
            { id: "c", text: "अप" },
            { id: "d", text: "निर्" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘सु’ (अच्छा) + ‘गंध’ मिलकर ‘सुगंध’ (अच्छी खुशबू) शब्द बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "प्रकृति और जीवों की देखभाल के सही तरीके कौन-से हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पक्षियों के लिए स्वच्छ पानी और दाना रखना" },
            { id: "b", text: "पौधों को नियमित पानी देना" },
            { id: "c", text: "पशुओं पर पत्थर फेंकना" },
            { id: "d", text: "घायल जीव की सहायता करना" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "दाना-पानी देना, पौधे सींचना और घायल जीव की मदद करना संवेदनशील आचरण है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘सुंदरिया’ शब्द मूल शब्द ‘सुंदर’ में कौन-सा स्नेहवाचक प्रत्यय जोड़कर बनाया गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-कार" },
            { id: "b", text: "-इया" },
            { id: "c", text: "-ता" },
            { id: "d", text: "-पन" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘सुंदर’ में स्नेहवाचक प्रत्यय ‘-इया’ जुड़ने से ‘सुंदरिया’ बनता है (जैसे गुड़िया, चिड़िया)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हिरण’ और ‘मोर’ शब्दों के सही स्त्रीलिंग रूप क्रमशः कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हिरणिया और मोरा" },
            { id: "b", text: "हिरणी और मोरनी" },
            { id: "c", text: "हिरनी और मोरिया" },
            { id: "d", text: "हिरन और मोरी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘हिरण’ का स्त्रीलिंग ‘हिरणी’ और ‘मोर’ का स्त्रीलिंग ‘मोरनी’ होता है (तथा ‘बालक’ का ‘बालिका’)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘सु-’ (अच्छा) उपसर्ग से निर्मित सही शब्द-समूह पहचानिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सुगंध, सुविचार, सुअवसर" },
            { id: "b", text: "अन्याय, असत्य, अधर्म" },
            { id: "c", text: "सुबह, सूरज, सुनहरा" },
            { id: "d", text: "दुर्गंध, कुविचार, कुसंग" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सु + गंध = सुगंध, सु + विचार = सुविचार, और सु + अवसर = सुअवसर—तीनों में ‘सु-’ उपसर्ग जुड़ा है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "सच्ची सुंदरता केवल बाहरी दिखावे में नहीं, बल्कि हमारे प्रेम, करुणा और दूसरों की रक्षा करने की भावना में बसती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! ‘सुंदरिया’ पाठ सिखाता है कि दयालु व्यवहार और प्रकृति से प्रेम ही जीवन को सुंदर बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "विशेषण-विशेष्य और ‘सुंदरिया’ पाठ की सीख से जुड़े सभी सही विकल्प चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘कोमल पत्ते’ में ‘कोमल’ विशेषण और ‘पत्ते’ विशेष्य है" },
            { id: "b", text: "‘स्वच्छ जल’ में ‘स्वच्छ’ विशेषण है जो जल की विशेषता बताता है" },
            { id: "c", text: "निर्बल या मूक पशु-पक्षियों को कभी सताना नहीं चाहिए" },
            { id: "d", text: "‘बालक’ शब्द का स्त्रीलिंग रूप ‘बालकनी’ होता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कोमल पत्ते और स्वच्छ जल सही विशेषण-विशेष्य उदाहरण हैं तथा मूक जीवों पर दया पाठ की सीख है; ‘बालक’ का स्त्रीलिंग ‘बालिका’ होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "चतुर चित्रकार",
      description:
        "वीणा पाठ 6 — रामनरेश त्रिपाठी की हास्य-कविता; चित्रकार की सूझबूझ से शेर से प्राण रक्षा और बुद्धि का बल।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि</h2>
        <p><strong>"चतुर चित्रकार"</strong> प्रसिद्ध कवि <strong>रामनरेश त्रिपाठी</strong> की रोचक कथा-कविता है। जंगल में चित्र बना रहे एक चित्रकार के सामने अचानक यमराज जैसा खूँखार शेर आ खड़ा होता है! भागने का रास्ता न देख चित्रकार ने डरे बिना अपनी चतुराई से शेर को ऐसा उलझाया कि वह आराम से नाव में बैठकर निकल भागा।</p>
        <ul>
          <li>संकट के समय <strong>धैर्य और प्रत्युत्पन्नमति (सूझबूझ)</strong> के महत्व को समझना।</li>
          <li><strong>क्रिया (Verb)</strong> और <strong>काल (Tense)</strong> के प्रयोग का अभ्यास।</li>
          <li>कविता की नाटकीयता और हास्य रस का आनंद लेना।</li>
        </ul>

        <h2>2. कथाक्रम एवं सूझबूझ का विश्लेषण</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">चित्रकार की चतुराई कैसे काम आई?</span>
          <p>चित्रकार ने शेर से कहा—"आप मेरा भोजन करने से पहले अपना सुंदर चित्र बनवा लें!" सामने बैठते ही चित्रकार ने कहा—"अब पीठ घुमाकर बैठिए ताकि पीछे का भी बढ़िया चित्र बनाऊँ।" जैसे ही शेर ने पीठ घुमाई, चित्रकार चुपचाप झील के किनारे बँधी नाव पर चढ़कर चप्पू चलाता हुआ दूर निकल गया!</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>घटना क्रम</th>
              <th>चित्रकार की भावना/युक्ति</th>
              <th>सीख</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>शेर का अचानक आना</td>
              <td>पहले होश उड़े, फिर तुरंत दिमाग को शांत किया</td>
              <td>मुसीबत में घबराने से काम बिगड़ता है</td>
            </tr>
            <tr>
              <td>शेर को चित्र बनाने का प्रस्ताव</td>
              <td>शेर के अहंकार का चतुराई से उपयोग किया</td>
              <td>बुद्धि बल शारीरिक बल से बड़ा होता है</td>
            </tr>
            <tr>
              <td>पीठ घुमाने को कहना और नाव से भागना</td>
              <td>कागज-कलम की आड़ में सुरक्षित रास्ता निकाला</td>
              <td>मौके का सही उपयोग ही असली समझदारी है</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — आशय प्रश्न</span>
          <p><strong>प्रश्न:</strong> चित्रकार ने शेर से पीठ घुमाकर बैठने को क्यों कहा?</p>
          <p><strong>उत्तर:</strong> ताकि शेर चित्रकार को देख न सके और इस अवसर का लाभ उठाकर चित्रकार चुपचाप झील में खड़ी नाव पर बैठकर अपनी जान बचा सके।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — मुहावरा: ‘होश उड़ जाना’</span>
          <p><strong>अर्थ:</strong> अचानक भारी डर या घबराहट हो जाना।</p>
          <p><strong>वाक्य:</strong> सामने अचानक शेर को देखकर चित्रकार के <strong>होश उड़ गए</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — शब्दार्थ एवं विलोम</span>
          <p><strong>चतुर</strong> (बुद्धिमान) &harr; मूर्ख | <strong>कायर</strong> (डरपोक) &harr; वीर / निडर | <strong>साहस</strong> (हिम्मत) &harr; भय।</p>
        </div>

        <h2>4. त्वरित परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ध्यान दें</span>
          <p>‘चतुर चित्रकार’ कविता के रचयिता <strong>रामनरेश त्रिपाठी</strong> हैं। चित्रकार ने जान <strong>बांस-नाव (चप्पू चलाकर)</strong> से बचाई।</p>
        </div>
      `,
      questions: [
        {
          text: "जंगल में चित्रकार के सामने अचानक कौन आ खड़ा हुआ?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हाथी" },
            { id: "b", text: "शेर" },
            { id: "c", text: "भालू" },
            { id: "d", text: "लोमड़ी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सुनसान जंगल में चित्र बनाते समय चित्रकार के सामने अचानक यमराज जैसा शेर आ खड़ा हुआ।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चित्रकार ने शेर को अपनी पीठ घुमाने को कहा और चुपचाप नाव चलाकर भाग निकला।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "चित्र बनाने के बहाने चित्रकार ने शेर से पीठ घुमवाई और झील में खड़ी नाव से सुरक्षित निकल गया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘होश उड़ जाना’ मुहावरे का क्या अर्थ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बहुत खुश हो जाना" },
            { id: "b", text: "घबरा या डर जाना" },
            { id: "c", text: "गहरी नींद सो जाना" },
            { id: "d", text: "दौड़ में जीत जाना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "होश उड़ जाना का अर्थ है अचानक किसी संकट को देखकर अत्यंत घबरा जाना।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘चतुर चित्रकार’ कविता से मिलने वाली सही सीखें चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "संकट में धैर्य और सूझबूझ से काम लेना चाहिए" },
            { id: "b", text: "बुद्धि का बल शारीरिक शक्ति से भी बड़ा होता है" },
            { id: "c", text: "मुसीबत में आँखें बंद कर चिल्लाना चाहिए" },
            { id: "d", text: "अवसर पहचानकर सही निर्णय लेना आवश्यक है" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चित्रकार ने धैर्य, बुद्धि और अवसर की पहचान से अपनी जान बचाई।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘चतुर चित्रकार’ कथा-कविता के प्रसिद्ध कवि कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रामधारी सिंह ‘दिनकर’" },
            { id: "b", text: "रामनरेश त्रिपाठी" },
            { id: "c", text: "मुंशी प्रेमचंद" },
            { id: "d", text: "रवींद्रनाथ ठाकुर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘चतुर चित्रकार’ रोचक कथा-कविता प्रसिद्ध कवि रामनरेश त्रिपाठी द्वारा लिखी गई है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शेर द्वारा पीठ घुमाकर बैठने पर चित्रकार अपनी जान बचाने के लिए कैसे भागा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वह ऊँचे पेड़ की डाल पर चढ़कर सो गया" },
            { id: "b", text: "वह चुपचाप झील के किनारे बँधी नाव पर चढ़कर चप्पू चलाता हुआ दूर निकल गया" },
            { id: "c", text: "वह शेर से कुश्ती लड़कर जीत गया" },
            { id: "d", text: "उसने मोबाइल से पुलिस को बुला लिया" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "चित्रकार ने शेर से पीठ घुमाने को कहा और मौके का लाभ उठाकर झील में खड़ी नाव में बैठकर चप्पू चलाते हुए सुरक्षित निकल गया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘चतुर’ और ‘कायर’ शब्दों के सही विलोम (विपरीतार्थक) शब्द क्रमशः कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मूर्ख और वीर (निडर)" },
            { id: "b", text: "बुद्धिमान और डरपोक" },
            { id: "c", text: "चालाक और भयभीत" },
            { id: "d", text: "साहस और भय" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘चतुर’ (बुद्धिमान) का विलोम ‘मूर्ख’ और ‘कायर’ (डरपोक) का विलोम ‘वीर’ या ‘निडर’ होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "संकट के समय घबराने के बजाय धैर्य और प्रत्युत्पन्नमति (सूझबूझ) से काम लेने पर कठिन स्थिति से भी बचा जा सकता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! बुद्धि बल शारीरिक बल से बड़ा होता है—चित्रकार ने घबराने के बजाय दिमाग शांत रखकर रास्ता निकाला।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘चतुर चित्रकार’ कविता की घटनाओं और शब्द-ज्ञान से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चित्रकार ने शेर के अहंकार का चतुराई से उपयोग कर उसका चित्र बनाने का प्रस्ताव रखा" },
            { id: "b", text: "कागज-कलम की आड़ में उसने शांत रहकर सुरक्षित निकलने का अवसर पहचान लिया" },
            { id: "c", text: "‘साहस’ शब्द का सही विलोम ‘भय’ होता है" },
            { id: "d", text: "चित्रकार ने शेर से भागकर दौड़ प्रतियोगिता जीत ली" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चित्र बनाने के बहाने पीठ घुमवाकर नाव से निकल जाना चित्रकार की सूझबूझ थी और साहस<->भय सही विलोम है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "मेरा बचपन",
      description:
        "वीणा पाठ 7 — संस्मरण/आत्मकथात्मक अंश; बचपन की सादगी, माता-पिता के संस्कार, अनुशासन और अध्ययन की आदतें।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"मेरा बचपन"</strong> एक आत्मकथात्मक संस्मरण है जिसमें लेखक अपने बचपन के अनुभवों, स्कूल के दिनों, माता-पिता से मिले संस्कारों और सच्चाई-परिश्रम के पाठ को याद करते हैं। यह पाठ हमें बताता है कि बचपन की छोटी-छोटी अच्छी आदतें ही बड़े होकर हमारा चरित्र बनाती हैं।</p>
        <ul>
          <li><strong>आत्मकथा</strong> और <strong>संस्मरण</strong> की विधा समझना।</li>
          <li>बचपन के मूल्यों—समय का पालन, सत्य बोलना और बड़ों का सम्मान—को अपनाना।</li>
          <li><strong>सर्वनाम (Pronoun)</strong> के भेद एवं प्रयोग सीखना।</li>
        </ul>

        <h2>2. जीवन-मूल्य एवं व्याकरण तालिका</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">बचपन के संस्कार</span>
          <p>बचपन में जो बातें हम खेल-खेल में और परिवार से सीखते हैं—जैसे सच्चाई, नियमित अध्ययन, सादगी और आत्मनिर्भरता—वे जीवन भर हमारा मार्गदर्शन करती हैं।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>सर्वनाम प्रकार</th>
              <th>परिभाषा</th>
              <th>उदाहरण शब्द</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>पुरुषवाचक सर्वनाम</td>
              <td>बोलने वाले, सुनने वाले या अन्य व्यक्ति के लिए</td>
              <td>मैं, मेरा, हम, तुम, वह</td>
            </tr>
            <tr>
              <td>निश्चयवाचक सर्वनाम</td>
              <td>किसी निश्चित वस्तु/व्यक्ति की ओर संकेत</td>
              <td>यह, वह, ये, वे</td>
            </tr>
            <tr>
              <td>प्रश्नवाचक सर्वनाम</td>
              <td>प्रश्न पूछने के लिए प्रयुक्त</td>
              <td>कौन, क्या, किसने</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं विश्लेषण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — विधा की पहचान</span>
          <p><strong>प्रश्न:</strong> ‘आत्मकथा’ और ‘जीवनी’ में क्या अंतर है?</p>
          <p><strong>उत्तर:</strong> जब कोई व्यक्ति <strong>स्वयं</strong> अपने जीवन की कहानी लिखता है, तो उसे <strong>आत्मकथा</strong> कहते हैं; जब कोई <strong>दूसरा लेखक</strong> किसी व्यक्ति के जीवन पर लिखता है, तो उसे <strong>जीवनी</strong> कहते हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — सर्वनाम छाँटना</span>
          <p><strong>वाक्य:</strong> <em>"<u>मैं</u> प्रतिदिन समय पर पाठशाला जाता था और <u>वह</u> पुस्तक ध्यान से पढ़ता था।"</em></p>
          <p><strong>उत्तर:</strong> <strong>मैं</strong> (उत्तम पुरुषवाचक सर्वनाम) तथा <strong>वह</strong> (निश्चयवाचक/सार्वनामिक विशेषण रूप में)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — विलोम शब्द</span>
          <p>बचपन &harr; बुढ़ापा | सत्य &harr; असत्य | परिश्रम &harr; आलस्य | सरल &harr; कठिन।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">स्वयं के अनुभव लिखें</span>
          <p>यदि परीक्षा में "अपने बचपन की कोई यादगार घटना लिखिए" आए, तो दिनांक/स्थान, घटना और उससे मिली सीख अवश्य लिखें।</p>
        </div>
      `,
      questions: [
        {
          text: "जब कोई व्यक्ति स्वयं अपने जीवन की कहानी लिखता है, तो उस विधा को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कविता" },
            { id: "b", text: "आत्मकथा" },
            { id: "c", text: "नाटक" },
            { id: "d", text: "पहेली" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "स्वयं द्वारा लिखी गई अपने जीवन की कथा ‘आत्मकथा’ कहलाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘मैं’, ‘हम’ और ‘तुम’ सर्वनाम के उदाहरण हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "संज्ञा के स्थान पर प्रयुक्त होने वाले शब्द ‘मैं’, ‘हम’, ‘तुम’ पुरुषवाचक सर्वनाम हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘परिश्रम’ शब्द का सही विलोम शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेहनत" },
            { id: "b", text: "आलस्य" },
            { id: "c", text: "सफलता" },
            { id: "d", text: "साहस" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "परिश्रम (मेहनत) का विपरीत अर्थ ‘आलस्य’ है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "विद्यार्थी जीवन में सफलता दिलाने वाली अच्छी आदतें चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "समय का पालन करना" },
            { id: "b", text: "सच्चाई और ईमानदारी रखना" },
            { id: "c", text: "नियमित अध्ययन करना" },
            { id: "d", text: "हमेशा बहाने बनाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "समयनिष्ठा, ईमानदारी और नियमित अभ्यास चरित्र निर्माण के आधार हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "जब कोई दूसरा लेखक किसी व्यक्ति के जीवन पर लिखता है, तो उस विधा को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आत्मकथा" },
            { id: "b", text: "जीवनी" },
            { id: "c", text: "एकांकी" },
            { id: "d", text: "यात्रा-वृतांत" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "स्वयं अपने जीवन की कहानी लिखना ‘आत्मकथा’ कहलाता है, जबकि किसी दूसरे व्यक्ति के जीवन पर लिखना ‘जीवनी’ कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘मैं प्रतिदिन समय पर पाठशाला जाता था।’ इस वाक्य में ‘मैं’ किस प्रकार का सर्वनाम है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रश्नवाचक सर्वनाम" },
            { id: "b", text: "पुरुषवाचक सर्वनाम" },
            { id: "c", text: "संबंधवाचक सर्वनाम" },
            { id: "d", text: "विशेषण" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बोलने वाले (मैं, मेरा, हम), सुनने वाले (तुम) या अन्य व्यक्ति के लिए प्रयुक्त शब्द पुरुषवाचक सर्वनाम होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "विलोम शब्दों के सही जोड़े को पूरा कीजिए: ‘बचपन <-> बुढ़ापा’ तथा ‘सरल <-> ______’।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आसान" },
            { id: "b", text: "कठिन" },
            { id: "c", text: "सीधा" },
            { id: "d", text: "सुगम" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘सरल’ का सही विलोम ‘कठिन’ होता है (जैसे सत्य <-> असत्य, परिश्रम <-> आलस्य)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘कौन’, ‘क्या’ और ‘किसने’ शब्द निश्चयवाचक सर्वनाम के उदाहरण हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत! ‘कौन, क्या, किसने’ प्रश्न पूछने के लिए प्रयुक्त होने वाले ‘प्रश्नवाचक सर्वनाम’ हैं; निश्चयवाचक सर्वनाम ‘यह, वह, ये, वे’ होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘मेरा बचपन’ पाठ और सर्वनाम के भेदों से संबंधित सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘यह, वह, ये, वे’ किसी निश्चित वस्तु या व्यक्ति की ओर संकेत करने वाले निश्चयवाचक सर्वनाम हैं" },
            { id: "b", text: "‘मेरा बचपन’ एक आत्मकथात्मक संस्मरण है जिसमें बचपन के अनुभव और संस्कार वर्णित हैं" },
            { id: "c", text: "बचपन में सीखी गई सच्चाई, सादगी और आत्मनिर्भरता जीवन भर मार्गदर्शन करती हैं" },
            { id: "d", text: "आत्मकथा हमेशा किसी अन्य व्यक्ति द्वारा लिखी जाती है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "निश्चयवाचक सर्वनाम, आत्मकथात्मक संस्मरण और बचपन के संस्कार सही कथन हैं; आत्मकथा लेखक स्वयं अपने जीवन पर लिखता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "काजीरंगा राष्ट्रीय उद्यान की यात्रा",
      description:
        "वीणा पाठ 8 — असम स्थित विश्व धरोहर काजीरंगा राष्ट्रीय उद्यान, एक सींग वाला गैंडा और वन्यजीव संरक्षण पर यात्रा-वृतांत।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"काजीरंगा राष्ट्रीय उद्यान की यात्रा"</strong> एक रोचक <strong>यात्रा-वृतांत</strong> है जो हमें असम में ब्रह्मपुत्र नदी के किनारे बसे प्रसिद्ध <strong>काजीरंगा राष्ट्रीय उद्यान</strong> की सैर कराता है। यह उद्यान पूरी दुनिया में अपने <strong>एक सींग वाले भारतीय गैंडे</strong> (One-Horned Rhinoceros) और समृद्ध जैव-विविधता के लिए प्रसिद्ध है।</p>
        <ul>
          <li>काजीरंगा की भौगोलिक स्थिति, वन्यजीवों और संरक्षण प्रयासों को जानना।</li>
          <li><strong>यात्रा-वृतांत</strong> लेखन शैली से परिचित होना।</li>
          <li><strong>काल (भूतकाल, वर्तमान काल, भविष्यत् काल)</strong> का शुद्ध प्रयोग सीखना।</li>
        </ul>

        <h2>2. काजीरंगा: मुख्य तथ्य तालिका</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रकृति की अनमोल धरोहर</span>
          <p>काजीरंगा राष्ट्रीय उद्यान (असम) एक <strong>यूनेस्को विश्व धरोहर स्थल (UNESCO World Heritage Site)</strong> है। यहाँ ऊँची हाथी घास के मैदान, दलदली झीलें (बील) और हरे-भरे जंगल एक सींग वाले गैंडे, जंगली भैंसे, दलदली हिरण (बारहसिंगा), हाथी और बाघ के लिए सुरक्षित घर प्रदान करते हैं।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>बिंदु</th>
              <th>विवरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>राज्य व नदी</td>
              <td><strong>असम</strong> राज्य, <strong>ब्रह्मपुत्र</strong> नदी के दक्षिणी तट पर</td>
            </tr>
            <tr>
              <td>प्रमुख पहचान</td>
              <td>विश्व में <strong>एक सींग वाले गैंडों</strong> की सबसे बड़ी संख्या</td>
            </tr>
            <tr>
              <td>अन्य वन्यजीव</td>
              <td>एशियाई हाथी, रॉयल बंगाल टाइगर, जंगली भैंसा, प्रवासी पक्षी</td>
            </tr>
            <tr>
              <td>संरक्षण नियम</td>
              <td>जंगल में प्लास्टिक न फैलाएँ, शोर न मचाएँ, जानवरों से सुरक्षित दूरी रखें</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — यात्रा-वृतांत प्रश्न</span>
          <p><strong>प्रश्न:</strong> वन्यजीव उद्यान की सैर करते समय पर्यटकों को किन नियमों का पालन करना चाहिए?</p>
          <p><strong>उत्तर:</strong> उद्यान में शांति बनाए रखनी चाहिए, जानवरों को खाना नहीं देना चाहिए, प्लास्टिक कचरा बाहर नहीं फेंकना चाहिए और वन रक्षकों के निर्देशों का पालन करना चाहिए।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — काल पहचानना</span>
          <p><strong>प्रश्न:</strong> काल बताइए: (क) हमने जंगल में एक गैंडा <strong>देखा</strong>। (ख) हम अगले वर्ष असम <strong>जाएँगे</strong>।</p>
          <p><strong>उत्तर:</strong> (क) <strong>भूतकाल</strong> (बीता समय); (ख) <strong>भविष्यत् काल</strong> (आने वाला समय)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — एक शब्द लिखिए (वाक्यांश के लिए एक शब्द)</span>
          <p>जंगल में रहने वाले जीव &rarr; <strong>वन्यजीव</strong> | यात्रा का विवरण लिखना &rarr; <strong>यात्रा-वृतांत</strong>।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">अवश्य याद रखें</span>
          <p>काजीरंगा राष्ट्रीय उद्यान <strong>असम</strong> में है और <strong>एक सींग वाले गैंडे</strong> के लिए विश्व प्रसिद्ध है।</p>
        </div>
      `,
      questions: [
        {
          text: "काजीरंगा राष्ट्रीय उद्यान भारत के किस राज्य में स्थित है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मध्य प्रदेश" },
            { id: "b", text: "असम" },
            { id: "c", text: "उत्तराखंड" },
            { id: "d", text: "केरल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "काजीरंगा राष्ट्रीय उद्यान असम राज्य में ब्रह्मपुत्र नदी के किनारे स्थित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "काजीरंगा राष्ट्रीय उद्यान विश्व में एक सींग वाले गैंडे के संरक्षण के लिए प्रसिद्ध है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "विश्व में एक सींग वाले भारतीय गैंडों की सर्वाधिक आबादी काजीरंगा में पाई जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘अगले महीने हमारा विद्यालय काजीरंगा जाएगा।’ यह वाक्य किस काल में है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भूतकाल" },
            { id: "b", text: "वर्तमान काल" },
            { id: "c", text: "भविष्यत् काल" },
            { id: "d", text: "कोई नहीं" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘जाएगा’ क्रिया आने वाले समय का बोध कराती है, अतः यह भविष्यत् काल है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "राष्ट्रीय उद्यान में भ्रमण करते समय कौन-से नियम सही हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शांति बनाए रखना और शोर न करना" },
            { id: "b", text: "प्लास्टिक या कचरा न फैलाना" },
            { id: "c", text: "वन्यजीवों को पत्थर मारकर भगाना" },
            { id: "d", text: "वन रक्षकों के निर्देशों का पालन करना" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "शांति, स्वच्छता और वन नियमों का पालन वन्यजीवों की सुरक्षा के लिए आवश्यक है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "काजीरंगा राष्ट्रीय उद्यान असम राज्य में किस विशाल नदी के दक्षिणी तट पर स्थित है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नर्मदा" },
            { id: "b", text: "ब्रह्मपुत्र" },
            { id: "c", text: "गोदावरी" },
            { id: "d", text: "कावेरी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "काजीरंगा राष्ट्रीय उद्यान असम राज्य में ब्रह्मपुत्र नदी के दक्षिणी तट पर बसा हुआ है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हमने जंगल में एक गैंडा देखा।’ यह वाक्य किस काल (Tense) में है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वर्तमान काल" },
            { id: "b", text: "भूतकाल" },
            { id: "c", text: "भविष्यत् काल" },
            { id: "d", text: "आज्ञार्थक रूप" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘देखा’ क्रिया बीते हुए समय में घटना घटने का बोध कराती है, इसलिए यह वाक्य भूतकाल में है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘यात्रा का विवरण लिखना’ वाक्यांश के लिए एक शब्द और काजीरंगा की दलदली झीलों का स्थानीय नाम क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यात्रा-वृतांत और बील" },
            { id: "b", text: "जीवनी और मील" },
            { id: "c", text: "आत्मकथा और झरना" },
            { id: "d", text: "कविता और नहर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "यात्रा का विवरण ‘यात्रा-वृतांत’ कहलाता है, और काजीरंगा की दलदली झीलों को स्थानीय रूप से ‘बील’ कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "काजीरंगा राष्ट्रीय उद्यान एक यूनेस्को विश्व धरोहर स्थल (UNESCO World Heritage Site) है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! अपनी समृद्ध जैव-विविधता और एक सींग वाले गैंडों के संरक्षण के कारण काजीरंगा यूनेस्को विश्व धरोहर स्थल है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "काजीरंगा राष्ट्रीय उद्यान और भाषा-ज्ञान से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "यहाँ ऊँची हाथी घास के मैदान, दलदली झीलें (बील) और हरे-भरे जंगल हैं" },
            { id: "b", text: "एक सींग वाले गैंडे के साथ यहाँ एशियाई हाथी, रॉयल बंगाल टाइगर, जंगली भैंसा और बारहसिंगा भी मिलते हैं" },
            { id: "c", text: "‘जंगल में रहने वाले जीव’ वाक्यांश के लिए एक शब्द ‘वन्यजीव’ है" },
            { id: "d", text: "काजीरंगा थार मरुस्थल के सूखे रेत के टीलों में स्थित है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "हाथी घास/बील, समृद्ध वन्यजीव और ‘वन्यजीव’ एक शब्द सही हैं; काजीरंगा असम के हरे-भरे ब्रह्मपुत्र मैदान में स्थित है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "न्याय",
      description:
        "वीणा पाठ 9 — सत्य, ईमानदारी, विवेकपूर्ण निर्णय और कारक चिह्नों के प्रयोग पर आधारित शिक्षाप्रद कहानी।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"न्याय"</strong> पाठ हमें सिखाता है कि सच और झूठ की परख केवल ऊपरी बातों से नहीं, बल्कि गहरी सूझबूझ और निष्पक्ष जाँच से होती है। सच्चा न्याय तभी होता है जब किसी निर्दोष को दंड न मिले और दोषी को अपनी भूल का एहसास हो।</p>
        <ul>
          <li>तर्क और सूझबूझ से सत्य का पता लगाने की कला समझना।</li>
          <li><strong>कारक चिह्न (परसर्ग)</strong>—ने, को, से, के लिए, में, पर—का सही प्रयोग सीखना।</li>
          <li>सत्य और अहिंसा/करुणा आधारित न्याय का महत्व जानना।</li>
        </ul>

        <h2>2. भाषा एवं कारक चिह्न तालिका</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">न्याय का सिद्धांत</span>
          <p>जल्दबाजी में सुना गया फैसला अन्याय को जन्म दे सकता है। दोनों पक्षों की बात शांतिपूर्वक सुनकर, प्रमाणों की जाँच करके ही सही निर्णय पर पहुँचना चाहिए।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>कारक</th>
              <th>विभक्ति चिह्न (परसर्ग)</th>
              <th>उदाहरण वाक्य</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>कर्ता</td>
              <td><span class="note-formula">ने</span></td>
              <td>न्यायाधीश <strong>ने</strong> दोनों की बात ध्यान से सुनी।</td>
            </tr>
            <tr>
              <td>कर्म</td>
              <td><span class="note-formula">को</span></td>
              <td>राजा ने निर्दोष व्यक्ति <strong>को</strong> सम्मानपूर्वक छोड़ा।</td>
            </tr>
            <tr>
              <td>करण</td>
              <td><span class="note-formula">से / के द्वारा</span></td>
              <td>बुद्धि <strong>से</strong> कठिन समस्या हल हो गई।</td>
            </tr>
            <tr>
              <td>अधिकरण</td>
              <td><span class="note-formula">में / पर</span></td>
              <td>सभा <strong>में</strong> सब लोग शांत बैठे थे।</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — तार्किक न्याय</span>
          <p><strong>प्रश्न:</strong> किसी विवाद को सुलझाते समय दोनों पक्षों को सुनना क्यों आवश्यक है?</p>
          <p><strong>उत्तर:</strong> केवल एक पक्ष की बात सुनने से अधूरी जानकारी मिलती है; दोनों पक्षों को सुनने से ही पूरा सच सामने आता है और निष्पक्ष न्याय हो पाता है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — सही कारक चिह्न भरना</span>
          <p><strong>प्रश्न:</strong> रिक्त स्थान भरिए (ने, में, से): <em>"मंत्री ___ बड़ी चतुराई ___ दरबार ___ सच प्रकट कर दिया।"</em></p>
          <p><strong>उत्तर:</strong> मंत्री <strong>ने</strong> बड़ी चतुराई <strong>से</strong> दरबार <strong>में</strong> सच प्रकट कर दिया।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — विलोम शब्द</span>
          <p>न्याय &harr; अन्याय | दोषी &harr; निर्दोष | उचित &harr; अनुचित | सत्य &harr; असत्य।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">उपसर्ग ‘अ-’ से विलोम</span>
          <p>‘न्याय’ में <strong>अ-</strong> उपसर्ग जोड़ने से <strong>अन्याय</strong> और ‘सत्य’ में जोड़ने से <strong>असत्य</strong> बनता है।</p>
        </div>
      `,
      questions: [
        {
          text: "निष्पक्ष न्याय करने के लिए सबसे पहले क्या आवश्यक है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिना सुने दंड दे देना" },
            { id: "b", text: "दोनों पक्षों की बात शांतिपूर्वक सुनना और सच की जाँच करना" },
            { id: "c", text: "केवल अमीर व्यक्ति की बात मानना" },
            { id: "d", text: "क्रोध में आकर निर्णय लेना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "दोनों पक्षों को ध्यान से सुनना और तथ्यों की जाँच करना ही सच्चे न्याय की पहली शर्त है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘दोषी’ शब्द का विलोम शब्द ‘निर्दोष’ है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जिसने अपराध किया हो वह दोषी और जिसका कोई दोष न हो वह निर्दोष कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘न्यायाधीश ने सही फैसला सुनाया।’ इस वाक्य में ‘ने’ किस कारक का चिह्न है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कर्ता कारक" },
            { id: "b", text: "अधिकरण कारक" },
            { id: "c", text: "संबंध कारक" },
            { id: "d", text: "अपादान कारक" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "कार्य करने वाले (कर्ता) के साथ ‘ने’ कारक चिह्न लगता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘अ-’ उपसर्ग जोड़कर बने सही विलोम शब्द चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अन्याय" },
            { id: "b", text: "असत्य" },
            { id: "c", text: "अधर्म" },
            { id: "d", text: "अप्रसन्नता" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अन्याय, असत्य, अधर्म और अप्रसन्नता—ये सभी ‘अ-’ उपसर्ग लगने से बने विलोम शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘मंत्री ने बड़ी चतुराई से दरबार में सच प्रकट कर दिया।’ इस वाक्य में प्रयुक्त कारक चिह्न ‘ने, से, में’ क्रमशः किन कारकों के हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कर्ता (ने), करण (से), अधिकरण (में)" },
            { id: "b", text: "कर्म (ने), कर्ता (से), संप्रदान (में)" },
            { id: "c", text: "अधिकरण (ने), कर्म (से), कर्ता (में)" },
            { id: "d", text: "करण (ने), अधिकरण (से), कर्म (में)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "कर्ता का चिह्न ‘ने’, करण (साधन) का चिह्न ‘से / के द्वारा’, तथा अधिकरण (स्थान) का चिह्न ‘में / पर’ होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘राजा ने निर्दोष व्यक्ति को सम्मानपूर्वक छोड़ा।’ इस वाक्य में ‘को’ किस कारक का परसर्ग (विभक्ति चिह्न) है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कर्ता कारक" },
            { id: "b", text: "कर्म कारक" },
            { id: "c", text: "अधिकरण कारक" },
            { id: "d", text: "करण कारक" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "क्रिया का फल जिस पर पड़े वह कर्म कारक होता है और उसका परसर्ग ‘को’ होता है (निर्दोष व्यक्ति को)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "बिना दोनों पक्षों की बात सुने और बिना प्रमाणों की जाँच किए जल्दबाजी में सुनाया गया फैसला क्या परिणाम ला सकता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अन्याय, जिससे निर्दोष को दंड मिल सकता है" },
            { id: "b", text: "हमेशा उत्तम न्याय" },
            { id: "c", text: "दोनों पक्षों में तुरंत मित्रता" },
            { id: "d", text: "प्रमाणों की अधिक संख्या" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जल्दबाजी में लिया गया निर्णय अन्याय को जन्म दे सकता है; सच्चे न्याय के लिए प्रमाणों और दोनों पक्षों को सुनना अनिवार्य है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "अधिकरण कारक के विभक्ति चिह्न (परसर्ग) ‘में’ और ‘पर’ होते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! जैसे “सभा में सब लोग शांत बैठे थे” या “कुर्सी पर”—यहाँ ‘में’ और ‘पर’ अधिकरण कारक के चिह्न हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘न्याय’ पाठ और कारक/विलोम से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘उचित’ का विलोम ‘अनुचित’ और ‘सत्य’ का विलोम ‘असत्य’ होता है" },
            { id: "b", text: "दोनों पक्षों की बात शांतिपूर्वक सुनने से ही पूरा सच सामने आता है" },
            { id: "c", text: "तर्क और प्रमाणों की सूझबूझ से जाँच करने पर निर्दोष की रक्षा होती है" },
            { id: "d", text: "करण कारक का विभक्ति चिह्न ‘ने’ होता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "विलोम शब्द और निष्पक्ष जाँच की बातें सही हैं; ‘ने’ कर्ता कारक का चिह्न है, जबकि करण कारक का चिह्न ‘से / के द्वारा’ होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "तीन मछलियाँ",
      description:
        "वीणा पाठ 10 — पंचतंत्र की अमर कथा; दूरदर्शिता (अनागतविधाता), प्रत्युत्पन्नमति और भाग्य भरोसे रहने (यद्भविष्य) का परिणाम।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"तीन मछलियाँ"</strong> पंचतंत्र की विश्वप्रसिद्ध नीति-कथा है। एक तालाब में तीन मछलियाँ रहती थीं—<strong>अनागतविधाता</strong> (भविष्य के खतरे को पहले भाँपने वाली), <strong>प्रत्युत्पन्नमति</strong> (संकट आने पर तुरंत उपाय खोजने वाली) और <strong>यद्भविष्य</strong> (आलसी व केवल भाग्य के भरोसे बैठने वाली)। जब मछुआरे तालाब पर जाल डालने आते हैं, तब तीनों के स्वभाव का परिणाम सामने आता है।</p>
        <ul>
          <li>दूरदर्शिता और समय पर सही निर्णय लेने का महत्व समझना।</li>
          <li><strong>संयुक्त शब्द और समास/संधि आधारित नामों</strong> का अर्थ समझना।</li>
          <li>संकट प्रबंधन के गुण सीखना।</li>
        </ul>

        <h2>2. तीनों मछलियों के स्वभाव व परिणाम</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पंचतंत्र की नीति-शिक्षा</span>
          <p><em>"जो भविष्य के संकट का पहले उपाय कर ले (अनागतविधाता) और जो संकट आने पर तुरंत बुद्धि से रास्ता निकाले (प्रत्युत्पन्नमति)—ये दोनों सुखी रहते हैं; परंतु जो ‘जो होगा देखा जाएगा’ कहकर आलस्य करता है (यद्भविष्य), वह संकट में फँस जाता है।"</em></p>
        </div>

        <table>
          <thead>
            <tr>
              <th>मछली का नाम</th>
              <th>नाम का अर्थ</th>
              <th>मछुआरों की बात सुनकर क्या किया?</th>
              <th>परिणाम</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>अनागतविधाता</strong></td>
              <td>आने वाले संकट से पहले उपाय करने वाली</td>
              <td>तुरंत सुरक्षित रास्ते से दूसरे तालाब में चली गई</td>
              <td>पूर्णतः सुरक्षित बची</td>
            </tr>
            <tr>
              <td><strong>प्रत्युत्पन्नमति</strong></td>
              <td>मुसीबत में तुरंत बुद्धि चलाने वाली</td>
              <td>जाल में फँसने पर भी शांत रहकर मरे होने का नाटक किया और उछलकर पानी में कूद गई</td>
              <td>चतुराई से बच निकली</td>
            </tr>
            <tr>
              <td><strong>यद्भविष्य</strong></td>
              <td>“जो भाग्य में होगा वही होगा” मानने वाली</td>
              <td>आलस्य में वहीं रुकी रही और कोई उपाय नहीं किया</td>
              <td>मछुआरों के जाल में फँस गई</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — चरित्र-तुलना</span>
          <p><strong>प्रश्न:</strong> आपको तीनों मछलियों में सबसे बुद्धिमान कौन लगी और क्यों?</p>
          <p><strong>उत्तर:</strong> <strong>अनागतविधाता</strong> सबसे दूरदर्शी थी क्योंकि उसने संकट आने से पहले ही सुरक्षित स्थान चुन लिया; वहीं <strong>प्रत्युत्पन्नमति</strong> भी संकट के बीच सूझबूझ से बच निकली। दोनों गुण जीवन में आवश्यक हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — शब्द-निर्माण व अर्थ</span>
          <p><strong>प्रश्न:</strong> ‘मछुआरा’ और ‘तालाब’ के पर्यायवाची बताइए।</p>
          <p><strong>उत्तर:</strong> तालाब &rarr; <strong>सरोवर, ताल, जलाशय</strong> | मछली &rarr; <strong>मीन, मत्स्य</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — कहावत से जुड़ाव</span>
          <p>यह कहानी किस प्रसिद्ध लोकोक्ति को सार्थक करती है? <em>"अब पछताए होत क्या, जब चिड़िया चुग गई खेत"</em> तथा <em>"सावधानी हटी, दुर्घटना घटी"</em>।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">तीनों नामों की वर्तनी अभ्यास करें</span>
          <p>परीक्षा के लिए <strong>अनागतविधाता</strong>, <strong>प्रत्युत्पन्नमति</strong> और <strong>यद्भविष्य</strong> के नाम व उनके अर्थ स्पष्ट याद रखें।</p>
        </div>
      `,
      questions: [
        {
          text: "कौन-सी मछली मछुआरों की बात सुनते ही खतरा भाँपकर पहले ही दूसरे जलाशय में चली गई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यद्भविष्य" },
            { id: "b", text: "अनागतविधाता" },
            { id: "c", text: "सोने की मछली" },
            { id: "d", text: "कोई भी नहीं" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "अनागतविधाता का अर्थ ही है—संकट आने से पहले उपाय कर लेने वाला। वह तुरंत सुरक्षित स्थान पर चली गई।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘यद्भविष्य’ नामक मछली आलस्य के कारण कोई प्रयास न करने से जाल में पकड़ी गई।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "यद्भविष्य सब कुछ भाग्य पर छोड़कर निश्चिंत रही और संकट से बचने का कोई प्रयास नहीं किया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘तीन मछलियाँ’ कहानी किस प्रसिद्ध भारतीय कथा-संग्रह से ली गई है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पंचतंत्र" },
            { id: "b", text: "मेघदूत" },
            { id: "c", text: "गोदान" },
            { id: "d", text: "कामायनी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "यह नीति-कथा आचार्य विष्णु शर्मा रचित प्रसिद्ध ग्रंथ ‘पंचतंत्र’ की कथा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संकट से बचने वाली दोनों मछलियों के नाम चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अनागतविधाता" },
            { id: "b", text: "प्रत्युत्पन्नमति" },
            { id: "c", text: "यद्भविष्य" },
            { id: "d", text: "आलस्यमती" },
          ],
          correctAnswers: ["a", "b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अनागतविधाता (दूरदर्शी) और प्रत्युत्पन्नमति (तुरंत सूझबूझ वाली) दोनों मछलियाँ सुरक्षित बच गईं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘तीन मछलियाँ’ कथा में ‘प्रत्युत्पन्नमति’ नाम का क्या अर्थ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस्य में भाग्य के भरोसे बैठने वाली" },
            { id: "b", text: "संकट आने पर तुरंत बुद्धि से उपाय खोजने वाली" },
            { id: "c", text: "सबसे छोटे आकार की मछली" },
            { id: "d", text: "तालाब खोदने वाली" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘प्रत्युत्पन्नमति’ का अर्थ है मुसीबत सामने आने पर तुरंत सूझबूझ से समाधान निकालने वाली।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मछुआरों के जाल में फँस जाने के बाद प्रत्युत्पन्नमति मछली ने अपनी जान कैसे बचाई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उसने शांत रहकर मरे होने का नाटक किया और मौका मिलते ही उछलकर पानी में कूद गई" },
            { id: "b", text: "उसने जाल को दाँतों से काट दिया" },
            { id: "c", text: "वह तीन दिन पहले ही तालाब छोड़कर भाग गई थी" },
            { id: "d", text: "उसने मछुआरों से विनती की" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "प्रत्युत्पन्नमति ने घबराए बिना मरे होने की नकल की; जब मछुआरों ने उसे किनारे रखा, तो वह उछलकर पानी में कूदकर बच निकली।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘तालाब’ और ‘मछली’ शब्दों के सही पर्यायवाची समूह चुनिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तालाब — सरोवर, जलाशय; मछली — मीन, मत्स्य" },
            { id: "b", text: "तालाब — गगन, अंबर; मछली — खग, विहग" },
            { id: "c", text: "तालाब — पर्वत, नग; मछली — तरु, वृक्ष" },
            { id: "d", text: "तालाब — सरिता, नदी; मछली — मृग, कुरंग" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "तालाब के पर्यायवाची ‘सरोवर, ताल, जलाशय’ और मछली के पर्यायवाची ‘मीन, मत्स्य’ हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘तीन मछलियाँ’ कथा “अब पछताए होत क्या, जब चिड़िया चुग गई खेत” तथा “सावधानी हटी, दुर्घटना घटी” जैसी लोकोक्तियों को सार्थक करती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! समय पर सावधानी न बरतने और आलस्य करने के बाद पछताने से कुछ नहीं होता।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘तीन मछलियाँ’ कहानी के पात्रों और सीख से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘अनागतविधाता’ का अर्थ आने वाले संकट से पहले ही उपाय करने वाली है" },
            { id: "b", text: "‘यद्भविष्य’ केवल “जो होगा देखा जाएगा” मानकर आलस्य के कारण पकड़ी गई" },
            { id: "c", text: "दूरदर्शिता और समय पर सही निर्णय लेना हमें संकट से सुरक्षित रखता है" },
            { id: "d", text: "यद्भविष्य सबसे पहले सुरक्षित रास्ते से दूसरे तालाब में चली गई थी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अनागतविधाता पहले ही दूसरे तालाब में चली गई थी, जबकि यद्भविष्य आलस्य में वहीं रुकी रही और जाल में फँस गई।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "हमारे ये कलामंदिर",
      description:
        "वीणा पाठ 11 — भारत के प्राचीन कलात्मक मंदिर, स्थापत्य कला, मूर्तिकला और सांस्कृतिक विरासत का गौरव।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"हमारे ये कलामंदिर"</strong> हमें भारत की अद्भुत स्थापत्य (वास्तु) और मूर्तिकला से परिचित कराता है। कोणार्क का सूर्य मंदिर, खजुराहो, एलोरा का कैलाश मंदिर, तंजावुर का बृहदेश्वर मंदिर और दिलवाड़ा मंदिर जैसे स्मारक हमारे पूर्वजों के कौशल, विज्ञान, गणित और कला-प्रेम के जीवंत उदाहरण हैं।</p>
        <ul>
          <li>भारतीय मंदिरों और ऐतिहासिक स्मारकों की स्थापत्य विशेषताएँ जानना।</li>
          <li><strong>विरासत संरक्षण</strong>—ऐतिहासिक धरोहरों को स्वच्छ व सुरक्षित रखने का कर्तव्य समझना।</li>
          <li><strong>संयुक्त शब्द / प्रत्यय (-कार, -मय)</strong> तथा विशेषण का अभ्यास।</li>
        </ul>

        <h2>2. भारत के प्रमुख कलामंदिर एवं विशेषताएँ</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कलामंदिर क्यों कहलाते हैं?</span>
          <p>ये मंदिर केवल पूजा-स्थल नहीं थे, बल्कि पत्थर पर उकेरी गई कला, संगीत, नृत्य, खगोलशास्त्र और स्थापत्य के महान केंद्र थे। एक ही चट्टान को काटकर या बिना सीमेंट के पत्थरों को आपस में जोड़कर बनाई गई ये कृतियाँ आज भी विश्व को चकित करती हैं।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>प्रमुख मंदिर / स्थल</th>
              <th>राज्य</th>
              <th>अद्भुत कला-विशेषता</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>कोणार्क सूर्य मंदिर</td>
              <td>ओडिशा</td>
              <td>सूर्य देवता के विशाल रथ के आकार में 12 जोड़ी नक्काशीदार पत्थर के पहिए</td>
            </tr>
            <tr>
              <td>एलोरा कैलाश मंदिर</td>
              <td>महाराष्ट्र</td>
              <td>ऊपर से नीचे की ओर एक ही विशाल पहाड़/चट्टान को तराशकर निर्मित</td>
            </tr>
            <tr>
              <td>बृहदेश्वर मंदिर</td>
              <td>तमिलनाडु (तंजावुर)</td>
              <td>चोल वास्तुकला का गौरव; ऊँचा ग्रेनाइट शिखर</td>
            </tr>
            <tr>
              <td>दिलवाड़ा जैन मंदिर</td>
              <td>राजस्थान (माउंट आबू)</td>
              <td>श्वेत संगमरमर पर फीते और फूलों जैसी बारीक नक्काशी</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — धरोहर संरक्षण</span>
          <p><strong>प्रश्न:</strong> प्राचीन कलामंदिरों और स्मारकों की रक्षा के लिए हमें क्या करना चाहिए?</p>
          <p><strong>उत्तर:</strong> हमें दीवारों पर नाम या निशान नहीं खुरचने चाहिए, परिसर में कचरा नहीं फैलाना चाहिए और दूसरों को भी अपनी विरासत का सम्मान करने के लिए प्रेरित करना चाहिए।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — ‘-कार’ प्रत्यय से शब्द</span>
          <p>मूर्ति + कार = <strong>मूर्तिकार</strong> | शिल्प + कार = <strong>शिल्पकार</strong> | कला + कार = <strong>कलाकार</strong> | चित्र + कार = <strong>चित्रकार</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — वाक्यांश के लिए एक शब्द</span>
          <p>पत्थर तराशकर मूर्ति बनाने वाला &rarr; <strong>मूर्तिकार / शिल्पकार</strong> | भवन निर्माण की कला &rarr; <strong>स्थापत्य कला</strong>।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">प्रमुख जोड़े याद रखें</span>
          <p>कोणार्क &rarr; ओडिशा | एलोरा &rarr; महाराष्ट्र | दिलवाड़ा &rarr; राजस्थान | बृहदेश्वर &rarr; तमिलनाडु।</p>
        </div>
      `,
      questions: [
        {
          text: "कोणार्क का प्रसिद्ध सूर्य मंदिर भारत के किस राज्य में स्थित है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ओडिशा" },
            { id: "b", text: "पंजाब" },
            { id: "c", text: "हिमाचल प्रदेश" },
            { id: "d", text: "त्रिपुरा" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "कोणार्क का विश्वप्रसिद्ध सूर्य मंदिर ओडिशा में स्थित है और विशाल रथ के आकार में निर्मित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ऐतिहासिक स्मारकों और मंदिरों की दीवारों पर अपने नाम लिखना या खुरचना गलत है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "दीवारों को खुरचने से हमारी अमूल्य ऐतिहासिक और कलात्मक विरासत को नुकसान पहुँचता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘पत्थर तराशकर कलाकृति बनाने वाला’ वाक्यांश के लिए उपयुक्त एक शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शिल्पकार" },
            { id: "b", text: "नाविक" },
            { id: "c", text: "चिकित्सक" },
            { id: "d", text: "ग्वाला" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "शिल्प या पत्थर तराशकर मूर्ति व कलाकृति बनाने वाले को शिल्पकार या मूर्तिकार कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘-कार’ प्रत्यय जोड़कर बने सही शब्द चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मूर्तिकार" },
            { id: "b", text: "शिल्पकार" },
            { id: "c", text: "कलाकार" },
            { id: "d", text: "पुस्तककार" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मूर्तिकार, शिल्पकार और कलाकार प्रचलित सार्थक शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "ओडिशा के कोणार्क सूर्य मंदिर में सूर्य देवता के विशाल रथ के आकार में कितने जोड़ी नक्काशीदार पत्थर के पहिए बने हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 जोड़ी" },
            { id: "b", text: "7 जोड़ी" },
            { id: "c", text: "12 जोड़ी" },
            { id: "d", text: "24 जोड़ी" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "कोणार्क का सूर्य मंदिर सूर्य के रथ जैसा बना है जिसमें 12 जोड़ी (कुल 24) नक्काशीदार पत्थर के पहिए बने हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "महाराष्ट्र का कौन-सा प्रसिद्ध कलामंदिर ऊपर से नीचे की ओर एक ही विशाल पहाड़/चट्टान को तराशकर बनाया गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दिलवाड़ा जैन मंदिर" },
            { id: "b", text: "एलोरा का कैलाश मंदिर" },
            { id: "c", text: "बृहदेश्वर मंदिर" },
            { id: "d", text: "कोणार्क सूर्य मंदिर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "एलोरा (महाराष्ट्र) का कैलाश मंदिर एक ही विशाल पहाड़ को ऊपर से नीचे की ओर काटकर निर्मित अद्भुत स्थापत्य कृति है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "राजस्थान के माउंट आबू में स्थित दिलवाड़ा जैन मंदिर अपनी किस विशेष शिल्पकला के लिए विश्वप्रसिद्ध है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "श्वेत संगमरमर पर फीते और फूलों जैसी बारीक नक्काशी" },
            { id: "b", text: "बाँस और मिट्टी के तैरते हुए घर" },
            { id: "c", text: "लोहे के आधुनिक गगनचुंबी स्तंभ" },
            { id: "d", text: "ईंट और सीमेंट की सादी दीवारें" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "दिलवाड़ा जैन मंदिर (राजस्थान) श्वेत संगमरमर पर की गई अत्यंत बारीक फीते और फूलों जैसी नक्काशी के लिए प्रसिद्ध है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "तमिलनाडु (तंजावुर) का बृहदेश्वर मंदिर चोल वास्तुकला का गौरव है और इसका ऊँचा शिखर ग्रेनाइट पत्थर से बना है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! तंजावुर का बृहदेश्वर मंदिर चोल वास्तुकला और ऊँचे ग्रेनाइट शिखर का बेजोड़ उदाहरण है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘हमारे ये कलामंदिर’ पाठ और शब्दावली से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘भवन निर्माण की कला’ वाक्यांश के लिए एक शब्द ‘स्थापत्य कला’ है" },
            { id: "b", text: "ये प्राचीन मंदिर कला, संगीत, नृत्य, खगोलशास्त्र और स्थापत्य के महान केंद्र थे" },
            { id: "c", text: "विरासत संरक्षण के लिए हमें स्मारकों के परिसर में कचरा नहीं फैलाना चाहिए" },
            { id: "d", text: "दिलवाड़ा जैन मंदिर ओडिशा राज्य में स्थित है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "स्थापत्य कला, कला-विज्ञान के केंद्र और विरासत स्वच्छता सही हैं; दिलवाड़ा मंदिर राजस्थान (माउंट आबू) में स्थित है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "गंगा की कहानी",
      description:
        "वीणा पाठ 12 — गंगोत्री से बंगाल की खाड़ी तक गंगा नदी की आत्मकथा; नदी का भूगोल, जीवनदायिनी भूमिका और स्वच्छता संकल्प।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"गंगा की कहानी"</strong> आत्मकथात्मक शैली में लिखी गई एक रोचक रचना है, जिसमें स्वयं माँ गंगा अपनी यात्रा की कहानी सुनाती हैं—हिमालय के गोमुख (गंगोत्री) हिमनद से निकलने, पहाड़ों से उतरकर हरिद्वार में मैदान में आने, करोड़ों लोगों की प्यास बुझाने, खेतों को सींचने और अंत में बंगाल की खाड़ी (गंगासागर) में मिलने तक का सफर।</p>
        <ul>
          <li>गंगा नदी के उद्गम, प्रमुख पड़ावों और सहायक नदियों का ज्ञान प्राप्त करना।</li>
          <li><strong>नदी संरक्षण और स्वच्छता</strong> के प्रति जिम्मेदारी समझना।</li>
          <li><strong>पर्यायवाची, समास और क्रियाविशेषण</strong> का अभ्यास करना।</li>
        </ul>

        <h2>2. गंगोत्री से सागर तक की यात्रा</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">भागीरथी से गंगा बनने तक</span>
          <p>गंगोत्री हिमनद के <strong>गोमुख</strong> से निकलने वाली धारा को पहले <strong>भागीरथी</strong> कहा जाता है। उत्तराखंड के <strong>देवप्रयाग</strong> में जब भागीरथी और <strong>अलकनंदा</strong> का संगम होता है, तब यह पवित्र नदी <strong>‘गंगा’</strong> कहलाती है।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>यात्रा का चरण</th>
              <th>प्रमुख स्थान</th>
              <th>महत्व</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>उद्गम स्थल</td>
              <td>गंगोत्री हिमनद (गोमुख), उत्तराखंड</td>
              <td>बर्फ पिघलने से निर्मल धारा का जन्म</td>
            </tr>
            <tr>
              <td>संगम (पहाड़)</td>
              <td>देवप्रयाग</td>
              <td>भागीरथी + अलकनंदा मिलकर गंगा बनती हैं</td>
            </tr>
            <tr>
              <td>मैदानी प्रवेश व संगम</td>
              <td>हरिद्वार, प्रयागराज, वाराणसी, पटना</td>
              <td>यमुना जैसी सहायक नदियाँ मिलती हैं; उपजाऊ मैदान और खेती</td>
            </tr>
            <tr>
              <td>अंतिम मिलन</td>
              <td>सुंदरवन डेल्टा व बंगाल की खाड़ी (गंगासागर)</td>
              <td>विशाल नदी समुद्र में समाहित होती है</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — जल-संरक्षण</span>
          <p><strong>प्रश्न:</strong> आजकल नदियाँ प्रदूषित क्यों हो रही हैं और हम उन्हें कैसे स्वच्छ रख सकते हैं?</p>
          <p><strong>उत्तर:</strong> कारखानों का गंदा पानी, नालों की गंदगी और प्लास्टिक कचरा डालने से नदियाँ प्रदूषित होती हैं। गंदे पानी को शुद्ध (ट्रीट) करके ही छोड़ने, प्लास्टिक न डालने और अधिक वृक्ष लगाने से नदियाँ स्वच्छ रह सकती हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — नदी के पर्यायवाची व गंगा के नाम</span>
          <p><strong>नदी:</strong> सरिता, तटिनी, तरंगिणी | <strong>गंगा:</strong> भागीरथी, जाह्नवी, सुरसरि, मंदाकिनी।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — क्रियाविशेषण पहचानना</span>
          <p><strong>वाक्य:</strong> <em>"गंगा की धारा पहाड़ों से <u>तेज़ी से</u> नीचे उतरती है।"</em> &rarr; यहाँ <strong>तेज़ी से</strong> क्रिया की रीति बता रहा है (रीतिवाचक क्रियाविशेषण)।</p>
        </div>

        <h2>4. त्वरित परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">मुख्य तथ्य</span>
          <p>गंगा भारत की सबसे लंबी और पावन नदी है, जो <strong>गंगोत्री</strong> से निकलकर <strong>बंगाल की खाड़ी</strong> में मिलती है।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "गंगा की कहानी — भूगोल व व्याकरण त्वरित पत्रक",
          description: "उद्गम, प्रयाग, सहायक नदियाँ और नदी स्वच्छता बिंदु।",
          htmlContent: `
            <h2>गंगा की कहानी — मुख्य तथ्य</h2>
            <ul>
              <li><strong>उद्गम:</strong> गोमुख (गंगोत्री हिमनद, उत्तराखंड)</li>
              <li><strong>देवप्रयाग:</strong> भागीरथी + अलकनंदा = गंगा</li>
              <li><strong>प्रयागराज:</strong> गंगा + यमुना + अदृश्य सरस्वती (त्रिवेणी संगम)</li>
              <li><strong>मुहाना:</strong> बंगाल की खाड़ी (गंगासागर)</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "गंगा नदी का उद्गम हिमालय के किस हिमनद (ग्लेशियर) से होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गंगोत्री (गोमुख)" },
            { id: "b", text: "सियाचिन" },
            { id: "c", text: "नीलगिरि" },
            { id: "d", text: "अरावली" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गंगा नदी उत्तराखंड में स्थित गंगोत्री हिमनद के गोमुख नामक स्थान से निकलती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "देवप्रयाग में भागीरथी और अलकनंदा नदियों के मिलने से ‘गंगा’ नाम बनता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "देवप्रयाग में भागीरथी और अलकनंदा के संगम के बाद नदी गंगा कहलाती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "गंगा नदी अपनी लंबी यात्रा पूरी करके अंत में किस सागर/खाड़ी में मिलती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अरब सागर" },
            { id: "b", text: "बंगाल की खाड़ी" },
            { id: "c", text: "कैस्पियन सागर" },
            { id: "d", text: "लाल सागर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गंगा उत्तर भारत के मैदानों से बहती हुई सुंदरवन डेल्टा बनाकर बंगाल की खाड़ी में मिलती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "नदियों को स्वच्छ और निर्मल रखने के सही उपाय चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "नदी में प्लास्टिक और कचरा न फेंकना" },
            { id: "b", text: "कारखानों का पानी बिना शुद्ध किए नदी में न छोड़ना" },
            { id: "c", text: "नदी के किनारों पर पेड़-पौधे लगाना" },
            { id: "d", text: "सारा घरेलू कचरा नदी में बहा देना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "प्लास्टिक रोकना, जल-शोधन और वृक्षारोपण नदियों को स्वच्छ रखने के प्रभावी उपाय हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गंगोत्री हिमनद के गोमुख से निकलने वाली गंगा की प्रारंभिक धारा को किस नाम से जाना जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यमुना" },
            { id: "b", text: "भागीरथी" },
            { id: "c", text: "सरस्वती" },
            { id: "d", text: "नर्मदा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गोमुख से निकलने वाली धारा को पहले ‘भागीरथी’ कहा जाता है, जो देवप्रयाग में अलकनंदा से मिलकर ‘गंगा’ बनती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘गंगा की धारा पहाड़ों से तेज़ी से नीचे उतरती है।’ इस वाक्य में ‘तेज़ी से’ कौन-सा व्याकरणिक पद है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "व्यक्तिवाचक संज्ञा" },
            { id: "b", text: "रीतिवाचक क्रियाविशेषण" },
            { id: "c", text: "प्रश्नवाचक सर्वनाम" },
            { id: "d", text: "योजक चिह्न" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘तेज़ी से’ शब्द ‘उतरती है’ क्रिया के होने का ढंग (रीति) बता रहा है, इसलिए यह रीतिवाचक क्रियाविशेषण है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘गंगा’ और ‘नदी’ शब्दों के सही पर्यायवाची समूह चुनिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गंगा — भागीरथी, जाह्नवी, सुरसरि; नदी — सरिता, तटिनी, तरंगिणी" },
            { id: "b", text: "गंगा — धरा, वसुधा; नदी — अंबर, गगन" },
            { id: "c", text: "गंगा — रवि, भानु; नदी — सरोवर, ताल" },
            { id: "d", text: "गंगा — रश्मि, अंशु; नदी — मीन, मत्स्य" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘भागीरथी, जाह्नवी, सुरसरि, मंदाकिनी’ गंगा के तथा ‘सरिता, तटिनी, तरंगिणी’ नदी के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "पहाड़ों से उतरकर गंगा नदी सर्वप्रथम ‘हरिद्वार’ में मैदानी भाग में प्रवेश करती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही! गोमुख व देवप्रयाग से होकर उतरने के बाद गंगा हरिद्वार में मैदानी क्षेत्र में आती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘गंगा की कहानी’ पाठ से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "यह पाठ आत्मकथात्मक शैली में लिखा गया है जिसमें स्वयं माँ गंगा अपनी यात्रा बताती हैं" },
            { id: "b", text: "हरिद्वार, प्रयागराज, वाराणसी और पटना गंगा के प्रमुख पड़ाव हैं जहाँ यमुना जैसी सहायक नदियाँ मिलती हैं" },
            { id: "c", text: "सुंदरवन डेल्टा होते हुए गंगा अंत में बंगाल की खाड़ी (गंगासागर) में समाहित होती है" },
            { id: "d", text: "गंगा भारत की सबसे छोटी मौसमी नदी है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "आत्मकथात्मक शैली, प्रमुख मैदानी पड़ाव और बंगाल की खाड़ी में मिलन सही हैं; गंगा भारत की सबसे लंबी और पावन नदी है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
