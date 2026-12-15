import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS8_SANSKRIT: SeedSubjectSpec = {
  name: "Sanskrit",
  description:
    "दीपकम् (NCERT Class 8 Deepakam) — वैदिक-प्रार्थना, पञ्चतन्त्र-हितोपदेश-कथाः, सुभाषितानि, गोपबन्धुचरितम्, गीतामृतम्, डिजिभारतम्, ईशान्यभारतम्, आयुर्वेदीय-स्वास्थ्यम्, सन्धिः, समासः, प्रत्ययाः तथा वर्णोच्चारण-शिक्षा।",
  books: [
    {
      title: "Class 8 Deepakam Sanskrit — Complete Patha, Anvaya & Vyakaran Handbook",
      author: "EduPulse Sanskrit Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Sanskrit",
      description:
        "Downloadable study handbook covering all 13 chapters of NCERT Class 8 Deepakam with transliterated shlokas, anvaya, vocabulary, Sandhi/Samasa/Pratyaya tables, and Paniniya Varnoccharana phonetics.",
      fileName: "class8-deepakam-sanskrit-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Deepakam Chapters 1 to 6 (Themes & Morals)",
          lines: [
            "1. Sangachchhadhvam Samvadadhvam (Rigveda 10.191): Vedic hymn praying for collective harmony, shared speech, united minds, and common resolve.",
            "2. Alpanamapi Vastunam Samhatih Karyasadhika: Panchatantra fable where a sparrow, woodpecker, bee, and frog unite to defeat a destructive wild elephant.",
            "3. Subhashitarasam Pitva Jivanam Saphalam Kuru: Moral couplets celebrating knowledge, humility, friendship, perseverance, and sweet speech.",
            "4. Pranamyah Deshabhakto'yam Gopabandhur Mahamanah: Biography of Utkalamani Gopabandhu Das of Odisha—compassion during floods, Satyabadi school, and selfless patriotism.",
            "5. Gita Sugita Kartavya: Bhagavad Gita essentials—nishkama karma ('Karmanye vadhikaraste'), equanimity ('Samatvam yoga uchyate'), and steady wisdom.",
            "6. Digibharatam - Yugaparivartanam: Essay on Digital India—e-learning, e-banking, e-health, paperless governance, and tree conservation.",
          ],
        },
        {
          heading: "Part II: Deepakam Chapters 7 to 13 (Culture, Health, Stories & Phonetics)",
          lines: [
            "7. Manjulamanjusha Sundarasurabhasha: Celebrating Sanskrit's poetic beauty, scientific word-building, and witty Prahelikas (riddles).",
            "8. Pashyata Konamaishanyam Bharatasya Manoharam: Travelogue across India's North-East ('Ashtalakshmi'—Seven Sisters + Sikkim): Kaziranga, Loktak, Hornbill, Living Root Bridges.",
            "9. Ko'ruk? (Who is Healthy?): Vagbhata's timeless Ayurvedic answer—'Hitabhuk, Mitabhuk, Ritubhuk' (wholesome food, moderate portions, seasonal eating).",
            "10 & 11. Sannimitte Varam Tyagah (Parts A & B): Hitopadesha tale of noble guard Viravara's supreme loyalty to King Shudraka and divine restoration.",
            "12. Samyagvarnaprayogena Brahmaloke Mahiyate: Importance of accurate Sanskrit grammar, pronunciation, and word-choice (Panini/Patanjali tradition).",
            "13. Varnoccharana-Shiksha 1: Eight articulatory places (Kanthah, Talu, Murdha, Dantah, Oshthau, Nasika, Jihvamulam, Urah) and Abhyantara/Bahya Prayatna.",
          ],
        },
        {
          heading: "Class 8 Sanskrit Grammar Quick Sheet",
          lines: [
            "1. Sandhi: Purvarupa (ko + aruk = ko'ruk), Yan (iti + adi = ityadi), Visarga (manah + harah = manoharah), Dirgha/Guna.",
            "2. Pratyayas: Ktva (patitva), Lyap (pranamya), Tumun (pathitum), Shatri/Shanach, Tavya/Aniyar.",
            "3. Samasa: Tatpurusha (deshabhaktah), Dvigu (ashtalakshmi), Dvandva, Karmadharaya (mahamanah).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 8 Sanskrit (Deepakam) — Chapters 1 to 6 Assessment",
      description:
        "Term I assessment covering संगच्छध्वं संवदध्वम्, संहतिः कार्यसाधिका, सुभाषितरसम्, गोपबन्धुः, गीता सुगीता, तथा डिजिभारतम्।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "संगच्छध्वं संवदध्वम्",
        "अल्पानामपि वस्तूनां संहतिः कार्यसाधिका",
        "सुभाषितरसं पीत्वा जीवनं सफलं कुरु",
        "प्रणम्यो देशभक्तोऽयं गोपबन्धुर्महामनाः",
        "गीता सुगीता कर्तव्या",
        "डिजिभारतम् - युगपरिवर्तनम्",
      ],
    },
    {
      title: "Class 8 Sanskrit (Deepakam) — Chapters 7 to 13 Assessment",
      description:
        "Term II assessment covering सुरभाषा, ईशान्यभारतम्, कोऽरुक्?, सन्निमित्ते वरं त्यागः (क-ख), सम्यग्वर्णप्रयोगः, तथा वर्णोच्चारण-शिक्षा।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "मञ्जुलमञ्जूषा सुन्दरसुरभाषा",
        "पश्यत कोणमैशान्यं भारतस्य मनोहरम्",
        "कोऽरुक्?",
        "सन्निमित्ते वरं त्यागः (क-भागः)",
        "सन्निमित्ते वरं त्यागः (ख-भागः)",
        "सम्यग्वर्णप्रयोगेण ब्रह्मलोके महीयते",
        "वर्णोच्चारण-शिक्षा १",
      ],
    },
  ],
  chapters: [
    {
      title: "संगच्छध्वं संवदध्वम्",
      description:
        "ऋग्वेदस्य (10.191) संगठनसूक्तम् — परस्पर-सद्भावः, एकमत्यम्, सम्यक् संवादः, तथा राष्ट्रस्य सामूहिकी उन्नतिः।",
      htmlContent: `
        <h2>1. पाठ-परिचयः एवं वैदिक-प्रार्थना (Introduction)</h2>
        <p><strong>'संगच्छध्वं संवदध्वम्'</strong> ऋग्वेदस्य (मण्डल 10, सूक्त 191) प्रसिद्धं संगठनसूक्तम् अस्ति। अस्मिन् मन्त्रे सर्वे जनाः परस्परं मिलित्वा चलन्तु, मधुरं वदन्तु, एकचित्ताः भवन्तु तथा राष्ट्रस्य समाजस्य च कल्याणाय सहकार्यं कुर्वन्तु इति उदात्तं प्रार्थनागीतम् उपदिश्यते।</p>

        <h2>2. मूलमन्त्रः, अन्वयः एवं शब्दार्थ-तालिका</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मूलमन्त्रः (Rigveda 10.191.2)</span>
          <p><span class="note-formula">संगच्छध्वं संवदध्वं सं वो मनांसि जानताम्। देवा भागं यथा पूर्वे संजानाना उपासते।।</span></p>
          <p><strong>अन्वयः एवं भावार्थः:</strong> यूयं सर्वे मिलित्वा गच्छत (संगच्छध्वम्), एकस्वरेण मधुरं वदत (संवदध्वम्), युष्माकं मनांसि परस्परं सम्यक् जानन्तु—यथा प्राचीनकाले देवाः स्व-स्व भागं प्रेमभावेन मिलित्वा स्वीकृतवन्तः।</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>अर्थः (Meaning)</th>
              <th>व्याकरण-टिप्पणी</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>संगच्छध्वम्</strong></td><td>मिलित्वा चलत (Walk together)</td><td>सम् + गम् + लोट् लकारः, मध्यमपुरुषः बहुवचनम् (आत्मनेपदम्)</td></tr>
            <tr><td><strong>संवदध्वम्</strong></td><td>मिलित्वा वदत (Speak in harmony)</td><td>सम् + वद् + लोट् लकारः, म.पु. बहुवचनम्</td></tr>
            <tr><td><strong>वः (वो)</strong></td><td>युष्माकम् (तुम्हारे / Your)</td><td>युष्मद् (षष्ठी बहुवचन-वैकल्पिकरूपम्)</td></tr>
            <tr><td><strong>समानः आकूतिः</strong></td><td>समानः संकल्पः (Unified resolve)</td><td>'समानो व आकूतिः समाना हृदयानि वः'</td></tr>
          </tbody>
        </table>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — एकपदेन उत्तरत</span>
          <p><strong>प्रश्नः:</strong> सर्वेषां मनांसि कीदृशानि स्युः? (कैसे हों?)<br/>
          <strong>उत्तरम्:</strong> <span class="note-formula">समानम् / संजानानानि</span> (परस्परं परिचितानि एकचित्तानि च)।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — सन्धि-विच्छेदः</span>
          <p>संगच्छध्वम् = <strong>सम् + गच्छध्वम्</strong> (अनुस्वारसन्धिः) | यथा पूर्वे = अव्यय + विशेषणम् | समानो वः = <strong>समानः + वः</strong> (विसर्ग-उत्वसन्धिः)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — जीवन-मूल्यम्</span>
          <p>विद्यालय-परिवारे, क्रीडांगणे राष्ट्रनिर्माणे च मतभेदं त्यक्त्वा <strong>'एकता + संवादः + समानलक्ष्यम्'</strong> सफलतायाः त्रिसूत्रम् अस्ति।</p>
        </div>

        <h2>4. परीक्षा-संकेतः (Exam Tip)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">स्मरणीयम्</span>
          <ul>
            <li>सूक्तस्य स्रोतः <strong>ऋग्वेदः</strong> अस्ति तथा <strong>'वः'</strong> इत्यस्य अर्थः 'युष्माकम्' (तुम्हारे) भवति।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'संगच्छध्वं संवदध्वम्' इति वैदिकमन्त्रः कस्मात् वेदात् उद्धृतः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सामवेदात्" },
            { id: "b", text: "ऋग्वेदात् (10.191)" },
            { id: "c", text: "आयुर्वेदात्" },
            { id: "d", text: "नाट्यशास्त्रात्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "संगठनसूक्तम् ऋग्वेदस्य दशममण्डलस्य अन्तिमं (191) सूक्तम् अस्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मन्त्रे प्रयुक्तस्य 'संगच्छध्वम्' इति पदस्य कः अर्थः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पृथक्-पृथक् गच्छत" },
            { id: "b", text: "मिलित्वा सह चलत (Walk together)" },
            { id: "c", text: "तूष्णीं तिष्ठत" },
            { id: "d", text: "कलहं कुरुत" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "सम् (सह) + गच्छध्वम् (चलत) = मिलित्वा चलत।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मन्त्रे 'समानो व आकूतिः' इत्यत्र 'आकूतिः' शब्दस्य अर्थः संकल्पः (उद्देश्यः) भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। 'आकूतिः' अर्थात् अभिप्रायः वा संकल्पः।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संगठनसूक्तस्य प्रमुख-सन्देशान् चिनुत (Select ALL correct messages):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सर्वे मिलित्वा सहकार्यं कुर्युः" },
            { id: "b", text: "सर्वेषां हृदयानि मनांसि च एकतायुक्तानि स्युः" },
            { id: "c", text: "मधुर-संवादेन परस्पर-सद्भावः वर्धते" },
            { id: "d", text: "केवलं स्वार्थेन कलहः कर्तव्यः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) वैदिक-एकतायाः मूलभावाः सन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मन्त्रे प्रयुक्तस्य 'संवदध्वम्' इति क्रियापदस्य कः अर्थः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तूष्णीम् उपविशत (Sit silently)" },
            { id: "b", text: "परस्परं विवादं कुरुत (Quarrel)" },
            { id: "c", text: "मिलित्वा मधुरं वदत (Speak in harmony)" },
            { id: "d", text: "गृहं प्रति गच्छत (Go home)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'सम्' (सह/मिलित्वा) + 'वदध्वम्' (वदत) इत्यस्य अर्थः 'मिलित्वा एकस्वरेण मधुरं वदत' इति अस्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'समानो वः' इति पदे शुद्धः सन्धि-विच्छेदः तथा 'वः' पदस्य व्याकरण-परिचयः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "समान + ओवः; अस्मद् प्रथमा एकवचनम्" },
            { id: "b", text: "समानः + वः (विसर्ग-उत्वसन्धिः); 'वः' = युष्मद् षष्ठी बहुवचनम् (तुम्हारे)" },
            { id: "c", text: "समानौ + वः; तद् सप्तमी बहुवचनम्" },
            { id: "d", text: "सम् + अनोवः; अव्ययपदम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'समानः + वः' इत्यत्र विसर्गस्य उत्व-सन्धिना 'समानो वः' भवति तथा 'वः' युष्मद्-शब्दस्य षष्ठी-बहुवचन-वैकल्पिकरूपं ('युष्माकम्') अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथनम् (A): संगठनसूक्ते 'संगच्छध्वम्' 'संवदध्वम्' इत्यादीनि पदानि लोट्-लकारे प्रयुक्तानि सन्ति। कारणम् (R): लोट्-लकारस्य प्रयोगः प्रार्थना, आदेशः, आशीर्वादः वा सामूहिक-प्रेरणार्थे क्रियते।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A तथा R उभे सत्ये स्तः, R च A इत्यस्य समुचितं कारणम् अस्ति" },
            { id: "b", text: "A तथा R उभे सत्ये स्तः, किन्तु R, A इत्यस्य कारणं नास्ति" },
            { id: "c", text: "A सत्यम् अस्ति, किन्तु R असत्यम् अस्ति" },
            { id: "d", text: "A असत्यम् अस्ति, किन्तु R सत्यम् अस्ति" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "ऋग्वेदस्य एतत् प्रार्थनागीतं सर्वेषां मिलित्वा चलन-संवादाय प्रेरयति, अतः अत्र लोट्-लकारः मध्यमपुरुषः बहुवचनम् (आत्मनेपदम्) प्रयुक्तम्।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'संगच्छध्वम्' इति पदे 'सम् + गम्' धातुः लङ्-लकारे (भूतकाले) प्रयुक्तः अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। अत्र 'सम् + गम्' धातोः लोट्-लकारस्य मध्यमपुरुष-बहुवचनम् (आत्मनेपदम्) रूपं प्रयुक्तम् अस्ति, न तु लङ्-लकारः।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संगठनसूक्तस्य व्याकरणं भावार्थं च आश्रित्य शुद्धानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'संगच्छध्वम्' पदे 'सम् + गच्छध्वम्' (अनुस्वारसन्धिः) अस्ति" },
            { id: "b", text: "यथा पूर्वे देवाः स्व-स्व भागं प्रेमभावेन स्वीकृतवन्तः, तथैव मनुष्याः अपि मिलित्वा कार्यं कुर्युः" },
            { id: "c", text: "सूक्ते प्रयुक्तं 'वः' पदं 'अस्मद्' (हमारा) इत्यस्य रूपम् अस्ति" },
            { id: "d", text: "एकता + संवादः + समानलक्ष्यम् इति सफलतायाः त्रिसूत्रम् अस्ति" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (d) शुद्धानि कथनानि सन्ति; 'वः' इति युष्मद् ('युष्माकम्' = तुम्हारे) शब्दस्य रूपम् अस्ति (c असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "अल्पानामपि वस्तूनां संहतिः कार्यसाधिका",
      description:
        "पञ्चतन्त्रस्य प्रसिद्धा कथा — एकस्य दुष्टगजस्य मदोन्मत्ततायां चटका, काष्ठकूटः, मक्षिका, मण्डूकश्च मिलित्वा कथं विजयं प्राप्नुवन्ति।",
      htmlContent: `
        <h2>1. कथा-सारः एवं नीतिवाक्यम् (Story Summary)</h2>
        <p>पञ्चतन्त्रस्य एषा कथा सिद्धयति यत् यदा क्षुद्राः अपि जीवाः <strong>संगठिताः (संहतिः)</strong> भवन्ति, तदा ते बलवन्तम् अपि शत्रुं पराजेतुं समर्थाः भवन्ति। एकदा कश्चन मदमत्तः गजः वृक्षस्य शाखां भङ्क्त्वा चटकायाः अण्डानि अचूर्णयत्। ततः दुःखिता चटका स्वमित्रैः—<strong>काष्ठकूटः (Woodpecker)</strong>, <strong>वीणारवा मक्षिका (Bee/Fly)</strong>, तथा <strong>मेघनादः मण्डूकः (Frog)</strong>—सह मिलित्वा योजनाम् अकरोत्।</p>
        <p>मक्षिका गजस्य कर्णे गुञ्जनं कृत्वा नेत्रे निमील्यत्, काष्ठकूटः चञ्च्वा नेत्रे अस्फोटयत्, अन्ते च मण्डूकः गर्तसमीपे रटित्वा अन्धं गजं महागर्ते अपातयत्। एवं दुर्बलानामपि एकता कार्यसाधिका जाता!</p>

        <h2>2. शब्दार्थः एवं व्याकरण-विश्लेषणम्</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>अर्थः</th>
              <th>सन्धिः / प्रत्ययः</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>अल्पानामपि</strong></td><td>छोटे लोगों का भी</td><td>अल्पानाम् + अपि</td></tr>
            <tr><td><strong>संहतिः</strong></td><td>एकता / संगठनम् (Unity)</td><td>सम् + धा + क्तिन् प्रत्ययः</td></tr>
            <tr><td><strong>कार्यसाधिका</strong></td><td>कार्यों को सिद्ध करने वाली</td><td>कार्यं साधयतीति (उपपद-तत्पुरुषः)</td></tr>
            <tr><td><strong>चञ्च्वा</strong></td><td>चोंच से (With beak)</td><td>चञ्चु (स्त्री.) तृतीया एकवचनम्</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रसिद्धं नीतिश्लोक-उदाहरणम्</span>
          <p><span class="note-formula">अल्पानामपि वस्तूनां संहतिः कार्यसाधिका। तृणैर्गुणत्वमापन्नैर्बध्यन्ते मत्तदन्तिनः।।</span><br/>
          अर्थात् — छोटे-छोटे तिनकों को जब गूँथकर रस्सी (गुणः) बना दिया जाता है, तो उससे मदमस्त हाथी भी बाँधा जा सकता है!</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — मण्डूकस्य भूमिका</span>
          <p><strong>प्रश्नः:</strong> मण्डूकः गजं कथं गर्ते अपातयत्?<br/>
          <strong>उत्तरम्:</strong> अन्धः गजः तृषया जलम् अन्विष्यन् आसीत्। मेघनादः मण्डूकः महागर्तस्य तीरे स्थित्वा शब्दम् अकरोत्—गजः जलमण्डूकं मत्वा गर्ते पतितः।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — प्रत्यय-विभागः (क्त्वा / तुमुन्)</span>
          <p><strong>भङ्क्त्वा</strong> = भञ्ज् + क्त्वा | <strong>श्रुत्वा</strong> = श्रु + क्त्वा | <strong>साधयितुम्</strong> = साध् + तुमुन्।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — विलोमपदानि</span>
          <p>अल्पम् × बहु / विशालम् | मित्रम् × शत्रुः | दुःखिता × प्रमुदिता।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">कथा-क्रमः</span>
          <ul>
            <li>प्रथमं मक्षिका (कर्णे गुञ्जनम्) $\\to$ द्वितीयं काष्ठकूटः (चञ्च्वा नेत्रभेदनम्) $\\to$ तृतीयं मण्डूकः (गर्ततटे शब्दः)।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'तृणैर्गुणत्वमापन्नैर्बध्यन्ते मत्तदन्तिनः' इत्यत्र 'संहतिः' शब्दस्य कः अर्थः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विभाजनम्" },
            { id: "b", text: "एकता / संगठनम्" },
            { id: "c", text: "आलस्यम्" },
            { id: "d", text: "भयम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "संहतिः अर्थात् एकता वा संघः, यया दुर्बलाः अपि बृहत् कार्यं साधयन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कथायां मत्तगजस्य नेत्रे चञ्च्वा कः अस्फोटयत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मण्डूकः" },
            { id: "b", text: "काष्ठकूटः (Woodpecker)" },
            { id: "c", text: "मक्षिका" },
            { id: "d", text: "सिंहः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "योजनानुसारं मक्षिकायाः गुञ्जनेन निमीलिते नेत्रे काष्ठकूटः स्वचञ्च्वा अस्फोटयत्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "यदा अनेकानि तृणानि मिलित्वा रज्जुः (गुणः) भवति, तदा तया मदमस्तः गजः अपि बध्यते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। एतदेव पञ्चतन्त्रस्य 'संहतिः कार्यसाधिका' इति दृष्टान्तः।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चटकायाः साहाय्यं कृतवन्तः मित्राणि के आसन्? (Select ALL allies):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "काष्ठकूटः" },
            { id: "b", text: "वीणारवा मक्षिका" },
            { id: "c", text: "मेघनादः मण्डूकः" },
            { id: "d", text: "शृगालः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "काष्ठकूटः, मक्षिका, मण्डूकश्च एते त्रयः चटकायाः सहायकाः आसन्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पञ्चतन्त्रकथायां मक्षिकायाः किं नाम आसीत्, सा च मत्तगजस्य कर्णे किम् अकरोत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हिरण्यका — गजस्य पुच्छम् अकर्तयत्" },
            { id: "b", text: "मन्थरका — गजाय जलं पाययत्" },
            { id: "c", text: "वीणारवा — गजस्य कर्णे गुञ्जनं कृत्वा नेत्रे निमील्यत्" },
            { id: "d", text: "लघुपतनका — वृक्षं पातितवती" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "वीणारवा मक्षिका मध्याह्ने गजस्य कर्णे वीणावत् मधुरं गुञ्जनम् अकरोत्, येन गजः मुग्धः भूत्वा नेत्रे न्यमीलयत्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'भङ्क्त्वा' तथा 'साधयितुम्' इति पदयोः शुद्धः धातु-प्रत्यय-विभागः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भङ्क् + क्त्वा; साध् + ल्यप्" },
            { id: "b", text: "भञ्ज् + क्त्वा; साध् + तुमुन्" },
            { id: "c", text: "भग् + तुमुन्; साध् + क्तिन्" },
            { id: "d", text: "भू + क्त्वा; साध्य + मतुप्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'भञ्ज्' (तोड़ना) धातोः 'क्त्वा' प्रत्ययेन 'भङ्क्त्वा' तथा 'साध्' धातोः 'तुमुन्' प्रत्ययेन 'साधयितुम्' निष्पद्यते।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथायाः अन्ते मेघनादः मण्डूकः नेत्रहीनं मत्तगजं महागर्ते कथम् अपातयत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सः स्वहस्ताभ्यां गजम् आकृष्य गर्ते अक्षिपत्" },
            { id: "b", text: "सः गजस्य पादेषु तृणरज्जुं बद्धवान्" },
            { id: "c", text: "सः गर्तात् जलं पीत्वा गजम् अदर्शयत्" },
            { id: "d", text: "सः महागर्तस्य तटे स्थित्वा रटित्वा (ध्वनिं कृत्वा) तृषार्तं गजं जलभ्रमेण गर्ते अपातयत्" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "तृषार्तः अन्धः गजः मण्डूकस्य शब्दं श्रुत्वा तत्र सरोवरम् अस्ति इति अमन्यत, ततश्च जलं पातुं गच्छन् महागर्ते पतितः।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'चञ्च्वा' (चोंच से) इति पदं 'चञ्चु' स्त्रीलिङ्ग-शब्दस्य सप्तमी-विभक्तिः एकवचन-रूपम् अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। 'चञ्च्वा' इति 'चञ्चु' शब्दस्य तृतीया-विभक्तिः एकवचनम् (करणकारकम् — चोंच के द्वारा) अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथाक्रमं व्याकरण-विश्लेषणं च आधारीकृत्य सत्यानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कार्यक्रमः — प्रथमं मक्षिका (गुञ्जनम्) → द्वितीयं काष्ठकूटः (नेत्रभेदनम्) → तृतीयं मण्डूकः (गर्ततटे शब्दः)" },
            { id: "b", text: "दुष्टः गजः चटकायाः अण्डानां रक्षणाय वृक्षं सिञ्चति स्म" },
            { id: "c", text: "'संहतिः' इति पदे 'सम् + धा + क्तिन्' प्रत्ययः वर्तते" },
            { id: "d", text: "'कार्यसाधिका' इति पदे 'कार्यं साधयतीति' उपपद-तत्पुरुषसमासः अस्ति" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (c), तथा (d) पाठीयकथायाः व्याकरणस्य च सत्यानि तथ्यानि सन्ति; गजः तु वृक्षशाखां भङ्क्त्वा चटकायाः अण्डानि अचूर्णयत् (b असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "सुभाषितरसं पीत्वा जीवनं सफलं कुरु",
      description:
        "संस्कृत-साहित्यस्य अमूल्य-सुभाषितानि — विद्या, उद्यमः, सत्यवादिता, परोपकारः, सत्संगतिः, श्लोकान्वयः तथा नीतिशिक्षा।",
      htmlContent: `
        <h2>1. सुभाषित-परिचयः</h2>
        <p><strong>सु + भाषितम् = सुभाषितम्</strong> अर्थात् सुंदरं, हितकरं, मधुरं च वचनम्। यथा पुष्पाणां सारः मधु अस्ति, तथैव वेदेभ्यः, काव्येभ्यः, नीतिशास्त्रेभ्यश्च संकलितः जीवनसारः 'सुभाषितरसः' उच्यते।</p>

        <h2>2. प्रमुख-सुभाषितानि एवं भावार्थ-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>सुभाषित-सारः</th>
              <th>अर्थः एवं सन्देशः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>"विद्या ददाति विनयं विनयाद् याति पात्रताम्..."</strong></td>
              <td>सच्ची विद्या विनम्रता देती है; विनम्रता से योग्यता, योग्यता से धन, धन से धर्म और सुख प्राप्त होता है।</td>
            </tr>
            <tr>
              <td><strong>"परोपकाराय फलन्ति वृक्षाः, परोपकाराय वहन्ति नद्यः..."</strong></td>
              <td>वृक्ष, नदियाँ और गायें दूसरों के उपकार के लिए ही अपना जीवन समर्पित करते हैं; सज्जनों का जीवन भी परोपकार के लिए है।</td>
            </tr>
            <tr>
              <td><strong>"सत्यं ब्रूयात् प्रियं ब्रूयात् न ब्रूयात् सत्यमप्रियम्..."</strong></td>
              <td>सत्य बोलना चाहिए और प्रिय बोलना चाहिए; कड़वा सत्य या मीठा झूठ नहीं बोलना चाहिए—यही सनातन धर्म है।</td>
            </tr>
            <tr>
              <td><strong>"काव्यशास्त्रविनोदेन कालो गच्छति धीमताम्..."</strong></td>
              <td>बुद्धिमानों का समय अच्छे साहित्य-शास्त्र के चिंतन में बीतता है, जबकि मूर्खों का व्यसन, निद्रा और झगड़े में।</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">विद्या की अद्वितीय विशेषता</span>
          <p><span class="note-formula">व्यये कृते वर्धत एव नित्यं विद्याधनं सर्वधनप्रधानम्।</span> — सभी धनों में विद्याधन सर्वश्रेष्ठ है क्योंकि यह खर्च करने (बाँटने) पर घटता नहीं, अपितु निरंतर बढ़ता है!</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — पदविभागः एवं पञ्चमी विभक्तिः</span>
          <p><strong>विनयाद् याति पात्रताम्</strong> — 'विनयात्' (पञ्चमी एकवचनम्)। इसी क्रम में: विद्या $\\to$ विनयः $\\to$ पात्रता $\\to$ धनम् $\\to$ धर्मः $\\to$ सुखम्।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — चतुर्थी विभक्तिः (परोपकाराय)</span>
          <p><em>"परोपकाराय सतां विभूतयः"</em> — केभ्यः फलन्ति वृक्षाः? उत्तरम्: <strong>परोपकाराय</strong> (चतुर्थी विभक्तिः — 'के लिए')।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — सन्धि-अभ्यासः</span>
          <p><strong>सुभाषितम्</strong> = सु + भाषितम् | <strong>परोपकारः</strong> = पर + उपकारः (गुणसन्धिः) | <strong>सत्यमप्रियम्</strong> = सत्यम् + अप्रियम्।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">श्लोक-अन्वय सूत्रम्</span>
          <ul>
            <li>अन्वय करते समय पहले <strong>कर्ता (प्रथमा)</strong>, फिर <strong>कर्म/अधिकरण</strong> और अंत में <strong>क्रिया</strong> रखने से श्लोक का अर्थ तुरंत स्पष्ट हो जाता है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'विद्या ददाति विनयं, विनयाद् याति _____।' रिक्तस्थानं पूरयत:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस्यम्" },
            { id: "b", text: "पात्रताम्" },
            { id: "c", text: "क्रोधम्" },
            { id: "d", text: "व्यसनम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "क्रमः अस्ति: विद्या -> विनयः -> पात्रता -> धनम् -> धर्मः -> सुखम्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'परोपकारः' (पर + उपकारः) इति पदे का सन्धिः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वृद्धिसन्धिः" },
            { id: "b", text: "गुणसन्धिः (अ + उ = ओ)" },
            { id: "c", text: "यण्सन्धिः" },
            { id: "d", text: "दीर्घसन्धिः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'पर' (अ) + 'उपकारः' (उ) = 'ओ' इति गुणसन्धिः भवति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सुभाषितानुसारं बुद्धिमान् जनः स्वसमयं काव्यशास्त्रविनोदेन यापयति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। धीमतां कालः काव्यशास्त्रचिन्तनेन गच्छति, मूर्खाणां तु व्यसनेन कलहेन वा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सुभाषित-श्लोकैः प्राप्तानि जीवनमूल्यानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "विद्याधनं व्यये कृते अपि सर्वदा वर्धते" },
            { id: "b", text: "सत्यं प्रियं च वक्तव्यम्, अप्रियं सत्यं न वक्तव्यम्" },
            { id: "c", text: "नद्यः वृक्षाश्च परोपकाराय समर्पिताः भवन्ति" },
            { id: "d", text: "धनप्राप्त्यर्थं विद्यायाः त्यागः करणीयः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) सुभाषितानां मुख्याः नीतयः सन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'विद्या ददाति विनयम्...' इति सुभाषितस्य क्रमानुसारं 'पात्रताम्' प्राप्य जनः क्रमशः किम् आप्नोति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवलम् आलस्यं निद्रां च" },
            { id: "b", text: "कलहं व्यसनं च" },
            { id: "c", text: "पात्रत्वाद् धनं, धनात् धर्मं, ततश्च सुखम्" },
            { id: "d", text: "केवलं भयम्" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "सुभाषितस्य क्रमः अस्ति— विद्या → विनयः → पात्रता → धनम् → धर्मः → सुखम्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'परोपकाराय फलन्ति वृक्षाः' इति वाक्ये 'परोपकाराय' इति पदे का विभक्तिः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "द्वितीया विभक्तिः" },
            { id: "b", text: "तृतीया विभक्तिः" },
            { id: "c", text: "पञ्चमी विभक्तिः" },
            { id: "d", text: "चतुर्थी विभक्तिः ('के लिए' अर्थे)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "सम्प्रदानकारके चतुर्थी विभक्तिः भवति—'परोपकाराय' अर्थात् परोपकार के लिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'व्यये कृते वर्धत एव नित्यं विद्याधनं सर्वधनप्रधानम्' — अस्य श्लोकस्य मुख्यः तार्किकः आशयः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भौतिकधनं व्यये कृते क्षीयते, परं विद्याधनम् अन्येभ्यः दानेन (बाँटने पर) अधिकं वर्धते दृढं च भवति" },
            { id: "b", text: "विद्या धनव्ययेन विना कदापि न पठितव्या" },
            { id: "c", text: "सुवर्णरत्नानि विद्यातः अधिकं प्रधानानि सन्ति" },
            { id: "d", text: "विद्यायाः अभ्यासः केवलं वृद्धावस्थायां करणीयः" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "रुप्यक-सुवर्णादिकं व्यये कृते न्यूनं भवति, किन्तु ज्ञानं यावद् अन्येभ्यः पाठ्यते दानेन च वितीर्यते तावद् एव नित्यं वर्धते।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "सुभाषितानुसारं यदि सत्यम् अप्रियं (कड़वा) स्यात्, तर्हि तदपि सदैव वक्तव्यम्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। श्लोकः स्पष्टं वदति— 'सत्यं ब्रूयात् प्रियं ब्रूयात् न ब्रूयात् सत्यमप्रियम्' (कठोर-अप्रियं सत्यम् अपि न वदेत्, प्रियं च असत्यं न वदेत्)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सुभाषित-व्याकरणस्य श्लोकान्वयस्य च दृष्ट्या शुद्धानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'सुभाषितम्' इति पदं 'सु + भाषितम्' योगेन निर्मितम् (सुन्दरं वचनम्)" },
            { id: "b", text: "'विनयाद् याति पात्रताम्' इत्यत्र 'विनयात्' पञ्चमी विभक्तिः एकवचनम् अस्ति" },
            { id: "c", text: "मूर्खाणां कालः काव्यशास्त्रविनोदेन गच्छति, धीमतां तु व्यसनेन कलहेन च" },
            { id: "d", text: "श्लोकान्वये प्रथमं कर्ता (प्रथमा), ततः कर्म/अधिकरणम्, अन्ते च क्रिया स्थाप्यते" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (d) शुद्धानि सन्ति; धीमतां समयः काव्यशास्त्रविनोदेन गच्छति, मूर्खाणां तु व्यसन-निद्रा-कलहेन (c असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "प्रणम्यो देशभक्तोऽयं गोपबन्धुर्महामनाः",
      description:
        "ओडिशा-रत्नस्य 'उत्कलमणि' गोपबन्धुदासस्य जीवनचरितम् — बाल्यसंस्काराः, सत्यवादि-वनविद्यालयः, बाढ़-पीड़ितानां सेवा तथा स्वतन्त्रतासंग्रामे योगदानम्।",
      htmlContent: `
        <h2>1. उत्कलमणिः गोपबन्धुदासः — जीवन-परिचयः</h2>
        <p><strong>उत्कलमणिः पण्डितः गोपबन्धुदासः</strong> (1877–1928) ओडिशा-प्रान्तस्य महान् समाजसुधारकः, कविः, पत्रकारः, स्वतन्त्रतासेनानी च आसीत्। पुरीजनपदस्य सुआण्डो-ग्रामे जातः गोपबन्धुः बाल्यकालादेव अत्यन्तं दयालुः आसीत्। एकदा पठन् सः यदा ओडिशायां भीषणं दुर्भिक्षं वन्यां (Flood) च अपश्यत्, तदा परोपकाराय स्वपुत्रस्य रुग्णावस्थायामपि पीडितजनानां सेवां नात्यजत्।</p>
        <p>सः साक्षीगोपालसमीपे मुक्ताकाशतले <strong>'सत्यवादि-वनविद्यालयम्'</strong> अस्थापयत् तथा <strong>'समाज'</strong> इति समाचारपत्रं प्रारभत।</p>

        <h2>2. प्रमुख-तथ्यानि एवं शब्दार्थ-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम् / तथ्यम्</th>
              <th>अर्थः / विवरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>प्रणम्यः</strong></td><td>नमस्कार योग्य (प्र + नम् + यत् प्रत्ययः)</td></tr>
            <tr><td><strong>महामनाः</strong></td><td>उदार हृदय वाला (महत् मनः यस्य सः — बहुव्रीहिः)</td></tr>
            <tr><td><strong>उत्कलमणिः</strong></td><td>उत्कल (ओडिशा) प्रदेश का रत्न — जनसाधारण द्वारा प्रदत्त उपाधि</td></tr>
            <tr><td><strong>सत्यवादि-वनविद्यालयः</strong></td><td>प्रकृति की गोद में चरित्र-निर्माण एवं राष्ट्रीय शिक्षा का केंद्र</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">गोपबन्धुदासस्य अमर-संकल्पः</span>
          <p>तेषाम् आदर्शवाक्यम् आसीत्—<em>"मेरा शरीर भले ही मातृभूमि की धूल में मिल जाए, पर स्वदेशवासियों का जीवन सुखमय बने!"</em> स्वार्थत्यागस्य एतादृशं उदाहरणं विरलम् अस्ति।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — पाठगत-प्रश्नाः</span>
          <p><strong>प्रश्नः:</strong> गोपबन्धुदासः केन उपाधिना प्रसिद्धः आसीत्, सः च कं विद्यालयम् अस्थापयत्?<br/>
          <strong>उत्तरम्:</strong> सः <strong>'उत्कलमणिः'</strong> इति उपाधिना प्रसिद्धः आसीत् तथा <strong>'सत्यवादि-वनविद्यालयम्'</strong> अस्थापयत्।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — सन्धि-विच्छेदः</span>
          <p><strong>देशभक्तोऽयम्</strong> = देशभक्तः + अयम् (विसर्ग-उत्व + पूर्वरूपसन्धिः) | <strong>गोपबन्धुर्महामनाः</strong> = गोपबन्धुः + महामनाः (विसर्ग-रेफसन्धिः)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — प्रत्यय-अभ्यासः</span>
          <p>प्रणम्यः (प्र + नम् + यत्) | सेवितुम् (सेव् + तुमुन्) | दत्त्वा (दा + क्त्वा)।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <ul>
            <li>उत्कल = ओडिशा; समाचारपत्रम् = 'समाज'; विद्यालयः = 'सत्यवादि-वनविद्यालयः'।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "गोपबन्धुदासः जनैः केन सम्मानोपाधिना अलंकृतः आसीत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लोकमान्यः" },
            { id: "b", text: "उत्कलमणिः" },
            { id: "c", text: "गुरुदेवः" },
            { id: "d", text: "देशबन्धुः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "ओडिशा (उत्कल) प्रदेशे निःस्वार्थसेवायाः कारणात् गोपबन्धुदासः 'उत्कलमणिः' इति नाम्ना प्रसिद्धः।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'देशभक्तोऽयम्' इति पदस्य शुद्धः सन्धि-विच्छेदः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "देशभक्त + ओयम्" },
            { id: "b", text: "देशभक्तः + अयम्" },
            { id: "c", text: "देश + भक्तोयम्" },
            { id: "d", text: "देशभक्तम् + अयम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "विसर्गसन्धौ 'अः + अ = ओऽ' (उत्व + पूर्वरूप) भूत्वा 'देशभक्तोऽयम्' सिद्ध्यति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "गोपबन्धुदासः ओडिशायां 'सत्यवादि-वनविद्यालयम्' स्थापितवान्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। सः प्रकृतेः समीपे राष्ट्रीयशिक्षायाः सत्यवादि-वनविद्यालयं प्रारभत।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गोपबन्धुदासस्य जीवनविषये सत्यानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सः वन्या-पीडितानां दुर्भिक्ष-पीडितानां च निःस्वार्थं सेवाम् अकरोत्" },
            { id: "b", text: "सः ओडिशायां जनसेवार्थं 'समाज' इति पत्रिकां प्रारभत" },
            { id: "c", text: "'प्रणम्यः' इति पदे 'प्र + नम् + यत्' अस्ति" },
            { id: "d", text: "सः केवलं स्वलाभाय धनसंग्रहम् अकरोत्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) उत्कलमणेः गोपबन्धुदासस्य जीवनेन पाठीयव्याकरणेन च सम्बद्धानि सन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "उत्कलमणिः पण्डितः गोपबन्धुदासः ओडिशा-प्रान्तस्य कस्मिन् जनपदे कस्मिन् ग्रामे च जन्म अलभत?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कटकजनपदस्य रामपुरग्रामे" },
            { id: "b", text: "पुरीजनपदस्य सुआण्डो-ग्रामे" },
            { id: "c", text: "भुवनेश्वरनगरस्य मध्यभागे" },
            { id: "d", text: "काशीजनपदस्य मणिकर्णिकायाम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पण्डितस्य गोपबन्धुदासस्य (1877–1928) जन्म ओडिशा-प्रान्तस्य पुरीजनपदस्थे सुआण्डो-ग्रामे अभवत्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'गोपबन्धुर्महामनाः' पदस्य सन्धि-विच्छेदः तथा 'महामनाः' पदस्य समासः क्रमशः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गोपबन्धु + रमहामनाः; द्वन्द्वसमासः" },
            { id: "b", text: "गोपबन्धुम् + महामनाः; द्विगुसमासः" },
            { id: "c", text: "गोपबन्धुः + महामनाः (विसर्ग-रेफसन्धिः); 'महत् मनः यस्य सः' (बहुव्रीहिः)" },
            { id: "d", text: "गोप + बन्धुः; अव्ययीभावसमासः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'गोपबन्धुः + महामनाः' इत्यत्र विसर्गस्य रेफादेशेन 'गोपबन्धुर्महामनाः' भवति तथा 'महामनाः' (उदार हृदय वाला) बहुव्रीहिसमासः अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथनम् (A): ओडिशायां भीषण-दुर्भिक्षे वन्यायां च स्वपुत्रस्य रुग्णावस्थायामपि गोपबन्धुदासः पीडितजनानां सेवां नात्यजत्। कारणम् (R): तस्य जीवन-संकल्पः आसीत् यत् स्वदेशवासिनां सुखाय निजीकष्टस्य स्वार्थस्य च त्यागः एव परमो देशधर्मः।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A तथा R उभे सत्ये स्तः, R च A इत्यस्य समुचितं कारणम् अस्ति" },
            { id: "b", text: "A तथा R उभे सत्ये स्तः, किन्तु R, A इत्यस्य कारणं नास्ति" },
            { id: "c", text: "A सत्यम् अस्ति, किन्तु R असत्यम् अस्ति" },
            { id: "d", text: "A असत्यम् अस्ति, किन्तु R सत्यम् अस्ति" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "गोपबन्धुदासस्य अमर-संकल्पः—'मेरा शरीर भले ही मातृभूमि की धूल में मिल जाए, पर स्वदेशवासियों का जीवन सुखमय बने'—अस्मिन् स्वार्थत्यागे स्पष्टं दृश्यते।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'प्रणम्यः' इति पदे 'प्र + नम् + तुमुन्' प्रत्ययः प्रयुक्तः अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। 'प्रणम्यः' इति पदे 'प्र + नम् + यत्' प्रत्ययः अस्ति (नमस्कार योग्य); 'सेवितुम्' ('सेव् + तुमुन्') इत्यादौ तुमुन्-प्रत्ययः भवति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "गोपबन्धु-पाठस्य ऐतिहासिक-व्याकरण-तथ्यानि शुद्धतया चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सः साक्षीगोपालसमीपे मुक्ताकाशतले 'सत्यवादि-वनविद्यालयम्' अस्थापयत्" },
            { id: "b", text: "'दत्त्वा' (दा + क्त्वा) तथा 'सेवितुम्' (सेव् + तुमुन्) इति शुद्धौ प्रत्यय-विभागौ स्तः" },
            { id: "c", text: "'उत्कल' इति शब्दः गुजरातप्रदेशस्य प्राचीनं नाम अस्ति" },
            { id: "d", text: "उत्कलमणिः इति उपाधिः जनसाधारणैः तस्य सेवाभावाय प्रदत्ता आसीत्" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (d) शुद्धानि कथनानि सन्ति; 'उत्कल' ओडिशा-प्रान्तस्य प्राचीनं नाम अस्ति (c असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "गीता सुगीता कर्तव्या",
      description:
        "श्रीमद्भगवद्गीतायाः जीवनोपयोगिनः श्लोकाः — निष्कामकर्मयोगः, समत्वबुद्धिः, मनसः संयमः, तथा स्थितप्रज्ञस्य लक्षणानि।",
      htmlContent: `
        <h2>1. भगवद्गीतायाः सार्वभौमिक-सन्देशः</h2>
        <p><strong>श्रीमद्भगवद्गीता</strong> केवलं धार्मिकः ग्रन्थः न, अपितु कर्तव्यनिष्ठायाः, मानसिकसन्तुलनस्य (Emotional Balance) तथा जीवनप्रबन्धनस्य विश्वप्रसिद्धं शास्त्रम् अस्ति। पाठस्य शीर्षकं—<strong>"गीता सुगीता कर्तव्या"</strong>—बोधयति यत् गीतायाः उपदेशाः सम्यग् अवगम्य जीवने आचरणीयाः।</p>

        <h2>2. प्रमुख-गीताश्लोकाः एवं व्याख्या</h2>
        <table>
          <thead>
            <tr>
              <th>प्रमुख-श्लोकांशः</th>
              <th>व्यावहारिक-भावार्थः (Practical Meaning)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">"कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।"</span></td>
              <td>तुम्हारा अधिकार केवल अपने कर्तव्य (कर्म) को पूरी निष्ठा से करने पर है, फल की चिंता में व्याकुल होने पर नहीं; और अकर्मण्यता (आलस्य) भी मत अपनाओ।</td>
            </tr>
            <tr>
              <td><span class="note-formula">"योगः कर्मसु कौशलम् / समत्वं योग उच्यते।"</span></td>
              <td>सुख-दुःख और सफलता-असफलता में मन का समभाव रखना तथा प्रत्येक कार्य को पूर्ण कुशलता व एकाग्रता से करना ही 'योग' है।</td>
            </tr>
            <tr>
              <td><span class="note-formula">"यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।"</span></td>
              <td>जब-जब न्याय और धर्म की हानि होती है, सज्जनों की रक्षा व सत्य की स्थापना हेतु दिव्य शक्ति प्रकट होती है।</td>
            </tr>
            <tr>
              <td><span class="note-formula">"क्रोधद् भवति संमोहः संमोहात् स्मृतिविभ्रमः..."</span></td>
              <td>क्रोध से विवेक नष्ट होता है, विवेक खोने से स्मृति-भ्रम और बुद्धिनाश होता है—अतः विद्यार्थी क्रोध पर नियंत्रण रखें!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">विद्यार्थिनः कृते गीता-सूत्राणि</span>
          <p>परीक्षासमये फलस्य भयं त्यक्त्वा <strong>'कर्मसु कौशलम्'</strong> (पूर्ण-अध्ययनम्) तथा परिणामसमये <strong>'समत्वम्'</strong> (धैर्यम्) एव सफलतायाः कुञ्जी अस्ति।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — एकवाक्येन उत्तरत</span>
          <p><strong>प्रश्नः:</strong> गीतायां 'योगः' किम् उच्यते?<br/>
          <strong>उत्तरम्:</strong> गीतायां <strong>'समत्वं योगः'</strong> तथा <strong>'कर्मसु कौशलं योगः'</strong> इति उच्यते।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — सन्धि-विच्छेदः</span>
          <p><strong>कर्मण्येवाधिकारस्ते</strong> = कर्मणि + एव + अधिकारः + ते | <strong>सुगीता</strong> = सु + गीता।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — प्रत्यय-ज्ञानम् (अनीयर् / तव्यत्)</span>
          <p><strong>कर्तव्या</strong> = कृ + तव्यत् (स्त्री.) — 'करनी चाहिए' | पठनीया = पठ् + अनीयर् (स्त्री.)।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">क्रोध-शृङ्खला</span>
          <ul>
            <li>क्रोधः $\\to$ संमोहः $\\to$ स्मृतिविभ्रमः $\\to$ बुद्धिनाशः—एषः क्रमः बहुधा प्रश्नेषु पृच्छ्यते।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "श्रीमद्भगवद्गीतानुसारं 'योगः' का परिभाषा प्रसिद्धा अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस्यं निद्रा च" },
            { id: "b", text: "समत्वं योग उच्यते तथा योगः कर्मसु कौशलम्" },
            { id: "c", text: "क्रोधस्य प्रदर्शनम्" },
            { id: "d", text: "कर्तव्यस्य त्यागः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "गीता (2.48 व 2.50) में 'समत्वं योग उच्यते' और 'योगः कर्मसु कौशलम्' कहा गया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कर्मण्येवाधिकारस्ते' इति पदसमूहे 'ते' (युष्मद् षष्ठी/चतुर्थी) पदस्य अर्थः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मम (मेरा)" },
            { id: "b", text: "तव (तुम्हारा)" },
            { id: "c", text: "तेषाम् (उनका)" },
            { id: "d", text: "कस्यचित् न" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "अत्र 'ते' इति 'तव' (तुम्हारा) अर्थे युष्मद्-शब्दस्य वैकल्पिकं रूपम् अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "गीतायाम् उक्तं यत् क्रोधात् संमोहः भवति, संमोहात् च स्मृतिविभ्रमः जायते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। गीता (2.63) में क्रोध से बुद्धिनाश तक की पूरी मनोवैज्ञानिक शृंखला बताई गई है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गीतायाः प्रमुख-उपदेशान् चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मनुष्येण फलासक्तिं त्यक्त्वा निष्कामभावेन कर्तव्यं करणीयम्" },
            { id: "b", text: "सुख-दुःखयोः समत्वभावः धारणीयः" },
            { id: "c", text: "'कर्तव्या' इति पदे 'कृ + तव्यत्' प्रत्ययः अस्ति" },
            { id: "d", text: "फलाशया कर्म एव त्यक्तव्यम्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) गीतोपदेशानुकूलानि सन्ति; 'मा ते सङ्गोऽस्त्वकर्मणि' अर्थात् अकर्मण्यता त्याज्या।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गीतायां निर्दिष्टायां क्रोध-शृङ्खलायां 'संमोहात्' परं किं भवति, अन्ते च कस्य नाशः जायते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "संमोहात् सुखप्राप्तिः, अन्ते विद्यालाभः" },
            { id: "b", text: "संमोहात् समत्वम्, अन्ते योगसिद्धिः" },
            { id: "c", text: "संमोहात् स्मृतिविभ्रमः, ततः स्मृतिभ्रंशात् बुद्धिनाशः" },
            { id: "d", text: "संमोहात् धैर्यं, ततः बलवृद्धिः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "क्रमः अस्ति— क्रोधः → संमोहः → स्मृतिविभ्रमः → बुद्धिनाशः। अतः छात्राः क्रोधे नियन्त्रणं स्थापयेयुः।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कर्मण्येवाधिकारस्ते' इति पदसमूहस्य शुद्धः सन्धि-विच्छेदः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कर्म + एवाधिकारः + ते" },
            { id: "b", text: "कर्मणि + एव + अधिकारः + ते" },
            { id: "c", text: "कर्मण्ये + वा + अधिकारः + ते" },
            { id: "d", text: "कर्मण्य + एव + अधिकारस्ते" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "कर्मणि + एव (यण्सन्धिः: कर्मण्येव), एव + अधिकारः (दीर्घः: एवाधिकारः), तथा अधिकारः + ते (सत्व-विसर्गः: अधिकारस्ते)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "परीक्षासमये विद्यार्थिनः कृते 'योगः कर्मसु कौशलम्' तथा 'समत्वं योग उच्यते' इति सूत्रयोः श्रेष्ठः व्यावहारिकः अर्थः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "परीक्षायाः भयेन पठनं त्यक्त्वा केवलं क्रीडनम्" },
            { id: "b", text: "फलचिन्तया रात्रौ निद्रायाः त्यागः क्रोधश्च" },
            { id: "c", text: "अध्ययनं विना केवलं परिणामस्य प्रतीक्षा" },
            { id: "d", text: "फलस्य भयं त्यक्त्वा पूर्ण-एकाग्रतया कुशलतापूर्वकम् अध्ययनं (कर्मसु कौशलम्) तथा परिणामसमये धैर्य-सन्तुलनम् (समत्वम्)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "गीतायाः कर्मयोगः प्रत्येकं कार्यं पूर्ण-कौशलेन एकाग्रतया च कर्तुं प्रेरयति तथा सफलता-असफलतायोः समभावं धारयितुम् उपदिशति।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'पठनीया' इति पदे 'पठ् + तव्यत्' प्रत्ययः प्रयुक्तः अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। 'पठनीया' इति पदे 'पठ् + अनीयर्' (स्त्रीलिङ्गे) प्रत्ययः अस्ति; 'कर्तव्या' ('कृ + तव्यत्') पदे तव्यत्-प्रत्ययः भवति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "श्रीमद्भगवद्गीतायाः श्लोकान् व्याकरणं च आधारीकृत्य शुद्धानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत' न्यायधर्मयोः रक्षार्थं सत्यस्थापनाय च प्रवर्तते" },
            { id: "b", text: "'सुगीता' इति पदं 'सु + गीता' योगेन निर्मितम् अस्ति" },
            { id: "c", text: "गीतायाः उपदेशाः सम्यग् अवगम्य जीवने आचरणीयाः" },
            { id: "d", text: "गीता केवलं आलस्येन अकर्मण्यभावेन च उपविष्टं भवितुम् आज्ञापयति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) गीतोपदेशानुसारं सत्यानि सन्ति; गीता आलस्यम् अकर्मण्यतां च स्पष्टं निषेधति (d असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "डिजिभारतम् - युगपरिवर्तनम्",
      description:
        "डिजिटल-भारतस्य प्रगतयः — ई-अध्ययनम्, ई-चिकित्सा, कागज-विहीन-शासनम्, डिजिटल-भुगतानम् (UPI), तथा संस्कृत-भाषायां आधुनिक-विज्ञान-शब्दावली।",
      htmlContent: `
        <h2>1. पाठ-परिचयः — विज्ञानं संस्कृतं च सह</h2>
        <p><strong>'डिजिभारतम् - युगपरिवर्तनम्'</strong> पाठः दर्शयति यत् संस्कृतं केवलं प्राचीनभाषा नास्ति, अपितु आधुनिक-तकनीकी-युगमपि सरलरूपेण वर्णयितुं समर्था अस्ति। अद्य सम्पूर्णं विश्वं एकस्मिन् <strong>'करगत-चलदूरभाषयन्त्रे' (Smartphone)</strong> समाहितम् अस्ति। लेखन-पठन-रेलयान-चिकित्सा-विपणन-कार्याणि क्षणमात्रे डिजिटल-माध्यमेन सिद्ध्यन्ति।</p>

        <h2>2. आधुनिक-प्रौद्योगिक्याः संस्कृत-शब्दावली</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>हिन्दी / आङ्ग्ल-अर्थः</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>अन्तर्जालम्</strong></td><td>Internet</td></tr>
            <tr><td><strong>चलदूरभाषयन्त्रम्</strong></td><td>Mobile / Smartphone</td></tr>
            <tr><td><strong>सङ्गणकम्</strong></td><td>Computer</td></tr>
            <tr><td><strong>कागदरहित-व्यवस्था</strong></td><td>Paperless System (वृक्ष-संरक्षणाय उपयोगी!)</td></tr>
            <tr><td><strong>मुद्रणविहीन-विनिमयः</strong></td><td>Cashless / Digital Payment (UPI)</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">पर्यावरण-लाभः (Environmental Benefit)</span>
          <p>कागजस्य न्यून-प्रयोगेण (<strong>Paperless E-Governance / E-Tickets / E-Books</strong>) लक्षशः वृक्षाणां कर्तनं रोद्धुं शक्यते—इत्थं 'डिजिभारतम्' पर्यावरणरक्षामपि करोति!</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — चिकित्सालये अपि रूप्यकाणाम् आवश्यकता नास्ति</span>
          <p><strong>प्रश्नः:</strong> अधुना चिकित्सालये वा आपणेषु (Shops) क्रयणार्थं कस्य आवश्यकता न अनुभूयते?<br/>
          <strong>उत्तरम्:</strong> अधुना <strong>रूप्यकाणां (नकद-धनस्य)</strong> आवश्यकता न अनुभूयते; <em>डेबिट-कार्ड / ई-बैंकिङ्ग् / UPI</em> द्वारा सर्वत्र धनप्रदानं भवति।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — सप्तमी-विभक्ति प्रयोगः</span>
          <p>डिजिटल-माध्यमेन <strong>करगते यन्त्रे</strong> (सप्तमी) | <strong>अन्तर्जाले</strong> (इंटरनेट पर) | <strong>रेलयानयात्रायाम्</strong> (रेल यात्रा में)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — तुमुन्-प्रत्ययः</span>
          <p>ज्ञातुम् (ज्ञा + तुमुन्) | कर्तुम् (कृ + तुमुन्) | क्रेतुम् (क्री + तुमुन् — खरीदने के लिए)।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी (Cyber Safety)</span>
          <ul>
            <li>डिजिटल-भारतस्य उपयोगे OTP-गोपनीयता तथा साइबर-सुरक्षायाः पालनमपि आवश्यकम् अस्ति।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "संस्कृते 'Internet' इत्यर्थे किं पदं प्रयुज्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शकटम्" },
            { id: "b", text: "अन्तर्जालम्" },
            { id: "c", text: "लेखनी" },
            { id: "d", text: "कन्दुकम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "अन्तर्जालम् (Internet) तथा चलदूरभाषयन्त्रम् (Mobile phone) आधुनिक-संस्कृतशब्दाः सन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कागदरहित-उद्योगस्य' डिजिटल-कार्यप्रणाल्या मुख्यः पर्यावरणीयः लाभः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वृक्षाणां कर्तनस्य न्यूनता (कम कटाई) पर्यावरणरक्षा च" },
            { id: "b", text: "अधिकं प्रदूषणम्" },
            { id: "c", text: "पुस्तकानां नाशः" },
            { id: "d", text: "जलस्य अपव्ययः" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "ई-टिकट, ई-पुस्तक और ऑनलाइन कार्यों से कागज की खपत घटती है, जिससे पेड़ों की रक्षा होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सङ्गणकम्' इति संस्कृतपदस्य अर्थः 'Computer' इति भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। सम् + गण् + ण्वुल्/ल्युट् योग से 'सङ्गणकम्' (Computer) बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'डिजिभारतम्' पाठानुसारं डिजिटल-क्रान्तेः लाभान् चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रेलयान-वायुयान-पत्रं (ई-टिकट) गृहे उपविश्य प्राप्यते" },
            { id: "b", text: "अन्तर्जालेन दूरस्थ-शिक्षणं चिकित्सा-परामर्शश्च सुलभः जातः" },
            { id: "c", text: "कागदरहित-प्रक्रियया वृक्षाणां संरक्षणं भवति" },
            { id: "d", text: "संस्कृतभाषा आधुनिकविषयान् वर्णयितुं सर्वथा असमर्था अस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) पाठस्य मुख्यबिन्दवः सन्ति; संस्कृतं वैज्ञानिक-तर्काधारेण आधुनिकविषयान् अपि सम्यक् अभिव्यनक्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृते 'चलदूरभाषयन्त्रम्' तथा 'मुद्रणविहीन-विनिमयः' इति पदयोः क्रमशः कः आधुनिकः अर्थः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Calculator तथा Paper Money" },
            { id: "b", text: "Mobile / Smartphone तथा Cashless / Digital Payment (UPI)" },
            { id: "c", text: "Printer तथा Postal Letter" },
            { id: "d", text: "Television तथा Newspaper" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'चलदूरभाषयन्त्रम्' अर्थात् Smartphone (मोबाइल) तथा 'मुद्रणविहीन-विनिमयः' अर्थात् नकदरहित-डिजिटल-लेनदेन (Cashless/UPI)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'ज्ञातुम्', 'कर्तुम्', तथा 'क्रेतुम्' इति त्रयाणां पदानां निर्माणे कः समानः प्रत्ययः प्रयुक्तः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्त्वा प्रत्ययः" },
            { id: "b", text: "ल्यप् प्रत्ययः" },
            { id: "c", text: "तुमुन् प्रत्ययः ('के लिए' अर्थे)" },
            { id: "d", text: "क्तवतु प्रत्ययः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "ज्ञा + तुमुन् = ज्ञातुम् (जानने के लिए), कृ + तुमुन् = कर्तुम् (करने के लिए), तथा क्री + तुमुन् = क्रेतुम् (खरीदने के लिए)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथनम् (A): डिजिटल-भारतस्य कागदरहित-व्यवस्था (Paperless E-Governance) पर्यावरण-संरक्षणाय महतीं सहायतां करोति। कारणम् (R): ई-टिकट, ई-पुस्तक, तथा डिजिटल-बैंकिङ्ग् द्वारा कागदस्य न्यून-प्रयोगेण लक्षशः वृक्षाणां कर्तनं रोद्धुं शक्यते।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A तथा R उभे सत्ये स्तः, R च A इत्यस्य समुचितं कारणम् अस्ति" },
            { id: "b", text: "A तथा R उभे सत्ये स्तः, किन्तु R, A इत्यस्य कारणं नास्ति" },
            { id: "c", text: "A सत्यम् अस्ति, किन्तु R असत्यम् अस्ति" },
            { id: "d", text: "A असत्यम् अस्ति, किन्तु R सत्यम् अस्ति" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "कागदनिर्माणार्थं वृक्षाणां कर्तनं भवति; अतः डिजिटल-माध्यमेन कागदरहित-कार्यप्रणाली प्रत्यक्षतया वृक्षान् पर्यावरणं च रक्षति।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'अन्तर्जाले' तथा 'रेलयानयात्रायाम्' इति उभयोरपि पदयोः षष्ठी-विभक्तिः प्रयुक्ता अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। 'अन्तर्जाले' (इंटरनेट पर) तथा 'रेलयानयात्रायाम्' (रेल यात्रा में) अधिकरणकारके सप्तमी-विभक्तिः एकवचनम् अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'डिजिभारतम्' पाठस्य तथ्यानि डिजिटल-सावधानतां च आधारीकृत्य सत्यानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अधुना चिकित्सालये आपणेषु च रूप्यकाणां स्थाने डेबिट-कार्ड/UPI द्वारा धनप्रदानं भवति" },
            { id: "b", text: "संपूर्णं विश्वम् अद्य करगते चलदूरभाषयन्त्रे समाहितम् इव दृश्यते" },
            { id: "c", text: "डिजिटल-लेनदेन-समये स्वस्य OTP अजनबीजनैः सह सहसा साक्षात् साझा करणीयः" },
            { id: "d", text: "'क्रेतुम्' शब्दस्य अर्थः 'खरीदने के लिए' (क्री + तुमुन्) इति भवति" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (d) शुद्धानि सन्ति; डिजिटल-सुरक्षायै OTP-गोपनीयतायाः पालनम् अनिवार्यम् अस्ति, कदापि केनापि सह न साझा करणीयः (c असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "मञ्जुलमञ्जूषा सुन्दरसुरभाषा",
      description:
        "संस्कृतभाषायाः ('सुरभाषा') वैज्ञानिकता, शब्दनिर्माणक्षमता, भारतस्य भाषासु प्रभावः, तथा मनोरञ्जक-प्रहेलिकाः (Riddles)।",
      htmlContent: `
        <h2>1. देववाणी संस्कृतस्य वैशिष्ट्यम्</h2>
        <p><strong>'मञ्जुलमञ्जूषा सुन्दरसुरभाषा'</strong> पाठः संस्कृतस्य ('सुरभाषा' / देववाणी) मधुरतां, वैज्ञानिक-संरचनां, तथा शब्दरत्न-मञ्जूषां प्रस्तौति। अस्मिन् एकायां लघुकक्षायां वा संवादे प्रहेलिकाभिः (Riddles), श्लेष-चमत्कारैः, विविध-भारती-भाषाणां जननीरूपेण च संस्कृतस्य महिमा वर्णितः अस्ति।</p>

        <h2>2. संस्कृतस्य प्रमुख-विशेषताः</h2>
        <table>
          <thead>
            <tr>
              <th>पक्षः</th>
              <th>संस्कृतस्य अद्वितीयता</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>वैज्ञानिक-वर्णमाला</strong></td><td>उच्चारणस्थानक्रमेण (कण्ठ्य $\\to$ ओष्ठ्य) स्वर-व्यञ्जनानां सुव्यवस्थितः क्रमः</td></tr>
            <tr><td><strong>सङ्गणक-अनुकूलता</strong></td><td>असन्दिग्ध-व्याकरणनियमाः (पाणिनीया अष्टाध्यायी), कम शब्दों में सटीक अर्थ</td></tr>
            <tr><td><strong>शब्द-समृद्धिः</strong></td><td>एकस्य धातु-उपसर्ग-योगेन शतशः नूतनशब्दानां निर्माणम् (यथा 'हृ' $\\to$ प्रहार, आहार, संहार, विहार, परिहार)</td></tr>
            <tr><td><strong>प्रहेलिका-क्रीडा</strong></td><td>पदान्त-लोपे वा श्लेषे गुप्त-उत्तर-अन्वेषणम् (यथा—<em>"अपदो दूरगामी च साक्षरो न च पण्डितः..."</em> = पत्रम्!)</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रसिद्धा प्रहेलिका (Riddle Example)</span>
          <p><span class="note-formula">अपदो दूरगामी च साक्षरो न च पण्डितः। अमुखः स्फुटवक्ता च यो जानाति स पण्डितः।।</span><br/>
          <strong>उत्तरम्:</strong> <strong>पत्रम् (लिखिता चिट्ठी)</strong> — पैर नहीं फिर भी दूर जाता है, अक्षरों से युक्त है पर विद्वान नहीं, मुँह नहीं फिर भी साफ बात कह देता है!</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — 'हृ' धातुना उपसर्ग-चमत्कारः</span>
          <p><strong>प्रहारः</strong> (चोट), <strong>आहारः</strong> (भोजन), <strong>संहारः</strong> (नाश), <strong>विहारः</strong> (भ्रमण) — एकस्य 'हृ' धातोः भिन्नैः उपसर्गैः भिन्नार्थाः जायन्ते!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — शब्दार्थः</span>
          <p><strong>मञ्जुलः</strong> = मनोहरः / सुन्दरः | <strong>मञ्जूषा</strong> = पेटिका (Treasure box) | <strong>सुरभाषा</strong> = देवभाषा संस्कृतम्।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — प्रहेलिका-समाधानम्</span>
          <p><em>"कः संजघान कृष्णः, का शीतलवाहिनी गङ्गा..."</em> अत्र पदे मिलित्वा पठनेन उत्तरं निस्सरति ('कंसं जघान कृष्णः', 'काशी-तलवाहिनी गङ्गा')!</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ध्यान दें</span>
          <ul>
            <li>'मञ्जुषा' शब्दस्य अर्थः <strong>पेटिका / पिटारा</strong> तथा 'सुरभाषा' शब्दस्य अर्थः <strong>संस्कृतभाषा</strong> भवति।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'अपदो दूरगामी च साक्षरो न च पण्डितः। अमुखः स्फुटवक्ता च...' इति प्रसिद्ध-प्रहेलिकायाः उत्तरं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गजः" },
            { id: "b", text: "पत्रम् (Letter)" },
            { id: "c", text: "मेघः" },
            { id: "d", text: "नदी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पत्र के पैर नहीं हैं फिर भी दूर जाता है, अक्षरयुक्त होने पर भी पंडित नहीं, और बिना मुख के सब स्पष्ट बता देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठशीर्षके 'मञ्जुलमञ्जूषा' इत्यत्र 'मञ्जूषा' शब्दस्य अर्थः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पर्वतः" },
            { id: "b", text: "सुन्दरी पेटिका (रत्न-पिटारा)" },
            { id: "c", text: "नौका" },
            { id: "d", text: "दुर्गम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "मञ्जुल = सुन्दर/मनोहर, मञ्जूषा = रत्नों की पेटिका (शब्द-भण्डार)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृते उपसर्ग-परिवर्तनेन एकस्यैव धातोः (यथा 'हृ' -> आहारः, प्रहारः, विहारः) विविधार्थाः जायन्ते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। 'उपसर्गेण धात्वर्थो बलादन्यत्र नीयते' इति संस्कृतव्याकरणस्य वैशिष्ट्यम्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृतभाषायाः प्रमुख-विशेषताः चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पाणिनीया व्याकरणव्यवस्था अत्यन्तं वैज्ञानिकी अस्ति" },
            { id: "b", text: "संस्कृते श्लेष-प्रहेलिकानां समृद्धा परम्परा अस्ति" },
            { id: "c", text: "अनेकासु भारतीयभाषासु संस्कृतस्य प्रचुरशब्दाः विद्यन्ते" },
            { id: "d", text: "संस्कृते कापि वर्णमाला वा व्याकरणं नास्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) सुरभाषायाः गौरवपूर्ण-विशेषताः सन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठशीर्षके प्रयुक्तयोः 'मञ्जुलः' तथा 'सुरभाषा' पदयोः क्रमशः कः अर्थः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कठोरः तथा विदेशीभाषा" },
            { id: "b", text: "मनोहरः / सुन्दरः तथा देवभाषा संस्कृतम्" },
            { id: "c", text: "प्राचीनः तथा केवलं लिपिः" },
            { id: "d", text: "अल्पः तथा लोककथा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'मञ्जुलः' अर्थात् सुन्दरः/मनोहरः, 'मञ्जूषा' अर्थात् पेटिका, तथा 'सुरभाषा' (देववाणी) अर्थात् संस्कृतभाषा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'हृ' धातोः भिन्नैः उपसर्गैः निर्मितेषु पदेषु 'भ्रमणम् (सैर)' तथा 'नाशः' इत्यर्थयोः क्रमशः के पदे स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आहारः तथा परिहारः" },
            { id: "b", text: "प्रहारः तथा उपहारः" },
            { id: "c", text: "विहारः (भ्रमणम्) तथा संहारः (नाशः)" },
            { id: "d", text: "उद्धारः तथा आहारः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "वि + हृ = विहारः (भ्रमणम्), सम् + हृ = संहारः (नाशः), प्र + हृ = प्रहारः (चोट), आ + हृ = आहारः (भोजनम्)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'कः संजघान कृष्णः, का शीतलवाहिनी गङ्गा?' — एतस्य श्लेष-प्रहेलिकायाः गूढम् उत्तरं कथं निस्सरति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "श्लोकस्य अन्तिमाक्षरं त्यक्त्वा" },
            { id: "b", text: "प्रथमपदानां विपरीतं पठित्वा" },
            { id: "c", text: "सर्वेषां स्वराणां लोपं कृत्वा" },
            { id: "d", text: "प्रथम-द्वितीयपदे मिलित्वा पठनेन—'कंसं जघान कृष्णः' (कंसम्) तथा 'काशी-तलवाहिनी गङ्गा' (काशी)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "श्लेषचमत्कारात् 'कः + सं' मिलित्वा 'कंसम्' तथा 'का + शीतल...' मिलित्वा 'काशी-तलवाहिनी' इति चमत्कारपूर्णं समाधानं लभ्यते।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "संस्कृतस्य वर्णमालायाः क्रमः उच्चारणस्थान-आधारितः (कण्ठ्यतः ओष्ठ्यपर्यन्तं) वैज्ञानिकः न वर्तते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। संस्कृत-वर्णमाला कण्ठ-तालु-मूर्धा-दन्त-ओष्ठ इति उच्चारणस्थानानां पूर्ण-वैज्ञानिकक्रमेण व्यवस्थिता अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संस्कृतभाषायाः शब्दसमृद्धिं व्याकरणं च आधारीकृत्य शुद्धानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पाणिनीया 'अष्टाध्यायी' असन्दिग्ध-नियमैः सङ्गणक-अनुकूला मन्यते" },
            { id: "b", text: "'प्रहारः' (चोट) तथा 'आहारः' (भोजनम्) एकस्यैव 'हृ' धातोः भिन्न-उपसर्गैः निष्पन्नौ स्तः" },
            { id: "c", text: "संस्कृते उपसर्ग-प्रयोगात् धातोः अर्थे कदापि परिवर्तनं न जायते" },
            { id: "d", text: "'अपदो दूरगामी' प्रहेलिकायां 'अमुखः स्फुटवक्ता' पदस्य अर्थः बिना मुख के भी साफ बात कहने वाला (पत्रम्) अस्ति" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (d) सत्यानि कथनानि सन्ति; उपसर्ग-परिवर्तनेन धातोः अर्थः सर्वथा परिवर्तते (c असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "पश्यत कोणमैशान्यं भारतस्य मनोहरम्",
      description:
        "भारतस्य ईशान्य-प्रदेशस्य ('अष्टलक्ष्मी' — सप्तभगिन्यः तथा सिक्किम) प्राकृतिकं सौन्दर्यं, लोकसंस्कृतिः, उत्सवाः, वन्यजीवनं च।",
      htmlContent: `
        <h2>1. ईशान्यभारतम् — अष्टलक्ष्मी-परिचयः</h2>
        <p><strong>ईशानः कोणः (North-East)</strong> भारतस्य उत्तर-पूर्वदिशायाम् अवस्थितः अत्यन्तं रमणीयः प्रदेशः अस्ति। अत्र <strong>'सप्तभगिन्यः' (Seven Sisters)</strong> इति नाम्ना प्रसिद्धानि सप्त राज्यानि—<strong>अरुणाचलप्रदेशः, असमः, मणिपुरम्, मेघालयः, मिजोरमः, नागालैण्डः, त्रिपुरा</strong>—तथा भ्रातृरूपः <strong>सिक्किम-प्रदेशः</strong> च मिलित्वा <strong>'अष्टलक्ष्मी'</strong> इति कथ्यन्ते।</p>

        <h2>2. ईशान्यराज्यानां वैशिष्ट्य-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>राज्यम्</th>
              <th>प्रसिद्ध-विशेषता / आकर्षणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>असमः</strong></td><td>ब्रह्मपुत्रनदः, काजीरङ्गा-उद्यानम् (एकशृङ्ग-गण्डकः), बिहु-नृत्यं च</td></tr>
            <tr><td><strong>मेघालयः</strong></td><td>चेरापूँजी-मावसिनराम (सर्वाधिका वृष्टिः), जीवितानि मूलसेतवः (Living Root Bridges)</td></tr>
            <tr><td><strong>मणिपुरम्</strong></td><td>लोकटक-सरः (विश्वस्य एकमात्रं प्लवमानं केइबुल-लामजाओ उद्यानम्), मणिपुरी-नृत्यम्</td></tr>
            <tr><td><strong>अरुणाचलप्रदेशः</strong></td><td>सूर्योदयस्य भूमिः ('अरुण' = सूर्यः), तवाङ्ग-बौद्धमठः</td></tr>
            <tr><td><strong>नागालैण्ड / मिजोरम / त्रिपुरा</strong></td><td>हॉर्नबिल-उत्सवः, वंश-हस्तशिल्पम् (Bamboo crafts), ऊनकोटि-शिल्पानि</td></tr>
            <tr><td><strong>सिक्किमः</strong></td><td>कञ्चनजङ्घा-शिखरः, भारतस्य प्रथमं <strong>पूर्ण-जैविकं (100% Organic)</strong> राज्यम्</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">सांस्कृतिक-ऐक्यम्</span>
          <p>विविधाः जनजातीय-परम्पराः, पर्वत-नदी-वन-सम्पदा, पर्यावरण-संरक्षणं, हस्तकला च ईशान्यभारतं देशस्य गौरवशालिनं मुकुटं रचयन्ति।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — सप्तभगिनीषु कानि राज्यानि?</span>
          <p>अरुणाचलप्रदेशः, असमः, मणिपुरम्, मेघालयः, मिजोरमः, नागालैण्डः, त्रिपुरा। (सिक्किमं योजयित्वा 'अष्टलक्ष्मी' भवति।)</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — समास-परिचयः</span>
          <p><strong>सप्तभगिन्यः</strong> = सप्तानां भगिनीनां समाहारः (द्विगुसमासः) | <strong>वंशहस्तशिल्पम्</strong> = वंशस्य हस्तशिल्पम् (तत्पुरुषः)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — शब्दार्थः</span>
          <p><strong>ऐशान्यम्</strong> = उत्तर-पूर्वदिशासम्बन्धि (ईशानकोणः) | <strong>अरुणः</strong> = प्रातःकालीनः सूर्यः।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">अष्टौ दिशः (Eight Directions)</span>
          <ul>
            <li>पूर्व-उत्तरयोः मध्यदिशा <strong>ईशानः (ईशानकोणः)</strong> उच्यते—अतः North-East को संस्कृत में 'ऐशान्य कोण' कहते हैं!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "संस्कृते 'ईशानकोणः' (ऐशान्यं कोणम्) कस्यै दिशे प्रयुज्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दक्षिण-पश्चिमदिशे" },
            { id: "b", text: "उत्तर-पूर्वदिशे (North-East)" },
            { id: "c", text: "उत्तर-पश्चिमदिशे" },
            { id: "d", text: "केवलं दक्षिणदिशे" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पूर्व-उत्तरयोः मध्यदिशा ईशानकोणः (North-East) इति कथ्यते।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भारतस्य ईशान्य-प्रदेशे 'सप्तभगिन्यः' + 'सिक्किमः' एतानि अष्ट राज्यानि सम्मिलितरूपेण किं कथ्यन्ते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पञ्चाबम्" },
            { id: "b", text: "अष्टलक्ष्मी" },
            { id: "c", text: "विन्ध्यप्रदेशः" },
            { id: "d", text: "मरुभूमिः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "7 सप्तभगिन्यः + सिक्किमः = भारतस्य 'अष्टलक्ष्मी' इति गौरवपूर्णं नाम प्रसिद्धम् अस्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "काजीरङ्गा-राष्ट्रियोद्यानम् एकशृङ्ग-गण्डकाय (One-horned Rhinoceros) असमराज्ये प्रसिद्धम् अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। असमराज्यस्थं काजीरङ्गा-उद्यानम् एकशृङ्गगण्डकस्य प्रमुखं संरक्षणस्थलं वर्तते।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ईशान्यभारतस्य राज्यानि वैशिष्ट्यानि च शुद्धतया चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मेघालये मावसिनराम-चेरापूँजी च अधिकवृष्ट्यै प्रसिद्धे स्तः" },
            { id: "b", text: "मणिपुरे लोकटक-सरोवरे प्लवमानं केइबुल-लामजाओ उद्यानं वर्तते" },
            { id: "c", text: "सिक्किमः पूर्ण-जैविककृषि-राज्यरूपेण विख्यातः" },
            { id: "d", text: "अरुणाचलप्रदेशः थार-मरुभूमौ स्थितः अस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) ईशान्यभारतस्य सत्यानि भौगोलिकतथ्यानि सन्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भारतस्य ईशान्य-प्रदेशे 'अरुणाचलप्रदेशः' किं नाम्ना प्रसिद्धः अस्ति, तत्र प्रमुखः बौद्धमठश्च कुत्र विद्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मरुस्थलस्य भूमिः; अजमेर-मठः" },
            { id: "b", text: "सूर्योदयस्य भूमिः ('अरुण' = सूर्यः); तवाङ्ग-बौद्धमठः" },
            { id: "c", text: "हिमशून्य-भूमिः; मदुरै-मठः" },
            { id: "d", text: "पश्चिम-सागरतटः; पुरी-मठः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'अरुणः' अर्थात् प्रातःकालीनः सूर्यः; भारते प्रथमः सूर्योदयः अत्र भवति तथा प्रसिद्धः तवाङ्ग-बौद्धमठः अपि अत्रैव स्थितः।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सप्तभगिन्यः' तथा 'वंशहस्तशिल्पम्' पदयोः क्रमशः कौ समासौ स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "द्वन्द्वसमासः तथा बहुव्रीहिसमासः" },
            { id: "b", text: "अव्ययीभावसमासः तथा कर्मधारयः" },
            { id: "c", text: "द्विगुसमासः (सप्तानां भगिनीनां समाहारः) तथा तत्पुरुषसमासः (वंशस्य हस्तशिल्पम्)" },
            { id: "d", text: "तत्पुरुषसमासः तथा द्विगुसमासः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "सङ्ख्यापूर्वः 'सप्तभगिन्यः' द्विगुसमासः अस्ति, तथा 'वंशस्य हस्तशिल्पम्' इति षष्ठी-तत्पुरुषसमासः अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "ईशान्यभारतस्य राज्यानां प्रमुख-आकर्षणानां च शुद्धं सम्मेलन-चतुष्टयं (Correct matching) चिनुत:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "असमः — लोकटक-सरः; मणिपुरम् — तवाङ्ग; सिक्किमः — काजीरङ्गा; मेघालयः — कञ्चनजङ्घा" },
            { id: "b", text: "मेघालयः — कञ्चनजङ्घा; असमः — बिहु-नृत्यं मावसिनराम च; सिक्किमः — ऊनकोटि" },
            { id: "c", text: "अरुणाचलः — बिहु; त्रिपुरा — काजीरङ्गा; नागालैण्डः — लोकटक-सरः; असमः — हॉर्नबिल" },
            { id: "d", text: "असमः — ब्रह्मपुत्रः-बिहु; मेघालयः — जीवित-मूलसेतवः; मणिपुरम् — लोकटक-सरः; सिक्किमः — कञ्चनजङ्घा" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "असमः (ब्रह्मपुत्रः, काजीरङ्गा, बिहु), मेघालयः (जीवित-मूलसेतवः), मणिपुरम् (लोकटक-सरः), तथा सिक्किमः (कञ्चनजङ्घा-शिखरः) इति शुद्धं सम्मेलनम् अस्ति।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "अष्टसु दिशासु पश्चिम-दक्षिणयोः मध्यदिशा 'ईशानकोणः' (ऐशान्यम्) कथ्यते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। पूर्व-उत्तरयोः मध्यदिशा (North-East) 'ईशानकोणः' उच्यते; दक्षिण-पश्चिमदिशा तु नैर्ऋत्यकोणः अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'अष्टलक्ष्मी' प्रदेशस्य संस्कृतिं भूगोलं च आधारीकृत्य शुद्धानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "नागालैण्डप्रदेशे प्रसिद्धः 'हॉर्नबिल-उत्सवः' आचर्यते" },
            { id: "b", text: "सिक्किमः 'सप्तभगिनीषु' (Seven Sisters) परिगण्यते, न तु भ्रातृरूपः राज्यः" },
            { id: "c", text: "त्रिपुरायां प्राचीन-शैलशिल्पानि 'ऊनकोटि' प्रसिद्धानि सन्ति" },
            { id: "d", text: "वंश-हस्तशिल्पं (Bamboo crafts) जनजातीय-कला च ईशान्यभारतस्य गौरवम् अस्ति" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (c), तथा (d) शुद्धानि तथ्यानि सन्ति; सप्तभगिन्यः (अरुणाचल-असम-मणिपुर-मेघालय-मिजोरम-नागालैण्ड-त्रिपुरा) + भ्रातृरूपः सिक्किमः मिलित्वा 'अष्टलक्ष्मी' कथ्यन्ते (b असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "कोऽरुक्?",
      description:
        "महर्षिः वाग्भटः प्रसंगः — कः नीरोगः भवति? 'हितभुक्, मितभुक्, ऋतुभुक्' इति आयुर्वेदस्य त्रिविध-आरोग्यसूत्रम्।",
      htmlContent: `
        <h2>1. आरोग्य-संवादः (Who Is Truly Healthy?)</h2>
        <p><strong>'कोऽरुक्?'</strong> अर्थात् <em>"कः नीरोगः (अरुक् = रोगरहितः) अस्ति?"</em> आयुर्वेदस्य प्रख्यातः आचार्यः <strong>वाग्भटः</strong> पक्षिरूपेण आगत्य महर्षिं <strong>चरकं</strong> वा विद्वान् जनः पप्रच्छ—'कोऽरुक्? कोऽरुक्?' तदा उत्तरं लब्धम्—<span class="note-formula">हितभुक्, मितभुक्, ऋतुभुक्!</span> यः एतत् त्रयं पालयति सः एव सदैव स्वस्थः तिष्ठति।</p>

        <h2>2. आयुर्वेदस्य त्रिविध-आरोग्यसूत्राणि</h2>
        <table>
          <thead>
            <tr>
              <th>सूत्रम्</th>
              <th>विग्रहः / अर्थः</th>
              <th>वैज्ञानिक-लाभः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>हितभुक्</strong></td>
              <td>हितकरं (पौष्टिकं शुद्धं) भोजनं भुङ्क्ते यः</td>
              <td>जङ्क-फूड् त्यक्त्वा ताजा फल-शाक-अन्नसेवनेन रोगप्रतिरोधकशक्तिः वर्धते</td>
            </tr>
            <tr>
              <td><strong>मितभुक्</strong></td>
              <td>परिमितं (अल्पं वा आवश्यकतानुसारं) भुङ्क्ते यः</td>
              <td>अतिभोजनेन अजीर्णं स्थूलता च जायते; संतुलितमात्रया पाचनं सम्यग् भवति</td>
            </tr>
            <tr>
              <td><strong>ऋतुभुक् / शाकभुक्</strong></td>
              <td>ऋत्वनुसारं (मौसम के अनुकूल) पवित्रं च भोजनम्</td>
              <td>प्रकृति-ऋतुना सह शरीरस्य तादात्म्यं तिष्ठति</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">सन्धि-चमत्कारः: कोऽरुक्?</span>
          <p><span class="note-formula">कः + अरुक् = कोऽरुक्</span> (विसर्ग-उत्व + पूर्वरूपसन्धिः)! 'रुक्' अर्थात् रोगः; 'अरुक्' (न रुक् यस्य सः — नञ्-बहुव्रीहिः) = रोगरहितः (नीरोगः)।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — अन्ये स्वास्थ्यनियमाः</span>
          <p>आचार्यवाग्भटः अपि उपदिशति—भोजनान्ते पदे शतम् (शतावली / टहलना), सूर्योदयात् पूर्वं जागरणं, स्वच्छजलपानं च निरामय-जीवनाय आवश्यकम्।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — शब्दार्थ-विलोमः</span>
          <p><strong>अरुक् (नीरोगः)</strong> × रुग्णः / सरोगाः | <strong>हितम्</strong> × अहितम् | <strong>मितम्</strong> × अमितम्।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — 'भुज्' धातुः</span>
          <p>'भुक्' पदं <strong>भुज् (खाना / भोगना)</strong> धातोः निष्पन्नम् अस्ति। 'हितभुक्' = हितकर भोजन करने वाला।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">त्रिसूत्रं कण्ठस्थं कुरुत</span>
          <ul>
            <li><strong>हितभुक् + मितभुक् + ऋतुभुक्</strong> = नीरोग-जीवनस्य आयुर्वेदीयः मन्त्रः।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "आयुर्वेदे 'कोऽरुक्?' (कः नीरोगः?) इति प्रश्नस्य त्रिसूत्रात्मकं समाधानं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रात्रौ बहुभोजनं दिवा शयनम्" },
            { id: "b", text: "हितभुक्, मितभुक्, ऋतुभुक् (अशकभुक्/शाकभुक्)" },
            { id: "c", text: "केवलं मिष्टान्नभक्षणम्" },
            { id: "d", text: "भोजनस्य पूर्णत्यागः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पौष्टिक (हितभुक्), संतुलित मात्रा में (मितभुक्) तथा ऋतु के अनुकूल (ऋतुभुक्) भोजन करने वाला सदैव नीरोग रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कोऽरुक्' इति पदस्य शुद्धः सन्धि-विच्छेदः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "को + रुक्" },
            { id: "b", text: "कः + अरुक्" },
            { id: "c", text: "का + अरुक्" },
            { id: "d", text: "कम् + रुक्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "कः + अरुक् -> को + अरुक् -> कोऽरुक् (उत्व + पूर्वरूपसन्धिः)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मितभुक्' इत्यस्य अर्थः 'परिमितं (संतुलितमात्रया) भोजनं कुर्वन्' इति भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। 'मित' अर्थात् नपा-तुला / संतुलित।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "स्वास्थ्यरक्षणाय उपयुक्तानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अतिभोजनं त्यक्त्वा मितभोजनं करणीयम्" },
            { id: "b", text: "ऋतु-अनुकूलं शुद्धं ताजा भोजनं सेवनीयम्" },
            { id: "c", text: "'अरुक्' शब्दस्य अर्थः 'रोगरहितः' अस्ति" },
            { id: "d", text: "नित्यं केवलं तैलमय-जङ्कफूड् खादनीयम्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) आयुर्वेदीय-स्वास्थ्यनियमैः सह संगतानि सन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आयुर्वेदीय-त्रिसूत्रे 'ऋतुभुक्' इत्यस्य कः अर्थः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रात्रौ विलम्बेन जङ्कफूड्-भक्षणम्" },
            { id: "b", text: "ऋतु-अनुकूलं (मौसम के अनुसार) पवित्रं ताजा च भोजनम्" },
            { id: "c", text: "केवलं शीतपेयानां पानम्" },
            { id: "d", text: "भोजनस्य पूर्ण-त्यागः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'ऋतुभुक्' अर्थात् यः ऋतूनाम् अनुकूलं शुद्धं शाकादि-भोजनं सेवते, येन प्रकृति-ऋतुना सह शरीरस्य तादात्म्यं तिष्ठति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अरुक्' इति पदस्य शुद्धः समास-विग्रहः तथा विलोमपदं किं भवति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रोगेण युक्तः (तत्पुरुषः); विलोमः = नीरोगः" },
            { id: "b", text: "रूग्णस्य अभावः (द्विगुः); विलोमः = स्वस्थः" },
            { id: "c", text: "न रुक् यस्य सः (नञ्-बहुव्रीहिः) = रोगरहितः; विलोमः = रुग्णः / सरोगः" },
            { id: "d", text: "आ + रुक् (अव्ययीभावः); विलोमः = हितम्" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'रुक्' अर्थात् रोगः। 'न रुक् यस्य सः' इति नञ्-बहुव्रीहिसमासेन 'अरुक्' (रोगरहितः/नीरोगः) निष्पद्यते, तस्य विलोमः 'रुग्णः' अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथनम् (A): आचार्यः वाग्भटः 'हितभुक्, मितभुक्, ऋतुभुक्' सूत्राणां पालनेन सह 'भोजनान्ते पदे शतम्' (शतावली) अपि उपदिशति। कारणम् (R): अतिभोजनम् अजीर्णं स्थूलतां च जनयति, यदा तु संतुलित-मात्रा च पाचन-नियमाः शरीरं बलवद् नीरोगं च स्थापयन्ति।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A तथा R उभे सत्ये स्तः, R च A इत्यस्य समुचितं कारणम् अस्ति" },
            { id: "b", text: "A तथा R उभे सत्ये स्तः, किन्तु R, A इत्यस्य कारणं नास्ति" },
            { id: "c", text: "A सत्यम् अस्ति, किन्तु R असत्यम् अस्ति" },
            { id: "d", text: "A असत्यम् अस्ति, किन्तु R सत्यम् अस्ति" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पाचनक्रियायाः स्वास्थ्यार्थं परिमित-हितकर-भोजनेन सह भोजनान्ते शतपदगमनं (टहलना) आयुर्वेदस्य वैज्ञानिकः नियमः अस्ति।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'हितभुक्' तथा 'मितभुक्' पदेषु विद्यमानः 'भुक्' शब्दः 'पठ्' धातोः निष्पन्नः अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। 'भुक्' पदं 'भुज्' (खाना / भोगना) धातोः निष्पन्नम् अस्ति, न तु 'पठ्' धातोः।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आयुर्वेदीय-आरोग्यनियमान् पाठीयव्याकरणं च आधारीकृत्य शुद्धानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'कोऽरुक्' पदे विसर्ग-उत्व + पूर्वरूपसन्धिः वर्तते (कः + अरुक्)" },
            { id: "b", text: "सूर्योदयात् पूर्वं जागरणं स्वच्छजलपानं च निरामयजीवनाय आवश्यकम् अस्ति" },
            { id: "c", text: "ताजा फल-शाक-अन्नसेवनेन रोगप्रतिरोधकशक्तिः क्षीणा भवति" },
            { id: "d", text: "'हितम्' शब्दस्य विलोमपदम् 'अहितम्' तथा 'मितम्' इत्यस्य 'अमितम्' भवति" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (d) सत्यानि सन्ति; पौष्टिक-फल-शाक-अन्नसेवनेन रोगप्रतिरोधकशक्तिः वर्धते, न क्षीयते (c असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "सन्निमित्ते वरं त्यागः (क-भागः)",
      description:
        "हितोपदेशात् वीरवर-कथायाः प्रथमः भागः — राजा शूद्रकः, निष्ठावान् सेवकः वीरवरः, मध्यरात्रौ करुणक्रन्दनस्य कारणान्वेषणम्।",
      htmlContent: `
        <h2>1. कथा-प्रसंगः (भाग १ — वीरवरस्य आगमनं परीक्षा च)</h2>
        <p><strong>'सन्निमित्ते वरं त्यागः'</strong> (शुभ उद्देश्य हेतु किया गया त्याग श्रेष्ठ होता है) कथा <strong>नारायणपण्डित-रचित-हितोपदेशात्</strong> गृहीता अस्ति। शोभावती-नगरे न्यायप्रियः राजा <strong>शूद्रकः</strong> आसीत्। एकदा <strong>वीरवरः</strong> नाम राजपुत्रः राज्ञः सेवां स्वीकृतवान्। सः नित्यं चतुःशत-सुवर्णमुद्राः वेतने प्राप्नोति स्म—तासु अर्धं देवेभ्यः ब्राह्मणेभ्यश्च, अर्धस्य अर्धं दीनेभ्यः दत्त्वा, अवशिष्टेन स्वपरिवारस्य पालनं करोति स्म।</p>
        <p>एकदा वर्षाकाले अर्धरात्रौ राजा कस्याश्चित् स्त्रियाः करुणं क्रन्दनम् अशृणोत्। राजा वीरवरं कारणं ज्ञातुं प्रेषितवान्, स्वयं च अदृश्यरूपेण तस्य पृष्ठतः अगच्छत्।</p>

        <h2>2. प्रमुख-पात्राणि एवं शब्दार्थ-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>अर्थः</th>
              <th>सन्धिः / समासः</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>सन्निमित्ते</strong></td><td>श्रेष्ठ उद्देश्य के लिए</td><td>सत् + निमित्ते (जश्त्व-अनुनासिकसन्धिः)</td></tr>
            <tr><td><strong>वरम्</strong></td><td>श्रेष्ठम् (Better/Superior)</td><td>अव्ययम्</td></tr>
            <tr><td><strong>दीनेभ्यः</strong></td><td>गरीबों को / के लिए</td><td>चतुर्थी बहुवचनम् ('दा' योगे चतुर्थी)</td></tr>
            <tr><td><strong>करुणक्रन्दनम्</strong></td><td>दर्द भरा रोना</td><td>करुणं क्रन्दनम् (कर्मधारयः)</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">वीरवरस्य आदर्श-व्यक्तिगत-बजटम्</span>
          <p><strong>50% (200 मुद्राः):</strong> धार्मिक-सामाजिककार्येभ्यः | <strong>25% (100 मुद्राः):</strong> दीन-दुःखिभ्यः | <strong>25% (100 मुद्राः):</strong> स्वपरिवार-भोजनाय! कर्तव्यनिष्ठा सह दानशीलता वीरवरस्य चरित्रं महान् करोति।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — राज्ञा शूद्रकेण कः प्रेषितः?</span>
          <p>अर्धरात्रौ करुणक्रन्दनस्य कारणं ज्ञातुं राजा शूद्रकः निष्ठावन्तं <strong>वीरवरं</strong> प्रेषितवान्।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — धातु-लकार-परिचयः</span>
          <p><strong>अशृणोत्</strong> = श्रु + लङ् लकारः (भूतकालः), प्र.पु. एकवचनम् | <strong>अगच्छत्</strong> = गम् + लङ् लकारः।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — सन्धि-अभ्यासः</span>
          <p><strong>सन्निमित्ते</strong> = सत् + निमित्ते (व्यञ्जनसन्धिः) | <strong>अर्धरात्रौ</strong> = अर्ध + रात्रौ।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">प्रमुख-नामानि</span>
          <ul>
            <li>ग्रन्थः: <strong>हितोपदेशः</strong>; नगरी: <strong>शोभावती</strong>; नृपः: <strong>शूद्रकः</strong>; सेवकः: <strong>वीरवरः</strong>।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'सन्निमित्ते वरं त्यागः' कथा कस्मात् प्रसिद्ध-संस्कृत-कथाग्रन्थात् उद्धृता अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रामायणात्" },
            { id: "b", text: "हितोपदेशात् (नारायणपण्डितकृतात्)" },
            { id: "c", text: "अर्थशास्त्रात्" },
            { id: "d", text: "मेघदूतात्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "नारायणपण्डितेन रचितात् 'हितोपदेशः' ग्रन्थात् वीरवरस्य एषा कथा गृहीता।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सन्निमित्ते' इति पदस्य शुद्धः सन्धि-विच्छेदः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सम् + निमित्ते" },
            { id: "b", text: "सत् + निमित्ते" },
            { id: "c", text: "सन् + इमित्ते" },
            { id: "d", text: "सद् + मित्त" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "सत् + निमित्ते -> यरोऽनुनासिके अनुनासिको वा (त् -> न्) इति सन्निमित्ते भवति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "वीरवरः स्ववेतनस्य सम्पूर्णं भागं केवलं स्वसुखाय व्ययति स्म।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। सः अर्धं देव-ब्राह्मणेभ्यः, चतुर्थांशं दीनेभ्यः, चतुर्थांशं च परिवाराय व्ययति स्म।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कथायाः प्रथमभागानुसारं सत्यानि तथ्यानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शोभावतीनगर्याः राजा शूद्रकः आसीत्" },
            { id: "b", text: "वीरवरः कर्तव्यनिष्ठः दानशीलश्च राजसेवकः आसीत्" },
            { id: "c", text: "वर्षाकाले रात्रौ स्त्रियाः करुणक्रन्दनं श्रुतं बभूव" },
            { id: "d", text: "वीरवरः भीतः सन् पलायितः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) क-भागस्य घटनाः सन्ति; वीरवरः निर्भयः रात्रौ अन्वेषणाय निर्गतः।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "वीरवरः नित्यं प्राप्तासु चतुःशत-सुवर्णमुद्रासु (400 मुद्राः) कति मुद्राः दीन-दुःखिभ्यः यच्छति स्म?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "400 मुद्राः (100%)" },
            { id: "b", text: "200 मुद्राः (50%)" },
            { id: "c", text: "100 मुद्राः (अर्धस्य अर्धम् = 25%)" },
            { id: "d", text: "10 मुद्राः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "400 मुद्रासु अर्धम् (200 मुद्राः) देवेभ्यः ब्राह्मणेभ्यश्च, अर्धस्य अर्धम् (100 मुद्राः) दीनेभ्यः, तथा अवशिष्टाः 100 मुद्राः स्वपरिवारस्य भोजनाय व्ययति स्म।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अशृणोत्' तथा 'अगच्छत्' इति क्रियापदयोः लकारः, पुरुषः, वचनं च किम् अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लट्-लकारः (वर्तमानकालः), उत्तमपुरुषः, एकवचनम्" },
            { id: "b", text: "लङ्-लकारः (भूतकालः), प्रथमपुरुषः, एकवचनम्" },
            { id: "c", text: "लृट्-लकारः (भविष्यत्कालः), मध्यमपुरुषः, बहुवचनम्" },
            { id: "d", text: "लोट्-लकारः, प्रथमपुरुषः, द्विवचनम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "अशृणोत् (श्रु + लङ् प्र.पु. एक.) तथा अगच्छत् (गम् + लङ् प्र.पु. एक.) उभे अपि भूतकाल-क्रियापदे स्तः।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथनम् (A): 'दीनेभ्यः धनं ददाति' इत्यत्र 'दीनेभ्यः' पदे चतुर्थी-बहुवचनम् अस्ति तथा 'करुणक्रन्दनम्' पदे कर्मधारयसमासः अस्ति। कारणम् (R): 'दा' धातुयोगे सम्प्रदाने चतुर्थी विभक्तिः भवति तथा विशेषण-विशेष्यभावात् 'करुणं क्रन्दनम्' कर्मधारयः जायते।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A तथा R उभे सत्ये स्तः, R च A इत्यस्य समुचितं कारणम् अस्ति" },
            { id: "b", text: "A तथा R उभे सत्ये स्तः, किन्तु R, A इत्यस्य कारणं नास्ति" },
            { id: "c", text: "A सत्यम् अस्ति, किन्तु R असत्यम् अस्ति" },
            { id: "d", text: "A असत्यम् अस्ति, किन्तु R सत्यम् अस्ति" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "दानार्थक-'दा' धातोः योगे यस्मै दीयते तत्र चतुर्थी विभक्तिः भवति ('दीनेभ्यः'), 'करुणं क्रन्दनम्' इति विशेषण-विशेष्यसमासः कर्मधारयः अस्ति।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "वर्षाकालस्य अर्धरात्रौ वीरवरं कारणान्वेषणाय प्रेषयित्वा राजा शूद्रकः स्वयं राजभवने सुखनिद्रां कृतवान्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। राजा शूद्रकः वीरवरं प्रेषयित्वा स्वयं च अदृश्यरूपेण (गुप्तरूपेण) तस्य पृष्ठतः अगच्छत्।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "क-भागस्य कथास्रोतः व्याकरणं च आधारीकृत्य सत्यानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हितोपदेश-ग्रन्थस्य रचनाकारः आचार्यः नारायणपण्डितः अस्ति" },
            { id: "b", text: "'अर्धरात्रौ' इति पदम् 'अर्ध + रात्रौ' योगेन निर्मितम्" },
            { id: "c", text: "वीरवरः 50% (200 मुद्राः) देवेभ्यः ब्राह्मणेभ्यश्च, 25% (100) दीनेभ्यः, 25% (100) च स्वपरिवाराय व्ययति स्म" },
            { id: "d", text: "राजा शूद्रकः स्वसेवकेषु सर्वथा अविश्वासं कृत्वा वीरवरं बन्दीकृतवान्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) सत्यानि कथनानि सन्ति; राजा शूद्रकः न्यायप्रियः आसीत् तथा वीरवरस्य निष्ठां परीक्षितवान् (d असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "सन्निमित्ते वरं त्यागः (ख-भागः)",
      description:
        "वीरवर-कथायाः द्वितीयः भागः — राज्यलक्ष्म्याः विपत्तिः, वीरवर-पुत्रस्य स्वार्थत्यागः, भगवत्याः वरप्रदानं तथा राज्ञा शूद्रकेण कृतः न्यायः।",
      htmlContent: `
        <h2>1. कथा-सारः (भाग २ — परम-त्यागः एवं सुखदः अन्तः)</h2>
        <p>नगराद् बहिः वीरवरः क्रन्दन्तीं दिव्यां <strong>राजलक्ष्मीम् (राज्यलक्ष्मी)</strong> अपश्यत्। सा अवदत् यत् राजा शूद्रकः तृतीये दिने मरिष्यति, यदि च वीरवरस्य पुत्रः शक्तिधरः भगवत्यै सर्वमङ्गलायै समर्पितः स्यात् तर्हि राजा शतं वर्षाणि जीविष्यति।</p>
        <p>स्वामिभक्तः वीरवरः गृहे गत्वा सपरिवारं विचारितवान्। तस्य वीरः पुत्रः धर्मपत्नी च राज्ञः रक्षार्थम् आत्मत्यागाय सज्जाः अभवन्। रात्रौ पृष्ठतः सर्वं पश्यन् राजा शूद्रकः वीरवरस्य अद्वितीयं त्यागं दृष्ट्वा द्रवितः भूत्वा स्वयं प्राणान् दातुम् उद्यतः अभवत्। तदा <strong>भगवती सर्वमङ्गला</strong> प्रकटीभूय वीरवरस्य परिवारं पुनर्जीवयत् राजा शूद्रकश्च शतवर्षायुः वरम् अलभत।</p>

        <h2>2. नैतिक-मूल्यानि एवं शब्दार्थ-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>तत्वम्</th>
              <th>विश्लेषणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>स्वामिभक्तिः</strong></td><td>वीरवरः राष्ट्रस्य राज्ञश्च कल्याणार्थं सर्वस्वं समर्पयितुं तत्परः आसीत्</td></tr>
            <tr><td><strong>कृतज्ञता (राजा शूद्रकः)</strong></td><td>राजा सेवकस्य त्यागेन अभिभूतः सन् स्वयं प्राणाहुतये उद्यतः जातः—सेवक-स्वामिनोः आदर्शः</td></tr>
            <tr><td><strong>विनाशः × जीवनम्</strong></td><td><strong>सन्निमित्ते वरं त्यागः विनाशे नियते सति</strong> — नष्ट होने वाले शरीर का शुभ कार्य में त्याग ही अमर कीर्ति देता है!</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कथायाः मुख्य-श्लोकः</span>
          <p><span class="note-formula">सन्निमित्ते वरं त्यागो विनाशे नियते सति।</span><br/>
          अर्थात् — जब विनाश (मृत्यु) सुनिश्चित ही है, तो किसी महान, धर्मसंगत और परोपकारी उद्देश्य (सत्-निमित्त) के लिए किया गया त्याग ही श्रेष्ठ होता है।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — क्रन्दन्ती स्त्री का आसीत्?</span>
          <p><strong>उत्तरम्:</strong> सा क्रन्दन्ती स्त्री साक्षात् शूद्रकस्य <strong>राजलक्ष्मीः</strong> आसीत् या राज्ञः आसन्न-संकटाय रोदिति स्म।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — राज्ञः शूद्रकस्य न्यायः</span>
          <p>प्रभाते राजा शूद्रकः वीरवरस्य त्यागं सभायां वर्णयित्वा तस्मै <strong>कर्णाट-देशस्य राज्यम्</strong> (अर्धराज्यम् वा सम्मानम्) अयच्छत्।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — सन्धिः एवं प्रत्ययः</span>
          <p><strong>प्रकटीभूय</strong> = प्रकट + च्वि + भू + ल्यप् | <strong>दृष्ट्वा</strong> = दृश् + क्त्वा | <strong>जीवितुम्</strong> = जीव् + तुमुन्।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">स्मरण-बिन्दवः</span>
          <ul>
            <li>क-भागः: परीक्षा व अन्वेषण; ख-भागः: राजलक्ष्मी-दर्शन, निःस्वार्थ त्याग, भगवती-अनुग्रह और राज्ञः कृतज्ञता।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "अर्धरात्रौ नगराद् बहिः रोदन्ती दिव्या स्त्री का आसीत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वनदेवी" },
            { id: "b", text: "राज्ञः शूद्रकस्य राजलक्ष्मीः" },
            { id: "c", text: "चटका" },
            { id: "d", text: "पड़ोसी राजकुमारी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "सा क्रन्दन्ती स्त्री शूद्रकस्य राजलक्ष्मीः आसीत् या राज्ञः रक्षार्थम् उपायम् अकथयत्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'दृष्ट्वा' इति पदे कः धातुः प्रत्ययश्च स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दृश् + क्त्वा" },
            { id: "b", text: "दा + क्त्वा" },
            { id: "c", text: "दृश् + तुमुन्" },
            { id: "d", text: "पश् + ल्यप्" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "दृश् (देखना) + क्त्वा प्रत्ययः = दृष्ट्वा (देखकर)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथायाः अन्ते भगवती सर्वमङ्गला प्रसन्ना भूत्वा वीरवरस्य परिवारं पुनर्जीवयत्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। वीरवरस्य तथा शूद्रकस्य निःस्वार्थत्यागेन प्रसन्ना देवी सर्वान् जीवितवती।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ख-भागस्य आधारितानि सत्यानि मूल्यानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शुभोद्देश्याय परोपकाराय च कृतः त्यागः श्रेष्ठः भवति" },
            { id: "b", text: "राजा शूद्रकः कृतज्ञः न्यायशीलश्च शासकः आसीत्" },
            { id: "c", text: "निःस्वार्थ-कर्तव्यपालनेन दैवमपि प्रसन्नं भवति" },
            { id: "d", text: "राजा शूद्रकः वीरवरं कारागारे क्षिप्तवान्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) कथायाः नैतिक-सन्देशं दर्शयन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "राजलक्ष्म्याः वचनानुसारं यदि वीरवरस्य पुत्रः _________ भगवत्यै सर्वमङ्गलायै समर्पितः स्यात्, तर्हि राजा शूद्रकः शतं वर्षाणि जीविष्यति।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेघनादः" },
            { id: "b", text: "शक्तिधरः" },
            { id: "c", text: "गोपबन्धुः" },
            { id: "d", text: "रत्नसेनः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "वीरवरस्य वीरस्य पुत्रस्य नाम 'शक्तिधरः' आसीत्, यः राज्ञः प्राणरक्षार्थं स्वयम् आत्मसमर्पणाय सज्जः अभवत्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'प्रकटीभूय' तथा 'जीवितुम्' इति पदयोः शुद्धः प्रकृति-प्रत्यय-विभागः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रकट + क्त्वा; जीव् + ल्यप्" },
            { id: "b", text: "प्रकटी + भू + तव्यत्; जी + तुमुन्" },
            { id: "c", text: "प्रकट + च्वि + भू + ल्यप्; जीव् + तुमुन्" },
            { id: "d", text: "प्र + कटीभू + यत्; जीवित + उम्" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'प्रकट + च्वि + भू + ल्यप् = प्रकटीभूय' (प्रकट होकर) तथा 'जीव् + तुमुन् = जीवितुम्' (जीने के लिए)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'सन्निमित्ते वरं त्यागो विनाशे नियते सति' इति मुख्यश्लोकस्य गहनः दार्शनिकः आशयः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रत्येकं मनुष्येण कदापि कस्यचिद् सहायता न करणीया" },
            { id: "b", text: "राजा सर्वदा सेवकान् वनं प्रति प्रेषयेत्" },
            { id: "c", text: "धनस्य विनाशे सति केवलं रोदनं करणीयम्" },
            { id: "d", text: "यदा शरीरस्य विनाशः (मृत्युः) निश्चितः एव अस्ति, तदा स्वार्थरक्षणात् श्रेष्ठं यत् कस्मैचित् धार्मिकायाः परोपकाराय वा सत्-निमित्ताय त्यागः क्रियेत" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "शरीरं नश्वरम् अस्ति; अतः एतस्य नश्वरदेहस्य शुभोद्देश्याय परोपकाराय वा कृतः त्यागः एव अमरं यशः ददाति।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "प्रभाते राजा शूद्रकः वीरवरस्य अद्भुतं त्यागं राजसभायां गोप्यं रक्षित्वा तस्मै किमपि राज्य-पुरस्कारं नायच्छत्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। प्रभाते राजा शूद्रकः वीरवरस्य त्यागं सभायां ससम्मानं वर्णयित्वा तस्मै कर्णाट-देशस्य राज्यम् अयच्छत्।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "ख-भागस्य कथानकं व्याकरणं च आधारीकृत्य सत्यानि तथ्यानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वीरवरस्य धर्मपत्नी पुत्रः शक्तिधरश्च राज्ञः कल्याणाय आत्मत्यागाय सज्जाः अभवन्" },
            { id: "b", text: "सेवकस्य अद्वितीयं त्यागं दृष्ट्वा राजा शूद्रकः स्वयमपि प्राणान् दातुम् उद्यतः जातः" },
            { id: "c", text: "भगवती सर्वमङ्गला क्रोधेन वीरवरस्य परिवारं वनात् निष्कासितवती" },
            { id: "d", text: "'दृष्ट्वा' इति पदे 'दृश् + क्त्वा' प्रत्ययः विद्यते" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (d) शुद्धानि तथ्यानि सन्ति; भगवती सर्वमङ्गला प्रसन्ना भूत्वा वीरवरस्य परिवारं पुनर्जीवयत् शूद्रकाय च शतवर्षायुः वरम् अददात् (c असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "सम्यग्वर्णप्रयोगेण ब्रह्मलोके महीयते",
      description:
        "पाणिनीय-व्याकरण-प्रशस्तिः — शुद्ध-शब्दप्रयोगस्य महत्त्वम्, अपभ्रंशदोष-निवारणम्, वाचः संस्कारः, तथा शब्द-शुद्धि-अभ्यासः।",
      htmlContent: `
        <h2>1. शुद्ध-वाण्याः महिमा</h2>
        <p>संस्कृतस्य महाभाष्यकारः <strong>महर्षिः पतञ्जलिः</strong> उद्घोषयति—<em>"एकः शब्दः सम्यग् ज्ञातः सुप्रयुक्तः स्वर्गे लोके कामधुग् भवति।"</em> तद्वत् व्याकरणशास्त्रं बोधयति यत् <strong>"सम्यग्वर्णप्रयोगेण ब्रह्मलोके महीयते"</strong> अर्थात् अक्षराणां शब्दानां च शुद्ध-उच्चारणेन प्रयोगेण च मनुष्यः सम्मानं सिद्धिं च लभते।</p>

        <h2>2. अशुद्ध-उच्चारणेन अनर्थस्य उदाहरणानि</h2>
        <table>
          <thead>
            <tr>
              <th>शब्दयुग्मम्</th>
              <th>अर्थभेदः (Difference in Meaning)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>सकलः</strong> vs <strong>शकलः</strong></td><td>सकलः = सम्पूर्णः (All) | शकलः = खण्डः (Piece)</td></tr>
            <tr><td><strong>स्वनः</strong> vs <strong>श्वनः</strong></td><td>स्वनः = ध्वनिः (Sound) | श्वन् = कुक्कुरः (Dog)</td></tr>
            <tr><td><strong>अनिलः</strong> vs <strong>अनलः</strong></td><td>अनिलः = वायुः (Air) | अनलः = अग्निः (Fire)</td></tr>
            <tr><td><strong>ह्रस्वः</strong> vs <strong>दीर्घः</strong></td><td>मात्रा-भेदेन अर्थः परिवर्तते (यथा 'दिन' = दिवसः, 'दीन' = दरिद्रः)</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">व्याकरण-अध्ययनस्य पञ्च प्रयोजनानि (पतञ्जलिः)</span>
          <p><strong>रक्षा, ऊहः, आगमः, लघुः, असन्देहः</strong> — वेद-ज्ञान-रक्षार्थम्, विभक्ति-परिवर्तनाय, अल्पप्रयासेन भाषाज्ञानाय, तथा स्पष्ट-अर्थबोधाय (असन्देह) सम्यग् वर्णप्रयोगः अनिवार्यः अस्ति।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — सन्धि-विच्छेदः</span>
          <p><strong>सम्यग्वर्णप्रयोगेण</strong> = <span class="note-formula">सम्यक् + वर्ण + प्रयोगेण</span> (क् $\\to$ ग् जश्त्वसन्धिः: झलां जशोऽन्ते!)।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — श-ष-स भेदः</span>
          <p><strong>श</strong> (तालव्य), <strong>ष</strong> (मूर्धन्य), <strong>स</strong> (दन्त्य) — एषां त्रयाणाम् उच्चारणस्थानं भिन्नं भवति (शङ्करः, षट्, सरिता)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — वाक्य-शुद्धिः</span>
          <p>अशुद्धम्: <del>बालकाः पठति</del> $\\to$ शुद्धम्: <span class="note-formula">बालकाः पठन्ति</span> (कर्ता-क्रिया-सङ्गतिः)।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">जश्त्वसन्धि-नियमः</span>
          <ul>
            <li>'सम्यक्' शब्द के क् के बाद घोष वर्ण 'व' आने पर क् को ग् होकर <strong>सम्यग्वर्ण...</strong> बनता है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'सम्यग्वर्णप्रयोगेण' इति पदे 'सम्यग्' कस्य शब्दस्य सन्धि-रूपम् अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सम्यम्" },
            { id: "b", text: "सम्यक् (जश्त्वसन्धिः: क् -> ग्)" },
            { id: "c", text: "सम्यः" },
            { id: "d", text: "समा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "सम्यक् + वर्ण... = सम्यग्वर्ण... ('झलां जशोऽन्ते' सूत्रेण क् स्थाने ग् आदेशः)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शुद्ध-उच्चारणं विना 'सकलः' तथा 'शकलः' पदयोः कः अर्थभेदः भवति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सकलः = सम्पूर्णः, शकलः = खण्डः (टुकड़ा)" },
            { id: "b", text: "द्वयोः एकः एव अर्थः" },
            { id: "c", text: "सकलः = टुकड़ा, शकलः = सम्पूर्णः" },
            { id: "d", text: "सकलः = अग्निः, शकलः = जलम्" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "दन्त्य 'स' से सकल (संपूर्ण) तथा तालव्य 'श' से शकल (टुकड़ा) अर्थ होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'बालकाः पठति' इति वाक्यं व्याकरणदृष्ट्या पूर्णतः शुद्धम् अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। 'बालकाः' बहुवचन कर्ता है, अतः क्रिया भी बहुवचन 'पठन्ति' होनी चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शुद्ध-वर्णप्रयोगस्य प्रमुख-लाभान् चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सन्देह-रहितं स्पष्टम् अर्थज्ञानं भवति" },
            { id: "b", text: "वाणी सुसंस्कृता प्रभावशालिनी च भवति" },
            { id: "c", text: "ह्रस्व-दीर्घ-मात्राभेदेन अर्थभ्रमः निवार्यते" },
            { id: "d", text: "व्याकरणेन भाषायाः विनाशः भवति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) शुद्धशब्दप्रयोगस्य लाभाः सन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "\"एकः शब्दः सम्यग् ज्ञातः सुप्रयुक्तः स्वर्गे लोके कामधुग् भवति\" — एतत् प्रसिद्धं वचनं कस्य महाभाष्यकारस्य अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कालिदासस्य" },
            { id: "b", text: "महर्षेः पतञ्जलेः" },
            { id: "c", text: "भर्तृहरेः" },
            { id: "d", text: "विष्णुशर्मणः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "संस्कृतस्य महाभाष्यकारः महर्षिः पतञ्जलिः सम्यग् शब्द-प्रयोगस्य महिमानम् इत्थम् उद्घोषितवान्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'शङ्करः', 'षट्', तथा 'सरिता' इति पदेषु प्रयुक्तानां 'श-ष-स' वर्णानां क्रमशः शुद्धानि उच्चारणस्थानानि कानि सन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दन्ताः, तालु, ओष्ठौ" },
            { id: "b", text: "मूर्धा, कण्ठः, तालु" },
            { id: "c", text: "तालु (श), मूर्धा (ष), दन्ताः (स)" },
            { id: "d", text: "कण्ठः, नासिका, मूर्धा" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'श' तालव्यः, 'ष' मूर्धन्यः, तथा 'स' दन्त्यः वर्णः अस्ति; अतः तेषां स्थानानि क्रमशः तालु, मूर्धा, दन्ताश्च भवन्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "महर्षिणा पतञ्जलिना निर्दिष्टेषु व्याकरण-अध्ययनस्य पञ्च-प्रयोजनेषु (रक्षा, ऊहः, आगमः, लघुः, असन्देहः) 'असन्देहः' इत्यस्य मुख्यं तात्पर्यं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शब्दानां बिना विभक्त्याः यथेच्छ-प्रयोगः" },
            { id: "b", text: "केवलं पद्यानां कण्ठस्थीकरणम्" },
            { id: "c", text: "भाषायाः कठिनतर-निर्माणम्" },
            { id: "d", text: "शब्दानां सम्यक् वर्ण-मात्रा-प्रयोगेण अर्थ-सन्देहस्य (Ambiguity) पूर्णं निवारणं स्पष्टबोधश्च" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "यदा वक्ता शुद्ध-उच्चारणेन विभक्ति-मात्रा-सहितं शब्दं प्रयुङ्क्ते, तदा श्रोतुः मनसि अर्थविषये कोऽपि सन्देहः न अवशिष्यते।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'स्वनः' शब्दस्य अर्थः 'कुक्कुरः' तथा 'श्वन्' शब्दस्य अर्थः 'ध्वनिः' भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असत्यम्। विपरीतम् अस्ति— 'स्वनः' अर्थात् ध्वनिः (Sound), तथा 'श्वन्' अर्थात् कुक्कुरः (Dog)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "मात्राभेदः, सन्धिः, वाक्यशुद्धिश्च इति विषयेषु शुद्धानि युग्मानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'दिन' (दिवसः) तथा 'दीन' (दरिद्रः) ह्रस्व-दीर्घ-मात्राभेदेन अर्थपरिवर्तनं दर्शयतः" },
            { id: "b", text: "'सम्यग्वर्णप्रयोगेण' पदे जश्त्वसन्धिना (झलां जशोऽन्ते) 'क्' स्थाने 'ग्' आदेशः भवति" },
            { id: "c", text: "'बालकाः पठन्ति' इति वाक्यं कर्ता-क्रिया-सङ्गतिदृष्ट्या शुद्धम् अस्ति" },
            { id: "d", text: "'अनलः' शब्दस्य अर्थः वायुः तथा 'अनिलः' शब्दस्य अर्थः अग्निः अस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) शुद्धानि सन्ति; 'अनिलः' अर्थात् वायुः तथा 'अनलः' अर्थात् अग्निः भवति (d असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "वर्णोच्चारण-शिक्षा १",
      description:
        "पाणिनीय-शिक्षायाः आधारेण संस्कृतवर्णानाम् अष्टौ उच्चारणस्थानानि (कण्ठ, तालु, मूर्धा, दन्त, ओष्ठ, नासिका) तथा आभ्यन्तर-बाह्य-प्रयत्नाः।",
      htmlContent: `
        <h2>1. पाणिनीय-शिक्षा — ध्वनिविज्ञानस्य आधारः</h2>
        <p><strong>'वर्णोच्चारण-शिक्षा'</strong> संस्कृत-व्याकरणस्य अत्यन्तं वैज्ञानिकं ध्वनिविज्ञानम् (Phonetics) पाठयति। <strong>पाणिनीय-शिक्षानुसारं</strong> मुखस्य भिन्न-भिन्न भागेभ्यः (स्थानेभ्यः) वर्णाः उच्चार्यन्ते। यदि वयं उच्चारणस्थानं प्रयत्नं च जानीमः, तर्हि कदापि वर्तनी-दोषः वा अशुद्ध-उच्चारणं न भविष्यति।</p>

        <h2>2. उच्चारणस्थानानां सम्पूर्ण-तालिका (Master Articulation Table)</h2>
        <table>
          <thead>
            <tr>
              <th>सूत्रम् (Panini Sutra)</th>
              <th>वर्णाः (Letters)</th>
              <th>उच्चारणस्थानम् (Place)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">अकुहविसर्जनीयानां कण्ठः</span></td>
              <td>अ, आ, क-वर्गः (क ख ग घ ङ), ह, विसर्गः (ः)</td>
              <td><strong>कण्ठः</strong> (Throat / Velar)</td>
            </tr>
            <tr>
              <td><span class="note-formula">इचुयशानां तालु</span></td>
              <td>इ, ई, च-वर्गः (च छ ज झ ञ), य, श</td>
              <td><strong>तालु</strong> (Palate / Palatal)</td>
            </tr>
            <tr>
              <td><span class="note-formula">ऋटुरषाणां मूर्धा</span></td>
              <td>ऋ, ॠ, ट-वर्गः (ट ठ ड ढ ण), र, ष</td>
              <td><strong>मूर्धा</strong> (Roof of mouth / Retroflex)</td>
            </tr>
            <tr>
              <td><span class="note-formula">लृतुलसानां दन्ताः</span></td>
              <td>लृ, त-वर्गः (त थ द ध न), ल, स</td>
              <td><strong>दन्ताः</strong> (Teeth / Dental)</td>
            </tr>
            <tr>
              <td><span class="note-formula">उपूपध्मानीयानाम् ओष्ठौ</span></td>
              <td>उ, ऊ, प-वर्गः (प फ ब भ म)</td>
              <td><strong>ओष्ठौ</strong> (Lips / Labial)</td>
            </tr>
            <tr>
              <td><span class="note-formula">ञमङणनानां नासिका च</span></td>
              <td>ञ, म, ङ, ण, न तथा अनुस्वारः (ं)</td>
              <td>स्व-स्थानं + <strong>नासिका</strong> (Nasal)</td>
            </tr>
            <tr>
              <td><strong>एदैतोः कण्ठतालु / ओदौतोः कण्ठोष्ठम्</strong></td>
              <td>ए, ऐ (कण्ठतालु) | ओ, औ (कण्ठोष्ठम्) | वकारः (दन्तोष्ठम्)</td>
              <td>संयुक्तस्थानानि</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रयत्न-परिचयः (आभ्यन्तर-बाह्य-प्रयत्नाः)</span>
          <p><strong>आभ्यन्तर-प्रयत्नाः पञ्च:</strong> (1) <strong>स्पृष्टम्</strong> (क-तः म-पर्यन्तं 25 स्पर्शव्यञ्जनानि), (2) <strong>ईषत्स्पृष्टम्</strong> (य, र, ल, व — अन्तःस्थाः), (3) <strong>ईषद्विवृतम्</strong> (श, ष, स, ह — ऊष्माणः), (4) <strong>विवृतम्</strong> (स्वराः), (5) <strong>संवृतम्</strong> (ह्रस्वः 'अ' प्रयोगदशायाम्)।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — उच्चारणस्थानं लिखत</span>
          <p><strong>श</strong> = तालु | <strong>ष</strong> = मूर्धा | <strong>स</strong> = दन्ताः | <strong>व</strong> = दन्तोष्ठम् | <strong>ह</strong> = कण्ठः।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — संयुक्तस्वर-स्थानम्</span>
          <p><strong>प्रश्नः:</strong> 'ए' और 'ओ' के दो-दो स्थान क्यों होते हैं?<br/>
          <strong>उत्तरम्:</strong> क्योंकि अ (कण्ठः) + इ (तालु) = <strong>ए</strong> (अतः <em>कण्ठतालु</em>), तथा अ (कण्ठः) + उ (ओष्ठौ) = <strong>ओ</strong> (अतः <em>कण्ठोष्ठम्</em>)!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — पञ्चमाक्षराणि</span>
          <p><strong>ङ, ञ, ण, न, म</strong> वर्णानां द्वे स्थाने स्तः—स्व-वर्गस्थानं च <strong>नासिका</strong> च (अतः एते 'अनुनासिकाः' उच्यन्ते)।</p>
        </div>

        <h2>4. परीक्षा-संकेतः</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">श-ष-स सूत्रम्</span>
          <ul>
            <li>इचुयशानां <strong>तालु</strong> (श) | ऋटुरषाणां <strong>मूर्धा</strong> (ष) | लृतुलसानां <strong>दन्ताः</strong> (स) — त्रयाणां क्रमः सर्वदा स्मर्तव्यः!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "दीपकम् कक्षा 8 — संस्कृत-व्याकरण एवं उच्चारणस्थान त्वरित पत्रकम्",
          description: "सन्धि, समास, प्रत्यय तथा अष्ट-उच्चारणस्थानानां सम्पूर्ण-संक्षेपः।",
          htmlContent: `
            <h2>संस्कृत व्याकरण त्वरित पत्रकम्</h2>
            <ul>
              <li><strong>उच्चारणस्थानानि:</strong> अकुह-कण्ठः | इचुयश-तालु | ऋटुरष-मूर्धा | लृतुलस-दन्ताः | उपु-ओष्ठौ | वकार-दन्तोष्ठम्।</li>
              <li><strong>प्रमुख-प्रत्ययाः:</strong> क्त्वा (पठित्वा - कर), तुमुन् (पठितुम् - के लिए), ल्यप् (प्रणम्य - उपसर्गपूर्वक कर), तव्यत्/अनीयर् (कर्तव्यः / पठनीयः - चाहिए)।</li>
              <li><strong>प्रमुख-सन्धयः:</strong> गुण (पर+उपकार=परोपकार), जश्त्व (सम्यक्+वर्ण=सम्यग्वर्ण), उत्व-पूर्वरूप (कः+अरुक्=कोऽरुक्)।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'इचुयशानां _____' सूत्रानुसारं 'श', 'च', 'य' वर्णानां उच्चारणस्थानं किम् अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कण्ठः" },
            { id: "b", text: "तालु (Palate)" },
            { id: "c", text: "मूर्धा" },
            { id: "d", text: "ओष्ठौ" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "इ, ई, च-वर्ग (च छ ज झ ञ), य तथा श एतेषां वर्णानां उच्चारणस्थानं 'तालु' अस्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखितेषु 'व' (वकारः) वर्णस्य उच्चारणस्थानं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवलं कण्ठः" },
            { id: "b", text: "दन्तोष्ठम् (वकारस्य दन्तोष्ठम्)" },
            { id: "c", text: "मूर्धा" },
            { id: "d", text: "केवलं नासिका" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'वकारस्य दन्तोष्ठम्' अर्थात् उपरितन-दन्ताः अधर-ओष्ठश्च मिलित्वा 'व' वर्णम् उच्चारयन्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "स्वराणां (अ, इ, उ, ऋ...) आभ्यन्तर-प्रयत्नः 'विवृतम्' भवति तथा क-तः म-पर्यन्तं वर्णानां 'स्पृष्टम्' भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। पाणिनीय-शिक्षायां स्पर्शव्यञ्जनानां 'स्पृष्टम्' तथा स्वराणां 'विवृतम्' प्रयत्नः उक्तः।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "उच्चारणस्थान-सूत्राणां शुद्धानि युग्मानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अकुहविसर्जनीयानां कण्ठः" },
            { id: "b", text: "ऋटुरषाणां मूर्धा" },
            { id: "c", text: "लृतुलसानां दन्ताः" },
            { id: "d", text: "उपूपध्मानीयानां तालु" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (c) शुद्धानि सूत्राणि सन्ति; उपूपध्मानीयानाम् 'ओष्ठौ' भवति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाणिनीय-शिक्षायाम् 'य, र, ल, व' (अन्तःस्थाः) तथा 'श, ष, स, ह' (ऊष्माणः) वर्णानां क्रमशः कौ आभ्यन्तर-प्रयत्नौ स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विवृतम् तथा संवृतम्" },
            { id: "b", text: "स्पृष्टम् तथा विवृतम्" },
            { id: "c", text: "ईषत्स्पृष्टम् (य, र, ल, व) तथा ईषद्विवृतम् (श, ष, स, ह)" },
            { id: "d", text: "संवृतम् तथा स्पृष्टम्" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पञ्चसु आभ्यन्तर-प्रयत्नेषु अन्तःस्थानाम् 'ईषत्स्पृष्टम्' तथा ऊष्म-वर्णानाम् 'ईषद्विवृतम्' आभ्यन्तर-प्रयत्नः भवति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'ए, ऐ' वर्णानाम् उच्चारणस्थानं 'कण्ठतालु' तथा 'ओ, औ' वर्णानां 'कण्ठोष्ठम्' इति कथम् अवगम्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यतः एते केवलं नासिकया उच्चार्यन्ते" },
            { id: "b", text: "यतः अ (कण्ठः) + इ (तालु) = ए (कण्ठतालु), तथा अ (कण्ठः) + उ (ओष्ठौ) = ओ (कण्ठोष्ठम्)" },
            { id: "c", text: "यतः तेषाम् उच्चारणे दन्तयोः प्रमुखः प्रयोगः भवति" },
            { id: "d", text: "यतः ते सर्वे स्पर्शव्यञ्जनानि सन्ति" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "ए-ऐ-ओ-औ संयुक्तस्वराः सन्ति; कण्ठस्थ-अकारस्य तालव्य-इकारेण वा ओष्ठ्य-उकारेण मेलनात् द्वे-द्वे उच्चारणस्थाने भवतः।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'ञमङणनानां नासिका च' इति सूत्रानुसारं पञ्चमाक्षराणां (ङ, ञ, ण, न, म) कति उच्चारणस्थानानि भवन्ति, ते च किं कथ्यन्ते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एकमेव स्थानं (केवलं नासिका); ऊष्माणः उच्यन्ते" },
            { id: "b", text: "त्रीणि स्थानानि; अन्तःस्थाः उच्यन्ते" },
            { id: "c", text: "किमपि स्थानं नास्ति; अयोगवाहाः उच्यन्ते" },
            { id: "d", text: "द्वे स्थाने (स्व-वर्गस्थानं च नासिका च); ते 'अनुनासिकाः' उच्यन्ते" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "ङ (कण्ठ+नासिका), ञ (तालु+नासिका), ण (मूर्धा+नासिका), न (दन्त+नासिका), म (ओष्ठ+नासिका) — एतेषां द्वे-द्वे स्थाने स्तः, अतः 'अनुनासिकाः' कथ्यन्ते।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "प्रयोगदशायां ह्रस्व-अकारस्य ('अ') आभ्यन्तर-प्रयत्नः 'संवृतम्' भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। पाणिनीय-शिक्षायां ह्रस्व-अकारस्य प्रयोगदशायां 'संवृतम्' आभ्यन्तर-प्रयत्नः उक्तः (अन्येषां स्वराणां च 'विवृतम्')।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पाणिनीय-ध्वनिविज्ञानस्य सूत्रानुसारं सत्यानि कथनानि चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'ह' वर्णस्य तथा विसर्गस्य (ः) उच्चारणस्थानं 'कण्ठः' अस्ति" },
            { id: "b", text: "ट-वर्गः (ट ठ ड ढ ण) तथा 'र, ष' वर्णानां स्थानं 'मूर्धा' अस्ति" },
            { id: "c", text: "त-वर्गः (त थ द ध न) तथा 'ल, स' वर्णानां स्थानम् 'ओष्ठौ' अस्ति" },
            { id: "d", text: "क-तः म-पर्यन्तं पञ्चविंशतिः (25) स्पर्शव्यञ्जनानाम् आभ्यन्तर-प्रयत्नः 'स्पृष्टम्' भवति" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), तथा (d) शुद्धानि सन्ति; 'लृतुलसानां दन्ताः' सूत्रानुसारं त-वर्ग-ल-स-वर्णानां स्थानं 'दन्ताः' अस्ति, न तु ओष्ठौ (c असत्यम्)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
