import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS7_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "मल्हार (NCERT Class 7 Malhar) — कविता, कहानी, निबंध, साक्षात्कार, कुंडलिया, पद एवं व्यावहारिक व्याकरण का संपूर्ण अध्ययन।",
  books: [
    {
      title: "Class 7 Malhar Hindi — Complete Sahitya & Vyakaran Revision Guide",
      author: "EduPulse Hindi Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Hindi",
      description:
        "Downloadable study handbook summarizing all 10 chapters of NCERT Class 7 Malhar (prose, poetry, interviews, medieval dohe/kundaliya/pad) along with core Hindi grammar rules.",
      fileName: "class7-malhar-hindi-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Malhar Chapters 1 to 5 (Summary & Themes)",
          lines: [
            "1. Maa Kah Ek Kahani (Maithilisharan Gupt): Gautam Buddha's childhood story of Yashodhara telling Rahul about Siddhartha saving an injured swan from Devadatta ('Marne wale se bachane wala bada hota hai').",
            "2. Teen Budhhiman (Lokkatha): Three brothers demonstrate keen observation (tracking footprints of a blind-in-one-eye, lame, tail-less camel) and prove true wisdom is analytical thinking.",
            "3. Phool aur Kanta (Ayodhyasingh Upadhyay 'Hariaudh'): Same tree, rain, and breeze nourish both flower and thorn, yet character (gun/swabhav) determines honour or dislike.",
            "4. Pani Re Pani (Anupam Mishra): Essay on India's traditional water conservation (tanks, johads, stepwells), water cycle balance, and fighting droughts and floods.",
            "5. Nahin Hona Bimar (Hasya Vyangya / Health Prose): Humorous narrative highlighting balanced diet, cleanliness, exercise, and avoiding imaginary ailments.",
          ],
        },
        {
          heading: "Part II: Malhar Chapters 6 to 10 (Summary & Themes)",
          lines: [
            "6. Giridhar Kaviray ki Kundaliya: Traditional 6-line Kundaliya verses teaching practical wisdom—thinking before acting, keeping good company, and valuing inner merit.",
            "7. Varsha-Bahar (Mukutdhar Pandey): Vivid nature poetry celebrating monsoon clouds, lightning, peacocks, frogs, and joyous greenery.",
            "8. Birju Maharaj ke Sakshatkar: Interview with Kathak maestro Pandit Birju Maharaj on childhood rhythm, guru-shishya tradition, dedication, and dance expressions.",
            "9. Chidiya (Kavita): Sensitive poem celebrating a small bird's freedom, fearless flight, and contentment in open nature.",
            "10. Meera ke Pad: Devotional Bhakti verses of Meerabai ('Payo ji maine Ram ratan dhan payo' / 'Mere to Giridhar Gopal') expressing spiritual wealth and unwavering devotion.",
          ],
        },
        {
          heading: "Core Hindi Vyakaran (Grammar) Checklist",
          lines: [
            "1. Sangya, Sarvanam, Visheshan, Kriya (Noun, Pronoun, Adjective, Verb) and Kaal (Past, Present, Future).",
            "2. Vilom (Antonyms), Paryayvachi (Synonyms), Tatsam-Tadbhav, Upsarg-Pratyay (Prefixes & Suffixes).",
            "3. Muhavare (Idioms), Samas basics, Alankar (Anupras, Upama), and Chhand (Kundaliya = Doha + Rola).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 7 Hindi (Malhar) — Chapters 1 to 5 Assessment",
      description:
        "Term I assessment covering माँ कह एक कहानी, तीन बुद्धिमान, फूल और काँटा, पानी रे पानी, तथा नहीं होना बीमार।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "माँ कह एक कहानी",
        "तीन बुद्धिमान",
        "फूल और काँटा",
        "पानी रे पानी",
        "नहीं होना बीमार",
      ],
    },
    {
      title: "Class 7 Hindi (Malhar) — Chapters 6 to 10 Assessment",
      description:
        "Term II assessment covering गिरिधर कविराय की कुंडलिया, वर्षा-बहार, बिरजू महाराज के साक्षात्कार, चिड़िया, तथा मीरा के पद।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "गिरिधर कविराय की कंडलिया",
        "वर्षा-बहार",
        "बिरजू महाराज के साक्षात्कार",
        "चिड़िया",
        "मीरा के पद",
      ],
    },
  ],
  chapters: [
    {
      title: "माँ कह एक कहानी",
      description:
        "कवि मैथिलीशरण गुप्त द्वारा रचित प्रसिद्ध संवादात्मक कविता — दया, अहिंसा और न्याय का संदेश।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p>राष्ट्रकवि <strong>मैथिलीशरण गुप्त</strong> की प्रसिद्ध कविता <strong>"माँ कह एक कहानी"</strong> में बालक <strong>राहुल</strong> अपनी माँ <strong>यशोधरा</strong> से अपने पिता <strong>सिद्धार्थ (गौतम बुद्ध)</strong> के बचपन की कहानी सुनने की ज़िद करता है। यह कविता <em>संवाद शैली</em> में लिखी गई है और सिखाती है कि <strong>मारने वाले से बचाने वाला सदैव बड़ा होता है</strong>।</p>
        <ul>
          <li>करुणा, अहिंसा और न्याय के नैतिक मूल्य को समझना।</li>
          <li>संवाद शैली (Dialogue Poetry) तथा तुकबंदी की लय को पहचानना।</li>
          <li>पर्यायवाची, विलोम शब्द और वाक्य-संरचना का अभ्यास करना।</li>
        </ul>

        <h2>2. कविता का सार एवं मुख्य प्रसंग</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">केंद्रीय भाव (Central Idea)</span>
          <p>सिद्धार्थ प्रातःकाल उपवन में टहल रहे थे, तभी देवदत्त के बाण से घायल एक <strong>हंस</strong> उनके चरणों में आ गिरा। सिद्धार्थ ने हंस के प्राण बचाए। देवदत्त ने शिकार पर अपना अधिकार जताया, पर राजा ने न्याय करते हुए हंस सिद्धार्थ को सौंप दिया क्योंकि <em>"रक्षक भक्षक से सदा श्रेष्ठ होता है"</em>।</p>
        </div>
        <h3>काव्य सौंदर्य</h3>
        <ul>
          <li><strong>संवाद योजना:</strong> माँ यशोधरा कहानी सुनाते हुए अंत में निर्णय राहुल पर छोड़ देती हैं—और बालक राहुल स्वयं न्याय की घोषणा करता है।</li>
          <li><strong>प्रकृति चित्रण:</strong> उपवन में फूलों की महक, ओस की बूँदें और ठंडी हवा सुंदर वातावरण रचती हैं।</li>
        </ul>

        <h2>3. कठिन शब्दार्थ एवं व्याकरण तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>पर्यायवाची / व्याकरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">उपवन</span></td>
              <td>बगीचा, बाग़</td>
              <td>उद्यान, वाटिका</td>
            </tr>
            <tr>
              <td><span class="note-formula">तात</span></td>
              <td>पिता</td>
              <td>जनक, पितृ</td>
            </tr>
            <tr>
              <td><span class="note-formula">आखेटक</span></td>
              <td>शिकारी</td>
              <td>व्याध, बहेलिया</td>
            </tr>
            <tr>
              <td><span class="note-formula">अभय</span></td>
              <td>निडर, भय से रहित</td>
              <td>विलोम: भयभीत</td>
            </tr>
            <tr>
              <td><span class="note-formula">सदय / निर्दय</span></td>
              <td>दयालु / कठोर हृदय वाला</td>
              <td>स + दय (उपसर्ग) / निर् + दय</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए प्रश्नोत्तर एवं अभ्यास</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — न्याय का आधार</span>
          <p><strong>प्रश्न:</strong> बालक राहुल ने किसके पक्ष में न्याय सुनाया और क्यों?</p>
          <p><strong>उत्तर:</strong> राहुल ने <strong>सिद्धार्थ (रक्षक)</strong> के पक्ष में न्याय सुनाया। उसका मानना था कि यदि कोई निर्दोष प्राणी को मारने की कोशिश करे और दूसरा उसे बचा ले, तो जीवन देने वाले का अधिकार मारने वाले से अधिक होता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — देवदत्त और सिद्धार्थ के स्वभाव की तुलना</span>
          <p><strong>प्रश्न:</strong> देवदत्त और सिद्धार्थ के व्यवहार में क्या मुख्य अंतर दिखाई देता है?</p>
          <p><strong>उत्तर:</strong> देवदत्त क्रूर और स्वार्थी था जो केवल अपने शिकार के अधिकार की माँग कर रहा था, जबकि सिद्धार्थ करुणामय और संवेदनशील थे जिन्होंने घायल पक्षी की पीड़ा समझकर उसकी रक्षा की।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (उपसर्ग पहचान)</span>
          <p><strong>प्रश्न:</strong> <em>'निर्दय'</em> और <em>'अहिंसा'</em> शब्दों से उपसर्ग और मूल शब्द अलग कीजिए।</p>
          <p><strong>हल:</strong> <span class="note-formula">निर् + दया = निर्दय</span>; <span class="note-formula">अ + हिंसा = अहिंसा</span>।</p>
        </div>

        <h2>5. परीक्षा उपयोगी मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी एवं स्मरणीय तथ्य</span>
          <ul>
            <li>कवि का नाम <strong>मैथिलीशरण गुप्त</strong> (उपाधि: राष्ट्रकवि) याद रखें।</li>
            <li>पात्र: <strong>यशोधरा</strong> (माँ), <strong>राहुल</strong> (पुत्र), <strong>सिद्धार्थ</strong> (बचाने वाले), <strong>देवदत्त</strong> (शिकारी)।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "माँ कह एक कहानी — संक्षिप्त काव्य व व्याकरण पत्रक",
          description: "कवि, पात्र, मुख्य पंक्तियाँ और उपसर्ग-विलोम अभ्यास।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति पत्रक</h2>
            <ul>
              <li><strong>मूल संदेश:</strong> मारने वाले से बचाने वाला बड़ा होता है (रक्षक &gt; भक्षक)।</li>
              <li><strong>विलोम:</strong> दया &times; क्रूरता, न्याय &times; अन्याय, रक्षक &times; भक्षक।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'माँ कह एक कहानी' कविता में बालक राहुल अपनी किस माँ से कहानी सुनाने का आग्रह करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कौशल्या" },
            { id: "b", text: "यशोधरा" },
            { id: "c", text: "सुमित्रा" },
            { id: "d", text: "देवकी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "राहुल गौतम बुद्ध की पत्नी यशोधरा का पुत्र था और उन्हीं से उपवन की कहानी सुनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "घायल हंस पर किसका अधिकार सिद्ध हुआ?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शिकारी देवदत्त का, क्योंकि उसने बाण चलाया था" },
            { id: "b", text: "सिद्धार्थ का, क्योंकि उन्होंने हंस के प्राण बचाए थे" },
            { id: "c", text: "उपवन के माली का" },
            { id: "d", text: "किसी का नहीं" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "राहुल और न्याय के अनुसार रक्षक (बचाने वाला) भक्षक (मारने वाले) से सदैव बड़ा होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'माँ कह एक कहानी' कविता के रचयिता सूर्यकांत त्रिपाठी 'निराला' हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। इस कविता के रचयिता राष्ट्रकवि मैथिलीशरण गुप्त हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इस कविता के संदर्भ में कौन-कौन से कथन सत्य हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कविता संवाद शैली में लिखी गई है" },
            { id: "b", text: "देवदत्त ने निर्दोष हंस को बाण से घायल किया था" },
            { id: "c", text: "कविता अहिंसा, दया और न्याय का संदेश देती है" },
            { id: "d", text: "राहुल ने देवदत्त के पक्ष में फैसला सुनाया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "कथन (a), (b), और (c) सही हैं; राहुल ने स्पष्ट रूप से बचाने वाले सिद्धार्थ के पक्ष में न्याय सुनाया (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'माँ कह एक कहानी' कविता के अंत में माँ यशोधरा घायल हंस का न्याय-निर्णय किस पर छोड़ देती हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शिकारी देवदत्त पर" },
            { id: "b", text: "अपने बालक राहुल पर, जो स्वयं सिद्धार्थ के पक्ष में फैसला सुनाता है" },
            { id: "c", text: "उपवन के रखवाले माली पर" },
            { id: "d", text: "राजदरबार के सिपाहियों पर" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "माँ यशोधरा कहानी सुनाकर बालक राहुल की न्याय-बुद्धि की परीक्षा लेती हैं और पूछती हैं कि हंस किसका होना चाहिए—तब राहुल रक्षक के पक्ष में निर्णय देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'निर्दय' और 'अहिंसा' शब्दों का सही उपसर्ग एवं मूल शब्द विच्छेद कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नि + दय तथा अहि + सा" },
            { id: "b", text: "निर + दया तथा अह + हिंसा" },
            { id: "c", text: "निर् + दया तथा अ + हिंसा" },
            { id: "d", text: "निः + दय तथा अन + हिंसा" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'निर्' उपसर्ग (रहित/बिना) + 'दया' से निर्दय (बिना दया का) तथा 'अ' उपसर्ग (नहीं) + 'हिंसा' से अहिंसा शब्द निर्मित होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथन (A): बालक राहुल ने घोषित किया कि घायल हंस पर सिद्धार्थ का अधिकार देवदत्त से अधिक है। कारण (R): निर्दोष प्राणी के प्राण बचाने वाला रक्षक, प्राण लेने वाले भक्षक से सदा श्रेष्ठ होता है।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कथन (A) और कारण (R) दोनों सही हैं, तथा (R), (A) की सही व्याख्या करता है" },
            { id: "b", text: "कथन (A) और कारण (R) दोनों सही हैं, परंतु (R), (A) की सही व्याख्या नहीं करता" },
            { id: "c", text: "कथन (A) सही है, परंतु कारण (R) गलत है" },
            { id: "d", text: "कथन (A) गलत है, परंतु कारण (R) सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कविता का केंद्रीय नैतिक सूत्र 'मारने वाले से बचाने वाला बड़ा होता है' ही राहुल के न्याय का प्रमुख आधार है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "पाठ की शब्दावली के अनुसार 'तात' शब्द का अर्थ 'पुत्र' और 'अभय' का विलोम 'निडर' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। 'तात' का अर्थ 'पिता' (जनक) होता है, तथा 'अभय' का अर्थ 'निडर' है जिसका विलोम 'भयभीत' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शब्दार्थ एवं पर्यायवाची की दृष्टि से कौन-कौन से जोड़े पूर्णतः सही हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उपवन — उद्यान, वाटिका" },
            { id: "b", text: "आखेटक — शिकारी, व्याध, बहेलिया" },
            { id: "c", text: "सदय — स + दय (दयालु)" },
            { id: "d", text: "तात — निर्दय शिकारी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "उपवन (a), आखेटक (b), और सदय (c) के अर्थ व पर्यायवाची पूर्णतः शुद्ध हैं; 'तात' पिता के लिए प्रयुक्त होता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "तीन बुद्धिमान",
      description:
        "सूक्ष्म अवलोकन, तर्कशक्ति और चतुराई पर आधारित रोचक लोककथा — बिना देखे ऊँट का सटीक वर्णन।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"तीन बुद्धिमान"</strong> एक प्रसिद्ध लोककथा है जो <strong>सूक्ष्म अवलोकन (keen observation)</strong> और <strong>तार्किक अनुमान (logical deduction)</strong> की शक्ति दिखाती है। तीन बुद्धिमान भाई बिना ऊँट को सामने देखे केवल पैरों के निशानों और रास्ते के संकेतों से उसके बारे में सब कुछ सटीक बता देते हैं।</p>
        <ul>
          <li>अवलोकन और तर्क के आधार पर निष्कर्ष निकालना सीखना।</li>
          <li>अंधविश्वास या जल्दबाजी के बजाय प्रमाणों से सत्य समझना।</li>
          <li>विशेषण और मुहावरों का सही प्रयोग करना।</li>
        </ul>

        <h2>2. बुद्धिमान भाइयों के अचूक तर्क</h2>
        <table>
          <thead>
            <tr>
              <th>अवलोकित प्रमाण (Clue)</th>
              <th>निकाला गया निष्कर्ष</th>
              <th>तर्क का आधार</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>केवल एक ओर की घास चरी हुई थी</td>
              <td>ऊँट एक आँख से काना था</td>
              <td>दूसरी तरफ की हरी घास अनछुई थी</td>
            </tr>
            <tr>
              <td>एक पैर का निशान हल्का या घिसटा हुआ था</td>
              <td>ऊँट एक पैर से लँगड़ा था</td>
              <td>घायल पैर पर पूरा भार नहीं पड़ रहा था</td>
            </tr>
            <tr>
              <td>लीद/गोबर एक स्थान पर सटा हुआ मिला</td>
              <td>ऊँट की पूँछ छोटी या कटी थी</td>
              <td>सामान्य ऊँट की पूँछ से गोबर बिखर जाता है</td>
            </tr>
            <tr>
              <td>एक ओर चींटियाँ और दूसरी ओर मक्खियाँ थीं</td>
              <td>पीठ पर गुड़ और घी/शहद लदा था</td>
              <td>मीठे पर चींटियाँ और चिकनाई पर मक्खियाँ बैठती हैं</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">मुख्य संदेश</span>
          <p>सच्ची बुद्धिमत्ता किसी जादू में नहीं, बल्कि ध्यानपूर्वक देखने, कारण-परिणाम जोड़ने और धैर्यपूर्वक निर्णय लेने में निहित है।</p>
        </div>

        <h2>3. व्याकरण एवं शब्द भंडार</h2>
        <ul>
          <li><strong>संज्ञा से विशेषण:</strong> <span class="note-formula">बुद्धि &rarr; बुद्धिमान</span>, <span class="note-formula">चतुरता &rarr; चतुर</span>, <span class="note-formula">संदेह &rarr; संदिग्ध</span>।</li>
          <li><strong>मुहावरे:</strong> <em>दाँतों तले उँगली दबाना</em> (आश्चर्यचकित होना), <em>दूध का दूध पानी का पानी करना</em> (सच्चा न्याय करना)।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — संदेह से मुक्ति</span>
          <p><strong>प्रश्न:</strong> ऊँट के मालिक को पहले तीनों भाइयों पर चोरी का संदेह क्यों हुआ और बाद में राजा ने उन्हें कैसे निर्दोष माना?</p>
          <p><strong>उत्तर:</strong> जब तीनों भाइयों ने बिना ऊँट देखे ही उसकी शारीरिक कमियाँ और सामान सही-सही बता दिया, तो मालिक को लगा कि उन्होंने ऊँट चुराया है। किंतु राजा के सामने भाइयों ने जमीन पर बने पगचिह्न, चरी हुई घास और चींटियों के तर्क सिद्ध कर दिए जिससे उनकी बुद्धिमानी प्रमाणित हुई।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — वैज्ञानिक दृष्टिकोण</span>
          <p><strong>प्रश्न:</strong> इस कहानी से हमें दैनिक जीवन में समस्याओं को सुलझाने की कौन-सी कला मिलती है?</p>
          <p><strong>उत्तर:</strong> बिना घबराए या बिना प्रमाण आरोप लगाए, आसपास के छोटे-छोटे संकेतों का सूक्ष्म विश्लेषण करके सही निष्कर्ष तक पहुँचने की कला।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (वाक्य प्रयोग)</span>
          <p><strong>प्रश्न:</strong> <em>'दाँतों तले उँगली दबाना'</em> मुहावरे का अर्थ लिखकर सार्थक वाक्य बनाइए।</p>
          <p><strong>हल:</strong> अर्थ — <strong>चकित रह जाना</strong>। वाक्य: <span class="note-formula">तीनों भाइयों के अचूक तर्क सुनकर राजा ने दाँतों तले उँगली दबा ली।</span></p>
        </div>

        <h2>5. स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>चारों संकेतों (घास, पैर का निशान, लीद/पूँछ, चींटियाँ-मक्खियाँ) को तालिका के रूप में याद रखें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "रास्ते के केवल एक तरफ की घास चरी हुई देखकर बुद्धिमान भाइयों ने क्या अनुमान लगाया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ऊँट बहुत भूखा नहीं था" },
            { id: "b", text: "ऊँट एक आँख से काना (अंधा) था" },
            { id: "c", text: "ऊँट दौड़ रहा था" },
            { id: "d", text: "मालिक घास काट रहा था" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "ऊँट केवल उसी तरफ की घास देख और चर सका जिस तरफ की आँख ठीक थी, जिससे सिद्ध हुआ कि वह एक आँख से देख नहीं सकता था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चींटियों और मक्खियों की कतारों को देखकर उन्होंने ऊँट पर लदे किस सामान का पता लगाया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लोहा और कोयला" },
            { id: "b", text: "नमक और मिर्च" },
            { id: "c", text: "मीठा (शहद/गुड़) और घी/तेल" },
            { id: "d", text: "कपड़े और बर्तन" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "रास्ते के एक ओर गिरे मीठे (गुड़/शहद) पर चींटियाँ और दूसरी ओर गिरे घी/खट्टे पर मक्खियाँ बैठी थीं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "तीनों भाइयों ने सचमुच ऊँट को छिपाकर रखा था और राजा से झूठ बोला था।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। उन्होंने ऊँट को देखा तक नहीं था; केवल पगचिह्नों और सूक्ष्म संकेतों से सटीक अनुमान लगाया था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इस कहानी में तीनों भाइयों की कौन-कौन सी विशेषताएँ प्रकट होती हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पैनी दृष्टि और सूक्ष्म अवलोकन" },
            { id: "b", text: "तार्किक विश्लेषण (कार्य-कारण संबंध जोड़ना)" },
            { id: "c", text: "निडरता और सत्य बोलने का आत्मविश्वास" },
            { id: "d", text: "जादू-टोने पर निर्भरता" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "तीनों भाइयों ने जादू नहीं बल्कि अवलोकन (a), तर्क (b), और आत्मविश्वास (c) का परिचय दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ऊँट की लीद (गोबर) को एक ही स्थान पर सटा हुआ देखकर तीनों बुद्धिमान भाइयों ने क्या निष्कर्ष निकाला?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ऊँट बहुत तेज दौड़ रहा था" },
            { id: "b", text: "ऊँट की पूँछ छोटी या कटी हुई थी, क्योंकि लंबी पूँछ होने पर गोबर इधर-उधर बिखर जाता है" },
            { id: "c", text: "ऊँट केवल रात में चलता है" },
            { id: "d", text: "ऊँट के चार के बजाय तीन ही पैर थे" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "सामान्य ऊँट अपनी लंबी पूँछ हिलाता है जिससे लीद बिखरकर गिरती है; एक ही स्थान पर इकट्ठी लीद ने छोटी या कटी पूँछ का संकेत दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "राजा की आश्चर्यचकित प्रतिक्रिया को व्यक्त करने वाले मुहावरे 'दाँतों तले उँगली दबाना' का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बहुत भूख लगना" },
            { id: "b", text: "डरकर भाग जाना" },
            { id: "c", text: "अत्यंत चकित या विस्मित रह जाना" },
            { id: "d", text: "गहरी नींद में सो जाना" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "तीनों भाइयों के बिना देखे लगाए गए सटीक अनुमान और तर्क सुनकर राजा ने चकित होकर दाँतों तले उँगली दबा ली।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सड़क की रेत पर किसी पशु के चार पैरों के चिह्नों में से तीन निशान गहरे हैं, जबकि एक पैर का निशान बहुत हल्का और घिसटा हुआ है। 'तीन बुद्धिमान' की तर्क-पद्धति से यह क्या प्रमाणित करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वह पशु उस एक पैर से लँगड़ा है क्योंकि वह उस पैर पर पूरा भार नहीं डाल पा रहा है" },
            { id: "b", text: "पशु एक आँख से काना है" },
            { id: "c", text: "पशु की पीठ पर घी लदा हुआ है" },
            { id: "d", text: "पशु पानी में तैर रहा था" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कार्य-कारण विश्लेषण के अनुसार घायल या लँगड़े पैर का दबाव भूमि पर कम पड़ता है, जिससे उसका पदचिह्न हल्का व घिसटा हुआ बनता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "भाइयों के सटीक तर्क सुनने के बाद भी राजा ने उन पर चोरी का आरोप लगाकर उन्हें कारागार में बंद कर दिया।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। राजा ने सूक्ष्म अवलोकन से निकले उनके तार्किक प्रमाणों को सत्य मानकर उन्हें निर्दोष घोषित किया और उनकी बुद्धिमत्ता की प्रशंसा की।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "व्याकरण एवं मुहावरों से संबंधित सही विकल्प चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'बुद्धि' संज्ञा से बनने वाला विशेषण 'बुद्धिमान' है" },
            { id: "b", text: "'संदेह' संज्ञा से बनने वाला विशेषण 'संदिग्ध' है" },
            { id: "c", text: "'दूध का दूध पानी का पानी करना' मुहावरे का अर्थ सच्चा व निष्पक्ष न्याय करना है" },
            { id: "d", text: "'चतुरता' से बनने वाला सही विशेषण 'क्रूरता' है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "बुद्धि → बुद्धिमान (a), संदेह → संदिग्ध (b), तथा मुहावरे का अर्थ (c) सही हैं; 'चतुरता' से विशेषण 'चतुर' बनता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "फूल और काँटा",
      description:
        "कवि अयोध्यासिंह उपाध्याय 'हरिऔध' की नीतिपरक कविता — एक ही परिवेश में पलने पर भी व्यक्ति की पहचान उसके सद्गुणों और व्यवहार से होती है।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि</h2>
        <p>हिंदी साहित्य के प्रसिद्ध कवि <strong>अयोध्यासिंह उपाध्याय 'हरिऔध'</strong> द्वारा रचित कविता <strong>"फूल और काँटा"</strong> जीवन के गहरे सत्य को सरल प्रकृति-प्रतीक से समझाती है। फूल और काँटा एक ही पौधे पर जन्म लेते हैं, एक जैसी हवा, धूप और वर्षा पाते हैं—फिर भी फूल अपने कोमल व्यवहार से सबका प्रिय बनता है और काँटा चुभने के कारण सबको खटकता है।</p>
        <ul>
          <li>समझना कि जन्म या कुल नहीं, बल्कि <strong>स्वभाव और कर्म</strong> व्यक्ति को महान बनाते हैं।</li>
          <li>विरोधी बिंबों (Contrast Imagery) और अलंकारों को पहचानना।</li>
          <li>विलोम, पर्यायवाची और विशेषण-विशेष्य संबंध समझना।</li>
        </ul>

        <h2>2. फूल और काँटे की तुलनात्मक तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>समानता (परिवेश)</th>
              <th>फूल का स्वभाव</th>
              <th>काँटे का स्वभाव</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>एक ही पौधे पर जन्म</td>
              <td>तितलियों को गोद में लेता है</td>
              <td>किसी की उँगली छेद देता है</td>
            </tr>
            <tr>
              <td>एक ही चाँदनी, वर्षा और हवा</td>
              <td>भँवरों को मीठा रस पिलाता है</td>
              <td>वस्त्र फाड़कर नुकसान पहुँचाता है</td>
            </tr>
            <tr>
              <td>समान पोषण एवं धूप</td>
              <td>देवताओं के शीश पर चढ़ता है (सम्मान)</td>
              <td>सदा लोगों की आँखों में खटकता है (तिरस्कार)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कविता का नीति-संदेश</span>
          <p><span class="note-formula">"किस तरह कुल की बड़ाई काम दे, जो किसी में हो बड़प्पन की कसर।"</span><br/>अर्थात् ऊँचे कुल या अच्छे घर में जन्म लेने मात्र से कोई बड़ा नहीं बनता; बड़प्पन के लिए मधुर स्वभाव और परोपकारी कर्म आवश्यक हैं।</p>
        </div>

        <h2>3. शब्दार्थ एवं भाषा सौंदर्य</h2>
        <ul>
          <li><strong>मेह:</strong> वर्षा, बारिश। <strong>वसन:</strong> वस्त्र, कपड़े। <strong>भौंर:</strong> भँवरा, भ्रमर। <strong>शीश:</strong> सिर, मस्तक।</li>
          <li><strong>अलंकार:</strong> <em>'फूल लेकर तितलियों को गोद में'</em> में मानवीकरण और संपूर्ण कविता में दृष्टांत/प्रतीक सौंदर्य।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — परिवेश की समानता</span>
          <p><strong>प्रश्न:</strong> कवि ने कविता की आरंभिक पंक्तियों में फूल और काँटे के समान पालन-पोषण का वर्णन क्यों किया है?</p>
          <p><strong>उत्तर:</strong> यह सिद्ध करने के लिए कि दोनों को प्रकृति ने बराबर अवसर और संसाधन दिए। अंतर परिस्थितियों का नहीं, बल्कि उनके अपने आचरण और गुणों का है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — समाज में सम्मान का आधार</span>
          <p><strong>प्रश्न:</strong> फूल को देवताओं के सिर पर स्थान क्यों मिलता है जबकि काँटा तिरस्कृत होता है?</p>
          <p><strong>उत्तर:</strong> फूल अपनी सुगंध, कोमलता और सौंदर्य से सबको आनंद देता है, जबकि काँटा दूसरों को पीड़ा देता है। समाज सदैव सुख और सहयोग देने वाले को सम्मान देता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (विलोम और पर्यायवाची)</span>
          <p><strong>प्रश्न:</strong> <em>'फूल'</em> के दो पर्यायवाची तथा <em>'सम्मान'</em> का विलोम लिखिए।</p>
          <p><strong>हल:</strong> फूल = <span class="note-formula">पुष्प, सुमन, कुसुम</span>; सम्मान का विलोम = <span class="note-formula">अपमान / तिरस्कार</span>।</p>
        </div>

        <h2>5. मुख्य स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>कवि का पूरा नाम: <strong>अयोध्यासिंह उपाध्याय 'हरिऔध'</strong>।</li>
            <li>मूल निष्कर्ष: कुल या जन्म से नहीं, <strong>सद्गुण और अच्छे व्यवहार</strong> से बड़प्पन सिद्ध होता है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'फूल और काँटा' कविता के रचयिता कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मैथिलीशरण गुप्त" },
            { id: "b", text: "अयोध्यासिंह उपाध्याय 'हरिऔध'" },
            { id: "c", text: "कबीरदास" },
            { id: "d", text: "सुमित्रानंदन पंत" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "यह प्रसिद्ध कविता अयोध्यासिंह उपाध्याय 'हरिऔध' द्वारा रचित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार व्यक्ति को समाज में बड़प्पन किससे प्राप्त होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल ऊँचे कुल में जन्म लेने से" },
            { id: "b", text: "धन-संपत्ति से" },
            { id: "c", text: "अपने अच्छे स्वभाव, मधुर व्यवहार और सद्गुणों से" },
            { id: "d", text: "कठोर वाणी से" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "एक ही पौधे पर उगकर भी फूल अपने मधुर व कोमल गुणों के कारण आदर पाता है, जिससे सिद्ध होता है कि कर्म और गुण ही महान बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार फूल और काँटा अलग-अलग ऋतुओं में भिन्न पौधों पर उगते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। दोनों एक ही पौधे पर साथ जन्म लेते हैं और समान हवा, चाँदनी तथा वर्षा पाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता में फूल के कौन-कौन से सद्गुण बताए गए हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "तितलियों को अपनी गोद में स्थान देना" },
            { id: "b", text: "भँवरों को मीठा रस पिलाना" },
            { id: "c", text: "अपनी सुगंध और रंगों से सबका मन मोहना" },
            { id: "d", text: "राहगीरों के कपड़े फाड़ना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) फूल के कोमल सद्गुण हैं; कपड़े फाड़ना (d) काँटे का काम है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कवि 'हरिऔध' ने कविता की शुरुआत में यह क्यों बताया है कि फूल और काँटा एक ही पौधे पर समान हवा, धूप और वर्षा में पलते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बागवानी के नियम सिखाने के लिए" },
            { id: "b", text: "यह सिद्ध करने के लिए कि समान परिवेश और अवसर मिलने पर भी व्यक्ति की श्रेष्ठता उसके अपने कर्म व स्वभाव से तय होती है" },
            { id: "c", text: "यह बताने के लिए कि काँटे को पानी नहीं मिलता" },
            { id: "d", text: "यह दर्शाने के लिए कि फूल केवल सर्दियों में उगते हैं" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "दोनों को प्रकृति ने बराबर संसाधन दिए हैं; अंतर परिस्थितियों का नहीं बल्कि फूल की परोपकारिता और काँटे की कठोरता का है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'फूल और काँटा' कविता में प्रयुक्त शब्दों 'मेह', 'वसन', और 'शीश' के सही अर्थ क्रमशः कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धूप, भोजन, और पैर" },
            { id: "b", text: "हवा, मिट्टी, और पत्ते" },
            { id: "c", text: "वर्षा (बारिश), वस्त्र (कपड़े), और सिर (मस्तक)" },
            { id: "d", text: "तालाब, काँटा, और आँख" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "काव्य शब्दावली में 'मेह' का अर्थ वर्षा, 'वसन' का अर्थ वस्त्र/कपड़े, और 'शीश' का अर्थ सिर या मस्तक होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथन (A): फूल को देवताओं के शीश पर सम्मानपूर्वक चढ़ाया जाता है, जबकि काँटा सबकी आँखों में खटकता है। कारण (R): 'किस तरह कुल की बड़ाई काम दे, जो किसी में हो बड़प्पन की कसर'—अर्थात् केवल ऊँचे कुल के बजाय मधुर स्वभाव और अच्छे कर्म ही सम्मान दिलाते हैं।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कथन (A) और कारण (R) दोनों सही हैं, तथा (R), (A) की सही व्याख्या करता है" },
            { id: "b", text: "कथन (A) और कारण (R) दोनों सही हैं, परंतु (R), (A) की सही व्याख्या नहीं करता" },
            { id: "c", text: "कथन (A) सही है, परंतु कारण (R) गलत है" },
            { id: "d", text: "कथन (A) गलत है, परंतु कारण (R) सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "फूल सुख व सुगंध देकर देवताओं का शृंगार बनता है, जबकि काँटा कष्ट देकर तिरस्कृत होता है—जो नीतिगत सत्य की सटीक पुष्टि करता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'फूल लेकर तितलियों को गोद में' पंक्ति में मानवीकरण अलंकार का सुंदर प्रयोग दिखाई देता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। फूल पर मनुष्य की तरह तितलियों को स्नेह से गोद में लेने का भाव आरोपित होने से मानवीकरण अलंकार है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कविता एवं व्याकरण से संबंधित कौन-कौन से कथन सही हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'फूल' के प्रमुख पर्यायवाची पुष्प, सुमन और कुसुम हैं" },
            { id: "b", text: "'सम्मान' शब्द का विलोम अपमान या तिरस्कार है" },
            { id: "c", text: "काँटा किसी की उँगली छेदने और वस्त्र फाड़ने का कार्य करता है" },
            { id: "d", text: "कविता के अनुसार भँवरों को मीठा रस काँटा पिलाता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "पर्यायवाची (a), विलोम (b), और काँटे का कठोर व्यवहार (c) सही हैं; भँवरों को मीठा रस फूल पिलाता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "पानी रे पानी",
      description:
        "पर्यावरणविद् अनुपम मिश्र का निबंध — जल-चक्र, अकाल और बाढ़ के कारण तथा भारत की पारंपरिक जल-संरक्षण परंपरा।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं लेखक</h2>
        <p>प्रसिद्ध गांधीवादी पर्यावरणविद् <strong>अनुपम मिश्र</strong> का निबंध <strong>"पानी रे पानी"</strong> जल संकट की वास्तविक जड़ों को सरल, आत्मीय भाषा में समझाता है। लेखक बताते हैं कि पानी की कमी या बाढ़ केवल प्रकृति का दोष नहीं, बल्कि हमारी लापरवाही और पारंपरिक <strong>तालाबों, बावड़ियों व जोहड़ों</strong> की उपेक्षा का परिणाम है।</p>
        <ul>
          <li><strong>जल-चक्र (Water Cycle)</strong> की निरंतरता को समझना।</li>
          <li>अकाल (सूखा) और बाढ़—दोनों के बीच छिपे मानवीय कारण जानना।</li>
          <li>तालाबों और वर्षा जल संचयन (Rainwater Harvesting) का महत्व समझना।</li>
        </ul>

        <h2>2. जल-चक्र एवं अकाल-बाढ़ का विज्ञान</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">जल-चक्र की गुल्लक (तालाब)</span>
          <p>समुद्र से भाप बनकर उठे बादल बरसात करते हैं। जब हम तालाबों को पाटकर मकान बना देते हैं, तो वर्षा का पानी जमीन में समाने के बजाय सड़कों पर बहकर <strong>बाढ़</strong> लाता है और गर्मियों में भूजल न होने से <strong>अकाल</strong> पड़ जाता है। अनुपम मिश्र तालाबों को धरती की <em>"जल की गुल्लक"</em> कहते हैं।</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>समस्या</th>
              <th>गलत धारणा</th>
              <th>वास्तविक कारण (पाठ के अनुसार)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">बाढ़</span></td>
              <td>अचानक बहुत अधिक वर्षा होना</td>
              <td>नदी-नालों और तालाबों पर अतिक्रमण, पानी रुकने की जगह न बचना</td>
            </tr>
            <tr>
              <td><span class="note-formula">सूखा / अकाल</span></td>
              <td>पानी बिल्कुल खत्म हो जाना</td>
              <td>वर्षा जल को धरती में सहेजने (रिचार्ज) की व्यवस्था नष्ट करना</td>
            </tr>
          </tbody>
        </table>

        <h2>3. व्याकरण एवं शब्दावली</h2>
        <ul>
          <li><strong>तत्सम-तद्भव:</strong> <span class="note-formula">जल / पानी</span>, <span class="note-formula">वर्षा / बरसात</span>, <span class="note-formula">मृदा / मिट्टी</span>।</li>
          <li><strong>विशेष शब्द:</strong> <em>भूजल</em> (जमीन के नीचे का पानी), <em>अतिक्रमण</em> (गैरकानूनी कब्ज़ा), <em>गुल्लक</em> (बचत पात्र)।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — 'अकाल और बाढ़ एक ही सिक्के के दो पहलू'</span>
          <p><strong>प्रश्न:</strong> लेखक ने अकाल और बाढ़ को एक ही सिक्के के दो पहलू क्यों कहा है?</p>
          <p><strong>उत्तर:</strong> जब बरसात के दिनों में पानी सहेजने के लिए तालाब और झीलें नहीं बचतीं, तो वही अतिरिक्त पानी शहर में <strong>बाढ़</strong> लाता है; और चूँकि वह पानी जमीन में नहीं उतर पाया, इसलिए गर्मियों में कुएँ और नल सूखने से <strong>अकाल</strong> आ जाता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — हमारी जिम्मेदारी</span>
          <p><strong>प्रश्न:</strong> विद्यार्थी स्तर पर जल-संरक्षण के लिए क्या व्यावहारिक कदम उठाए जा सकते हैं?</p>
          <p><strong>उत्तर:</strong> नल खुला न छोड़ना, आरओ/वर्षा का पानी पौधों व सफाई में उपयोग करना, स्कूल-मोहल्ले में वर्षा जल संचयन (Rainwater Harvesting) और पुराने तालाबों की स्वच्छता के प्रति जागरूकता फैलाना।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (संधि विच्छेद व समास)</span>
          <p><strong>प्रश्न:</strong> <em>'जल-चक्र'</em> और <em>'सूर्योदय'</em> का विग्रह कीजिए।</p>
          <p><strong>हल:</strong> जल-चक्र = <span class="note-formula">जल का चक्र (तत्पुरुष समास)</span>; सूर्योदय = <span class="note-formula">सूर्य + उदय (गुण स्वर संधि)</span>।</p>
        </div>

        <h2>5. स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>लेखक <strong>अनुपम मिश्र</strong> की प्रसिद्ध पुस्तक <em>'आज भी खरे हैं तालाब'</em> जल संरक्षण में मील का पत्थर मानी जाती है।</li>
            <li>तालाब को <strong>धरती की गुल्लक</strong> रूपक के रूप में याद रखें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'पानी रे पानी' पाठ के लेखक अनुपम मिश्र ने किसे 'पानी की गुल्लक' कहा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्लास्टिक की टंकियों को" },
            { id: "b", text: "बड़े-बड़े बांधों को" },
            { id: "c", text: "तालाबों और झीलों को" },
            { id: "d", text: "समुद्रों को" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "जैसे गुल्लक में थोड़े-थोड़े पैसे जमा कर संकट के समय उपयोग करते हैं, वैसे ही तालाब बरसात का जल सहेजकर गर्मी में काम आते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गली-मोहल्लों के तालाब पाट देने का सबसे सीधा दुष्परिणाम क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वर्षा में बाढ़ और गर्मियों में सूखा दोनों बढ़ते हैं" },
            { id: "b", text: "समुद्र का पानी मीठा हो जाता है" },
            { id: "c", text: "वर्षा होनी बंद हो जाती है" },
            { id: "d", text: "नदियाँ अपने आप चौड़ी हो जाती हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "तालाब न होने से बरसात में जल निकासी रुककर बाढ़ आती है और भूजल रिचार्ज न होने से गर्मियों में अकाल पड़ता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "जल-चक्र में सूरज की गर्मी से समुद्र और नदियों का पानी वाष्प बनकर ऊपर उठता है और बादल बनाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। वाष्पीकरण, संघनन और वर्षण जल-चक्र के प्राकृतिक चरण हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पानी बचाने के सही और प्रभावी उपाय कौन-कौन से हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "छतों के वर्षा जल को भूमिगत टैंक या गड्ढे में सहेजना" },
            { id: "b", text: "तालाबों और जोहड़ों को कचरे तथा कब्ज़े से बचाना" },
            { id: "c", text: "टपकते नलों की तुरंत मरम्मत कराना" },
            { id: "d", text: "कपड़े धोने के लिए नल को लगातार खुला छोड़ देना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "वर्षा जल संचयन (a), तालाब संरक्षण (b), और रिसाव रोकना (c) सही उपाय हैं; नल खुला छोड़ना पानी की बर्बादी है (d)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पर्यावरणविद् अनुपम मिश्र की कौन-सी प्रसिद्ध पुस्तक भारत की पारंपरिक जल-संरक्षण संस्कृति पर आधारित मील का पत्थर मानी जाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "समुद्र की यात्रा" },
            { id: "b", text: "आज भी खरे हैं तालाब" },
            { id: "c", text: "बादलों का गीत" },
            { id: "d", text: "सूखी नदियों का इतिहास" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "अनुपम मिश्र की कालजयी रचना 'आज भी खरे हैं तालाब' पारंपरिक तालाबों, कुओं और लोक-प्रबंधित जल-स्रोतों का प्रामाणिक दस्तावेज़ है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'जल-चक्र' का सही समास-विग्रह और 'सूर्योदय' का सही संधि-विच्छेद क्रमशः कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जल और चक्र (द्वंद्व); सूर + उदय (दीर्घ संधि)" },
            { id: "b", text: "जल में चक्र (अव्ययीभाव); सूर्यो + दय (वृद्धि संधि)" },
            { id: "c", text: "जल का चक्र (तत्पुरुष समास); सूर्य + उदय (गुण स्वर संधि)" },
            { id: "d", text: "जल ही चक्र (कर्मधारय); सु + उदय (यण संधि)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'जल का चक्र' में संबंध तत्पुरुष समास है तथा अ/आ + उ = ओ के नियम से 'सूर्य + उदय = सूर्योदय' गुण स्वर संधि का उदाहरण है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "एक महानगर में मानसून के समय गली-मोहल्लों में कमर तक बाढ़ आ जाती है, परंतु ठीक छह महीने बाद गर्मियों में वहाँ पेयजल का अकाल पड़ जाता है। 'पानी रे पानी' पाठ के अनुसार इस दोहरे संकट का मूल कारण क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तालाबों, झीलों और नदी-नालों को पाटकर मकान बनाना, जिससे वर्षा का पानी जमीन में रिसने के बजाय सड़कों पर बह जाता है" },
            { id: "b", text: "समुद्र का पानी ठंडा होकर जमकर रुक जाना" },
            { id: "c", text: "वृक्षों का वर्षा के समय अधिक ऑक्सीजन छोड़ना" },
            { id: "d", text: "घरों में मिट्टी के घड़ों का अधिक उपयोग करना" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "जब जल-संरक्षण की पारंपरिक 'गुल्लक' (तालाब और जोहड़) नष्ट हो जाती हैं, तो अतिरिक्त पानी रुक न पाने से बाढ़ आती है और भूजल रिचार्ज न होने से गर्मियों में अकाल पड़ता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "तत्सम-तद्भव शब्दों के अनुसार 'जल', 'वर्षा', और 'मृदा' तत्सम रूप हैं, जिनके तद्भव रूप क्रमशः 'पानी', 'बरसात', और 'मिट्टी' हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। संस्कृत से ज्यों-के-त्यों आए शब्द तत्सम (जल, वर्षा, मृदा) और बोलचाल में विकसित रूप तद्भव (पानी, बरसात, मिट्टी) कहलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'पानी रे पानी' पाठ के आधार पर सही कथन चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "लेखक ने अकाल और बाढ़ को एक ही सिक्के के दो पहलू बताया है" },
            { id: "b", text: "'भूजल' का अर्थ धरती की सतह के नीचे संचित जल होता है" },
            { id: "c", text: "आरओ (RO) से निकलने वाले अतिरिक्त पानी से पौधों की सिंचाई और सफाई की जा सकती है" },
            { id: "d", text: "'अतिक्रमण' शब्द का अर्थ नदियों को स्वच्छ रखना होता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "अकाल-बाढ़ का संबंध (a), भूजल की परिभाषा (b), और जल पुनर्चक्रण (c) सही हैं; 'अतिक्रमण' का अर्थ गैरकानूनी कब्ज़ा होता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "नहीं होना बीमार",
      description:
        "स्वास्थ्य, स्वच्छता, संतुलित आहार और सकारात्मक दिनचर्या पर आधारित रोचक व शिक्षाप्रद पाठ।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"नहीं होना बीमार"</strong> पाठ हल्के-फुल्के हास्य और व्यावहारिक सूझबूझ के साथ विद्यार्थियों को सिखाता है कि <strong>स्वास्थ्य ही सबसे बड़ा धन</strong> है। अनावश्यक दवाइयों, आलस्य या जंक-फूड के बजाय संतुलित भोजन, स्वच्छता, पर्याप्त नींद और नियमित व्यायाम से हम बीमारियों से दूर रह सकते हैं।</p>
        <ul>
          <li>स्वस्थ जीवनशैली के पांच स्तंभ—आहार, विहार, स्वच्छता, व्यायाम और विश्राम—समझना।</li>
          <li>रोग के भय और काल्पनिक बीमारी से दूर रहकर सकारात्मक सोच अपनाना।</li>
          <li>विशेषण, क्रिया-विशेषण और स्वास्थ्य संबंधी मुहावरों का अभ्यास।</li>
        </ul>

        <h2>2. स्वस्थ रहने के प्रमुख नियम</h2>
        <table>
          <thead>
            <tr>
              <th>स्वस्थ आदत</th>
              <th>लाभ</th>
              <th>बचने योग्य आदत</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ताजा व संतुलित भोजन</td>
              <td>रोग-प्रतिरोधक क्षमता (Immunity) बढ़ती है</td>
              <td>बासी, खुला या अत्यधिक तला-भुना भोजन</td>
            </tr>
            <tr>
              <td>नियमित खेल व योग</td>
              <td>मांसपेशियाँ मजबूत और मन प्रसन्न रहता है</td>
              <td>लंबे समय तक केवल मोबाइल/टीवी पर बैठना</td>
            </tr>
            <tr>
              <td>स्वच्छ हाथ और साफ पानी</td>
              <td>संक्रामक रोगों (डायरिया, बुखार) से बचाव</td>
              <td>बिना हाथ धोए भोजन करना</td>
            </tr>
            <tr>
              <td>7–8 घंटे की नींद</td>
              <td>शरीर व मस्तिष्क की थकान मिटती है</td>
              <td>देर रात तक जागना</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">रोकथाम इलाज से बेहतर है</span>
          <p>यदि हम अपनी दिनचर्या अनुशासित रखें और मन से व्यर्थ की चिंता निकाल दें, तो डॉक्टर और कड़वी दवाइयों की आवश्यकता स्वतः कम हो जाती है।</p>
        </div>

        <h2>3. व्याकरण एवं शब्द-निर्माण</h2>
        <ul>
          <li><strong>प्रत्यय अभ्यास:</strong> <span class="note-formula">बीमार + ई = बीमारी</span>, <span class="note-formula">स्वच्छ + ता = स्वच्छता</span>, <span class="note-formula">स्वस्थ + ता &rarr; स्वास्थ्य (य प्रत्यय से आदि वृद्धि)</span>।</li>
          <li><strong>विलोम:</strong> <em>स्वस्थ &times; अस्वस्थ/रोगी</em>, <em>ताज़ा &times; बासी</em>, <em>आलस्य &times; स्फूर्ति</em>।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — बीमारी से बचाव का मूल मंत्र</span>
          <p><strong>प्रश्न:</strong> बीमार न पड़ने के लिए पाठ में किन अच्छी आदतों पर बल दिया गया है?</p>
          <p><strong>उत्तर:</strong> समय पर उठना, खुली हवा में व्यायाम करना, ताजे फल-सब्जियाँ खाना, साफ पानी पीना तथा स्वच्छता का ध्यान रखना बीमारियों से बचने के प्रमुख उपाय हैं।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — मन और शरीर का संबंध</span>
          <p><strong>प्रश्न:</strong> प्रसन्न और चिंतामुक्त रहना स्वास्थ्य के लिए क्यों आवश्यक है?</p>
          <p><strong>उत्तर:</strong> अनावश्यक डर और तनाव शरीर की ऊर्जा घटाते हैं, जबकि हँसी-खुशी और आत्मविश्वास व्यक्ति को चुस्त एवं स्वस्थ बनाए रखते हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (भाववाचक संज्ञा)</span>
          <p><strong>प्रश्न:</strong> <em>'स्वस्थ'</em>, <em>'स्वच्छ'</em> और <em>'बीमार'</em> से भाववाचक संज्ञा बनाइए।</p>
          <p><strong>हल:</strong> <span class="note-formula">स्वास्थ्य</span>, <span class="note-formula">स्वच्छता</span>, <span class="note-formula">बीमारी</span>।</p>
        </div>

        <h2>5. स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>शुद्ध वर्तनी ध्यान रखें: <strong>स्वास्थ्य</strong> (न कि स्वास्थ), <strong>बीमारी</strong> (ब में बड़ी ई)।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "बीमारियों से बचे रहने के लिए सबसे प्रभावी और प्राकृतिक तरीका क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिना कारण प्रतिदिन दवाइयाँ खाना" },
            { id: "b", text: "संतुलित भोजन, स्वच्छता, व्यायाम और पर्याप्त नींद अपनाना" },
            { id: "c", text: "पूरा दिन कमरे में बंद रहना" },
            { id: "d", text: "केवल जंक फूड खाना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "संतुलित आहार, नियमित व्यायाम, स्वच्छता और विश्राम शरीर की रोग-प्रतिरोधक क्षमता को मजबूत बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'स्वच्छ' शब्द में कौन-सा प्रत्यय जोड़ने पर भाववाचक संज्ञा 'स्वच्छता' बनती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-ई" },
            { id: "b", text: "-पन" },
            { id: "c", text: "-ता" },
            { id: "d", text: "-त्व" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'स्वच्छ' विशेषण में '-ता' प्रत्यय जोड़कर 'स्वच्छता' भाववाचक संज्ञा बनती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "मानसिक तनाव और प्रसन्नता का शारीरिक स्वास्थ्य पर कोई प्रभाव नहीं पड़ता।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। मन और शरीर गहराई से जुड़े हैं; प्रसन्न मन और तनावमुक्त जीवन अच्छे स्वास्थ्य के लिए आवश्यक हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "स्वस्थ जीवनशैली से जुड़े सही कथन चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "भोजन से पहले और बाद में साबुन से हाथ धोना चाहिए" },
            { id: "b", text: "प्रतिदिन कुछ समय खेलकूद या योग करना लाभदायक है" },
            { id: "c", text: "बासी और मक्खियों से दूषित भोजन से बचना चाहिए" },
            { id: "d", text: "नींद पूरी न होना सेहत के लिए लाभकारी है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "स्वच्छता (a), व्यायाम (b), और ताजा भोजन (c) स्वस्थ आदतें हैं; कम नींद (d) स्वास्थ्य को नुकसान पहुँचाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'नहीं होना बीमार' पाठ के अनुसार स्वस्थ जीवनशैली के पाँच प्रमुख स्तंभ कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दवाइयाँ, आलस्य, देर तक जागना, तला-भुना खाना, और मोबाइल" },
            { id: "b", text: "आहार, विहार, स्वच्छता, व्यायाम, और पर्याप्त विश्राम" },
            { id: "c", text: "केवल महँगे टॉनिक, इंजेक्शन, और आरामकुर्सी" },
            { id: "d", text: "अत्यधिक मिठाई, शीतल पेय, और देर से उठना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "संतुलित आहार, सकारात्मक विहार (दिनचर्या), स्वच्छता, नियमित व्यायाम और विश्राम ही प्राकृतिक स्वास्थ्य के पाँच मजबूत आधार हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'स्वस्थ', 'स्वच्छ', और 'बीमार' शब्दों से निर्मित भाववाचक संज्ञाओं की पूर्णतः शुद्ध वर्तनी वाला समूह चुनिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्वास्थ, स्वच्छता, बिमारी" },
            { id: "b", text: "स्वस्थता, स्वछता, बिमार" },
            { id: "c", text: "स्वास्थ्य, स्वच्छता, बीमारी" },
            { id: "d", text: "स्वास्थ्य, स्वच्छि, बीमारपन" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'स्वस्थ + य' में आदि वृद्धि से 'स्वास्थ्य' (अंत में 'थ्य' संयुक्त), 'स्वच्छ + ता = स्वच्छता', और 'बीमार + ई = बीमारी' शुद्ध रूप हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कथन (A): बीमारियों से बचे रहने के लिए मन को काल्पनिक रोगों के भय से मुक्त रखना अत्यंत आवश्यक है। कारण (R): व्यर्थ का डर और मानसिक तनाव शरीर की स्फूर्ति घटाते हैं, जबकि प्रसन्नचित्त एवं अनुशासित जीवनशैली प्रतिरोधक क्षमता को मजबूत करती है।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कथन (A) और कारण (R) दोनों सही हैं, तथा (R), (A) की सही व्याख्या करता है" },
            { id: "b", text: "कथन (A) और कारण (R) दोनों सही हैं, परंतु (R), (A) की सही व्याख्या नहीं करता" },
            { id: "c", text: "कथन (A) सही है, परंतु कारण (R) गलत है" },
            { id: "d", text: "कथन (A) गलत है, परंतु कारण (R) सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "हल्के-फुल्के हास्य के माध्यम से पाठ सिखाता है कि रोग का अनावश्यक वहम व्यक्ति को कमजोर बनाता है, जबकि खुशमिज़ाज दिनचर्या स्वस्थ रखती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "प्रतिदिन लंबे समय तक लगातार मोबाइल और टीवी के सामने बैठे रहने से शरीर की मांसपेशियाँ स्वतः मजबूत हो जाती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। अधिक स्क्रीन-समय से आलस्य और थकान बढ़ती है; मांसपेशियों की मजबूती के लिए नियमित खेलकूद, योग और खुली हवा में व्यायाम आवश्यक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठ 'नहीं होना बीमार' तथा व्याकरण के अनुसार सही विकल्प चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रोकथाम (बचाव) सदैव रोग होने के बाद के इलाज से बेहतर है" },
            { id: "b", text: "'ताज़ा' का विलोम 'बासी' और 'आलस्य' का विलोम 'स्फूर्ति' है" },
            { id: "c", text: "मस्तिष्क और शरीर की थकान मिटाने के लिए 7–8 घंटे की नींद आवश्यक है" },
            { id: "d", text: "संतुलित भोजन के बजाय पैकेटबंद जंक फूड से इम्युनिटी तेज होती है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "रोकथाम का सूत्र (a), सही विलोम शब्द (b), और पर्याप्त नींद (c) सही हैं; जंक फूड स्वास्थ्य को हानि पहुँचाता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "गिरिधर कविराय की कंडलिया",
      description:
        "रीतिकालीन कवि गिरिधर कविराय की नीतिपरक कुंडलियाँ — बिना विचारे कार्य न करना, गुणों का सम्मान और सच्ची मित्रता।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं छंद-परिचय</h2>
        <p><strong>गिरिधर कविराय</strong> हिंदी साहित्य के लोकप्रिय नीति-कवि हैं, जिनकी <strong>कुंडलियाँ</strong> सरल अवधी-खड़ीबोली में जीवन के व्यावहारिक अनुभव सिखाती हैं। कुंडलिया छंद <strong>छह पंक्तियों</strong> का होता है (प्रथम दो पंक्तियाँ <em>दोहा</em> + अंतिम चार पंक्तियाँ <em>रोला</em>) और जिस शब्द से प्रारंभ होता है, उसी शब्द पर समाप्त होता है।</p>
        <ul>
          <li>"बिना विचारे जो करे..." तथा "गुन के गाहक सहस नर..." जैसी प्रसिद्ध कुंडलियों का भावार्थ समझना।</li>
          <li><strong>कुंडलिया छंद</strong> की पहचान (प्रारंभ और अंत समान शब्द से) सीखना।</li>
          <li>नीति और व्यावहारिक विवेक को अपने आचरण में उतारना।</li>
        </ul>

        <h2>2. प्रमुख कुंडलियों का सार एवं संदेश</h2>
        <table>
          <thead>
            <tr>
              <th>कुंडलिया का मुख्य भाव</th>
              <th>मुख्य पंक्ति / प्रतीक</th>
              <th>जीवन शिक्षा</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">सोच-समझकर कार्य करना</span></td>
              <td>"बिना विचारे जो करे, सो पाछे पछताय"</td>
              <td>जल्दबाजी से काम बिगड़ता है और हँसी होती है; पहले परिणाम सोचें</td>
            </tr>
            <tr>
              <td><span class="note-formula">गुणों का महत्व</span></td>
              <td>"गुन के गाहक सहस नर, बिन गुन लहै न कोय"</td>
              <td>काग और कोयल दोनों काले हैं, पर मीठी वाणी से कोयल सबकी प्यारी है</td>
            </tr>
            <tr>
              <td><span class="note-formula">सच्चे मित्र की पहचान</span></td>
              <td>"साँईं सब संसार में, मतलब का व्यवहार"</td>
              <td>स्वार्थी मित्र धन होने पर साथ रहते हैं; सच्चा मित्र संकट में साथ देता है</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कुंडलिया छंद की अनूठी विशेषता</span>
          <p>कुंडलिया = <span class="note-formula">दोहा (2 पंक्तियाँ) + रोला (4 पंक्तियाँ)</span>। दोहे का अंतिम चरण ही रोला का प्रथम चरण बनता है, तथा पहला शब्द और अंतिम शब्द समान होता है (जैसे 'साँईं' या 'बिना विचारे')।</p>
        </div>

        <h2>3. कठिन शब्दार्थ</h2>
        <ul>
          <li><strong>गाहक:</strong> चाहने वाला, कद्र करने वाला। <strong>सहस:</strong> हजार, असंख्य।</li>
          <li><strong>पाछे:</strong> बाद में। <strong>काग:</strong> कौआ। <strong>कोकिला:</strong> कोयल। <strong>अपयश:</strong> बदनामी।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — बिना विचारे कार्य का परिणाम</span>
          <p><strong>प्रश्न:</strong> बिना सोचे-समझे काम करने वाले व्यक्ति को कौन-सी हानियाँ उठानी पड़ती हैं?</p>
          <p><strong>उत्तर:</strong> उसका काम बिगड़ जाता है, जगत में उसकी हँसी होती है, मन को शांति नहीं मिलती और भोजन-संगीत जैसे सुख भी उसे अच्छे नहीं लगते; वह बाद में केवल पछताता रहता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — कौए और कोयल का उदाहरण</span>
          <p><strong>प्रश्न:</strong> कविराय ने कौए और कोयल का उदाहरण किस बात को सिद्ध करने के लिए दिया है?</p>
          <p><strong>उत्तर:</strong> यह सिद्ध करने के लिए कि बाहरी रंग-रूप समान होने पर भी संसार में सम्मान केवल <strong>गुण और मीठी वाणी</strong> का होता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (छंद पहचान व शब्द रूप)</span>
          <p><strong>प्रश्न:</strong> <em>'सहस'</em> और <em>'गुन'</em> शब्दों के मानक खड़ीबोली रूप लिखिए।</p>
          <p><strong>हल:</strong> <span class="note-formula">सहस &rarr; सहस्र (हज़ार)</span>; <span class="note-formula">गुन &rarr; गुण</span>।</p>
        </div>

        <h2>5. स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>गिरिधर कविराय की अधिकांश कुंडलियों में <strong>'कह गिरिधर कविराय'</strong> छाप (signature phrase) आती है।</li>
            <li>कुल 6 पंक्तियाँ, प्रारंभ व अंत एक ही शब्द से—यही कुंडलिया छंद की पहचान है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'गिरिधर कविराय की कुंडलिया' में एक कुंडलिया छंद कुल कितनी पंक्तियों का होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 पंक्तियाँ" },
            { id: "b", text: "4 पंक्तियाँ" },
            { id: "c", text: "6 पंक्तियाँ" },
            { id: "d", text: "8 पंक्तियाँ" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कुंडलिया छंद 6 पंक्तियों का होता है—प्रथम 2 पंक्तियाँ दोहा और अंतिम 4 पंक्तियाँ रोला छंद की होती हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कौआ और कोयल दोनों का रंग काला होने पर भी लोग कोयल को अधिक पसंद क्यों करते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कोयल बड़ी होती है" },
            { id: "b", text: "कोयल के मीठे स्वर और गुण के कारण" },
            { id: "c", text: "कोयल ऊँचा उड़ती है" },
            { id: "d", text: "कौआ बहुत कम दिखता है" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'गुन के गाहक सहस नर'—मीठी वाणी रूपी गुण के कारण ही कोयल सबको प्रिय होती है और कौआ अपावन लगता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कुंडलिया छंद जिस शब्द से आरंभ होता है, उसी शब्द पर समाप्त होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। प्रारंभ और अंत एक ही शब्द से होना कुंडलिया छंद की प्रमुख संरचनात्मक पहचान है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "गिरिधर कविराय की कुंडलियों से मिलने वाली सही शिक्षाएँ चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कोई भी कार्य करने से पहले अच्छी तरह विचार करना चाहिए" },
            { id: "b", text: "बाहरी रूप से बढ़कर आंतरिक गुणों का सम्मान होता है" },
            { id: "c", text: "विपत्ति के समय ही सच्चे मित्र की पहचान होती है" },
            { id: "d", text: "बिना सोचे-समझे काम करने से सदा लाभ होता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) कुंडलियों की प्रमुख शिक्षाएँ हैं; बिना विचारे कार्य करने से केवल पछतावा होता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हिंदी छंद-शास्त्र के अनुसार छह पंक्तियों वाला 'कुंडलिया' छंद किन दो छंदों के मेल से निर्मित होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दो चौपाई + चार सोरठा" },
            { id: "b", text: "प्रथम दो पंक्तियाँ 'दोहा' + अंतिम चार पंक्तियाँ 'रोला'" },
            { id: "c", text: "तीन सवैया + तीन कवित्त" },
            { id: "d", text: "छह मुक्तक गद्य पंक्तियाँ" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कुंडलिया एक संयुक्त छंद है जिसमें प्रारंभ की दो पंक्तियाँ दोहा और बाद की चार पंक्तियाँ रोला छंद की होती हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "गिरिधर कविराय की कुंडलियों में आए शब्दों 'सहस' और 'गुन' के मानक खड़ीबोली हिंदी रूप क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "साहस और गिनती" },
            { id: "b", text: "सहज और गान" },
            { id: "c", text: "सहस्र (हज़ार) और गुण" },
            { id: "d", text: "सहायक और गीत" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'गुन के गाहक सहस नर' पंक्ति में 'गुन' का मानक रूप 'गुण' तथा 'सहस' का मानक तत्सम रूप 'सहस्र' (हज़ार/असंख्य) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "जब किसी व्यक्ति के पास धन रहता है तो कई लोग मित्र बनकर साथ घूमते हैं, पर आर्थिक संकट आते ही वे दूर हट जाते हैं। गिरिधर कविराय की किस पंक्ति में यही व्यावहारिक सत्य प्रकट हुआ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "\"साँईं सब संसार में, मतलब का व्यवहार\"" },
            { id: "b", text: "\"आगे बढ़ो तुम गगन में, पंख फैलाओ आज\"" },
            { id: "c", text: "\"बरस रहा है सावन झूम, मोर नाचते मन में\"" },
            { id: "d", text: "\"बचपन के वे दिन सुहाने, लौट न आएँगे फिर\"" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'साँईं सब संसार में, मतलब का व्यवहार' वाली कुंडलिया स्वार्थी मित्रों और संकट में साथ देने वाले सच्चे मित्र की परख सिखाती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'बिना विचारे जो करे, सो पाछे पछताय' कुंडलिया के अनुसार जल्दबाज़ी में काम करने से न केवल काम बिगड़ता है, बल्कि मन की शांति और खान-पान व संगीत का आनंद भी नष्ट हो जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। बिना सोचे-समझे किए गए कार्य से जगत में उपहास होता है और पछतावे के कारण कोई भी सुख मन को अच्छा नहीं लगता।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "गिरिधर कविराय की कुंडलियों एवं शब्दावली से संबंधित सही कथन चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अधिकांश कुंडलियों में 'कह गिरिधर कविराय' की कवि-छाप मिलती है" },
            { id: "b", text: "'गाहक' का अर्थ चाहने/कद्र करने वाला तथा 'काग' का अर्थ कौआ है" },
            { id: "c", text: "कुंडलिया छंद में दोहे का अंतिम चरण ही रोला के पहले चरण के रूप में आता है" },
            { id: "d", text: "'अपयश' शब्द का अर्थ अत्यधिक सम्मान और प्रशंसा होता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "कवि-छाप (a), शब्दार्थ (b), और दोहा-रोला जुड़ाव नियम (c) सही हैं; 'अपयश' का अर्थ बदनामी होता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "वर्षा-बहार",
      description:
        "कवि मुकुटधर पांडेय की प्रकृति-कविता — सावन-भादों की वर्षा, नाचते मोर, खिलती हरियाली और किसानों के उल्लास का मनोरम चित्रण।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि</h2>
        <p>छायावाद के अग्रदूत कवि <strong>मुकुटधर पांडेय</strong> की कविता <strong>"वर्षा-बहार"</strong> वर्षा ऋतु के आगमन पर प्रकृति में छाने वाले आनंद और सौंदर्य का जीवंत वर्णन करती है। आसमान में घिरते काले बादल, ठंडी पुरवाई, मोर-मेंढकों की ध्वनि और धरती पर फैलती हरीतिमा पाठक के मन में उल्लास भर देती है।</p>
        <ul>
          <li>वर्षा ऋतु के प्राकृतिक दृश्यों (बादल, बिजली, इंद्रधनुष, हरियाली) का रसास्वादन करना।</li>
          <li><strong>ध्वन्यात्मक शब्द (Onomatopoeia)</strong> और अनुप्रास अलंकार पहचानना।</li>
          <li>ऋतु-संबंधी शब्दावली एवं पर्यायवाची सीखना।</li>
        </ul>

        <h2>2. वर्षा ऋतु के सजीव दृश्य</h2>
        <table>
          <thead>
            <tr>
              <th>प्रकृति का अंग</th>
              <th>वर्षा में क्रिया / परिवर्तन</th>
              <th>भाव / प्रभाव</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">बादल व बिजली</span></td>
              <td>उमड़-घुमड़ कर गरजना, बिजली का चमकना</td>
              <td>गर्मी की तपन शांत होने का संकेत</td>
            </tr>
            <tr>
              <td><span class="note-formula">पेड़-पौधे व धरती</span></td>
              <td>सूखी धरती पर नई हरी घास व कोपलें फूटना</td>
              <td>चारों ओर ताजगी और जीवन का संचार</td>
            </tr>
            <tr>
              <td><span class="note-formula">मोर, पपीहा व दादुर</span></td>
              <td>मोर का नाच, पपीहे की 'पीउ-पीउ', मेंढकों की टर्र-टर्र</td>
              <td>संपूर्ण वन-उपवन संगीतमय हो उठना</td>
            </tr>
            <tr>
              <td><span class="note-formula">नदी-नाले व किसान</span></td>
              <td>ताल-तलैया भरना, खेतों में बुवाई का उत्साह</td>
              <td>अन्न उपजने की आशा और आनंद</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">मुख्य भाव</span>
          <p>वर्षा केवल पानी की बूँदें नहीं, बल्कि धरती का नवजीवन है। यह किसान, पशु-पक्षी, वनस्पति और जन-जन के हृदय में खुशी की बहार लाती है।</p>
        </div>

        <h2>3. भाषा एवं अलंकार</h2>
        <ul>
          <li><strong>पर्यायवाची:</strong> बादल = <em>मेघ, घन, जलद</em>; बिजली = <em>तड़ित, चपला, दामिनी</em>; मोर = <em>मयूर, केकी</em>।</li>
          <li><strong>अनुप्रास अलंकार:</strong> समान वर्णों की आवृत्ति से कविता में संगीत उत्पन्न होता है।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — वर्षा से धरती का शृंगार</span>
          <p><strong>प्रश्न:</strong> वर्षा ऋतु के आने पर सूखी धरती और तालाबों में क्या बदलाव दिखाई देते हैं?</p>
          <p><strong>उत्तर:</strong> तपती धरती की प्यास बुझती है, हर ओर मखमली हरी घास उग आती है, सूखे ताल-तलैया निर्मल जल से लबालब भर जाते हैं और ठंडी हवा चलने लगती है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — जीव-जंतुओं की प्रतिक्रिया</span>
          <p><strong>प्रश्न:</strong> कविता में वर्षा की खुशी कौन-कौन से पक्षी और प्राणी मनाते हैं?</p>
          <p><strong>उत्तर:</strong> मोर पंख फैलाकर नृत्य करते हैं, पपीहा और कोयल मधुर गीत गाते हैं, तथा मेंढक (दादुर) तालाबों के किनारे टर्र-टर्र कर मानो वर्षा का स्वागत करते हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (पर्यायवाची शब्द)</span>
          <p><strong>प्रश्न:</strong> <em>'मेघ'</em> और <em>'चपला'</em> शब्दों के दो-दो पर्यायवाची लिखिए।</p>
          <p><strong>हल:</strong> मेघ = <span class="note-formula">बादल, जलधर</span>; चपला = <span class="note-formula">बिजली, दामिनी</span>।</p>
        </div>

        <h2>5. स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>कवि का नाम: <strong>मुकुटधर पांडेय</strong>।</li>
            <li>ध्यान रखें: <strong>'जलद'</strong> (देने वाला = बादल) और <strong>'जलज'</strong> (जन्म लेने वाला = कमल) में अंतर!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'वर्षा-बहार' कविता के कवि कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मुकुटधर पांडेय" },
            { id: "b", text: "मीराबाई" },
            { id: "c", text: "तुलसीदास" },
            { id: "d", text: "रहीम" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'वर्षा-बहार' कविता छायावाद के प्रमुख कवि मुकुटधर पांडेय द्वारा रचित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखित में से कौन-सा शब्द 'बादल' का पर्यायवाची नहीं है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेघ" },
            { id: "b", text: "घन" },
            { id: "c", text: "जलद" },
            { id: "d", text: "जलज" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'जलज' (जल से जन्मा) कमल का पर्यायवाची है, जबकि मेघ, घन और जलद बादल के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "वर्षा ऋतु के आगमन पर मोर प्रसन्न होकर अपने पंख फैलाकर नाचते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। काले मेघों को देखकर मोर उल्लास से नृत्य करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के आधार पर वर्षा ऋतु से होने वाले सही परिवर्तन चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "धरती पर चारों ओर हरियाली छा जाती है" },
            { id: "b", text: "ताल-तलैया और नदियाँ जल से भर जाती हैं" },
            { id: "c", text: "श्याम घन घुमड़ते हैं और ठंडी हवा बहती है" },
            { id: "d", text: "पेड़ों के सभी पत्ते सूखकर झड़ जाते हैं" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "हरियाली (a), जलभराव (b), और ठंडी हवा-बादल (c) वर्षा के लक्षण हैं; पत्ते पतझड़ में झड़ते हैं (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कवि मुकुटधर पांडेय की कविता 'वर्षा-बहार' में वर्षा ऋतु को धरती के लिए क्या माना गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल यातायात में बाधा डालने वाला मौसम" },
            { id: "b", text: "केवल पानी की बूँदें नहीं, बल्कि सूखी धरती का नवजीवन जो किसान, पशु-पक्षी और जन-जन में उल्लास जगाता है" },
            { id: "c", text: "सदा फसल नष्ट करने वाली आपदा" },
            { id: "d", text: "पेड़ों को सुखाने वाली ग्रीष्म लहर" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कविता में वर्षा धरती की तपन बुझाकर हरियाली, ताल-तलैयों में जल और किसानों के मन में अन्न उपजने की नई आशा जगाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'वर्षा-बहार' कविता में किन दो जीवों की क्रमशः 'पीउ-पीउ' और 'टर्र-टर्र' ध्वनियों का वर्णन वन-उपवन को संगीतमय बना देता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कौआ और कबूतर" },
            { id: "b", text: "मोर और तोता" },
            { id: "c", text: "पपीहा (पीउ-पीउ) और दादुर / मेंढक (टर्र-टर्र)" },
            { id: "d", text: "बगुला और हंस" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "वर्षा के स्वागत में पपीहे की मधुर 'पीउ-पीउ' पुकार और तालाबों के किनारे मेंढकों (दादुर) की 'टर्र-टर्र' ध्वन्यात्मक वातावरण रचती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "परीक्षा में अक्सर पूछे जाने वाले शब्द-युग्म 'जलद' और 'जलज' के बीच सही अर्थ-भेद कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'जलद' अर्थात् जल देने वाला (बादल), और 'जलज' अर्थात् जल में जन्म लेने वाला (कमल)" },
            { id: "b", text: "'जलद' अर्थात् कमल, और 'जलज' अर्थात् बादल" },
            { id: "c", text: "दोनों शब्दों का अर्थ केवल समुद्र होता है" },
            { id: "d", text: "'जलद' अर्थात् मेंढक, और 'जलज' अर्थात् बिजली" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "प्रत्यय पर ध्यान दें: 'द' = देने वाला (जलद = बादल) और 'ज' = जन्म लेने वाला (जलज = कमल)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "वर्षा ऋतु के आने पर सूखे खेतों को देखकर किसान निराश हो जाते हैं क्योंकि बुवाई करना असंभव हो जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। वर्षा से खेतों में नमी आती है, जिससे किसान बुवाई के उत्साह और अच्छी फसल की आशा से प्रसन्न हो उठते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'वर्षा-बहार' पाठ के आधार पर पर्यायवाची शब्दों के पूर्णतः सही समूह चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बिजली — तड़ित, चपला, दामिनी" },
            { id: "b", text: "बादल — मेघ, घन, जलधर" },
            { id: "c", text: "मोर — मयूर, केकी" },
            { id: "d", text: "दादुर — तपता रेगिस्तान" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "बिजली (a), बादल (b), और मोर (c) के पर्यायवाची समूह शुद्ध हैं; 'दादुर' का अर्थ मेंढक होता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "बिरजू महाराज के साक्षात्कार",
      description:
        "कथक सम्राट पद्मविभूषण पंडित बिरजू महाराज से साक्षात्कार — कला साधना, गुरु-शिष्य परंपरा, लय-ताल और समर्पण की प्रेरणादायी झलक।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं विधा (साक्षात्कार)</h2>
        <p><strong>साक्षात्कार (Interview)</strong> गद्य की वह विधा है जिसमें प्रश्नोत्तर के माध्यम से किसी महान व्यक्तित्व के जीवन, संघर्ष और विचारों को जाना जाता है। यह पाठ विश्वविख्यात कथक नर्तक <strong>पंडित बिरजू महाराज</strong> (लखनऊ घराना) के बचपन, उनके पिता व गुरु <strong>अच्छन महाराज</strong> से मिली शिक्षा और उनकी अनवरत कला-साधना को प्रस्तुत करता है।</p>
        <ul>
          <li><strong>कथक नृत्य</strong> की भारतीय परंपरा, बोल, घुँघरू और भाव-भंगिमा को समझना।</li>
          <li>साक्षात्कार विधा की प्रश्न-उत्तर शैली और आत्मकथात्मक संवेदनशीलता को पहचानना।</li>
          <li>अर्पण, समर्पण और कठिन रियाज़ (अभ्यास) का महत्व जानना।</li>
        </ul>

        <h2>2. बिरजू महाराज के जीवन के मुख्य पहलू</h2>
        <table>
          <thead>
            <tr>
              <th>बिंदु</th>
              <th>विवरण</th>
              <th>विद्यार्थियों के लिए सीख</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">घराना एवं गुरु</span></td>
              <td>लखनऊ का कालका-बिंदादीन घराना; पिता अच्छन महाराज प्रथम गुरु</td>
              <td>गुरु और माता-पिता के प्रति सम्मान</td>
            </tr>
            <tr>
              <td><span class="note-formula">बाल्यावस्था का रियाज़</span></td>
              <td>बचपन से ही तबले, घुँघरू और ताल की ध्वनि में रचे-बसे; 9 वर्ष की आयु में पिता का निधन</td>
              <td>विपरीत परिस्थितियों में भी लक्ष्य न छोड़ना</td>
            </tr>
            <tr>
              <td><span class="note-formula">कथक में नवाचार</span></td>
              <td>प्रकृति की चाल, हवा, नदी और लोकजीवन के भावों को नृत्य में उतारा</td>
              <td>कला केवल नकल नहीं, जीवंत निरीक्षण है</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कथक क्या है?</span>
          <p><strong>"कथक"</strong> शब्द <em>'कथा'</em> से बना है—अर्थात् <em>"कथा कहे सो कथक कहावे"</em>। इसमें पैरों की तेज़ थिरकन (तत्काल/तत्कारी), चक्कर, हाथों की मुद्राएँ और चेहरे के सूक्ष्म भावों (अभिनय) द्वारा कहानी कही जाती है।</p>
        </div>

        <h2>3. कला एवं व्याकरण शब्दावली</h2>
        <ul>
          <li><strong>रियाज़ / साधना:</strong> किसी कला में निपुणता के लिए किया गया नियमित अभ्यास।</li>
          <li><strong>लय और ताल:</strong> संगीत व नृत्य में समय और गति का संतुलित क्रम।</li>
          <li><strong>उपसर्ग-प्रत्यय:</strong> <span class="note-formula">साक्षात् + कार = साक्षात्कार</span>, <span class="note-formula">नृत्य + कार = नृत्यकार</span>।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — कठिन समय में संघर्ष</span>
          <p><strong>प्रश्न:</strong> पिता की मृत्यु के बाद बिरजू महाराज ने अपनी कला साधना कैसे जारी रखी?</p>
          <p><strong>उत्तर:</strong> मात्र नौ वर्ष की आयु में पिता अच्छन महाराज के निधन के बाद उन्होंने अपने चाचा शंभू महाराज व लच्छू महाराज से शिक्षा ली और कठोर आर्थिक संघर्ष के बावजूद दिन-रात रियाज़ कर कथक को विश्व स्तर तक पहुँचाया।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — प्रकृति और नृत्य का संबंध</span>
          <p><strong>प्रश्न:</strong> बिरजू महाराज के अनुसार नृत्य केवल पैरों का व्यायाम क्यों नहीं है?</p>
          <p><strong>उत्तर:</strong> उनके अनुसार सच्चा नृत्य आँखों, मन और प्रकृति से जुड़ता है—जैसे हिरन की छलाँग, पानी की लहर या माँ का वात्सल्य भाव, इन सबको जीवंत रूप देना ही कला है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (प्रश्नवाचक वाक्य निर्माण)</span>
          <p><strong>प्रश्न:</strong> साक्षात्कार लेने के लिए कथक से जुड़ा एक सार्थक प्रश्न बनाइए।</p>
          <p><strong>हल:</strong> <span class="note-formula">कथक नृत्य में लय और भाव के बीच संतुलन बनाने के लिए आप प्रतिदिन कितने घंटे रियाज़ करते हैं?</span></p>
        </div>

        <h2>5. स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>बिरजू महाराज को भारत सरकार ने <strong>पद्म विभूषण</strong> (1986) से सम्मानित किया और वे <strong>लखनऊ घराने</strong> के गौरव थे।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "पंडित बिरजू महाराज भारत के किस प्रसिद्ध शास्त्रीय नृत्य से जुड़े थे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भरतनाट्यम" },
            { id: "b", text: "कथकली" },
            { id: "c", text: "कथक" },
            { id: "d", text: "मणिपुरी" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "पंडित बिरजू महाराज लखनऊ घराने के विश्वप्रसिद्ध कथक सम्राट थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "किसी प्रसिद्ध व्यक्ति से प्रश्न पूछकर उनके अनुभव और विचार जानने वाली गद्य विधा क्या कहलाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एकांकी" },
            { id: "b", text: "साक्षात्कार" },
            { id: "c", text: "कविता" },
            { id: "d", text: "डायरी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "साक्षात्कार (Interview) में प्रश्नकर्ता और अतिथि के बीच संवाद द्वारा विचार व जीवन-अनुभव सामने लाए जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बिरजू महाराज के प्रथम गुरु उनके पिता अच्छन महाराज थे।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। उन्होंने बचपन में कथक की प्रारंभिक तालीम अपने पिता अच्छन महाराज से ही प्राप्त की।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बिरजू महाराज के साक्षात्कार से हमें कौन-सी बातें सीखने को मिलती हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कला में निपुणता के लिए निरंतर अभ्यास (रियाज़) आवश्यक है" },
            { id: "b", text: "कथक में पैरों के साथ चेहरे के भाव और प्रकृति का निरीक्षण भी जरूरी है" },
            { id: "c", text: "गुरु के प्रति श्रद्धा और अनुशासन सफलता की नींव हैं" },
            { id: "d", text: "कठिनाई आने पर अपनी कला को तुरंत छोड़ देना चाहिए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "रियाज़ (a), भाव-अभिनय (b), और गुरु-श्रद्धा (c) पाठ के मुख्य मूल्य हैं; वे कठिनाइयों में भी नहीं रुके (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'कथक' नृत्य का नाम किस शब्द से बना है और इसकी पारंपरिक पहचान क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'कथा' शब्द से—'कथा कहे सो कथक कहावे', जिसमें पैरों की थिरकन, चक्कर, मुद्राओं व भाव-भंगिमा से कहानी कही जाती है" },
            { id: "b", text: "'कठिन' शब्द से—जिसमें केवल बिना संगीत के दौड़ लगाई जाती है" },
            { id: "c", text: "'कनक' शब्द से—जो केवल सोने के महलों में होता है" },
            { id: "d", text: "'कागज' शब्द से—जो चित्रकला की एक शैली है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कथक नृत्य में घुँघरू बंधे पैरों की लयबद्ध तत्काल (थिरकन), चक्कर, हस्त मुद्राएँ और चेहरे के सूक्ष्म अभिनय से कथा जीवंत होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "साक्षात्कार पाठ की शब्दावली में आए 'साक्षात्कार' और 'नृत्यकार' शब्दों की सही संधि/संरचना पहचानिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "साक्ष + कार तथा नृत + आकार" },
            { id: "b", text: "स + आकार तथा नृत्य + आर" },
            { id: "c", text: "साक्षात् + कार तथा नृत्य + कार" },
            { id: "d", text: "साक्षा + त्कार तथा नृत्यक + र" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'साक्षात् + कार' से साक्षात्कार (आमने-सामने भेंटवार्ता) और 'नृत्य + कार' से नृत्यकार (नृत्य करने वाला कलाकार) शब्द बनते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "मात्र नौ वर्ष की आयु में पिता अच्छन महाराज के निधन और कठिन आर्थिक संकट के बाद पंडित बिरजू महाराज ने अपनी कला-साधना कैसे जारी रखी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उन्होंने अपने चाचा शंभू महाराज और लच्छू महाराज से शिक्षा प्राप्त की तथा दिन-रात कठोर रियाज़ करके कथक को विश्व स्तर तक पहुँचाया" },
            { id: "b", text: "उन्होंने नृत्य छोड़कर विदेश में व्यापार शुरू कर दिया" },
            { id: "c", text: "वे बिना किसी गुरु के केवल पुस्तकें पढ़कर नृत्य करने लगे" },
            { id: "d", text: "उन्होंने दस वर्षों तक मंच पर जाना पूरी तरह बंद कर दिया" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "विपरीत परिस्थितियों में भी उन्होंने हार नहीं मानी; पारिवारिक गुरुओं के मार्गदर्शन और अनवरत अभ्यास से कथक सम्राट बने।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "पंडित बिरजू महाराज के अनुसार सच्चा कथक केवल पैरों का व्यायाम नहीं, बल्कि आँखों, मन तथा प्रकृति की गति (हिरन की छलाँग, पानी की लहर) के जीवंत निरीक्षण से जुड़ता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। उनके अनुसार कला केवल यांत्रिक नकल नहीं बल्कि प्रकृति व मानवीय संवेदनाओं की सजीव अभिव्यक्ति है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पंडित बिरजू महाराज से संबंधित कौन-कौन से तथ्य सत्य हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वे लखनऊ के प्रसिद्ध कालका-बिंदादीन घराने से संबंधित थे" },
            { id: "b", text: "भारत सरकार ने उन्हें 1986 में पद्म विभूषण सम्मान प्रदान किया" },
            { id: "c", text: "किसी कला में निपुणता हेतु किए जाने वाले नियमित अभ्यास को 'रियाज़' कहते हैं" },
            { id: "d", text: "उन्होंने नृत्य में चेहरे के भाव और प्रकृति के निरीक्षण को व्यर्थ बताया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "लखनऊ घराना (a), पद्म विभूषण 1986 (b), और रियाज़ की परिभाषा (c) पाठ के प्रमाणित तथ्य हैं; वे भाव और प्रकृति को कला की आत्मा मानते थे (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "चिड़िया",
      description:
        "स्वतंत्रता, संतोष और प्रकृति के साथ आत्मीय जीवन जीने की प्रेरणा देने वाली संवेदनशील कविता।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं उद्देश्य</h2>
        <p><strong>"चिड़िया"</strong> कविता एक नन्ही चिड़िया के माध्यम से <strong>आज़ादी के सुख, संतोष और श्रमशील जीवन</strong> का सुंदर संदेश देती है। छोटी-सी चिड़िया को न सोने के पिंजरे की चाह है और न ही महलों की; वह खुले आकाश में उड़कर, अपनी चोंच से तिनके चुनकर घोंसला बनाती है और मीठे गीत गाती है।</p>
        <ul>
          <li>स्वतंत्रता और स्वावलंबन (Self-reliance) का महत्व समझना।</li>
          <li>प्रकृति में छोटे-छोटे जीवों की निडरता व संतोषी प्रवृत्ति से प्रेरणा लेना।</li>
          <li>विशेषण और क्रिया शब्दों का काव्य में प्रयोग देखना।</li>
        </ul>

        <h2>2. चिड़िया का संदेश व विशेषताएँ</h2>
        <table>
          <thead>
            <tr>
              <th>चिड़िया का गुण</th>
              <th>कविता में अभिव्यक्ति</th>
              <th>मानवीय सीख</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">स्वतंत्रता प्रिय</span></td>
              <td>पिंजरे में कैद होकर सोना खाने से इनकार</td>
              <td>आज़ादी किसी भी सुख-सुविधा से बढ़कर है</td>
            </tr>
            <tr>
              <td><span class="note-formula">परिश्रमी</span></td>
              <td>स्वयं तिनका-तिनका चुनकर नीड़ (घोंसला) बुनना</td>
              <td>मेहनत से बनाया घर ही सच्चा सुख देता है</td>
            </tr>
            <tr>
              <td><span class="note-formula">संतोषी व निर्भीक</span></td>
              <td>जितना दाना मिल जाए उसमें प्रसन्न रहना, ऊँची उड़ान</td>
              <td>लोभ त्यागकर आत्मविश्वास से आगे बढ़ना</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कविता का सार</span>
          <p>चाहे कितनी ही सुविधाएँ क्यों न मिलें, बंधन कभी सुख नहीं दे सकता। खुले गगन में अपने पंखों के बल पर उड़ना ही सच्चा जीवन है।</p>
        </div>

        <h2>3. शब्दार्थ एवं व्याकरण</h2>
        <ul>
          <li><strong>नीड़:</strong> घोंसला। <strong>गगन / नभ:</strong> आकाश। <strong>विहग / खग:</strong> पक्षी। <strong>कनक:</strong> सोना।</li>
          <li><strong>विशेषण:</strong> <em>नन्ही</em> चिड़िया, <em>खुला</em> आकाश, <em>मीठा</em> गीत।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — आज़ादी बनाम सुख-सुविधा</span>
          <p><strong>प्रश्न:</strong> चिड़िया सोने के पिंजरे की जगह खुला आसमान क्यों पसंद करती है?</p>
          <p><strong>उत्तर:</strong> क्योंकि पिंजरा कितना भी कीमती क्यों न हो, वह स्वतंत्रता छीन लेता है। खुले आकाश में उड़ने, नदियों का बहता जल पीने और स्वतंत्र गीत गाने का आनंद गुलामी में नहीं मिल सकता।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — आत्मनिर्भरता की सीख</span>
          <p><strong>प्रश्न:</strong> चिड़िया के घोंसला बनाने से विद्यार्थियों को क्या प्रेरणा मिलती है?</p>
          <p><strong>उत्तर:</strong> बड़े से बड़ा लक्ष्य भी छोटे-छोटे निरंतर प्रयासों से पूरा होता है, जैसे चिड़िया एक-एक तिनका जोड़कर मजबूत घोंसला बना लेती है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (पर्यायवाची एवं विलोम)</span>
          <p><strong>प्रश्न:</strong> <em>'पक्षी'</em> के दो पर्यायवाची तथा <em>'स्वतंत्रता'</em> का विलोम लिखिए।</p>
          <p><strong>हल:</strong> पक्षी = <span class="note-formula">खग, विहग, पंछी</span>; स्वतंत्रता का विलोम = <span class="note-formula">परतंत्रता / गुलामी</span>।</p>
        </div>

        <h2>5. स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>नीड़</strong> का अर्थ घोंसला होता है जबकि <strong>नीर</strong> का अर्थ पानी—दोनों शब्दों का अंतर याद रखें!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'चिड़िया' कविता में नन्ही चिड़िया को सबसे अधिक क्या प्रिय है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सोने का पिंजरा" },
            { id: "b", text: "खुले आकाश में स्वतंत्र उड़ान और प्रकृति का सानिध्य" },
            { id: "c", text: "शहर का शोर" },
            { id: "d", text: "बंद कमरे में आराम" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "चिड़िया के लिए स्वतंत्रता और खुले आकाश में उड़ने का आनंद हर भौतिक सुविधा से बढ़कर है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शब्द-युग्म 'नीड़' और 'नीर' के सही अर्थ क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पानी और घोंसला" },
            { id: "b", text: "घोंसला और पानी" },
            { id: "c", text: "आकाश और हवा" },
            { id: "d", text: "पत्ता और फल" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'नीड़' का अर्थ घोंसला (nest) और 'नीर' का अर्थ जल/पानी होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कविता के अनुसार चिड़िया दूसरों के बनाए घोंसलों पर अधिकार कर लेती है और स्वयं परिश्रम नहीं करती।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। चिड़िया स्वयं एक-एक तिनका चुनकर परिश्रम से अपना घोंसला बनाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चिड़िया के जीवन से मिलने वाली प्रमुख प्रेरणाएँ चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "स्वतंत्रता किसी भी बंधन या सोने के पिंजरे से श्रेष्ठ है" },
            { id: "b", text: "छोटे-छोटे प्रयासों से बड़ा कार्य पूरा होता है" },
            { id: "c", text: "सीमित साधनों में संतोष और प्रसन्नता रखना" },
            { id: "d", text: "आलस्य में पड़कर उड़ान भूल जाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "आज़ादी (a), निरंतर परिश्रम (b), और संतोष (c) चिड़िया के आदर्श गुण हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'चिड़िया' कविता में नन्ही चिड़िया सोने के महलों और पिंजरे की सुविधाओं को क्यों ठुकरा देती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि पिंजरे में धूप बहुत तेज लगती है" },
            { id: "b", text: "क्योंकि सोने का पिंजरा उसकी स्वतंत्रता छीन लेता है; खुले आकाश में उड़ने और बहता जल पीने का सुख बंधन में नहीं मिल सकता" },
            { id: "c", text: "क्योंकि उसे उड़ना बिल्कुल पसंद नहीं है" },
            { id: "d", text: "क्योंकि वह केवल शहर की इमारतों में रहना चाहती है" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कविता का केंद्रीय भाव है कि बंधन चाहे सोने का ही क्यों न हो, स्वाधीन जीवन और खुले गगन की उड़ान से बढ़कर कोई सुख नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चिड़िया द्वारा अपनी चोंच से एक-एक तिनका चुनकर स्वयं घोंसला (नीड़) बुनने से विद्यार्थियों को किस नैतिक गुण की शिक्षा मिलती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल दूसरों पर निर्भर रहने की" },
            { id: "b", text: "अधिक से अधिक वस्तुएँ इकट्ठी करके लोभ करने की" },
            { id: "c", text: "स्वावलंबन (आत्मनिर्भरता) और छोटे-छोटे निरंतर प्रयासों से बड़ा कार्य सिद्ध करने की" },
            { id: "d", text: "कठिन काम से तुरंत दूर भागने की" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "तिनका-तिनका जोड़कर घोंसला बनाना सिखाता है कि निरंतर परिश्रम और आत्मनिर्भरता से बड़े लक्ष्य भी पूरे होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'स्वतंत्रता' का सही विलोम और 'पक्षी' के शुद्ध पर्यायवाची शब्दों वाला विकल्प चुनिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विलोम: परतंत्रता / गुलामी; पक्षी के पर्यायवाची: खग, विहग, पंछी" },
            { id: "b", text: "विलोम: निर्भीकता; पक्षी के पर्यायवाची: जलज, नीड़" },
            { id: "c", text: "विलोम: स्वावलंबन; पक्षी के पर्यायवाची: कनक, गगन" },
            { id: "d", text: "विलोम: आज़ादी; पक्षी के पर्यायवाची: दादुर, भँवरा" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'स्वतंत्रता' का विलोम 'परतंत्रता' (या गुलामी) है तथा 'पक्षी' के मानक पर्यायवाची खग, विहग व पंछी हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'चिड़िया' कविता की शब्दावली में 'कनक' शब्द का अर्थ 'लोहा' और 'गगन' शब्द का अर्थ 'तालाब' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। 'कनक' का अर्थ सोना (स्वर्ण) होता है तथा 'गगन' और 'नभ' आकाश के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'चिड़िया' कविता तथा इसके भाषा सौंदर्य के संदर्भ में सही कथन चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'नन्ही चिड़िया', 'खुला आकाश', और 'मीठा गीत' सुंदर विशेषण-विशेष्य प्रयोग हैं" },
            { id: "b", text: "जितना दाना मिल जाए उसमें संतुष्ट रहना चिड़िया की संतोषी प्रकृति दर्शाता है" },
            { id: "c", text: "स्वयं के परिश्रम से निर्मित घर ही सच्ची प्रसन्नता देता है" },
            { id: "d", text: "चिड़िया ने सोने के पिंजरे में कैद रहना ही अपने जीवन का लक्ष्य माना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "विशेषण-विशेष्य प्रयोग (a), संतोषी स्वभाव (b), और परिश्रम का महत्व (c) कविता के प्रमुख बिंदु हैं; चिड़िया बंधन को अस्वीकार करती है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "मीरा के पद",
      description:
        "भक्तिकाल की महान कवयित्री मीराबाई के पद — कृष्ण-भक्ति, 'राम रतन धन' रूपी आध्यात्मिक संपत्ति और त्याग की भावना।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवयित्री</h2>
        <p>भक्तिकाल की सगुण कृष्ण-भक्ति शाखा की अमर कवयित्री <strong>मीराबाई</strong> के पद प्रेम, समर्पण और आध्यात्मिक आनंद से ओतप्रोत हैं। अपने प्रसिद्ध पद <em>"पायो जी मैंने राम रतन धन पायो"</em> में मीरा कहती हैं कि उनके सद्गुरु ने उन्हें <strong>नाम-रूपी अनमोल रत्न</strong> दिया है, जिसे न कोई चोर चुरा सकता है, न ही वह खर्च करने से घटता है—बल्कि दिन-प्रतिदिन सवाया बढ़ता है।</p>
        <ul>
          <li>मीरा के पदों की भाषा (राजस्थानी, ब्रज एवं गुजराती मिश्रित) की मधुरता समझना।</li>
          <li>भौतिक धन और <strong>आध्यात्मिक धन (सद्गुण व भक्ति)</strong> का अंतर जानना।</li>
          <li>रूपक, अनुप्रास अलंकार तथा शब्द-रूपों को पहचानना।</li>
        </ul>

        <h2>2. पद का भावार्थ एवं प्रमुख प्रतीक</h2>
        <table>
          <thead>
            <tr>
              <th>पद का अंश</th>
              <th>शाब्दिक / प्रतीकात्मक अर्थ</th>
              <th>विशेष भाव</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">राम रतन धन</span></td>
              <td>ईश्वर की भक्ति और नाम-स्मरण रूपी अमूल्य रत्न</td>
              <td>रूपक अलंकार (नाम को ही रत्न धन माना)</td>
            </tr>
            <tr>
              <td><span class="note-formula">खरच न खूटै, चोर न लूटै</span></td>
              <td>बाँटने से घटता नहीं, न कोई चुरा सकता है</td>
              <td>ज्ञान व सद्गुण की तरह भक्ति बाँटने पर बढ़ती है</td>
            </tr>
            <tr>
              <td><span class="note-formula">सत की नाव, खेवटिया सतगुरु</span></td>
              <td>सत्य की नौका और उसे पार लगाने वाले सद्गुरु मल्लाह</td>
              <td>भवसागर से पार उतरने का विश्वास</td>
            </tr>
            <tr>
              <td><span class="note-formula">गिरिधर नागर</span></td>
              <td>गोवर्धन पर्वत उठाने वाले चतुर श्रीकृष्ण</td>
              <td>ईश्वर के प्रति अनन्य निष्ठा</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">ज्ञान और भक्ति की अनूठी विशेषता</span>
          <p>सांसारिक सोना-चाँदी खर्च करने से कम हो जाता है और चोरों का डर बना रहता है, किंतु गुरु से प्राप्त भक्ति, विद्या और सद्गुण रूपी धन जितना बाँटा जाए उतना ही <strong>"सवायो"</strong> (अधिक) बढ़ता है।</p>
        </div>

        <h2>3. कठिन शब्दार्थ एवं मानक हिंदी रूप</h2>
        <ul>
          <li><strong>पायो:</strong> प्राप्त किया। <strong>अमोलक:</strong> अमूल्य। <strong>खूटै:</strong> समाप्त हो।</li>
          <li><strong>सवायो:</strong> सवा गुना होकर (अधिक बढ़कर)। <strong>खेवटिया:</strong> नाविक, मल्लाह। <strong>भवसागर:</strong> संसार रूपी सागर।</li>
        </ul>

        <h2>4. हल किए गए प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — अमूल्य धन की विशेषताएँ</span>
          <p><strong>प्रश्न:</strong> मीराबाई को कौन-सा धन मिला है और वह सांसारिक धन से किस प्रकार भिन्न है?</p>
          <p><strong>उत्तर:</strong> मीराबाई को सद्गुरु की कृपा से <em>'राम रतन धन'</em> (ईश्वर की भक्ति) मिला है। सांसारिक धन खर्च होने पर घटता है और चोरों से असुरक्षित रहता है, जबकि भक्ति रूपी धन खर्च करने पर भी कम नहीं होता और प्रतिदिन सवा गुना बढ़ता रहता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — सद्गुरु का स्थान</span>
          <p><strong>प्रश्न:</strong> पद में मीराबाई ने अपने गुरु को 'खेवटिया' क्यों कहा है?</p>
          <p><strong>उत्तर:</strong> जैसे मल्लाह (खेवटिया) नाव को कठिन नदी के पार पहुँचाता है, वैसे ही सद्गुरु सत्य के मार्ग रूपी नाव चलाकर शिष्य को जीवन के दुख-मोह रूपी भवसागर से पार उतारते हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्याकरण (अलंकार पहचान)</span>
          <p><strong>प्रश्न:</strong> <em>"राम रतन धन"</em> और <em>"सत की नाव"</em> में कौन-सा अलंकार है?</p>
          <p><strong>हल:</strong> दोनों में <strong>रूपक अलंकार</strong> है क्योंकि उपमेय (राम नाम / सत्य) पर उपमान (रत्न धन / नाव) का अभेद आरोप किया गया है।</p>
        </div>

        <h2>5. स्मरणीय बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>मीराबाई के आराध्य <strong>श्रीकृष्ण (गिरिधर नागर)</strong> थे और उनके गुरु <strong>संत रैदास</strong> माने जाते हैं।</li>
            <li>ब्रज/राजस्थानी शब्दों (पायो, खूटै, सवायो) के खड़ीबोली अर्थ अवश्य लिखें।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "मीरा के पद — भक्ति काव्य व अलंकार पुनरावृत्ति",
          description: "शब्दार्थ, रूपक अलंकार उदाहरण और परीक्षा उत्तर लेखन बिंदु।",
          htmlContent: `
            <h2>मुख्य पुनरावृत्ति बिंदु</h2>
            <ul>
              <li><strong>प्रमुख पद:</strong> "पायो जी मैंने राम रतन धन पायो"</li>
              <li><strong>प्रमुख अलंकार:</strong> रूपक (राम-रतन, सत की नाव, भवसागर) एवं अनुप्रास (राम रतन, दिन-दिन, खरच न खूटै)।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'पायो जी मैंने राम रतन धन पायो' पद में मीराबाई को यह अमूल्य वस्तु किसने दी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेवाड़ के राजा ने" },
            { id: "b", text: "उनके सद्गुरु ने" },
            { id: "c", text: "एक व्यापारी ने" },
            { id: "d", text: "सैनिकों ने" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "मीरा स्पष्ट लिखती हैं: 'वस्तु अमोलक दी मेरे सतगुरू, किरपा कर अपनायो।' यह अनमोल भक्ति धन उन्हें सद्गुरु की कृपा से मिला।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सत की नाव खेवटिया सतगुरु' में प्रयुक्त प्रमुख अलंकार कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रूपक अलंकार" },
            { id: "b", text: "अतिशयोक्ति अलंकार" },
            { id: "c", text: "यमक अलंकार" },
            { id: "d", text: "उपमा अलंकार" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "सत्य को ही नाव और सद्गुरु को ही खेवटिया (मल्लाह) मान लेने के कारण यहाँ रूपक अलंकार है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "मीरा के अनुसार 'राम रतन धन' खर्च करने से धीरे-धीरे समाप्त हो जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। मीरा कहती हैं—'खरच न खूटै, चोर न लूटै, दिन-दिन बढ़त सवायो।' अर्थात् यह घटता नहीं बल्कि सवा गुना बढ़ता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मीराबाई के पदों के बारे में कौन-कौन से कथन सत्य हैं? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मीरा के आराध्य गिरिधर नागर श्रीकृष्ण हैं" },
            { id: "b", text: "पदों में राजस्थानी और ब्रजभाषा की सुंदर झलक मिलती है" },
            { id: "c", text: "मीरा ने भौतिक धन की अपेक्षा भक्ति व सत्य को श्रेष्ठ बताया है" },
            { id: "d", text: "मीरा ने गुरु के महत्व को अस्वीकार किया है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) सही हैं; मीरा ने सद्गुरु को भवसागर पार कराने वाला खेवटिया मानकर गुरु की महिमा गाई है (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "मीराबाई के पद में प्रयुक्त ब्रज/राजस्थानी शब्दों 'अमोलक', 'खूटै', और 'सवायो' के सही खड़ीबोली अर्थ क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सस्ता, बढ़ना, और समाप्त" },
            { id: "b", text: "अमूल्य (जिसका मोल न आंका जा सके), समाप्त हो, और सवा गुना बढ़कर" },
            { id: "c", text: "चोरी, नाव, और सागर" },
            { id: "d", text: "पुराना, टूटना, और आधा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "मीरा गाती हैं कि सद्गुरु द्वारा दी गई 'अमोलक' (अमूल्य) भक्ति रूपी वस्तु खर्च करने पर कभी 'खूटै' (समाप्त) नहीं होती, बल्कि दिन-दिन 'सवायो' (सवा गुना) बढ़ती जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "\"सत की नाव खेवटिया सतगुरु, भवसागर तरि आयो\" पंक्ति में मीराबाई ने अपने सद्गुरु को 'खेवटिया' क्यों कहा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि वे राजा के महल में खजांची थे" },
            { id: "b", text: "क्योंकि वे सोने-चाँदी के व्यापारी थे" },
            { id: "c", text: "क्योंकि जैसे मल्लाह (खेवटिया) नाव को कठिन नदी के पार पहुँचाता है, वैसे ही सद्गुरु सत्य रूपी नाव से शिष्य को दुख-मोह रूपी भवसागर पार कराते हैं" },
            { id: "d", text: "क्योंकि वे केवल समुद्र के तट पर रहते थे" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "भारतीय भक्ति परंपरा में सद्गुरु को ऐसा मार्गदर्शक नाविक (खेवटिया) माना गया है जो सत्य के सहारे जीवन रूपी संसार-सागर से पार लगाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथन (A): मीराबाई भक्ति रूपी 'राम रतन धन' को सांसारिक सोने-चाँदी से कहीं अधिक श्रेष्ठ मानती हैं। कारण (R): सांसारिक धन खर्च होने पर घटता है और चोरों से असुरक्षित रहता है, जबकि भक्ति व सद्गुण रूपी धन बाँटने पर भी कम नहीं होता बल्कि दिन-प्रतिदिन सवाया बढ़ता है।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कथन (A) और कारण (R) दोनों सही हैं, तथा (R), (A) की सही व्याख्या करता है" },
            { id: "b", text: "कथन (A) और कारण (R) दोनों सही हैं, परंतु (R), (A) की सही व्याख्या नहीं करता" },
            { id: "c", text: "कथन (A) सही है, परंतु कारण (R) गलत है" },
            { id: "d", text: "कथन (A) गलत है, परंतु कारण (R) सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "भौतिक संपत्ति और आध्यात्मिक/ज्ञान संपत्ति के बीच यही अविनाशी अंतर 'पायो जी मैंने राम रतन धन पायो' पद का मूल मर्म है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "भक्तिकाल की सगुण कृष्ण-भक्ति शाखा की कवयित्री मीराबाई के आराध्य 'गिरिधर नागर' श्रीकृष्ण थे और उनके गुरु संत रैदास माने जाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। मीरा ने गोवर्धन पर्वत धारण करने वाले चतुर श्रीकृष्ण (गिरिधर नागर) की अनन्य भक्ति की और संत रैदास से आध्यात्मिक मार्गदर्शन प्राप्त किया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अलंकार और भाषा-सौंदर्य की दृष्टि से मीराबाई के पदों के बारे में सही कथन चुनिए: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'राम रतन धन', 'सत की नाव', और 'भवसागर' में रूपक अलंकार का सुंदर प्रयोग हुआ है" },
            { id: "b", text: "'राम रतन', 'दिन-दिन', और 'खरच न खूटै' में वर्णों की आवृत्ति से अनुप्रास अलंकार की छटा दिखती है" },
            { id: "c", text: "'पायो' का खड़ीबोली रूप 'प्राप्त किया' तथा 'भवसागर' का अर्थ 'संसार रूपी सागर' है" },
            { id: "d", text: "मीराबाई ने अपने पदों में कहा है कि भक्ति से मनुष्य का चरित्र नष्ट हो जाता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "रूपक अलंकार (a), अनुप्रास अलंकार (b), और शब्दार्थ (c) पूर्णतः सही हैं; मीरा के लिए भक्ति परम आनंद और सद्गुण का स्रोत है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
