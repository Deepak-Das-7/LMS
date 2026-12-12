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
        {
          text: "‘मातृभूमि’ कविता में भारत भूमि को ‘जन्मभूमि’, ‘पुण्यभूमि’ और ‘युद्धभूमि’ क्रमशः किन कारणों से कहा गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जन्म लेने, पावन संस्कार देने और अन्याय के विरुद्ध धर्म की रक्षा करने के कारण" },
            { id: "b", text: "केवल बड़े-बड़े बाजार और कारखाने होने के कारण" },
            { id: "c", text: "सिर्फ ठंडे बर्फीले पहाड़ों के कारण" },
            { id: "d", text: "विदेशी आक्रमणकारियों के कारण" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "भारत माता को जन्म देने के कारण जन्मभूमि, पवित्र संस्कार व ज्ञान देने से पुण्यभूमि, और अधर्म के विरुद्ध न्याय की रक्षा के कारण युद्धभूमि व बुद्धभूमि कहा गया है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘ऊँचा हिमालय’ पदबंध में ‘ऊँचा’ और ‘हिमालय’ व्याकरण की दृष्टि से क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सर्वनाम और क्रिया" },
            { id: "b", text: "विशेषण और व्यक्तिवाचक संज्ञा" },
            { id: "c", text: "अव्यय और भाववाचक संज्ञा" },
            { id: "d", text: "क्रियाविशेषण और जातिवाचक संज्ञा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘ऊँचा’ हिमालय की विशेषता बताता है (विशेषण), जबकि ‘हिमालय’ एक विशेष पर्वत का नाम होने से व्यक्तिवाचक संज्ञा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कविता के भावार्थ के अनुसार श्रीराम, श्रीकृष्ण, गौतम बुद्ध और महात्मा गांधी भारत में किन आदर्शों के प्रतीक हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मर्यादा (राम), गीता उपदेश (कृष्ण), करुणा (बुद्ध) और सत्य व अहिंसा (गांधी)" },
            { id: "b", text: "केवल व्यापार और धन संचय" },
            { id: "c", text: "केवल समुद्र यात्रा" },
            { id: "d", text: "युद्ध में क्रोध और ईर्ष्या" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "इन महापुरुषों ने भारत को मर्यादा, कर्मयोग, करुणा तथा सत्य-अहिंसा के शाश्वत जीवन-मूल्य दिए।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कविता में ‘सिंधु’ शब्द का अर्थ सागर (समुद्र) और ‘शीश’ शब्द का अर्थ चरण (पैर) होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। ‘सिंधु’ का अर्थ सागर/समुद्र सही है, परंतु ‘शीश’ का अर्थ सिर/मस्तक होता है (चरण का अर्थ ‘पग’ होता है)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘मातृभूमि’ कविता में पावन त्रिवेणी बनाने वाली किन नदियों का उल्लेख किया गया है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "गंगा" },
            { id: "b", text: "यमुना" },
            { id: "c", text: "सरस्वती" },
            { id: "d", text: "नील" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "गंगा, यमुना और सरस्वती भारत की पावन त्रिवेणी नदियाँ हैं जिनका वंदन कविता में किया गया है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "मेजर ध्यानचंद के नाम के साथ ‘चाँद’ कैसे जुड़कर प्रसिद्ध हुआ?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सेना की ड्यूटी के बाद वे रात को चाँदनी रोशनी में घंटों हॉकी का अभ्यास करते थे" },
            { id: "b", text: "उन्होंने चाँद की आकृति का बल्ला बनाया था" },
            { id: "c", text: "वे केवल पूर्णिमा के दिन ही मैच खेलते थे" },
            { id: "d", text: "उन्होंने अंतरिक्ष यात्रा की थी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "दिन में ड्यूटी के कारण ध्यानचंद रात में चाँद की रोशनी में निरंतर अभ्यास करते थे, जिससे उनका नाम ‘ध्यानचंद’ प्रसिद्ध हुआ।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘दाँत खट्टे करना’ मुहावरे और ‘दबदबा’ शब्द के क्रमशः सही अर्थ क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नींबू खाना और डर जाना" },
            { id: "b", text: "बुरी तरह हराना और प्रभाव/धाक" },
            { id: "c", text: "हँसी उड़ाना और आलस्य" },
            { id: "d", text: "मैच छोड़ देना और थकान" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘दाँत खट्टे करना’ का अर्थ बुरी तरह पराजित करना और ‘दबदबा’ का अर्थ धाक या प्रभाव होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "जब किसी मैच में विरोधी खिलाड़ी ने ध्यानचंद को धक्का मारा, तो उन्होंने किस प्रकार उत्तर दिया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "झगड़ा न करके अपने खेल-कौशल से लगातार गोल दागे और टीम को जिताया" },
            { id: "b", text: "विरोधी खिलाड़ी को हॉकी स्टिक से मारा" },
            { id: "c", text: "मैदान छोड़कर बाहर चले गए" },
            { id: "d", text: "रेफरी से झूठी शिकायत की" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बदले की भावना से ऊपर उठकर ध्यानचंद ने अनुशासन और श्रेष्ठ खेल प्रदर्शन से ही सभ्य उत्तर दिया।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "मेजर ध्यानचंद अपनी व्यक्तिगत वाहवाही के लिए अकेले खेलते थे और टीम के साथियों को पास नहीं देते थे।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। वे टीम-भावना से पास देकर खेलते थे और व्यक्तिगत प्रशंसा से ऊपर देश और टीम की जीत को रखते थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मेजर ध्यानचंद के जीवन-संस्मरण से जुड़े सभी सही तथ्य चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उनकी आत्मकथा का शीर्षक ‘गोल’ है" },
            { id: "b", text: "उन्हें ‘हॉकी का जादूगर’ कहा जाता है" },
            { id: "c", text: "कठिन अभ्यास और टीम-भावना से उन्होंने ओलंपिक में भारत को स्वर्ण पदक दिलाए" },
            { id: "d", text: "उनका जन्मदिवस 15 जनवरी को मनाया जाता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) सही हैं; उनका जन्मदिवस 29 अगस्त को राष्ट्रीय खेल दिवस के रूप में मनाया जाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "‘पहली बूँद’ कविता के कवि कौन हैं, और तपती धरती पर वर्षा की पहली बूँद गिरने पर क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गोपालकृष्ण कौल; मिट्टी में छिपे बीजों से कोमल अंकुर और हरी दूर्वा फूट पड़ती है" },
            { id: "b", text: "सूरदास; सारी नदियाँ सूख जाती हैं" },
            { id: "c", text: "सुदर्शन; बर्फ के पहाड़ पिघल जाते हैं" },
            { id: "d", text: "प्रेमचंद; जंगल में आग लग जाती है" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गोपालकृष्ण कौल की कविता बताती है कि पहली बूँद से प्यासी धरती में नमी आती है और नए अंकुर व हरी घास खिल उठती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के संदर्भ में ‘पावस’ और ‘अंकुर’ शब्दों के क्रमशः सही अर्थ क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गर्मी और सूखा वृक्ष" },
            { id: "b", text: "वर्षा ऋतु और बीज से निकला नया कोमल पौधा" },
            { id: "c", text: "शीत ऋतु और पकी फसल" },
            { id: "d", text: "बादल और बिजली" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘पावस’ का अर्थ वर्षा ऋतु और ‘अंकुर’ का अर्थ बीज से फूटने वाला कोमल नव-पौधा होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कवि ने ‘पहली बूँद’ कविता में आसमान और बादल का चित्रण किस रूप में किया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आसमान को बूँदों के बाणों से भरे नील नयन-सा और बादलों को काली पुतली के समान गरजकर नगाड़े बजाते हुए" },
            { id: "b", text: "आसमान को शांत पत्ते और बादल को मिट्टी के घड़े के रूप में" },
            { id: "c", text: "दोनों को सूखे रेगिस्तान के रूप में" },
            { id: "d", text: "बादल को सोने की दीवार के रूप में" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कवि ने मानवीकरण व उपमा द्वारा नीले आकाश को नेत्र और गरजते काले बादलों को नगाड़े बजाने वाले रूप में चित्रित किया है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "ग्रीष्म की तपन के बाद वर्षा की पहली बूँद गिरने से वसुंधरा उदास होकर मुरझा जाती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। पहली बूँद पाकर वसुंधरा रोमांचित हो उठती है और हरी दूर्वा की पुलक प्रकट करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘पहली बूँद’ कविता से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पहली बूँद सूखे बीजों को अंकुरित होने का पहला संकेत व नमी देती है" },
            { id: "b", text: "‘भू’ पृथ्वी (वसुंधरा) का पर्यायवाची शब्द है" },
            { id: "c", text: "कविता में अंकुरों को मिट्टी से झाँककर वर्षा का स्वागत करते दिखाया गया है" },
            { id: "d", text: "इस कविता के रचयिता श्यामनारायण पांडेय हैं" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) सही हैं; ‘पहली बूँद’ के कवि गोपालकृष्ण कौल हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "डाकू खड्गसिंह ने बाबा भारती से सुल्तान घोड़े को किस छल से छीना था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रास्ते में अपाहिज का वेश धरकर और सवारी की विनती करके" },
            { id: "b", text: "अस्तबल में सुरंग खोदकर" },
            { id: "c", text: "बाबा भारती से घोड़ा खरीदकर" },
            { id: "d", text: "रात में नकली सुल्तान बदलकर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "खड्गसिंह ने अपाहिज बनकर दयालू बाबा भारती की करुणा का लाभ उठाया और घोड़े पर बैठते ही ले भागा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘लट्टू होना’ मुहावरे का सही अर्थ तथा ‘प्रकट’ शब्द का सही विलोम शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गुस्सा होना; दृश्य" },
            { id: "b", text: "अत्यधिक मोहित होना; गुप्त" },
            { id: "c", text: "घूमते रहना; प्रसिद्ध" },
            { id: "d", text: "नाराज होना; खुला" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बाबा भारती सुल्तान पर लट्टू (अत्यधिक मोहित) थे, और ‘प्रकट’ का विलोम ‘गुप्त’ होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सुदर्शन की इस कहानी का शीर्षक ‘हार की जीत’ क्यों सार्थक माना जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "घोड़ा छिनने से बाबा भारती बाहरी तौर पर हार गए, पर उनकी करुणा ने डाकू के बुरे हृदय को जीत लिया और वह घोड़ा लौटा आया" },
            { id: "b", text: "क्योंकि बाबा भारती घुड़दौड़ प्रतियोगिता हार गए थे" },
            { id: "c", text: "क्योंकि खड्गसिंह ने सुल्तान को दूसरे गाँव में बेच दिया" },
            { id: "d", text: "क्योंकि पुलिस ने डाकू को पकड़कर जेल में डाल दिया" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "भौतिक हार में भी नैतिक और मानवीय विजय—डाकू का हृदय परिवर्तन—इस शीर्षक का मूल मर्म है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "बाबा भारती के वचन सुनने के बाद भी खड्गसिंह का हृदय नहीं बदला और उसने सुल्तान को कभी वापस नहीं लौटाया।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। बाबा भारती के निस्वार्थ शब्दों से पिघलकर खड्गसिंह रातोंरात चुपचाप सुल्तान को अस्तबल में वापस बाँध आया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हार की जीत’ कहानी से संबंधित सही शब्दार्थ एवं विलोम जोड़े चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मुँह मोड़ लेना = मदद न करना / उपेक्षा करना" },
            { id: "b", text: "अधीर होना = बेचैन होना" },
            { id: "c", text: "दयालु ↔ निर्दयी" },
            { id: "d", text: "विश्वास ↔ आस्था (विलोम जोड़ा)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) सही हैं; ‘विश्वास’ का विलोम ‘अविश्वास’ होता है (आस्था पर्यायवाची है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "‘रहिमन धागा प्रेम का, मत तोड़ो चटकाय’ दोहे के अनुसार प्रेम का धागा एक बार टूटकर जुड़ने पर क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वह पहले से अधिक मजबूत हो जाता है" },
            { id: "b", text: "उसमें गाँठ पड़ जाती है और पहले जैसी सहजता नहीं रहती" },
            { id: "c", text: "वह सोने का बन जाता है" },
            { id: "d", text: "वह अपने आप गायब हो जाता है" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘टूटे से फिर ना मिले, मिले गाँठ परि जाय’—अर्थात संबंध टूटकर जुड़ने पर भी मन में कड़वाहट या गाँठ रह जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ब्रज/अवधी के शब्दों ‘संपति’, ‘बिपति’ और ‘लघु’ के मानक हिंदी रूप क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "संपत्ति, विपत्ति और छोटा" },
            { id: "b", text: "मित्र, शत्रु और बड़ा" },
            { id: "c", text: "तालाब, वृक्ष और फल" },
            { id: "d", text: "सुई, तलवार और धागा" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "संपति = संपत्ति, बिपति = विपत्ति, और लघु = छोटा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘तरुवर फल नहिं खात है, सरवर पियहिं न पान’ दोहे से सज्जनों के किस गुण का बोध होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सज्जन व्यक्ति वृक्ष व सरोवर की तरह अपनी संपत्ति का संचय परोपकार (दूसरों की भलाई) के लिए करते हैं" },
            { id: "b", text: "सज्जन फल और पानी से दूर भागते हैं" },
            { id: "c", text: "वृक्ष केवल अपने लिए फल उगाते हैं" },
            { id: "d", text: "धन केवल तिजोरी में बंद रखने के लिए होता है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "‘कहि रहीम परकाज हित, संपति संचहि सुजान’—अर्थात श्रेष्ठ जन दूसरों के हित के लिए ही संसाधन एकत्र करते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कवि रहीम का पूरा नाम अब्दुर्रहीम खानखाना था और वे मध्यकालीन भारत के श्रेष्ठ नीति-कवि थे।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। अब्दुर्रहीम खानखाना (‘रहीम’) के दोहे जीवन के व्यावहारिक अनुभवों और नैतिक मूल्यों से भरे हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रहीम के दोहों के आधार पर सभी सही अर्थ-संबंध चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "विपत्ति का समय सच्चे मित्र की कसौटी होता है" },
            { id: "b", text: "सुई और तलवार का उदाहरण सिखाता है कि हर छोटी वस्तु का अपना महत्व है" },
            { id: "c", text: "तरुवर और सरवर प्रकृति से परोपकार सीखने की प्रेरणा देते हैं" },
            { id: "d", text: "बड़ी वस्तु मिलने पर छोटी वस्तु को तुरंत फेंक देना चाहिए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) रहीम के दोहों की शिक्षाएँ हैं; रहीम छोटी वस्तु को न त्यागने (‘लघु न दीजिए डारि’) की सीख देते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "अमर शहीद रामप्रसाद ‘बिस्मिल’ ने अपनी आत्मकथा का यह मार्मिक अंश ‘मेरी माँ’ कहाँ से लिखा था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जेल की कोठरी से" },
            { id: "b", text: "विदेशी विश्वविद्यालय से" },
            { id: "c", text: "किसी समाचार-पत्र के दफ्तर से" },
            { id: "d", text: "रेल यात्रा के दौरान" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बिस्मिल जी ने स्वतंत्रता संग्राम के दौरान जेल की कोठरी से अपनी माता जी को यह भावपूर्ण श्रद्धांजलि लिखी थी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘उन्नति’ और ‘स्वतंत्र’ शब्दों के सही विलोम शब्द क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रगति और आज़ाद" },
            { id: "b", text: "अवनति और परतंत्र" },
            { id: "c", text: "उदार और धैर्य" },
            { id: "d", text: "कृतज्ञ और महान" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "उन्नति का विलोम अवनति और स्वतंत्र का विलोम परतंत्र होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "बिस्मिल जी अपने जीवन की हर उन्नति और देशभक्ति का श्रेय अपनी माँ को क्यों देते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आर्थिक संकट में भी माँ ने उन्हें पढ़ाया, सत्य-स्वाभिमान का विवेक दिया और बलिदान की घड़ी में भी अदम्य धैर्य से हौसला बढ़ाया" },
            { id: "b", text: "माँ ने उन्हें हमेशा व्यापार करके धन कमाने के लिए कहा" },
            { id: "c", text: "माँ ने उन्हें विद्यालय जाने से मना किया" },
            { id: "d", text: "माँ ने उन्हें केवल विदेश जाने की सलाह दी" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कठिन परिस्थितियों में भी माता जी का दृढ़ संकल्प, नैतिक शिक्षा और निडर साहस ही बिस्मिल के व्यक्तित्व की नींव बना।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘मेरी माँ’ पाठ साहित्य की ‘यात्रा-वृतांत’ विधा के अंतर्गत आता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। ‘मेरी माँ’ आत्मकथा विधा का पाठ है जिसमें लेखक ने स्वयं अपने जीवन और माता के योगदान का वर्णन किया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘मेरी माँ’ पाठ से जुड़े सभी सही तथ्य और शब्द-संबंध चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "विवाह के बाद ससुराल में रहकर माता जी ने स्वयं परिश्रम से हिंदी पढ़ना-लिखना सीखा" },
            { id: "b", text: "पुत्र के बलिदान के समय भी माता जी टूटी नहीं, बल्कि हौसला बढ़ाया" },
            { id: "c", text: "‘धैर्य ↔ अधीरता’ सही विलोम युग्म है" },
            { id: "d", text: "माता जी ने बिस्मिल जी को पढ़ाई छोड़कर घर बैठने को कहा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) पाठ के प्रामाणिक तथ्य हैं; माता जी ने तो सदैव शिक्षा और देशसेवा के लिए प्रेरित किया।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "‘जलाते चलो’ कविता में कवि अँधेरे या तूफान से घबराने के बजाय किस बात पर बल देते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अपने भीतर ज्ञान, स्नेह और आशा का एक छोटा-सा दिया जलाए रखने पर" },
            { id: "b", text: "अँधेरे को कोसते हुए घर में बंद हो जाने पर" },
            { id: "c", text: "सारे दीप बुझाकर सो जाने पर" },
            { id: "d", text: "केवल दूसरों की प्रतीक्षा करने पर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "एक छोटा दीप भी अपने चारों ओर प्रकाश फैलाता है और एक दीप से अनेक दीप जल सकते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के प्रतीकों के अनुसार ‘आँधी-तूफान’ किसका प्रतीक है और ‘प्रदीप’ व ‘चिराग’ किसके पर्यायवाची हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कठिन चुनौतियों का; दीपक के" },
            { id: "b", text: "आलस्य का; रात के" },
            { id: "c", text: "फसल कटाई का; नदी के" },
            { id: "d", text: "खेल मैदान का; पर्वत के" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "आँधी-तूफान जीवन में आने वाली बाधाओं/चुनौतियों के प्रतीक हैं, तथा प्रदीप और चिराग दीपक के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "एक ही पंक्ति में ‘स्नेह’ शब्द के दो अर्थ—‘प्रेम’ और ‘दीये में जलने वाला तेल’—निकलना किस काव्य-सौंदर्य को प्रकट करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "श्लेष (अनेकार्थी शब्द) का काव्य-सौंदर्य" },
            { id: "b", text: "केवल विराम चिह्न की त्रुटि" },
            { id: "c", text: "विलोम शब्दों का विरोध" },
            { id: "d", text: "गद्य का समाचार लेखन" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "जब एक ही शब्द में एक से अधिक अर्थ चिपके हों, तो वह श्लेष/अनेकार्थी शब्द का सुंदर प्रयोग कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘ज्योति’ के पर्यायवाची उजाला व प्रकाश हैं, और ‘तम’ का अर्थ भी उजाला ही होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। ‘ज्योति’ का अर्थ उजाला/प्रकाश है, जबकि ‘तम’ और ‘तिमिर’ अंधकार (अँधेरे) के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘जलाते चलो’ कविता के सभी मुख्य आशावादी संदेश चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "ज्ञान और आशा का दीप जलाकर अज्ञान का अंधकार मिटाना चाहिए" },
            { id: "b", text: "प्रेम और सद्भाव के स्नेह से जीवन का दीप प्रज्वलित रखना चाहिए" },
            { id: "c", text: "कठिन चुनौतियों (आँधी-तूफान) में भी हार नहीं माननी चाहिए" },
            { id: "d", text: "निराश होकर सारे प्रयास बंद कर देने चाहिए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) द्वारिका प्रसाद माहेश्वरी की इस कविता के प्रेरक संदेश हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "असम में वर्ष भर मनाए जाने वाले तीन बिहू पर्व कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बोहाग (रोंगाली) बिहू, काति (कोंगाली) बिहू और माघ (भोगाली) बिहू" },
            { id: "b", text: "पोंगल, ओणम और लोहड़ी" },
            { id: "c", text: "होली, दिवाली और ईद" },
            { id: "d", text: "बसंत, हेमंत और शिशिर बिहू" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "असम में अप्रैल में बोहाग (रोंगाली), अक्टूबर में काति (कोंगाली) और जनवरी में माघ (भोगाली) बिहू मनाए जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सत्रिया नृत्य में प्रमुख वाद्य यंत्र कौन-से हैं, और बिहू में बजने वाला ‘गोगोना’ किससे बनाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खोल (मृदंग), ताल (मंजीरा) व बाँसुरी; गोगोना बाँस से बनता है" },
            { id: "b", text: "गिटार व ड्रम; गोगोना प्लास्टिक से बनता है" },
            { id: "c", text: "पियानो व वायलिन; गोगोना काँच से बनता है" },
            { id: "d", text: "तबला व हारमोनियम; गोगोना ताँबे से बनता है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सत्रिया में खोल, ताल और बाँसुरी प्रयुक्त होते हैं, जबकि बिहू में ढोल, भैंस के सींग का पेपा और बाँस का गोगोना बजता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शास्त्रीय नृत्य (जैसे सत्रिया) और लोकनृत्य (जैसे बिहू) के बीच सबसे सटीक अंतर क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शास्त्रीय नृत्य के नियम, मुद्राएँ, ताल व शास्त्र-आधारित प्रशिक्षण निश्चित होते हैं, जबकि लोकनृत्य जनजीवन, ऋतुओं व फसल उत्सवों की सहज अभिव्यक्ति है" },
            { id: "b", text: "लोकनृत्य केवल मंदिरों के भीतर बिना संगीत के होते हैं" },
            { id: "c", text: "शास्त्रीय नृत्य में कोई नियम या ताल नहीं होता" },
            { id: "d", text: "दोनों केवल विदेशी खेलों से जुड़े हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सत्रिया, भरतनाट्यम और कथक शास्त्रीय नियमों पर आधारित हैं, जबकि बिहू, भांगड़ा और गरबा लोक-उल्लास के नृत्य हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "संत श्रीमंत शंकरदेव का संबंध केवल बिहू वाद्य बनाने से था, और उन्होंने सत्रिया नृत्य या ‘अंकिया नाट’ के विकास में कोई योगदान नहीं दिया।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। 15वीं सदी में श्रीमंत शंकरदेव ने ‘सत्र’ मठों की स्थापना की तथा ‘अंकिया नाट’ व ‘बरगीत’ के साथ सत्रिया नृत्य को विकसित किया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "असम की नृत्य परंपराओं के बारे में सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सत्रिया भारत के मान्यता-प्राप्त शास्त्रीय नृत्यों में शामिल है" },
            { id: "b", text: "रोंगाली / बोहाग बिहू अप्रैल में असमिया नववर्ष के रूप में मनाया जाता है" },
            { id: "c", text: "माघ (भोगाली) बिहू जनवरी में फसल कटाई के उत्सव के रूप में मनाया जाता है" },
            { id: "d", text: "सत्रिया नृत्य की उत्पत्ति 21वीं सदी में मुंबई में हुई" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) सही हैं; सत्रिया की उत्पत्ति 15वीं सदी में असम के वैष्णव सत्रों में हुई।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "बालकृष्ण माँ यशोदा से सुबह से कहाँ रहने की दलील देते हैं और अपने मुख पर लगे माखन का दोष किस पर मढ़ते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मधुबन में ग्वालों संग गाय चराने की दलील; और ग्वाल-बालों पर जबरदस्ती मुँह पर माखन लपेटने का दोष" },
            { id: "b", text: "मथुरा के बाजार में रहने की दलील; और बिल्ली पर दोष" },
            { id: "c", text: "यमुना में तैरने की दलील; और बलराम पर दोष" },
            { id: "d", text: "वे तुरंत अपनी गलती मान लेते हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "नटखट कृष्ण कहते हैं कि वे भोर से मधुबन में गाय चराने गए थे और सखाओं ने बैर भाव से उनके मुख पर माखन लगा दिया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "ब्रजभाषा के शब्दों ‘नहिं’, ‘छींको’ और ‘पठायो’ के खड़ी बोली हिंदी अर्थ क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नहीं, दूध-दही टाँगने की रस्सी (छींका) और भेजा" },
            { id: "b", text: "हाँ, मटकी और पिया" },
            { id: "c", text: "सदैव, ग्वाला और खाया" },
            { id: "d", text: "कहाँ, वन और रोया" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "नहिं = नहीं, छींको = छींका (ऊँची टँगी मटकी की रस्सी), तथा पठायो = भेजा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "बालकृष्ण के भोले-भाले तर्क सुनकर माँ यशोदा पर क्या प्रभाव पड़ता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उनका क्रोध वात्सल्य में पिघल जाता है और वे मुस्कुराकर कृष्ण को गले लगा लेती हैं" },
            { id: "b", text: "वे कृष्ण को दंड देने के लिए घर से बाहर भेज देती हैं" },
            { id: "c", text: "वे ग्वालों से झगड़ा करने जाती हैं" },
            { id: "d", text: "वे बिल्कुल शांत और उदास रहती हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सूरदास के पदों की विशेषता ही यह है कि बाललीला की मधुरता से माता का कोप तुरंत स्नेह और मुस्कान में बदल जाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "सूरदास द्वारा रचित ‘मैया मैं नहिं माखन खायो’ पद की मूल भाषा ब्रजभाषा है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। महाकवि सूरदास ने कृष्ण-लीला के अधिकतर पद मधुर ब्रजभाषा में ही लिखे हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इस पद में आए सभी सही तुकांत शब्द चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "खायो" },
            { id: "b", text: "पठायो" },
            { id: "c", text: "लपटायो" },
            { id: "d", text: "मधुबन" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "खायो, पठायो, लपटायो और मुस्कायो आपस में तुक मिलाते हैं; मधुबन इस तुकांत श्रृंखला का शब्द नहीं है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "‘परीक्षा’ कहानी में नाले के कीचड़ में अनाज भरी गाड़ी फँस जाने वाला बूढ़ा किसान वास्तव में कौन था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किसान के वेश में स्वयं दीवान सरदार सुजान सिंह" },
            { id: "b", text: "पंडित जानकीनाथ के पिता" },
            { id: "c", text: "पड़ोसी राज्य का गुप्तचर" },
            { id: "d", text: "देवगढ़ का मुख्य सेनापति" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "उम्मीदवारों की असली दयालुता और सेवाभाव परखने के लिए सरदार सुजान सिंह स्वयं गरीब किसान का वेश धरकर नाले में उतरे थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठ में प्रयुक्त ‘आड़े आना’ मुहावरे तथा ‘ईर्ष्या’ शब्द के क्रमशः सही अर्थ क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सहायता करना; जलन" },
            { id: "b", text: "रास्ता रोकना; प्रेम" },
            { id: "c", text: "लड़ना; उदारता" },
            { id: "d", text: "हँसना; आत्मबल" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "‘आड़े आना’ का अर्थ संकट में सहायता करना होता है, तथा ‘ईर्ष्या’ का अर्थ जलन या डाह होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कीचड़ में फँसी गाड़ी निकालने में पंडित जानकीनाथ की मदद अन्य उम्मीदवारों की तुलना में अधिक सराहनीय क्यों थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खेल के दौरान पैर में चोट लगने के बावजूद उन्होंने अपनी पीड़ा की परवाह किए बिना कीचड़ में उतरकर सहायता की" },
            { id: "b", text: "क्योंकि उन्होंने इसके बदले किसान से भारी इनाम माँगा था" },
            { id: "c", text: "क्योंकि वे जानते थे कि किसान ही सुजान सिंह हैं" },
            { id: "d", text: "क्योंकि उन्होंने केवल किनारे खड़े होकर आदेश दिए" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कई स्वस्थ खिलाड़ी पास से बिना मदद किए गुजर गए, पर चोटिल जानकीनाथ ने निस्वार्थ भाव से आगे बढ़कर गाड़ी निकाली।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "सरदार सुजान सिंह ने देवगढ़ रियासत का नया दीवान चुनने के लिए केवल एक कठिन लिखित परीक्षा ली थी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। उन्होंने किताबी लिखित परीक्षा के बजाय वास्तविक जीवन की परिस्थिति में उम्मीदवारों के चरित्र व करुणा की परीक्षा ली।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘परीक्षा’ कहानी से जुड़े सभी सही तथ्य चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कहानी की पृष्ठभूमि ‘देवगढ़’ रियासत से जुड़ी है" },
            { id: "b", text: "‘प्रार्थना-पत्र’ का अर्थ आवेदन पत्र होता है" },
            { id: "c", text: "मनुष्य की असली परख संकट के समय उसके निस्वार्थ कर्म से होती है" },
            { id: "d", text: "दीवान पद के लिए सबसे बड़े दिखावटी खिलाड़ी को चुना गया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) कहानी के सही तथ्य हैं; दिखावा करने वालों के बजाय सेवाभावी जानकीनाथ चुने गए।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "‘चेतक की वीरता’ कविता श्यामनारायण पांडेय के किस प्रसिद्ध महाकाव्य का अंश है और किस युद्ध से जुड़ी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हल्दीघाटी महाकाव्य; हल्दीघाटी के युद्ध से" },
            { id: "b", text: "साकेत महाकाव्य; पानीपत युद्ध से" },
            { id: "c", text: "कामायनी; बक्सर युद्ध से" },
            { id: "d", text: "पद्मावत; कुरुक्षेत्र से" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "यह ओजस्वी कविता श्यामनारायण पांडेय के प्रसिद्ध महाकाव्य ‘हल्दीघाटी’ से ली गई है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कविता के संदर्भ में ‘रण’, ‘बाग’ और ‘दाँतों तले उँगली दबाना’ मुहावरे के क्रमशः सही अर्थ क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "युद्ध, लगाम और आश्चर्यचकित रह जाना" },
            { id: "b", text: "बगीचा, घोड़ा और भय से रोना" },
            { id: "c", text: "नदी, कोड़ा और जीत जाना" },
            { id: "d", text: "जंगल, चाबुक और सो जाना" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "रण = युद्ध, बाग = घोड़े की लगाम, तथा दाँतों तले उँगली दबाना = हैरान या आश्चर्यचकित रह जाना।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘जो तनिक हवा से बाग हिली, लेकर सवार उड़ जाता था’ पंक्ति में चेतक की किस विशेषता और किस अलंकार की झलक मिलती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चेतक की अद्भुत बिजली-सी गति और अतिशयोक्ति/उपमा का काव्य-सौंदर्य" },
            { id: "b", text: "चेतक के धीरे-धीरे चलने का आलस्य" },
            { id: "c", text: "राणा प्रताप का डरकर रुक जाना" },
            { id: "d", text: "केवल शांत प्रकृति का वर्णन" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "हवा के हल्के इशारे से उड़ जाने का वर्णन चेतक की अद्वितीय तीव्र गति को अतिशयोक्तिपूर्ण वीर सौंदर्य से दर्शाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "हल्दीघाटी के युद्ध में घायल होने के बाद चेतक महाराणा प्रताप को रणभूमि में अकेला छोड़कर भाग गया था।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। घायल अवस्था में भी स्वामीभक्त चेतक विशाल नाला लाँघकर महाराणा प्रताप को सुरक्षित स्थान तक पहुँचाने के बाद वीरगति को प्राप्त हुआ।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘चेतक की वीरता’ पाठ से जुड़े सभी सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चेतक महाराणा प्रताप के मन का संकेत समझकर शत्रु दल में दौड़ता था" },
            { id: "b", text: "‘सरपट’ शब्द का अर्थ बहुत तेज़ होता है" },
            { id: "c", text: "‘हय’ भी घोड़े का एक पर्यायवाची शब्द है" },
            { id: "d", text: "इस कविता की मुख्य रसधारा हास्य रस है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) सही हैं; यह कविता वीर रस से ओतप्रोत है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "मॉरीशस द्वीप हिंद महासागर में किस बड़े द्वीप के पूर्व में स्थित है, और वहाँ का प्रसिद्ध पावन सरोवर किस नाम से जाना जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेडागास्कर के पूर्व में; ‘पारी तालाब’ (गंगा तालाब)" },
            { id: "b", text: "ग्रीनलैंड के उत्तर में; डल झील" },
            { id: "c", text: "जापान के पश्चिम में; चिल्का झील" },
            { id: "d", text: "श्रीलंका के उत्तर में; वुलर झील" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मॉरीशस हिंद महासागर में मेडागास्कर के पूर्व में स्थित है और वहाँ का पवित्र सरोवर ‘पारी तालाब’ (गंगा तालाब) कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘प्रवासी’ शब्द का सही अर्थ तथा ‘समृद्ध’ शब्द का सही विलोम शब्द क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अपने देश से बाहर दूसरे देश में बसा व्यक्ति; निर्धन" },
            { id: "b", text: "हमेशा गाँव में रहने वाला; संपन्न" },
            { id: "c", text: "राजा का मंत्री; धनी" },
            { id: "d", text: "समुद्री नाविक; विशाल" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "प्रवासी = दूसरे देश में जाकर बसने वाला व्यक्ति, तथा समृद्ध (संपन्न) का विलोम निर्धन होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "दिनकर जी के यात्रा-वृतांत के अनुसार भारत से गए पूर्वजों ने मॉरीशस में मुख्य रूप से किस फसल के खेतों में पसीना बहाकर द्वीप को समृद्ध बनाया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गन्ने के खेतों में" },
            { id: "b", text: "सेब के बागानों में" },
            { id: "c", text: "केसर की क्यारियों में" },
            { id: "d", text: "बाजरे के रेगिस्तान में" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "भारतीय मूल के गिरमिटिया पूर्वजों ने गन्ने के खेतों में कठिन परिश्रम करके मॉरीशस को सँवारा और समृद्ध किया।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘हिंद महासागर में छोटा-सा हिंदुस्तान’ यात्रा-वृतांत के लेखक राष्ट्रकवि रामधारी सिंह ‘दिनकर’ हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। रामधारी सिंह ‘दिनकर’ ने अपनी मॉरीशस यात्रा के प्रत्यक्ष अनुभवों को इस रोचक पाठ में संजोया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इस यात्रा-वृतांत के आधार पर मॉरीशस से जुड़े सभी सही तथ्य चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वहाँ भोजपुरी, हिंदी, क्रियोल, फ्रेंच और अंग्रेज़ी भाषाएँ बोली जाती हैं" },
            { id: "b", text: "गाँव-गाँव में तुलसीकृत रामचरितमानस की चौपाइयों का पाठ होता है" },
            { id: "c", text: "यात्रा-वृतांत में किसी स्थान के भूगोल, संस्कृति व प्रत्यक्ष अनुभवों का वर्णन होता है" },
            { id: "d", text: "मॉरीशस उत्तरी ध्रुव के बर्फीले महासागर में स्थित है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) सही हैं; मॉरीशस हिंद महासागर में स्थित एक उष्णकटिबंधीय द्वीप-देश है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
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
        {
          text: "आचार्य जगदीशचंद्र बसु ने किस अत्यंत संवेदनशील वैज्ञानिक यंत्र की सहायता से सिद्ध किया कि पेड़-पौधों में भी प्राण और संवेदनशीलता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्रेस्कोग्राफ यंत्र" },
            { id: "b", text: "बैरोमीटर" },
            { id: "c", text: "दिक्सूचक (कंपास)" },
            { id: "d", text: "थर्मामीटर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "बसु जी ने क्रेस्कोग्राफ नामक संवेदनशील यंत्र बनाकर पौधों की वृद्धि, थकान और उद्दीपन पर प्रतिक्रिया को मापा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘पेड़ की बात’ निबंध में छोटे-से सूखे बीज की तुलना किससे की गई है जिसमें भावी जीवन सोया रहता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किसी मुर्गी के अंडे से, जिसके भीतर भावी चूजा छिपा रहता है" },
            { id: "b", text: "किसी लोहे की कील से" },
            { id: "c", text: "नदी के गोल पत्थर से" },
            { id: "d", text: "काँच की गोली से" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जैसे अंडे के भीतर चूजा सोया रहता है, वैसे ही सूखे बीज के भीतर भावी विशाल वृक्ष की जीवन-शक्ति छिपी रहती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठ के अनुसार जमीन के नीचे अँधेरे में जड़ें कौन-सा कार्य करती हैं और हरी पत्तियाँ भोजन बनाने के लिए किन तत्वों का उपयोग करती हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जड़ें पानी व खनिज लवण ढूँढकर तने तक पहुँचाती हैं; पत्तियाँ सूर्य-प्रकाश, कार्बन डाइऑक्साइड और पानी से भोजन बनाती हैं" },
            { id: "b", text: "जड़ें पत्तियों को तोड़ती हैं; पत्तियाँ मिट्टी से पत्थर खाती हैं" },
            { id: "c", text: "जड़ें केवल हवा सोखती हैं और पानी को बाहर फेंकती हैं" },
            { id: "d", text: "पत्तियाँ बिना किसी प्रकाश या पानी के अँधेरे में भोजन बनाती हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "जड़ें अँधेरे में भी जल व खनिज खींचकर ऊपर भेजती हैं, और हरी पत्तियाँ प्रकाश संश्लेषण द्वारा भोजन तैयार करती हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘समीर’ शब्द सूर्य का पर्यायवाची है, जबकि ‘रवि’ शब्द हवा का पर्यायवाची है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। ‘रवि’ और ‘दिनकर’ सूर्य के पर्यायवाची हैं, जबकि ‘समीर’, ‘पवन’ और ‘वायु’ हवा के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘पेड़ की बात’ निबंध के आधार पर सभी सही वैज्ञानिक एवं साहित्यिक तथ्य चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "जगदीशचंद्र बसु ने सिद्ध किया कि पौधों में वृद्धि, थकान और संवेदनशीलता होती है" },
            { id: "b", text: "उचित पानी और धूप पाकर बीज से नया अंकुर फूटता है" },
            { id: "c", text: "अँधेरे कमरे में भी पौधे खिड़की से आने वाले प्रकाश की ओर झुक जाते हैं" },
            { id: "d", text: "सूखे बीज पूरी तरह निर्जीव पत्थर के समान होते हैं जिनमें कभी जीवन नहीं हो सकता" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) निबंध के वैज्ञानिक सत्य हैं; सूखे बीज के भीतर भी सुप्त जीवन-शक्ति मौजूद रहती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
