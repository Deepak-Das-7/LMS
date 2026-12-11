import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS7_SANSKRIT: SeedSubjectSpec = {
  name: "Sanskrit",
  description:
    "दीपकम् (NCERT Class 7 Deepakam) — देशभक्तिगीतम्, सुभाषितानि, कथाः, संवादाः, श्लोकान्वयः, सन्धिः, विभक्ति-प्रत्ययाः तथा वर्णमात्रा-व्याकरणम्।",
  books: [
    {
      title: "Class 7 Deepakam Sanskrit — Complete Patha, Anvaya & Vyakaran Guide",
      author: "EduPulse Sanskrit Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Sanskrit",
      description:
        "Downloadable study handbook summarizing all 13 chapters of NCERT Class 7 Deepakam with transliterated key shlokas, meanings, Sandhi rules, Vibhakti tables, and Varnamala phonetics.",
      fileName: "class7-deepakam-sanskrit-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Deepakam Chapters 1 to 6 (Themes & Morals)",
          lines: [
            "1. Vande Bharatamataram: Patriotic prayer saluting Mother India's Himalayas, rivers (Ganga, Yamuna, Kaveri), scholars, and cultural unity.",
            "2. Nityam Pibamah Subhashitarasam: Gems of wisdom on Vidya (knowledge), politeness, truthfulness, and diligent effort ('Udyamena hi sidhyanti karyani').",
            "3. Mitraya Namah: Dialogue celebrating true friendship, mutual help, and Dvitiyas/Chaturthi Vibhakti usage ('Namah' takes Chaturthi).",
            "4. Na Labhyate Chet Amlam Drakshaphalam: Classic fable of the fox and sour grapes teaching honest self-assessment instead of excuses.",
            "5. Seva Hi Paramo Dharmah: Narrative on selfless service to elders, neighbours, and society.",
            "6. Kridama Vayam Shlokantyaksharim: Joyful Antyakshari game with Sanskrit shlokas strengthening memory and pronunciation.",
          ],
        },
        {
          heading: "Part II: Deepakam Chapters 7 to 13 (Wisdom, Geography & Grammar)",
          lines: [
            "7. Ishavasyam Idam Sarvam: Upanishadic message of universal harmony and non-greed ('Tena tyaktena bhunjitha').",
            "8. Hitam Manohari Cha Durlabham Vachah: Bharavi's timeless maxim that words both beneficial and pleasant are rare.",
            "9. Annad Bhavanti Bhutani: Bhagavad Gita / ecological wisdom on food chains, rain, and avoiding food wastage.",
            "10. Dashamah Kah?: Humorous story of ten travellers forgetting to count themselves until a wise stranger points out 'Dashamah tvam asi'.",
            "11. Dvipeshu Ramyah Dvipo'ndamanah: Travelogue describing Andaman & Nicobar islands, Cellular Jail, coral beaches, and biodiversity.",
            "12. Virangana Pannadhaya: Inspiring historical account of Mewar's Panna Dhai sacrificing her son Chandan to save prince Udai Singh.",
            "13. Varnamatra-Parichayah (Grammar): Svara (Hrasva/Dirgha), Vyanjana (Sparsha, Antahstha, Ushma), Ayogavaha (Anusvara, Visarga), and Matras.",
          ],
        },
        {
          heading: "Essential Sanskrit Grammar Formulas",
          lines: [
            "1. Upapada Vibhakti: 'Namah / Svasti' + Chaturthi (e.g., Mitraya namah, Gurave namah); 'Saha' + Tritiya; 'Vina' + Dvitiya/Tritiya/Panchami.",
            "2. Sandhi: Dirgha (a+a=aa), Guna (a+i=e, a+u=o), Purvarupa (dvipo + andamanah = dvipo'ndamanah).",
            "3. Lakaras: Lat (Present), Lrit (Future), Lang (Past), Lot (Imperative).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 7 Sanskrit (Deepakam) — Chapters 1 to 6 Assessment",
      description:
        "Term I assessment covering Chapters 1–6 (Patriotic verse, Subhashitas, Friendships, Fables, Seva, and Antyakshari).",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "वन्दे भारतमातरम्",
        "नित्यं पिबामः सुभाषितरसम्",
        "मित्राय नमः",
        "न लभ्यते चेत् आम्लं द्राक्षाफलम्",
        "सेवा हि परमो धर्मः",
        "क्रीडाम वयं श्लोकान्त्याक्षरीम्",
      ],
    },
    {
      title: "Class 7 Sanskrit (Deepakam) — Chapters 7 to 13 Assessment",
      description:
        "Term II assessment covering Chapters 7–13 (Upanishadic wisdom, Food & Nature, Dashamah Kah, Andaman, Panna Dhai, and Varnamatra Grammar).",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "ईशावास्यम् इदं सर्वम्",
        "हितं मनोहारि च दुर्लभं वचः",
        "अन्नाद् भवन्ति भूतानि",
        "दशमः कः ?",
        "द्वीपेषु रम्यः द्वीपोऽण्डमानः",
        "वीराङ्गना पन्नाधाया",
        "वर्णमात्रा-परिचयः (Grammar)",
      ],
    },
  ],
  chapters: [
    {
      title: "वन्दे भारतमातरम्",
      description:
        "प्रथमः पाठः — भारतभूमेः वन्दनम्, हिमालय-गङ्गा-यमुना-कावेर्यादीनां गौरवगानम् तथा सन्धि-विभक्ति-अभ्यासः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं सारांशः</h2>
        <p><strong>"वन्दे भारतमातरम्"</strong> इति प्रथमः पाठः अस्माकं मातृभूमेः भारतवर्षस्य प्राकृतिकसौन्दर्यं, सांस्कृतिकगौरवं, पवित्राः नदीः, उत्तुङ्गं हिमालयं तथा वीर-विदुषां परम्परां च स्तौति। देशभक्तिभावयुतं गीतम् इदम् अस्मासु राष्ट्रप्रेम समर्पणभावं च वर्धयति।</p>

        <h2>2. श्लोकान्वयः एवं भावार्थः</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुखः भावः (Key Verse &amp; Anvaya)</span>
          <p><strong>मूलभावः:</strong> यस्याः उत्तरदिशि मुकुटमिव हिमालयः विराजते, दक्षिणदिशि सागरः पादौ प्रक्षालयति, गङ्गा-यमुना-गोदावरी-कावेरी-नर्मदादिकाः नद्यः यां पावयन्ति—तां पूज्यां भारतमातरं वयं प्रणमामः।</p>
          <p><strong>अन्वयः:</strong> <span class="note-formula">वयं पवित्रायाः भारतमातुः चरणौ नमामः, या ज्ञान-विज्ञान-शान्ति-सन्देशं विश्वस्मै ददाति।</span></p>
        </div>

        <h2>3. शब्दार्थ-कोशः एवं सन्धि-विच्छेदः</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>हिन्दी / English अर्थः</th>
              <th>व्याकरणम् / सन्धिः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">वन्दे</span></td>
              <td>प्रणाम करता हूँ / I bow to</td>
              <td>लट् लकारः (आत्मनेपदम्), उत्तमपुरुषः एकवचनम्</td>
            </tr>
            <tr>
              <td><span class="note-formula">भारतमातरम्</span></td>
              <td>भारत माता को / Mother India</td>
              <td>द्वितीया विभक्तिः एकवचनम् (मातृ शब्दः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">हिमाद्रिः</span></td>
              <td>बर्फ का पर्वत (हिमालय)</td>
              <td><span class="note-formula">हिम + अद्रिः</span> (दीर्घ स्वर सन्धिः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">पावनम्</span></td>
              <td>पवित्र / Sacred</td>
              <td>विशेषणम् (नपुंसकलिंगम्)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — एकपदेन उत्तरत</span>
          <p><strong>प्रश्नः:</strong> वयं कां वन्दामहे? (हम किसे प्रणाम करते हैं?)<br/><strong>उत्तरम्:</strong> <span class="note-formula">भारतमातरम्।</span></p>
          <p><strong>प्रश्नः:</strong> भारतस्य उत्तरदिशि कः पर्वतराजः स्थितः?<br/><strong>उत्तरम्:</strong> <span class="note-formula">हिमालयः (हिमाद्रिः)।</span></p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — सन्धि-विच्छेदः</span>
          <p><strong>प्रश्नः:</strong> सन्धि-विच्छेदं कुरुत: (क) <em>हिमाद्रिः</em> (ख) <em>देवालयः</em> (ग) <em>सदैव</em>।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">हिम + अद्रिः</span> (दीर्घ), (ख) <span class="note-formula">देव + आलयः</span> (दीर्घ), (ग) <span class="note-formula">सदा + एव</span> (वृद्धि)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — विभक्ति-प्रयोगः (द्वितीया विभक्तिः)</span>
          <p><strong>प्रश्नः:</strong> 'वन्द्' धातोः योगे कर्मणि का विभक्तिः भवति? उदाहरणं लिखत।</p>
          <p><strong>उत्तरम्:</strong> <strong>द्वितीया विभक्तिः</strong> भवति—यथा <span class="note-formula">अहं भारतमातरं वन्दे</span> / <span class="note-formula">छात्रः गुरुं वन्दते</span>।</p>
        </div>

        <h2>5. परीक्षा उपयोगी मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ध्यान देने योग्य बातें</span>
          <ul>
            <li>'वन्दे' क्रियापद आत्मनेपद उत्तमपुरुष एकवचन है (कर्ता प्रायः 'अहम्' अध्याहृत होता है)।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'वन्दे भारतमातरम्' पाठे भारतस्य उत्तरदिशि कः पर्वतराजः मुकुटमिव शोभते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विन्ध्याचलः" },
            { id: "b", text: "हिमालयः (हिमाद्रिः)" },
            { id: "c", text: "नीलगिरिः" },
            { id: "d", text: "अरावली" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "भारतस्य उत्तरस्यां दिशि हिमालयः (हिमाद्रिः) मुकुटवत् विराजते।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'हिमाद्रिः' पदस्य उचितः सन्धि-विच्छेदः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हिम् + अद्रिः" },
            { id: "b", text: "हिम + अद्रिः" },
            { id: "c", text: "हिमा + द्रीः" },
            { id: "d", text: "हेम + आद्रिः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "हिम + अद्रिः (अ + अ = आ) इति दीर्घस्वरसन्धेः उदाहरणम् अस्ति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'वन्दे' इति क्रियापदं लट् लकारस्य उत्तमपुरुष-एकवचन रूपम् अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। 'वन्द्' धातोः आत्मनेपदे लट् लकारे उत्तमपुरुष-एकवचने 'वन्दे' इति रूपं भवति।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भारतमातुः वन्दनायां के-के गुणाः वर्णिताः सन्ति? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "गङ्गा-यमुना-कावेर्यादि-पवित्रनद्यः" },
            { id: "b", text: "ज्ञान-विज्ञान-शान्ति-परम्परा" },
            { id: "c", text: "विविधतायां सांस्कृतिक-एकता" },
            { id: "d", text: "हिंसा-द्वेषयोः प्रचारः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) भारतमाता के गौरव-गुण हैं; हिंसा-द्वेष (d) भारतीय संस्कृति के विरुद्ध है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "नित्यं पिबामः सुभाषितरसम्",
      description:
        "द्वितीयः पाठः — सुभाषितानि (उद्यमः, विद्या, विनयः, सत्यं, परोपकारः च) अन्वय-सन्धि-व्याकरणसहितम्।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं सुभाषित-महिमा</h2>
        <p><em>"सु + भाषितम् = सुभाषितम्"</em>—सुन्दर, मधुर एवं कल्याणकारी वचन ही <strong>सुभाषित</strong> कहलाते हैं। इस पाठ में परिश्रम, विद्या, मधुर वाणी, परोपकार और मित्रता पर अमूल्य संस्कृत श्लोक संकलित हैं।</p>

        <h2>2. प्रमुख-सुभाषितानाम् अन्वयः एवं अर्थः</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रसिद्धं सुभाषितम् — उद्यमस्य महत्वम्</span>
          <p><span class="note-formula">उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः। न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः॥</span></p>
          <p><strong>अन्वयः:</strong> कार्याणि हि उद्यमेन सिध्यन्ति, मनोरथैः न। सुप्तस्य सिंहस्य मुखे मृगाः न हि प्रविशन्ति।<br/><strong>भावार्थः:</strong> कार्य परिश्रम से पूरे होते हैं, केवल इच्छा करने से नहीं—जैसे सोते हुए शेर के मुँह में हिरन स्वयं नहीं जाते।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">विद्या-विनय-सुभाषितम्</span>
          <p><span class="note-formula">विद्या ददाति विनयं विनयाद् याति पात्रताम्। पात्रत्वाद् धनमाप्नोति धनाद् धर्मं ततः सुखम्॥</span></p>
          <p><strong>क्रमः:</strong> विद्या &rarr; विनय (नम्रता) &rarr; पात्रता (योग्यता) &rarr; धन &rarr; धर्म &rarr; सच्चा सुख।</p>
        </div>

        <h2>3. शब्दार्थः एवं व्याकरण-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>अर्थः</th>
              <th>विभक्तिः / प्रत्ययः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">उद्यमेन</span></td>
              <td>परिश्रम से / By hard work</td>
              <td>तृतीया विभक्तिः एकवचनम् (उद्यम)</td>
            </tr>
            <tr>
              <td><span class="note-formula">मनोरथैः</span></td>
              <td>इच्छाओं से / By mere wishes</td>
              <td>तृतीया बहुवचनम् (<span class="note-formula">मनस् + रथः</span> विसर्ग सन्धिः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">सुप्तस्य</span></td>
              <td>सोए हुए का / Of a sleeping one</td>
              <td>षष्ठी एकवचनम् (<span class="note-formula">स्वप् + क्त</span>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">पिबामः</span></td>
              <td>हम सब पीते हैं / We drink</td>
              <td>'पा' धातुः, लट् लकारः, उत्तमपुरुष-बहुवचनम्</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — श्लोकाधारितं प्रश्नोत्तरम्</span>
          <p><strong>प्रश्नः:</strong> कार्याणि केन सिध्यन्ति?<br/><strong>उत्तरम्:</strong> <span class="note-formula">कार्याणि उद्यमेन (परिश्रमेण) सिध्यन्ति, न तु केवलं मनोरथैः।</span></p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — विलोमपदानि योजयत</span>
          <p><strong>प्रश्नः:</strong> <em>सुप्तस्य</em>, <em>सत्यम्</em>, <em>उद्यमः</em>, <em>मित्रम्</em> एतेषां विलोमानि लिखत।</p>
          <p><strong>हलम्:</strong> सुप्तस्य &times; <span class="note-formula">जाग्रतस्य</span>; सत्यम् &times; <span class="note-formula">असत्यम्</span>; उद्यमः &times; <span class="note-formula">आलस्यम्</span>; मित्रम् &times; <span class="note-formula">शत्रुः</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — 'पा' (पिब्) धातु रूपम्</span>
          <p><strong>प्रश्नः:</strong> <em>पिबति, पिबतः, पिबन्ति</em> क्रमेण उत्तमपुरुषे रूपाणि लिखत।</p>
          <p><strong>हलम्:</strong> <span class="note-formula">पिबामि, पिबावः, पिबामः</span>।</p>
        </div>

        <h2>5. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>'विद्या ददाति विनयम्' श्लोक की पाँच कड़ियाँ क्रम से याद रखें: <strong>विद्या &rarr; विनयः &rarr; पात्रता &rarr; धनम् &rarr; धर्मः &rarr; सुखम्</strong>।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः'—अस्मिन् श्लोके कस्य महत्त्वं प्रतिपादितम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस्यस्य" },
            { id: "b", text: "परिश्रमस्य (उद्यमस्य)" },
            { id: "c", text: "निद्रायाः" },
            { id: "d", text: "क्रोधस्य" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "उद्यम (परिश्रम) से ही कार्य सिद्ध होते हैं, केवल मन में इच्छा करने से नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सुभाषितानुसारं 'विद्या' किं ददाति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अहङ्कारम्" },
            { id: "b", text: "विनयम् (नम्रताम्)" },
            { id: "c", text: "कलहम्" },
            { id: "d", text: "भयम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'विद्या ददाति विनयम्'—सच्ची विद्या व्यक्ति को विनयशील (नम्र) बनाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सुप्तस्य सिंहस्य मुखे मृगाः स्वयमेव प्रविशन्ति इति श्लोके उक्तम् अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः'—सोते हुए शेर के मुँह में हिरन स्वयं नहीं जाते, उसे शिकार के लिए उद्यम करना पड़ता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सुभाषित-पाठे वर्णिताः सद्गुणाः के सन्ति? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "निरन्तर-परिश्रमः (उद्यमः)" },
            { id: "b", text: "विनम्रता तथा पात्रता" },
            { id: "c", text: "मधुर-भाषणं परोपकारश्च" },
            { id: "d", text: "केवलं स्वप्नदर्शनेन आलस्यम्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "उद्यम (a), विनय-पात्रता (b), और मधुर भाषण-परोपकार (c) सुभाषितों के सद्गुण हैं; आलस्य त्यागने योग्य है (d)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "मित्राय नमः",
      description:
        "तृतीयः पाठः — मित्रतायाः आदर्शः, संवाद-शैली तथा 'नमः' योगे चतुर्थी उपपद-विभक्तेः प्रयोगः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं व्याकरण-लक्ष्यम्</h2>
        <p><strong>"मित्राय नमः"</strong> पाठ में संवाद के माध्यम से सच्चे मित्र के गुण, आपसी सहयोग तथा संस्कृत के प्रमुख उपपद नियम <strong>"नमः स्वस्ति स्वाहा स्वधाऽलं वषड्योगाच्च"</strong> अर्थात् <em>'नमः' के योग में चतुर्थी विभक्ति</em> का प्रयोग सिखाया गया है।</p>

        <h2>2. उपपद-विभक्तिः (चतुर्थी विभक्तिः 'नमः' योगे)</h2>
        <table>
          <thead>
            <tr>
              <th>शब्दः (प्रातिपदिकम्)</th>
              <th>चतुर्थी एकवचनम्</th>
              <th>शुद्धं वाक्यम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">मित्र (नपुं.)</span></td>
              <td>मित्राय</td>
              <td><strong>मित्राय नमः।</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">गुरु (पुं.)</span></td>
              <td>गुरवे</td>
              <td><strong>गुरवे नमः।</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">गणेश / शिव</span></td>
              <td>गणेशाय / शिवाय</td>
              <td><strong>श्रीगणेशाय नमः।</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">सरस्वती / माता</span></td>
              <td>सरस्वत्यै / मात्रे</td>
              <td><strong>सरस्वत्यै नमः। मात्रे नमः।</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">सच्चे मित्र के लक्षण</span>
          <p>सच्चा मित्र सुख-दुःख दोनों में साथ देता है, बुरी आदतों से रोकता है, अच्छी सलाह देता है और संकट पड़ने पर पीछे नहीं हटता (<em>"आतुरे व्यसने प्राप्ते... यस्तिष्ठति स बान्धवः"</em>)।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — रिक्तस्थानानि पूरयत (चतुर्थी विभक्तिः)</span>
          <p><strong>प्रश्नः:</strong> (क) _______ नमः। (आचार्य) &nbsp; (ख) _______ स्वस्ति। (छात्र) &nbsp; (ग) _______ नमः। (सूर्य)</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">आचार्याय</span>, (ख) <span class="note-formula">छात्राय</span> (अथवा छात्रेभ्यः), (ग) <span class="note-formula">सूर्याय</span>।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — दा धातु (यच्छ्) योगे चतुर्थी</span>
          <p><strong>प्रश्नः:</strong> अनुवादं कुरुत: <em>"अध्यापक छात्र को पुस्तक देते हैं।"</em></p>
          <p><strong>उत्तरम्:</strong> <span class="note-formula">अध्यापकः छात्राय पुस्तकं ददाति (यच्छति)।</span> (देने के अर्थ में संप्रदान/चतुर्थी होती है!)</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — संवादात् प्रश्नोत्तरम्</span>
          <p><strong>प्रश्नः:</strong> सच्चा मित्र संकट के समय क्या करता है?</p>
          <p><strong>उत्तरम्:</strong> वह मित्र को अकेला नहीं छोड़ता, अपितु धैर्य, बुद्धि और सहायता से विपत्ति दूर करता है।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी (Common Error)</span>
          <ul>
            <li>कभी भी <em>"मित्रं नमः"</em> (द्वितीया) न लिखें—<strong>'नमः'</strong> के साथ सदैव <strong>चतुर्थी विभक्ति (मित्राय नमः)</strong> होती है!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "मित्राय नमः — चतुर्थी विभक्ति उपपद सारणी",
          description: "नमः, स्वस्ति तथा 'दा' धातु के साथ चतुर्थी विभक्ति के उदाहरण।",
          htmlContent: `
            <h2>चतुर्थी विभक्ति त्वरित पत्रक</h2>
            <ul>
              <li><span class="note-formula">नमः / स्वस्ति + चतुर्थी</span> &rarr; गुरवे नमः, सर्वेभ्यः स्वस्ति।</li>
              <li><span class="note-formula">दा (यच्छ्) + चतुर्थी</span> &rarr; निर्धनाय धनं यच्छति।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'नमः' इति अव्ययपदस्य योगे का विभक्तिः प्रयुज्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रथमा विभक्तिः" },
            { id: "b", text: "द्वितीया विभक्तिः" },
            { id: "c", text: "चतुर्थी विभक्तिः" },
            { id: "d", text: "षष्ठी विभक्तिः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'नमः स्वस्ति स्वाहा...' सूत्र से नमः के योग में सदैव चतुर्थी विभक्ति होती है (यथा: मित्राय नमः, गुरवे नमः)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रिक्तस्थानं पूरयत: '_____ नमः।' (मातृ शब्दस्य चतुर्थी एकवचनम्)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मातायै" },
            { id: "b", text: "मात्रे" },
            { id: "c", text: "मातुः" },
            { id: "d", text: "मातरम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "ऋकारान्त स्त्रीलिंग 'मातृ' शब्द की चतुर्थी विभक्ति एकवचन में 'मात्रे' रूप बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'गुरुं नमः' व्याकरणदृष्ट्या शुद्धं वाक्यम् अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'नमः' के योग में द्वितीया नहीं बल्कि चतुर्थी विभक्ति होती है—शुद्ध वाक्य 'गुरवे नमः' होगा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखितेषु कानि वाक्यानि चतुर्थी विभक्तिदृष्ट्या शुद्धानि सन्ति? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सूर्याय नमः।" },
            { id: "b", text: "सरस्वत्यै नमः।" },
            { id: "c", text: "अध्यापकः छात्राय पुस्तकं ददाति।" },
            { id: "d", text: "मित्रस्य नमः।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) शुद्ध चतुर्थी प्रयोग हैं; 'मित्रस्य' षष्ठी है अतः (d) अशुद्ध है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "न लभ्यते चेत् आम्लं द्राक्षाफलम्",
      description:
        "चतुर्थः पाठः — शृगाल-द्राक्षाफल-कथा, त्वा/ल्यप्/तुमुन् प्रत्ययाः तथा आत्मसमीक्षायाः नैतिक-संदेशः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं कथासारः</h2>
        <p><strong>"न लभ्यते चेत् आम्लं द्राक्षाफलम्"</strong> प्रसिद्ध नीतिकथा है—एक भूखी लोमड़ी (<em>शृगालः</em>) बगीचे में लटके पके मीठे अंगूरों (<em>द्राक्षाफलानि</em>) को देखकर बार-बार ऊँची छलाँग लगाती है। जब बार-बार प्रयास करने पर भी अंगूर हाथ नहीं आते, तो वह अपनी विफलता छिपाने के लिए कहती है—<em>"ये अंगूर तो खट्टे हैं, इन्हें नहीं खाना!"</em></p>

        <h2>2. प्रत्यय-तालिका (क्त्वा, ल्यप्, तुमुन्)</h2>
        <table>
          <thead>
            <tr>
              <th>प्रत्ययः</th>
              <th>अर्थः / प्रयोगः</th>
              <th>उदाहरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>क्त्वा (-त्वा)</strong></td>
              <td>करके (बिना उपसर्ग धातु से)</td>
              <td><span class="note-formula">दृष्ट्वा</span> (देखकर), <span class="note-formula">गत्वा</span> (जाकर), <span class="note-formula">पठित्वा</span></td>
            </tr>
            <tr>
              <td><strong>ल्यप् (-य)</strong></td>
              <td>करके (उपसर्गपूर्वक धातु से)</td>
              <td><span class="note-formula">आगम्य</span> (आकर), <span class="note-formula">उत्पत्य</span> (उछलकर), <span class="note-formula">प्रविश्य</span></td>
            </tr>
            <tr>
              <td><strong>तुमुन् (-तुम्)</strong></td>
              <td>के लिए (उद्देश्य / Infinitive)</td>
              <td><span class="note-formula">खादितुम्</span> (खाने के लिए), <span class="note-formula">गन्तुम्</span> (जाने के लिए)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कथायाः नैतिकः संदेशः</span>
          <p>किसी कठिन लक्ष्य तक न पहुँच पाने पर वस्तु या अवसर को दोष देना बुद्धिमानी नहीं है; अपनी रणनीति सुधारकर पुनः प्रयास करना चाहिए।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — कथा-प्रश्नोत्तरम्</span>
          <p><strong>प्रश्नः:</strong> बुभुक्षितः शृगालः द्राक्षाफलानि दृष्ट्वा किं कृतवान्?<br/><strong>उत्तरम्:</strong> सः द्राक्षाफलानि खादितुम् अनेकवारम् उपरि उत्पतितवान्, किन्तु तानि न अलभत।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — प्रकृति-प्रत्यय विभागः</span>
          <p><strong>प्रश्नः:</strong> पृथक् कुरुत: (क) <em>खादितुम्</em> (ख) <em>उत्पत्य</em> (ग) <em>दृष्ट्वा</em>।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">खाद् + तुमुन्</span>, (ख) <span class="note-formula">उत् + पत् + ल्यप्</span>, (ग) <span class="note-formula">दृश् + क्त्वा</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — विशेषण-विशेष्य मेलनम्</span>
          <p><strong>प्रश्नः:</strong> <em>आम्लम्</em> किसका विशेषण है और <em>पक्वानि</em> किसका?</p>
          <p><strong>उत्तरम्:</strong> <span class="note-formula">आम्लं द्राक्षाफलम्</span> (एकवचन नपुं.), <span class="note-formula">पक्वानि द्राक्षाफलानि</span> (बहुवचन नपुं.)।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">व्याकरण टिप</span>
          <ul>
            <li>जहाँ धातु के आगे <strong>उपसर्ग</strong> हो, वहाँ 'करके' अर्थ में क्त्वा नहीं अपितु <strong>ल्यप्</strong> लगता है (जैसे <em>गत्वा</em> परंतु <em>आगम्य</em>)!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "कथायाम् अन्ते असफलः शृगालः द्राक्षाफलानि कीदृशानि इति अकथयत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मधुराणि (मीठे)" },
            { id: "b", text: "आम्लानि (खट्टे)" },
            { id: "c", text: "तिक्तानि (कड़वे)" },
            { id: "d", text: "लवणानि (नमकीन)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "अंगूर प्राप्त न कर पाने पर लोमड़ी ने कहा—'आम्लानि एतानि द्राक्षाफलानि' (ये अंगूर खट्टे हैं)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'खादितुम्' पदे कः प्रत्ययः प्रयुक्तः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्त्वा" },
            { id: "b", text: "ल्यप्" },
            { id: "c", text: "तुमुन्" },
            { id: "d", text: "शतृ" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "तुमुन् प्रत्यय 'के लिए' अर्थ में जुड़ता है: खाद् + तुमुन् = खादितुम् (खाने के लिए)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "उपसर्गयुक्त धातु के साथ 'करके' अर्थ में 'क्त्वा' प्रत्यय का प्रयोग किया जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। उपसर्ग होने पर क्त्वा के स्थान पर 'ल्यप्' प्रत्यय लगता है (जैसे: उत् + पत् + ल्यप् = उत्पत्य)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अस्मात् पाठात् प्राप्ताः शुद्धाः प्रत्यय-उदाहरणानि कानि? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दृश् + क्त्वा = दृष्ट्वा" },
            { id: "b", text: "उत् + पत् + ल्यप् = उत्पत्य" },
            { id: "c", text: "गम् + तुमुन् = गन्तुम्" },
            { id: "d", text: "आ + गम् + क्त्वा = आगम्त्वा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) शुद्ध प्रत्यय रूप हैं; 'आ' उपसर्ग होने से 'आगम्य / आगत्य' बनेगा, 'आगम्त्वा' अशुद्ध है (d)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "सेवा हि परमो धर्मः",
      description:
        "पञ्चमः पाठः — निःस्वार्थ-सेवाभावना, वृद्ध-दुर्बल-सहायता तथा अव्यय-लोट्लकार-प्रयोगः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं सारांशः</h2>
        <p><strong>"सेवा हि परमो धर्मः"</strong> अर्थात् <em>निःस्वार्थ सेवा ही सबसे बड़ा धर्म है</em>। इस पाठ में बताया गया है कि माता-पिता, गुरुजनों, वृद्धों, रोगियों, पशु-पक्षियों तथा समाज के जरूरतमंद लोगों की सहायता करना किसी भी पूजा-अर्चना से बढ़कर पुण्यकार्य है।</p>

        <h2>2. सेवा-संबंधी शब्दावली एवं लोट् लकारः (आज्ञार्थकः)</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>अर्थः</th>
              <th>व्याकरण-टिप्पणी</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">परमः धर्मः</span></td>
              <td>सर्वश्रेष्ठ कर्तव्य / Highest duty</td>
              <td>विशेषण-विशेष्यौ (पुं. प्रथमा एकवचनम्)</td>
            </tr>
            <tr>
              <td><span class="note-formula">परोपकारः</span></td>
              <td>दूसरों की भलाई</td>
              <td><span class="note-formula">पर + उपकारः</span> (गुण स्वर सन्धिः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">कुरु / सेवस्व</span></td>
              <td>करो / सेवा करो</td>
              <td>लोट् लकारः (मध्यमपुरुषः एकवचनम्)</td>
            </tr>
            <tr>
              <td><span class="note-formula">हि / एव / अपि</span></td>
              <td>निश्चय ही / ही / भी</td>
              <td>अव्ययपदानि (रूप नहीं बदलता)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">परोपकाराय सतां विभूतयः</span>
          <p>जैसे नदियाँ स्वयं अपना जल नहीं पीतीं, वृक्ष अपने फल स्वयं नहीं खाते और बादल दूसरों के लिए बरसते हैं—वैसे ही सज्जनों की शक्ति और संपत्ति सदैव दूसरों की सेवा के लिए होती है।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — पाठबोधनम्</span>
          <p><strong>प्रश्नः:</strong> पाठात् कः परमः धर्मः कथितः? वयं केषां सेवां कुर्याम?</p>
          <p><strong>उत्तरम्:</strong> सेवा (परोपकारः) हि परमः धर्मः। वयं मातापित्रोः, गुरूणां, वृद्धानां, दीनानां च सेवां कुर्याम।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — सन्धि-कार्यम्</span>
          <p><strong>प्रश्नः:</strong> सन्धिं कुरुत: (क) <em>पर + उपकारः</em> (ख) <em>अष्टादश + पुराणेषु</em> (ग) <em>सत् + जनः</em>।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">परोपकारः</span> (गुण), (ख) अष्टादशपुराणेषु, (ग) <span class="note-formula">सज्जनः</span> (श्चुत्व व्यञ्जन सन्धिः)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — अव्यय-चयनम्</span>
          <p><strong>प्रश्नः:</strong> <em>"सेवा हि परमो धर्मः"</em> अस्मिन् वाक्ये अव्ययपदं किम्?</p>
          <p><strong>हलम्:</strong> <span class="note-formula">हि</span> (अव्ययम्)।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>परोपकारः</strong> = पर + उपकारः (अ + उ = ओ &rarr; गुण सन्धिः) परीक्षा में प्रायः पूछा जाता है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'परोपकारः' पदस्य शुद्धः सन्धि-विच्छेदः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "परो + पकारः" },
            { id: "b", text: "पर + उपकारः" },
            { id: "c", text: "परा + अपकारः" },
            { id: "d", text: "पर् + ओपकारः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "पर + उपकारः (अ + उ = ओ) गुण स्वर सन्धि से 'परोपकारः' बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठाधारित-प्रसिद्धवचनं पूरयत: 'परोपकारः पुण्याय, पापाय _____।'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "परपीडनम्" },
            { id: "b", text: "धनार्जनम्" },
            { id: "c", text: "पठनम्" },
            { id: "d", text: "भ्रमणम्" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'परोपकारः पुण्याय, पापाय परपीडनम्'—दूसरों की भलाई पुण्य है और दूसरों को सताना पाप है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'सेवा हि परमो धर्मः' वाक्ये 'हि' एकम् अव्ययपदम् अस्ति यस्य रूपं कदापि न परिवर्तते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। 'हि' एक अव्यय है जो सभी लिंग, वचन व विभक्तियों में अपरिवर्तित रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखितेषु परोपकारस्य सद्-उदाहरणानि कानि? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वृद्धानां रुग्णानां च निःस्वार्थ-सहायता" },
            { id: "b", text: "सदा सत्य-मृदुभाषणेन अन्येषां सम्मानः" },
            { id: "c", text: "प्रकृतेः वृक्ष-नदीनां संरक्षणम्" },
            { id: "d", text: "दुर्बलानां तिरस्कारः पीडनं च" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) सेवा और परोपकार के उदाहरण हैं; दूसरों को सताना पाप बताया गया है (d)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "क्रीडाम वयं श्लोकान्त्याक्षरीम्",
      description:
        "षष्ठः पाठः — श्लोकान्त्याक्षरी क्रीडा, संस्कृत-श्लोक-स्मरणम्, वर्ण-अन्त्योच्चारणम् तथा छन्द-ताल-अभ्यासः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं क्रीडाविधिः</h2>
        <p><strong>"क्रीडाम वयं श्लोकान्त्याक्षरीम्"</strong> एक आनन्दमयी कक्षा-क्रीडा पर आधारित पाठ है। जैसे हिन्दी या संगीत में अन्त्याक्षरी खेली जाती है, वैसे ही यहाँ छात्र एक श्लोक के <strong>अन्तिम व्यञ्जन/अक्षर</strong> से आरंभ होने वाला नया संस्कृत श्लोक सुनाते हैं—जिससे स्मरणशक्ति, शुद्ध उच्चारण और संस्कृत-प्रेम बढ़ता है।</p>

        <h2>2. अन्त्याक्षरी के नियम एवं श्लोक-शृङ्खला</h2>
        <table>
          <thead>
            <tr>
              <th>चरणम्</th>
              <th>उदाहरण-श्लोकारम्भः</th>
              <th>अन्तिमाक्षरः (अगले श्लोक हेतु)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>श्लोक 1</td>
              <td><strong>अ</strong>यं निजः परो वेति गणना लघुचेतसाम्... <span class="note-formula">वसुधैव कुटुम्बकम्</span></td>
              <td><strong>म / म्</strong> (अथवा क)</td>
            </tr>
            <tr>
              <td>श्लोक 2 ('म' से)</td>
              <td><strong>मा</strong>ता शत्रुः पिता वैरी येन बालो न पाठितः...</td>
              <td><strong>त / स</strong></td>
            </tr>
            <tr>
              <td>श्लोक 3 ('स' से)</td>
              <td><strong>स</strong>त्यं ब्रूयात् प्रियं ब्रूयात् न ब्रूयात् सत्यमप्रियम्...</td>
              <td><strong>म / य</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">क्रीडायाः शैक्षणिक-लाभाः</span>
          <ul>
            <li>संस्कृत-श्लोकानां सस्वर-वाचनं तथा <strong>स्मरणशक्ति-विकासः</strong>।</li>
            <li>वर्णानां स्पष्टोच्चारणं तथा नवीन-शब्दकोश-वृद्धिः।</li>
            <li>समूहभावना एवं स्वस्थ प्रतिस्पर्धा।</li>
          </ul>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — अन्त्याक्षरी-पूर्तिः</span>
          <p><strong>प्रश्नः:</strong> यदि पूर्वः श्लोकः <em>"वसुधैव कुटुम्बकम्"</em> (अन्तिम स्वरयुक्त वर्णः 'क') इति समाप्तः स्यात्, तर्हि 'क' वर्णेन आरभ्यमाणं प्रसिद्धं पद्यं लिखत।</p>
          <p><strong>उत्तरम्:</strong> <span class="note-formula">काकः कृष्णः पिकः कृष्णः को भेदः पिककाकयोः।</span></p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — श्लोकार्थः ('वसुधैव कुटुम्बकम्')</span>
          <p><strong>प्रश्नः:</strong> <em>"अयं निजः परो वेति..."</em> श्लोकस्य मूलभावः कः?</p>
          <p><strong>उत्तरम्:</strong> यह मेरा है, यह पराया है—ऐसी सोच छोटे मन वालों की होती है; उदार चरित्र वालों के लिए तो <strong>संपूर्ण पृथ्वी ही एक परिवार (वसुधैव कुटुम्बकम्)</strong> है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — सन्धि-विच्छेदः</span>
          <p><strong>प्रश्नः:</strong> (क) <em>श्लोकान्त्याक्षरी</em> (ख) <em>वसुधैव</em> एतयोः विच्छेदं कुरुत।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">श्लोक + अन्त्य + अक्षरी</span> (दीर्घ सन्धिः); (ख) <span class="note-formula">वसुधा + एव</span> (वृद्धि सन्धिः)।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>लोट् लकार उत्तमपुरुष बहुवचन: <strong>क्रीडाम</strong> = आइए हम सब खेलें (बिना विसर्ग—लट् लकार में 'क्रीडामः' होता है!)।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'श्लोकान्त्याक्षरी' क्रीडायां नवाः श्लोकाः कुतः आरभ्यन्ते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पूर्वश्लोकस्य प्रथमाक्षरात्" },
            { id: "b", text: "पूर्वश्लोकस्य अन्तिमाक्षरात्" },
            { id: "c", text: "मध्यमाक्षरात्" },
            { id: "d", text: "केवलम् अ-कारात्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "अन्त्याक्षरी (अन्त्य + अक्षरी) में पिछला श्लोक जिस अक्षर पर समाप्त होता है, अगला श्लोक उसी अक्षर से शुरू होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'वसुधैव' पदस्य शुद्धः सन्धि-विच्छेदः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वसु + धैव" },
            { id: "b", text: "वसुधा + एव" },
            { id: "c", text: "वसुध + इवा" },
            { id: "d", text: "वसुधै + व" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "वसुधा + एव (आ + ए = ऐ) वृद्धि स्वर सन्धि से 'वसुधैव' पद बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "श्लोकान्त्याक्षरी क्रीडया छात्राणां स्मरणशक्तिः शुद्धोच्चारणं च वर्धते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। श्लोकों के अभ्यास से स्मरण, वाचन-लय और शब्दभंडार समृद्ध होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'उदारचरितानां तु वसुधैव कुटुम्बकम्' अस्मात् पाठात् प्राप्ताः सद्भावाः के? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "विश्वबन्धुत्वस्य उदारभावना" },
            { id: "b", text: "संस्कृत-श्लोकानां सस्वर-स्मरणम्" },
            { id: "c", text: "तेरा-मेरा संकीर्णभावस्य त्यागः" },
            { id: "d", text: "क्रीडायां नियमभङ्गः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "विश्वबन्धुत्व (a), श्लोक स्मरण (b), और संकीर्णता त्याग (c) प्रमुख सीख हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "ईशावास्यम् इदं सर्वम्",
      description:
        "सप्तमः पाठः — ईशावास्योपनिषदः अमृतवचनम्, त्यागपूर्वक-उपभोगः, अपरिग्रहः एवं प्रकृति-सम्मानम्।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं दार्शनिक-संदेशः</h2>
        <p><strong>"ईशावास्यम् इदं सर्वम्"</strong> विश्वप्रसिद्ध <em>ईशावास्योपनिषद्</em> के प्रथम मंत्र पर आधारित है। यह मंत्र बताता है कि इस गतिशील जगत का कण-कण ईश्वर (चेतना) से व्याप्त है—अतः मनुष्य को <strong>त्यागभाव से उपभोग करना चाहिए (तेन त्यक्तेन भुञ्जीथाः)</strong> और किसी के धन का लोभ नहीं करना चाहिए (<strong>मा गृधः कस्यस्विद्धनम्</strong>)।</p>

        <h2>2. मन्त्र-अन्वयः एवं पद-विश्लेषणम्</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">ईशावास्योपनिषदः प्रथम-मन्त्रः</span>
          <p><span class="note-formula">ईशावास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्। तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥</span></p>
          <p><strong>अन्वयः:</strong> जगत्यां यत् किञ्च जगत् (अस्ति), इदं सर्वम् ईशा वास्यम् (अस्ति)। तेन त्यक्तेन भुञ्जीथाः, कस्यस्वित् धनं मा गृधः।</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>अर्थः</th>
              <th>सन्धिः / व्याकरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">ईशावास्यम्</span></td>
              <td>ईश्वर से व्याप्त / Pervaded by the Divine</td>
              <td><span class="note-formula">ईशा</span> (तृतीया एक.) + <span class="note-formula">वास्यम्</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">जगत्याम्</span></td>
              <td>पृथ्वी / परिवर्तनशील संसार में</td>
              <td>सप्तमी एकवचनम् (जगती शब्दः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">त्यक्तेन</span></td>
              <td>त्यागभाव (सीमित आवश्यकता) के साथ</td>
              <td>तृतीया एकवचनम् (<span class="note-formula">त्यज् + क्त</span>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">मा गृधः</span></td>
              <td>लोभ (लालच) मत करो</td>
              <td>'मा' निषेधार्थक अव्ययम्</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — पर्यावरण-संरक्षण से संबंध</span>
          <p><strong>प्रश्नः:</strong> <em>"तेन त्यक्तेन भुञ्जीथाः"</em> आज के पर्यावरण संकट में क्यों प्रासंगिक है?</p>
          <p><strong>उत्तरम्:</strong> आवश्यकता से अधिक संग्रह और अंधाधुंध दोहन जल-जंगल नष्ट करता है। त्यागपूर्वक और संयम से उपभोग करना ही <strong>संधारणीय विकास (Sustainable Living)</strong> का मूल मंत्र है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — लोभ-निषेधः</span>
          <p><strong>प्रश्नः:</strong> मंत्र में <em>"मा गृधः"</em> कहकर किस दोष से बचने का उपदेश दिया गया है?</p>
          <p><strong>उत्तरम्:</strong> किसी अन्य व्यक्ति की संपत्ति या प्राकृतिक संसाधनों के प्रति <strong>लोभ/लालच</strong> न करने का।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — सन्धि-विच्छेदः</span>
          <p><strong>प्रश्नः:</strong> <em>कस्यस्विद्धनम्</em> और <em>यत्किञ्च</em> का सन्धि-विच्छेद लिखिए।</p>
          <p><strong>हलम्:</strong> <span class="note-formula">कस्यस्वित् + धनम्</span> (जश्त्व व्यञ्जन सन्धिः); <span class="note-formula">यत् + किम् + च</span>।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>गांधीजी ने इसी मंत्र को विश्व-शान्ति और अपरिग्रह का आधार बताया था।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'ईशावास्यम् इदं सर्वम्' मन्त्रः कस्मात् उपनिषदः गृहीतः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कठोपनिषदः" },
            { id: "b", text: "ईशावास्योपनिषदः" },
            { id: "c", text: "मुण्डकोपनिषदः" },
            { id: "d", text: "तैत्तिरीयोपनिषदः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "यह प्रसिद्ध प्रथम मंत्र ईशावास्योपनिषद् (शुक्ल यजुर्वेद का 40वाँ अध्याय) से उद्धृत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'मा गृधः कस्यस्विद्धनम्' इत्यस्य उचितः अर्थः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किसी के धन का लोभ मत करो" },
            { id: "b", text: "धन को नदी में बहा दो" },
            { id: "c", text: "केवल सोना संग्रह करो" },
            { id: "d", text: "परिश्रम मत करो" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'मा गृधः' का अर्थ है लालच मत करो—किसी दूसरे के धन पर ललचाई दृष्टि मत डालो।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'तेन त्यक्तेन भुञ्जीथाः' इत्यस्य भावः अस्ति यत् मनुष्यः त्यागभावेन संयमेन च उपभोगं कुर्यात्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। संयम, त्याग और अपरिग्रह के साथ प्रकृति का उपभोग करना ही उपनिषद् की शिक्षा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ईशावास्य-मन्त्रस्य प्रमुख-शिक्षाः काः सन्ति? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सम्पूर्णं जगत् ईश्वरेण व्याप्तम् अस्ति" },
            { id: "b", text: "त्यागपूर्वकं संयमितम् उपभोगं कर्तव्यम्" },
            { id: "c", text: "अन्यस्य धने लोभः न करणीयः" },
            { id: "d", text: "प्रकृतेः सर्वसंपदः स्वार्थेन नाशनीयाः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) इस मंत्र के मुख्य दर्शन हैं; स्वार्थवश प्रकृति का विनाश (d) इसके विपरीत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "हितं मनोहारि च दुर्लभं वचः",
      description:
        "अष्टमः पाठः — महाकवि-भारवेः किरातार्जुनीय-संदेशः, हितकरं प्रियं च भाषणम्, वाक्-संयमः एवं विशेषण-विशेष्यम्।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं सूक्ति-संदर्भः</h2>
        <p>महाकवि <strong>भारवि</strong> विरचित महाकाव्य <em>किरातार्जुनीयम्</em> की विश्वप्रसिद्ध सूक्ति है—<span class="note-formula">"हितं मनोहारि च दुर्लभं वचः"</span>। प्रायः मीठी लगने वाली बातें चापलूसी होती हैं और सच्ची हितकारी सलाह कड़वी लगती है। अतः ऐसी वाणी जो <strong>कल्याणकारी (हितम्)</strong> भी हो और <strong>मन को अच्छी लगने वाली (मनोहारि)</strong> भी हो, संसार में अत्यंत दुर्लभ होती है।</p>

        <h2>2. वाक्-विवेक तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>वचन-प्रकारः</th>
              <th>स्वभावः</th>
              <th>परिणामः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>अप्रियं किन्तु हितम्</td>
              <td>सच्चा गुरु / वैद्य जो कटु औषधि दे</td>
              <td>प्रारंभ में कड़वा, अंत में लाभकारी</td>
            </tr>
            <tr>
              <td>प्रियं किन्तु अहितम्</td>
              <td>चापलूस / स्वार्थी प्रशंसक</td>
              <td>क्षणिक प्रसन्नता, अंत में हानि</td>
            </tr>
            <tr>
              <td><strong>हितं मनोहारि च</strong></td>
              <td>विवेकशील मित्र / सद्गुरु</td>
              <td><strong>अत्यन्त दुर्लभ एवं सर्वश्रेष्ठ</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — सूक्ति-व्याख्या</span>
          <p><strong>प्रश्नः:</strong> कीदृशं वचः लोके दुर्लभं भवति?<br/><strong>उत्तरम्:</strong> यत् वचः <span class="note-formula">हितकारकं (कल्याणप्रदं) मनोहारि (मधुरं) च</span> उभयं भवति, तत् लोके दुर्लभम् अस्ति।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — विशेषण-पदानि</span>
          <p><strong>प्रश्नः:</strong> <em>"हितं मनोहारि च दुर्लभं वचः"</em> अस्मिन् वाक्ये विशेष्यं किम्, विशेषणानि च कानि?</p>
          <p><strong>हलम्:</strong> विशेष्यम् = <span class="note-formula">वचः</span> (नपुं. प्रथमा एकवचनम्); विशेषणानि = <span class="note-formula">हितम्, मनोहारि, दुर्लभम्</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — सन्धि-विच्छेदः एवं विलोम</span>
          <p><strong>प्रश्नः:</strong> <em>मनोहारि</em> तथा <em>दुर्लभम्</em> पदयोः विच्छेदं विलोमं च लिखत।</p>
          <p><strong>हलम्:</strong> मनोहारि = <span class="note-formula">मनः + हारि</span> (विसर्ग उत्व सन्धिः); दुर्लभम् = <span class="note-formula">दुर् + लभम्</span>, विलोम = <span class="note-formula">सुलभम्</span>।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>कविः = <strong>भारविः</strong>, ग्रन्थः = <strong>किरातार्जुनीयम्</strong>।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'हितं मनोहारि च दुर्लभं वचः' इति प्रसिद्धा सूक्तिः कस्मात् महाकाव्यात् उद्धृता?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रघुवंशम्" },
            { id: "b", text: "किरातार्जुनीयम् (भारविः)" },
            { id: "c", text: "कुमारसम्भवम्" },
            { id: "d", text: "शिशुपालवधम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "यह सूक्ति महाकवि भारवि के 'किरातार्जुनीयम्' महाकाव्य (प्रथम सर्ग) से ली गई है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'दुर्लभम्' पदस्य उचितं विलोमपदं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कठिनम्" },
            { id: "b", text: "सुलभम्" },
            { id: "c", text: "अप्रतिमम्" },
            { id: "d", text: "नूतनम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'दुर्लभम्' (कठिनाई से मिलने वाला) का विलोम 'सुलभम्' (सरलता से मिलने वाला) होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मीठी और चापलूसी भरी बातें हमेशा हमारे लिए हितकारी होती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। चापलूसी सुनने में मधुर (मनोहारि) हो सकती है पर अहितकारी होती है; हितकारी और प्रिय दोनों होना दुर्लभ है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'हितं मनोहारि च दुर्लभं वचः' वाक्ये 'वचः' विशेष्यस्य कानि विशेषणानि प्रयुक्तानि? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हितम्" },
            { id: "b", text: "मनोहारि" },
            { id: "c", text: "दुर्लभम्" },
            { id: "d", text: "मूर्खम्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "वाक्य में 'वचः' के तीन विशेषण हैं—हितम् (कल्याणकारी), मनोहारि (प्रिय), तथा दुर्लभम्।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "अन्नाद् भवन्ति भूतानि",
      description:
        "नवमः पाठः — गीता-वचनम्, अन्न-चक्रम् (वर्षा-अन्न-प्राणिसम्बन्धः), अन्नसंरक्षणम् तथा पञ्चमी विभक्तेः प्रयोगः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं वैज्ञानिक-चक्रम्</h2>
        <p><strong>"अन्नाद् भवन्ति भूतानि"</strong> श्रीमद्भगवद्गीता (अध्याय 3, श्लोक 14) पर आधारित पाठ है जो प्रकृति के <strong>अन्न-चक्र (Ecological Food Cycle)</strong> को दर्शाता है—सभी प्राणी अन्न से उत्पन्न होते हैं, अन्न वर्षा से उत्पन्न होता है और वर्षा सूर्य, वायु तथा यज्ञ-कर्म (प्रकृति के पोषण) से होती है।</p>

        <h2>2. पञ्चमी विभक्तिः (अपादान-कारकम् — उत्पत्ति/पृथक् होने के अर्थ में)</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>अर्थः</th>
              <th>पञ्चमी विभक्ति-उदाहरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">अन्नात्</span> (अन्नाद्)</td>
              <td>अन्न से / From food</td>
              <td>अन्नाद् भवन्ति भूतानि।</td>
            </tr>
            <tr>
              <td><span class="note-formula">पर्जन्यात्</span></td>
              <td>वर्षा (मेघ) से / From rain</td>
              <td>पर्जन्याद् अन्नसम्भवः।</td>
            </tr>
            <tr>
              <td><span class="note-formula">यज्ञात्</span></td>
              <td>कर्तव्य-कर्म / प्रकृति-यज्ञ से</td>
              <td>यज्ञाद् भवति पर्जन्यः।</td>
            </tr>
            <tr>
              <td><span class="note-formula">वृक्षात्</span></td>
              <td>पेड़ से / From tree</td>
              <td>वृक्षात् पत्रं पतति।</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">अन्नस्य आदरः (अन्न-अपव्यय-निषेधः)</span>
          <p><em>"अन्नं न निन्द्यात्, अन्नं न परिचक्षीत"</em>—हमें अपनी थाली में उतना ही भोजन लेना चाहिए जितना खा सकें। अन्न की बर्बादी प्रकृति और किसान के परिश्रम का अपमान है।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — श्लोक-क्रमः</span>
          <p><strong>प्रश्नः:</strong> भूतानि कस्मात् भवन्ति, अन्नं च कस्मात् सम्भवति?</p>
          <p><strong>उत्तरम्:</strong> <span class="note-formula">भूतानि अन्नात् भवन्ति, अन्नं च पर्जन्यात् (वर्षातः) सम्भवति।</span></p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — सन्धिः ('अन्नाद् भवन्ति')</span>
          <p><strong>प्रश्नः:</strong> <em>अन्नात् + भवन्ति = अन्नाद् भवन्ति</em> यहाँ किस सन्धि से 'त्' का 'द्' बना?</p>
          <p><strong>हलम्:</strong> <strong>जश्त्व व्यञ्जन सन्धिः</strong> (प्रथम वर्ण त् के बाद घोष व्यञ्जन भ् आने पर त् &rarr; द् हो गया)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — पञ्चमी विभक्ति-प्रयोगः</span>
          <p><strong>प्रश्नः:</strong> <em>"पर्वत से नदी निकलती है"</em> का संस्कृत अनुवाद कीजिए।</p>
          <p><strong>हलम्:</strong> <span class="note-formula">पर्वतात् नदी प्रभवति (निःसरति)।</span></p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>'जनि' या 'भू' (उत्पन्न होना) के स्रोत में <strong>पञ्चमी विभक्ति</strong> लगती है (<em>अन्नात्, पर्जन्यात्, गङ्गा हिमालयात् प्रभवति</em>)।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "गीता-श्लोकानुसारम् 'अन्नसम्भवः' कस्मात् भवति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पर्जन्यात् (वर्षातः)" },
            { id: "b", text: "पाषाणात्" },
            { id: "c", text: "अन्धकारात्" },
            { id: "d", text: "क्रोधेन" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'पर्जन्यादन्नसम्भवः'—वर्षा (पर्जन्य) से ही अन्न की उत्पत्ति होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अन्नाद् भवन्ति भूतानि' अस्मिन् वाक्ये 'अन्नाद्' पदे का विभक्तिः प्रयुक्ता?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तृतीया" },
            { id: "b", text: "चतुर्थी" },
            { id: "c", text: "पञ्चमी" },
            { id: "d", text: "सप्तमी" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "मूल शब्द 'अन्नात्' पञ्चमी विभक्ति एकवचन है (सन्धि से त् का द् हो गया)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अन्न का सम्मान करना और थाली में भोजन व्यर्थ न छोड़ना इस पाठ की मुख्य शिक्षा है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। अन्न जीवन का आधार है और इसकी बर्बादी रोकना प्रत्येक नागरिक का कर्तव्य है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पञ्चमी विभक्तेः शुद्धानि उदाहरणानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अन्नाद् भवन्ति भूतानि।" },
            { id: "b", text: "हिमालयात् गङ्गा प्रभवति।" },
            { id: "c", text: "वृक्षात् फलानि पतन्ति।" },
            { id: "d", text: "पर्जन्येन अन्नसम्भवः।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) पञ्चमी विभक्ति (उत्पत्ति/अलगाव) के शुद्ध वाक्य हैं; श्लोक में 'पर्जन्यात्' पञ्चमी प्रयुक्त हुई है (d)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "दशमः कः ?",
      description:
        "दशमः पाठः — दश-बालक-हास्यकथा, संख्यावाचक-पूरणवाचक-शब्दाः (1–10) तथा बुद्धि-उपयोगः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं हास्यकथा</h2>
        <p><strong>"दशमः कः ?"</strong> संस्कृत की सर्वाधिक लोकप्रिय हास्य-कथा है। दस बालक स्नान के लिए नदी पार करते हैं। पार पहुँचकर नायक गिनती करता है कि सभी सुरक्षित हैं या नहीं—किंतु <em>स्वयं को गिनना भूल जाने से</em> हर बार केवल 9 ही गिने जाते हैं! वे किसी के डूब जाने के दुःख में रोने लगते हैं, तभी एक बुद्धिमान पथिक आकर दसवें बालक की गिनती पूरी कराता है—<strong>"दशमः त्वम् असि!"</strong></p>

        <h2>2. संस्कृत संख्या-शब्दाः एवं पूरणवाचकाः (1–10)</h2>
        <table>
          <thead>
            <tr>
              <th>संख्या</th>
              <th>गणनावाचकः (पुं.)</th>
              <th>पूरणवाचकः (Ordinal - पुं.)</th>
              <th>अर्थः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>एकः</td>
              <td>प्रथमः</td>
              <td>पहला</td>
            </tr>
            <tr>
              <td>2</td>
              <td>द्वौ</td>
              <td>द्वितीयः</td>
              <td>दूसरा</td>
            </tr>
            <tr>
              <td>5</td>
              <td>पञ्च</td>
              <td>पञ्चमः</td>
              <td>पाँचवाँ</td>
            </tr>
            <tr>
              <td>9</td>
              <td>नव</td>
              <td>नवमः</td>
              <td>नौवाँ</td>
            </tr>
            <tr>
              <td>10</td>
              <td>दश</td>
              <td><strong>दशमः</strong></td>
              <td>दसवाँ</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कथायाः संदेशः</span>
          <p>मनुष्य दूसरों की गलतियाँ या संख्या तो गिन लेता है, पर स्वयं को गिनना (आत्म-अवलोकन करना) भूल जाता है! शांत मन और गिनने के सही क्रम से भ्रम दूर होता है।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — कथा-प्रश्नोत्तरम्</span>
          <p><strong>प्रश्नः:</strong> बालकाः किं कृत्वा नदीं तीर्णवन्तः, नायकः किमर्थं दुःखितः अभवत्?</p>
          <p><strong>उत्तरम्:</strong> बालकाः स्नानं कृत्वा नदीम् उत्तरन्। गणनासमये नायकः स्वयम् अगणयित्वा केवलं नव बालकान् अगणयत्, अतः सः एकः बालकः नद्यां मग्नः इति मत्वा दुःखितः अभवत्।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — पथिकस्य समाधानम्</span>
          <p><strong>प्रश्नः:</strong> पथिकः बालकानां भ्रमं कथं निवारितवान्?</p>
          <p><strong>उत्तरम्:</strong> पथिकः एक-एक बालक को क्रमशः एकः, द्वौ... नव तक गिनने को कहकर अंत में नायक की ओर संकेत कर बोला—<strong>"दशमः त्वम् असि!"</strong></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — संख्या-मेलनम्</span>
          <p><strong>प्रश्नः:</strong> <em>चत्वारः, सप्त, अष्टमः, दशमः</em> के अंक लिखिए।</p>
          <p><strong>हलम्:</strong> चत्वारः = <span class="note-formula">4</span>, सप्त = <span class="note-formula">7</span>, अष्टमः = <span class="note-formula">8वाँ</span>, दशमः = <span class="note-formula">10वाँ</span>।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>1 से 4 तक संख्याओं के रूप तीनों लिंगों में अलग होते हैं (एकः/एका/एकम्), जबकि 5 से आगे सभी लिंगों में समान रहते हैं (पञ्च, दश)।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'दशमः कः ?' कथायां कति बालकाः स्नानाय नदीम् अगच्छन्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नव (9)" },
            { id: "b", text: "दश (10)" },
            { id: "c", text: "एकादश (11)" },
            { id: "d", text: "सप्त (7)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "दस (दश) बालक नदी स्नान के लिए गए थे और सभी सकुशल पार उतरे थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "नायकः पुनः पुनः गणनायां केवलं नव बालकान् एव किमर्थम् अगणयत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एकः बालकः गृहम् अगच्छत्" },
            { id: "b", text: "नायकः स्वयम् आत्मानं न अगणयत्" },
            { id: "c", text: "ते दश न आसन्" },
            { id: "d", text: "पथिकः एकं बालकम् अनयत्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "प्रत्येक बार गिनने वाला बालक अपने बाकी 9 साथियों को गिनता और स्वयं को गिनना भूल जाता था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अन्ते पथिकः अवदत्—'दशमः त्वम् असि' इति श्रुत्वा सर्वे बालकाः प्रसन्नाः अभवन्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। पथिक की सूझबूझ से उन्हें ज्ञात हुआ कि दसवाँ बालक गिनती करने वाला स्वयं ही है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृत-संख्यावाचक-पूरणवाचकेषु शुद्धानि मेलनानि कानि? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3 — त्रयः / तृतीयः" },
            { id: "b", text: "8 — अष्ट / अष्टमः" },
            { id: "c", text: "10 — दश / दशमः" },
            { id: "d", text: "5 — षष्ठः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) शुद्ध हैं; 5 के लिए पञ्च / पञ्चमः होता है, षष्ठः 6वाँ है (d)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "द्वीपेषु रम्यः द्वीपोऽण्डमानः",
      description:
        "एकादशः पाठः — अण्डमान-निकोबार-द्वीपसमूहस्य सौन्दर्यं, सेल्युलर-कारागारस्य स्वातन्त्र्य-इतिहासः तथा पूर्वरूप-सन्धिः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं भौगोलिकं महत्त्वम्</h2>
        <p><strong>"द्वीपेषु रम्यः द्वीपोऽण्डमानः"</strong> भारत के पूर्व-दक्षिण बंगाल की खाड़ी में स्थित सुरम्य <strong>अण्डमान-निकोबार द्वीपसमूह</strong> का यात्रा-वर्णन है। इसकी राजधानी <strong>श्रीविजयपुरम् (पोर्ट ब्लेयर)</strong> है। यह द्वीप केवल नीले समुद्र, प्रवाल-भित्तियों (coral reefs) और हरियाली के लिए ही नहीं, बल्कि स्वातन्त्र्य-संग्राम के तीर्थ <strong>सेल्युलर जेल (काला पानी)</strong> के लिए भी पूजनीय है।</p>

        <h2>2. मुख्य तथ्य एवं व्याकरण (पूर्वरूप सन्धिः 'ऽ')</h2>
        <table>
          <thead>
            <tr>
              <th>स्थलम् / पदम्</th>
              <th>विवरणम् / अर्थः</th>
              <th>व्याकरण-टिप्पणी</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">द्वीपोऽण्डमानः</span></td>
              <td>अण्डमान द्वीप</td>
              <td><span class="note-formula">द्वीपः + अण्डमानः</span> (विसर्ग उत्व + पूर्वरूप सन्धिः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">सेल्युलर-कारागारः</span></td>
              <td>स्वतंत्रता सेनानियों की ऐतिहासिक जेल</td>
              <td>वीर सावरकर आदि क्रान्तिकारियों की तपस्थली</td>
            </tr>
            <tr>
              <td><span class="note-formula">रम्यः / रमणीयः</span></td>
              <td>सुन्दर, मनमोहक</td>
              <td>विशेषणम् (रम् + यत् / अनीयर्)</td>
            </tr>
            <tr>
              <td><span class="note-formula">द्वीपेषु</span></td>
              <td>द्वीपों में (निर्धारणे सप्तमी)</td>
              <td>सप्तमी बहुवचनम् (बहुतों में श्रेष्ठ चुनने पर)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">व्याकरण-सूत्रम् — पूर्वरूप सन्धिः (एङः पदान्तादति)</span>
          <p>यदि पद के अंत में <strong>ए</strong> या <strong>ओ</strong> हो और उसके बाद ह्रस्व <strong>अ</strong> आए, तो 'अ' पहले वाले 'ए/ओ' में मिल जाता है और उसके स्थान पर अवग्रह चिह्न <strong>'ऽ'</strong> लगता है:<br/>उदाहरण: <span class="note-formula">द्वीपो + अण्डमानः = द्वीपोऽण्डमानः</span> | <span class="note-formula">को + अरुक् = कोऽरुक्</span> | <span class="note-formula">वने + अस्मिन् = वनेऽस्मिन्</span>।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — पाठबोधनम्</span>
          <p><strong>प्रश्नः:</strong> अण्डमान-निकोबार-द्वीपसमूहः कुत्र स्थितः, तस्य ऐतिहासिकं स्मारकं च किम्?</p>
          <p><strong>उत्तरम्:</strong> अयं द्वीपसमूहः बङ्गालस्य खात्यां (Bay of Bengal) स्थितः, तत्र स्थितः <strong>सेल्युलर-कारागारः</strong> भारतीय-स्वातन्त्र्यवीराणां पवित्रं स्मारकम् अस्ति।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — अवग्रह 'ऽ' सन्धि-अभ्यासः</span>
          <p><strong>प्रश्नः:</strong> सन्धि-विच्छेदं कुरुत: (क) <em>द्वीपोऽण्डमानः</em> (ख) <em>गृहेऽस्मिन्</em> (ग) <em>सोऽवदत्</em>।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">द्वीपः + अण्डमानः</span>, (ख) <span class="note-formula">गृहे + अस्मिन्</span>, (ग) <span class="note-formula">सः + अवदत्</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — 'निर्धारणे सप्तमी' प्रयोगः</span>
          <p><strong>प्रश्नः:</strong> <em>"द्वीपों में अण्डमान रम्य है"</em>—यहाँ 'द्वीपेषु' में कौन-सी विभक्ति और क्यों है?</p>
          <p><strong>उत्तरम्:</strong> समूह में किसी एक की श्रेष्ठता बताने के लिए <strong>सप्तमी (अथवा षष्ठी) विभक्ति</strong> होती है, जैसे <em>"कविषु कालिदासः श्रेष्ठः"</em> या <em>"द्वीपेषु रम्यः द्वीपोऽण्डमानः"</em>।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>'ऽ'</strong> (अवग्रह) का उच्चारण प्रायः नहीं किया जाता, यह केवल लुप्त हुए <strong>'अ'</strong> का संकेत है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'द्वीपेषु रम्यः द्वीपोऽण्डमानः' पाठे 'द्वीपोऽण्डमानः' इत्यत्र का सन्धिः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यण् सन्धिः" },
            { id: "b", text: "पूर्वरूप सन्धिः (अवग्रह-चिह्नयुक्ता)" },
            { id: "c", text: "वृद्धि सन्धिः" },
            { id: "d", text: "दीर्घ सन्धिः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'द्वीपो + अण्डमानः' में पदान्त 'ओ' के बाद 'अ' आने से 'अ' का पूर्वरूप होकर अवग्रह 'ऽ' बन गया है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अण्डमानद्वीपे भारतीय-स्वातन्त्र्य-सङ्ग्रामस्य किं प्रसिद्धम् ऐतिहासिकं स्मारकं विद्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लालदुर्गः" },
            { id: "b", text: "सेल्युलर-कारागारः" },
            { id: "c", text: "ताजमहलः" },
            { id: "d", text: "कोणार्क-मन्दिरम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "पोर्ट ब्लेयर स्थित सेल्युलर जेल (काला पानी) स्वतंत्रता सेनानियों के बलिदान का राष्ट्रीय स्मारक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अण्डमान-निकोबार-द्वीपसमूहः अरब-सागरे (Arabian Sea) स्थितः अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। अण्डमान-निकोबार बंगाल की खाड़ी (Bay of Bengal) में स्थित है; अरब सागर में लक्षद्वीप स्थित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अवग्रह 'ऽ' युक्त-शुद्धानि पूर्वरूप-सन्धि-उदाहरणानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वने + अस्मिन् = वनेऽस्मिन्" },
            { id: "b", text: "सः + अवदत् = सोऽवदत्" },
            { id: "c", text: "रामः + अस्ति = रामोऽस्ति" },
            { id: "d", text: "तत्र + अस्ति = तत्रोऽस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) ए/ओ के बाद अ होने से शुद्ध पूर्वरूप हैं; 'तत्र + अस्ति = तत्रास्ति' दीर्घ सन्धि होगा (d)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "वीराङ्गना पन्नाधाया",
      description:
        "द्वादशः पाठः — मेवाड़-गौरवस्य रक्षिकायाः पन्नाधायायाः अप्रतिम-त्यागकथा, लङ् लकारः (भूतकालः) तथा कर्तव्यनिष्ठा।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं ऐतिहासिक-कथा</h2>
        <p><strong>"वीराङ्गना पन्नाधाया"</strong> मेवाड़ (राजस्थान) की अमर धाय माँ <strong>पन्ना धाय</strong> के अद्वितीय बलिदान की सत्यकथा है। जब क्रूर महत्वाकांक्षी <strong>बनवीर</strong> राणा साँगा के नन्हे उत्तराधिकारी राजकुमार <strong>उदयसिंह</strong> की हत्या करने महल में आया, तब स्वामीभक्त पन्ना ने उदयसिंह को पत्तलों के टोकरे में छिपाकर बाहर भेज दिया और उनके पलंग पर अपने ही पुत्र <strong>चन्दन</strong> को सुला दिया।</p>

        <h2>2. प्रमुख पात्र एवं लङ् लकार (भूतकाल) अभ्यासः</h2>
        <table>
          <thead>
            <tr>
              <th>पात्रम् / क्रिया</th>
              <th>भूमिका / कालः</th>
              <th>मुख्य-विवरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>पन्नाधाया</strong></td>
              <td>मेवाड़ की धाय माँ</td>
              <td>कर्तव्य के लिए अपने पुत्र चन्दन का बलिदान देकर उदयसिंह को बचाया</td>
            </tr>
            <tr>
              <td><strong>उदयसिंहः</strong></td>
              <td>बाल-राजकुमार</td>
              <td>आगे चलकर मेवाड़ के राजा बने (महाराणा प्रताप के पिता)</td>
            </tr>
            <tr>
              <td><strong>बनवीरः</strong></td>
              <td>क्रूर षड्यन्त्रकारी</td>
              <td>सिंहासन के लोभ में चन्दन को उदयसिंह समझकर मार डाला</td>
            </tr>
            <tr>
              <td><span class="note-formula">अरक्षत् / अवदत् / अगच्छत्</span></td>
              <td>लङ् लकारः (भूतकालः)</td>
              <td>प्रथमपुरुष एकवचन में धातु से पूर्व 'अ-' जुड़ता है</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">त्यागस्य शिखरम्</span>
          <p>उदयसिंह को बचाकर पन्ना धाय ने न केवल एक बालक के प्राण बचाए, अपितु मेवाड़ के गौरवशाली भविष्य (जिसमें <strong>महाराणा प्रताप</strong> जन्मे) की रक्षा की।</p>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — कथा-प्रश्नोत्तरम्</span>
          <p><strong>प्रश्नः:</strong> पन्नाधाया उदयसिंहं कथम् अरक्षत्?<br/><strong>उत्तरम्:</strong> सा उदयसिंहं पर्णपात्र-करण्डे (पत्तलों की टोकरी में) प्रच्छाद्य सुरक्षितं स्थानं प्रेषितवती, तस्य शय्यायां च स्वपुत्रं चन्दनम् अस्थापयत्।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — लट् से लङ् लकार परिवर्तनम्</span>
          <p><strong>प्रश्नः:</strong> भूतकाल में बदलिए: (क) <em>रक्षति</em> (ख) <em>वदति</em> (ग) <em>गच्छन्ति</em>।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">अरक्षत्</span>, (ख) <span class="note-formula">अवदत्</span>, (ग) <span class="note-formula">अगच्छन्</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — सन्धि-विच्छेदः</span>
          <p><strong>प्रश्नः:</strong> <em>वीराङ्गना</em> पद का सन्धि-विच्छेद एवं समास लिखिए।</p>
          <p><strong>हलम्:</strong> <span class="note-formula">वीर + अङ्गना = वीराङ्गना</span> (दीर्घ स्वर सन्धिः; वीरा च असौ अङ्गना इति कर्मधारयः)।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li>पात्र-स्मरणम्: पन्ना का पुत्र = <strong>चन्दन</strong>; मेवाड़ का राजकुमार = <strong>उदयसिंह</strong>; हत्यारा = <strong>बनवीर</strong>।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "राजकुमारम् उदयसिंहं रक्षितुं पन्नाधाया तस्य शय्यायां स्वस्य कं पुत्रम् अस्थापयत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रतापम्" },
            { id: "b", text: "चन्दनम्" },
            { id: "c", text: "विक्रमादित्यम्" },
            { id: "d", text: "शक्तिसिंहम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "पन्ना धाय ने राजकुमार उदयसिंह की रक्षा हेतु उनकी शय्या पर अपने पुत्र चन्दन को सुला दिया था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अरक्षत्' क्रियापदं कस्मिन् लकारे अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लट् लकारः (वर्तमानकालः)" },
            { id: "b", text: "लृट् लकारः (भविष्यत्कालः)" },
            { id: "c", text: "लङ् लकारः (भूतकालः)" },
            { id: "d", text: "लोट् लकारः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "धातु के पूर्व 'अ-' आगम तथा अन्त में 'त्' होने से 'अरक्षत्' लङ् लकार (भूतकाल) प्रथमपुरुष एकवचन है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "उदयसिंहः एव अनन्तरं मेवाड़स्य राजा अभवत् यस्य पुत्रः वीरः महाराणा प्रतापः आसीत्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। पन्ना धाय द्वारा बचाए गए उदयसिंह ही महाराणा प्रताप के पिता थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "लङ् लकारस्य (भूतकालस्य) शुद्धानि क्रियापदानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अरक्षत् (उसने रक्षा की)" },
            { id: "b", text: "अगच्छन् (वे सब गए)" },
            { id: "c", text: "अवदत् (उसने कहा)" },
            { id: "d", text: "रक्षिष्यति (रक्षा करेगा)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "अरक्षत्, अगच्छन्, और अवदत् लङ् लकार (भूतकाल) के रूप हैं; 'रक्षिष्यति' लृट् लकार (भविष्यत्काल) है (d)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "वर्णमात्रा-परिचयः (Grammar)",
      description:
        "व्याकरण-भागः — संस्कृत-वर्णमाला (स्वराः, व्यञ्जनानि, अयोगवाहाः), मात्रा-संयोजनम्, वर्ण-विच्छेदः तथा उच्चारणस्थानानि।",
      htmlContent: `
        <h2>1. व्याकरण-उद्देश्यम्</h2>
        <p><strong>"वर्णमात्रा-परिचयः"</strong> संस्कृत भाषा की वैज्ञानिक आधारशिला है। देवनागरी लिपि की सबसे बड़ी विशेषता है कि इसमें <em>जैसा बोला जाता है, वैसा ही लिखा जाता है</em>। यहाँ हम स्वर, व्यञ्जन, अयोगवाह, मात्राओं तथा वर्ण-विन्यास/विच्छेद का पूर्ण अभ्यास करेंगे।</p>

        <h2>2. संस्कृत-वर्णमाला-वर्गीकरणम्</h2>
        <table>
          <thead>
            <tr>
              <th>वर्ण-भेदः</th>
              <th>उपभेदाः</th>
              <th>वर्णाः (संख्या)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>स्वराः (अच् — 13)</strong></td>
              <td>ह्रस्वाः (1 मात्रा) / दीर्घाः व संयुक्ताः (2 मात्राः)</td>
              <td>ह्रस्व: अ, इ, उ, ऋ, ऌ (5)<br/>दीर्घ/संयुक्त: आ, ई, ऊ, ॠ, ए, ऐ, ओ, औ (8)</td>
            </tr>
            <tr>
              <td><strong>स्पर्श-व्यञ्जनानि (25)</strong></td>
              <td>पञ्च वर्गाः (क् से म् तक)</td>
              <td>क-वर्गः, च-वर्गः, ट-वर्गः, त-वर्गः, प-वर्गः</td>
            </tr>
            <tr>
              <td><strong>अन्तःस्थाः (4)</strong></td>
              <td>अर्धस्वराः</td>
              <td>य्, र्, ल्, व्</td>
            </tr>
            <tr>
              <td><strong>ऊष्माणः (4)</strong></td>
              <td>ऊष्म-घर्षण वर्णाः</td>
              <td>श्, ष्, स्, ह्</td>
            </tr>
            <tr>
              <td><strong>अयोगवाहाः / संयुक्ताः</strong></td>
              <td>अनुस्वारः, विसर्गः / संयुक्ताक्षराणि</td>
              <td>अं (अनुस्वार), अः (विसर्ग) | क्ष (क्+ष्), त्र (त्+र्), ज्ञ (ज्+ञ्)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">मात्रा-नियमः (ह्रस्व = 1, दीर्घ = 2, प्लुत = 3)</span>
          <p>व्यञ्जन स्वतः <strong>अर्धमात्रिक (हलन्त् — क्, ख्)</strong> होते हैं। जब इनमें स्वर जुड़ता है, तो स्वर की <strong>मात्रा</strong> व्यञ्जन के साथ मिलती है (अ की कोई पृथक् मात्रा नहीं होती; आ = ा, इ = ि, ई = ी, उ = ु, ऊ = ू, ऋ = ृ, ए = े, ऐ = ै, ओ = ो, औ = ौ)।</p>
        </div>

        <h2>3. हल किए गए व्याकरण-अभ्यासाः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 1 — वर्ण-विच्छेदः (Splitting Words into Sounds)</span>
          <p><strong>प्रश्नः:</strong> वर्ण-विच्छेदं कुरुत: (क) <em>कमलम्</em> (ख) <em>पुस्तकम्</em> (ग) <em>शिक्षकः</em>।</p>
          <p><strong>हलम्:</strong></p>
          <ul>
            <li>(क) <span class="note-formula">कमलम् = क् + अ + म् + अ + ल् + अ + म्</span></li>
            <li>(ख) <span class="note-formula">पुस्तकम् = प् + उ + स् + त् + अ + क् + अ + म्</span></li>
            <li>(ग) <span class="note-formula">शिक्षकः = श् + इ + क् + ष् + अ + क् + अः</span></li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यासः 2 — वर्ण-संयोजनम् (Combining Letters)</span>
          <p><strong>प्रश्नः:</strong> संयोगं कुरुत: <span class="note-formula">व् + इ + द् + य् + आ + ल् + अ + य् + अः</span></p>
          <p><strong>हलम्:</strong> द् + य् + आ = द्या &rarr; <span class="note-formula">विद्यालयः</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यासः 3 — संयुक्ताक्षर-ज्ञानम्</span>
          <p><strong>प्रश्नः:</strong> <em>क्ष, त्र, ज्ञ, श्र</em> एतेषां घटकाः व्यञ्जन-वर्णाः के?</p>
          <p><strong>हलम्:</strong> क्ष = <span class="note-formula">क् + ष्</span>; त्र = <span class="note-formula">त् + र्</span>; ज्ञ = <span class="note-formula">ज् + ञ्</span>; श्र = <span class="note-formula">श् + र्</span>।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी (Common Error)</span>
          <ul>
            <li>वर्ण-विच्छेद करते समय प्रत्येक व्यञ्जन के नीचे <strong>हलन्त् (्)</strong> लगाना कभी न भूलें (जैसे <em>क् + अ</em>, न कि <em>क + अ</em>)!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "वर्णमात्रा-परिचयः — देवनागरी वर्णमाला त्वरित पत्रक",
          description: "ह्रस्व-दीर्घ स्वर, पञ्चवर्ग व्यञ्जन, संयुक्ताक्षर तथा वर्ण-विच्छेद के नियम।",
          htmlContent: `
            <h2>वर्णमाला त्वरित पत्रक</h2>
            <ul>
              <li><strong>ह्रस्व स्वराः (5):</strong> अ, इ, उ, ऋ, ऌ (1 मात्रा)</li>
              <li><strong>संयुक्ताक्षराणि:</strong> क्ष (क्+ष्), त्र (त्+र्), ज्ञ (ज्+ञ्), श्र (श्+र्)</li>
              <li><strong>वर्ग-क्रमः:</strong> कचटतप (कु-चु-टु-तु-पु)</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'क्ष' संयुक्ताक्षरं कयोः व्यञ्जनयोः संयोगेन निर्मितं भवति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क् + स्" },
            { id: "b", text: "क् + ष्" },
            { id: "c", text: "ख् + श्" },
            { id: "d", text: "च् + छ्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'क्ष' संयुक्ताक्षर क् + ष् (+ अ) के संयोग से बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु कः वर्णः 'ह्रस्व-स्वरः' नास्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अ" },
            { id: "b", text: "इ" },
            { id: "c", text: "ऊ" },
            { id: "d", text: "ऋ" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "अ, इ, उ, ऋ, ऌ ह्रस्व स्वर (एकमात्रिक) हैं, जबकि 'ऊ' दीर्घ स्वर (द्विमात्रिक) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अन्तःस्थ' वर्णाः श्, ष्, स्, ह् इति कथ्यन्ते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। श्, ष्, स्, ह् 'ऊष्म' वर्ण कहलाते हैं; अन्तःस्थ वर्ण य्, र्, ल्, व् होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शुद्ध-वर्णविच्छेद-संयोजनयोः उदाहरणानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "ज्ञ = ज् + ञ् + अ" },
            { id: "b", text: "फलम् = फ् + अ + ल् + अ + म्" },
            { id: "c", text: "त्र = त् + र् + अ" },
            { id: "d", text: "कमलम् = क + म + ल + म्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), और (c) शुद्ध हैं; (d) में व्यञ्जनों का 'अ' स्वर और हलन्त् अलग नहीं किया गया है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
