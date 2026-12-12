import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS6_SANSKRIT: SeedSubjectSpec = {
  name: "Sanskrit",
  description:
    "दीपकम् (NCERT Class 6 Deepakam) — संस्कृत-वर्णमाला, संयुक्ताक्षराणि, सर्वनाम-प्रयोगः, सुभाषितानि, शब्द-रूपाणि, लट् लकारः, कथा-संवादाः च (12 अध्यायाः)।",
  books: [
    {
      title: "Class 6 Deepakam Sanskrit — Complete Varnamala, Patha & Vyakaran Handbook",
      author: "EduPulse Sanskrit Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Sanskrit",
      description:
        "Downloadable PDF study companion covering all 12 chapters of NCERT Class 6 Deepakam Sanskrit with Varnamala, Samyukta Vyanjana, Pronouns, Lat Lakar, Shabda-Roopa, Shlokas, and Story summaries.",
      fileName: "class6-deepakam-sanskrit-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Foundations of Sanskrit (Chapters 1 to 6)",
          lines: [
            "1. Vayam Varnamalam Pathamah: 13 Swaras (Hrasva & Dirgha), 33 Vyanjanas (25 Sparsha in 5 Vargas, 4 Antahstha, 4 Ushma), and 2 Ayogavaha (Anusvara & Visarga).",
            "2. Samyukta-Vyanjanani: Conjunct consonants formed by joining two halant consonants with a vowel — ksha (k+sh+a), tra (t+r+a), jna (j+n+a), shra (sh+r+a), dya, dva, nta.",
            "3. Eshah Kah? Esha Ka? Etat Kim?: Near & far demonstrative pronouns in 3 genders (Masculine: Eshah/Sah; Feminine: Esha/Sa; Neuter: Etat/Tat) and interrogatives (Kah, Ka, Kim).",
            "4. Aham Cha Tvam Cha: First-person (Aham, Avam, Vayam) and second-person (Tvam, Yuvam, Yuyam) pronouns paired with Uttama and Madhyama Purusha verbs.",
            "5. Alasyam Hi Manushyanam: Timeless Subhashitas teaching that laziness is our greatest inner enemy while diligence (Udyama), sweet speech, and learning bring success.",
            "6. Madhavasya Priyam Angam: Names of body parts in Sanskrit (Shirah, Netre, Nasika, Karnau, Mukham, Hastau, Padau) and dialogue on why every organ works as a team.",
          ],
        },
        {
          heading: "Part II: Core Grammar & Deepakam Lessons (Chapters 7 to 12)",
          lines: [
            "7. Samjna, Sarvanama & Shabda-Roopani: Noun stems and Vibhakti declensions (Balaka - Akaraanta Pullingam, Balika - Aakaaraanta Strilingam, Phala - Akaraanta Napumsakalingam).",
            "8. Lingam, Vachanam, Purushah Cha: 3 Genders (Pullinga, Strilinga, Napumsakalinga), 3 Numbers (Ekavachana, Dvivachana, Bahuvachana), 3 Persons (Prathama, Madhyama, Uttama), and Lat Lakar.",
            "9. Vrikshah Satpurushah Iva: Trees compared to noble persons — standing in sunlight while offering cool shade, fruits, flowers, and wood selflessly to everyone.",
            "10. Atithidevo Bhava: Upanishadic ideal of welcoming guests with humility, offering seat, water, and respectful conversation (Lot Lakar polite imperatives).",
            "11. Kridaspardha: School sports competition dialogue using Asmad & Yushmad pronouns and Sanskrit sports vocabulary (Kanduka-krida, Dhavanam, Yoga).",
            "12. Dashamah Tvam Asi: Humorous story of ten boys crossing a river who forget to count themselves until a wise passerby shows 'Dashamah tvam asi' + Sanskrit numbers 1-10.",
          ],
        },
        {
          heading: "Quick Sanskrit Grammar Reference Sheet",
          lines: [
            "1. Lat Lakar (Path - Present Tense): Pathati, Pathatah, Pathanti | Pathasi, Pathathah, Pathatha | Pathami, Pathavah, Pathamah.",
            "2. Pronouns & Verbs Pairing: Sah/Sa/Tat -> -ti | Tvam -> -si | Aham -> -mi | Vayam -> -mah.",
            "3. Sanskrit Numbers (1-10): Ekah, Dvau, Trayah, Chatvarah, Pancha, Shat, Sapta, Ashta, Nava, Dasha.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 6 Sanskrit (Deepakam) — Term I Assessment (Ch. 1 to 6)",
      description:
        "वर्णमाला, संयुक्त-व्यञ्जन, सर्वनाम-परिचय (एषः/एषा/एतत्, अहम्/त्वम्), सुभाषितानि तथा अङ्ग-नामानि पर आधारित मूल्यांकन।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "वयं वर्णमालां पठामः",
        "संयुक्त-व्यञ्जनानि",
        "एषः कः ? एषा का ? एतत् किम् ?",
        "अहं च त्वं च",
        "आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः",
        "माधवस्य प्रियम् अङ्गम्",
      ],
    },
    {
      title: "Class 6 Sanskrit (Deepakam) — Term II Assessment (Ch. 7 to 12)",
      description:
        "संज्ञा-सर्वनाम शब्दरूप, लिङ्ग-वचन-पुरुष, वृक्षाः सत्पुरुषाः इव, अतिथिदेवो भव, क्रीडास्पर्धा तथा दशमः त्वम् असि पर परीक्षा।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "संज्ञा, सर्वनाम व शब्द-रूपाणि",
        "लिङ्गम्, वचनम्, पुरुषः च",
        "वृक्षाः सत्पुरुषाः इव",
        "अतिथिदेवो भव",
        "क्रीडास्पर्धा",
        "दशमः त्वम् असि",
      ],
    },
  ],
  chapters: [
    // =========================================================================
    // CHAPTER 1
    // =========================================================================
    {
      title: "वयं वर्णमालां पठामः",
      description:
        "प्रथमः पाठः — संस्कृत-वर्णमाला (स्वराः, व्यञ्जनानि, अयोगवाहाः), मात्रा-ज्ञानम् तथा वर्ण-विच्छेदः एवं संयोजनम्।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं सारांशः (Learning Objectives &amp; Introduction)</h2>
        <p><strong>"वयं वर्णमालां पठामः"</strong> (हम सब वर्णमाला पढ़ते हैं) संस्कृत-भाषा का आधारभूत प्रथम पाठ है। जिस प्रकार ईंटों से भवन बनता है, उसी प्रकार <strong>वर्णों (ध्वनियों)</strong> के व्यवस्थित समूह से शब्द और वाक्य बनते हैं। संस्कृत देवनागरी लिपि में लिखी जाती है, जिसमें जैसा बोला जाता है, वैसा ही लिखा जाता है (Phonetic Script)।</p>

        <h2>2. संस्कृत-वर्णमालायाः वर्गीकरणम् (Classification of Sounds)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">वर्णमाला के तीन मुख्य भाग (Three Main Divisions)</span>
          <ul>
            <li><strong>स्वराः (Vowels — 13):</strong> जो वर्ण बिना किसी अन्य वर्ण की सहायता के स्वतंत्र रूप से बोले जाते हैं।
              <ul>
                <li><strong>ह्रस्व स्वराः (Short — 5):</strong> <span class="note-formula">अ, इ, उ, ऋ, ऌ</span> (उच्चारण में 1 मात्रा का समय)</li>
                <li><strong>दीर्घ स्वराः (Long — 8):</strong> <span class="note-formula">आ, ई, ऊ, ॠ, ए, ऐ, ओ, औ</span> (उच्चारण में 2 मात्रा का समय)</li>
              </ul>
            </li>
            <li><strong>व्यञ्जनानि (Consonants — 33):</strong> जो वर्ण स्वर की सहायता से बोले जाते हैं। शुद्ध व्यञ्जन के नीचे <strong>हलन्त् (्)</strong> लगाया जाता है (जैसे क्, ख्, ग्)।</li>
            <li><strong>अयोगवाहाः (2):</strong> <span class="note-formula">अं (अनुस्वारः)</span> तथा <span class="note-formula">अः (विसर्गः)</span>।</li>
          </ul>
        </div>

        <h3>व्यञ्जन-वर्गीकरण तालिका (33 Consonants Table)</h3>
        <table>
          <thead>
            <tr>
              <th>वर्गः / प्रकारः</th>
              <th>वर्णाः</th>
              <th>संख्या</th>
              <th>उच्चारण-स्थानम् (Place of Articulation)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>क-वर्गः (स्पर्श)</td>
              <td><span class="note-formula">क्, ख्, ग्, घ्, ङ्</span></td>
              <td>5</td>
              <td>कण्ठः (Throat / Velar)</td>
            </tr>
            <tr>
              <td>च-वर्गः (स्पर्श)</td>
              <td><span class="note-formula">च्, छ्, ज्, झ्, ञ्</span></td>
              <td>5</td>
              <td>तालु (Palate / Palatal)</td>
            </tr>
            <tr>
              <td>ट-वर्गः (स्पर्श)</td>
              <td><span class="note-formula">ट्, ठ्, ड्, ढ्, ण्</span></td>
              <td>5</td>
              <td>मूर्धा (Roof of mouth / Retroflex)</td>
            </tr>
            <tr>
              <td>त-वर्गः (स्पर्श)</td>
              <td><span class="note-formula">त्, थ्, द्, ध्, न्</span></td>
              <td>5</td>
              <td>दन्ताः (Teeth / Dental)</td>
            </tr>
            <tr>
              <td>प-वर्गः (स्पर्श)</td>
              <td><span class="note-formula">प्, फ्, ब्, भ्, म्</span></td>
              <td>5</td>
              <td>ओष्ठौ (Lips / Labial)</td>
            </tr>
            <tr>
              <td>अन्तःस्थाः (Semivowels)</td>
              <td><span class="note-formula">य्, र्, ल्, व्</span></td>
              <td>4</td>
              <td>जिह्वा एवं ओष्ठ के मध्य से</td>
            </tr>
            <tr>
              <td>ऊष्माणः (Sibilants)</td>
              <td><span class="note-formula">श्, ष्, स्, ह्</span></td>
              <td>4</td>
              <td>घर्षण के साथ गर्म वायु (श, ष, स, ह)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. प्रमुख शब्दार्थ एवं मात्रा-ज्ञानम् (Vocabulary &amp; Matras)</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>हिन्दी / English अर्थः</th>
              <th>स्वर-मात्रा / उदाहरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">अश्वः</span></td>
              <td>घोड़ा / Horse</td>
              <td>अ (कोई पृथक् मात्रा नहीं)</td>
            </tr>
            <tr>
              <td><span class="note-formula">आम्रम्</span></td>
              <td>आम / Mango</td>
              <td>आ की मात्रा (<span class="note-formula">ा</span>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">कमलम्</span></td>
              <td>कमल का फूल / Lotus</td>
              <td>अ-कारान्त नपुंसकलिंग शब्दः</td>
            </tr>
            <tr>
              <td><span class="note-formula">मृगः</span></td>
              <td>हिरन / Deer</td>
              <td>ऋ की मात्रा (<span class="note-formula">ृ</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Examples)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — वर्ण-विच्छेदः (Splitting Words into Letters)</span>
          <p><strong>प्रश्नः:</strong> निम्नलिखित शब्दों का वर्ण-विच्छेद कीजिए: (क) <em>बालकः</em> (ख) <em>लता</em> (ग) <em>मृगः</em>।</p>
          <p><strong>हलम्:</strong></p>
          <ul>
            <li>(क) <span class="note-formula">बालकः = ब् + आ + ल् + अ + क् + अः</span></li>
            <li>(ख) <span class="note-formula">लता = ल् + अ + त् + आ</span></li>
            <li>(ग) <span class="note-formula">मृगः = म् + ऋ + ग् + अः</span></li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — वर्ण-संयोजनम् (Combining Letters to Form Words)</span>
          <p><strong>प्रश्नः:</strong> वर्ण-संयोजनं कुरुत: (क) <span class="note-formula">क् + अ + म् + अ + ल् + अ + म्</span> (ख) <span class="note-formula">प् + उ + स् + त् + अ + क् + अ + म्</span>।</p>
          <p><strong>हलम्:</strong> (क) <strong>कमलम्</strong> &nbsp;|&nbsp; (ख) स् + त् + अ = स्त &rarr; <strong>पुस्तकम्</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — अयोगवाह एवं वर्ग-पहचान</span>
          <p><strong>प्रश्नः:</strong> <em>'गजः'</em> तथा <em>'हंसः'</em> शब्दों में क्रमशः कौन-से अयोगवाह हैं और 'ग', 'ज' किस वर्ग के हैं?</p>
          <p><strong>हलम्:</strong> 'गजः' के अन्त में <strong>विसर्गः (ः)</strong> है तथा 'हंसः' में 'ह' पर <strong>अनुस्वारः (ं)</strong> व अन्त में <strong>विसर्गः (ः)</strong> है। 'ग' <strong>क-वर्ग</strong> (कण्ठ्य) और 'ज' <strong>च-वर्ग</strong> (तालव्य) का वर्ण है।</p>
        </div>

        <h2>5. सावधानी एवं त्वरित पुनरावृत्ति (Common Errors &amp; Quick Revision)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी (Common Mistakes)</span>
          <ul>
            <li>वर्ण-विच्छेद करते समय व्यञ्जन के नीचे <strong>हलन्त् (्)</strong> अवश्य लगाएँ (जैसे <em>क् + अ = क</em>, न कि <em>क + अ</em>)।</li>
            <li>विसर्ग (<strong>ः</strong>) को अंतिम स्वर के साथ ही जोड़ा जाता है (जैसे <span class="note-formula">क् + अः = कः</span>), न कि अलग व्यञ्जन मानकर।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "संस्कृत वर्णमाला — स्वर, व्यञ्जन व विच्छेद त्वरित पत्रक",
          description: "13 स्वर, 33 व्यञ्जन (स्पर्श, अन्तःस्थ, ऊष्म) और वर्ण-विच्छेद के नियमों का संक्षिप्त सार।",
          htmlContent: `
            <h2>संस्कृत वर्णमाला त्वरित पत्रक</h2>
            <ul>
              <li><strong>कुल स्वराः (13):</strong> ह्रस्व (5): अ, इ, उ, ऋ, ऌ | दीर्घ (8): आ, ई, ऊ, ॠ, ए, ऐ, ओ, औ।</li>
              <li><strong>स्पर्श-व्यञ्जनानि (25):</strong> क-वर्ग, च-वर्ग, ट-वर्ग, त-वर्ग, प-वर्ग (प्रत्येक में 5)।</li>
              <li><strong>अन्तःस्थाः (4):</strong> य्, र्, ल्, व् | <strong>ऊष्माणः (4):</strong> श्, ष्, स्, ह्।</li>
              <li><strong>अयोगवाहाः (2):</strong> अनुस्वारः (ं), विसर्गः (ः)।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "संस्कृत-वर्णमालायां कति स्वराः भवन्ति (How many vowels are there in Sanskrit Varnamala)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11" },
            { id: "b", text: "13" },
            { id: "c", text: "25" },
            { id: "d", text: "33" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "संस्कृत वर्णमाला में 5 ह्रस्व (अ, इ, उ, ऋ, ऌ) और 8 दीर्घ (आ, ई, ऊ, ॠ, ए, ऐ, ओ, औ) कुल 13 स्वर होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कमलम्' पदस्य शुद्धः वर्ण-विच्छेदः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क + म + ल + म्" },
            { id: "b", text: "क् + अ + म् + अ + ल् + अ + म्" },
            { id: "c", text: "क् + आ + म् + अ + ल् + अ + म्" },
            { id: "d", text: "क् + अ + म् + ल् + अ + म" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "प्रत्येक व्यञ्जन हलन्त् होता है तथा उसमें जुड़ा 'अ' अलग लिखा जाता है: क् + अ + म् + अ + ल् + अ + म्।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "श्, ष्, स्, ह् — एते चत्वारः 'ऊष्म-व्यञ्जनानि' कथ्यन्ते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। श्, ष्, स्, ह् के उच्चारण में मुख से गर्म (ऊष्म) वायु निकलती है, अतः ये ऊष्म वर्ण कहलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु के वर्णाः 'ह्रस्व-स्वराः' सन्ति? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अ" },
            { id: "b", text: "इ" },
            { id: "c", text: "ऋ" },
            { id: "d", text: "ओ" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अ, इ, उ, ऋ, ऌ ह्रस्व (एकमात्रिक) स्वर हैं, जबकि 'ओ' दीर्घ (द्विमात्रिक) स्वर है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "व्यञ्जन-वर्गीकरणानुसारं 'च-वर्गस्य' (च्, छ्, ज्, झ्, ञ्) तथा 'त-वर्गस्य' (त्, थ्, द्, ध्, न्) उच्चारण-स्थाने क्रमशः के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कण्ठः तथा ओष्ठौ" },
            { id: "b", text: "तालु तथा दन्ताः" },
            { id: "c", text: "मूर्धा तथा नासिका" },
            { id: "d", text: "दन्ताः तथा कण्ठः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "च-वर्ग का उच्चारण-स्थान तालु (तालव्य) और त-वर्ग का उच्चारण-स्थान दन्त (दन्त्य) होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'प् + उ + स् + त् + अ + क् + अ + म्' — वर्ण-संयोजनेन कः शुद्धः शब्दः भवति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पुस्तकः" },
            { id: "b", text: "पुस्तकम्" },
            { id: "c", text: "पुष्पम्" },
            { id: "d", text: "पुस्तका" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "स् + त् + अ = स्त तथा क् + अ + म् = कम्; अतः संयोजन से 'पुस्तकम्' शब्द बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मृगः' पदस्य शुद्धः वर्ण-विच्छेदः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "म् + र् + इ + ग् + अः" },
            { id: "b", text: "म् + ऋ + ग् + अः" },
            { id: "c", text: "मृ + ग + अः" },
            { id: "d", text: "म् + ऋ + ग् + अ + ह्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'मृ' में स्वर 'ऋ' जुड़ा है और विसर्ग (ः) अंतिम स्वर 'अ' के साथ जुड़कर 'अः' बनता है: म् + ऋ + ग् + अः।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "य्, र्, ल्, व् — एते चत्वारः वर्णाः 'स्पर्श-व्यञ्जनानि' कथ्यन्ते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। य्, र्, ल्, व् 'अन्तःस्थ-व्यञ्जनानि' कहलाते हैं; क-वर्ग से प-वर्ग तक के 25 वर्ण स्पर्श-व्यञ्जन होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अधोलिखितेषु के वर्णाः 'दीर्घ-स्वराः' सन्ति? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आ" },
            { id: "b", text: "ई" },
            { id: "c", text: "औ" },
            { id: "d", text: "ऋ" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "आ, ई, ऊ, ॠ, ए, ऐ, ओ, औ ये 8 दीर्घ स्वर हैं; 'ऋ' ह्रस्व स्वर है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 2
    // =========================================================================
    {
      title: "संयुक्त-व्यञ्जनानि",
      description:
        "द्वितीयः पाठः — दो व्यञ्जनों के मेल से बनने वाले संयुक्ताक्षर (क्ष, त्र, ज्ञ, श्र, द्य, द्व), रेफ तथा पदेन र-कार का ज्ञान।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं मुख्य नियमः (Introduction &amp; Core Concept)</h2>
        <p>जब <strong>दो या अधिक व्यञ्जन</strong> बिना किसी बीच के स्वर के आपस में जुड़कर एक नया संयुक्त रूप बनाते हैं, तो उसे <strong>संयुक्त-व्यञ्जन (संयुक्ताक्षर)</strong> कहते हैं। प्रथम व्यञ्जन स्वर-रहित (हलन्त्) होता है और अंतिम व्यञ्जन में स्वर जुड़ा रहता है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">संयुक्त-व्यञ्जन सूत्रम् (Formula)</span>
          <p><span class="note-formula">व्यञ्जन₁ (हलन्त्) + व्यञ्जन₂ (हलन्त्) + स्वरः = संयुक्त-व्यञ्जनम्</span></p>
          <p>उदाहरणम्: <span class="note-formula">क् + ष् + अ = क्ष</span> &nbsp;|&nbsp; <span class="note-formula">त् + र् + अ = त्र</span> &nbsp;|&nbsp; <span class="note-formula">ज् + ञ् + अ = ज्ञ</span> &nbsp;|&nbsp; <span class="note-formula">श् + र् + अ = श्र</span></p>
        </div>

        <h2>2. प्रमुख संयुक्ताक्षर-तालिका (Major Conjunct Consonants)</h2>
        <table>
          <thead>
            <tr>
              <th>संयुक्ताक्षरम्</th>
              <th>घटक-वर्णाः (Components)</th>
              <th>संस्कृत-शब्दाः</th>
              <th>अर्थः (Meaning)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">क्ष</span></td>
              <td>क् + ष् + अ</td>
              <td>कक्षा, वृक्षः, क्षमा</td>
              <td>Class, Tree, Forgiveness</td>
            </tr>
            <tr>
              <td><span class="note-formula">त्र</span></td>
              <td>त् + र् + अ</td>
              <td>नेत्रम्, पत्रम्, मित्रम्</td>
              <td>Eye, Leaf/Letter, Friend</td>
            </tr>
            <tr>
              <td><span class="note-formula">ज्ञ</span></td>
              <td>ज् + ञ् + अ</td>
              <td>ज्ञानम्, विज्ञानम्, आज्ञा</td>
              <td>Knowledge, Science, Command</td>
            </tr>
            <tr>
              <td><span class="note-formula">श्र</span></td>
              <td>श् + र् + अ</td>
              <td>श्रमः, आश्रमः, श्रेष्ठः</td>
              <td>Labour, Hermitage, Best</td>
            </tr>
            <tr>
              <td><span class="note-formula">द्य</span></td>
              <td>द् + य् + अ</td>
              <td>विद्यालयः, अद्य, उद्यमः</td>
              <td>School, Today, Effort</td>
            </tr>
            <tr>
              <td><span class="note-formula">द्व</span></td>
              <td>द् + व् + अ</td>
              <td>द्वारम्, विद्वान्, द्वे</td>
              <td>Door, Scholar, Two</td>
            </tr>
            <tr>
              <td><span class="note-formula">क्त / न्त / स्त</span></td>
              <td>क्+त्+अ / न्+त्+अ / स्+त्+अ</td>
              <td>भक्तः, पठन्ति, हस्तः</td>
              <td>Devotee, They read, Hand</td>
            </tr>
          </tbody>
        </table>

        <h3>'र्' के विशेष रूप: रेफ (र्) तथा पदेन (्र / ्र)</h3>
        <div class="note-box note-box-violet">
          <span class="note-box-title">रेफ एवं पदेन में अन्तर (Difference between Repha &amp; Padena)</span>
          <ul>
            <li><strong>रेफ (ऊपर लगने वाला र्):</strong> जब <strong>'र्'</strong> स्वर-रहित होकर किसी व्यञ्जन से <em>पहले</em> आता है, तो वह अगले वर्ण के ऊपर लगता है। जैसे: <span class="note-formula">सूर्यः (स् + ऊ + र् + य् + अः)</span>, <span class="note-formula">पर्वतः</span>, <span class="note-formula">कर्म</span>।</li>
            <li><strong>पदेन (नीचे लगने वाला ्र / ्र):</strong> जब कोई स्वर-रहित व्यञ्जन पहले हो और <strong>'र्'</strong> <em>बाद</em> में आये, तो 'र्' नीचे लगता है। जैसे: <span class="note-formula">चक्रम् (क् + र्)</span>, <span class="note-formula">प्राणः (प् + र्)</span>, <span class="note-formula">राष्ट्रम् (ट् + र्)</span>।</li>
          </ul>
        </div>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः (Solved Examples)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — संयुक्ताक्षर का वर्ण-विच्छेदः</span>
          <p><strong>प्रश्नः:</strong> <em>'मित्रम्'</em> तथा <em>'ज्ञानम्'</em> का वर्ण-विच्छेद कीजिए।</p>
          <p><strong>हलम्:</strong></p>
          <ul>
            <li><span class="note-formula">मित्रम् = म् + इ + त् + र् + अ + म्</span> (यहाँ त्र = त् + र् + अ)</li>
            <li><span class="note-formula">ज्ञानम् = ज् + ञ् + आ + न् + अ + म्</span> (यहाँ ज्ञा = ज् + ञ् + आ)</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 2 — रेफ व पदेन पहचानना</span>
          <p><strong>प्रश्नः:</strong> <em>'सूर्यः'</em> और <em>'चक्रम्'</em> में 'र्' की स्थिति बताइए।</p>
          <p><strong>हलम्:</strong> 'सूर्यः' में 'र्' आधा है और 'य्' से पहले आता है (<strong>रेफ</strong>); 'चक्रम्' में 'क्' आधा है और 'र्' पूरा है (<strong>पदेन</strong>: <span class="note-formula">क् + र् + अ = क्र</span>)।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 3 — संयुक्ताक्षर संयोजनम्</span>
          <p><strong>प्रश्नः:</strong> रिक्त-स्थान में शुद्ध संयुक्ताक्षर शब्द लिखें: (क) व् + इ + द् + य् + आ = ___ (ख) क् + अ + क् + ष् + आ = ___।</p>
          <p><strong>हलम्:</strong> (क) <strong>विद्या</strong> &nbsp;|&nbsp; (ख) <strong>कक्षा</strong>।</p>
        </div>

        <h2>4. परीक्षा-सावधानी (Common Errors &amp; Summary)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">महत्वपूर्ण संकेत (Exam Tip)</span>
          <ul>
            <li>अधिकतर विद्यार्थी <strong>'ज्ञ'</strong> को 'ग् + य्' समझ लेते हैं, जो अशुद्ध है। शुद्ध संस्कृत में <span class="note-formula">ज्ञ = ज् + ञ् + अ</span> होता है।</li>
            <li><strong>'श्र'</strong> में <span class="note-formula">श्</span> (तालव्य श) + <span class="note-formula">र्</span> होता है, न कि 'स् + र्'।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'ज्ञ' संयुक्त-व्यञ्जनं केन मेलनेन भवति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ग् + य् + अ" },
            { id: "b", text: "ज् + ञ् + अ" },
            { id: "c", text: "द् + य् + अ" },
            { id: "d", text: "ज् + न् + अ" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'ज्ञ' संयुक्ताक्षर 'ज् + ञ् + अ' के संयोग से बनता है (जैसे ज्ञानम्, विज्ञानम्)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सूर्यः' पदे प्रयुक्तः 'र्' (रेफः) कस्मात् वर्णात् पूर्वं उच्चारितः भवति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'स्' वर्णात् पूर्वम्" },
            { id: "b", text: "'य्' वर्णात् पूर्वम्" },
            { id: "c", text: "'य्' वर्णात् पश्चात्" },
            { id: "d", text: "शब्दान्ते" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सूर्यः = स् + ऊ + र् + य् + अः। अतः रेफ 'र्' का उच्चारण 'य्' से पहले होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'क्ष' संयुक्त-व्यञ्जनं 'क् + ष् + अ' इति वर्णैः निर्मितं भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। क् और ष् के संयोग से 'क्ष' संयुक्ताक्षर बनता है (जैसे वृक्षः, कक्षा)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु शुद्ध-संयुक्ताक्षर-समीकरणानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "त्र = त् + र् + अ" },
            { id: "b", text: "श्र = श् + र् + अ" },
            { id: "c", text: "द्य = द् + य् + अ" },
            { id: "d", text: "क्ष = क् + स् + अ" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b) और (c) शुद्ध हैं; (d) अशुद्ध है क्योंकि क्ष = क् + ष् + अ होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अधोलिखितेषु कस्मिन् पदे 'पदेन-र्' (नीचे लगने वाला र-कारः) प्रयुक्तः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सूर्यः" },
            { id: "b", text: "पर्वतः" },
            { id: "c", text: "चक्रम्" },
            { id: "d", text: "कर्म" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'चक्रम्' में 'क्' स्वर-रहित है और 'र्' बाद में आता है (क् + र् + अ = क्र), अतः यहाँ पदेन र-कार है; शेष तीनों में रेफ (ऊपर र्) है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मित्रम्' पदस्य शुद्धः वर्ण-विच्छेदः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "म् + इ + त् + र् + अ + म्" },
            { id: "b", text: "म् + ई + त्र + म्" },
            { id: "c", text: "म् + इ + त् + अ + र् + म्" },
            { id: "d", text: "मि + त् + र् + अम्" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "संयुक्ताक्षर त्र = त् + र् + अ होता है, अतः मित्रम् = म् + इ + त् + र् + अ + म्।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'द्वारम्', 'आश्रमः' तथा 'अद्य' पदेषु क्रमशः कौ संयुक्ताक्षरौ स्तः तथा 'अद्य' पदस्य कः अर्थः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'द्व' व 'श्र'; 'अद्य' = आज (Today)" },
            { id: "b", text: "'द्य' व 'त्र'; 'अद्य' = कल (Tomorrow)" },
            { id: "c", text: "'क्ष' व 'ज्ञ'; 'अद्य' = द्वार (Door)" },
            { id: "d", text: "'क्त' व 'स्त'; 'अद्य' = मित्र (Friend)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "द्वारम् में 'द्व' (द्+व्+अ), आश्रमः में 'श्र' (श्+र्+अ), तथा 'अद्य' (अ+द्+य्+अ) का अर्थ 'आज' (Today) होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'सूर्यः' तथा 'पर्वतः' शब्दयोः ऊपरि स्थितः 'र्' (रेफः) स्वर-सहितः (पूर्णः) भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। रेफ वाला 'र्' स्वयं स्वर-रहित (हलन्त्/आधा) होता है और अगले वर्ण के ऊपर लगता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अधोलिखितेषु 'पदेन र-कार' युक्तानि शुद्धानि पदानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चक्रम्" },
            { id: "b", text: "प्राणः" },
            { id: "c", text: "राष्ट्रम्" },
            { id: "d", text: "पर्वतः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चक्रम् (क्+र्), प्राणः (प्+र्), और राष्ट्रम् (ट्+र्) में पदेन र-कार है; 'पर्वतः' में ऊपर रेफ (र्) है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 3
    // =========================================================================
    {
      title: "एषः कः ? एषा का ? एतत् किम् ?",
      description:
        "तृतीयः पाठः — निकट एवं दूर के लिए पुल्लिंग, स्त्रीलिंग व नपुंसकलिंग सर्वनाम (एषः/सः, एषा/सा, एतत्/तत्) तथा प्रश्नवाचक पद।",
      htmlContent: `
        <h2>1. पाठपरिचयः (Learning Objectives &amp; Overview)</h2>
        <p>संस्कृत में वस्तुओं, व्यक्तियों और प्राणियों की ओर संकेत करने के लिए लिंग (Gender) और दूरी के अनुसार अलग-अलग <strong>सर्वनाम शब्दों</strong> का प्रयोग किया जाता है। इस पाठ में हम <strong>निकट (This: एषः / एषा / एतत्)</strong> और <strong>दूर (That: सः / सा / तत्)</strong> तथा <strong>प्रश्नवाचक शब्दों (कः / का / किम्)</strong> का प्रयोग सीखेंगे।</p>

        <h2>2. सर्वनाम-सारणी (Pronouns across Three Genders)</h2>
        <table>
          <thead>
            <tr>
              <th>लिङ्गम् (Gender)</th>
              <th>निकट (This / ये)</th>
              <th>दूर (That / वह)</th>
              <th>प्रश्नः (Who / What)</th>
              <th>वाक्य-उदाहरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>पुल्लिंगम्</strong> (Masculine)</td>
              <td><span class="note-formula">एषः</span> (एकवचन) / एते (बहु.)</td>
              <td><span class="note-formula">सः</span> (एकवचन) / ते (बहु.)</td>
              <td><span class="note-formula">कः ?</span> / के ?</td>
              <td>एषः कः ? एषः छात्रः। सः गजः।</td>
            </tr>
            <tr>
              <td><strong>स्त्रीलिंगम्</strong> (Feminine)</td>
              <td><span class="note-formula">एषा</span> (एकवचन) / एताः (बहु.)</td>
              <td><span class="note-formula">सा</span> (एकवचन) / ताः (बहु.)</td>
              <td><span class="note-formula">का ?</span> / काः ?</td>
              <td>एषा का ? एषा बालिका। सा दोला।</td>
            </tr>
            <tr>
              <td><strong>नपुंसकलिंगम्</strong> (Neuter)</td>
              <td><span class="note-formula">एतत्</span> (एकवचन) / एतानि (बहु.)</td>
              <td><span class="note-formula">तत्</span> (एकवचन) / तानि (बहु.)</td>
              <td><span class="note-formula">किम् ?</span> / कानि ?</td>
              <td>एतत् किम् ? एतत् पुष्पम्। तत् फलम्।</td>
            </tr>
          </tbody>
        </table>

        <h2>3. पाठ-संवादः एवं शब्दार्थः (Text Sentences &amp; Vocabulary)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सरल-संवादः (Simple Sanskrit Dialogue)</span>
          <p><strong>शिक्षकः:</strong> <span class="note-formula">एषः कः ?</span> &nbsp;&rarr;&nbsp; <strong>छात्रः:</strong> एषः चषकः। (यह क्या है? यह गिलास है।)<br/>
          <strong>शिक्षकः:</strong> <span class="note-formula">सः कः ?</span> &nbsp;&rarr;&nbsp; <strong>छात्रः:</strong> सः सौचिकः। (वह कौन है? वह दर्जी है।)<br/>
          <strong>शिक्षिका:</strong> <span class="note-formula">एषा का ?</span> &nbsp;&rarr;&nbsp; <strong>छात्रा:</strong> एषा दोला। (यह क्या है? यह झूला है।)<br/>
          <strong>शिक्षिका:</strong> <span class="note-formula">तत् किम् ?</span> &nbsp;&rarr;&nbsp; <strong>छात्रा:</strong> तत् खनित्रम्। (वह क्या है? वह कुदाल है।)</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>लिङ्गम्</th>
              <th>अर्थः (Meaning)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">चषकः / सौचिकः / शुकः</span></td>
              <td>पुल्लिंगम् (अ-कारान्त + विसर्गः)</td>
              <td>गिलास / दर्जी / तोता</td>
            </tr>
            <tr>
              <td><span class="note-formula">दोला / घटिका / उत्पीठिका</span></td>
              <td>स्त्रीलिंगम् (आ-कारान्त)</td>
              <td>झूला / घड़ी / मेज़</td>
            </tr>
            <tr>
              <td><span class="note-formula">खनित्रम् / छत्रम् / व्यजनम्</span></td>
              <td>नपुंसकलिंगम् (अम्-अन्त)</td>
              <td>कुदाल / छाता / पंखा</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Examples)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — उचित सर्वनाम चुनना</span>
          <p><strong>प्रश्नः:</strong> रिक्त-स्थाने उचितं सर्वनाम पूरयत: (क) ___ घटिका अस्ति। (निकट) (ख) ___ वृक्षः अस्ति। (दूर) (ग) ___ पुस्तकम् अस्ति। (निकट)</p>
          <p><strong>हलम्:</strong> (क) घटिका स्त्रीलिंग है &rarr; <span class="note-formula">एषा</span> घटिका अस्ति। (ख) वृक्षः पुल्लिंग है &rarr; <span class="note-formula">सः</span> वृक्षः अस्ति। (ग) पुस्तकम् नपुंसकलिंग है &rarr; <span class="note-formula">एतत्</span> पुस्तकम् अस्ति।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — प्रश्न-निर्माणम् (Making Questions)</span>
          <p><strong>प्रश्नः:</strong> उत्तरों के लिए प्रश्न लिखिए: (क) सः कृषकः। (ख) सा कोकिला। (ग) तत् कमलम्।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">सः कः ?</span> &nbsp;|&nbsp; (ख) <span class="note-formula">सा का ?</span> &nbsp;|&nbsp; (ग) <span class="note-formula">तत् किम् ?</span></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — बहुवचन-परिवर्तनम्</span>
          <p><strong>प्रश्नः:</strong> बहुवचन में बदलिए: (क) एषः बालकः &nbsp;(ख) एषा माला &nbsp;(ग) एतत् फलम्।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">एते बालकाः</span> &nbsp;|&nbsp; (ख) <span class="note-formula">एताः मालाः</span> &nbsp;|&nbsp; (ग) <span class="note-formula">एतानि फलानि</span>।</p>
        </div>

        <h2>5. सावधानी (Common Mistakes)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">लिङ्ग-पहचान की सरल युक्ति</span>
          <ul>
            <li>संस्कृत में वस्तु का लिंग उसके <strong>शब्द-रूप</strong> से तय होता है, न कि केवल जीवित/निर्जीव होने से! जैसे <em>'चषकः'</em> (गिलास) पुल्लिंग है, <em>'घटिका'</em> (घड़ी) स्त्रीलिंग है और <em>'फलम्'</em> (फल) नपुंसकलिंग है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'___ घटिका अस्ति।' (यह घड़ी है — निकट के लिए) रिक्तस्थाने उचितं सर्वनामपदं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एषः" },
            { id: "b", text: "एषा" },
            { id: "c", text: "एतत्" },
            { id: "d", text: "सः" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'घटिका' आ-कारान्त स्त्रीलिंग शब्द है, अतः निकट के लिए 'एषा' का प्रयोग होगा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'तत् ___ ?' (वह क्या है?) — नपुंसकलिंग-प्रश्नार्थे किम् उचितं पदम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कः" },
            { id: "b", text: "का" },
            { id: "c", text: "किम्" },
            { id: "d", text: "के" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "नपुंसकलिंग एकवचन में प्रश्न पूछने के लिए 'किम्' का प्रयोग होता है (जैसे तत् किम् ? तत् पुष्पम्)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सः, सा, तत्' इत्येते सर्वनामशब्दाः दूरस्थ-वस्तुनः निर्देशाय प्रयुज्यन्ते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। 'सः/सा/तत्' का अर्थ 'वह' (दूर) तथा 'एषः/एषा/एतत्' का अर्थ 'यह' (निकट) होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु शुद्ध-लिङ्ग-सर्वनाम-युग्मानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "एषः मयूरः (पुल्लिंगम्)" },
            { id: "b", text: "एषा कोकिला (स्त्रीलिंगम्)" },
            { id: "c", text: "एतत् छत्रम् (नपुंसकलिंगम्)" },
            { id: "d", text: "एषः पुस्तकम् (पुल्लिंगम्)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), (c) सही मेल हैं; 'पुस्तकम्' नपुंसकलिंग है, अतः उसके साथ 'एतत्' आना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'चषकः', 'सौचिकः' तथा 'खनित्रम्' पदानां क्रमशः शुद्धानि अर्थानि कानि सन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गिलास, दर्जी, कुदाल" },
            { id: "b", text: "घड़ी, मेज़, छाता" },
            { id: "c", text: "तोता, झूला, पंखा" },
            { id: "d", text: "कमल, पुस्तक, वृक्ष" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "चषकः = गिलास (Glass), सौचिकः = दर्जी (Tailor), और खनित्रम् = कुदाल (Spade)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'एषः बालकः' तथा 'एतत् फलम्' पदयोः शुद्धे बहुवचन-रूपे क्रमशः के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एते बालकाः तथा एतानि फलानि" },
            { id: "b", text: "एताः बालकाः तथा एते फलानि" },
            { id: "c", text: "एषः बालकौ तथा एतानि फले" },
            { id: "d", text: "ते बालकाः तथा ताः फलानि" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "निकटवाचक पुल्लिंग बहुवचन में 'एते बालकाः' और नपुंसकलिंग बहुवचन में 'एतानि फलानि' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'सा कोकिला।' तथा 'सः कृषकः।' वाक्ययोः कृते क्रमशः शुद्धौ प्रश्नौ कौ स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'सा का ?' तथा 'सः कः ?'" },
            { id: "b", text: "'सा किम् ?' तथा 'सः का ?'" },
            { id: "c", text: "'एषा कः ?' तथा 'तत् किम् ?'" },
            { id: "d", text: "'ताः काः ?' तथा 'ते के ?'" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "स्त्रीलिंग एकवचन प्रश्न के लिए 'का ?' (सा का ?) और पुल्लिंग एकवचन के लिए 'कः ?' (सः कः ?) प्रयुक्त होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "संस्कृते वस्तुनां लिङ्गं केवलं तस्य सजीव-निर्जीव-भावेन एव निश्चीयते, न तु शब्द-रूपेण।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। संस्कृत में लिंग शब्द के रूप/प्रकृति से तय होता है—जैसे निर्जीव 'चषकः' पुल्लिंग है और 'घटिका' स्त्रीलिंग।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अधोलिखितेषु 'नपुंसकलिंग' (अम्-अन्त) शब्दान् चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "छत्रम् (छाता)" },
            { id: "b", text: "व्यजनम् (पंखा)" },
            { id: "c", text: "खनित्रम् (कुदाल)" },
            { id: "d", text: "उत्पीठिका (मेज़)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "छत्रम्, व्यजनम् और खनित्रम् नपुंसकलिंग शब्द हैं; 'उत्पीठिका' आ-कारान्त स्त्रीलिंग शब्द है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4
    // =========================================================================
    {
      title: "अहं च त्वं च",
      description:
        "चतुर्थः पाठः — उत्तमपुरुषः (अहम्, आवाम्, वयम्) एवं मध्यमपुरुषः (त्वम्, युवाम्, यूयम्) तथा लट् लकार-क्रियापदानां मेलनम्।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं संवाद-पाठः (Introduction &amp; Text)</h2>
        <p><strong>"अहं च त्वं च"</strong> (मैं और तुम) पाठ में हम बोलने वाले (<strong>अहम् = मैं / उत्तमपुरुष</strong>) और सुनने वाले (<strong>त्वम् = तुम / मध्यमपुरुष</strong>) के सर्वनाम रूपों और उनके साथ जुड़ने वाली वर्तमान काल (<strong>लट् लकार</strong>) की क्रियाओं का प्रयोग सीखते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सरल-संभाषणम् (Dialogue Practice)</span>
          <p><span class="note-formula">अहं छात्रः अस्मि। अहं संस्कृतं पठामि।</span> (मैं छात्र हूँ। मैं संस्कृत पढ़ता हूँ।)<br/>
          <span class="note-formula">त्वं बालकः असि। त्वं विद्यालयं गच्छसि।</span> (तुम बालक हो। तुम विद्यालय जाते हो।)<br/>
          <span class="note-formula">आवां क्रीडावः। युवां लिखथः।</span> (हम दोनों खेलते हैं। तुम दोनों लिखते हो।)<br/>
          <span class="note-formula">वयं नमामः। यूयं हसथ।</span> (हम सब नमस्कार करते हैं। तुम सब हँसते हो।)</p>
        </div>

        <h2>2. कर्ता-क्रिया तालिका — लट् लकारः (Pronoun + Verb Agreement)</h2>
        <p>संस्कृत में कर्ता जिस <strong>पुरुष</strong> और <strong>वचन</strong> का होता है, क्रिया भी उसी पुरुष और वचन की होती है (लिङ्ग बदलने से क्रिया नहीं बदलती)।</p>
        <table>
          <thead>
            <tr>
              <th>पुरुषः (Person)</th>
              <th>एकवचनम् (Singular)</th>
              <th>द्विवचनम् (Dual)</th>
              <th>बहुवचनम् (Plural)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>उत्तमपुरुषः (1st Person)</strong><br/><em>अस्मद् + पठ् / अस्</em></td>
              <td><span class="note-formula">अहम्</span> (मैं)<br/>पठामि / अस्मि</td>
              <td><span class="note-formula">आवाम्</span> (हम दोनों)<br/>पठावः / स्वः</td>
              <td><span class="note-formula">वयम्</span> (हम सब)<br/>पठामः / स्मः</td>
            </tr>
            <tr>
              <td><strong>मध्यमपुरुषः (2nd Person)</strong><br/><em>युष्मद् + पठ् / अस्</em></td>
              <td><span class="note-formula">त्वम्</span> (तुम)<br/>पठसि / असि</td>
              <td><span class="note-formula">युवाम्</span> (तुम दोनों)<br/>पठथः / स्थः</td>
              <td><span class="note-formula">यूयम्</span> (तुम सब)<br/>पठथ / स्थ</td>
            </tr>
            <tr>
              <td><strong>प्रथमपुरुषः (3rd Person)</strong><br/><em>सः/सा/बालकः + पठ् / अस्</em></td>
              <td><span class="note-formula">सः / सा</span> (वह)<br/>पठति / अस्ति</td>
              <td><span class="note-formula">तौ / ते</span> (वे दोनों)<br/>पठतः / स्तः</td>
              <td><span class="note-formula">ते / ताः</span> (वे सब)<br/>पठन्ति / सन्ति</td>
            </tr>
          </tbody>
        </table>

        <h2>3. शब्दार्थ-कोशः (Key Verbs &amp; Pronouns)</h2>
        <table>
          <thead>
            <tr>
              <th>धातुः / पदम्</th>
              <th>अर्थः (Meaning)</th>
              <th>उत्तमपुरुष एकवचन</th>
              <th>मध्यमपुरुष एकवचन</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">पठ्</span></td>
              <td>पढ़ना / To read</td>
              <td>अहं पठामि</td>
              <td>त्वं पठसि</td>
            </tr>
            <tr>
              <td><span class="note-formula">गम् (गच्छ्)</span></td>
              <td>जाना / To go</td>
              <td>अहं गच्छामि</td>
              <td>त्वं गच्छसि</td>
            </tr>
            <tr>
              <td><span class="note-formula">अस्</span></td>
              <td>होना / To be</td>
              <td>अहम् अस्मि</td>
              <td>त्वम् असि</td>
            </tr>
            <tr>
              <td><span class="note-formula">लिख्</span></td>
              <td>लिखना / To write</td>
              <td>अहं लिखामि</td>
              <td>त्वं लिखसि</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Examples)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — कर्ता के अनुसार क्रिया चुनें</span>
          <p><strong>प्रश्नः:</strong> रिक्त-स्थान भरिए: (क) अहं फलम् ___। (खादामि/खादसि) (ख) वयं गीतं ___। (गायामि/गायामः) (ग) त्वं कुत्र ___? (गच्छति/गच्छसि)</p>
          <p><strong>हलम्:</strong> (क) अहम् (उत्तम-एकवचन) &rarr; <span class="note-formula">खादामि</span>। (ख) वयम् (उत्तम-बहुवचन) &rarr; <span class="note-formula">गायामः</span>। (ग) त्वम् (मध्यम-एकवचन) &rarr; <span class="note-formula">गच्छसि</span>।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — संस्कृत में अनुवाद (Translation)</span>
          <p><strong>प्रश्नः:</strong> संस्कृत में अनुवाद कीजिए: (क) हम सब भारत के छात्र हैं। (ख) तुम दोनों लिखते हो।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">वयं भारतस्य छात्राः स्मः।</span> &nbsp;|&nbsp; (ख) <span class="note-formula">युवां लिखथः।</span></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — वचन-परिवर्तनम्</span>
          <p><strong>प्रश्नः:</strong> 'अहं नृत्यं पश्यामि।' को बहुवचन में बदलिए।</p>
          <p><strong>हलम्:</strong> अहम् &rarr; वयम्, पश्यामि &rarr; पश्यामः &rarr; <span class="note-formula">वयं नृत्यं पश्यामः।</span></p>
        </div>

        <h2>5. परीक्षा उपयोगी संकेत (Exam Tips)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">स्मरणीय नियम (Golden Rule)</span>
          <ul>
            <li><strong>अहम्</strong> के साथ सदा <strong>-मि</strong> (पठामि, अस्मि), <strong>आवाम्</strong> के साथ <strong>-वः</strong> (पठावः, स्वः) और <strong>वयम्</strong> के साथ <strong>-मः</strong> (पठामः, स्मः) आता है।</li>
            <li><strong>त्वम्</strong> के साथ सदा <strong>-सि</strong> (पठसि, असि) आता है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'अहं पुस्तकं ___।' — रिक्तस्थाने शुद्धं क्रियापदं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पठति" },
            { id: "b", text: "पठसि" },
            { id: "c", text: "पठामि" },
            { id: "d", text: "पठामः" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'अहम्' उत्तमपुरुष एकवचन का कर्ता है, अतः इसके साथ उत्तमपुरुष एकवचन की क्रिया 'पठामि' आएगी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'यूयम्' इति सर्वनामपदस्य कः अर्थः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हम सब (We all)" },
            { id: "b", text: "तुम सब (You all)" },
            { id: "c", text: "वे सब (They all)" },
            { id: "d", text: "तुम दोनों (You two)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "युष्मद् (मध्यमपुरुष) के तीन रूप हैं: त्वम् (तुम), युवाम् (तुम दोनों), यूयम् (तुम सब)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृते 'अहम्' तथा 'त्वम्' पदयोः लिङ्गभेदेन (पुल्लिंग-स्त्रीलिंग) रूपपरिवर्तनं न भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। अस्मद् (अहम्) और युष्मद् (त्वम्) सर्वनाम तीनों लिंगों में समान रहते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शुद्धानि कर्ता-क्रिया वाक्यानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "त्वं विद्यालयं गच्छसि।" },
            { id: "b", text: "वयं भारतस्य छात्राः स्मः।" },
            { id: "c", text: "आवां संस्कृतं पठावः।" },
            { id: "d", text: "अहं क्रीडाङ्गणे खेलति।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b) और (c) शुद्ध हैं; (d) में 'अहम्' के साथ 'खेलति' नहीं, बल्कि 'खेलामि' होना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'वयं गीतं ___।' (गाते हैं) तथा 'युवां ___।' (लिखते हो) — रिक्तस्थानयोः शुद्धे क्रियापदे के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गायामि तथा लिखथ" },
            { id: "b", text: "गायामः तथा लिखथः" },
            { id: "c", text: "गायति तथा लिखसि" },
            { id: "d", text: "गायावः तथा लिखथः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'वयम्' (उत्तमपुरुष बहुवचन) के साथ 'गायामः' और 'युवाम्' (मध्यमपुरुष द्विवचन) के साथ 'लिखथः' क्रियापद प्रयुक्त होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'हम दोनों खेलते हैं।' — अस्य वाक्यस्य शुद्धः संस्कृत-अनुवादः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अहं क्रीडामि।" },
            { id: "b", text: "आवां क्रीडावः।" },
            { id: "c", text: "वयं क्रीडामः।" },
            { id: "d", text: "युवां क्रीडथः।" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'हम दोनों' के लिए 'आवाम्' (उत्तमपुरुष द्विवचन) तथा क्रिया 'क्रीडावः' का प्रयोग होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अहं नृत्यं पश्यामि।' इति वाक्यस्य शुद्धं बहुवचन-परिवर्तनं किम् भविष्यति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वयं नृत्यं पश्यामः।" },
            { id: "b", text: "आवां नृत्यं पश्यावः।" },
            { id: "c", text: "यूयं नृत्यं पश्यथ।" },
            { id: "d", text: "ते नृत्यं पश्यन्ति।" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'अहम्' का बहुवचन 'वयम्' और 'पश्यामि' का बहुवचन 'पश्यामः' होता है: वयं नृत्यं पश्यामः।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'त्वम्' कर्ता के साथ लट् लकार में क्रिया के अन्त में '-मि' जुड़ता है (यथा 'त्वं पठामि')।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'त्वम्' मध्यमपुरुष एकवचन है, अतः इसके साथ सदा '-सि' जुड़ता है (त्वं पठसि); '-मि' केवल 'अहम्' के साथ आता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अस्' (होना) धातोः लट् लकारस्य शुद्धानि कर्ता-क्रिया-युग्मानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अहम् अस्मि" },
            { id: "b", text: "त्वम् असि" },
            { id: "c", text: "वयं स्मः" },
            { id: "d", text: "यूयम् अस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अहम् अस्मि, त्वम् असि और वयं स्मः शुद्ध हैं; 'यूयम्' के साथ 'स्थ' आता है, 'अस्ति' नहीं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5
    // =========================================================================
    {
      title: "आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः",
      description:
        "पञ्चमः पाठः — सुभाषित-श्लोकाः (आलस्य का त्याग, उद्यम का महत्व, समय का सदुपयोग एवं मधुर वाणी) अन्वय-शब्दार्थसहितम्।",
      htmlContent: `
        <h2>1. पाठपरिचयः (Introduction to Subhashitas)</h2>
        <p><strong>सुभाषित</strong> का अर्थ है — <em>"सु + भाषितम्"</em> अर्थात् सुन्दर, सत्य और जीवन को दिशा देने वाले वचन। इस पाठ का शीर्षक भर्तृहरि के नीतिशतक के प्रसिद्ध श्लोक से लिया गया है, जो हमें सिखाता है कि <strong>आलस्य</strong> मनुष्य के शरीर में रहने वाला सबसे बड़ा शत्रु है और <strong>परिश्रम (उद्यम)</strong> ही हमारा सच्चा मित्र है।</p>

        <h2>2. श्लोक-पाठः, अन्वयः एवं भावार्थः (Shlokas &amp; Anvaya)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">श्लोकः 1 — आलस्यं महान् रिपुः</span>
          <p><span class="note-formula">आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः।<br/>नास्त्युद्यमसमो बन्धुः कृत्वा यं नावसीदति॥</span></p>
          <p><strong>अन्वयः:</strong> मनुष्याणां शरीरस्थः आलस्यं हि महान् रिपुः (अस्ति)। उद्यमसमः बन्धुः न अस्ति, यं कृत्वा (मनुष्यः) न अवसीदति।</p>
          <p><strong>भावार्थः:</strong> निश्चय ही आलस्य मनुष्यों के शरीर में स्थित सबसे बड़ा शत्रु है। परिश्रम के समान कोई मित्र नहीं है, जिसे करके मनुष्य कभी दुःखी या निराश नहीं होता।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">श्लोकः 2 — उद्यमेन सिद्धिः</span>
          <p><span class="note-formula">उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः।<br/>न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः॥</span></p>
          <p><strong>अन्वयः:</strong> कार्याणि हि उद्यमेन सिध्यन्ति, मनोरथैः न। सुप्तस्य सिंहस्य मुखे मृगाः न हि प्रविशन्ति।</p>
          <p><strong>भावार्थः:</strong> सभी कार्य कठिन परिश्रम से ही पूरे होते हैं, केवल मन में इच्छा करने से नहीं—जैसे सोते हुए शेर के मुँह में हिरन स्वयं प्रवेश नहीं करते।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">श्लोकः 3 — मधुर-वाणी एवं काल-सदुपयोगः</span>
          <p><span class="note-formula">श्वः कार्यमद्य कुर्वीत पूर्वाह्णे चापराह्णिकम्।<br/>न हि प्रतीक्षते मृत्युः कृतमस्य न वा कृतम्॥</span></p>
          <p><strong>भावार्थः:</strong> कल का काम आज ही कर लेना चाहिए और दोपहर बाद का काम दोपहर से पहले कर लेना चाहिए; क्योंकि समय/मृत्यु किसी की प्रतीक्षा नहीं करती।</p>
        </div>

        <h2>3. शब्दार्थ-कोशः एवं सन्धि-विच्छेदः (Glossary &amp; Sandhi)</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>अर्थः (Meaning)</th>
              <th>व्याकरणम् / सन्धिः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">रिपुः</span></td>
              <td>शत्रु / Enemy (विलोम: मित्रम् / बन्धुः)</td>
              <td>प्रथमा एकवचनम् (पुल्लिंगम्)</td>
            </tr>
            <tr>
              <td><span class="note-formula">शरीरस्थः</span></td>
              <td>शरीर में स्थित / Residing in the body</td>
              <td>शरीरे तिष्ठतीति (उपपद तत्पुरुषः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">नास्त्युद्यमसमः</span></td>
              <td>परिश्रम के समान नहीं है</td>
              <td><span class="note-formula">न + अस्ति + उद्यमसमः</span> (दीर्घ + यण् सन्धिः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">नावसीदति</span></td>
              <td>दुःखी नहीं होता / Never suffers</td>
              <td><span class="note-formula">न + अवसीदति</span> (दीर्घ सन्धिः)</td>
            </tr>
            <tr>
              <td><span class="note-formula">मनोरथैः</span></td>
              <td>केवल इच्छाओं से / By mere wishes</td>
              <td>तृतीया बहुवचनम् (मनः + रथैः)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — एकपदेन उत्तरत</span>
          <p><strong>प्रश्नः:</strong> (क) मनुष्याणां महान् रिपुः कः? (ख) कस्य समः बन्धुः नास्ति? (ग) कार्याणि केन सिध्यन्ति?</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">आलस्यम्</span> &nbsp;|&nbsp; (ख) <span class="note-formula">उद्यमसमः (परिश्रमस्य)</span> &nbsp;|&nbsp; (ग) <span class="note-formula">उद्यमेन</span>।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — सन्धि-विच्छेदः एवं विलोम-पदानि</span>
          <p><strong>प्रश्नः:</strong> (क) सन्धि-विच्छेदं कुरुत: <em>नावसीदति</em>। (ख) विलोम लिखें: <em>रिपुः</em>, <em>सुप्तस्य</em>।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">न + अवसीदति</span> (अ + अ = आ)। (ख) रिपुः &harr; <strong>मित्रम् / बन्धुः</strong>; सुप्तस्य &harr; <strong>जाग्रतस्य</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — पूर्णवाक्येन उत्तरत</span>
          <p><strong>प्रश्नः:</strong> सुप्तस्य सिंहस्य मुखे के न प्रविशन्ति?</p>
          <p><strong>हलम्:</strong> <span class="note-formula">सुप्तस्य सिंहस्य मुखे मृगाः न हि प्रविशन्ति।</span></p>
        </div>

        <h2>5. स्मरणीय मुख्य बिंदु (Exam Tip)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">विभक्ति एवं पर्याय ध्यान दें</span>
          <ul>
            <li>'मनुष्याणाम्' में <strong>षष्ठी विभक्ति बहुवचन</strong> है (मनुष्यों का) और 'उद्यमेन' व 'मनोरथैः' में <strong>तृतीया विभक्ति</strong> (करण कारक: के द्वारा) है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "सुभाषितस्य अनुसारं मनुष्याणां शरीरस्थः महान् रिपुः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उद्यमः (परिश्रमः)" },
            { id: "b", text: "आलस्यम्" },
            { id: "c", text: "विद्या" },
            { id: "d", text: "मित्रता" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "श्लोक में स्पष्ट कहा गया है — 'आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः' अर्थात् आलस्य सबसे बड़ा शत्रु है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'रिपुः' पदस्य विलोमपदं (Opposite) श्लोके किं प्रयुक्तम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शत्रुः" },
            { id: "b", text: "मृगः" },
            { id: "c", text: "बन्धुः" },
            { id: "d", text: "मनोरथः" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'रिपुः' का अर्थ शत्रु है और श्लोक में इसका विलोम 'बन्धुः' (मित्र) प्रयुक्त हुआ है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सुप्तस्य सिंहस्य मुखे मृगाः स्वयमेव प्रविशन्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। श्लोक कहता है: 'न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः' — सोते हुए शेर के मुँह में हिरन स्वयं नहीं जाते।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अस्मात् पाठात् प्राप्त-जीवनमूल्यानि कानि सन्ति? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "परिश्रमेण एव कार्याणि सिध्यन्ति।" },
            { id: "b", text: "आलस्यस्य त्यागः करणीयः।" },
            { id: "c", text: "श्वः कार्यम् अद्य एव करणीयम्।" },
            { id: "d", text: "केवलं मनोरथैः सफलता मिलति।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), (c) इस पाठ की मुख्य शिक्षाएँ हैं; केवल इच्छाओं (मनोरथैः) से कार्य सिद्ध नहीं होते।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'श्वः कार्यमद्य कुर्वीत पूर्वाह्णे चापराह्णिकम्' श्लोकांशे कः मुख्यः उपदेशः दत्तः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "समय का सदुपयोग करते हुए कल का कार्य आज ही कर लेना चाहिए" },
            { id: "b", text: "आज का काम सदा अगले वर्ष पर टाल देना चाहिए" },
            { id: "c", text: "केवल दोपहर के बाद ही विश्राम करना चाहिए" },
            { id: "d", text: "मृत्यु सभी की प्रतीक्षा करती है" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "क्योंकि समय/मृत्यु किसी की प्रतीक्षा नहीं करती, अतः आवश्यक कार्यों को टालने के बजाय समय पर पूरा कर लेना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'नावसीदति' तथा 'नास्त्युद्यमसमः' पदयोः शुद्धौ सन्धि-विच्छेदौ कौ स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "न + अवसीदति तथा न + अस्ति + उद्यमसमः" },
            { id: "b", text: "ना + वसीदति तथा नास्ति + उद्यमसमः" },
            { id: "c", text: "न + आवसीदति तथा न + आस्ति + समः" },
            { id: "d", text: "नाव + सीदति तथा न + स्ति + उद्यमः" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "न + अवसीदति = नावसीदति (दीर्घ सन्धि) और न + अस्ति + उद्यमसमः = नास्त्युद्यमसमः (दीर्घ + यण् सन्धि)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "श्लोके प्रयुक्तयोः 'मनुष्याणाम्' तथा 'उद्यमेन' पदयोः क्रमशः का विभक्तिः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "षष्ठी विभक्तिः तथा तृतीया विभक्तिः" },
            { id: "b", text: "प्रथमा विभक्तिः तथा द्वितीया विभक्तिः" },
            { id: "c", text: "सप्तमी विभक्तिः तथा पञ्चमी विभक्तिः" },
            { id: "d", text: "चतुर्थी विभक्तिः तथा प्रथमा विभक्तिः" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'मनुष्याणाम्' (मनुष्यों का) षष्ठी बहुवचन है और 'उद्यमेन' (परिश्रम से/द्वारा) तृतीया एकवचन है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "सुभाषित के अनुसार केवल मन में इच्छा (मनोरथ) करने मात्र से ही सारे कार्य स्वयं पूरे हो जाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः'—अर्थात् कार्य परिश्रम से पूरे होते हैं, केवल इच्छाओं से नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अस्मिन् पाठे प्रयुक्तानि शुद्धानि शब्दार्थ-विलोम-युग्मानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शरीरस्थः = शरीर में स्थित" },
            { id: "b", text: "मनोरथैः = केवल इच्छाओं से" },
            { id: "c", text: "सुप्तस्य ↔ जाग्रतस्य (विलोम)" },
            { id: "d", text: "अवसीदति = अत्यन्त प्रसन्न होता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) सही हैं; 'अवसीदति' का अर्थ दुःखी/निराश होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 6
    // =========================================================================
    {
      title: "माधवस्य प्रियम् अङ्गम्",
      description:
        "षष्ठः पाठः — मानवशरीरस्य अङ्गानि (शिरः, नेत्रे, कर्णौ, हस्तौ, पादौ), षष्ठी विभक्तिः ('माधवस्य') तथा सहयोग-भावः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं कथा-सारः (Story Summary &amp; Theme)</h2>
        <p><strong>"माधवस्य प्रियम् अङ्गम्"</strong> (माधव का प्रिय अंग) एक रोचक संवाद-कथा है। एक दिन माधव के शरीर के सभी अंग—<strong>हस्तः (हाथ), पादः (पैर), नेत्रे (आँखें), कर्णौ (कान), मुखम् (मुँह)</strong> और <strong>उदरम् (पेट)</strong>—आपस में चर्चा करते हैं कि माधव को कौन-सा अंग सबसे अधिक प्रिय है। अंत में माधव समझाता है कि <em>सभी अंग परस्पर सहयोग से कार्य करते हैं, अतः प्रत्येक अंग समान रूप से प्रिय और आवश्यक है।</em></p>

        <h2>2. शरीरस्य अङ्गानि — शब्दार्थ एवं लिंग-तालिका (Body Parts Table)</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>लिङ्गम् / वचनम्</th>
              <th>हिन्दी / English अर्थः</th>
              <th>मुख्यं कार्यम् (Function)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">शिरः / मस्तकम्</span></td>
              <td>नपुंसकलिंगम् (एक.)</td>
              <td>सिर / Head</td>
              <td>चिन्तनं करोति (सोचता है)</td>
            </tr>
            <tr>
              <td><span class="note-formula">नेत्रे / नयने</span></td>
              <td>नपुंसकलिंगम् (द्वि.)</td>
              <td>दो आँखें / Two Eyes</td>
              <td>पश्यतः (देखती हैं)</td>
            </tr>
            <tr>
              <td><span class="note-formula">कर्णौ / श्रोत्रे</span></td>
              <td>पुल्लिंगम् (द्विवचनम्)</td>
              <td>दो कान / Two Ears</td>
              <td>शृणुतः (सुनते हैं)</td>
            </tr>
            <tr>
              <td><span class="note-formula">नासिका</span></td>
              <td>स्त्रीलिंगम् (एक.)</td>
              <td>नाक / Nose</td>
              <td>जिघ्रति (सूँघती है)</td>
            </tr>
            <tr>
              <td><span class="note-formula">मुखम् / जिह्वा</span></td>
              <td>नपुं. / स्त्री.</td>
              <td>मुँह / जीभ (Mouth / Tongue)</td>
              <td>वदति, खादति, आस्वादयति</td>
            </tr>
            <tr>
              <td><span class="note-formula">हस्तौ / करौ</span></td>
              <td>पुल्लिंगम् (द्वि.)</td>
              <td>दो हाथ / Two Hands</td>
              <td>लिखतः, कार्यं कुरुतः</td>
            </tr>
            <tr>
              <td><span class="note-formula">पादौ / चरणौ</span></td>
              <td>पुल्लिंगम् (द्वि.)</td>
              <td>दो पैर / Two Feet</td>
              <td>चलतः, धावतः</td>
            </tr>
          </tbody>
        </table>

        <h2>3. व्याकरण-बिन्दुः — षष्ठी विभक्तिः (Possessive Case: 'का / के / की')</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">षष्ठी विभक्ति प्रयोगः ('माधवस्य')</span>
          <p>संस्कृत में सम्बन्ध ('का / के / की' / 'of') बताने के लिए <strong>षष्ठी विभक्ति</strong> का प्रयोग होता है:</p>
          <ul>
            <li>पुल्लिंग / नपुंसकलिंग (एकवचन) में <strong>-स्य</strong> जुड़ता है: <span class="note-formula">माधव + स्य = माधवस्य</span> (माधव का), <span class="note-formula">रामस्य</span> (राम का), <span class="note-formula">वृक्षस्य</span> (वृक्ष का)।</li>
            <li>आ-कारान्त स्त्रीलिंग में <strong>-याः</strong> जुड़ता है: <span class="note-formula">सीतायाः</span> (सीता की), <span class="note-formula">लतायाः</span> (लता की)।</li>
          </ul>
        </div>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — अंगों और उनके कार्यों का मिलान</span>
          <p><strong>प्रश्नः:</strong> वयं केन पश्यामः, काभ्यां शृणुमः, कया जिघ्रामः?</p>
          <p><strong>हलम्:</strong> वयं <span class="note-formula">नेत्राभ्यां</span> पश्यामः (आँखों से देखते हैं), <span class="note-formula">कर्णाभ्यां</span> शृणुमः (कानों से सुनते हैं), <span class="note-formula">नासिकया</span> जिघ्रामः (नाक से सूँघते हैं)।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — षष्ठी विभक्ति रूप-निर्माणम्</span>
          <p><strong>प्रश्नः:</strong> षष्ठी विभक्ति एकवचन बनाइए: (क) बालक (ख) रमा (ग) मित्र।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">बालकस्य</span> &nbsp;|&nbsp; (ख) <span class="note-formula">रमायाः</span> &nbsp;|&nbsp; (ग) <span class="note-formula">मित्रस्य</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — कथा का मुख्य संदेश</span>
          <p><strong>प्रश्नः:</strong> माधवस्य प्रियम् अङ्गं किम् आसीत्? सः किम् अवदत्?</p>
          <p><strong>हलम्:</strong> माधव के लिए <strong>सभी अंग प्रिय</strong> थे। उसने कहा कि प्रत्येक अंग शरीर का आवश्यक भाग है और मिलकर कार्य करने से ही शरीर स्वस्थ रहता है।</p>
        </div>

        <h2>5. सावधानी (Common Mistakes)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">द्विवचन रूप पर ध्यान दें</span>
          <ul>
            <li>जो अंग शरीर में <strong>दो</strong> होते हैं, उनके लिए प्रायः <strong>द्विवचन</strong> का प्रयोग होता है — जैसे <em>नेत्रे, कर्णौ, हस्तौ, पादौ</em>।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'माधवस्य' पदे का विभक्तिः प्रयुक्ता अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रथमा विभक्तिः" },
            { id: "b", text: "तृतीया विभक्तिः" },
            { id: "c", text: "षष्ठी विभक्तिः" },
            { id: "d", text: "सप्तमी विभक्तिः" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'माधवस्य' (माधव का) में षष्ठी विभक्ति एकवचन ('-स्य' प्रत्यय) का प्रयोग हुआ है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मानवशरीरे 'जिह्वा' किम् कार्यं करोति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पश्यति (देखती है)" },
            { id: "b", text: "आस्वादयति / वदति (स्वाद लेती व बोलती है)" },
            { id: "c", text: "धावति (दौड़ती है)" },
            { id: "d", text: "शृणोति (सुनती है)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जिह्वा (जीभ) भोजन का स्वाद लेती है (आस्वादयति) तथा बोलने में सहायता करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "माधवस्य मते शरीरस्य सर्वाणि अङ्गानि परस्परं सहयोगेन कार्यं कुर्वन्ति अतः सर्वाणि एव प्रियाणि सन्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। पाठ का मुख्य संदेश यही है कि सभी अंग मिलकर शरीर को चलाते हैं और सभी समान रूप से महत्वपूर्ण हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "द्विवचन-रूपेषु प्रयुक्तानि शरीराङ्ग-पदानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "नेत्रे (दो आँखें)" },
            { id: "b", text: "कर्णौ (दो कान)" },
            { id: "c", text: "हस्तौ (दो हाथ)" },
            { id: "d", text: "नासिका (एक नाक)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "नेत्रे, कर्णौ और हस्तौ द्विवचन रूप हैं, जबकि 'नासिका' एकवचन रूप है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'वयं काभ्यां शृणुमः, कया च जिघ्रामः ?' (हम किनसे सुनते और किससे सूँघते हैं?) — शुद्धम् उत्तरं चिनुत:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नेत्राभ्याम्, हस्ताभ्याम् च" },
            { id: "b", text: "कर्णाभ्याम्, नासिकया च" },
            { id: "c", text: "पादाभ्याम्, शिरसा च" },
            { id: "d", text: "हस्ताभ्याम्, जिह्वया च" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "हम दोनों कानों से (कर्णाभ्याम्) सुनते हैं और नाक से (नासिकया) सूँघते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आकारान्त-स्त्रीलिंग 'रमा' शब्दस्य षष्ठी विभक्ति एकवचन-रूपं किम् अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रमस्य" },
            { id: "b", text: "रमायाः" },
            { id: "c", text: "रमाम्" },
            { id: "d", text: "रमया" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "आ-कारान्त स्त्रीलिंग शब्दों की षष्ठी एकवचन में '-याः' जुड़ता है: रमायाः, सीतायाः, लतायाः।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'शिरः', 'नासिका' तथा 'पादौ' पदानां लिङ्ग-वचनानि क्रमशः कानि सन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नपुंसकलिंग एकवचनम्, स्त्रीलिंग एकवचनम्, पुल्लिंग द्विवचनम्" },
            { id: "b", text: "पुल्लिंग एकवचनम्, नपुंसकलिंग द्विवचनम्, स्त्रीलिंग बहुवचनम्" },
            { id: "c", text: "तीनों पुल्लिंग बहुवचनम्" },
            { id: "d", text: "तीनों नपुंसकलिंग एकवचनम्" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "शिरः (नपुं. एक.), नासिका (स्त्री. एक.), और पादौ (पुं. द्वि.) सही लिंग-वचन हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "पाठे माधवः केवलं 'मुखम्' एव स्वस्य प्रियतमम् अङ्गम् अमन्यत, अन्यानि अङ्गानि च व्यर्थानि अवदत्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। माधव ने समझाया कि शरीर के सभी अंग परस्पर सहयोग से कार्य करते हैं, अतः सभी समान रूप से प्रिय हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु 'षष्ठी विभक्तिः एकवचनम्' युक्त-पदानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बालकस्य" },
            { id: "b", text: "सीतायाः" },
            { id: "c", text: "मित्रस्य" },
            { id: "d", text: "नासिकया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बालकस्य, सीतायाः और मित्रस्य षष्ठी एकवचन हैं; 'नासिकया' तृतीया विभक्ति एकवचन (नाक से) है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 7
    // =========================================================================
    {
      title: "संज्ञा, सर्वनाम व शब्द-रूपाणि",
      description:
        "सप्तमः पाठः — संज्ञा एवं सर्वनाम का परिचय, कारक-विभक्ति तालिका तथा बालक, बालिका व फल के शब्द-रूप।",
      htmlContent: `
        <h2>1. संज्ञा एवं सर्वनाम-परिचयः (Nouns &amp; Pronouns)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मूल परिभाषाएँ (Definitions)</span>
          <ul>
            <li><strong>संज्ञा (Noun):</strong> किसी व्यक्ति, वस्तु, स्थान या भाव के नाम को संज्ञा कहते हैं — जैसे <span class="note-formula">बालकः, लता, पुस्तकम्, हिमालयः, विद्या</span>।</li>
            <li><strong>सर्वनाम (Pronoun):</strong> संज्ञा के स्थान पर प्रयुक्त होने वाले शब्द सर्वनाम कहलाते हैं — जैसे <span class="note-formula">सः, सा, तत्, एषः, अहम्, त्वम्, कः, किम्</span>।</li>
          </ul>
        </div>

        <h2>2. कारक एवं विभक्ति-परिचयः (7 Cases &amp; Meanings)</h2>
        <table>
          <thead>
            <tr>
              <th>विभक्तिः (Case)</th>
              <th>कारकम् (Karaka)</th>
              <th>हिन्दी चिह्नम्</th>
              <th>अकारान्त पुल्लिंग ('बालक') उदाहरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>प्रथमा</td>
              <td>कर्ता</td>
              <td>ने / (Subject)</td>
              <td><span class="note-formula">बालकः — बालकौ — बालकाः</span></td>
            </tr>
            <tr>
              <td>द्वितीया</td>
              <td>कर्म</td>
              <td>को / (Object)</td>
              <td><span class="note-formula">बालकम् — बालकौ — बालकान्</span></td>
            </tr>
            <tr>
              <td>तृतीया</td>
              <td>करण</td>
              <td>से / के द्वारा</td>
              <td><span class="note-formula">बालकेन — बालकाभ्याम् — बालकैः</span></td>
            </tr>
            <tr>
              <td>चतुर्थी</td>
              <td>सम्प्रदान</td>
              <td>के लिए / को</td>
              <td><span class="note-formula">बालकाय — बालकाभ्याम् — बालकेभ्यः</span></td>
            </tr>
            <tr>
              <td>पञ्चमी</td>
              <td>अपादान</td>
              <td>से (अलग होने में)</td>
              <td><span class="note-formula">बालकात् — बालकाभ्याम् — बालकेभ्यः</span></td>
            </tr>
            <tr>
              <td>षष्ठी</td>
              <td>सम्बन्ध</td>
              <td>का, के, की</td>
              <td><span class="note-formula">बालकस्य — बालकयोः — बालकानाम्</span></td>
            </tr>
            <tr>
              <td>सप्तमी</td>
              <td>अधिकरण</td>
              <td>में, पर</td>
              <td><span class="note-formula">बालके — बालकयोः — बालकेषु</span></td>
            </tr>
            <tr>
              <td>सम्बोधनम्</td>
              <td>सम्बोधन</td>
              <td>हे ! अरे !</td>
              <td><span class="note-formula">हे बालक ! — हे बालकौ ! — हे बालकाः !</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. त्रि-लिङ्ग शब्द-रूप तुलना (Balaka, Balika &amp; Phala Comparison)</h2>
        <table>
          <thead>
            <tr>
              <th>विभक्तिः</th>
              <th>अकारान्त पुल्लिंग (बालक)</th>
              <th>आकारान्त स्त्रीलिंग (बालिका)</th>
              <th>अकारान्त नपुंसकलिंग (फल)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>प्रथमा</strong></td>
              <td>बालकः / बालकौ / बालकाः</td>
              <td>बालिका / बालिके / बालिकाः</td>
              <td>फलम् / फले / फलानि</td>
            </tr>
            <tr>
              <td><strong>द्वितीया</strong></td>
              <td>बालकम् / बालकौ / बालकान्</td>
              <td>बालिकाम् / बालिके / बालिकाः</td>
              <td>फलम् / फले / फलानि</td>
            </tr>
            <tr>
              <td><strong>तृतीया</strong></td>
              <td>बालकेन / बालकाभ्याम् / बालकैः</td>
              <td>बालिकया / बालिकाभ्याम् / बालिकाभिः</td>
              <td>फलेन / फलाभ्याम् / फलैः</td>
            </tr>
            <tr>
              <td><strong>षष्ठी</strong></td>
              <td>बालकस्य / बालकयोः / बालकानाम्</td>
              <td>बालिकायाः / बालिकयोः / बालिकानाम्</td>
              <td>फलस्य / फलयोः / फलानाम्</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — विभक्ति-निर्धारणम्</span>
          <p><strong>प्रश्नः:</strong> रेखांकित पदों में विभक्ति व वचन बताइए: (क) छात्रः <u>कलमेन</u> लिखति। (ख) वृक्षात् <u>पत्राणि</u> पतन्ति। (ग) <u>बालिकायाः</u> पुस्तकम् अस्ति।</p>
          <p><strong>हलम्:</strong> (क) <strong>कलमेन</strong> — तृतीया विभक्ति एकवचन। (ख) <strong>पत्राणि</strong> — प्रथमा विभक्ति बहुवचन। (ग) <strong>बालिकायाः</strong> — षष्ठी विभक्ति एकवचन।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — उचित विभक्ति से रिक्त स्थान भरें</span>
          <p><strong>प्रश्नः:</strong> (क) रामः ___ सह गच्छति। (मित्र) &nbsp;(ख) ___ नमः। (गुरु / गणेश)</p>
          <p><strong>हलम्:</strong> (क) 'सह' के योग में तृतीया विभक्ति &rarr; <span class="note-formula">मित्रेण</span>। (ख) 'नमः' के योग में चतुर्थी विभक्ति &rarr; <span class="note-formula">गणेशाय नमः</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — संज्ञा और सर्वनाम अलग करें</span>
          <p><strong>प्रश्नः:</strong> 'सः बालकः विद्यालये पठति, अहं तं जानामि।' वाक्य से संज्ञा व सर्वनाम चुनिए।</p>
          <p><strong>हलम्:</strong> <strong>संज्ञा:</strong> बालकः, विद्यालये &nbsp;|&nbsp; <strong>सर्वनाम:</strong> सः, अहम्, तम्।</p>
        </div>

        <h2>5. स्मरणीय नियम (Quick Tip)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">नपुंसकलिंग शब्द-रूप की सरलता</span>
          <ul>
            <li><strong>फलम्</strong> जैसे नपुंसकलिंग शब्दों में केवल <strong>प्रथमा और द्वितीया</strong> विभक्तियाँ भिन्न होती हैं (<span class="note-formula">फलम्, फले, फलानि</span>); <strong>तृतीया से सप्तमी</strong> तक सारे रूप अकारान्त पुल्लिंग ('बालक') के समान चलते हैं!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "शब्द-रूप व कारक चिह्न — त्वरित अभ्यास पत्रक",
          description: "बालक, बालिका, फल शब्द-रूप तथा कारक-विभक्ति पहचानने की संक्षिप्त सारणी।",
          htmlContent: `
            <h2>शब्द-रूप त्वरित पत्रक</h2>
            <ul>
              <li><strong>उपपद-विभक्ति:</strong> 'नमः' के साथ चतुर्थी (<em>गणेशाय नमः</em>); 'सह' के साथ तृतीया (<em>मित्रेण सह</em>)।</li>
              <li><strong>अपादान (पञ्चमी):</strong> 'वृक्षात् पत्रं पतति' (अलग होने के अर्थ में -आत्)।</li>
              <li><strong>अधिकरण (सप्तमी):</strong> 'जले मत्स्याः सन्ति' (में / पर अर्थ में -ए)।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'छात्रः कलमेन लिखति' — अत्र 'कलमेन' पदे का विभक्तिः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "द्वितीया विभक्तिः" },
            { id: "b", text: "तृतीया विभक्तिः" },
            { id: "c", text: "पञ्चमी विभक्तिः" },
            { id: "d", text: "सप्तमी विभक्तिः" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "साधन (कलम से) बताने के लिए करण कारक अर्थात् तृतीया विभक्ति ('कलमेन') का प्रयोग होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'फल' (अकारान्त नपुंसकलिंग) शब्दस्य प्रथमा बहुवचन-रूपं किम् अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फलम्" },
            { id: "b", text: "फले" },
            { id: "c", text: "फलानि" },
            { id: "d", text: "फलाः" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'फल' शब्द के प्रथमा रूप हैं: फलम् (एकवचन), फले (द्विवचन), फलानि (बहुवचन)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "नपुंसकलिंग-शब्दानां (यथा फलम्) तृतीयातः सप्तमीपर्यन्तं रूपाणि अकारान्त-पुल्लिंगवत् (बालकवत्) चलन्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। फलेन, फलाय, फलात्, फलस्य, फले — ये सभी रूप बालकेन, बालकाय, बालकात् आदि की तरह चलते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अधोलिखितेषु 'सर्वनाम-पदानि' चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अहम्" },
            { id: "b", text: "त्वम्" },
            { id: "c", text: "एषा" },
            { id: "d", text: "हिमालयः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अहम्, त्वम् और एषा सर्वनाम शब्द हैं, जबकि 'हिमालयः' व्यक्तिवाचक संज्ञा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'___ नमः।' (गणेश) तथा 'रामः ___ सह गच्छति।' (मित्र) — रिक्तस्थानयोः शुद्धे पदे के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गणेशाय तथा मित्रेण" },
            { id: "b", text: "गणेशस्य तथा मित्राय" },
            { id: "c", text: "गणेशम् तथा मित्रात्" },
            { id: "d", text: "गणेशे तथा मित्रस्य" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'नमः' के योग में चतुर्थी विभक्ति (गणेशाय) तथा 'सह' के योग में तृतीया विभक्ति (मित्रेण) प्रयुक्त होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'वृक्षात् पत्राणि पतन्ति।' — अत्र 'वृक्षात्' पदे का विभक्तिः कश्च कारकः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चतुर्थी विभक्तिः (सम्प्रदान कारकः)" },
            { id: "b", text: "पञ्चमी विभक्तिः (अपादान कारकः)" },
            { id: "c", text: "तृतीया विभक्तिः (करण कारकः)" },
            { id: "d", text: "षष्ठी विभक्तिः (सम्बन्धः)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "किसी स्थान से अलग होने (वृक्ष से पत्तों के गिरने) के अर्थ में अपादान कारक अर्थात् पञ्चमी विभक्ति ('वृक्षात्') होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आकारान्त-स्त्रीलिंग 'बालिका' शब्दस्य तृतीया एकवचन तथा षष्ठी एकवचन रूपे क्रमशः के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बालिकया तथा बालिकायाः" },
            { id: "b", text: "बालिकायाः तथा बालिकया" },
            { id: "c", text: "बालिकेन तथा बालिकस्य" },
            { id: "d", text: "बालिकायै तथा बालिकाम्" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'बालिका' के तृतीया एकवचन में 'बालिकया' और षष्ठी एकवचन में 'बालिकायाः' रूप बनता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'सप्तमी विभक्तिः' (अधिकरण कारकः) का हिन्दी चिह्न 'के लिए' होता है, यथा 'बालकाय'।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'के लिए' चतुर्थी (सम्प्रदान) का चिह्न है; सप्तमी (अधिकरण) का चिह्न 'में / पर' होता है (जैसे बालके, बालकेषु)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु 'संज्ञा-पदानि' चिनुत (सर्वनामानि न): (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "लता" },
            { id: "b", text: "पुस्तकम्" },
            { id: "c", text: "विद्या" },
            { id: "d", text: "तम्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "लता, पुस्तकम् और विद्या संज्ञा शब्द हैं; 'तम्' सर्वनाम ('तद्' द्वितीया एकवचन) है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 8
    // =========================================================================
    {
      title: "लिङ्गम्, वचनम्, पुरुषः च",
      description:
        "अष्टमः पाठः — संस्कृत-व्याकरणस्य त्रयः स्तम्भाः: त्रीणि लिङ्गानि, त्रीणि वचनानि, त्रयः पुरुषाः तथा लट् लकार-धातुरूपाणि।",
      htmlContent: `
        <h2>1. पाठपरिचयः (Three Pillars of Sanskrit Grammar)</h2>
        <p>शुद्ध संस्कृत वाक्य बनाने के लिए तीन मूल तत्त्वों का ज्ञान आवश्यक है: <strong>लिङ्गम् (Gender)</strong>, <strong>वचनम् (Number)</strong> और <strong>पुरुषः (Person)</strong>। संस्कृत की विशेषता यह है कि इसमें अंग्रेजी या हिन्दी की तरह दो नहीं, बल्कि <strong>तीन लिंग</strong> और <strong>तीन वचन</strong> होते हैं।</p>

        <h2>2. लिङ्गम् एवं वचनम् (Three Genders &amp; Three Numbers)</h2>
        <table>
          <thead>
            <tr>
              <th>लिङ्गम् (3 Genders)</th>
              <th>एकवचनम् (1)</th>
              <th>द्विवचनम् (2)</th>
              <th>बहुवचनम् (3+)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>पुल्लिंगम्</strong> (Masculine)</td>
              <td><span class="note-formula">अश्वः</span> (एक घोड़ा)</td>
              <td><span class="note-formula">अश्वौ</span> (दो घोड़े)</td>
              <td><span class="note-formula">अश्वाः</span> (अनेक घोड़े)</td>
            </tr>
            <tr>
              <td><strong>स्त्रीलिंगम्</strong> (Feminine)</td>
              <td><span class="note-formula">लता</span> (एक बेल)</td>
              <td><span class="note-formula">लते</span> (दो बेलें)</td>
              <td><span class="note-formula">लताः</span> (अनेक बेलें)</td>
            </tr>
            <tr>
              <td><strong>नपुंसकलिंगम्</strong> (Neuter)</td>
              <td><span class="note-formula">पुष्पम्</span> (एक फूल)</td>
              <td><span class="note-formula">पुष्पे</span> (दो फूल)</td>
              <td><span class="note-formula">पुष्पाणि</span> (अनेक फूल)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. पुरुष-ज्ञानम् एवं लट् लकारः ('पठ्' धातु — वर्तमान कालः)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">त्रयः पुरुषाः (Three Persons)</span>
          <ul>
            <li><strong>प्रथमपुरुषः (अन्य पुरुष / 3rd Person):</strong> जिसके विषय में बात की जाए (<em>सः, सा, बालकः, छात्रः</em>)।</li>
            <li><strong>मध्यमपुरुषः (2nd Person):</strong> जिससे बात की जाए / श्रोता (<em>त्वम्, युवाम्, यूयम्</em>)।</li>
            <li><strong>उत्तमपुरुषः (1st Person):</strong> जो बात कह रहा हो / वक्ता (<em>अहम्, आवाम्, वयम्</em>)।</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>पुरुषः</th>
              <th>प्रत्ययः (Suffix)</th>
              <th>एकवचनम्</th>
              <th>द्विवचनम्</th>
              <th>बहुवचनम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>प्रथमपुरुषः</td>
              <td>ति, तः, अन्ति</td>
              <td><span class="note-formula">पठति</span></td>
              <td><span class="note-formula">पठतः</span></td>
              <td><span class="note-formula">पठन्ति</span></td>
            </tr>
            <tr>
              <td>मध्यमपुरुषः</td>
              <td>सि, थः, थ</td>
              <td><span class="note-formula">पठसि</span></td>
              <td><span class="note-formula">पठथः</span></td>
              <td><span class="note-formula">पठथ</span></td>
            </tr>
            <tr>
              <td>उत्तमपुरुषः</td>
              <td>आमि, आवः, आमः</td>
              <td><span class="note-formula">पठामि</span></td>
              <td><span class="note-formula">पठावः</span></td>
              <td><span class="note-formula">पठामः</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Examples)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — वचन-परिवर्तनम् (Changing Number)</span>
          <p><strong>प्रश्नः:</strong> वाक्यों को द्विवचन एवं बहुवचन में बदलिए: (क) <em>अश्वः धावति।</em> (ख) <em>बालिका गायति।</em></p>
          <p><strong>हलम्:</strong></p>
          <ul>
            <li>(क) द्विवचनम्: <span class="note-formula">अश्वौ धावतः।</span> &nbsp;|&nbsp; बहुवचनम्: <span class="note-formula">अश्वाः धावन्ति।</span></li>
            <li>(ख) द्विवचनम्: <span class="note-formula">बालिके गायतः।</span> &nbsp;|&nbsp; बहुवचनम्: <span class="note-formula">बालिकाः गायन्ति।</span></li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — धातु-रूप पहचान</span>
          <p><strong>प्रश्नः:</strong> <em>'लिखामः'</em> तथा <em>'गच्छतः'</em> में पुरुष और वचन बताइए।</p>
          <p><strong>हलम्:</strong> 'लिखामः' — <strong>उत्तमपुरुषः, बहुवचनम्</strong>। 'गच्छतः' — <strong>प्रथमपुरुषः, द्विवचनम्</strong>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — लिंग-वर्गीकरणम्</span>
          <p><strong>प्रश्नः:</strong> इन शब्दों के लिंग लिखिए: <em>मित्रम्, अध्यापकः, माला, फलम्, लेखनी</em>।</p>
          <p><strong>हलम्:</strong> अध्यापकः (पुल्लिंगम्); माला, लेखनी (स्त्रीलिंगम्); मित्रम्, फलम् (नपुंसकलिंगम्)।</p>
        </div>

        <h2>5. सावधानी (Common Mistakes)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">प्रथम व उत्तम पुरुष का अन्तर</span>
          <ul>
            <li>ध्यान रखें: संस्कृत में <strong>'प्रथमपुरुष'</strong> 3rd Person (वह/राम) होता है, जबकि English में 'First Person' (I/We) होता है—संस्कृत में I/We को <strong>'उत्तमपुरुष'</strong> कहते हैं!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "संस्कृत-भाषायां कति वचनानि भवन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "द्वे (Two)" },
            { id: "b", text: "त्रीणि (Three — एकवचन, द्विवचन, बहुवचन)" },
            { id: "c", text: "चत्वारि (Four)" },
            { id: "d", text: "सप्त (Seven)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "संस्कृत में तीन वचन होते हैं: एकवचनम् (1), द्विवचनम् (2), और बहुवचनम् (3 या अधिक)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'गजाः चलन्ति।' वाक्यस्य द्विवचन-रूपं किम् भविष्यति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गजः चलति।" },
            { id: "b", text: "गजौ चलतः।" },
            { id: "c", text: "गजौ चलन्ति।" },
            { id: "d", text: "गजाः चलतः।" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "पुल्लिंग द्विवचन में 'गजः' का 'गजौ' और प्रथमपुरुष द्विवचन में 'चलति' का 'चलतः' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संस्कृते 'अहम्, आवाम्, वयम्' उत्तमपुरुषस्य कर्तृपदानि सन्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। बोलने वाला (अहम्, आवाम्, वयम्) उत्तमपुरुष होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु 'नपुंसकलिंग' शब्दान् चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पुष्पम्" },
            { id: "b", text: "मित्रम्" },
            { id: "c", text: "पत्रम्" },
            { id: "d", text: "वृक्षः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पुष्पम्, मित्रम् और पत्रम् नपुंसकलिंग शब्द हैं, जबकि 'वृक्षः' पुल्लिंग है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'लिखामः' तथा 'गच्छतः' क्रियापदयोः पुरुष-वचने क्रमशः के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उत्तमपुरुषः बहुवचनम् तथा प्रथमपुरुषः द्विवचनम्" },
            { id: "b", text: "प्रथमपुरुषः एकवचनम् तथा मध्यमपुरुषः द्विवचनम्" },
            { id: "c", text: "मध्यमपुरुषः बहुवचनम् तथा उत्तमपुरुषः द्विवचनम्" },
            { id: "d", text: "उत्तमपुरुषः एकवचनम् तथा प्रथमपुरुषः बहुवचनम्" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'लिखामः' (-आमः प्रत्यय) उत्तमपुरुष बहुवचन है, और 'गच्छतः' (-तः प्रत्यय) प्रथमपुरुष द्विवचन है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'बालिका गायति।' इति वाक्यस्य द्विवचन एवं बहुवचन रूपे क्रमशः के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बालिके गायतः तथा बालिकाः गायन्ति" },
            { id: "b", text: "बालिकौ गायतः तथा बालिकाः गायन्ति" },
            { id: "c", text: "बालिके गायन्ति तथा बालिकाः गायतः" },
            { id: "d", text: "बालिकाम् गायसि तथा बालिकाः गायामः" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "स्त्रीलिंग 'बालिका' के वचन बालिका, बालिके, बालिकाः हैं; क्रिया रूप गायति, गायतः, गायन्ति हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संस्कृत-व्याकरणे 'प्रथमपुरुषः' (Prathama Purusha) कस्य कृते प्रयुज्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यस्य विषये वार्ता क्रियते (अन्य पुरुष / 3rd Person, यथा सः, सा, बालकः)" },
            { id: "b", text: "केवलं वक्ता (I / We) कृते" },
            { id: "c", text: "केवलं श्रोता (You) कृते" },
            { id: "d", text: "केवलं संख्यावाचक-शब्दानां कृते" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अंग्रेज़ी के विपरीत, संस्कृत में वक्ता (अहम्/वयम्) को उत्तमपुरुष, श्रोता (त्वम्/यूयम्) को मध्यमपुरुष, तथा अन्य (सः/सा/बालकः) को प्रथमपुरुष कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'पुष्पम्' (नपुंसकलिंग) शब्दस्य द्विवचन एवं बहुवचन रूपे क्रमशः 'पुष्पे' तथा 'पुष्पाः' भवतः।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'पुष्पम्' नपुंसकलिंग का बहुवचन रूप 'पुष्पाणि' होता है (पुष्पम्, पुष्पे, पुष्पाणि), न कि 'पुष्पाः'।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'पठ्' धातोः लट् लकारे 'मध्यमपुरुषस्य' शुद्धानि त्रीणि रूपाणि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पठसि" },
            { id: "b", text: "पठथः" },
            { id: "c", text: "पठथ" },
            { id: "d", text: "पठन्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मध्यमपुरुष के रूप हैं: पठसि (एकवचन), पठथः (द्विवचन), पठथ (बहुवचन); 'पठन्ति' प्रथमपुरुष बहुवचन है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 9
    // =========================================================================
    {
      title: "वृक्षाः सत्पुरुषाः इव",
      description:
        "नवमः पाठः (दीपकम्) — परोपकारी वृक्षों और सज्जनों की तुलना, प्रकृति-संरक्षणम्, श्लोकान्वयः तथा अव्यय-परिचयः।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं सारांशः (Deepakam Lesson Overview)</h2>
        <p><strong>"वृक्षाः सत्पुरुषाः इव"</strong> (वृक्ष सज्जन पुरुषों के समान होते हैं) पाठ में प्रकृति के सबसे बड़े परोपकारी <strong>वृक्षों</strong> की महिमा का वर्णन है। जिस प्रकार सज्जन व्यक्ति स्वयं कष्ट सहकर भी दूसरों का भला करते हैं, उसी प्रकार वृक्ष स्वयं धूप में खड़े रहकर राहगीरों को <strong>शीतल छाया</strong>, मीठे <strong>फल</strong>, सुगन्धित <strong>फूल</strong>, शुद्ध <strong>वायु (प्राणवायु)</strong> और <strong>काष्ठ</strong> प्रदान करते हैं।</p>

        <h2>2. प्रमुख-श्लोकः एवं अन्वयः (Key Shloka &amp; Meaning)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">परोपकार-श्लोकः</span>
          <p><span class="note-formula">छायामन्यस्य कुर्वन्ति तिष्ठन्ति स्वयमातपे।<br/>फलान्यपि परार्थाय वृक्षाः सत्पुरुषा इव॥</span></p>
          <p><strong>अन्वयः:</strong> वृक्षाः स्वयम् आतपे तिष्ठन्ति, अन्यस्य छायां कुर्वन्ति। (तेषां) फलानि अपि परार्थाय (भवन्ति)—वृक्षाः सत्पुरुषाः इव (भवन्ति)।</p>
          <p><strong>भावार्थः:</strong> वृक्ष स्वयं तेज धूप में खड़े रहते हैं, परन्तु दूसरों को छाया देते हैं। उनके फल भी दूसरों की भलाई के लिए ही होते हैं—सचमुच वृक्ष सज्जन पुरुषों के समान होते हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">वृक्षाणाम् उपयोगाः (Benefits of Trees in Sanskrit)</span>
          <p><span class="note-formula">वृक्षाः परोपकाराय फलन्ति। खगाः वृक्षेषु नीड़ानि रचयन्ति। वृक्षाः मेघान् आकर्षयन्ति वर्षां च कारयन्ति। अस्माभिः वृक्षाः रक्षणीयाः रोपणीयाः च।</span></p>
        </div>

        <h2>3. शब्दार्थ-कोशः एवं व्याकरणम् (Vocabulary &amp; Grammar)</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>हिन्दी / English अर्थः</th>
              <th>व्याकरण-बिन्दुः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">सत्पुरुषाः</span></td>
              <td>सज्जन लोग / Noble persons</td>
              <td>सत् + पुरुषाः (प्रथमा बहुवचन)</td>
            </tr>
            <tr>
              <td><span class="note-formula">इव</span></td>
              <td>समान / Like (तुलनावाचक अव्ययम्)</td>
              <td>अव्ययपदम् (तीनों लिंग-वचन में अपरिवर्तनीय)</td>
            </tr>
            <tr>
              <td><span class="note-formula">आतपे</span></td>
              <td>धूप में / In the scorching sun</td>
              <td>सप्तमी विभक्ति एकवचनम् (आतप)</td>
            </tr>
            <tr>
              <td><span class="note-formula">परार्थाय</span></td>
              <td>दूसरों की भलाई के लिए / For others' good</td>
              <td>पर + अर्थाय (दीर्घ सन्धिः), चतुर्थी विभक्तिः</td>
            </tr>
            <tr>
              <td><span class="note-formula">नीड़ानि</span></td>
              <td>घोंसले / Nests</td>
              <td>नपुंसकलिंग प्रथमा/द्वितीया बहुवचनम्</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — एकपदेन उत्तरत</span>
          <p><strong>प्रश्नः:</strong> (क) वृक्षाः के इव सन्ति? (ख) वृक्षाः स्वयं कुत्र तिष्ठन्ति? (ग) कस्याः फलानि परार्थाय भवन्ति?</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">सत्पुरुषाः इव</span> &nbsp;|&nbsp; (ख) <span class="note-formula">आतपे (धूप में)</span> &nbsp;|&nbsp; (ग) <span class="note-formula">वृक्षाणाम्</span>।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — सन्धि-विच्छेदः</span>
          <p><strong>प्रश्नः:</strong> सन्धि-विच्छेद कीजिए: (क) <em>फलान्यपि</em> (ख) <em>परार्थाय</em> (ग) <em>स्वयमातपे</em>।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">फलानि + अपि</span> (यण् सन्धिः) &nbsp;|&nbsp; (ख) <span class="note-formula">पर + अर्थाय</span> (दीर्घ सन्धिः) &nbsp;|&nbsp; (ग) <span class="note-formula">स्वयम् + आतपे</span>।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — अव्यय-प्रयोगः</span>
          <p><strong>प्रश्नः:</strong> 'इव' (समान) तथा 'अपि' (भी) अव्यय शब्दों से एक-एक वाक्य बनाइए।</p>
          <p><strong>हलम्:</strong> <span class="note-formula">चन्द्रः कमलम् इव सुन्दरः अस्ति।</span> &nbsp;|&nbsp; <span class="note-formula">अहम् अपि वृक्षं रोपयामि।</span></p>
        </div>

        <h2>5. स्मरणीय मुख्य बिंदु (Exam Tip)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">अव्यय एवं सन्धि पर ध्यान</span>
          <ul>
            <li><strong>'इव'</strong> एक अव्यय शब्द है जिसका प्रयोग उपमा (तुलना) के लिए होता है — जैसे <em>वृक्षाः सत्पुरुषाः इव</em>।</li>
            <li>वृक्षों के महत्व पर 5 सरल संस्कृत वाक्य परीक्षा में पूछे जा सकते हैं (जैसे <em>वृक्षाः शुद्धवायुं यच्छन्ति</em>)।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "श्लोकानुसारं वृक्षाः स्वयम् आतपे (धूप में) तिष्ठन्तः अन्येभ्यः किं कुर्वन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "छायाम् (Shadow)" },
            { id: "b", text: "उष्णताम् (Heat)" },
            { id: "c", text: "कलहम् (Quarrel)" },
            { id: "d", text: "निद्राम् (Sleep)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'छायामन्यस्य कुर्वन्ति तिष्ठन्ति स्वयमातपे' — वृक्ष स्वयं धूप में रहकर दूसरों को शीतल छाया देते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'परार्थाय' पदस्य उचितः सन्धि-विच्छेदः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "परा + र्थाय" },
            { id: "b", text: "पर + अर्थाय" },
            { id: "c", text: "पर् + आर्थाय" },
            { id: "d", text: "परम् + अर्थाय" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "पर + अर्थाय (अ + अ = आ) दीर्घ स्वर सन्धि से 'परार्थाय' (दूसरों की भलाई के लिए) बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'इव' इति पदम् अव्ययम् अस्ति यस्य प्रयोगः तुलना-अर्थे ('समान') क्रियते।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। 'इव' अव्यय है और इसका अर्थ 'समान / की तरह' होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "वृक्षाः अस्माकं जीवनस्य कृते किं किं यच्छन्ति? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शुद्धवायुः (प्राणवायुः) छाया च" },
            { id: "b", text: "मधुर-फलानि पुष्पाणि च" },
            { id: "c", text: "पक्षिभ्यः आश्रयः (नीड़ानि)" },
            { id: "d", text: "प्रदूषणम् अनावृष्टिः च" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वृक्ष प्राणवायु, छाया, फल-फूल और पक्षियों को आश्रय देते हैं; वे प्रदूषण और सूखे को कम करते हैं, बढ़ाते नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'फलान्यपि' तथा 'स्वयमातपे' पदयोः शुद्धौ सन्धि-विच्छेदौ कौ स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फलानि + अपि तथा स्वयम् + आतपे" },
            { id: "b", text: "फला + न्यपि तथा स्वयं + तपे" },
            { id: "c", text: "फलान् + यपि तथा स्व + यमातपे" },
            { id: "d", text: "फलानि + यपि तथा स्वया + आतपे" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "फलानि + अपि में यण् सन्धि (इ -> य्) से 'फलान्यपि' और स्वयम् + आतपे के संयोग से 'स्वयमातपे' बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "श्लोके पाठे च प्रयुक्तयोः 'आतपे' तथा 'नीड़ानि' पदयोः क्रमशः कौ अर्थौ स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धूप में तथा घोंसले" },
            { id: "b", text: "छाया में तथा फल" },
            { id: "c", text: "रात्रि में तथा जड़ें" },
            { id: "d", text: "जल में तथा पत्तियाँ" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'आतपे' (सप्तमी एकवचन) का अर्थ 'धूप में' और 'नीड़ानि' (नपुंसकलिंग बहुवचन) का अर्थ 'घोंसले' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'वृक्षाः सत्पुरुषाः इव' इति कथनं कथं सार्थकम् अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यथा सत्पुरुषाः स्वयं कष्टं सहित्वा परोपकारं कुर्वन्ति, तथा वृक्षाः स्वयम् आतपे स्थित्वा अन्येभ्यः छाया-फलानि यच्छन्ति" },
            { id: "b", text: "क्योंकि वृक्ष मनुष्यों की तरह बात करते हैं" },
            { id: "c", text: "क्योंकि वृक्ष अपने फल स्वयं खा लेते हैं" },
            { id: "d", text: "क्योंकि सज्जन लोग वन में जाकर लकड़ी काटते हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "स्वयं कष्ट (धूप) सहकर दूसरों को शीतल छाया और मधुर फल देना वृक्षों और सज्जनों का समान परोपकारी स्वभाव है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "पाठे वर्णितम् अस्ति यत् खगाः वृक्षेषु नीड़ानि न रचयन्ति तथा वृक्षाः मेघान् दूरीकुर्वन्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। खगाः वृक्षेषु नीड़ानि रचयन्ति (पक्षी पेड़ों पर घोंसले बनाते हैं) और वृक्षाः मेघान् आकर्षयन्ति वर्षां च कारयन्ति।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अस्मिन् पाठे प्रयुक्तानि शुद्धानि व्याकरण-तथ्यानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'अपि' एक अव्यय पद है जिसका अर्थ 'भी' होता है" },
            { id: "b", text: "'इव' अव्यय तीनों लिंगों और वचनों में अपरिवर्तनीय रहता है" },
            { id: "c", text: "'परार्थाय' पद में चतुर्थी विभक्ति प्रयुक्त है" },
            { id: "d", text: "'सत्पुरुषाः' का अर्थ 'दुष्ट लोग' होता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) सही हैं; 'सत्पुरुषाः' (सत् + पुरुषाः) का अर्थ 'सज्जन लोग' होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 10
    // =========================================================================
    {
      title: "अतिथिदेवो भव",
      description:
        "दशमः पाठः (दीपकम्) — भारतीय आतिथ्य-संस्कृतिः, तैत्तिरीयोपनिषद्-वाक्यम्, शिष्टाचार-संवादः तथा लोट् लकारः (आज्ञार्थक)।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं सांस्कृतिक-महत्वम् (Introduction)</h2>
        <p><strong>"अतिथिदेवो भव"</strong> (अतिथि देवता के समान होता है) भारतीय संस्कृति का प्रसिद्ध आदर्श वाक्य है, जो <strong>तैत्तिरीयोपनिषद्</strong> से लिया गया है। <em>"न विद्यते तिथिः यस्य सः अतिथिः"</em> — अर्थात् जिसके आने की कोई निश्चित तिथि न हो, वह <strong>अतिथि</strong> है। इस पाठ में संवाद के माध्यम से अतिथि के स्वागत, विनम्र वाणी और शिष्टाचार के संस्कार सिखाए गए हैं।</p>

        <h2>2. संवाद-अंशः एवं भावार्थः (Text Dialogue &amp; Meaning)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">गृहे अतिथि-स्वागतम् (Welcoming a Guest)</span>
          <p><strong>अतिथिः:</strong> भोः ! गृहे कोऽस्ति ?<br/>
          <strong>बालकः:</strong> नमो नमः श्रीमन् ! स्वागतम्। <span class="note-formula">आगच्छतु, उपविशतु।</span> (नमस्कार श्रीमान्! स्वागत है। आइए, बैठिए।)<br/>
          <strong>अतिथिः:</strong> धन्यवादः। भवान् कुशली अस्ति वा?<br/>
          <strong>बालकः:</strong> आम्, अहं कुशली अस्मि। भवान् इदं <span class="note-formula">शीतलं जलं पिबतु</span>, एतत् मधुरं फलं च खादतु।</p>
        </div>

        <h2>3. व्याकरणम् — शिष्टाचार-पदानि एवं लोट् लकारः (Polite Imperatives)</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>अर्थः (Meaning)</th>
              <th>लकारः / व्याकरण-टिप्पणी</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">अतिथिः</span></td>
              <td>मेहमान / Guest</td>
              <td>अ + तिथिः (जिसके आने की तिथि निश्चित न हो)</td>
            </tr>
            <tr>
              <td><span class="note-formula">भव</span></td>
              <td>हो जाओ / Become</td>
              <td>'भू' धातुः, लोट् लकारः, मध्यमपुरुषः एकवचनम्</td>
            </tr>
            <tr>
              <td><span class="note-formula">आगच्छतु / उपविशतु</span></td>
              <td>आइए / बैठिए (Please come / sit)</td>
              <td>लोट् लकारः, प्रथमपुरुषः एकवचनम् ('भवान्' के साथ)</td>
            </tr>
            <tr>
              <td><span class="note-formula">सुस्वागतम्</span></td>
              <td>अच्छा स्वागत / Hearty welcome</td>
              <td>सु + स्वागतम् (उपसर्ग-युक्त पदम्)</td>
            </tr>
            <tr>
              <td><span class="note-formula">प्रणामः / नमो नमः</span></td>
              <td>नमस्कार / Greetings</td>
              <td>शिष्टाचार-सूचक शब्दः</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — एकपदेन उत्तरत</span>
          <p><strong>प्रश्नः:</strong> (क) कः देववत् पूजनीयः भवति? (ख) अतिथये किं दातव्यम्? (ग) 'अतिथिदेवो भव' कुतः उद्धृतम्?</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">अतिथिः</span> &nbsp;|&nbsp; (ख) <span class="note-formula">आसनं, शीतलं जलं मधुरवचनं च</span> &nbsp;|&nbsp; (ग) <span class="note-formula">तैत्तिरीयोपनिषदः</span>।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — लोट् लकार (आज्ञार्थक) रूप-परिवर्तनम्</span>
          <p><strong>प्रश्नः:</strong> लट् लकार से लोट् लकार (प्रथमपुरुष एकवचन) में बदलिए: (क) <em>पठति</em> (ख) <em>पिबति</em> (ग) <em>खादति</em>।</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">पठतु</span> (पढ़ें) &nbsp;|&nbsp; (ख) <span class="note-formula">पिबतु</span> (पिएँ) &nbsp;|&nbsp; (ग) <span class="note-formula">खादतु</span> (खाएँ)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — शिष्टाचार-वाक्य निर्माणम्</span>
          <p><strong>प्रश्नः:</strong> 'भवान्' (आप — पुल्लिंग) के साथ दो विनम्र वाक्य लिखिए।</p>
          <p><strong>हलम्:</strong> <span class="note-formula">भवान् कृपया अत्र उपविशतु।</span> &nbsp;|&nbsp; <span class="note-formula">भवान् जलपानं करोतु।</span></p>
        </div>

        <h2>5. स्मरणीय मुख्य बिंदु (Exam Tip)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">'भवान्' और 'त्वम्' का प्रयोग-भेद</span>
          <ul>
            <li>बड़ों के प्रति आदर प्रकट करने के लिए <strong>'त्वम्' (मध्यमपुरुष)</strong> के स्थान पर <strong>'भवान् / भवती' (आप)</strong> का प्रयोग होता है और इनके साथ क्रिया सदा <strong>प्रथमपुरुष</strong> में रहती है (जैसे <em>भवान् पठतु</em>, न कि <em>भवान् पठ</em>)!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'अतिथिः' शब्दस्य व्युत्पत्तिपरकः अर्थः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यस्य आगमनस्य तिथिः निश्चिता न भवति" },
            { id: "b", text: "यः प्रतिदिनं ग्रामे भ्रमति" },
            { id: "c", text: "यः केवलं रात्रौ पठति" },
            { id: "d", text: "यः विदेशे निवसति" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'न विद्यते तिथिः यस्य सः अतिथिः' — जिसके आगमन की तिथि निश्चित न हो, वह अतिथि कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'भवान् जलं ___।' (आप जल पिएँ) — लोट् लकारे उचितं क्रियापदं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पिबामि" },
            { id: "b", text: "पिबतु" },
            { id: "c", text: "पिबन्ति" },
            { id: "d", text: "पिबसि" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'भवान्' के साथ प्रथमपुरुष एकवचन का प्रयोग होता है, अतः लोट् लकार में 'पिबतु' आएगा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'अतिथिदेवो भव' इति भारतीय-संस्कृतेः प्रसिद्धं वचनं तैत्तिरीयोपनिषदः अस्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। 'मातृदेवो भव, पितृदेवो भव, आचार्यदेवो भव, अतिथिदेवो भव' तैत्तिरीयोपनिषद् की अमूल्य शिक्षा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अतिथि-सत्कारे कानि शिष्टाचार-कार्याणि करणीयानि? (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्रणामः तथा मधुर-स्वागतम्" },
            { id: "b", text: "आसनं जलं च प्रदानम्" },
            { id: "c", text: "विनम्र-भाषणेन कुशलक्षेम-पृच्छा" },
            { id: "d", text: "द्वारं पिधाय मौन-धारणम्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अतिथि को प्रणाम, आसन, जल और मधुर वचनों से सम्मानित करना भारतीय संस्कृति का आदर्श है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आदर प्रकट करने के लिए 'त्वम्' के स्थान पर किस शब्द का प्रयोग होता है, और उसके साथ क्रिया किस पुरुष में रहती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भवान् / भवती; क्रिया सदा प्रथमपुरुष में रहती है" },
            { id: "b", text: "अहम्; क्रिया सदा उत्तमपुरुष में रहती है" },
            { id: "c", text: "त्वम्; क्रिया सदा मध्यमपुरुष में रहती है" },
            { id: "d", text: "ते; क्रिया सदा लङ् लकार में रहती है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'भवान्' (पुल्लिंग) तथा 'भवती' (स्त्रीलिंग) आदरसूचक शब्द हैं और इनके साथ क्रिया सदा प्रथमपुरुष में प्रयुक्त होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'पठति' तथा 'खादति' (लट् लकार) पदयोः लोट् लकारे प्रथमपुरुष एकवचन रूपे क्रमशः के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पठतु तथा खादतु" },
            { id: "b", text: "पठसि तथा खादसि" },
            { id: "c", text: "पठामि तथा खादामि" },
            { id: "d", text: "अपठत् तथा अखादत्" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "लोट् लकार (आज्ञार्थक/विनम्र अनुरोध) प्रथमपुरुष एकवचन में '-तु' प्रत्यय जुड़ता है: पठतु, खादतु, पिबतु।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'अतिथिदेवो भव' में प्रयुक्त 'भव' तथा 'सुस्वागतम्' पदयोः क्रमशः व्याकरणिक-परिचयः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'भव' — भू धातुः लोट् लकारः मध्यमपुरुषः एकवचनम्; 'सुस्वागतम्' — सु + स्वागतम् (उपसर्ग-युक्त पदम्)" },
            { id: "b", text: "'भव' — लङ् लकारः बहुवचनम्; 'सुस्वागतम्' — सर्वनामम्" },
            { id: "c", text: "'भव' — षष्ठी विभक्तिः; 'सुस्वागतम्' — क्रियापदम्" },
            { id: "d", text: "दोनों नपुंसकलिंग विशेषण हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'भव' (हो जाओ) भू धातु लोट् लकार मध्यमपुरुष एकवचन है, और 'सुस्वागतम्' में 'सु' उपसर्ग जुड़ा है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'भवान्' शब्द के साथ मध्यमपुरुष की क्रिया (जैसे 'भवान् पठ') का प्रयोग करना व्याकरण की दृष्टि से शुद्ध है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'भवान्' के साथ सदा प्रथमपुरुष की क्रिया का प्रयोग होता है — जैसे 'भवान् पठतु', न कि 'भवान् पठ'।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "लोट् लकार में प्रयुक्त शुद्ध शिष्टाचार-वाक्यानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आगच्छतु, उपविशतु।" },
            { id: "b", text: "भवान् इदं शीतलं जलं पिबतु।" },
            { id: "c", text: "भवान् जलपानं करोतु।" },
            { id: "d", text: "भवान् कृपया अत्र गच्छसि।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) शुद्ध हैं; (d) अशुद्ध है क्योंकि 'भवान्' के साथ 'गच्छसि' नहीं, 'गच्छतु' होना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 11
    // =========================================================================
    {
      title: "क्रीडास्पर्धा",
      description:
        "एकादशः पाठः (दीपकम्) — विद्यालय की खेल-प्रतियोगिता पर संवाद, खेलों के संस्कृत नाम, अस्मद्-युष्मद् सर्वनाम व दिव्यांग-सशक्तिकरण।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं संवाद-सारांशः (Sports Competition Dialogue)</h2>
        <p><strong>"क्रीडास्पर्धा"</strong> (खेल प्रतियोगिता) विद्यालय के क्रीडाङ्गण (खेल के मैदान) में मित्रों — <em>हुमा, इन्द्रः, फेंकनः, प्रसन्ना, रामचरणः</em> आदि के बीच का सजीव संवाद है। इस पाठ में विद्यालय की विभिन्न खेल प्रतियोगिताओं (कबड्डी, क्रिकेट, फुटबॉल, दौड़, बैडमिंटन आदि) का परिचय दिया गया है और विशेष बात यह है कि एक नेत्रहीन विद्यार्थी (<strong>रामचरणः</strong>) अपने साथियों के साथ <strong>विशेष ध्वनि-युत कन्दुक (Sound Ball)</strong> या अन्य स्पर्धाओं में भाग लेता है — जो <em>समावेशिता (Inclusivity)</em> और टीम-भावना का सन्देश देता है।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख-संवादः (Key Dialogue Excerpt)</span>
          <p><strong>हुमा:</strong> यूयं कुत्र गच्छथ? (तुम सब कहाँ जा रहे हो?)<br/>
          <strong>इन्द्रः:</strong> वयं विद्यालयं गच्छामः। अद्य अस्माकं विद्यालये <span class="note-formula">क्रीडास्पर्धाः</span> सन्ति।<br/>
          <strong>प्रसन्ना:</strong> किं बालिकाः अपि खेलिष्यन्ति? (क्या लड़कियाँ भी खेलेंगी?)<br/>
          <strong>हुमा:</strong> आम्, बालिकाः बालकाः च मिलित्वा खेलिष्यन्ति। <span class="note-formula">क्रीडा शरीरं स्वस्थं करोति।</span></p>
        </div>

        <h2>2. क्रीडा-शब्दावली एवं सर्वनाम-प्रयोगः (Sports Vocabulary &amp; Pronouns)</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत-पदम्</th>
              <th>हिन्दी / English अर्थः</th>
              <th>संवादे प्रयोगः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">क्रीडास्पर्धा</span></td>
              <td>खेल प्रतियोगिता / Sports competition</td>
              <td>अस्माकं विद्यालये क्रीडास्पर्धा अस्ति।</td>
            </tr>
            <tr>
              <td><span class="note-formula">कन्दुकक्रीडा / पादकन्दुकम्</span></td>
              <td>गेंद का खेल / Football</td>
              <td>छात्राः पादकन्दुकं क्रीडन्ति।</td>
            </tr>
            <tr>
              <td><span class="note-formula">हस्तकन्दुकम् / चतुरङ्गम्</span></td>
              <td>Volleyball / शतरंज (Chess)</td>
              <td>चतुरङ्गम् बुद्धि-क्रीडा अस्ति।</td>
            </tr>
            <tr>
              <td><span class="note-formula">धावनम् / निधुवनम्</span></td>
              <td>दौड़ / Running</td>
              <td>धावन-प्रतियोगितायां मम मित्रं प्रथमम् अस्ति।</td>
            </tr>
            <tr>
              <td><span class="note-formula">अस्माकम् / युष्माकम्</span></td>
              <td>हमारा (Our) / तुम्हारा (Your)</td>
              <td>अस्माकं दलम् (हमारी टीम) विजयी भविष्यति।</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अस्मद् व युष्मद् के महत्वपूर्ण रूप (Pronoun Forms used in Lesson)</h2>
        <table>
          <thead>
            <tr>
              <th>विभक्तिः</th>
              <th>अस्मद् (मैं / हम)</th>
              <th>युष्मद् (तुम / आप)</th>
              <th>वाक्य-प्रयोगः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>प्रथमा</td>
              <td>अहम्, आवाम्, वयम्</td>
              <td>त्वम्, युवाम्, यूयम्</td>
              <td>वयं क्रीडामः। यूयं पश्यथ।</td>
            </tr>
            <tr>
              <td>षष्ठी (का/के/की)</td>
              <td><span class="note-formula">मम, आवयोः, अस्माकम्</span></td>
              <td><span class="note-formula">तव, युवयोः, युष्माकम्</span></td>
              <td>मम नाम हुमा। अस्माकं विद्यालयः।</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — मम / तव / अस्माकम् का प्रयोग</span>
          <p><strong>प्रश्नः:</strong> रिक्त-स्थान भरिए: (क) ___ विद्यालयः सुन्दरः अस्ति। (हमारा) (ख) ___ नाम किम्? (तुम्हारा) (ग) ___ प्रियः क्रीडा पादकन्दुकम् अस्ति। (मेरा)</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">अस्माकं</span> विद्यालयः सुन्दरः अस्ति। (ख) <span class="note-formula">तव</span> नाम किम्? (ग) <span class="note-formula">मम</span> प्रिया क्रीडा पादकन्दुकम् अस्ति।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — लृट् लकार (भविष्यत् काल) परिचयः</span>
          <p><strong>प्रश्नः:</strong> 'खेलति' (लट् लकार) का भविष्यत् काल (लृट् लकार) एकवचन एवं बहुवचन लिखिए।</p>
          <p><strong>हलम्:</strong> एकवचनम्: <span class="note-formula">खेलिष्यति</span> (खेलेगा) &nbsp;|&nbsp; बहुवचनम्: <span class="note-formula">खेलिष्यन्ति</span> (खेलेंगे)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — खेलों से लाभ (Benefits of Sports)</span>
          <p><strong>प्रश्नः:</strong> क्रीडायाः द्वौ लाभौ संस्कृते लिखत।</p>
          <p><strong>हलम्:</strong> (१) <span class="note-formula">क्रीडया शरीरं स्वस्थं बलवच्च भवति।</span> (२) <span class="note-formula">क्रीडायाः परस्परं मैत्री-भावः वर्धते।</span></p>
        </div>

        <h2>5. सावधानी (Exam Tip)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">षष्ठी विभक्ति के तीन प्रमुख रूप</span>
          <ul>
            <li>'मम' (मेरा), 'तव' (तुम्हारा), 'अस्माकम्' (हमारा) और 'युष्माकम्' (तुम्हारा-बहुवचन) में विसर्ग नहीं लगता; ध्यान दें कि 'अस्माकम्' व 'युष्माकम्' में अंत में <strong>हलन्त् म्</strong> आता है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'क्रीडास्पर्धा' पाठे कस्य विद्यालये खेल-प्रतियोगिताः आयोजिताः सन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "छात्राणां विद्यालये" },
            { id: "b", text: "राजभवने" },
            { id: "c", text: "रेलयाने" },
            { id: "d", text: "आपणे (बाज़ार में)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सभी मित्र अपने विद्यालय के क्रीडाङ्गण में आयोजित खेल प्रतियोगिता में भाग लेने जा रहे हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'___ नाम रामः अस्ति।' (मेरा नाम राम है) — उचितं सर्वनामपदं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अहम्" },
            { id: "b", text: "मम" },
            { id: "c", text: "त्वम्" },
            { id: "d", text: "यूयम्" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'मेरा' अर्थ के लिए अस्मद् की षष्ठी विभक्ति एकवचन 'मम' का प्रयोग होता है (मम नाम रामः अस्ति)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'क्रीडास्पर्धा' पाठानुसारं बालिकाः अपि बालकैः सह मिलित्वा खेलन्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। पाठ में स्पष्ट कहा गया है कि बालक और बालिकाएँ मिलकर खेल प्रतियोगिताओं में भाग लेते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु षष्ठी-विभक्तेः शुद्ध-सर्वनामपदानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मम (मेरा)" },
            { id: "b", text: "तव (तुम्हारा)" },
            { id: "c", text: "अस्माकम् (हमारा)" },
            { id: "d", text: "अहम् (मैं)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मम, तव और अस्माकम् षष्ठी विभक्ति के रूप हैं, जबकि 'अहम्' प्रथमा विभक्ति एकवचन है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संस्कृत-क्रीडाशब्दावल्यानुसारं 'पादकन्दुकम्', 'हस्तकन्दुकम्' तथा 'चतुरङ्गम्' केषां क्रीडानां नामानि सन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्रमशः फुटबॉल, वॉलीबॉल और शतरंज" },
            { id: "b", text: "क्रमशः क्रिकेट, कबड्डी और दौड़" },
            { id: "c", text: "क्रमशः हॉकी, तैराकी और कुश्ती" },
            { id: "d", text: "क्रमशः बैडमिंटन, लूडो और खो-खो" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "पादकन्दुकम् = Football, हस्तकन्दुकम् = Volleyball, तथा चतुरङ्गम् = Chess (शतरंज)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'खेलति' (लट् लकार) पदस्य लृट् लकारे (भविष्यत् काल) एकवचन एवं बहुवचन रूपे क्रमशः के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खेलिष्यति तथा खेलिष्यन्ति" },
            { id: "b", text: "अखेलत् तथा अखेलन्" },
            { id: "c", text: "खेलतु तथा खेलन्तु" },
            { id: "d", text: "खेलिष्यसि तथा खेलिष्यथ" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "लृट् लकार (भविष्यत् काल) प्रथमपुरुष में 'खेलिष्यति' (एकवचन) और 'खेलिष्यन्ति' (बहुवचन) रूप बनते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'क्रीडास्पर्धा' पाठे नेत्रहीन-विद्यार्थी रामचरणः कया रीत्या खेलति तथा एषः प्रसंगः किं सन्देशं ददाति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विशेष ध्वनि-युत कन्दुकेन सहपाठिभिः सह खेलति — यत् समावेशितायाः (Inclusivity) एवं दल-भावनायाः सन्देशं ददाति" },
            { id: "b", text: "सः केवलं दर्शकः भूत्वा बाहर तिष्ठति" },
            { id: "c", text: "सः खेल-नियमान् न पालयति" },
            { id: "d", text: "केवलं धावन-प्रतियोगितायां एकाकी धावति" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "रामचरण का ध्वनि-युक्त गेंद से मित्रों के साथ खेलना दिव्यांग-सशक्तिकरण और समावेशिता (Inclusivity) का सुंदर उदाहरण है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'अस्माकम्' तथा 'युष्माकम्' पदयोः अन्ते विसर्गः (ः) भवति (यथा 'अस्माकः')।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'अस्माकम्' (हमारा) और 'युष्माकम्' (तुम्हारा) के अन्त में हलन्त् 'म्' आता है, विसर्ग नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अस्मद्' व 'युष्मद्' सर्वनाम-रूपेषु शुद्धानि युग्मानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मम — तव (षष्ठी एकवचन)" },
            { id: "b", text: "आवयोः — युवयोः (षष्ठी द्विवचन)" },
            { id: "c", text: "अस्माकम् — युष्माकम् (षष्ठी बहुवचन)" },
            { id: "d", text: "वयम् — सः (उत्तम-मध्यम जोड़ा)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) अस्मद्-युष्मद् की षष्ठी विभक्ति के शुद्ध जोड़े हैं; 'सः' तद् सर्वनाम (प्रथमपुरुष) का रूप है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },

    // =========================================================================
    // CHAPTER 12
    // =========================================================================
    {
      title: "दशमः त्वम् असि",
      description:
        "द्वादशः पाठः (दीपकम्) — दश बालकानां मनोरञ्जक-कथा, 'दशमः त्वम् असि' इति बोधः तथा संस्कृत-संख्याज्ञानम् (1 तः 10 पर्यन्तम्)।",
      htmlContent: `
        <h2>1. पाठपरिचयः एवं कथा-सारः (Story Summary &amp; Moral)</h2>
        <p><strong>"दशमः त्वम् असि"</strong> (दसवें तुम हो!) संस्कृत की अत्यंत प्रसिद्ध एवं हास्यपूर्ण लोककथा है। एक बार <strong>दश बालकाः (दस बालक)</strong> स्नान करने के लिए नदी पर गए। नदी पार करने के बाद नायक ने गिना कि कहीं कोई नदी में डूब तो नहीं गया! प्रत्येक बार वह केवल अन्य नौ साथियों को गिनता और <em>स्वयं को गिनना भूल जाता</em>, जिससे सब रोने लगे। तभी वहाँ एक बुद्धिमान् <strong>पथिकः (राहगीर)</strong> आया। उसने नायक से गिनती करवाई और नौ गिनने के बाद मुस्कुराकर कहा — <span class="note-formula">"दशमः त्वम् असि!"</span> (दसवें तुम हो!)।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कथायाः मुख्य-संवादः (Climax Dialogue)</span>
          <p><strong>पथिकः:</strong> बालकाः! युष्माकं दुःखस्य कारणं किम्?<br/>
          <strong>नायकः:</strong> वयं दश बालकाः स्नातुम् आगच्छाम। इदानीं नव एव स्मः। एकः नद्यां मग्नः!<br/>
          <strong>पथिकः (गणयित्वा):</strong> एकः, द्वौ, त्रयः, चत्वारः, पञ्च, षट्, सप्त, अष्ट, नव — <span class="note-formula">दशमः त्वम् असि!</span><br/>
          <strong>सर्वे बालकाः:</strong> प्रहृष्टाः भूत्वा गृहम् अगच्छन्।</p>
        </div>

        <h2>2. संस्कृत-संख्याः एवं क्रमवाचक-संख्याः (Numbers 1 to 10 &amp; Ordinals)</h2>
        <table>
          <thead>
            <tr>
              <th>अङ्कः</th>
              <th>संख्यावाचक (Cardinal: पुल्लिंग / सामान्य)</th>
              <th>क्रमवाचक (Ordinal: -वाँ / -th)</th>
              <th>उदाहरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><span class="note-formula">एकः</span> (पु.), एका (स्त्री.), एकम् (नपुं.)</td>
              <td>प्रथमः (1st)</td>
              <td>एकः बालकः</td>
            </tr>
            <tr>
              <td>2</td>
              <td><span class="note-formula">द्वौ</span> (पु.), द्वे (स्त्री./नपुं.)</td>
              <td>द्वितीयः (2nd)</td>
              <td>द्वौ बालकौ</td>
            </tr>
            <tr>
              <td>3</td>
              <td><span class="note-formula">त्रयः</span> (पु.), तिस्रः (स्त्री.), त्रीणि (नपुं.)</td>
              <td>तृतीयः (3rd)</td>
              <td>त्रयः बालकाः</td>
            </tr>
            <tr>
              <td>4</td>
              <td><span class="note-formula">चत्वारः</span> (पु.), चतस्रः (स्त्री.), चत्वारि (नपुं.)</td>
              <td>चतुर्थः (4th)</td>
              <td>चत्वारः वेदाः</td>
            </tr>
            <tr>
              <td>5</td>
              <td><span class="note-formula">पञ्च</span> (तीनों लिंगों में समान)</td>
              <td>पञ्चमः (5th)</td>
              <td>पञ्च अङ्गुलयः</td>
            </tr>
            <tr>
              <td>6</td>
              <td><span class="note-formula">षट्</span></td>
              <td>षष्ठः (6th)</td>
              <td>षट् ऋतवः</td>
            </tr>
            <tr>
              <td>7</td>
              <td><span class="note-formula">सप्त</span></td>
              <td>सप्तमः (7th)</td>
              <td>सप्त दिनानि</td>
            </tr>
            <tr>
              <td>8</td>
              <td><span class="note-formula">अष्ट</span></td>
              <td>अष्टमः (8th)</td>
              <td>अष्ट दिशः</td>
            </tr>
            <tr>
              <td>9</td>
              <td><span class="note-formula">नव</span></td>
              <td>नवमः (9th)</td>
              <td>नव ग्रहाः</td>
            </tr>
            <tr>
              <td>10</td>
              <td><span class="note-formula">दश</span></td>
              <td><span class="note-formula">दशमः (10th)</span></td>
              <td>दशमः त्वम् असि</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल किए गए अभ्यास-प्रश्नाः (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 1 — कथा-बोधः</span>
          <p><strong>प्रश्नः:</strong> (क) कति बालकाः स्नानाय अगच्छन्? (ख) ते कुत्र अगच्छन्? (ग) बालकान् कः अगणयत्?</p>
          <p><strong>हलम्:</strong> (क) <span class="note-formula">दश बालकाः</span> &nbsp;|&nbsp; (ख) <span class="note-formula">नदीम्</span> &nbsp;|&nbsp; (ग) <span class="note-formula">पथिकः</span> (पहले नायक ने गिना और स्वयं को भूल गया, फिर पथिक ने सही गिनती करवाई)।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">उदाहरणम् 2 — लिंग के अनुसार 1 से 4 तक संख्या प्रयोग</span>
          <p><strong>प्रश्नः:</strong> कोष्ठक की संख्या का शुद्ध संस्कृत रूप भरिए: (क) ___ बालिकाः (3) (ख) ___ पुस्तकानि (4) (ग) ___ नेत्रे (2)।</p>
          <p><strong>हलम्:</strong> (क) बालिकाः स्त्रीलिंग है &rarr; <span class="note-formula">तिस्रः</span> बालिकाः। (ख) पुस्तकानि नपुंसकलिंग है &rarr; <span class="note-formula">चत्वारि</span> पुस्तकानि। (ग) नेत्रे नपुंसकलिंग है &rarr; <span class="note-formula">द्वे</span> नेत्रे।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् 3 — लङ् लकार (भूतकाल) क्रिया पहचान</span>
          <p><strong>प्रश्नः:</strong> कथा में आए 'अगच्छन्', 'अपश्यत्', 'अवदत्' किस लकार के हैं?</p>
          <p><strong>हलम्:</strong> ये तीनों क्रियापद <strong>लङ् लकार (भूतकाल / Past Tense)</strong> के हैं (जिनके आरम्भ में 'अ-' लगा होता है)।</p>
        </div>

        <h2>4. स्मरणीय मुख्य बिंदु (Exam Tip)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">संख्या-नियम (Important Rule)</span>
          <ul>
            <li>संस्कृत में केवल <strong>1 से 4 (एक, द्वि, त्रि, चतुर्)</strong> तक की संख्याएँ लिंग के अनुसार बदलती हैं; <strong>5 (पञ्च) से आगे</strong> सभी संख्याएँ तीनों लिंगों में समान रहती हैं!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "संस्कृत संख्या-ज्ञानम् (1 से 20) एवं क्रमवाचक त्वरित पत्रक",
          description: "एक से बीस तक संस्कृत संख्याएँ और 1-4 के त्रि-लिंग रूपों की त्वरित तालिका।",
          htmlContent: `
            <h2>संस्कृत संख्या-सारणी (1 तः 20 पर्यन्तम्)</h2>
            <ul>
              <li><strong>1–10:</strong> एक, द्वि, त्रि, चतुर्, पञ्च, षट्, सप्त, अष्ट, नव, दश।</li>
              <li><strong>11–15:</strong> एकादश, द्वादश, त्रयोदश, चतुर्दश, पञ्चदश।</li>
              <li><strong>16–20:</strong> षोडश, सप्तदश, अष्टादश, नवदश (एकोनविंशतिः), विंशतिः।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "कथायाम् आरम्भे कति बालकाः नद्यां स्नानाय अगच्छन्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नव (9)" },
            { id: "b", text: "दश (10)" },
            { id: "c", text: "अष्ट (8)" },
            { id: "d", text: "एकादश (11)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "प्रारम्भ में दश (10) बालक नदी पर स्नान करने गए थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'___ बालिकाः क्रीडन्ति।' (3 लड़कियाँ खेलती हैं) — अत्र उचितं संख्यापदं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "त्रयः" },
            { id: "b", text: "तिस्रः" },
            { id: "c", text: "त्रीणि" },
            { id: "d", text: "चतस्रः" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'बालिकाः' स्त्रीलिंग शब्द है, अतः '3' के लिए स्त्रीलिंग संख्यापद 'तिस्रः' का प्रयोग होगा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथायां नायकः स्वयम् अगणयित्वा केवलम् अन्यान् नव बालकान् एव अगणयत्।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। नायक स्वयं को गिनना भूल जाता था, इसलिए वह हर बार 9 ही गिनता था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु 5 तः 10 पर्यन्तं शुद्धानि संस्कृत-संख्यापदानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पञ्च (5)" },
            { id: "b", text: "सप्त (7)" },
            { id: "c", text: "दश (10)" },
            { id: "d", text: "चत्वारः (5)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "पञ्च (5), सप्त (7), दश (10) शुद्ध हैं; 'चत्वारः' का अर्थ 4 होता है, 5 नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'___ पुस्तकानि' (4) तथा '___ नेत्रे' (2) — नपुंसकलिंगानुसारं शुद्धे संख्यापदे क्रमशः के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चत्वारः तथा द्वौ" },
            { id: "b", text: "चत्वारि तथा द्वे" },
            { id: "c", text: "चतस्रः तथा द्वे" },
            { id: "d", text: "चत्वारि तथा द्वौ" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'पुस्तकानि' व 'नेत्रे' नपुंसकलिंग पद हैं, अतः नपुंसकलिंग में 4 के लिए 'चत्वारि' और 2 के लिए 'द्वे' प्रयुक्त होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथायां प्रयुक्तानि 'अगच्छन्', 'अपश्यत्' तथा 'अवदत्' क्रियापदानि कस्य लकारस्य (कालस्य) सन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लट् लकारस्य (वर्तमान काल)" },
            { id: "b", text: "लङ् लकारस्य (भूतकाल / Past Tense)" },
            { id: "c", text: "लृट् लकारस्य (भविष्यत् काल)" },
            { id: "d", text: "लोट् लकारस्य (आज्ञार्थक)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "जिन क्रियापदों के आरम्भ में 'अ-' लगा होता है (अगच्छन्, अपश्यत्, अवदत्), वे लङ् लकार (भूतकाल) के रूप होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संस्कृत-भाषायां संख्यापदानां लिङ्ग-परिवर्तनस्य शुद्धः नियमः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल 1 से 4 (एक, द्वि, त्रि, चतुर्) तक की संख्याएँ लिंग के अनुसार बदलती हैं; 5 (पञ्च) से आगे तीनों लिंगों में समान रहती हैं" },
            { id: "b", text: "1 से 10 तक सभी संख्याएँ हर लिंग में बदलती हैं" },
            { id: "c", text: "कोई भी संस्कृत संख्या लिंग के अनुसार नहीं बदलती" },
            { id: "d", text: "केवल 5 से 10 तक की संख्याएँ लिंग के अनुसार बदलती हैं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "एक, द्वि, त्रि, चतुर् के रूप पुल्लिंग, स्त्रीलिंग व नपुंसकलिंग में भिन्न होते हैं, जबकि पञ्च (5) से आगे रूप समान रहते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "नदीं तीर्त्वा वस्तुतः एकः बालकः नद्यां मग्नः अभवत्, अतः अन्ते केवलं नव बालकाः एव अवशिष्टाः।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। कोई भी बालक नहीं डूबा था—नायक स्वयं को गिनना भूल रहा था, जिसे बुद्धिमान पथिक ने 'दशमः त्वम् असि' कहकर समझाया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु शुद्धानि क्रमवाचक-संख्यापदानि एवं 11-20 संख्यापदानि चिनुत: (सभी सही विकल्प चुनें)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दशमः = 10th (दसवाँ)" },
            { id: "b", text: "द्वादश = 12" },
            { id: "c", text: "षोडश = 16" },
            { id: "d", text: "पञ्चदश = 5" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), और (c) शुद्ध हैं; 'पञ्चदश' का अर्थ 15 होता है (5 का अर्थ 'पञ्च' होता है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
