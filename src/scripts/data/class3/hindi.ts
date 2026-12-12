import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS3_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "वीणा (Veena — NCERT Class 3) — कविता, कहानी, पत्र-लेखन, लोकपर्व और व्याकरण (संज्ञा, सर्वनाम, विशेषण, क्रिया, विलोम, वचन, लिंग) का संपूर्ण अध्ययन।",
  books: [
    {
      title: "Class 3 Veena Hindi — Complete Vocabulary & Vyakaran Study Guide",
      author: "EduPulse Hindi Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Hindi",
      description:
        "Downloadable study companion summarizing all 11 chapters of NCERT Class 3 Veena, key Hindi grammar concepts (Sangya, Sarvanam, Visheshan, Kriya, Vilom, Vachan), and letter-writing format.",
      fileName: "class3-veena-hindi-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Kavita & Kahani Highlights (Ch. 1 - 6)",
          lines: [
            "1. Seekho (Poem): Learning good values from nature - flowers (smile), trees (shade/humility), rivers (keep moving).",
            "2. Cheenti (Poem): Hard work, unity, and persistence shown by tiny ants carrying food together.",
            "3. Kitne Pair? (Information/Quiz): Counting legs of animals - bird (2), cow/dog (4), ant/bee (6), spider (8), snake (0).",
            "4. Baya Hamari Chidiya Rani! (Poem by Mahadevi Verma): Weaver bird's hanging nest and caring nature.",
            "5. Aam Ka Ped (Story/Nature): Parts of a mango tree, seasons of blossom (baur) and ripe fruits.",
            "6. Birbal Ki Khichdi (Folk Tale): Akbar and Birbal's wit proving heat from far away cannot cook khichdi.",
          ],
        },
        {
          heading: "Part II: Patra, Lok-Katha & Parv (Ch. 7 - 11)",
          lines: [
            "7. Mitra Ko Patra (Letter): Personal letter format - place, date, greeting (Priya Mitra), body, and closing.",
            "8. Chatur Geedad (Story): Presence of mind saves a clever jackal from danger.",
            "9. Prakriti Parv - Phooldei (Essay): Spring folk festival of Uttarakhand where children offer fresh flowers at doorsteps.",
            "10. Rassakashi (Poem/Sports): Tug-of-war game teaching teamwork, strength, and balance.",
            "11. Ek Jadui Pitara (Riddles/Story): Fun riddles and imaginative treasures developing thinking skills.",
          ],
        },
        {
          heading: "Core Class 3 Hindi Vyakaran (Grammar Rules)",
          lines: [
            "Sangya (Noun): Naming words - vyakti (Birbal), vastu (pitara), sthan (bagicha), bhav (mehnat).",
            "Sarvanam (Pronoun): Words used in place of Sangya - main, tum, wah, ham, usne.",
            "Visheshan (Adjective): Describing words - meetha aam, chatur geedad, hari patti.",
            "Kriya (Verb): Action words - udna, chalna, pakana, likhna, khelna.",
            "Vachan (Number): Ek-vachan -> Bahu-vachan (chidiya -> chidiyan, patta -> patte, ladka -> ladke).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 3 Hindi — Veena Unit I Exam (अध्याय 1–6)",
      description:
        "सीखो, चींटी, कितने पैर?, बया हमारी चिड़िया रानी!, आम का पेड़ और बीरबल की खिचड़ी पर आधारित अभ्यास परीक्षा।",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "सीखो",
        "चींटी",
        "कितने पैर?",
        "बया हमारी चिड़िया रानी!",
        "आम का पेड़",
        "बीरबल की खिचड़ी",
      ],
    },
    {
      title: "Class 3 Hindi — Veena Unit II Exam (अध्याय 7–11)",
      description:
        "मित्र को पत्र, चतुर गीदड़, प्रकृति पर्व – फूलदेई, रस्साकशी और एक जादुई पिटारा पर आधारित अभ्यास परीक्षा।",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "मित्र को पत्र",
        "चतुर गीदड़",
        "प्रकृति पर्व – फूलदेई",
        "रस्साकशी",
        "एक जादुई पिटारा",
      ],
    },
  ],
  chapters: [
    {
      title: "सीखो",
      description:
        "अध्याय 1 — प्रकृति के विभिन्न तत्वों (फूल, भौंरे, पेड़, सूरज, नदी) से अच्छे गुण सीखने की प्रेरणादायक कविता।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘सीखो’</strong> कविता हमें सिखाती है कि हमारे चारों ओर फैली प्रकृति एक महान शिक्षक है। फूल, पेड़, सूरज, हवा, नदी और पृथ्वी—हर कोई हमें बिना किसी स्वार्थ के कोई न कोई उत्तम गुण सिखाता है।</p>
        <ul>
          <li>प्रकृति के तत्वों से मिलने वाली जीवन-सीख को समझना।</li>
          <li>तुकांत (लय वाले) शब्द तथा <strong>विलोम शब्द</strong> पहचानना।</li>
          <li>कविता को शुद्ध उच्चारण और लय के साथ पढ़ना।</li>
        </ul>

        <h2>2. कविता का मुख्य भावार्थ</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रकृति से सीख</span>
          <p>फूलों से सदा हँसना, भौंरों से गुनगुनाना, झुकी हुई डालियों से विनम्र रहना, सूरज की किरणों से जग को रोशन करना और नदी की धारा से निरंतर आगे बढ़ना सीखना चाहिए।</p>
        </div>

        <h2>3. शब्दार्थ एवं सीख तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>प्रकृति का तत्व</th>
              <th>शब्दार्थ / अर्थ</th>
              <th>हमें क्या सीख मिलती है?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">फूल</span></td>
              <td>पुष्प, कुसुम</td>
              <td>सदा हँसते और मुस्कुराते रहना</td>
            </tr>
            <tr>
              <td><span class="note-formula">तरु की झुकी डालियाँ</span></td>
              <td>पेड़ की विनम्र शाखाएँ</td>
              <td>बड़प्पन होने पर भी शीश झुकाना (विनम्रता)</td>
            </tr>
            <tr>
              <td><span class="note-formula">भौंरे</span></td>
              <td>फूलों पर गुंजन करने वाले कीट</td>
              <td>मधुर गीत गाना और प्रसन्न रहना</td>
            </tr>
            <tr>
              <td><span class="note-formula">जलधारा (नदी)</span></td>
              <td>बहता हुआ पानी</td>
              <td>बाधाओं के बाद भी आगे बढ़ते रहना</td>
            </tr>
            <tr>
              <td><span class="note-formula">पृथ्वी</span></td>
              <td>धरती, भूमि</td>
              <td>सच्ची सेवा और सहनशीलता</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — विलोम (उल्टे अर्थ वाले) शब्द</span>
          <p><strong>प्रश्न:</strong> निम्नलिखित शब्दों के विलोम लिखिए: <em>हँसना, जीवन, आगे, उजाला</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">हँसना &harr; रोना</span>, <span class="note-formula">जीवन &harr; मृत्यु</span>, <span class="note-formula">आगे &harr; पीछे</span>, <span class="note-formula">उजाला &harr; अँधेरा</span>।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — पर्यायवाची (समान अर्थ वाले) शब्द</span>
          <p><strong>प्रश्न:</strong> ‘फूल’ और ‘सूरज’ के दो-दो समानार्थी शब्द लिखिए।</p>
          <p><strong>उत्तर:</strong> <strong>फूल:</strong> पुष्प, सुमन। <strong>सूरज:</strong> सूर्य, दिनकर।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — बोध प्रश्न</span>
          <p><strong>प्रश्न:</strong> धुएँ से हमें क्या सीख मिलती है और क्यों?</p>
          <p><strong>उत्तर:</strong> धुआँ हमेशा ऊपर की ओर उठता है, जो हमें जीवन में ऊँचाइयों की ओर बढ़ने और उन्नति करने की प्रेरणा देता है।</p>
        </div>

        <h2>5. वर्तनी सावधानी व परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सही वर्तनी का ध्यान रखें</span>
          <p><strong>पृथ्वी</strong>, <strong>सूरज</strong>, <strong>हँसना</strong> (चंद्रबिंदु ँ सहित) और <strong>तरु</strong> शब्दों को लिखने का अभ्यास अवश्य करें।</p>
        </div>
      `,
      questions: [
        {
          text: "‘सीखो’ कविता के अनुसार हमें फूलों से क्या सीखना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तेज़ दौड़ना" },
            { id: "b", text: "सदा हँसना और मुस्कुराना" },
            { id: "c", text: "दिन भर सोना" },
            { id: "d", text: "क्रोध करना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कविता कहती है—'फूलों से नित हँसना सीखो', अर्थात् कठिन समय में भी मुस्कुराते रहना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पेड़ की झुकी हुई डालियाँ हमें घमंड करने की सीख देती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "फलों से लदी झुकी डालियाँ हमें विनम्र (शीश झुकाना) और मददगार बनना सिखाती हैं, घमंड नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखित में से ‘सूरज’ के सही पर्यायवाची शब्द कौन-से हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सूर्य" },
            { id: "b", text: "दिनकर" },
            { id: "c", text: "रवि" },
            { id: "d", text: "चंदा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सूर्य, दिनकर और रवि सूरज के पर्यायवाची हैं; चंदा (चंद्रमा) चाँद का पर्यायवाची है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘उजाला’ शब्द का सही विलोम शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रोशनी" },
            { id: "b", text: "अँधेरा" },
            { id: "c", text: "सुबह" },
            { id: "d", text: "चमक" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "उजाला का अर्थ प्रकाश होता है, अतः इसका विलोम 'अँधेरा' है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘सीखो’ कविता में नदी की जलधारा हमें क्या करने की सीख देती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रास्ता देखकर रुक जाने की" },
            { id: "b", text: "बाधाओं के बाद भी निरंतर आगे बढ़ते रहने की" },
            { id: "c", text: "पीछे मुड़कर बैठ जाने की" },
            { id: "d", text: "केवल गर्मी में सूख जाने की" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नदी की जलधारा हमें सिखाती है कि जीवन में कठिनाइयों के बावजूद आगे बढ़ते रहना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘फूल’ शब्द के दो सही पर्यायवाची शब्द कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पुष्प और सुमन" },
            { id: "b", text: "तरु और डाल" },
            { id: "c", text: "रवि और दिनकर" },
            { id: "d", text: "नदी और जल" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पुष्प, सुमन और कुसुम 'फूल' के समानार्थी (पर्यायवाची) शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘सीखो’ कविता के अनुसार धुएँ से हमें जीवन में कौन-सी प्रेरणा मिलती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नीचे की ओर झुकने की" },
            { id: "b", text: "सदा ऊँचाइयों की ओर बढ़ने और उन्नति करने की" },
            { id: "c", text: "चुपचाप छिप जाने की" },
            { id: "d", text: "पेड़ों को काटने की" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "धुआँ हमेशा ऊपर की ओर उठता है, जो हमें जीवन में ऊँचा उठने और प्रगति करने की प्रेरणा देता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘आगे’ शब्द का विलोम ‘पीछे’ और ‘हँसना’ का विलोम ‘रोना’ होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! आगे-पीछे और हँसना-रोना बिल्कुल सही विलोम (उल्टे अर्थ वाले) जोड़े हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "प्रकृति के तत्वों और उनसे मिलने वाली सही सीख के विकल्प चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "भौंरे – मधुर गीत गाना और प्रसन्न रहना" },
            { id: "b", text: "पेड़ की झुकी डालियाँ – विनम्र रहना (शीश झुकाना)" },
            { id: "c", text: "पृथ्वी – सच्ची सेवा और सहनशीलता" },
            { id: "d", text: "फूल – हर समय उदास और क्रोधित रहना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "भौंरे गुनगुनाना, झुकी डालियाँ विनम्रता और पृथ्वी सेवा-सहनशीलता सिखाती है; फूल हँसना सिखाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "चींटी",
      description:
        "अध्याय 2 — नन्ही चींटी के परिश्रम, अनुशासन, एकता और कभी हार न मानने के गुण को दर्शाती कविता।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘चींटी’</strong> कविता हमें एक छोटे से जीव चींटी की अद्भुत मेहनत और एकता से परिचित कराती है। चींटी अपने आकार से बड़े दाने भी उठा लेती है, बार-बार फिसलने पर भी दीवार पर चढ़ती है और एक कतार में मिलकर काम करती है।</p>
        <ul>
          <li>परिश्रम, लगन और एकता का महत्व समझना।</li>
          <li><strong>क्रिया शब्द</strong> (Action words) और <strong>वचन परिवर्तन</strong> सीखना।</li>
        </ul>

        <h2>2. शब्दार्थ एवं व्याकरण तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>वचन (एकवचन &rarr; बहुवचन)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">परिश्रम</span></td>
              <td>मेहनत, लगन से काम करना</td>
              <td>भाववाचक संज्ञा</td>
            </tr>
            <tr>
              <td><span class="note-formula">कतार</span></td>
              <td>सीधी पंक्ति या लाइन</td>
              <td>कतार &rarr; कतारें</td>
            </tr>
            <tr>
              <td><span class="note-formula">दाना</span></td>
              <td>अनाज का छोटा कण</td>
              <td>दाना &rarr; दाने</td>
            </tr>
            <tr>
              <td><span class="note-formula">चींटी</span></td>
              <td>एक मेहनती छोटा कीट</td>
              <td>चींटी &rarr; चींटियाँ</td>
            </tr>
          </tbody>
        </table>

        <h2>3. मुख्य संदेश</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कोशिश करने वालों की हार नहीं होती</span>
          <p>नन्ही चींटी न तो थकती है और न ही काम को कल पर टालती है। गिरकर बार-बार उठना और मिल-जुलकर काम करना ही सफलता की कुंजी है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — क्रिया शब्द पहचानिए</span>
          <p><strong>प्रश्न:</strong> वाक्य में से क्रिया (काम वाले शब्द) चुनिए: <em>"नन्ही चींटी मीठा दाना उठाकर चलती है।"</em></p>
          <p><strong>उत्तर:</strong> <strong>उठाकर</strong> और <strong>चलती है</strong> क्रिया शब्द हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — विशेषण और संज्ञा</span>
          <p><strong>प्रश्न:</strong> <em>"काली चींटी"</em> में कौन-सा शब्द विशेषण है और कौन-सा संज्ञा?</p>
          <p><strong>उत्तर:</strong> <strong>काली</strong> विशेषता बता रहा है (विशेषण), और <strong>चींटी</strong> जीव का नाम है (संज्ञा)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — चिंतन प्रश्न</span>
          <p><strong>प्रश्न:</strong> चींटियाँ हमेशा एक के पीछे एक सीधी कतार में क्यों चलती हैं?</p>
          <p><strong>उत्तर:</strong> आगे चलने वाली चींटी गंध (संकेत) छोड़ती जाती है, जिससे बाकी चींटियाँ रास्ता भटके बिना भोजन तक पहुँच जाती हैं। यह उनके अनुशासन को भी दिखाता है।</p>
        </div>

        <h2>5. वर्तनी सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">‘चींटी’ से ‘चींटियाँ’ बनाते समय ध्यान दें</span>
          <p>जब <strong>ई</strong> की मात्रा पर समाप्त होने वाले स्त्रीलिंग शब्द (जैसे <em>चींटी, चिड़िया/लड़की</em>) का बहुवचन बनाते हैं, तो अंतिम <strong>ई</strong> की मात्रा छोटी (<strong>इ</strong>) हो जाती है: <span class="note-formula">चींटी &rarr; चींटियाँ</span>!</p>
        </div>
      `,
      questions: [
        {
          text: "‘चींटी’ कविता में चींटी किस गुण का सबसे सुंदर उदाहरण है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस्य" },
            { id: "b", text: "परिश्रम और एकता" },
            { id: "c", text: "डरपोकपन" },
            { id: "d", text: "अहंकार" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नन्ही चींटी बिना थके मेहनत करती है और अन्य चींटियों के साथ मिल-जुलकर काम करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘चींटी’ शब्द का सही बहुवचन रूप क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चींटें" },
            { id: "b", text: "चींटियाँ" },
            { id: "c", text: "चींटीयाँ" },
            { id: "d", text: "चींटों" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बहुवचन बनाने पर 'टी' की बड़ी ई मात्रा छोटी 'टि' में बदलकर 'चींटियाँ' बनती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "चींटियाँ बार-बार गिरने पर हार मानकर बैठ जाती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चींटियाँ गिरकर फिर चढ़ती हैं और तब तक प्रयास करती हैं जब तक सफल न हो जाएँ।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से कौन-कौन से शब्द ‘क्रिया’ (काम का होना) दर्शाते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चढ़ना" },
            { id: "b", text: "उठाना" },
            { id: "c", text: "चलना" },
            { id: "d", text: "दीवार" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "चढ़ना, उठाना और चलना कार्य हैं (क्रिया), जबकि दीवार एक वस्तु/स्थान का नाम (संज्ञा) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘कतार’ शब्द का सही अर्थ क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मीठा दाना" },
            { id: "b", text: "सीधी पंक्ति या लाइन" },
            { id: "c", text: "ऊँची दीवार" },
            { id: "d", text: "गहरा गड्ढा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चींटियाँ एक सीधी पंक्ति (कतार) में अनुशासन से चलती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘काली चींटी’ में ‘काली’ शब्द व्याकरण की दृष्टि से क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्रिया" },
            { id: "b", text: "विशेषण" },
            { id: "c", text: "सर्वनाम" },
            { id: "d", text: "विराम चिह्न" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'काली' शब्द संज्ञा 'चींटी' का रंग/विशेषता बता रहा है, इसलिए यह विशेषण है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "चींटियाँ हमेशा एक के पीछे एक सीधी कतार में क्यों चलती हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि उन्हें चलना नहीं आता" },
            { id: "b", text: "आगे की चींटी गंध छोड़ती जाती है जिससे बाकी चींटियाँ अनुशासन से भोजन तक पहुँचती हैं" },
            { id: "c", text: "ताकि वे बार-बार दीवार से नीचे गिर जाएँ" },
            { id: "d", text: "क्योंकि वे आपस में बात नहीं करना चाहतीं" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आगे चलने वाली चींटी गंध (संकेत) छोड़ती है, जिसका पीछा करते हुए अन्य चींटियाँ भटके बिना कतार में चलती हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘दाना’ का सही बहुवचन रूप ‘दाने’ और ‘कतार’ का सही बहुवचन ‘कतारें’ होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! एकवचन 'दाना' से 'दाने' और 'कतार' से 'कतारें' बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "वाक्य ‘नन्ही चींटी मीठा दाना उठाकर चलती है।’ के बारे में सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘नन्ही’ और ‘मीठा’ विशेषण शब्द हैं" },
            { id: "b", text: "‘उठाकर’ और ‘चलती है’ क्रिया शब्द हैं" },
            { id: "c", text: "‘चींटी’ और ‘दाना’ संज्ञा शब्द हैं" },
            { id: "d", text: "‘चींटी’ एक क्रिया शब्द है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नन्ही/मीठा विशेषता बताते हैं (विशेषण), उठाकर/चलती है कार्य हैं (क्रिया), और चींटी/दाना नाम हैं (संज्ञा)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "कितने पैर?",
      description:
        "अध्याय 3 — जीव-जंतुओं के पैरों की संख्या, उनकी चाल और गिनती के शब्दों से जुड़ा रोचक ज्ञानवर्धक पाठ।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘कितने पैर?’</strong> पाठ बच्चों में जिज्ञासा और अवलोकन (observation) की क्षमता बढ़ाता है। हमारे आसपास कुछ जीव दो पैरों पर चलते हैं, कुछ चार पैरों पर, कुछ छह या आठ पैरों पर, तो कुछ बिना पैरों के रेंगते हैं!</p>
        <ul>
          <li>विभिन्न पक्षियों, पशुओं और कीटों के पैरों की संख्या जानना।</li>
          <li>हिंदी में गिनती के शब्द व प्रश्नवाचक वाक्य (<em>कितने, कौन</em>) सीखना।</li>
        </ul>

        <h2>2. जीव और उनके पैरों की संख्या तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>जीव का नाम</th>
              <th>पैरों की संख्या</th>
              <th>चलने का ढंग</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">मनुष्य, कबूतर, गौरैया</span></td>
              <td>2 पैर</td>
              <td>चलना / उड़ना / फुदकना</td>
            </tr>
            <tr>
              <td><span class="note-formula">गाय, कुत्ता, बिल्ली, हाथी</span></td>
              <td>4 पैर</td>
              <td>चलना और दौड़ना</td>
            </tr>
            <tr>
              <td><span class="note-formula">चींटी, मक्खी, तितली, मधुमक्खी</span></td>
              <td>6 पैर (कीट वर्ग)</td>
              <td>रेंगना और उड़ना</td>
            </tr>
            <tr>
              <td><span class="note-formula">मकड़ी</span></td>
              <td>8 पैर</td>
              <td>जाले पर चलना</td>
            </tr>
            <tr>
              <td><span class="note-formula">साँप, केंचुआ, मछली</span></td>
              <td>0 पैर (पैर नहीं होते)</td>
              <td>रेंगना / तैरना</td>
            </tr>
          </tbody>
        </table>

        <h2>3. रोचक तथ्य</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मकड़ी बनाम कीट</span>
          <p>अधिकांश कीटों (जैसे चींटी, तितली, मच्छर) के <strong>6 पैर</strong> होते हैं, जबकि मकड़ी के <strong>8 पैर</strong> होते हैं और कनखजूरे के तो कई दर्जन पैर होते हैं!</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — पैरों का जोड़</span>
          <p><strong>प्रश्न:</strong> 2 गायों और 3 कबूतरों के कुल कितने पैर होंगे?</p>
          <p><strong>उत्तर:</strong> 2 गायों के पैर = <span class="note-formula">2 &times; 4 = 8</span>। 3 कबूतरों के पैर = <span class="note-formula">3 &times; 2 = 6</span>। कुल पैर = <span class="note-formula">8 + 6 = 14 पैर</span>।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — लिंग बदलिए</span>
          <p><strong>प्रश्न:</strong> स्त्रीलिंग लिखिए: <em>बैल, मोर, शेर</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">बैल &rarr; गाय</span>, <span class="note-formula">मोर &rarr; मोरनी</span>, <span class="note-formula">शेर &rarr; शेरनी</span>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — प्रश्नवाचक वाक्य बनाइए</span>
          <p><strong>प्रश्न:</strong> 'कितने' शब्द का प्रयोग करके एक प्रश्न बनाइए।</p>
          <p><strong>उत्तर:</strong> <em>एक मकड़ी के कितने पैर होते हैं?</em></p>
        </div>

        <h2>5. सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>साँप और केंचुए बिना पैरों के अपने शरीर के बल से रेंगकर आगे बढ़ते हैं—उनके पैर गिनने की गलती न करें!</p>
        </div>
      `,
      questions: [
        {
          text: "एक मकड़ी के कितने पैर होते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "6" },
            { id: "c", text: "8" },
            { id: "d", text: "2" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मकड़ी के 8 पैर होते हैं, जबकि चींटी व तितली जैसे कीटों के 6 पैर होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "साँप और केंचुए के दो छोटे पैर होते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "साँप और केंचुए के कोई पैर नहीं होते (0 पैर); वे शरीर से रेंगते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से किन जीवों के 6 पैर होते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चींटी" },
            { id: "b", text: "तितली" },
            { id: "c", text: "मक्खी" },
            { id: "d", text: "बकरी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "चींटी, तितली और मक्खी कीट हैं जिनके 6 पैर होते हैं; बकरी के 4 पैर होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘मोर’ शब्द का सही स्त्रीलिंग क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मोरी" },
            { id: "b", text: "मोरनी" },
            { id: "c", text: "मोरा" },
            { id: "d", text: "मोरिनी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मोर (पुल्लिंग) का सही स्त्रीलिंग रूप 'मोरनी' है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गाय, कुत्ता, बिल्ली और हाथी जैसे पशुओं के कितने पैर होते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 पैर" },
            { id: "b", text: "4 पैर" },
            { id: "c", text: "6 पैर" },
            { id: "d", text: "8 पैर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गाय, कुत्ता, बिल्ली और हाथी चार पैरों पर चलते और दौड़ते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘बैल’ और ‘शेर’ शब्दों के सही स्त्रीलिंग रूप कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बैली और शेरा" },
            { id: "b", text: "गाय और शेरनी" },
            { id: "c", text: "भैंस और बाघिन" },
            { id: "d", text: "बकरी और मोरनी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बैल का स्त्रीलिंग 'गाय' और शेर का स्त्रीलिंग 'शेरनी' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "यदि एक आँगन में 2 गायें और 3 कबूतर हैं, तो उनके कुल मिलाकर कितने पैर होंगे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 पैर" },
            { id: "b", text: "12 पैर" },
            { id: "c", text: "14 पैर" },
            { id: "d", text: "16 पैर" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "2 गायों के पैर = 2 × 4 = 8 और 3 कबूतरों के पैर = 3 × 2 = 6। कुल = 8 + 6 = 14 पैर।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कबूतर और गौरैया जैसे पक्षियों के 2 पैर होते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! पक्षी और मनुष्य दो पैरों वाले जीव हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "इनमें से किन जीवों के 0 (एक भी नहीं) पैर होते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "साँप" },
            { id: "b", text: "केंचुआ" },
            { id: "c", text: "मछली" },
            { id: "d", text: "मकड़ी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "साँप, केंचुआ और मछली के पैर नहीं होते; मकड़ी के 8 पैर होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "बया हमारी चिड़िया रानी!",
      description:
        "अध्याय 4 — महादेवी वर्मा की प्रसिद्ध कविता जिसमें बया चिड़िया के अनोखे लटकते घोंसले और परिश्रम का वर्णन है।",
      htmlContent: `
        <h2>1. पाठ का परिचय व कवयित्री</h2>
        <p><strong>‘बया हमारी चिड़िया रानी!’</strong> सुप्रसिद्ध कवयित्री <strong>महादेवी वर्मा</strong> की सुंदर बाल-कविता है। इसमें बया चिड़िया द्वारा घास-फूस और तिनकों से बुने जाने वाले सुंदर लटकते घोंसले, उसके छोटे बच्चों की देखभाल और बच्चों के प्यार का सजीव वर्णन है।</p>
        <ul>
          <li>बया चिड़िया के घोंसले की विशेषता जानना।</li>
          <li><strong>संज्ञा, तुकांत शब्द</strong> और <strong>विशेषण</strong> पहचानना।</li>
        </ul>

        <h2>2. शब्दार्थ तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>वाक्य प्रयोग</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">तिनके</span></td>
              <td>सूखी घास के छोटे टुकड़े</td>
              <td>चिड़िया चोंच में तिनके लाती है।</td>
            </tr>
            <tr>
              <td><span class="note-formula">महल</span></td>
              <td>बड़ा और सुंदर घर (यहाँ सुंदर घोंसला)</td>
              <td>बया ने ऊँची डाल पर महल बनाया।</td>
            </tr>
            <tr>
              <td><span class="note-formula">आँगन</span></td>
              <td>घर के बीच का खुला स्थान</td>
              <td>आँगन में चिड़िया दाना चुगती है।</td>
            </tr>
            <tr>
              <td><span class="note-formula">हौज</span></td>
              <td>पानी रखने का छोटा कुंड</td>
              <td>हम पक्षियों के लिए हौज में पानी भरेंगे।</td>
            </tr>
          </tbody>
        </table>

        <h2>3. कविता का भाव व पक्षियों से प्रेम</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">घोंसले की कारीगरी और सुरक्षा</span>
          <p>बया चिड़िया ऊँचे पेड़ की लटकती टहनी पर बोतल के आकार का मजबूत घोंसला बुनती है ताकि उसके अंडे और चूज़े तेज़ हवा व शिकारियों से सुरक्षित रहें। बच्चे भी उसे दाना-पानी देकर उसका साथ देते हैं।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — घोंसला निर्माण</span>
          <p><strong>प्रश्न:</strong> बया चिड़िया अपना घोंसला किन चीज़ों से और कहाँ बनाती है?</p>
          <p><strong>उत्तर:</strong> बया खेतों से सूखे तिनके और घास चुनकर लाती है और उन्हें आपस में गूँथकर पेड़ की ऊँची डाली पर लटकता हुआ घोंसला बनाती है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — तुकांत शब्द मिलाइए</span>
          <p><strong>प्रश्न:</strong> तुक मिलने वाले शब्द लिखिए: <em>रानी, डाल, दाने</em>।</p>
          <p><strong>उत्तर:</strong> <strong>रानी &ndash; पानी</strong>, <strong>डाल &ndash; लाल / बाल</strong>, <strong>दाने &ndash; खाने / गाने</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — पक्षियों की मदद</span>
          <p><strong>प्रश्न:</strong> गर्मी के दिनों में हम पक्षियों की मदद कैसे कर सकते हैं?</p>
          <p><strong>उत्तर:</strong> छत या आँगन में मिट्टी के बर्तन (सकोरे) में साफ पानी और दाना रखकर हम पक्षियों की मदद कर सकते हैं।</p>
        </div>

        <h2>5. परीक्षा उपयोगी बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">कवयित्री का नाम याद रखें</span>
          <p>‘बया हमारी चिड़िया रानी!’ कविता की रचना <strong>महादेवी वर्मा</strong> ने की है।</p>
        </div>
      `,
      questions: [
        {
          text: "‘बया हमारी चिड़िया रानी!’ कविता किस कवयित्री ने लिखी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सुभद्रा कुमारी चौहान" },
            { id: "b", text: "महादेवी वर्मा" },
            { id: "c", text: "मीराबाई" },
            { id: "d", text: "प्रेमचंद" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "यह प्रसिद्ध बाल-कविता महादेवी वर्मा द्वारा रचित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बया चिड़िया अपना सुंदर घोंसला किन चीज़ों से बुनती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लोहे की छड़ों से" },
            { id: "b", text: "तिनकों और सूखी घास से" },
            { id: "c", text: "काँच के टुकड़ों से" },
            { id: "d", text: "सीमेंट और ईंटों से" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बया खेतों से घास के तिनके लाकर सुंदर लटकता हुआ घोंसला बुनती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हौज’ शब्द का अर्थ पानी भरने का छोटा कुंड या बर्तन होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कविता में बच्चे बया के लिए हौज में पानी भरने की बात कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही तुकांत (राइमिंग) जोड़े चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रानी – पानी" },
            { id: "b", text: "दाने – खाने" },
            { id: "c", text: "डाल – चाल" },
            { id: "d", text: "आँगन – चिड़िया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "रानी-पानी, दाने-खाने और डाल-चाल तुकांत शब्द हैं; आँगन और चिड़िया की ध्वनि नहीं मिलती।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘तिनके’ शब्द का सही अर्थ क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पानी के कुंड" },
            { id: "b", text: "सूखी घास के छोटे टुकड़े" },
            { id: "c", text: "पेड़ की मोटी जड़" },
            { id: "d", text: "पक्षियों के पंख" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "तिनके सूखी घास के छोटे टुकड़े होते हैं जिन्हें चोंच में लाकर बया घोंसला बुनती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बया चिड़िया अपना लटकता हुआ घोंसला पेड़ की ऊँची डाली पर क्यों बनाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ताकि वह हवा में उड़कर गिर जाए" },
            { id: "b", text: "ताकि उसके अंडे और चूज़े तेज़ हवा व शिकारियों से सुरक्षित रहें" },
            { id: "c", text: "ताकि कोई उसे पानी न दे सके" },
            { id: "d", text: "ताकि घोंसला ज़मीन पर गीला हो जाए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ऊँची लटकती टहनी पर बोतल जैसा बुना घोंसला अंडों और चूज़ों को सुरक्षित रखता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "गर्मी के दिनों में हम बया जैसी नन्ही चिड़ियों की मदद सबसे अच्छे ढंग से कैसे कर सकते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उन्हें छोटे पिंजरे में बंद करके" },
            { id: "b", text: "छत या आँगन में सकोरे/हौज में साफ पानी और दाना रखकर" },
            { id: "c", text: "उनका घोंसला तोड़कर" },
            { id: "d", text: "तेज़ पटाखे चलाकर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मिट्टी के बर्तन (सकोरे) में साफ पानी और दाना रखने से गर्मी में पक्षियों की प्यास और भूख मिटती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘बया हमारी चिड़िया रानी!’ पाठ में ‘आँगन’ का अर्थ घर के बीच का खुला स्थान होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! आँगन घर के भीतर या बाहर का खुला भाग है जहाँ चिड़ियाँ दाना चुगती हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कविता के शब्दों और उनके सही अर्थों का मिलान चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "महल – सुंदर घर (बया का सुंदर घोंसला)" },
            { id: "b", text: "आँगन – घर के बीच का खुला स्थान" },
            { id: "c", text: "तिनके – सूखी घास के छोटे टुकड़े" },
            { id: "d", text: "हौज – लोहे की मोटी छड़" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "महल, आँगन और तिनके के अर्थ सही हैं; हौज पानी भरने का छोटा कुंड होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "आम का पेड़",
      description:
        "अध्याय 5 — आम के पेड़ की जीवन-यात्रा, बौर से फल बनने की प्रक्रिया और पेड़-पौधों के संरक्षण का महत्व।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘आम का पेड़’</strong> पाठ हमें भारत के प्रिय राष्ट्रीय फल <strong>आम</strong> और उसके विशाल वृक्ष से जोड़ता है। वसंत में आम की डालियों पर सुगंधित <strong>बौर (मंजर)</strong> खिलते हैं, फिर छोटी-छोटी हरी <strong>अमियाँ (कैरी)</strong> लगती हैं और गर्मियों में वे मीठे, रसीले पीले आम बन जाती हैं!</p>
        <ul>
          <li>आम के पेड़ के अंगों (जड़, तना, पत्ती, बौर, फल) और उपयोग को समझना।</li>
          <li><strong>विशेषण</strong> (मीठा, हरा, घना) और <strong>सही सर्वनाम</strong> का प्रयोग करना।</li>
        </ul>

        <h2>2. आम का पेड़: शब्दार्थ एवं अंग तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द / भाग</th>
              <th>अर्थ / कार्य</th>
              <th>उपयोग</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">बौर (मंजर)</span></td>
              <td>आम के पेड़ पर लगने वाले छोटे फूल</td>
              <td>इन्हीं फूलों से आगे चलकर आम बनते हैं</td>
            </tr>
            <tr>
              <td><span class="note-formula">अमिया / कैरी</span></td>
              <td>कच्चा खट्टा हरा आम</td>
              <td>अचार, चटनी और आम पन्ना बनाने में</td>
            </tr>
            <tr>
              <td><span class="note-formula">शीतल छाया</span></td>
              <td>गर्मी में ठंडी छाँव</td>
              <td>पशु-पक्षी और राहगीर आराम करते हैं</td>
            </tr>
            <tr>
              <td><span class="note-formula">आम के पत्ते</span></td>
              <td>हरे चमकीले पत्ते</td>
              <td>पूजा व शुभ अवसरों पर बंदनवार सजाने में</td>
            </tr>
          </tbody>
        </table>

        <h2>3. पर्यावरण संदेश</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पेड़ हमारे सच्चे मित्र हैं</span>
          <p>एक आम का पेड़ कई दशकों तक फल, ठंडी छाया, पक्षियों को घर और स्वच्छ ऑक्सीजन देता है। हमें हर वर्ष कम से कम एक पौधा अवश्य लगाना चाहिए।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — विशेषण भरिए</span>
          <p><strong>प्रश्न:</strong> उचित विशेषण चुनकर खाली स्थान भरिए: <em>(मीठा, घनी, कच्ची)</em> — (क) बगीचे में आम की ____ छाया थी। (ख) ____ अमिया खट्टी होती है। (ग) पका आम बहुत ____ होता है।</p>
          <p><strong>उत्तर:</strong> (क) <strong>घनी</strong>, (ख) <strong>कच्ची</strong>, (ग) <strong>मीठा</strong>।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — सही सर्वनाम चुनिए</span>
          <p><strong>प्रश्न:</strong> वाक्य पूरा कीजिए: <em>"मेरे घर के पास एक आम का पेड़ है। ____ बहुत घना है।" (वह / तुम)</em></p>
          <p><strong>उत्तर:</strong> <strong>वह</strong> बहुत घना है।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — आम के उपयोग</span>
          <p><strong>प्रश्न:</strong> कच्चे और पके आम से बनने वाले दो-दो व्यंजन लिखिए।</p>
          <p><strong>उत्तर:</strong> <strong>कच्चे आम से:</strong> अचार, आम पन्ना। <strong>पके आम से:</strong> आमरस, मैंगो शेक (या आम पापड़)।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखने योग्य</span>
          <p>आम भारत का <strong>राष्ट्रीय फल</strong> (National Fruit) है और इसे ‘फलों का राजा’ भी कहा जाता है।</p>
        </div>
      `,
      questions: [
        {
          text: "फल लगने से पहले आम के पेड़ पर आने वाले छोटे फूलों को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तिनका" },
            { id: "b", text: "बौर" },
            { id: "c", text: "गुठली" },
            { id: "d", text: "छाल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "वसंत ऋतु में आम की डालियों पर आने वाले फूलों को 'बौर' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘पका हुआ आम बहुत मीठा है।’ — इस वाक्य में ‘मीठा’ शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सर्वनाम" },
            { id: "b", text: "क्रिया" },
            { id: "c", text: "विशेषण" },
            { id: "d", text: "विराम चिह्न" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'मीठा' शब्द आम का स्वाद (गुण) बता रहा है, इसलिए यह विशेषण है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आम भारत का राष्ट्रीय फल है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आम को भारत का राष्ट्रीय फल और फलों का राजा कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "एक पेड़ हमें कौन-कौन सी चीज़ें देता है? सभी सही विकल्प चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मीठे फल और ठंडी छाया" },
            { id: "b", text: "शुद्ध हवा (ऑक्सीजन)" },
            { id: "c", text: "पक्षियों को घोंसले का स्थान" },
            { id: "d", text: "प्लास्टिक की बोतलें" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पेड़ हमें फल, छाया, ऑक्सीजन और पक्षियों के लिए आश्रय देते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कच्चे, खट्टे हरे आम को क्या कहा जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बौर" },
            { id: "b", text: "अमिया या कैरी" },
            { id: "c", text: "तिनका" },
            { id: "d", text: "जड़" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कच्चे हरे आम को अमिया या कैरी कहते हैं, जिससे अचार, चटनी और आम पन्ना बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘मेरे घर के पास एक आम का पेड़ है। ____ बहुत घना है।’ — रिक्त स्थान के लिए सही सर्वनाम चुनिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वह" },
            { id: "b", text: "तुम" },
            { id: "c", text: "मीठा" },
            { id: "d", text: "कैरी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "एक आम के पेड़ के लिए 'वह' सर्वनाम शब्द का प्रयोग बिल्कुल सही है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आम के हरे चमकीले पत्तों का उपयोग भारतीय घरों में शुभ अवसरों पर किस काम में किया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "काँच बनाने में" },
            { id: "b", text: "पूजा और दरवाज़ों पर बंदनवार (तोरण) सजाने में" },
            { id: "c", text: "लोहे की कील बनाने में" },
            { id: "d", text: "पेड़ काटने में" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आम के पत्ते शुभ माने जाते हैं और पूजा व बंदनवार सजाने में काम आते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कच्ची अमिया का स्वाद मीठा होता है जबकि पका हुआ आम हमेशा बहुत खट्टा होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ग़लत! कच्ची अमिया खट्टी होती है और पका हुआ पीला आम मीठा व रसीला होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कच्चे और पके आम से बनने वाले स्वादिष्ट व्यंजन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कच्चे आम से अचार व आम पन्ना" },
            { id: "b", text: "पके आम से आमरस व मैंगो शेक" },
            { id: "c", text: "पके आम से आम पापड़" },
            { id: "d", text: "कच्चे आम से प्लास्टिक की ईंट" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "अचार, आम पन्ना, आमरस, मैंगो शेक और आम पापड़ आम से बनने वाले प्रसिद्ध व्यंजन हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "बीरबल की खिचड़ी",
      description:
        "अध्याय 6 — अकबर और बीरबल की प्रसिद्ध हास्य-कथा जो बुद्धिमानी, न्याय और वैज्ञानिक तर्क (ऊष्मा का दूरी से प्रभाव) को दर्शाती है।",
      htmlContent: `
        <h2>1. पाठ का परिचय व कथा-सार</h2>
        <p><strong>‘बीरबल की खिचड़ी’</strong> बादशाह अकबर और उनके बुद्धिमान मंत्री बीरबल की अत्यंत लोकप्रिय कहानी है। एक गरीब ब्राह्मण इनाम की आशा में कड़ाके की ठंड में रात भर यमुना के ठंडे पानी में खड़ा रहा। दरबार में एक मंत्री ने कहा कि उसने दूर महल के जलते दीये की गर्मी से रात काटी, इसलिए इनाम नहीं मिलना चाहिए। तब बीरबल ने अनोखे ढंग से सत्य सिद्ध किया!</p>
        <ul>
          <li>बौद्धिक चतुराई और न्यायप्रियता का महत्व समझना।</li>
          <li><strong>मुहावरे</strong> (जैसे <em>‘बीरबल की खिचड़ी पकना’</em>) और <strong>संवाद लेखन</strong> सीखना।</li>
        </ul>

        <h2>2. कथा के पात्र व शब्दार्थ तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द / मुहावरा</th>
              <th>अर्थ</th>
              <th>कहानी में संदर्भ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">अशर्फियाँ</span></td>
              <td>सोने के सिक्के</td>
              <td>बादशाह द्वारा घोषित इनाम</td>
            </tr>
            <tr>
              <td><span class="note-formula">हांडी</span></td>
              <td>मिट्टी का गोल बर्तन</td>
              <td>बीरबल ने ऊँचे बाँस पर लटकाई</td>
            </tr>
            <tr>
              <td><span class="note-formula">असंभव</span></td>
              <td>जो हो न सके</td>
              <td>दूर की आग से खिचड़ी पकना असंभव है</td>
            </tr>
            <tr>
              <td><span class="note-formula">बीरबल की खिचड़ी</span></td>
              <td>किसी काम में बहुत अधिक समय लगना</td>
              <td>प्रसिद्ध हिंदी मुहावरा</td>
            </tr>
          </tbody>
        </table>

        <h2>3. बीरबल का अनोखा प्रयोग</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">तर्क और विज्ञान की जीत</span>
          <p>बीरबल ने दो ऊँचे बाँसों के बीच बहुत ऊपर एक हांडी लटका दी और नीचे ज़मीन पर छोटी-सी आग जला दी। जब अकबर ने पूछा कि इतनी दूर की आग से खिचड़ी कैसे पकेगी, तो बीरबल ने कहा—<em>"हुज़ूर, यदि कई मील दूर महल के दीये से पानी में खड़े व्यक्ति को गर्मी मिल सकती है, तो इस आग से हांडी की खिचड़ी भी पक जाएगी!"</em> अकबर तुरंत समझ गए और गरीब व्यक्ति को पूरा इनाम दिया।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — कथा बोध</span>
          <p><strong>प्रश्न:</strong> बीरबल ने हांडी को आग से बहुत ऊँचाई पर क्यों लटकाया?</p>
          <p><strong>उत्तर:</strong> यह साबित करने के लिए कि दूर जल रहे दीये की गर्मी नदी तक नहीं पहुँच सकती, ठीक वैसे ही जैसे नीचे की आग ऊँची लटकी हांडी तक नहीं पहुँचती।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — शब्द बनाइए (उपसर्ग ‘अ’ जोड़कर विलोम)</span>
          <p><strong>प्रश्न:</strong> ‘अ’ जोड़कर विलोम शब्द बनाइए: <em>संभव, न्याय, सफल</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">अ + संभव = असंभव</span>, <span class="note-formula">अ + न्याय = अन्याय</span>, <span class="note-formula">अ + सफल = असफल</span>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — मुहावरे का वाक्य प्रयोग</span>
          <p><strong>प्रश्न:</strong> <em>‘बीरबल की खिचड़ी बनना’</em> मुहावरे का वाक्य में प्रयोग कीजिए।</p>
          <p><strong>उत्तर:</strong> <em>अरे भाई, सुबह से शाम हो गई पर तुम्हारा काम पूरा नहीं हुआ—क्या बीरबल की खिचड़ी बना रहे हो?</em></p>
        </div>

        <h2>5. सीख</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">मुख्य शिक्षा</span>
          <p>किसी भी समस्या को क्रोध के बजाय शांत मन, तर्क और उदाहरण देकर हल करना सबसे बुद्धिमानी की बात है।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "बीरबल की खिचड़ी — मुहावरे और विलोम पत्रक",
          description: "कहानी से जुड़े प्रमुख मुहावरे व ‘अ’ उपसर्ग वाले विलोम शब्द।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति</h2>
            <ul>
              <li><strong>मुहावरा:</strong> ‘बीरबल की खिचड़ी’ = वह काम जो बहुत देर तक लटका रहे।</li>
              <li><strong>विलोम:</strong> <span class="note-formula">संभव &harr; असंभव</span> | <span class="note-formula">न्याय &harr; अन्याय</span> | <span class="note-formula">गर्मी &harr; सर्दी</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "बीरबल ने खिचड़ी पकाने के लिए हांडी को कहाँ लटकाया था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आग के ठीक ऊपर चिमटे पर" },
            { id: "b", text: "ऊँचे बाँसों पर आग से बहुत ऊपर" },
            { id: "c", text: "नदी के ठंडे पानी में" },
            { id: "d", text: "महल की रसोई में" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बीरबल ने ऊँचे बाँसों पर आग से काफी ऊपर हांडी लटकाकर अकबर को अपनी बात समझाई।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘बीरबल की खिचड़ी’ मुहावरे का अर्थ क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्वादिष्ट भोजन जल्दी बनना" },
            { id: "b", text: "किसी काम में बहुत अधिक समय लगना" },
            { id: "c", text: "बिना मेहनत के इनाम पाना" },
            { id: "d", text: "सर्दियों में आग तापना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जो काम पूरा होने में बहुत देर लगती है, उसे 'बीरबल की खिचड़ी' कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "दूर जल रहे छोटे दीये की गर्मी से ठंडी नदी में खड़े व्यक्ति को गर्माहट मिल रही थी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "इतनी दूर के छोटे दीये से कोई गर्माहट नहीं मिलती—यही बात बीरबल ने सिद्ध की थी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘अ’ जोड़कर बने सही विलोम शब्दों को चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "संभव – असंभव" },
            { id: "b", text: "न्याय – अन्याय" },
            { id: "c", text: "सफल – असफल" },
            { id: "d", text: "ठंडा – अठंडा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "असंभव, अन्याय और असफल सही विलोम हैं; 'ठंडा' का विलोम 'गर्म' होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कहानी में बादशाह अकबर ने रात भर ठंडे पानी में खड़े रहने पर कौन-सा इनाम देने की घोषणा की थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मिट्टी की हांडी" },
            { id: "b", text: "अशर्फियाँ (सोने के सिक्के)" },
            { id: "c", text: "कागज़ की नाव" },
            { id: "d", text: "चाँदी की घंटी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "अकबर ने अशर्फियाँ (सोने के सिक्के) इनाम में देने की घोषणा की थी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गरीब ब्राह्मण इनाम की आशा में किस नदी के ठंडे पानी में रात भर खड़ा रहा था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कावेरी" },
            { id: "b", text: "यमुना" },
            { id: "c", text: "गोदावरी" },
            { id: "d", text: "ब्रह्मपुत्र" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कहानी के अनुसार गरीब ब्राह्मण कड़ाके की ठंड में यमुना नदी के पानी में रात भर खड़ा रहा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "बीरबल ने ऊँचे बाँस पर लटकी हांडी के बहुत नीचे ज़मीन पर छोटी आग क्यों जलाई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि वे खिचड़ी को जल्दी जला देना चाहते थे" },
            { id: "b", text: "यह सिद्ध करने के लिए कि दूर की रोशनी से पानी में खड़े व्यक्ति को कोई गर्मी नहीं मिल सकती" },
            { id: "c", text: "क्योंकि उनके पास बड़ा बर्तन नहीं था" },
            { id: "d", text: "क्योंकि वे अकबर से नाराज़ थे" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बीरबल ने तर्क व प्रयोग से दिखाया कि जैसे दूर की आग से हांडी नहीं पक सकती, वैसे ही दूर महल के दीये से नदी में गर्मी नहीं पहुँचती।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘हांडी’ शब्द का अर्थ मिट्टी का गोल बर्तन होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! हांडी मिट्टी का गोल बर्तन होती है जिसमें बीरबल ने खिचड़ी पकाने का नाटक किया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘बीरबल की खिचड़ी’ कहानी से मिलने वाली सही शिक्षाएँ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "समस्या को क्रोध के बजाय शांत मन और तर्क से हल करना चाहिए" },
            { id: "b", text: "सत्य और न्याय का साथ बुद्धिमानी से देना चाहिए" },
            { id: "c", text: "जरूरतमंद व्यक्ति की मेहनत का उचित सम्मान होना चाहिए" },
            { id: "d", text: "झूठे बहाने बनाकर किसी का इनाम छीन लेना चाहिए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "कहानी तर्क, बुद्धिमानी, न्याय और मेहनती व्यक्ति के सम्मान की सीख देती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "मित्र को पत्र",
      description:
        "अध्याय 7 — अनौपचारिक पत्र-लेखन का प्रारूप, अभिवादन, पिन कोड तथा अपने अनुभव मित्र के साथ साझा करना।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘मित्र को पत्र’</strong> पाठ बच्चों को चिट्ठी लिखने की सुंदर कला सिखाता है। इस पाठ में एक मित्र दूसरे मित्र को अपने शहर, स्कूल, त्यौहार या घूमने के रोचक अनुभवों के बारे में पत्र लिखता है और अंत में अपने परिवार का कुशल-क्षेम पूछता है।</p>
        <ul>
          <li><strong>अनौपचारिक पत्र (मित्र/परिवार को पत्र)</strong> का सही ढाँचा सीखना।</li>
          <li>डाक टिकट, पता, <strong>पिन कोड (6 अंक)</strong> और डाकघर की कार्यप्रणाली जानना।</li>
        </ul>

        <h2>2. मित्र को पत्र लिखने के 5 मुख्य भाग</h2>
        <table>
          <thead>
            <tr>
              <th>क्रम</th>
              <th>पत्र का भाग</th>
              <th>उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><span class="note-formula">पता और दिनांक</span></td>
              <td>राम नगर, दिल्ली — 15 मार्च 2026</td>
            </tr>
            <tr>
              <td>2</td>
              <td><span class="note-formula">संबोधन व अभिवादन</span></td>
              <td>प्रिय मित्र आरव, सप्रेम नमस्ते!</td>
            </tr>
            <tr>
              <td>3</td>
              <td><span class="note-formula">मुख्य विषय</span></td>
              <td>मैं यहाँ सकुशल हूँ। पिछले सप्ताह हमने स्कूल में...</td>
            </tr>
            <tr>
              <td>4</td>
              <td><span class="note-formula">समापन</span></td>
              <td>अंकल-आंटी को प्रणाम कहना। पत्र का उत्तर देना।</td>
            </tr>
            <tr>
              <td>5</td>
              <td><span class="note-formula">नाम व संबंध</span></td>
              <td>तुम्हारा मित्र — कबीर</td>
            </tr>
          </tbody>
        </table>

        <h2>3. डाक पता और पिन कोड</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पिन कोड (PIN Code) क्या है?</span>
          <p>भारत में प्रत्येक डाक क्षेत्र का एक <strong>6 अंकों का पिन कोड</strong> (Postal Index Number) होता है (जैसे 110001)। सही पिन कोड लिखने से चिट्ठी बिना भटके सही पते पर पहुँच जाती है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — पत्र में अभिवादन</span>
          <p><strong>प्रश्न:</strong> अपने मित्र और अपने दादाजी को पत्र लिखते समय आप कौन-सा अभिवादन लिखेंगे?</p>
          <p><strong>उत्तर:</strong> <strong>मित्र को:</strong> <em>प्रिय मित्र, सप्रेम नमस्ते।</em> <strong>दादाजी को:</strong> <em>आदरणीय दादाजी, सादर चरण-स्पर्श।</em></p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — सर्वनाम अभ्यास</span>
          <p><strong>प्रश्न:</strong> पत्र से तीन सर्वनाम शब्द चुनिए: <em>"मैं यहाँ कुशल हूँ। तुम कैसे हो? हमने खूब मज़े किए।"</em></p>
          <p><strong>उत्तर:</strong> <strong>मैं, तुम, हमने</strong> सर्वनाम शब्द हैं।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — पत्र क्यों खास हैं?</span>
          <p><strong>प्रश्न:</strong> फोन के ज़माने में भी हाथ से लिखा पत्र क्यों प्यारा लगता है?</p>
          <p><strong>उत्तर:</strong> हाथ से लिखे पत्र में हमारे अपने अक्षर, चित्र और भावनाएँ जुड़ी होती हैं, जिन्हें हम यादगार के रूप में संभालकर रख सकते हैं।</p>
        </div>

        <h2>5. सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">लिफाफे पर दोनों पते न उलझाएँ</span>
          <p>पत्र भेजने से पहले डाक टिकट चिपकाना और पाने वाले का पूरा नाम व 6 अंकों का पिन कोड साफ-साफ लिखना न भूलें।</p>
        </div>
      `,
      questions: [
        {
          text: "भारत में डाक के पते पर लिखा जाने वाला पिन कोड (PIN Code) कितने अंकों का होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 अंक" },
            { id: "b", text: "5 अंक" },
            { id: "c", text: "6 अंक" },
            { id: "d", text: "10 अंक" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "भारत का Postal Index Number (PIN Code) हमेशा 6 अंकों का होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अपने मित्र को पत्र शुरू करते समय उपयुक्त संबोधन क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रिय मित्र" },
            { id: "b", text: "श्रीमान प्रधानाचार्य" },
            { id: "c", text: "सेवा में संपादक" },
            { id: "d", text: "अज्ञात व्यक्ति" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मित्र को लिखे जाने वाले अनौपचारिक पत्र में 'प्रिय मित्र' लिखकर अभिवादन करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मित्र को लिखे पत्र में दिनांक (तारीख) और स्थान लिखना आवश्यक होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पत्र में स्थान और दिनांक लिखने से पता चलता है कि पत्र कब और कहाँ से लिखा गया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "एक अच्छे पत्र के मुख्य अंग कौन-कौन से हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पता और दिनांक" },
            { id: "b", text: "संबोधन व अभिवादन" },
            { id: "c", text: "मुख्य समाचार या संदेश" },
            { id: "d", text: "कहानी की किताब के सभी प्रश्न" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पता-दिनांक, संबोधन और मुख्य संदेश पत्र के आवश्यक भाग हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अपने दादाजी को पत्र लिखते समय सबसे उपयुक्त अभिवादन कौन-सा होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रिय मित्र, हेलो" },
            { id: "b", text: "आदरणीय दादाजी, सादर चरण-स्पर्श" },
            { id: "c", text: "सेवा में दुकानदार" },
            { id: "d", text: "अरे दोस्त" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बड़ों व दादाजी के लिए सम्मानपूर्वक 'आदरणीय दादाजी, सादर चरण-स्पर्श' लिखा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘मैं यहाँ सकुशल हूँ। तुम कैसे हो? हमने खूब मज़े किए।’ — इन वाक्यों में ‘मैं’, ‘तुम’ और ‘हमने’ क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विशेषण" },
            { id: "b", text: "सर्वनाम" },
            { id: "c", text: "क्रिया" },
            { id: "d", text: "विराम चिह्न" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "संज्ञा के स्थान पर प्रयुक्त होने वाले शब्द (मैं, तुम, हम, वह) 'सर्वनाम' कहलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "डाक से पत्र भेजने से पहले लिफाफे पर क्या करना सबसे ज़रूरी होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लिफाफे को पानी में भिगोना" },
            { id: "b", text: "डाक टिकट चिपकाना तथा पाने वाले का पूरा पता व 6 अंकों का पिन कोड साफ लिखना" },
            { id: "c", text: "लिफाफे पर केवल अपना मनपसंद रंग भरना" },
            { id: "d", text: "पिन कोड की जगह कोई कहानी लिखना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही डाक टिकट, पूरा पता और 6 अंकों का पिन कोड लिखने से चिट्ठी बिना भटके पहुँच जाती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "मित्र को लिखे पत्र के सबसे अंत में अपना नाम और संबंध (जैसे 'तुम्हारा मित्र') लिखा जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! अनौपचारिक पत्र का पाँचवाँ और अंतिम भाग नाम व संबंध ('तुम्हारा मित्र — कबीर') होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पत्र में ‘पता और दिनांक’ लिखने के कौन-कौन से लाभ होते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पता चलता है कि पत्र किस स्थान से भेजा गया है" },
            { id: "b", text: "पता चलता है कि पत्र किस तारीख को लिखा गया है" },
            { id: "c", text: "मित्र को वापस उत्तर भेजने में सहायता मिलती है" },
            { id: "d", text: "चिट्ठी बिना डाकिए के हवा में उड़कर पहुँच जाती है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "स्थान और दिनांक से पत्र का समय, स्थान और उत्तर भेजने का पता स्पष्ट होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "चतुर गीदड़",
      description:
        "अध्याय 8 — संकट के समय घबराने के बजाय बुद्धि और सूझबूझ से जान बचाने वाले चतुर गीदड़ की लोककथा।",
      htmlContent: `
        <h2>1. पाठ का परिचय व कथा-सार</h2>
        <p><strong>‘चतुर गीदड़’</strong> एक मज़ेदार लोककथा है। एक भूखे शेर या मगरमच्छ से सामना होने पर गीदड़ डरकर रोने के बजाय अपनी <strong>हाज़िरजवाबी और बुद्धि</strong> का प्रयोग करता है (जैसे गुफा से आवाज़ आने का नाटक करना या छलावा देना), जिससे शिकारी की चाल नाकाम हो जाती है और गीदड़ सुरक्षित निकल जाता है!</p>
        <ul>
          <li>यह समझना कि संकट में धैर्य और बुद्धि शारीरिक बल से भी बड़े होते हैं।</li>
          <li><strong>विशेषण-विशेष्य</strong>, <strong>विलोम शब्द</strong> और <strong>अर्थपूर्ण वाक्य</strong> बनाना।</li>
        </ul>

        <h2>2. शब्दार्थ एवं व्याकरण तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>विलोम शब्द</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">चतुर</span></td>
              <td>चालाक, होशियार, बुद्धिमान</td>
              <td>मूर्ख</td>
            </tr>
            <tr>
              <td><span class="note-formula">संकट</span></td>
              <td>मुसीबत, कठिन समय</td>
              <td>सुख / सुरक्षा</td>
            </tr>
            <tr>
              <td><span class="note-formula">धैर्य</span></td>
              <td>धीरज, शांति से सोचना</td>
              <td>अधीरता / घबराहट</td>
            </tr>
            <tr>
              <td><span class="note-formula">पदचिह्न</span></td>
              <td>पैरों के निशान</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>

        <h2>3. मुख्य शिक्षा</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सूझबूझ सबसे बड़ी ताकत</span>
          <p>यदि हम मुसीबत में घबरा जाएँ तो सोचने की शक्ति रुक जाती है। लेकिन अगर हम आसपास के संकेतों (जैसे पैरों के निशान) को ध्यान से देखें, तो बड़ी से बड़ी मुसीबत टाली जा सकती है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — चतुराई की पहचान</span>
          <p><strong>प्रश्न:</strong> गीदड़ ने खतरा होने का अनुमान कैसे लगाया?</p>
          <p><strong>उत्तर:</strong> गीदड़ ने ध्यान से अवलोकन किया (जैसे अंदर जाने वाले पैरों के निशान थे, बाहर आने वाले नहीं, या स्थिति में कुछ अनोखा बदलाव था) और तुरंत सावधान हो गया।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — विशेषण शब्द पहचानिए</span>
          <p><strong>प्रश्न:</strong> <em>"चतुर गीदड़", "खूँखार शेर", "गहरी गुफा"</em> में विशेषण शब्द बताइए।</p>
          <p><strong>उत्तर:</strong> <strong>चतुर</strong>, <strong>खूँखार</strong> और <strong>गहरी</strong> विशेषण शब्द हैं।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — विपरीतार्थक जोड़े</span>
          <p><strong>प्रश्न:</strong> विलोम बताइए: <em>अंदर, चतुर, मित्र, निडर</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">अंदर &harr; बाहर</span>, <span class="note-formula">चतुर &harr; मूर्ख</span>, <span class="note-formula">मित्र &harr; शत्रु</span>, <span class="note-formula">निडर &harr; डरपोक</span>।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ध्यान रखें</span>
          <p>‘चतुर’ का विलोम <strong>मूर्ख</strong> होता है और इसका समानार्थी <strong>बुद्धिमान / होशियार</strong> होता है।</p>
        </div>
      `,
      questions: [
        {
          text: "‘चतुर गीदड़’ कहानी हमें संकट के समय क्या करने की सीख देती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिना सोचे-समझे भागना" },
            { id: "b", text: "शांत मन से बुद्धि और सूझबूझ का प्रयोग करना" },
            { id: "c", text: "डरकर रोने लगना" },
            { id: "d", text: "शत्रु के जाल में सीधा कूद जाना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कठिन समय में घबराने के बजाय ध्यान से देखकर बुद्धि से काम लेना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘चतुर’ शब्द का सही विलोम (उल्टा अर्थ) क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "होशियार" },
            { id: "b", text: "समझदार" },
            { id: "c", text: "मूर्ख" },
            { id: "d", text: "तेज़" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चतुर का अर्थ बुद्धिमान होता है, अतः इसका विलोम 'मूर्ख' है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘चतुर गीदड़’ में ‘चतुर’ शब्द एक संज्ञा है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'चतुर' गीदड़ की विशेषता बता रहा है, इसलिए यह विशेषण है; 'गीदड़' संज्ञा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "निम्नलिखित में से सही विलोम जोड़े चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अंदर – बाहर" },
            { id: "b", text: "मित्र – शत्रु" },
            { id: "c", text: "निडर – डरपोक" },
            { id: "d", text: "संकट – मुसीबत" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "अंदर-बाहर, मित्र-शत्रु और निडर-डरपोक विलोम हैं; संकट और मुसीबत समानार्थी शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘पदचिह्न’ शब्द का सही अर्थ क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गुफा का दरवाज़ा" },
            { id: "b", text: "पैरों के निशान" },
            { id: "c", text: "जंगल का राजा" },
            { id: "d", text: "तेज़ आवाज़" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'पद' का अर्थ पैर और 'चिह्न' का अर्थ निशान होता है, अर्थात् पैरों के निशान।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘चतुर गीदड़, खूँखार शेर, गहरी गुफा’ — इन शब्दों में विशेषण शब्द कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गीदड़, शेर, गुफा" },
            { id: "b", text: "चतुर, खूँखार, गहरी" },
            { id: "c", text: "केवल शेर" },
            { id: "d", text: "केवल गुफा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चतुर, खूँखार और गहरी संज्ञाओं की विशेषता बता रहे हैं, अतः ये विशेषण हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "चतुर गीदड़ ने मुसीबत का अनुमान कैसे लगाकर अपनी जान बचाई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिना देखे अंधेरी गुफा में दौड़कर" },
            { id: "b", text: "आसपास के संकेतों व पैरों के निशान को ध्यान से देखकर और चतुराई दिखाकर" },
            { id: "c", text: "शेर के सामने सो जाने का नाटक करके" },
            { id: "d", text: "पेड़ से पत्थर गिराकर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गीदड़ ने ध्यान से अवलोकन किया (अंदर जाने के निशान, बाहर आने के नहीं) और सूझबूझ से खुद को बचाया।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘संकट’ और ‘मुसीबत’ एक-दूसरे के समानार्थी (पर्यायवाची) शब्द हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! दोनों का अर्थ 'कठिन समय या परेशानी' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पाठ से जुड़े सही व्याकरण और शब्दार्थ के कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘धैर्य’ का अर्थ धीरज और शांति से सोचना होता है" },
            { id: "b", text: "‘चतुर’ का समानार्थी शब्द ‘बुद्धिमान / होशियार’ है" },
            { id: "c", text: "‘संकट’ का विलोम ‘सुख / सुरक्षा’ है" },
            { id: "d", text: "‘निडर’ का अर्थ ‘डरपोक’ होता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "धैर्य, चतुर और संकट के अर्थ/विलोम सही हैं; 'निडर' का विलोम 'डरपोक' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "प्रकृति पर्व – फूलदेई",
      description:
        "अध्याय 9 — उत्तराखंड के सुंदर लोकपर्व ‘फूलदेई’ की परंपरा, वसंत ऋतु का स्वागत और प्रकृति के प्रति आभार।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘प्रकृति पर्व – फूलदेई’</strong> हमें भारत के पर्वतीय राज्य <strong>उत्तराखंड</strong> की अनूठी लोक-संस्कृति से परिचित कराता है। चैत्र मास के पहले दिन (वसंत ऋतु के आगमन पर) छोटे बच्चे सुबह-सुबह ताज़े फूल—फ्योंली, बुराँश आदि—टोकरी में चुनते हैं और हर घर की देहरी (चौखट) पर फूल चढ़ाकर सुख-समृद्धि के गीत गाते हैं।</p>
        <ul>
          <li>फूलदेई पर्व का स्थान (उत्तराखंड), समय (चैत्र/वसंत) और रीति-रिवाज जानना।</li>
          <li>प्रकृति-प्रेम, लोकगीत और <strong>योजक चिह्न (-) वाले शब्द-युग्म</strong> सीखना।</li>
        </ul>

        <h2>2. पर्व से जुड़े शब्दार्थ तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>विशेष बात</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">देहरी / देली</span></td>
              <td>घर के मुख्य द्वार की चौखट</td>
              <td>बच्चे यहाँ ताज़े फूल व चावल रखते हैं</td>
            </tr>
            <tr>
              <td><span class="note-formula">फ्योंली व बुराँश</span></td>
              <td>पहाड़ी वसंत के सुंदर फूल</td>
              <td>बुराँश उत्तराखंड का राज्य वृक्ष/फूल है</td>
            </tr>
            <tr>
              <td><span class="note-formula">घोघा माता</span></td>
              <td>फूलों की देवी का प्रतीक</td>
              <td>बच्चे लोकगीतों में सम्मान से गाते हैं</td>
            </tr>
            <tr>
              <td><span class="note-formula">चैत्र मास</span></td>
              <td>भारतीय वर्ष का पहला महीना (मार्च-अप्रैल)</td>
              <td>वसंत ऋतु का सुंदर समय</td>
            </tr>
          </tbody>
        </table>

        <h2>3. सांस्कृतिक महत्व</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">बच्चों का अपना पर्यावरण पर्व</span>
          <p>फूलदेई मुख्य रूप से बच्चों द्वारा मनाया जाने वाला पर्व है। बदले में बड़े उन्हें गुड़, चावल, या मिठाई देते हैं, जिससे मिल-जुलकर रहने की भावना और प्रकृति के प्रति आभार मजबूत होता है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — पर्व के बारे में</span>
          <p><strong>प्रश्न:</strong> फूलदेई किस राज्य का प्रमुख प्रकृति पर्व है और यह किस मौसम में मनाया जाता है?</p>
          <p><strong>उत्तर:</strong> फूलदेई <strong>उत्तराखंड</strong> का प्रमुख लोकपर्व है, जो <strong>वसंत ऋतु (चैत्र माह)</strong> की शुरुआत में मनाया जाता है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — शब्द-युग्म पहचानिए</span>
          <p><strong>प्रश्न:</strong> पाठ से मिलते-जुलते तीन युग्म शब्द लिखिए।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">सुबह-सुबह</span>, <span class="note-formula">रंग-बिरंगे</span>, <span class="note-formula">सुख-समृद्धि</span>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — अन्य प्रकृति पर्व</span>
          <p><strong>प्रश्न:</strong> भारत के दो अन्य फसल या प्रकृति से जुड़े पर्वों के नाम बताइए।</p>
          <p><strong>उत्तर:</strong> पोंगल (तमिलनाडु), बैसाखी (पंजाब), या बिहू (असम)।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>फूलदेई में बच्चे घर की <strong>देहरी</strong> पर फूल चढ़ाते हैं—इसी से इसका नाम ‘फूल + देई (देहरी)’ पड़ा है!</p>
        </div>
      `,
      questions: [
        {
          text: "‘फूलदेई’ मुख्य रूप से भारत के किस राज्य का प्रसिद्ध प्रकृति पर्व है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केरल" },
            { id: "b", text: "उत्तराखंड" },
            { id: "c", text: "गुजरात" },
            { id: "d", text: "राजस्थान" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "फूलदेई उत्तराखंड में चैत्र माह (वसंत) के आगमन पर मनाया जाने वाला सुंदर लोकपर्व है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "फूलदेई के दिन बच्चे घरों की देहरी (चौखट) पर ताज़े फूल चढ़ाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बच्चे टोकरी में फ्योंली, बुराँश आदि फूल चुनकर हर घर की देहरी पर सजाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "फूलदेई पर्व से जुड़े सही तथ्य चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "यह वसंत ऋतु के स्वागत में मनाया जाता है।" },
            { id: "b", text: "इसमें बच्चे लोकगीत गाकर सबकी खुशहाली की कामना करते हैं।" },
            { id: "c", text: "बदले में घरों से बच्चों को चावल, गुड़ या भेंट मिलती है।" },
            { id: "d", text: "इस दिन पटाखे फोड़कर पेड़ काटे जाते हैं।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "फूलदेई फूलों, गीतों, वसंत और प्रकृति के सम्मान का पर्व है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘सुबह-सुबह’ और ‘रंग-बिरंगे’ किस प्रकार के शब्द हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शब्द-युग्म (जोड़े वाले शब्द)" },
            { id: "b", text: "अंग्रेज़ी शब्द" },
            { id: "c", text: "केवल सर्वनाम" },
            { id: "d", text: "संख्या शब्द" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "योजक चिह्न (-) से जुड़े ऐसे शब्द 'शब्द-युग्म' कहलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "फूलदेई पर्व में प्रयुक्त ‘देहरी / देली’ शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पहाड़ की चोटी" },
            { id: "b", text: "घर के मुख्य द्वार की चौखट" },
            { id: "c", text: "फूलों की माला" },
            { id: "d", text: "चावल की बोरी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "देहरी का अर्थ घर के मुख्य दरवाज़े की चौखट होता है, जहाँ बच्चे फूल और चावल चढ़ाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘फ्योंली’ और ‘बुराँश’ क्या हैं जिनका प्रयोग बच्चे फूलदेई के दिन करते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पहाड़ी नदियों के नाम" },
            { id: "b", text: "उत्तराखंड के पहाड़ी वसंत के सुंदर फूल" },
            { id: "c", text: "मिट्टी के बर्तन" },
            { id: "d", text: "सर्दियों के खेल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "फ्योंली और बुराँश वसंत ऋतु में खिलने वाले पहाड़ी फूल हैं (बुराँश उत्तराखंड का राज्य वृक्ष/फूल भी है)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "इस पर्व का नाम ‘फूलदेई’ क्यों पड़ा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि इस दिन केवल मिठाई बाँटी जाती है" },
            { id: "b", text: "क्योंकि बच्चे घरों की देहरी (देली) पर ताज़े फूल चढ़ाते हैं (फूल + देई)" },
            { id: "c", text: "क्योंकि इस दिन कोई फूल नहीं खिलता" },
            { id: "d", text: "क्योंकि यह सिर्फ वर्षा ऋतु में आता है" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घर की देहरी पर फूल चढ़ाने की परंपरा के कारण इस पर्व को 'फूलदेई' कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "चैत्र मास भारतीय वर्ष का पहला महीना (मार्च-अप्रैल) होता है जब वसंत ऋतु का स्वागत किया जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! चैत्र माह से भारतीय नववर्ष और वसंत के फूलों भरे मौसम की शुरुआत होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भारत के अन्य फसल या प्रकृति से जुड़े प्रसिद्ध पर्व चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पोंगल (तमिलनाडु)" },
            { id: "b", text: "बैसाखी (पंजाब)" },
            { id: "c", text: "बिहू (असम)" },
            { id: "d", text: "कंप्यूटर परीक्षा दिवस" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पोंगल, बैसाखी और बिहू भारत के प्रमुख फसल/प्रकृति पर्व हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "रस्साकशी",
      description:
        "अध्याय 10 — पारंपरिक खेल ‘रस्साकशी’ (Tug of War) के माध्यम से टीम भावना, तालमेल और खेल-भावना पर आधारित कविता।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘रस्साकशी’</strong> एक उत्साह से भरी कविता और खेल-प्रसंग है। इसमें दो टीमें एक मोटी रस्सी को दोनों छोर से पकड़कर अपनी ओर खींचती हैं। जो टीम तालमेल (<em>‘हैय्या हो’</em> के साथ एक साथ ज़ोर लगाकर) से खींचती है, वही जीतती है!</p>
        <ul>
          <li>खेल-भावना, शारीरिक शक्ति और सामूहिक तालमेल का महत्व समझना।</li>
          <li><strong>विराम चिह्न</strong> (पूर्ण विराम ‘।’, विस्मयादिबोधक ‘!’) और <strong>ध्वन्यात्मक शब्द</strong> सीखना।</li>
        </ul>

        <h2>2. शब्दार्थ व खेल शब्दावली तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>खेल में महत्व</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">रस्साकशी</span></td>
              <td>रस्सी खींचने का खेल</td>
              <td>दो बराबर दलों के बीच होता है</td>
            </tr>
            <tr>
              <td><span class="note-formula">तालमेल</span></td>
              <td>एक साथ मिलकर सही समय पर काम करना</td>
              <td>सभी खिलाड़ियों का एक साथ ज़ोर लगाना</td>
            </tr>
            <tr>
              <td><span class="note-formula">पाला / रेखा</span></td>
              <td>मैदान के बीच खींची गई सीमा रेखा</td>
              <td>जिसके पार खींचने पर जीत तय होती है</td>
            </tr>
            <tr>
              <td><span class="note-formula">हौसला</span></td>
              <td>उत्साह, हिम्मत</td>
              <td>टीम के साथियों का मनोबल बढ़ाना</td>
            </tr>
          </tbody>
        </table>

        <h2>3. खेल का सुनहरा नियम</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सच्ची खेल-भावना (Sportsmanship)</span>
          <p>रस्साकशी में हार या जीत से अधिक ज़रूरी है—खेल के नियमों का पालन करना, एक-दूसरे को चोट न पहुँचाना और खेल के बाद विजेता टीम को बधाई देना!</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — जीत का रहस्य</span>
          <p><strong>प्रश्न:</strong> रस्साकशी के खेल में कौन-सी टीम जीतती है?</p>
          <p><strong>उत्तर:</strong> जिस टीम के सभी खिलाड़ी आपसी <strong>तालमेल</strong> और पूरे <strong>एकता-बल</strong> से एक ही समय पर रस्सी खींचते हैं, वही टीम जीतती है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — मैदानी बनाम घर के अंदर के खेल</span>
          <p><strong>प्रश्न:</strong> अलग-अलग छांटिए: <em>रस्साकशी, शतरंज, कबड्डी, लूडो, खो-खो</em>।</p>
          <p><strong>उत्तर:</strong> <strong>मैदानी (बाहरी) खेल:</strong> रस्साकशी, कबड्डी, खो-खो। <strong>घर के अंदर (इंडोर) खेल:</strong> शतरंज, लूडो।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — विराम चिह्न लगाइए</span>
          <p><strong>प्रश्न:</strong> सही चिह्न (। / !) लगाइए: (क) ज़ोर लगाओ, हैय्या हो__ (ख) दोनों टीमें मैदान में खड़ी हैं__</p>
          <p><strong>उत्तर:</strong> (क) <strong>!</strong> (उत्साह का भाव), (ख) <strong>।</strong> (सामान्य कथन)।</p>
        </div>

        <h2>5. सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">खेल सुरक्षा</span>
          <p>रस्साकशी कभी भी अचानक रस्सी छोड़कर नहीं खेलना चाहिए, वरना दूसरी टीम के साथी गिर सकते हैं!</p>
        </div>
      `,
      questions: [
        {
          text: "‘रस्साकशी’ किस प्रकार का खेल है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अकेले बैठकर खेलने वाला खेल" },
            { id: "b", text: "दो टीमों द्वारा रस्सी खींचकर खेला जाने वाला सामूहिक खेल" },
            { id: "c", text: "पानी के भीतर तैरने का खेल" },
            { id: "d", text: "कंप्यूटर पर खेला जाने वाला खेल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रस्साकशी में दो टीमें एक मजबूत रस्सी को अपनी ओर खींचती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रस्साकशी जीतने के लिए खिलाड़ियों का एक साथ तालमेल से ज़ोर लगाना ज़रूरी है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "टीमवर्क और तालमेल से लगाया गया सामूहिक बल ही जीत दिलाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से कौन-कौन से खेल खुले मैदान (आउटडोर) में खेले जाते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रस्साकशी" },
            { id: "b", text: "खो-खो" },
            { id: "c", text: "कबड्डी" },
            { id: "d", text: "शतरंज" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "रस्साकशी, खो-खो और कबड्डी मैदानी खेल हैं, जबकि शतरंज घर के अंदर खेला जाने वाला बोर्ड गेम है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हिंदी वाक्य समाप्त होने पर अंत में कौन-सा विराम चिह्न लगाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पूर्ण विराम (।)" },
            { id: "b", text: "प्रश्नवाचक (?)" },
            { id: "c", text: "योजक (-)" },
            { id: "d", text: "अल्प विराम (,)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सामान्य हिंदी वाक्य के अंत में पूर्ण विराम (।) लगाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रस्साकशी के खेल में ‘पाला / रेखा’ क्या होती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रस्सी का रंग" },
            { id: "b", text: "मैदान के बीच खींची गई सीमा रेखा, जिसके पार खींचने पर जीत तय होती है" },
            { id: "c", text: "खिलाड़ियों की टोपी" },
            { id: "d", text: "सीटी की आवाज़" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बीच में बनी पाला/सीमा रेखा के पार विरोधी टीम को खींच लेने वाली टीम विजेता बनती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘ज़ोर लगाओ, हैय्या हो__’ — उत्साह व जोश दर्शाने वाले इस वाक्य के अंत में कौन-सा विराम चिह्न लगेगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विस्मयादिबोधक चिह्न (!)" },
            { id: "b", text: "प्रश्नवाचक चिह्न (?)" },
            { id: "c", text: "योजक चिह्न (-)" },
            { id: "d", text: "शून्य (0)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जोश, उत्साह या आश्चर्य के भाव प्रकट करने वाले वाक्य के अंत में विस्मयादिबोधक चिह्न (!) लगता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "रस्साकशी खेलते समय कौन-सी सुरक्षा सावधानी हमेशा रखनी चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खेल के बीच में अचानक रस्सी छोड़ देनी चाहिए" },
            { id: "b", text: "कभी भी अचानक रस्सी छोड़कर नहीं भागना चाहिए, वरना दूसरी टीम के साथी गिर सकते हैं" },
            { id: "c", text: "एक टीम में 1 और दूसरी टीम में 10 खिलाड़ी होने चाहिए" },
            { id: "d", text: "पत्थरों से भरे मैदान पर दौड़ना चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "अचानक रस्सी छोड़ने से विरोधी टीम संतुलन खोकर गिर सकती है और चोट लग सकती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "शतरंज और लूडो खुले मैदान में रस्सी खींचकर खेले जाने वाले आउटडोर खेल हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ग़लत! शतरंज और लूडो घर के अंदर (इंडोर) खेले जाने वाले बोर्ड खेल हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सच्ची खेल-भावना (Sportsmanship) के सही उदाहरण चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "खेल के नियमों का ईमानदारी से पालन करना" },
            { id: "b", text: "एक-दूसरे को चोट न पहुँचाना" },
            { id: "c", text: "खेल समाप्त होने पर विजेता टीम को बधाई देना" },
            { id: "d", text: "हार जाने पर दूसरी टीम से झगड़ा करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नियमों का पालन, सुरक्षा का ध्यान और विजेता को बधाई देना सच्ची खेल-भावना है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "एक जादुई पिटारा",
      description:
        "अध्याय 11 — पहेलियों, कल्पनाशक्ति और रोचक अनोखे शब्दों के ‘जादुई पिटारे’ से सोचने व बूझने की क्षमता बढ़ाने वाला पाठ।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘एक जादुई पिटारा’</strong> वीणा पुस्तक का अंतिम और बेहद मनोरंजक पाठ है! इसमें एक ऐसे अनोखे पिटारे (बक्से) की कल्पना की गई है जिसमें मज़ेदार <strong>पहेलियाँ, कहानियाँ, खेल और कल्पना की अनमोल चीज़ें</strong> भरी हैं। पहेलियाँ बूझने से हमारी बुद्धि तेज़ होती है और शब्दों की पकड़ मजबूत बनती है।</p>
        <ul>
          <li>तर्कपूर्ण पहेलियों (Riddles) को ध्यान से पढ़कर सही उत्तर खोजना।</li>
          <li><strong>संयुक्ताक्षर</strong>, नए <strong>तुकांत शब्द</strong> और रचनात्मक वाक्य बनाना।</li>
        </ul>

        <h2>2. शब्दार्थ व पहेली संग्रह तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द / पहेली संकेत</th>
              <th>अर्थ / उत्तर</th>
              <th>कैसे पहचाना?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">पिटारा</span></td>
              <td>बंद टोकरी या संदूक जिसमें चीज़ें रखी जाती हैं</td>
              <td>जादूगर या दादी-नानी के किस्सों वाला बक्सा</td>
            </tr>
            <tr>
              <td><em>"पंख नहीं पर उड़ती हूँ, हाथ नहीं पर लड़ती हूँ"</em></td>
              <td><strong>पतंग</strong></td>
              <td>धागे के सहारे आसमान में उड़ती है</td>
            </tr>
            <tr>
              <td><em>"तीन अक्षर का मेरा नाम, उल्टा-सीधा एक समान"</em></td>
              <td><strong>जहाज / नयन / कनक</strong></td>
              <td>आगे और पीछे दोनों तरफ से पढ़ने पर समान</td>
            </tr>
            <tr>
              <td><em>"गोल-गोल मैं चमकूँ रात, तारे रहते मेरे साथ"</em></td>
              <td><strong>चाँद</strong></td>
              <td>रात के आकाश में तारों संग चमकता है</td>
            </tr>
          </tbody>
        </table>

        <h2>3. कल्पना और जिज्ञासा की शक्ति</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पहेलियाँ क्यों खेलनी चाहिए?</span>
          <p>पहेलियाँ शब्दों को ध्यान से पढ़ने, छिपे हुए संकेतों को जोड़ने और नए ढंग से सोचने की कला सिखाती हैं।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — मज़ेदार पहेली बूझिए</span>
          <p><strong>प्रश्न:</strong> <em>"लाल डिब्बा और उसमें पीले-पीले दाने, पक्षी भी आते इसे बड़े चाव से खाने।"</em> बताओ क्या?</p>
          <p><strong>उत्तर:</strong> <strong>अनार</strong> (या लाल मिर्च)।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — उल्टा-सीधा एक समान शब्द</span>
          <p><strong>प्रश्न:</strong> ऐसे तीन हिंदी शब्द लिखिए जो बाएँ और दाएँ दोनों तरफ से एक जैसे पढ़े जाएँ।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">नयन</span>, <span class="note-formula">कनक</span>, <span class="note-formula">जलज</span> (कमल)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — शब्द-भंडार (संयुक्ताक्षर)</span>
          <p><strong>प्रश्न:</strong> ‘प्यारा’, ‘डिब्बा’, ‘बच्चा’ जैसे दो और द्वित्व/संयुक्त अक्षर वाले शब्द लिखिए।</p>
          <p><strong>उत्तर:</strong> <strong>पत्ता</strong>, <strong>लड्डू</strong>, <strong>चिट्ठी</strong>।</p>
        </div>

        <h2>5. पुनरावृत्ति बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">अंतिम सुझाव</span>
          <p>पहेली का उत्तर देने से पहले हर शब्द का संकेत (जैसे <em>आकार, रंग, काम, अक्षरों की संख्या</em>) ध्यान से ज़रूर पढ़ें!</p>
        </div>
      `,
      questions: [
        {
          text: "‘पिटारा’ शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खुला मैदान" },
            { id: "b", text: "ढक्कन वाला बक्सा या बंद टोकरी" },
            { id: "c", text: "ऊँचा पहाड़" },
            { id: "d", text: "गहरी नदी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पिटारा बांस या लकड़ी का बंद बक्सा या टोकरी होता है जिसमें खास चीज़ें संभालकर रखी जाती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पहेली बूझिए: 'तीन अक्षर का मेरा नाम, उल्टा-सीधा एक समान — आँखों को भी कहते मुझे।' बताओ कौन?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कमल" },
            { id: "b", text: "नयन" },
            { id: "c", text: "किताब" },
            { id: "d", text: "बादल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'नयन' को आगे या पीछे से पढ़ने पर 'नयन' ही बनता है और इसका अर्थ आँख होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पहेलियाँ हल करने से सोचने और समझने की शक्ति तेज़ होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पहेलियाँ बच्चों में कल्पना, अवलोकन और तर्क शक्ति को बढ़ाती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखित में से कौन-कौन से शब्द उल्टा और सीधा दोनों ओर से एक समान पढ़े जाते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "नयन" },
            { id: "b", text: "कनक" },
            { id: "c", text: "जलज" },
            { id: "d", text: "सूरज" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नयन, कनक और जलज दोनों तरफ से समान हैं; 'सूरज' को उल्टा पढ़ने पर 'जरूस' बनेगा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पहेली बूझिए: 'पंख नहीं पर उड़ती हूँ, हाथ नहीं पर लड़ती हूँ।' बताओ कौन?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चिड़िया" },
            { id: "b", text: "पतंग" },
            { id: "c", text: "मछली" },
            { id: "d", text: "पेंसिल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पतंग के पंख या हाथ नहीं होते, फिर भी वह धागे के सहारे आसमान में उड़ती और पेंच लड़ाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पहेली बूझिए: 'लाल डिब्बा और उसमें पीले-पीले दाने, पक्षी भी आते इसे बड़े चाव से खाने।' बताओ क्या?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चाँद" },
            { id: "b", text: "अनार (या लाल मिर्च)" },
            { id: "c", text: "जहाज" },
            { id: "d", text: "पिटारा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "अनार या लाल मिर्च लाल आवरण के भीतर छोटे-छोटे दानों से भरी होती है जिसे पक्षी भी चाव से खाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘प्यारा’, ‘डिब्बा’, ‘बच्चा’ की तरह किस विकल्प में सभी शब्द द्वित्व या संयुक्ताक्षर वाले हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जल, कल, फल" },
            { id: "b", text: "पत्ता, लड्डू, चिट्ठी" },
            { id: "c", text: "राम, आम, काम" },
            { id: "d", text: "नयन, कनक, जलज" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पत्ता (त्त), लड्डू (ड्ड) और चिट्ठी (ट्ठ) में आधे और पूरे अक्षर एक साथ आए हैं (संयुक्ताक्षर/द्वित्व)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "पहेली ‘गोल-गोल मैं चमकूँ रात, तारे रहते मेरे साथ’ का सही उत्तर ‘सूरज’ है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ग़लत! रात में तारों के साथ गोल-गोल चमकने वाला ‘चाँद’ होता है, सूरज नहीं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पहेली हल करते समय हमें किन संकेतों पर ध्यान देना चाहिए?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वस्तु का रंग और आकार" },
            { id: "b", text: "वस्तु का काम या व्यवहार" },
            { id: "c", text: "अक्षरों की संख्या या उल्टा-सीधा क्रम" },
            { id: "d", text: "पहेली पढ़े बिना ही कोई भी शब्द बोल देना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "रंग, आकार, कार्य और अक्षर-संकेतों को जोड़कर ही सही पहेली का उत्तर खोजा जाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
