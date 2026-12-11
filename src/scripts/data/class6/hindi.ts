import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS6_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "Malhar (मल्हार — NCERT Class 6) — कविताएँ, संस्मरण, कहानियाँ, दोहे, पद, यात्रा-वृतांत और व्याकरण-कौशल (13 अध्याय)।",
  books: [
    {
      title: "Class 6 Malhar — Complete Hindi Literature, Doha & Vyakaran Companion",
      author: "EduPulse Hindi Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Hindi",
      description:
        "Downloadable PDF companion summarizing poems, prose, Doha meanings, authors, and Hindi grammar across all 13 chapters of Class 6 Malhar.",
      fileName: "class6-malhar-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Chapters 1 to 7 (Malhar)",
          lines: [
            "1. Matribhumi (Poem - Sohanlal Dwivedi): Patriotic tribute to India's Himalayas, rivers, Buddha, Krishna, and Gandhi.",
            "2. Gol (Memoir - Major Dhyan Chand): Hockey wizard Dhyan Chand's autobiography on discipline, teamwork, and Olympic glory.",
            "3. Pahli Boond (Poem - Gopal Krishna Kaul): Celebration of monsoon's first raindrop reviving parched Earth.",
            "4. Haar Ki Jeet (Story - Sudarshan): Baba Bharti's kindness transforms dacoit Khadag Singh's heart.",
            "5. Rahim Ke Dohe (Couplets): Timeless wisdom on friendship, speaking gently, humility, and valuing small things.",
            "6. Meri Maa (Autobiography - Ram Prasad Bismil): Revolutionary Bismil's heartfelt tribute to his courageous mother.",
            "7. Jalate Chalo (Poem - Dwarka Prasad Maheshwari): Inspiring call to keep spreading lamps of knowledge and hope.",
          ],
        },
        {
          heading: "Part II: Chapters 8 to 13 (Malhar)",
          lines: [
            "8. Satriya Aur Bihu Nritya (Essay): Assam's classical Satriya dance (Sankardev) and folk Bihu festival dances.",
            "9. Maiya Main Nahin Makhan Khayo (Pad - Surdas): Playful childhood innocence of Krishna explaining to Yashoda.",
            "10. Pariksha (Story - Premchand): Sardar Sujan Singh chooses a new Diwan based on character and compassion, not degrees alone.",
            "11. Chetak Ki Virta (Poem - Shyam Narayan Pandey): Heroic poem praising Maharana Pratap's fearless horse Chetak.",
            "12. Hind Mahasagar Mein Chhota-Sa Hindustan (Travelogue - Ramdhari Singh Dinkar): Travelogue of Mauritius and Indian cultural roots abroad.",
            "13. Ped Ki Baat (Essay - Jagadish Chandra Bose): Scientific yet poetic essay revealing that plants feel, grow, and breathe like living beings.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 6 Hindi — Malhar Term I Assessment (Ch. 1 to 7)",
      description:
        "मातृभूमि, गोल, पहली बूँद, हार की जीत, रहीम के दोहे, मेरी माँ और जलाते चलो पर आधारित मूल्यांकन।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "मातृभूमि (कविता)",
        "गोल (संस्मरण)",
        "पहली बूँद (कविता)",
        "हार की जीत (कहानी)",
        "रहीम के दोहे (दोहा)",
        "मेरी माँ (आत्मकथा)",
        "जलाते चलो (कविता)",
      ],
    },
    {
      title: "Class 6 Hindi — Malhar Term II Assessment (Ch. 8 to 13)",
      description:
        "सत्रिया और बिहू नृत्य, मैया मैं नहिं माखन खायो, परीक्षा, चेतक की वीरता, हिंद महासागर में छोटा-सा हिंदुस्तान और पेड़ की बात पर परीक्षा।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "सत्रिया और बिहू नृत्य (निबंध)",
        "मैया मैं नहिं माखन खायो (पद)",
        "परीक्षा (कहानी)",
        "चेतक की वीरता (कविता)",
        "हिंद महासागर में छोटा-सा हिंदुस्तान (यात्रा वृतांत)",
        "पेड़ की बात",
      ],
    },
  ],
  chapters: [
    {
      title: "मातृभूमि (कविता)",
      description:
        "Chapter 1 – सोहनलाल द्विवेदी की देशभक्ति कविता; भारत की प्राकृतिक सुंदरता, महापुरुषों और संस्कृति का वंदन।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि</h2>
        <p><strong>"मातृभूमि"</strong> प्रसिद्ध राष्ट्रकवि <strong>सोहनलाल द्विवेदी</strong> की ओजस्वी कविता है। कवि भारत भूमि के हिमालय, गंगा-यमुना, अमराइयों, कोयल की कूक और यहाँ जन्मे रघुपति राम, कृष्ण, गौतम बुद्ध तथा महात्मा गांधी जैसे महापुरुषों का गौरवगान करते हैं।</p>

        <h2>2. भावार्थ एवं प्रमुख बिंब</h2>
        <table>
          <thead>
            <tr>
              <th>काव्यांश / प्रतीक</th>
              <th>कवि द्वारा वर्णित रूप</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>हिमालय</td>
              <td>ऊँचा खड़ा होकर आकाश चूमता हुआ मुकुट</td>
            </tr>
            <tr>
              <td>समुद्र (सिंधु)</td>
              <td>भारत के चरणों को निरंतर पखारता (धोता) हुआ</td>
            </tr>
            <tr>
              <td>गंगा, यमुना, सरस्वती</td>
              <td>पावन त्रिवेणी बनकर देश को सींचने वाली नदियाँ</td>
            </tr>
            <tr>
              <td>महापुरुष</td>
              <td>राम (मर्यादा), कृष्ण (गीता उपदेश), बुद्ध (करुणा), गांधी (सत्य व अहिंसा)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — आशय स्पष्टीकरण</span>
          <p><strong>प्रश्न:</strong> कविता में ‘जन्मभूमि’, ‘पुण्यभूमि’ और ‘युद्धभूमि’ किसे कहा गया है और क्यों?</p>
          <p><strong>उत्तर:</strong> भारत माता को ही जन्मभूमि, पावन संस्कार देने के कारण पुण्यभूमि, तथा अन्याय के विरुद्ध धर्म की रक्षा के कारण युद्धभूमि व बुद्धभूमि कहा गया है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — पर्यायवाची व शब्दार्थ</span>
          <p><strong>सिंधु</strong> = सागर/समुद्र | <strong>पग</strong> = चरण/पैर | <strong>शीश</strong> = सिर/मस्तक | <strong>अमराई</strong> = आमों का बाग।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — विशेषण व संज्ञा</span>
          <p>‘ऊँचा हिमालय’ में <strong>ऊँचा</strong> विशेषण और <strong>हिमालय</strong> व्यक्तिवाचक संज्ञा है।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">कवि का नाम याद रखें</span>
          <p>‘मातृभूमि’ कविता के रचयिता <strong>सोहनलाल द्विवेदी</strong> हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "‘मातृभूमि’ कविता के कवि कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सूरदास" },
            { id: "b", text: "सोहनलाल द्विवेदी" },
            { id: "c", text: "रहीम" },
            { id: "d", text: "प्रेमचंद" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘मातृभूमि’ कविता सोहनलाल द्विवेदी द्वारा रचित प्रसिद्ध देशभक्ति कविता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार समुद्र भारत माता के चरण पखारता है और हिमालय शीश पर मुकुट की तरह खड़ा है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘ऊँचा खड़ा हिमालय आकाश चूमता है, नीचे चरण तले नित सिंधु झूमता है’ पंक्तियाँ यही भाव व्यक्त करती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता में ‘अमराई’ शब्द का क्या अर्थ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बर्फ का पहाड़" },
            { id: "b", text: "आम का बाग" },
            { id: "c", text: "रेगिस्तान" },
            { id: "d", text: "नाव का चप्पू" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘अमराई’ का अर्थ आम के पेड़ों का बगीचा या कुंज होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘मातृभूमि’ कविता में भारत में जन्मे किन महापुरुषों का उल्लेख है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रघुपति श्रीराम" },
            { id: "b", text: "श्रीकृष्ण" },
            { id: "c", text: "गौतम बुद्ध" },
            { id: "d", text: "नेपोलियन" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कविता में श्रीराम, श्रीकृष्ण, गौतम बुद्ध आदि भारतीय महापुरुषों का वंदन किया गया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "गोल (संस्मरण)",
      description:
        "Chapter 2 – हॉकी के जादूगर मेजर ध्यानचंद के आत्मकथात्मक संस्मरण; खेल भावना, अनुशासन और देशप्रेम।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं लेखक</h2>
        <p><strong>"गोल"</strong> हॉकी के विश्वप्रसिद्ध जादूगर <strong>मेजर ध्यानचंद</strong> की आत्मकथा <em>‘गोल’</em> से लिया गया प्रेरक संस्मरण है। इसमें वे बताते हैं कि किस प्रकार कठिन अभ्यास, टीम-भावना और बिना स्वार्थ खेलकर उन्होंने ओलंपिक में भारत को स्वर्ण पदक दिलाए और विपक्षी खिलाड़ियों का भी दिल जीता।</p>

        <h2>2. मेजर ध्यानचंद से मिलने वाली सीखें</h2>
        <table>
          <thead>
            <tr>
              <th>जीवन प्रसंग</th>
              <th>खेल-कौशल व मूल्य</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>विरोधी खिलाड़ी से धक्का लगने पर बदला न लेकर गोल करना</td>
              <td>बदले की भावना से ऊपर उठकर खेल पर ध्यान और श्रेष्ठ प्रदर्शन से उत्तर देना</td>
            </tr>
            <tr>
              <td>साधारण पृष्ठभूमि से भारतीय सेना व ओलंपिक तक की यात्रा</td>
              <td>रात-दिन अभ्यास (चाँदनी रात में अभ्यास करने के कारण ‘चाँद’ नाम प्रसिद्ध हुआ!)</td>
            </tr>
            <tr>
              <td>टीम के साथ पास देकर खेलना</td>
              <td>व्यक्तिगत वाहवाही से बड़ा ‘टीम की जीत’ और देश का सम्मान</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — खेल भावना</span>
          <p><strong>प्रश्न:</strong> जब बर्लिन या मैच में किसी खिलाड़ी ने ध्यानचंद को धक्का मारा, तो उन्होंने कैसे बदला लिया?</p>
          <p><strong>उत्तर:</strong> उन्होंने झगड़ा नहीं किया, बल्कि खेल की कला से लगातार गोल दागकर अपनी टीम को जिताया—यही सच्चा और सभ्य प्रतिउत्तर था।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — शब्दार्थ एवं मुहावरे</span>
          <p><strong>नौसिखिया</strong> = जिसने अभी सीखना शुरू किया हो | <strong>दबदबा</strong> = प्रभाव/धाक | <strong>दाँत खट्टे करना</strong> = बुरी तरह हराना।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — राष्ट्रीय खेल दिवस</span>
          <p>मेजर ध्यानचंद के जन्मदिवस <strong>29 अगस्त</strong> को भारत में हर वर्ष <strong>राष्ट्रीय खेल दिवस</strong> के रूप में मनाया जाता है।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">महत्वपूर्ण तथ्य</span>
          <p>मेजर ध्यानचंद की आत्मकथा का नाम <strong>‘गोल’</strong> है और उन्हें <strong>‘हॉकी का जादूगर’</strong> कहा जाता है।</p>
        </div>
      `,
      questions: [
        {
          text: "‘गोल’ संस्मरण किस महान भारतीय हॉकी खिलाड़ी के जीवन से जुड़ा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मिल्खा सिंह" },
            { id: "b", text: "मेजर ध्यानचंद" },
            { id: "c", text: "कपिल देव" },
            { id: "d", text: "नीरज चोपड़ा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "मेजर ध्यानचंद को ‘हॉकी का जादूगर’ कहा जाता है और उनकी आत्मकथा का नाम ‘गोल’ है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मेजर ध्यानचंद के जन्मदिवस 29 अगस्त को भारत में ‘राष्ट्रीय खेल दिवस’ के रूप में मनाया जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "29 अगस्त को मेजर ध्यानचंद की स्मृति में राष्ट्रीय खेल दिवस मनाया जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘नौसिखिया’ शब्द का क्या अर्थ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बहुत अनुभवी गुरु" },
            { id: "b", text: "नया-नया सीखने वाला व्यक्ति" },
            { id: "c", text: "नाव चलाने वाला" },
            { id: "d", text: "निर्णायक (रेफरी)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "नौसिखिया वह व्यक्ति है जिसने कोई कला या खेल अभी नया-नया सीखना शुरू किया हो।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "एक श्रेष्ठ खिलाड़ी में कौन-से गुण होने चाहिए? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "नियमित अभ्यास और अनुशासन" },
            { id: "b", text: "टीम-भावना (मिलकर खेलना)" },
            { id: "c", text: "खेल नियमों का सम्मान" },
            { id: "d", text: "हारने पर मैदान में झगड़ा करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अनुशासन, टीम-भावना और खेल भावना सच्चे खिलाड़ी की पहचान हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "पहली बूँद (कविता)",
      description:
        "Chapter 3 – गोपालकृष्ण कौल की वर्षा-कविता; तपती धरती पर पहली बारिश की बूँद से नवजीवन का संचार।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि</h2>
        <p><strong>"पहली बूँद"</strong> कवि <strong>गोपालकृष्ण कौल</strong> द्वारा रचित सुंदर प्रकृति-कविता है। भीषण गर्मी से तपती, प्यासी धरती पर जब पावस (वर्षा ऋतु) की पहली बूँद गिरती है, तो अंकुर फूट पड़ते हैं, घास हरी हो उठती है, बादल नगाड़े बजाते हैं और समूची सृष्टि मुस्कुरा उठती है।</p>

        <h2>2. मानवीकरण अलंकार एवं प्रकृति-चित्रण</h2>
        <table>
          <thead>
            <tr>
              <th>प्रकृति का अंग</th>
              <th>कविता में मानवीय रूप / उपमा</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>आसमान</td>
              <td>बूँदों के बाणों से भरा नील नयन-सा</td>
            </tr>
            <tr>
              <td>बादल</td>
              <td>काली पुतली के समान गरजकर नगाड़े बजाते हुए</td>
            </tr>
            <tr>
              <td>वसुंधरा (धरती)</td>
              <td>रोमांचित होकर हरी दूर्वा की पुलक प्रकट करती हुई</td>
            </tr>
            <tr>
              <td>अंकुर</td>
              <td>मिट्टी से बाहर झाँककर वर्षा का स्वागत करते हुए</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — शीर्षक की सार्थकता</span>
          <p><strong>प्रश्न:</strong> वर्षा की ‘पहली बूँद’ को जीवन का अमृत क्यों माना गया है?</p>
          <p><strong>उत्तर:</strong> क्योंकि ग्रीष्म ऋतु की सूखी, प्यासी मिट्टी में छिपे बीजों को अंकुरित होने का पहला संकेत और नमी इसी पहली बूँद से मिलती है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — पर्यायवाची शब्द</span>
          <p><strong>मेघ / बादल:</strong> घन, जलद, नीरद | <strong>पृथ्वी:</strong> वसुंधरा, धरा, भू | <strong>पावस:</strong> वर्षा, बरसात।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — मानवीकरण अलंकार</span>
          <p>जब प्रकृति की जड़ वस्तुओं (जैसे धरती, बादल, अंकुर) को मानव की तरह मुस्कुराते या रोमांचित होते दिखाया जाए, तो वहाँ <strong>मानवीकरण अलंकार</strong> होता है।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">मुख्य शब्दार्थ</span>
          <p><strong>पावस</strong> = वर्षा ऋतु | <strong>वसुंधरा</strong> = धरती | <strong>अंकुर</strong> = बीज से निकला नया कोमल पौधा।</p>
        </div>
      `,
      questions: [
        {
          text: "‘पहली बूँद’ कविता किस ऋतु के आगमन का वर्णन करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शरद ऋतु" },
            { id: "b", text: "वर्षा (पावस) ऋतु" },
            { id: "c", text: "शीत ऋतु" },
            { id: "d", text: "हेमंत ऋतु" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "कविता ग्रीष्म के बाद वर्षा (पावस) ऋतु की पहली बूँद से धरती के खिल उठने का वर्णन करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘वसुंधरा’ और ‘धरा’ शब्द ‘धरती’ के पर्यायवाची हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "वसुंधरा, धरा, पृथ्वी और भूमि—ये सभी धरती के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "प्रकृति की वस्तुओं को मनुष्य की तरह कार्य या अनुभव करते दिखाना कौन-सा अलंकार कहलाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मानवीकरण अलंकार" },
            { id: "b", text: "अनुप्रास मात्र" },
            { id: "c", text: "पहेली" },
            { id: "d", text: "संधि" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "धरती का रोमांचित होना या बादलों का नगाड़े बजाना मानवीकरण अलंकार का सुंदर उदाहरण है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘बादल’ के सभी सही पर्यायवाची शब्द चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मेघ" },
            { id: "b", text: "जलद" },
            { id: "c", text: "नीरद" },
            { id: "d", text: "दिवाकर" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मेघ, जलद और नीरद बादल के पर्यायवाची हैं; दिवाकर सूर्य का पर्यायवाची है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "हार की जीत (कहानी)",
      description:
        "Chapter 4 – सुदर्शन की अमर कहानी; बाबा भारती की करुणा और परोपकार से डाकू खड्गसिंह का हृदय परिवर्तन।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं लेखक</h2>
        <p><strong>"हार की जीत"</strong> प्रसिद्ध कहानीकार <strong>सुदर्शन</strong> की हृदयस्पर्शी कहानी है। साधु बाबा भारती को अपना घोड़ा <strong>‘सुल्तान’</strong> प्राणों से भी प्यारा था। कुख्यात डाकू <strong>खड्गसिंह</strong> अपाहिज का वेश धरकर धोखे से सुल्तान को ले भागा—परंतु बाबा भारती के केवल एक निस्वार्थ वचन ने डाकू का पत्थर-सा दिल पिघला दिया!</p>

        <h2>2. कहानी के प्रमुख पात्र एवं मोड़</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">हृदय परिवर्तन करने वाला वचन</span>
          <p>जब खड्गसिंह घोड़ा लेकर भाग रहा था, बाबा भारती ने रोका और कहा—<em>"यह घोड़ा अब तुम्हारा है, बस एक प्रार्थना है: इस घटना को किसी के सामने प्रकट न करना, वरना लोग किसी दीन-दुखी और अपाहिज पर विश्वास करना छोड़ देंगे!"</em> यही निस्वार्थ करुणा खड्गसिंह की हार में बाबा भारती की सच्ची जीत बन गई; वह रातोंरात चुपचाप घोड़ा अस्तबल में वापस बाँध आया।</p>
        </div>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — शीर्षक का अर्थ</span>
          <p><strong>प्रश्न:</strong> इस कहानी का शीर्षक ‘हार की जीत’ क्यों रखा गया है?</p>
          <p><strong>उत्तर:</strong> घोड़ा छिन जाने पर बाहरी रूप से बाबा भारती ‘हार’ गए थे, परंतु अपनी उदारता और मानवता के बल पर उन्होंने डाकू के बुरे स्वभाव को जीत लिया—इसलिए यह हार की भी सच्ची जीत थी।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — मुहावरे</span>
          <p><strong>लट्टू होना</strong> (अत्यधिक मोहित होना) | <strong>मुँह मोड़ लेना</strong> (मदद न करना/उपेक्षा करना) | <strong>अधीर होना</strong> (बेचैन होना)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — विलोम शब्द</span>
          <p>हार &harr; जीत | विश्वास &harr; अविश्वास | प्रकट &harr; गुप्त | दयालु &harr; निर्दयी।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">पात्र व लेखक</span>
          <p>लेखक: <strong>सुदर्शन</strong> | साधु: <strong>बाबा भारती</strong> | घोड़ा: <strong>सुल्तान</strong> | डाकू: <strong>खड्गसिंह</strong>।</p>
        </div>
      `,
      questions: [
        {
          text: "‘हार की जीत’ कहानी में बाबा भारती के प्रिय घोड़े का नाम क्या था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चेतक" },
            { id: "b", text: "सुल्तान" },
            { id: "c", text: "बादल" },
            { id: "d", text: "पवन" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बाबा भारती के अत्यंत सुंदर और तेज घोड़े का नाम ‘सुल्तान’ था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बाबा भारती ने खड्गसिंह से प्रार्थना की कि वह इस धोखे की बात किसी को न बताए ताकि लोगों का दीन-दुखियों पर से विश्वास न उठे।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बाबा भारती को अपने घोड़े से भी ज्यादा इस बात की चिंता थी कि कहीं लोग किसी गरीब या अपाहिज की मदद करना न बंद कर दें।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हार की जीत’ कहानी के लेखक कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सुदर्शन" },
            { id: "b", text: "दिनकर" },
            { id: "c", text: "तुलसीदास" },
            { id: "d", text: "कबीर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘हार की जीत’ हिंदी के प्रसिद्ध कथाकार सुदर्शन की रचना है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कहानी से मिलने वाली मुख्य नैतिक शिक्षाएँ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्रेम, करुणा और उदारता से कठोर हृदय भी बदल सकता है" },
            { id: "b", text: "मनुष्य को हमेशा जरूरतमंदों पर विश्वास बनाए रखना चाहिए" },
            { id: "c", text: "क्रोध और हिंसा से ही न्याय होता है" },
            { id: "d", text: "निस्वार्थ भावना सबसे बड़ी शक्ति है" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बाबा भारती की निस्वार्थ करुणा ने खड्गसिंह जैसे डाकू का हृदय परिवर्तन कर दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "रहीम के दोहे (दोहा)",
      description:
        "Chapter 5 – कवि रहीम के नीतिपरक दोहे; सच्ची मित्रता, वाणी की मधुरता, परोपकार और छोटी-बड़ी हर वस्तु का महत्व।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि रहीम</h2>
        <p><strong>अब्दुर्रहीम खानखाना (‘रहीम’)</strong> मध्यकालीन भारत के श्रेष्ठ नीति-कवि थे। उनके दो पंक्तियों के छोटे-छोटे <strong>दोहों</strong> में जीवन के गहरे अनुभव छिपे हैं—सच्चा मित्र कौन है, अपनी पीड़ा क्यों संभालनी चाहिए, बड़ी वस्तु मिलने पर छोटी वस्तु को क्यों नहीं फेंकना चाहिए, और वृक्ष व सरोवर से परोपकार कैसे सीखें।</p>

        <h2>2. प्रमुख दोहों का सरल भावार्थ</h2>
        <table>
          <thead>
            <tr>
              <th>दोहा (प्रमुख भाव)</th>
              <th>जीवन शिक्षा</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><em>कहि रहीम संपति सगे... बिपति कसौटी जे कसे</em></td>
              <td>धन होने पर सब मित्र बनते हैं, पर <strong>सच्चा मित्र</strong> वही है जो मुसीबत (विपत्ति) में साथ दे।</td>
            </tr>
            <tr>
              <td><em>रहिमन देख बड़ेन को, लघु न दीजिए डारि</em></td>
              <td>बड़ी वस्तु पाकर छोटी को तुच्छ न समझें—जहाँ <strong>सुई</strong> काम आती है, वहाँ <strong>तलवार</strong> काम नहीं आती!</td>
            </tr>
            <tr>
              <td><em>तरुवर फल नहिं खात है, सरवर पियहिं न पान</em></td>
              <td>पेड़ अपने फल स्वयं नहीं खाते, सरोवर अपना जल स्वयं नहीं पीते—सज्जन <strong>परोपकार</strong> के लिए ही संपत्ति संचित करते हैं।</td>
            </tr>
            <tr>
              <td><em>रहिमन धागा प्रेम का, मत तोड़ो चटकाय</em></td>
              <td>प्रेम रूपी धागे को झटके से न तोड़ें; टूटकर जुड़ने पर भी उसमें <strong>गाँठ</strong> पड़ जाती है।</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — सुई और तलवार का उदाहरण</span>
          <p><strong>प्रश्न:</strong> रहीम ने सुई और तलवार के उदाहरण से क्या समझाया है?</p>
          <p><strong>उत्तर:</strong> संसार में हर छोटी-बड़ी वस्तु और व्यक्ति का अपना विशेष महत्व होता है। फटा कपड़ा सिलने के लिए सुई ही चाहिए, तलवार से सिलाई नहीं हो सकती; अतः किसी छोटे व्यक्ति या साधन की उपेक्षा नहीं करनी चाहिए।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — ब्रज/अवधी के शब्दों का मानक हिंदी रूप</span>
          <p><strong>संपति</strong> = संपत्ति | <strong>बिपति</strong> = विपत्ति | <strong>तरुवर</strong> = वृक्ष | <strong>सरवर</strong> = सरोवर/तालाब | <strong>लघु</strong> = छोटा।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — दृष्टांत अलंकार</span>
          <p>जब कवि अपनी बात सिद्ध करने के लिए कोई सुंदर उदाहरण (जैसे सुई-तलवार या पेड़-तालाब) देते हैं, तो वह पाठकों को तुरंत समझ आ जाती है।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">दोहा छंद याद रखें</span>
          <p>रहीम के दोहे मुख्य रूप से <strong>परोपकार, सच्ची मित्रता, विनम्रता और प्रेम बनाए रखने</strong> की शिक्षा देते हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "रहीम के अनुसार, सच्चे मित्र की पहचान कब होती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल दावत और उत्सव में" },
            { id: "b", text: "विपत्ति (संकट/कठिनाई) के समय" },
            { id: "c", text: "जब बहुत धन-संपत्ति हो" },
            { id: "d", text: "केवल खेल के मैदान में" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘बिपति कसौटी जे कसे, ते ही साँचे मीत’—अर्थात जो मुसीबत की कसौटी पर खरा उतरे, वही सच्चा मित्र है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘रहिमन देख बड़ेन को, लघु न दीजिए डारि’ में रहीम बताते हैं कि तलवार के मुकाबले सुई का भी अपना अनूठा महत्व है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जहाँ सुई काम आती है वहाँ तलवार कुछ नहीं कर सकती, अतः छोटी वस्तु या छोटे व्यक्ति का तिरस्कार नहीं करना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘तरुवर’ और ‘सरवर’ शब्दों के क्रमशः सही अर्थ क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पर्वत और नदी" },
            { id: "b", text: "पेड़ और तालाब (सरोवर)" },
            { id: "c", text: "फल और फूल" },
            { id: "d", text: "राजा और मंत्री" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "तरुवर का अर्थ वृक्ष (पेड़) और सरवर का अर्थ सरोवर (तालाब) होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "रहीम के दोहों में निहित सभी मुख्य शिक्षाएँ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्रेम के धागे को झटके से नहीं तोड़ना चाहिए" },
            { id: "b", text: "वृक्ष और सरोवर की तरह परोपकारी बनना चाहिए" },
            { id: "c", text: "छोटी वस्तु या सामान्य जन की उपेक्षा नहीं करनी चाहिए" },
            { id: "d", text: "अहंकार में आकर सबका अपमान करना चाहिए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "प्रेम-संबंध संजोना, परोपकार और हर व्यक्ति/वस्तु का सम्मान रहीम के दोहों की प्रमुख सीखें हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "मेरी माँ (आत्मकथा)",
      description:
        "Chapter 6 – अमर शहीद रामप्रसाद ‘बिस्मिल’ की आत्मकथा का मार्मिक अंश; माँ के त्याग, साहस और संस्कारों को श्रद्धांजलि।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं लेखक</h2>
        <p><strong>"मेरी माँ"</strong> महान स्वतंत्रता सेनानी <strong>पंडित रामप्रसाद ‘बिस्मिल’</strong> की आत्मकथा का अत्यंत भावुक अंश है, जिसे उन्होंने जेल की कोठरी से लिखा था। वे बताते हैं कि उनकी अशिक्षित लगने वाली माँ ने अपने दृढ़ संकल्प, साक्षर बनने के प्रयास, धार्मिक-नैतिक शिक्षा और अदम्य साहस से किस प्रकार उन्हें देशसेवा के मार्ग पर खड़ा किया।</p>

        <h2>2. माँ के गुण व जीवन-शिक्षा</h2>
        <table>
          <thead>
            <tr>
              <th>माँ का गुण</th>
              <th>पाठ में उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>स्वयं पढ़ना-लिखना सीखना</td>
              <td>विवाह के बाद कठिन परिश्रम से स्वयं हिंदी पढ़ना सीखा</td>
            </tr>
            <tr>
              <td>अनुशासन व संस्कार</td>
              <td>पुत्र को सत्य, स्वाभिमान और देशभक्ति की राह दिखाई</td>
            </tr>
            <tr>
              <td>अद्भुत धैर्य व त्याग</td>
              <td>पुत्र के बलिदान की घड़ी में भी टूटी नहीं, बल्कि हौसला बढ़ाया</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — कृतज्ञता का भाव</span>
          <p><strong>प्रश्न:</strong> बिस्मिल जी अपने जीवन की हर उन्नति का श्रेय अपनी माँ को क्यों देते हैं?</p>
          <p><strong>उत्तर:</strong> क्योंकि उनकी माँ ने आर्थिक संकट में भी उन्हें पढ़ाया, सही-गलत का विवेक दिया और मातृभूमि के लिए निडर रहने का साहस भरा।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — शब्द-निर्माण (प्रत्यय)</span>
          <p><strong>स्वतंत्र + ता = स्वतंत्रता</strong> | <strong>उदार + ता = उदारता</strong> | <strong>महान + ता = महानता</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — विलोम शब्द</span>
          <p>कृतज्ञ &harr; कृतघ्न | धैर्य &harr; अधीरता | उन्नति &harr; अवनति | स्वतंत्र &harr; परतंत्र।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">लेखक व विधा</span>
          <p>‘मेरी माँ’ <strong>आत्मकथा</strong> विधा का पाठ है और इसके लेखक <strong>रामप्रसाद ‘बिस्मिल’</strong> हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "‘मेरी माँ’ आत्मकथात्मक पाठ किस महान क्रांतिकारी देशभक्त द्वारा लिखा गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चंद्रशेखर आज़ाद" },
            { id: "b", text: "रामप्रसाद ‘बिस्मिल’" },
            { id: "c", text: "सुभाषचंद्र बोस" },
            { id: "d", text: "लाला लाजपत राय" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "शहीद रामप्रसाद ‘बिस्मिल’ ने अपनी आत्मकथा में अपनी माता के त्याग और प्रेरणा का मार्मिक वर्णन किया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बिस्मिल जी की माँ ने विवाह के बाद स्वयं परिश्रम करके हिंदी पढ़ना-लिखना सीखा था।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "ससुराल में रहकर बिस्मिल जी की माता ने घर के कामों के बीच सहेलियों से पढ़ना-लिखना सीखा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘कृतज्ञ’ शब्द का सही विलोम शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कृतघ्न" },
            { id: "b", text: "कृपालु" },
            { id: "c", text: "कर्तव्य" },
            { id: "d", text: "कृषि" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "उपकार मानने वाला ‘कृतज्ञ’ और उपकार न मानने वाला ‘कृतघ्न’ कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘-ता’ प्रत्यय जोड़कर बनी सभी सही भाववाचक संज्ञाएँ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "स्वतंत्रता" },
            { id: "b", text: "उदारता" },
            { id: "c", text: "महानता" },
            { id: "d", text: "माता-पिता" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "स्वतंत्रता, उदारता और महानता ‘-ता’ प्रत्यय जुड़कर बनी भाववाचक संज्ञाएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "जलाते चलो (कविता)",
      description:
        "Chapter 7 – द्वारिका प्रसाद माहेश्वरी की प्रेरक कविता; ज्ञान, आशा और प्रेम के दीप जलाकर अँधेरा मिटाने का संदेश।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि</h2>
        <p><strong>"जलाते चलो"</strong> कवि <strong>द्वारिका प्रसाद माहेश्वरी</strong> की अत्यंत आशावादी कविता है। भले ही राह में घोर अँधेरा, आँधी या तूफान हो, यदि हर व्यक्ति अपने भीतर ज्ञान, स्नेह और आशा का एक छोटा-सा दिया भी जलाए रखे, तो दुनिया का सारा अंधकार समाप्त हो सकता है।</p>

        <h2>2. प्रतीकात्मक अर्थ</h2>
        <table>
          <thead>
            <tr>
              <th>प्रतीक</th>
              <th>गूढ़ अर्थ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>दिया / स्नेह-दीप</td>
              <td>ज्ञान, आशा, प्रेम और सद्भाव</td>
            </tr>
            <tr>
              <td>अँधेरा / तिमिर</td>
              <td>अज्ञान, निराशा, आलस्य और भेदभाव</td>
            </tr>
            <tr>
              <td>आँधी-तूफान</td>
              <td>जीवन में आने वाली कठिन चुनौतियाँ</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — कविता का केंद्रीय संदेश</span>
          <p><strong>प्रश्न:</strong> कवि ने ‘एक दिया जलाने’ पर इतना बल क्यों दिया है?</p>
          <p><strong>उत्तर:</strong> अँधेरे को कोसने के बजाय एक छोटा दीपक जलाना कहीं बेहतर है—एक दीप से अनेक दीप जल सकते हैं और आशा का प्रकाश फैलता है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — पर्यायवाची</span>
          <p><strong>अँधेरा:</strong> तम, तिमिर, अंधकार | <strong>दीपक:</strong> दीप, प्रदीप, चिराग | <strong>ज्योति:</strong> उजाला, प्रकाश।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — श्लेष/अनेकार्थी शब्द ‘स्नेह’</span>
          <p><strong>स्नेह</strong> के दो अर्थ हैं: (1) <em>प्रेम</em> और (2) <em>तेल/घी</em> जो दीये को जलाए रखता है!</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>कवि: <strong>द्वारिका प्रसाद माहेश्वरी</strong> | ‘स्नेह’ = प्रेम तथा दीये का तेल।</p>
        </div>
      `,
      questions: [
        {
          text: "‘जलाते चलो’ कविता के रचयिता कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "द्वारिका प्रसाद माहेश्वरी" },
            { id: "b", text: "हरिवंशराय बच्चन" },
            { id: "c", text: "महादेवी वर्मा" },
            { id: "d", text: "कबीरदास" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘जलाते चलो’ द्वारिका प्रसाद माहेश्वरी की प्रसिद्ध प्रेरक कविता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता में ‘दिया’ ज्ञान, प्रेम और आशा का प्रतीक है तथा ‘अँधेरा’ अज्ञान व निराशा का।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "अँधेरा अज्ञान/निराशा को दर्शाता है, जिसे ज्ञान और प्रेम के दीप से दूर किया जा सकता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘तिमिर’ शब्द का सही पर्यायवाची कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उजाला" },
            { id: "b", text: "अंधकार" },
            { id: "c", text: "सूर्य" },
            { id: "d", text: "चमक" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "तिमिर और तम दोनों ‘अंधकार’ (अँधेरे) के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘स्नेह’ शब्द के दोनों सही अर्थ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्रेम / प्यार" },
            { id: "b", text: "तेल / चिकनाई (दीये के लिए)" },
            { id: "c", text: "क्रोध" },
            { id: "d", text: "काँटा" },
          ],
          correctAnswers: ["a", "b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "‘स्नेह’ अनेकार्थी शब्द है जिसका अर्थ प्रेम भी है और दीये में जलने वाला तेल भी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "सत्रिया और बिहू नृत्य (निबंध)",
      description:
        "Chapter 8 – असम की प्रसिद्ध नृत्य परंपराएँ: श्रीमंत शंकरदेव का शास्त्रीय ‘सत्रिया’ नृत्य और वसंत व फसल का लोकनृत्य ‘बिहू’।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं सांस्कृतिक महत्व</h2>
        <p>भारत के पूर्वोत्तर राज्य <strong>असम</strong> की संस्कृति अत्यंत समृद्ध है। यह निबंध असम के दो प्रसिद्ध नृत्य रूपों से परिचय कराता है—भारत के प्रमुख शास्त्रीय नृत्यों में शामिल <strong>सत्रिया नृत्य</strong> और फसल व प्रकृति से जुड़ा लोकनृत्य <strong>बिहू</strong>।</p>

        <h2>2. सत्रिया बनाम बिहू नृत्य</h2>
        <table>
          <thead>
            <tr>
              <th>बिंदु</th>
              <th>सत्रिया नृत्य</th>
              <th>बिहू नृत्य</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>प्रकार</td>
              <td>भारत का मान्यता-प्राप्त <strong>शास्त्रीय नृत्य</strong></td>
              <td>हर्षोल्लास से भरा <strong>लोकनृत्य</strong></td>
            </tr>
            <tr>
              <td>उद्गम / अवसर</td>
              <td>15वीं सदी में संत <strong>श्रीमंत शंकरदेव</strong> द्वारा ‘सत्र’ (वैष्णव मठों) में आरंभ</td>
              <td>बिहू पर्व (विशेषकर रोंगाली/बोहाग बिहू — असमिया नववर्ष) पर</td>
            </tr>
            <tr>
              <td>प्रमुख वाद्य</td>
              <td>खोल (मृदंग), ताल (मंजीरा), बाँसुरी</td>
              <td>ढोल, पेपा (भैंस के सींग का बाजा), गोगोना (बाँस का वाद्य)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — शास्त्रीय और लोकनृत्य में अंतर</span>
          <p><strong>उत्तर:</strong> शास्त्रीय नृत्य के नियम, मुद्राएँ, ताल और शास्त्र-आधारित प्रशिक्षण निश्चित होते हैं (जैसे सत्रिया, भरतनाट्यम, कथक); जबकि लोकनृत्य सामान्य जनजीवन, ऋतुओं और फसल के उत्सवों की सहज अभिव्यक्ति है (जैसे बिहू, भांगड़ा, गरबा)।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — श्रीमंत शंकरदेव का योगदान</span>
          <p>भक्ति आंदोलन के महान संत श्रीमंत शंकरदेव ने ‘सत्र’ मठों की स्थापना की तथा ‘अंकिया नाट’ व ‘बरगीत’ के साथ सत्रिया नृत्य को विकसित किया।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — तीन बिहू पर्व</span>
          <p>असम में वर्ष में तीन बिहू मनाए जाते हैं: <strong>बोहाग (रोंगाली) बिहू</strong> (अप्रैल, नववर्ष), <strong>काति (कोंगाली) बिहू</strong> (अक्टूबर), और <strong>माघ (भोगाली) बिहू</strong> (जनवरी, फसल कटाई)।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">राज्य व नृत्य-प्रवर्तक</span>
          <p><strong>सत्रिया</strong> और <strong>बिहू</strong> दोनों <strong>असम</strong> से हैं; सत्रिया के प्रवर्तक <strong>श्रीमंत शंकरदेव</strong> हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "‘सत्रिया’ और ‘बिहू’ भारत के किस राज्य की प्रमुख नृत्य परंपराएँ हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केरल" },
            { id: "b", text: "असम" },
            { id: "c", text: "राजस्थान" },
            { id: "d", text: "पंजाब" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्रिया (शास्त्रीय नृत्य) और बिहू (लोकनृत्य) दोनों असम राज्य की गौरवशाली परंपराएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सत्रिया नृत्य का आरंभ वैष्णव संत श्रीमंत शंकरदेव ने ‘सत्रों’ में किया था।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "15वीं शताब्दी में श्रीमंत शंकरदेव ने भक्ति प्रचार व नाट्य परंपरा के लिए असम के सत्रों में सत्रिया नृत्य की नींव रखी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बिहू नृत्य में बजाया जाने वाला पारंपरिक वाद्य ‘पेपा’ किससे बनाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पीतल की प्लेट से" },
            { id: "b", text: "भैंस के सींग से" },
            { id: "c", text: "काँच की बोतल से" },
            { id: "d", text: "लोहे की छड़ से" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "पेपा असम का पारंपरिक सुषिर वाद्य है जो भैंस के सींग से बनाया जाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "निम्नलिखित में से भारत के शास्त्रीय नृत्य रूप चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सत्रिया" },
            { id: "b", text: "भरतनाट्यम" },
            { id: "c", text: "कथक" },
            { id: "d", text: "क्रिकेट" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सत्रिया, भरतनाट्यम और कथक भारत के शास्त्रीय नृत्य हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "मैया मैं नहिं माखन खायो (पद)",
      description:
        "Chapter 9 – महाकवि सूरदास का वात्सल्य रस से भरा कृष्ण-यशोदा पद; बालसुलभ चंचलता और भोलापन।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि सूरदास</h2>
        <p><strong>"मैया मैं नहिं माखन खायो"</strong> भक्ति काल के शिरोमणि कवि <strong>सूरदास</strong> का सुप्रसिद्ध पद है। जब माँ यशोदा बालक श्रीकृष्ण को माखन चोरी करते पकड़ती हैं (मुख पर माखन लगा होने के बावजूद!), तब नटखट कृष्ण बड़े भोले-भाले तर्क देकर स्वयं को निर्दोष सिद्ध करने की कोशिश करते हैं।</p>

        <h2>2. बालकृष्ण के मज़ेदार तर्क</h2>
        <table>
          <thead>
            <tr>
              <th>कृष्ण की दलील</th>
              <th>भावार्थ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><em>"भोर भये ग्वालन संग..."</em></td>
              <td>मैं तो सुबह से ग्वालों के साथ गाय चराने मधुबन गया था, घर कब आया?</td>
            </tr>
            <tr>
              <td><em>"मैं बालक बहिंयन को छोटो..."</em></td>
              <td>मेरी बाँहें बहुत छोटी हैं—मैं ऊँची छींकी तक हाथ कैसे पहुँचा सकता हूँ?</td>
            </tr>
            <tr>
              <td><em>"ग्वाल-बाल सब बैर परे हैं..."</em></td>
              <td>मेरे शरारती सखाओं ने ही जबरदस्ती मेरे मुँह पर माखन लपेट दिया है!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — वात्सल्य रस</span>
          <p><strong>प्रश्न:</strong> सूरदास के पदों में किस रस की प्रधानता है और माँ यशोदा की क्या प्रतिक्रिया होती है?</p>
          <p><strong>उत्तर:</strong> इनमें <strong>वात्सल्य रस</strong> (माता-पिता का संतान के प्रति प्रेम) की प्रधानता है। कृष्ण की भोली बातें सुनकर माँ यशोदा का गुस्सा पिघल जाता है और वे मुस्कुराकर उन्हें गले लगा लेती हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — ब्रजभाषा से खड़ी बोली हिंदी</span>
          <p><strong>मैया</strong> = माता | <strong>नहिं</strong> = नहीं | <strong>माखन</strong> = मक्खन | <strong>खायो</strong> = खाया | <strong>बहिंयन</strong> = बाँहें | <strong>छींको</strong> = छींका (दूध-दही टाँगने की रस्सी)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — तुकांत शब्द</span>
          <p>खायो &ndash; पठायो &ndash; लपटायो &ndash; मुस्कायो।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">भाषा व कवि</span>
          <p>इस पद की भाषा <strong>ब्रजभाषा</strong> है और इसके कवि <strong>सूरदास</strong> हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "‘मैया मैं नहिं माखन खायो’ पद किस कवि की रचना है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कबीर" },
            { id: "b", text: "सूरदास" },
            { id: "c", text: "रैदास" },
            { id: "d", text: "मीराबाई" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "यह प्रसिद्ध बाल-लीला पद महाकवि सूरदास द्वारा ब्रजभाषा में रचा गया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बालकृष्ण ने माँ यशोदा से कहा कि उनकी बाँहें छोटी हैं इसलिए वे ऊँचे छींके तक नहीं पहुँच सकते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "कृष्ण अपनी छोटी बाँहों का हवाला देकर खुद को निर्दोष दिखाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सूरदास के इस पद में मुख्य रूप से किस रस की अभिव्यक्ति हुई है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वीर रस" },
            { id: "b", text: "वात्सल्य रस" },
            { id: "c", text: "भयानक रस" },
            { id: "d", text: "रौद्र रस" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "माँ यशोदा और बालक कृष्ण के मधुर स्नेह में वात्सल्य रस समाहित है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "ब्रजभाषा शब्दों के सही खड़ी बोली हिंदी अर्थ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मैया = माता" },
            { id: "b", text: "माखन = मक्खन" },
            { id: "c", text: "बहिंयन = बाँहें" },
            { id: "d", text: "भोर = रात" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मैया (माता), माखन (मक्खन), और बहिंयन (बाँहें) सही हैं; ‘भोर’ का अर्थ सुबह (प्रातःकाल) होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "परीक्षा (कहानी)",
      description:
        "Chapter 10 – मुंशी प्रेमचंद की प्रसिद्ध कहानी; दीवान पद के लिए दया, उदारता और सेवाभाव की असली परीक्षा।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं लेखक</h2>
        <p><strong>"परीक्षा"</strong> कथासम्राट <strong>मुंशी प्रेमचंद</strong> की प्रसिद्ध कहानी है। देवगढ़ रियासत के अनुभवी दीवान <strong>सरदार सुजान सिंह</strong> जब वृद्ध होकर पद छोड़ते हैं, तो राजा उनसे योग्य नया दीवान चुनने को कहते हैं। सुजान सिंह बिना किसी लिखित परीक्षा के अनोखे ढंग से उम्मीदवारों के चरित्र, सहानुभूति और कर्तव्यनिष्ठा की परीक्षा लेते हैं!</p>

        <h2>2. असली परीक्षा का रहस्य</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">किसान के रूप में सरदार सुजान सिंह</span>
          <p>रियासत में देश-भर से पढ़े-लिखे, होशियार उम्मीदवार आए—कोई हॉकी खेलता, कोई दिखावटी सज्जनता जताता। एक दिन एक गरीब बूढ़े किसान की अनाज भरी गाड़ी कीचड़ भरे नाले में फँस गई। कई खिलाड़ी खिलाड़ी-वेश में पास से गुजर गए, पर <strong>पंडित जानकीनाथ</strong> (जिनके पैर में खेल के दौरान चोट भी लगी थी!) ने स्वयं कीचड़ में उतरकर, अपनी चोट की परवाह न करते हुए गाड़ी बाहर निकालने में मदद की।</p>
        </div>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — दीवान पद की योग्यता</span>
          <p><strong>प्रश्न:</strong> सुजान सिंह ने पंडित जानकीनाथ को ही दीवान क्यों चुना?</p>
          <p><strong>उत्तर:</strong> क्योंकि जानकीनाथ में केवल किताबी योग्यता ही नहीं, बल्कि <strong>आत्मबल, साहस, उदारता और गरीबों की निस्वार्थ सेवा करने का गुण</strong> भी था—जो एक शासक/प्रशासक के लिए सबसे आवश्यक है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — पात्र सूची</span>
          <p><strong>सरदार सुजान सिंह</strong> (पुराने दीवान) | <strong>पंडित जानकीनाथ</strong> (नए चुने गए दीवान) | <strong>देवगढ़</strong> (रियासत)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — मुहावरा व शब्दार्थ</span>
          <p><strong>आड़े आना</strong> = सहायता करना | <strong>प्रार्थना-पत्र</strong> = आवेदन पत्र | <strong>ईर्ष्या</strong> = जलन।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>मनुष्य की असली पहचान बड़े-बड़े भाषणों से नहीं, बल्कि बिना स्वार्थ किए गए <strong>संकट-समय के कर्म</strong> से होती है।</p>
        </div>
      `,
      questions: [
        {
          text: "‘परीक्षा’ कहानी के लेखक कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मुंशी प्रेमचंद" },
            { id: "b", text: "सुदर्शन" },
            { id: "c", text: "जयशंकर प्रसाद" },
            { id: "d", text: "महावीर प्रसाद द्विवेदी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘परीक्षा’ मुंशी प्रेमचंद की प्रसिद्ध नैतिक एवं सामाजिक कहानी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पंडित जानकीनाथ को दीवान इसलिए चुना गया क्योंकि उन्होंने चोट लगने के बावजूद बूढ़े किसान की कीचड़ में फँसी गाड़ी निकाली।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "किसान के वेश में स्वयं सुजान सिंह परीक्षा ले रहे थे और जानकीनाथ की निस्वार्थ सेवा से प्रभावित हुए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "देवगढ़ रियासत के पुराने दीवान कौन थे जिन्होंने नए दीवान की परीक्षा ली?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सरदार सुजान सिंह" },
            { id: "b", text: "राजा विक्रमादित्य" },
            { id: "c", text: "खड्गसिंह" },
            { id: "d", text: "बाबा भारती" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सरदार सुजान सिंह देवगढ़ के अनुभवी और दूरदर्शी दीवान थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सुजान सिंह के अनुसार एक अच्छे दीवान में कौन-से गुण होने चाहिए?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "साहस और आत्मबल" },
            { id: "b", text: "दूसरों के दुःख में सहानुभूति व सेवाभाव" },
            { id: "c", text: "ईमानदारी और उदारता" },
            { id: "d", text: "केवल बनावटी दिखावा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "साहस, सहानुभूति और ईमानदारी ही सच्चे नेतृत्व की कसौटी हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "चेतक की वीरता (कविता)",
      description:
        "Chapter 11 – श्यामनारायण पांडेय की वीर-रस कविता; हल्दीघाटी युद्ध में महाराणा प्रताप के स्वामिभक्त घोड़े चेतक का अद्वितीय पराक्रम।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं कवि</h2>
        <p><strong>"चेतक की वीरता"</strong> वीर रस के प्रसिद्ध कवि <strong>श्यामनारायण पांडेय</strong> के महाकाव्य <em>‘हल्दीघाटी’</em> का अत्यंत ओजस्वी अंश है। इसमें महाराणा प्रताप के अद्भुत, स्वामीभक्त घोड़े <strong>चेतक</strong> की बिजली-सी फुर्ती, निडरता और युद्धभूमि में अद्वितीय शौर्य का सजीव चित्रण है।</p>

        <h2>2. वीर रस एवं अतिशयोक्ति / उपमा अलंकार</h2>
        <table>
          <thead>
            <tr>
              <th>काव्य पंक्ति का आशय</th>
              <th>काव्य-सौंदर्य (अलंकार/भाव)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><em>"रण बीच चौकड़ी भर-भर कर चेतक बन गया निराला था"</em></td>
              <td>वीर रस व गति का सजीव चित्रण</td>
            </tr>
            <tr>
              <td><em>"गिरता न कभी चेतक तन पर राणा प्रताप का कोड़ा था"</em></td>
              <td>चेतक इतना समझदार था कि इशारा मिलते ही उड़ चलता—कोड़े की जरूरत ही न थी!</td>
            </tr>
            <tr>
              <td><em>"जो तनिक हवा से बाग हिली, लेकर सवार उड़ जाता था"</em></td>
              <td>चेतक की अद्भुत गति (अतिशयोक्ति व उपमा सौंदर्य)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — स्वामीभक्ति का महत्व</span>
          <p><strong>प्रश्न:</strong> चेतक ने युद्ध में अपनी स्वामीभक्ति कैसे सिद्ध की?</p>
          <p><strong>उत्तर:</strong> चेतक बिना कोड़े के ही महाराणा प्रताप के मन की गति समझकर शत्रु दल के बीच बिजली की तरह दौड़ता था और घायल होने पर भी विशाल नाला पार कर अपने स्वामी को सुरक्षित स्थान पर ले गया।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — घोड़े के पर्यायवाची व शब्दार्थ</span>
          <p><strong>घोड़ा:</strong> अश्व, हय, घोटक, तुरंग | <strong>रण</strong> = युद्ध | <strong>तुरंत / सरपट</strong> = बहुत तेज़ | <strong>बाग</strong> = लगाम।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — मुहावरा: ‘दाँतों तले उँगली दबाना’</span>
          <p><strong>अर्थ:</strong> आश्चर्यचकित रह जाना (चेतक के अद्भुत पराक्रम को देखकर शत्रु सेना दंग रह गई)।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">मुख्य बिंदु</span>
          <p>कवि: <strong>श्यामनारायण पांडेय</strong> | रस: <strong>वीर रस</strong> | युद्ध: <strong>हल्दीघाटी</strong> | राजा: <strong>महाराणा प्रताप</strong>।</p>
        </div>
      `,
      questions: [
        {
          text: "‘चेतक की वीरता’ कविता के कवि कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "श्यामनारायण पांडेय" },
            { id: "b", text: "सोहनलाल द्विवेदी" },
            { id: "c", text: "सूरदास" },
            { id: "d", text: "रहीम" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘चेतक की वीरता’ श्यामनारायण पांडेय की वीर रस कविता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार राणा प्रताप को चेतक पर कभी कोड़ा नहीं बरसाना पड़ता था क्योंकि वह केवल लगाम हिलते ही वेग से दौड़ पड़ता था।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘गिरता न कभी चेतक तन पर राणा प्रताप का कोड़ा था’ पंक्ति यही दर्शाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘चेतक की वीरता’ कविता में किस रस की प्रधानता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हास्य रस" },
            { id: "b", text: "वीर रस" },
            { id: "c", text: "करुण रस" },
            { id: "d", text: "शांत रस" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "युद्ध के पराक्रम, शौर्य और उत्साह के वर्णन में वीर रस होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘घोड़ा’ के सभी सही पर्यायवाची शब्द चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अश्व" },
            { id: "b", text: "तुरंग" },
            { id: "c", text: "घोटक" },
            { id: "d", text: "गज" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अश्व, तुरंग और घोटक घोड़े के पर्यायवाची हैं; ‘गज’ हाथी का पर्यायवाची है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "हिंद महासागर में छोटा-सा हिंदुस्तान (यात्रा वृतांत)",
      description:
        "Chapter 12 – रामधारी सिंह ‘दिनकर’ का मॉरीशस यात्रा-वृतांत; प्रवासी भारतीयों का भाषा, संस्कृति व परिश्रम से जुड़ाव।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं लेखक</h2>
        <p><strong>"हिंद महासागर में छोटा-सा हिंदुस्तान"</strong> राष्ट्रकवि <strong>रामधारी सिंह ‘दिनकर’</strong> द्वारा लिखा गया सुंदर <strong>यात्रा-वृतांत</strong> है। इसमें लेखक हिंद महासागर में स्थित द्वीप-देश <strong>मॉरीशस</strong> की अपनी यात्रा का वर्णन करते हैं—जहाँ सदियों पहले भारत से गए प्रवासी मजदूरों के वंशजों ने अपनी मेहनत से द्वीप को सँवारा और आज भी रामायण, तुलसीदास, हिंदी भाषा व भारतीय त्योहारों को जीवित रखा है!</p>

        <h2>2. मॉरीशस की सांस्कृतिक झलक</h2>
        <table>
          <thead>
            <tr>
              <th>पहलू</th>
              <th>मॉरीशस में भारतीय विरासत</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>भौगोलिक स्थिति</td>
              <td>हिंद महासागर में मेडागास्कर के पूर्व में स्थित सुंदर द्वीप</td>
            </tr>
            <tr>
              <td>भाषा व संस्कृति</td>
              <td>भोजपुरी, हिंदी, क्रियोल, फ्रेंच व अंग्रेज़ी; ‘पारी तालाब’ (गंगा तालाब) और शिवालय</td>
            </tr>
            <tr>
              <td>रामायण से प्रेम</td>
              <td>गाँव-गाँव में तुलसीकृत <em>रामचरितमानस</em> का पाठ और चौपाइयाँ</td>
            </tr>
            <tr>
              <td>परिश्रम का गौरव</td>
              <td>गन्ने के खेतों में पसीना बहाकर भारतीय पूर्वजों ने देश को समृद्ध बनाया</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — शीर्षक का आशय</span>
          <p><strong>प्रश्न:</strong> दिनकर जी ने मॉरीशस को ‘हिंद महासागर में छोटा-सा हिंदुस्तान’ क्यों कहा है?</p>
          <p><strong>उत्तर:</strong> क्योंकि भारत से हजारों मील दूर हिंद महासागर के बीच स्थित होने के बावजूद मॉरीशस के लोगों के रहन-सहन, भाषा (हिंदी-भोजपुरी), गीतों, मंदिरों और संस्कारों में जीवंत भारत की झलक दिखाई देती है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — शब्दार्थ व विलोम</span>
          <p><strong>प्रवासी</strong> (अपने देश से बाहर दूसरे देश में बसा व्यक्ति) | <strong>अतिथि</strong> (मेहमान) | <strong>समृद्ध</strong> (संपन्न) &harr; निर्धन।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — यात्रा-वृतांत की विशेषता</span>
          <p>यात्रा-वृतांत में लेखक किसी स्थान के भूगोल, लोगों, संस्कृति और अपने प्रत्यक्ष अनुभवों को रोचक शैली में प्रस्तुत करता है।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>यह यात्रा-वृतांत <strong>मॉरीशस</strong> देश पर आधारित है और इसके लेखक <strong>रामधारी सिंह ‘दिनकर’</strong> हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "दिनकर जी ने किस द्वीप-देश को ‘हिंद महासागर में छोटा-सा हिंदुस्तान’ कहा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जापान" },
            { id: "b", text: "मॉरीशस" },
            { id: "c", text: "ऑस्ट्रेलिया" },
            { id: "d", text: "आइसलैंड" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "मॉरीशस में बसे भारतीय मूल के लोगों ने हिंदी, भोजपुरी, रामचरितमानस और भारतीय संस्कृति को संजोए रखा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मॉरीशस में रहने वाले भारतीय मूल के लोगों ने कठिन परिश्रम और अपनी सांस्कृतिक जड़ों के प्रति प्रेम से देश को सँवारा।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गिरमिटिया मजदूरों के रूप में गए पूर्वजों ने कड़ी मेहनत से मॉरीशस को विकसित किया और संस्कृति बचाए रखी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हिंद महासागर में छोटा-सा हिंदुस्तान’ पाठ साहित्य की किस विधा में लिखा गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यात्रा-वृतांत" },
            { id: "b", text: "एकांकी" },
            { id: "c", text: "दोहा" },
            { id: "d", text: "कहानी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "इसमें लेखक ने अपनी मॉरीशस यात्रा के प्रत्यक्ष अनुभवों का वर्णन किया है, अतः यह यात्रा-वृतांत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मॉरीशस में भारतीय संस्कृति से जुड़े कौन-से तत्व पाठ में वर्णित हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हिंदी और भोजपुरी भाषा का प्रयोग" },
            { id: "b", text: "तुलसीदास कृत रामचरितमानस का पाठ" },
            { id: "c", text: "भारतीय पर्व, गीत व संस्कार" },
            { id: "d", text: "बर्फीले इग्लू के घर" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मॉरीशस में हिंदी-भोजपुरी, रामायण पाठ और भारतीय पर्व आज भी जीवंत हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "पेड़ की बात",
      description:
        "Chapter 13 – महान वैज्ञानिक जगदीशचंद्र बसु का वैज्ञानिक निबंध; पेड़-पौधों में जीवन, संवेदनशीलता और मनुष्य से समानता।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं लेखक</h2>
        <p><strong>"पेड़ की बात"</strong> भारत के महान वैज्ञानिक <strong>आचार्य जगदीशचंद्र बसु</strong> द्वारा रचित रोचक एवं विज्ञान-आधारित निबंध है। उन्होंने विश्व को प्रयोगों (क्रेस्कोग्राफ यंत्र) द्वारा सिद्ध कर दिखाया कि <strong>पेड़-पौधों में भी प्राण हैं</strong>—वे भोजन बनाते हैं, साँस लेते हैं, सूर्य के प्रकाश की ओर बढ़ते हैं और सुख-दुःख जैसी संवेदनाओं पर प्रतिक्रिया करते हैं!</p>

        <h2>2. पौधों के जीवन की अनोखी बातें</h2>
        <table>
          <thead>
            <tr>
              <th>जीवन क्रिया</th>
              <th>पेड़-पौधे यह कैसे करते हैं?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>भोजन बनाना (प्रकाश संश्लेषण)</td>
              <td>हरी पत्तियाँ सूर्य की धूप, हवा की कार्बन डाइऑक्साइड और जड़ों के पानी से स्वयं भोजन बनाती हैं</td>
            </tr>
            <tr>
              <td>जड़ों का काम</td>
              <td>ज़मीन के अंदर अंधेरे में भी पानी और खनिज लवण ढूँढकर तने तक पहुँचाना</td>
            </tr>
            <tr>
              <td>सूर्य की ओर झुकाव</td>
              <td>अँधेरे कमरे में भी पौधे खिड़की के उजाले की तरफ बढ़कर प्रकाश खोज लेते हैं</td>
            </tr>
            <tr>
              <td>बीज के भीतर जीवन</td>
              <td>सूखे बीज में भी भावी विशाल वृक्ष की ‘जीवन शक्ति’ सोई रहती है; पानी-धूप पाकर अंकुर फूटता है</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल अभ्यास प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 1 — वैज्ञानिक योगदान</span>
          <p><strong>प्रश्न:</strong> आचार्य जगदीशचंद्र बसु ने पेड़-पौधों के विषय में कौन-सी महान खोज की?</p>
          <p><strong>उत्तर:</strong> उन्होंने अत्यंत संवेदनशील यंत्र (क्रेस्कोग्राफ) बनाकर सिद्ध किया कि पौधे भी जीवित हैं—उनमें वृद्धि, थकान और उद्दीपन के प्रति संवेदनशीलता होती है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">हल उदाहरण 2 — बीज की यात्रा</span>
          <p>जैसे किसी मुर्गी के अंडे के भीतर भावी चूजा छिपा रहता है, वैसे ही छोटे-से बीज के भीतर विशाल पेड़ बनने की क्षमता छिपी होती है।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल उदाहरण 3 — पर्यायवाची शब्द</span>
          <p><strong>पेड़ / वृक्ष:</strong> तरु, विटप, पादप | <strong>सूर्य:</strong> रवि, दिनकर | <strong>हवा:</strong> पवन, वायु, समीर।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>‘पेड़ की बात’ के लेखक <strong>जगदीशचंद्र बसु</strong> हैं, जिन्होंने पौधों में जीवन और संवेदनशीलता को विज्ञान द्वारा सिद्ध किया।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Malhar Class 6 — लेखक, कवि व विधा त्वरित सूची",
          description: "सभी 13 पाठों के लेखक/कवि एवं विधा की परीक्षा पुनरावृत्ति सूची।",
          htmlContent: `
            <h2>मल्हार कक्षा 6 — पाठ व रचनाकार सूची</h2>
            <ul>
              <li>मातृभूमि (कविता) — सोहनलाल द्विवेदी</li>
              <li>गोल (संस्मरण) — मेजर ध्यानचंद</li>
              <li>पहली बूँद (कविता) — गोपालकृष्ण कौल</li>
              <li>हार की जीत (कहानी) — सुदर्शन</li>
              <li>रहीम के दोहे — रहीम</li>
              <li>मेरी माँ (आत्मकथा) — रामप्रसाद ‘बिस्मिल’</li>
              <li>जलाते चलो (कविता) — द्वारिका प्रसाद माहेश्वरी</li>
              <li>मैया मैं नहिं माखन खायो (पद) — सूरदास</li>
              <li>परीक्षा (कहानी) — मुंशी प्रेमचंद</li>
              <li>चेतक की वीरता (कविता) — श्यामनारायण पांडेय</li>
              <li>हिंद महासागर में छोटा-सा हिंदुस्तान — रामधारी सिंह ‘दिनकर’</li>
              <li>पेड़ की बात — जगदीशचंद्र बसु</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "‘पेड़ की बात’ पाठ के लेखक कौन हैं जिन्होंने पौधों में जीवन और संवेदनशीलता सिद्ध की?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सी. वी. रमन" },
            { id: "b", text: "जगदीशचंद्र बसु" },
            { id: "c", text: "होमी भाभा" },
            { id: "d", text: "ए. पी. जे. अब्दुल कलाम" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "महान भारतीय वैज्ञानिक आचार्य जगदीशचंद्र बसु ने सिद्ध किया कि पौधों में भी प्राण और संवेदनशीलता होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पेड़-पौधों की हरी पत्तियाँ सूर्य के प्रकाश की सहायता से स्वयं भोजन बनाती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "पौधे प्रकाश संश्लेषण (photosynthesis) द्वारा सूर्य की धूप, पानी और कार्बन डाइऑक्साइड से भोजन बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "यदि कोई गमला अँधेरे कमरे में खिड़की के पास रखा हो, तो पौधे की शाखाएँ किस ओर झुकेंगी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अँधेरे कोने की ओर" },
            { id: "b", text: "खिड़की से आने वाले सूर्य-प्रकाश की ओर" },
            { id: "c", text: "सीधे नीचे मिट्टी में" },
            { id: "d", text: "बिल्कुल स्थिर रहेंगी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "पौधों को भोजन बनाने के लिए प्रकाश चाहिए, इसलिए उनकी शाखाएँ उजाले की ओर मुड़ जाती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘वृक्ष’ के सभी सही पर्यायवाची शब्द चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "तरु" },
            { id: "b", text: "विटप" },
            { id: "c", text: "पादप" },
            { id: "d", text: "सलिल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "तरु, विटप और पादप वृक्ष के पर्यायवाची हैं; ‘सलिल’ जल (पानी) का पर्यायवाची है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
