import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS2_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "सारंगी (Sarangi, NCERT Class 2) — सभी 26 पाठ: कहानियाँ, कविताएँ, शब्द-अर्थ, व्याकरण (संज्ञा, विलोम, वचन, लिंग, संयुक्ताक्षर) और अभ्यास प्रश्न-उत्तर।",
  books: [
    {
      title: "Class 2 Sarangi Hindi — Complete 26-Chapter Grammar & Story Guide",
      author: "EduPulse Primary Hindi Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Hindi",
      description:
        "Complete Class 2 Sarangi (Hindi) handbook covering all 26 NCERT lessons with transliterated summaries, shabd-arth, vyakaran rules (Vilom, Vachan, Sangya, Sanyuktakshar), and morals.",
      fileName: "class2-sarangi-hindi-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit 1 & 2: Parivaar, Jeev-Jantu & Rang-Birangi Duniya (Ch. 1 - 12)",
          lines: [
            "1. Neema ki Dadi: Neema returning from school and sharing stories with her loving Dadi.",
            "2. Ghar: Sweet poem about why home feels warmer and safer than any palace.",
            "3. Mala ki Chandi ki Payal: Mala's jingling silver anklet (chhan-chhan) and hiding it safely.",
            "4. Maa: Poem celebrating Mother's unconditional care and hard work.",
            "5. Thathu aur Main: Joyful bond between a child and grandfather (Thathu) doing fun activities.",
            "6. Cheenta: Hardworking little ant carrying food and never giving up.",
            "7. Tillu Ji: Funny poem about Tillu Ji's adventures and rhymes.",
            "8. Teen Dost: Three colourful friends (Red, Yellow, Blue) mixing to create new colours.",
            "9. Duniya Rang-Birangi: Poem exploring colours of nature, birds, flowers, and rainbow.",
            "10. Kaun: Riddle poem about a naughty little creature (mouse) nibbling things at night.",
            "11. Baingani Jojo: Story of a cute purple character/dog Jojo and playful curiosity.",
            "12. Tosiya ka Sapna: Tosiya's colourful dream full of strange and wonderful sights.",
          ],
        },
        {
          heading: "Unit 3, 4 & 5: Prakriti, Khel & Aasman (Ch. 13 - 26)",
          lines: [
            "13. Talab: Pond life - fish, frogs, lotus, ducks, and keeping water bodies clean.",
            "14. Beej: Tiny seed growing into a tall tree with water, soil, and sunshine.",
            "15. Kisan: Hardworking farmer growing food crops in sun and rain.",
            "16. Mooli: Teamwork story of pulling out a giant radish (Dada, Dadi, Poti, Dog, Cat, Mouse).",
            "17. Barsaat aur Mendhak: Monsoon rain bringing cheerful croaking frogs and puddles.",
            "18. Sher aur Choohe ki Dosti: Lion and tiny Mouse helping each other (kindness is never wasted).",
            "19. Out: Traditional outdoor games (gilli-danda, cricket, pitthu) and sportsmanship.",
            "20. Chhupan-Chhupai: Classic hide-and-seek game, counting, and friendship.",
            "21. Hathi Cycle Chala Raha Tha: Humorous story/poem of an elephant riding a bicycle.",
            "22. Char Dishayein: Four directions - Poorab (East), Paschim (West), Uttar (North), Dakshin (South).",
            "23. Chanda Mama: Belonging and moonlight poem about Chanda Mama.",
            "24. Gire Taal mein Chanda Mama: Reflection of the moon in a pond ripples.",
            "25. Sabse Bada Chhata: Sharing a giant umbrella with friends and animals during rain.",
            "26. Baadal: Clouds bringing cool breeze, thunder, and joyful rain.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 2 Hindi — सारंगी प्रथम सत्र परीक्षा (पाठ 1-13)",
      description:
        "परिवार, रंग, जंतु और प्रकृति से जुड़े पाठ 1 से 13 तक का संपूर्ण अभ्यास।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "नीमा की दादी",
        "घर",
        "माला की चाँदी की पायल",
        "माँ",
        "थाथू और मैं",
        "चींटा",
        "टिल्लू जी",
        "तीन दोस्त",
        "दुनिया रंग-बिरंगी",
        "कौन",
        "बैंगनी जोजो",
        "तोसिया का सपना",
        "तालाब",
      ],
    },
    {
      title: "Class 2 Hindi — सारंगी द्वितीय सत्र परीक्षा (पाठ 14-26)",
      description:
        "बीज, किसान, खेल, दिशाएँ, चंदा और बादल से जुड़े पाठ 14 से 26 तक का संपूर्ण अभ्यास।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "बीज",
        "किसान",
        "मूली",
        "बरसात और मेंढक",
        "शेर और चूहे की दोस्ती",
        "आउट",
        "छुपान-छुपाई",
        "हाथी साइकिल चला रहा था",
        "चार दिशाएँ",
        "चंदा मामा",
        "गिरे ताल में चंदा मामा",
        "सबसे बड़ा छाता",
        "बादल",
      ],
    },
  ],
  chapters: [
    {
      title: "नीमा की दादी",
      description:
        "पाठ 1 — स्कूल से लौटकर दादी के साथ समय बिताती नीमा की प्यारी कहानी, घुटनों का दर्द व आपसी देखभाल।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>नीमा की दादी</strong> हमें दिखाती हैं कि दादी और पोती का रिश्ता कितना प्यारा होता है! नीमा रोज़ स्कूल से घर लौटकर अपनी दादी को स्कूल की सारी मज़ेदार बातें बताती है और उनके पास बैठती है।</p>
        <ul>
          <li>बड़ों के प्रति स्नेह और देखभाल की भावना समझना।</li>
          <li><strong>मात्रा</strong> और <strong>शब्द-अर्थ</strong> का अभ्यास करना।</li>
        </ul>
        <h2>2. पाठ का मुख्य सार</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">दादी और नीमा की बातें</span>
          <p>नीमा दोपहर को स्कूल से लौटती है। दादी के घुटनों में दर्द रहता है, इसलिए वे ज़्यादा बाहर नहीं जा पातीं। नीमा दादी का मन बहलाती है और फिर बाहर खेलने से पहले दादी को भी अपने खेल और दोस्तों के किस्से सुनाती है।</p>
        </div>
        <h2>3. शब्द-अर्थ व व्याकरण तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ</th><th>विलोम / वचन</th></tr></thead>
          <tbody>
            <tr><td><strong>इंतज़ार</strong></td><td>राह देखना (प्रतीक्षा)</td><td>—</td></tr>
            <tr><td><strong>दर्द</strong></td><td>पीड़ा, तकलीफ</td><td>आराम</td></tr>
            <tr><td><strong>कहानी</strong></td><td>किस्सा</td><td>कहानियाँ (बहुवचन)</td></tr>
            <tr><td><strong>दोपहर</strong></td><td>दिन का बीच का समय</td><td>सुबह / शाम</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — पाठ बोध</span><p><strong>प्रश्न:</strong> नीमा स्कूल से लौटकर सबसे पहले किससे बातें करती थी?</p><p><strong>उत्तर:</strong> अपनी <strong>दादी</strong> से।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — वचन बदलो</span><p><strong>प्रश्न:</strong> 'कहानी' और 'बात' के बहुवचन बनाओ।</p><p><strong>उत्तर:</strong> कहानी &rarr; <strong>कहानियाँ</strong> | बात &rarr; <strong>बातें</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — बुजुर्गों की मदद</span><p><strong>प्रश्न:</strong> दादी के घुटनों में दर्द हो तो हम उनकी मदद कैसे कर सकते हैं?</p><p><strong>उत्तर:</strong> उन्हें पानी, दवा या चश्मा पास लाकर और उनके पास बैठकर प्यारी बातें करके।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">सीख</span><p>दादा-दादी हमारे घर की शोभा हैं—रोज़ कुछ समय उनके साथ जरूर बिताएँ।</p></div>
      `,
      questions: [
        {
          text: "नीमा स्कूल से लौटकर किसे अपनी सारी बातें सुनाती थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अपनी दादी को" },
            { id: "b", text: "पड़ोसी के कुत्ते को" },
            { id: "c", text: "दुकानदार को" },
            { id: "d", text: "किसी को नहीं" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नीमा अपनी दादी से बहुत प्यार करती थी और स्कूल की हर बात उन्हें बताती थी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'इंतज़ार' शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दौड़ना" },
            { id: "b", text: "राह देखना (प्रतीक्षा करना)" },
            { id: "c", text: "सो जाना" },
            { id: "d", text: "चिल्लाना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "इंतज़ार करने का अर्थ है किसी की प्रतीक्षा करना या राह देखना।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "नीमा की दादी को अपने घर के बाहर जाने में परेशानी होती थी क्योंकि उनके घुटनों में दर्द था।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "दादी के घुटनों में दर्द रहता था, इसलिए नीमा उनका मन बहलाती थी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बुजुर्गों की सेवा और सम्मान करने के सही तरीके चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उनसे विनम्रता से बात करना" },
            { id: "b", text: "ज़रूरत का सामान पास लाकर देना" },
            { id: "c", text: "उनके साथ समय बिताना" },
            { id: "d", text: "उनकी बात अनसुनी करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "विनम्र बात, मदद और साथ समय बिताना बुजुर्गों के प्रति सम्मान दर्शाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कहानी' शब्द का सही बहुवचन रूप क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कहानो" },
            { id: "b", text: "कहानियाँ" },
            { id: "c", text: "कहानीयाँ" },
            { id: "d", text: "कहाने" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ई-कारांत स्त्रीलिंग शब्द 'कहानी' का बहुवचन बनाते समय बड़ी 'ई' को छोटी 'इ' कर के 'याँ' जोड़ते हैं: कहानियाँ।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'दर्द' शब्द का सही विलोम (उलटा) शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पीड़ा" },
            { id: "b", text: "तकलीफ" },
            { id: "c", text: "आराम" },
            { id: "d", text: "प्रतीक्षा" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'दर्द' (पीड़ा/तकलीफ) का विलोम 'आराम' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "नीमा अपनी दादी का मन कैसे बहलाती थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दादी को अकेले छोड़कर बाज़ार भाग जाती थी" },
            { id: "b", text: "स्कूल से लौटकर दादी के पास बैठकर अपने खेल और दोस्तों के किस्से सुनाती थी" },
            { id: "c", text: "दादी से नाराज़ होकर चुप रहती थी" },
            { id: "d", text: "सारा दिन टीवी देखती थी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नीमा रोज़ स्कूल से लौटकर दादी के पास बैठती और उन्हें स्कूल, खेल व दोस्तों की मज़ेदार बातें सुनाकर उनका मन बहलाती थी।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'दोपहर' शब्द का अर्थ दिन का बीच का समय होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! सुबह और शाम के बीच दिन का मध्य समय 'दोपहर' कहलाता है, जब नीमा स्कूल से घर लौटती थी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही एकवचन–बहुवचन जोड़े चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कहानी — कहानियाँ" },
            { id: "b", text: "बात — बातें" },
            { id: "c", text: "दवा — दवाएँ" },
            { id: "d", text: "दादी — दादो" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "कहानी-कहानियाँ, बात-बातें और दवा-दवाएँ सही बहुवचन हैं; 'दादी' का बहुवचन 'दादियाँ' होता है, 'दादो' नहीं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "घर",
      description:
        "पाठ 2 — घर की गर्माहट, सुरक्षा और अपनेपन पर सुंदर कविता, तुकांत शब्द व घर की चीज़ों के नाम।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>पूरी दुनिया में घूम आओ, पर जो सुकून और प्यार हमें अपने <strong>घर</strong> में मिलता है, वह कहीं और नहीं मिलता! <strong>घर</strong> कविता बताती है कि ईंट-पत्थर से मकान बनता है, और परिवार के प्यार से वह प्यारा <strong>घर</strong> बनता है।</p>
        <ul>
          <li>घर में रहने वाले सभी लोगों और कमरों के नाम जानना।</li>
          <li><strong>समान अर्थ (पर्यायवाची)</strong> और <strong>तुकांत शब्द</strong> सीखना।</li>
        </ul>
        <h2>2. कविता का भाव</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">अपना घर सबसे प्यारा!</span>
          <p>घर हमें धूप, आँधी, सर्दी और बारिश से बचाता है। घर में माँ-पापा, दादा-दादी और भाई-बहन सब साथ रहते हैं। अपना छोटा-सा घर भी स्वर्ग से कम नहीं लगता!</p>
        </div>
        <h2>3. शब्द-अर्थ व समानार्थक शब्द तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>समान अर्थ</th><th>संबंधित कमरा / वस्तु</th></tr></thead>
          <tbody>
            <tr><td><strong>घर</strong></td><td>गृह, आवास, मकान</td><td>बैठक, रसोई, शयनकक्ष</td></tr>
            <tr><td><strong>प्यारा</strong></td><td>दुलारा, सुंदर</td><td>हमारा घर सबसे प्यारा है।</td></tr>
            <tr><td><strong>आँगन</strong></td><td>घर के बीच का खुला भाग</td><td>आँगन में तुलसी का पौधा है।</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — घर क्यों ज़रूरी है?</span><p><strong>प्रश्न:</strong> घर हमें किन तीन मौसमों से बचाता है?</p><p><strong>उत्तर:</strong> घर हमें <strong>तेज़ धूप (गर्मी), ठंड (सर्दी) और बारिश</strong> से बचाता है।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — तुकांत शब्द</span><p><strong>प्रश्न:</strong> 'घर' और 'नाम' के दो-दो तुकांत शब्द लिखो।</p><p><strong>उत्तर:</strong> घर &rarr; <strong>पर, डर, भर</strong> | नाम &rarr; <strong>काम, शाम, दाम</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — घर की सफाई</span><p><strong>प्रश्न:</strong> हम अपने घर को साफ कैसे रख सकते हैं?</p><p><strong>उत्तर:</strong> खिलौने और किताबें सही जगह रखकर और कूड़ा डस्टबिन में डालकर।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">याद रखें</span><p>मकान ईंटों से बनता है, पर <strong>घर</strong> परिवार के प्यार और सहयोग से बनता है।</p></div>
      `,
      questions: [
        {
          text: "'घर' शब्द का सही समान अर्थ (पर्यायवाची) क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गृह (आवास)" },
            { id: "b", text: "नदी" },
            { id: "c", text: "पहाड़" },
            { id: "d", text: "सड़क" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घर, गृह और आवास एक ही अर्थ वाले शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'घर' का तुकांत (मिलता-जुलता) शब्द कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "डर" },
            { id: "b", text: "मेज़" },
            { id: "c", text: "फूल" },
            { id: "d", text: "आम" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'घर' और 'डर' दोनों के अंत में 'र' ध्वनि है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "घर हमें धूप, बारिश और सर्दी से सुरक्षित रखता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हमारा घर हमें हर मौसम और खतरे से सुरक्षित रखता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "घर को साफ-सुथरा रखने के सही काम चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "जूते-चप्पल सही जगह रखना" },
            { id: "b", text: "खिलौने समेटकर रखना" },
            { id: "c", text: "कागज के टुकड़े कूड़ेदान में डालना" },
            { id: "d", text: "दीवारों पर कीचड़ लगाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "जूते, खिलौने सही जगह रखना और कूड़ा डस्टबिन में डालना घर को स्वच्छ रखते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ईंट-पत्थर से मकान बनता है, पर वह प्यारा 'घर' किससे बनता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल महँगे पर्दों से" },
            { id: "b", text: "परिवार के प्यार और सहयोग से" },
            { id: "c", text: "बड़े दरवाज़ों से" },
            { id: "d", text: "सड़क की धूल से" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मकान ईंट-पत्थर से बनता है, पर परिवार के लोगों के प्यार, साथ और सहयोग से वही एक प्यारा घर बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "घर के बीच के खुले भाग को क्या कहते हैं, जहाँ अक्सर तुलसी का पौधा लगाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आँगन" },
            { id: "b", text: "रसोई" },
            { id: "c", text: "सीढ़ी" },
            { id: "d", text: "दरवाज़ा" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घर के बीच का खुला भाग 'आँगन' कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'नाम' शब्द के सही तुकांत (मिलते-जुलते) शब्दों का समूह कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "घर, पर, डर" },
            { id: "b", text: "काम, शाम, दाम" },
            { id: "c", text: "फूल, धूल, मूल" },
            { id: "d", text: "पेड़, मेड़, भेड़" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'नाम' के साथ काम, शाम और दाम की अंतिम ध्वनि ('-आम') मिलती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'बैठक', 'रसोई' और 'शयनकक्ष' घर के अलग-अलग कमरों के नाम हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! बैठक में मेहमान बैठते हैं, रसोई में खाना बनता है और शयनकक्ष सोने का कमरा होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'प्यारा' शब्द के सही समान अर्थ (पर्यायवाची) चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दुलारा" },
            { id: "b", text: "सुंदर" },
            { id: "c", text: "प्रिय" },
            { id: "d", text: "कड़वा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "दुलारा, सुंदर और प्रिय 'प्यारा' के समान अर्थ वाले शब्द हैं, जबकि 'कड़वा' स्वाद बताता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "माला की चाँदी की पायल",
      description:
        "पाठ 3 — नन्ही माला की छन-छन करती चाँदी की पायल, परिवार का स्नेह, ध्वनि शब्द और वस्तुओं को संभालकर रखना।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>छन-छन-छन! <strong>माला की चाँदी की पायल</strong> एक चुलबुली कहानी है। माला जहाँ भी जाती है, उसकी पायल की छन-छन आवाज़ से सबको तुरंत पता चल जाता है कि माला आ रही है!</p>
        <ul>
          <li>ध्वनि वाले शब्द (<span class="note-formula">छन-छन</span>, <span class="note-formula">टप-टप</span>) पहचानना।</li>
          <li><strong>चंद्रबिंदु (ँ)</strong> और <strong>बड़ी ई (ी)</strong> की मात्रा का अभ्यास।</li>
        </ul>
        <h2>2. कहानी का सार</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पायल की छन-छन!</span>
          <p>नन्ही माला के पास चाँदी की पायल थी। जब वह पूरे घर में दौड़ती, तो पायल से "छन-छन" आवाज़ आती—सब जान जाते माला कहाँ छिपी है! एक दिन माला ने सोचा क्यों न पायल उतारकर छिपा दें ताकि वह सबको चुपके से चौंका सके, और परिवार वाले प्यार से उसकी खोज करने लगे!</p>
        </div>
        <h2>3. शब्द-अर्थ व ध्वनि तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ / आवाज़</th><th>उदाहरण</th></tr></thead>
          <tbody>
            <tr><td><strong>पायल</strong></td><td>पैर में पहना जाने वाला गहना</td><td>चाँदी की पायल</td></tr>
            <tr><td><strong>छन-छन</strong></td><td>पायल या घुँघरू की आवाज़</td><td>पायल छन-छन बजती है।</td></tr>
            <tr><td><strong>चाँदी</strong></td><td>सफेद चमकदार धातु</td><td>च + ा + ँ + द + ी</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — आवाज़ पहचान</span><p><strong>प्रश्न:</strong> माला की पायल किस धातु की थी और कैसी आवाज़ करती थी?</p><p><strong>उत्तर:</strong> माला की पायल <strong>चाँदी</strong> की थी और वह <strong>छन-छन</strong> आवाज़ करती थी।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — अन्य आवाज़ें</span><p><strong>प्रश्न:</strong> घंटी और बारिश की बूँदों की आवाज़ कैसी होती है?</p><p><strong>उत्तर:</strong> घंटी &rarr; <strong>टन-टन</strong> | बारिश &rarr; <strong>टिप-टिप</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — चीज़ें संभालना</span><p><strong>प्रश्न:</strong> हमें अपनी कीमती या पसंदीदा चीज़ें कहाँ रखनी चाहिए?</p><p><strong>उत्तर:</strong> एक निश्चित और सुरक्षित जगह पर, ताकि वे खोएँ नहीं।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">ध्यान रखें</span><p>चीज़ों को खेल में भी सही जगह पर संभालकर रखना चाहिए ताकि समय पर वे तुरंत मिल जाएँ।</p></div>
      `,
      questions: [
        {
          text: "माला की पायल किस चीज़ की बनी थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कागज की" },
            { id: "b", text: "चाँदी की" },
            { id: "c", text: "लकड़ी की" },
            { id: "d", text: "मिट्टी की" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पाठ का शीर्षक ही 'माला की चाँदी की पायल' है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पायल के बजने पर कैसी आवाज़ आती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "छन-छन" },
            { id: "b", text: "भौं-भौं" },
            { id: "c", text: "काँव-काँव" },
            { id: "d", text: "धड़ाम" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पायल और घुँघरू चलने पर छन-छन की मीठी ध्वनि करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पायल हाथों की उँगलियों में पहनी जाती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पायल पैरों में पहनी जाती है, उँगलियों में अँगूठी पहनी जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही आवाज़ (ध्वनि) जोड़े चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पायल — छन-छन" },
            { id: "b", text: "घंटी — टन-टन" },
            { id: "c", text: "बारिश — टिप-टिप" },
            { id: "d", text: "किताब — दहाड़ना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पायल छन-छन, घंटी टन-टन और बारिश टिप-टिप करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "एक दिन माला ने अपनी पायल उतारकर क्यों छिपा दी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि वह पायल बेचने गई थी" },
            { id: "b", text: "ताकि पायल की आवाज़ न आए और वह सबको चुपके से चौंका सके" },
            { id: "c", text: "क्योंकि पायल टूट गई थी" },
            { id: "d", text: "क्योंकि उसे पायल पसंद नहीं थी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पायल की छन-छन से सब जान जाते थे कि माला कहाँ है, इसलिए उसने सबको चौंकाने के लिए पायल छिपा दी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'चाँदी' शब्द में किस-किस मात्रा/चिह्न का प्रयोग हुआ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "छोटी इ (ि) और ओ (ो)" },
            { id: "b", text: "चंद्रबिंदु (ँ) और बड़ी ई (ी) की मात्रा" },
            { id: "c", text: "ऐ (ै) की मात्रा" },
            { id: "d", text: "रेफ (र्) की मात्रा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "च + ा + ँ + द + ी = चाँदी, जिसमें आ की मात्रा, चंद्रबिंदु (ँ) और बड़ी ई (ी) की मात्रा आती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अपनी कीमती या पसंदीदा चीज़ों को खोने से बचाने के लिए हमें क्या करना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उन्हें कहीं भी फेंक देना चाहिए" },
            { id: "b", text: "उन्हें एक निश्चित और सुरक्षित जगह पर संभालकर रखना चाहिए" },
            { id: "c", text: "खेल में उन्हें बगीचे में गाड़ देना चाहिए" },
            { id: "d", text: "उन्हें कभी इस्तेमाल नहीं करना चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चीज़ों को खेल में भी सही व सुरक्षित स्थान पर रखने से वे खोती नहीं हैं और समय पर तुरंत मिल जाती हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "घंटी के बजने पर 'टन-टन' और बारिश की बूँदों से 'टिप-टिप' की आवाज़ आती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! ये दोनों ध्वनि (आवाज़) बताने वाले शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "चंद्रबिंदु (ँ) वाले सभी सही शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चाँदी" },
            { id: "b", text: "पाँव" },
            { id: "c", text: "आँख" },
            { id: "d", text: "पायल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "चाँदी, पाँव और आँख में चंद्रबिंदु (ँ) लगा है, जबकि 'पायल' में कोई चंद्रबिंदु नहीं है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "माँ",
      description:
        "पाठ 4 — माँ के निस्वार्थ प्रेम, त्याग और देखभाल पर भावपूर्ण कविता व माता के प्रति आभार।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>माँ</strong> वह पहला शब्द है जो बच्चा बोलना सीखता है! यह प्यारी कविता माँ के बिना थके किए गए कामों, मीठी लोरी, स्वादिष्ट भोजन और असीम प्यार को सलाम करती है।</p>
        <ul>
          <li>माँ के कार्यों के प्रति कृतज्ञता (आभार) व्यक्त करना।</li>
          <li><strong>चंद्रबिंदु (ँ)</strong> से बने शब्द (<span class="note-formula">माँ, आँचल, छाँव</span>) लिखना।</li>
        </ul>
        <h2>2. कविता का सार</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">माँ की ममता</span>
          <p>सुबह सबसे पहले उठने से लेकर रात में हमें सुलाने तक माँ हर पल हमारा ध्यान रखती हैं। जब हम उदास होते हैं या गिर जाते हैं, तो माँ की एक मुस्कान और गले लगाना सारा दर्द दूर कर देता है।</p>
        </div>
        <h2>3. शब्द-अर्थ व विशेषण तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ</th><th>समान अर्थ</th></tr></thead>
          <tbody>
            <tr><td><strong>माँ</strong></td><td>जन्म देने वाली माता</td><td>माता, जननी, अम्मा</td></tr>
            <tr><td><strong>ममता</strong></td><td>माँ का गहरा प्यार</td><td>स्नेह, दुलार</td></tr>
            <tr><td><strong>छाँव</strong></td><td>ठंडी छाया</td><td>शीतल छाया</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — समान अर्थ</span><p><strong>प्रश्न:</strong> 'माँ' के दो और हिंदी शब्द लिखो।</p><p><strong>उत्तर:</strong> <strong>माता</strong> और <strong>जननी</strong> (या अम्मा)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — हम माँ की मदद कैसे करें?</span><p><strong>प्रश्न:</strong> छोटे बच्चे माँ के काम में हाथ कैसे बँटा सकते हैं?</p><p><strong>उत्तर:</strong> अपना बिस्तर व बस्ता ठीक रखकर, पौधों को पानी देकर और खाना बिना गिराए खाकर।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — विलोम शब्द</span><p><strong>प्रश्न:</strong> 'सुबह', 'हँसना' और 'धूप' के विलोम लिखो।</p><p><strong>उत्तर:</strong> सुबह &harr; <strong>शाम</strong> | हँसना &harr; <strong>रोना</strong> | धूप &harr; <strong>छाँव</strong>।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">याद रखें</span><p>रोज़ माता-पिता को धन्यवाद और प्रणाम कहना न भूलें!</p></div>
      `,
      questions: [
        {
          text: "इनमें से 'माँ' शब्द का समान अर्थ (पर्यायवाची) कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जननी (माता)" },
            { id: "b", text: "सखी" },
            { id: "c", text: "बहिन" },
            { id: "d", text: "चाची" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "माँ, माता और जननी एक ही अर्थ वाले शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'धूप' शब्द का सही विलोम (उलटा) शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गर्मी" },
            { id: "b", text: "छाँव" },
            { id: "c", text: "आग" },
            { id: "d", text: "रोशनी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "धूप का उलटा शब्द छाँव (छाया) होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हमें अपनी माँ और पिताजी के छोटे-छोटे कामों में मदद करनी चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मिलकर काम करने से परिवार में खुशी बढ़ती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बच्चे घर में माँ की मदद करने के लिए कौन-से काम कर सकते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अपनी किताबें व बस्ता सजाकर रखना" },
            { id: "b", text: "पौधों में पानी देना" },
            { id: "c", text: "मेज़ पर गिलास या चम्मच रखना" },
            { id: "d", text: "पूरे कमरे में कचरा फैलाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "बस्ता सँभालना, पौधों को पानी देना और मेज़ सजाना माँ के लिए बहुत अच्छी मदद हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "जब हम गिर जाते हैं या उदास होते हैं, तो हमारा सारा दर्द कौन दूर कर देता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "माँ की प्यारी मुस्कान और गले लगाना" },
            { id: "b", text: "तेज़ धूप" },
            { id: "c", text: "खिलौने टूट जाना" },
            { id: "d", text: "ज़ोर से चिल्लाना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "माँ की ममता, उनकी एक मुस्कान और प्यार भरा गले लगाना बच्चे का सारा दर्द दूर कर देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सुबह' और 'हँसना' शब्दों के सही विलोम (उलटे) शब्द कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दोपहर और गाना" },
            { id: "b", text: "शाम और रोना" },
            { id: "c", text: "रात और खेलना" },
            { id: "d", text: "सवेरा और मुस्कुराना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'सुबह' का उलटा 'शाम' और 'हँसना' का उलटा 'रोना' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'ममता' शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कड़ा गुस्सा" },
            { id: "b", text: "माँ का गहरा प्यार, स्नेह और दुलार" },
            { id: "c", text: "ठंडी हवा" },
            { id: "d", text: "सुबह की धूप" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'ममता' का अर्थ माँ का निस्वार्थ और गहरा प्यार (स्नेह/दुलार) है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'माँ', 'आँचल' और 'छाँव' शब्दों में चंद्रबिंदु (ँ) का प्रयोग होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! माँ, आँचल और छाँव तीनों में चंद्रबिंदु (ँ) लगता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'माँ' शब्द के सही समान अर्थ (पर्यायवाची) चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "माता" },
            { id: "b", text: "जननी" },
            { id: "c", text: "अम्मा" },
            { id: "d", text: "मित्र" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "माता, जननी और अम्मा 'माँ' के समानार्थी शब्द हैं, जबकि 'मित्र' का अर्थ दोस्त होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "थाथू और मैं",
      description:
        "पाठ 5 — दादा जी (थाथू) और बच्चे की दोस्ती, साथ में मस्ती-खेल, और क्षेत्रीय भाषा के प्यारे शब्दों का परिचय।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>भारत के अलग-अलग हिस्सों में दादा जी को अलग-अलग प्यारे नामों से बुलाते हैं—दक्षिण भारत (तमिलनाडु आदि) में दादा जी को प्यार से <strong>थाथू (थाता)</strong> कहते हैं! इस पाठ में बच्चा और उसके थाथू खूब मज़े से साथ खेलते, सैर करते और ठहाके लगाते हैं।</p>
        <ul>
          <li>भारत की विविध भाषाओं के पारिवारिक शब्द जानना।</li>
          <li><strong>क्रिया शब्द</strong> (हँसना, दौड़ना, छिपना, खाना) पहचानना।</li>
        </ul>
        <h2>2. कहानी का आनंद</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">थाथू सबसे अच्छे दोस्त!</span>
          <p>थाथू और बच्चा हर काम साथ करते हैं—चश्मा ढूँढना, बगीचे में खेलना, मज़ेदार आवाजें निकालना और शाम की हवा खाना। बुजुर्गों के साथ खेलने से बच्चे और बड़े दोनों जवान व खुश महसूस करते हैं!</p>
        </div>
        <h2>3. पारिवारिक शब्द तालिका</h2>
        <table>
          <thead><tr><th>रिश्ता</th><th>अलग-अलग भाषाओं में नाम</th><th>आदत / गुण</th></tr></thead>
          <tbody>
            <tr><td><strong>दादा जी</strong></td><td>थाथू / थाता (तमिल), बाबा, दादू</td><td>कहानी सुनाना, सैर कराना</td></tr>
            <tr><td><strong>दादी जी</strong></td><td>पाटी, अज्जी, दादी</td><td>स्नेह व अच्छी सीख देना</td></tr>
            <tr><td><strong>मित्र</strong></td><td>दोस्त, सखा, साथी</td><td>मिलकर खेलना</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — 'थाथू' कौन हैं?</span><p><strong>प्रश्न:</strong> इस पाठ में 'थाथू' किसे कहा गया है?</p><p><strong>उत्तर:</strong> बच्चे के <strong>दादा जी</strong> को प्यार से 'थाथू' कहा गया है।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — क्रिया शब्द चुनो</span><p><strong>प्रश्न:</strong> <em>"थाथू और मैं बगीचे में दौड़ते हैं।"</em> वाक्य में काम वाला शब्द (क्रिया) कौन-सा है?</p><p><strong>उत्तर:</strong> <strong>दौड़ते</strong> (दौड़ना)।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — समानार्थक</span><p><strong>प्रश्न:</strong> आपके घर में दादा जी या नाना जी को किस नाम से पुकारते हैं?</p><p><strong>उत्तर:</strong> दादा जी / दादू / बाबा / थाथू / नाना जी।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">याद रखें</span><p>हर भाषा और हर क्षेत्र के शब्द सुंदर होते हैं—उनका आदर करें और नए शब्द सीखें!</p></div>
      `,
      questions: [
        {
          text: "'थाथू और मैं' पाठ में 'थाथू' किसे कहा गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दादा जी को" },
            { id: "b", text: "छोटे भाई को" },
            { id: "c", text: "मामा जी को" },
            { id: "d", text: "मित्र को" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "दक्षिण भारत की कुछ भाषाओं में दादा जी को प्यार से थाथू (थाता) कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "वाक्य 'मैं रोज़ बगीचे में खेलता हूँ' में क्रिया (काम) वाला शब्द कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बगीचे" },
            { id: "b", text: "खेलता" },
            { id: "c", text: "रोज़" },
            { id: "d", text: "मैं" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'खेलता' (खेलना) किसी काम के करने को दर्शाता है, अतः यह क्रिया है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "दादा-दादी हमारे सबसे अच्छे दोस्त और मार्गदर्शक बन सकते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "दादा-दादी के साथ खेलकर और बातें करके हमें बहुत खुशी व ज्ञान मिलता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से सभी 'क्रिया' (काम बताने वाले) शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हँसना" },
            { id: "b", text: "दौड़ना" },
            { id: "c", text: "पढ़ना" },
            { id: "d", text: "चश्मा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "हँसना, दौड़ना और पढ़ना क्रियाएँ हैं। चश्मा एक वस्तु (संज्ञा) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "दक्षिण भारत (तमिलनाडु आदि) में दादा जी को प्यार से क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मामा जी" },
            { id: "b", text: "थाथू (थाता)" },
            { id: "c", text: "चाचा जी" },
            { id: "d", text: "भैया" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "दक्षिण भारत के तमिलनाडु आदि क्षेत्रों में दादा जी को प्यार से 'थाथू' या 'थाता' कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठ में बच्चा और उसके थाथू साथ मिलकर क्या-क्या करते थे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चश्मा ढूँढना, बगीचे में खेलना और मज़ेदार आवाज़ें निकालना" },
            { id: "b", text: "केवल चुपचाप कमरे में बैठना" },
            { id: "c", text: "एक-दूसरे से बात न करना" },
            { id: "d", text: "हवाई जहाज़ चलाना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "थाथू और बच्चा पक्के दोस्त की तरह चश्मा ढूँढने, बगीचे में खेलने, शाम की हवा खाने और मज़ेदार आवाज़ें निकालने का आनंद लेते थे।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "वाक्य 'थाथू ने एक मज़ेदार कहानी सुनाई।' में क्रिया (काम बताने वाला) शब्द कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "थाथू" },
            { id: "b", text: "कहानी" },
            { id: "c", text: "सुनाई" },
            { id: "d", text: "मज़ेदार" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'सुनाई' (सुनाना) किसी काम के होने को बताता है, इसलिए यह क्रिया शब्द है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "दादी जी को भारत की अलग-अलग भाषाओं में पाटी या अज्जी भी कहा जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! अलग-अलग क्षेत्रीय भाषाओं में दादी जी को पाटी, अज्जी आदि प्यारे नामों से बुलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मित्र' शब्द के सही समान अर्थ (पर्यायवाची) चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दोस्त" },
            { id: "b", text: "सखा" },
            { id: "c", text: "साथी" },
            { id: "d", text: "शत्रु" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "दोस्त, सखा और साथी 'मित्र' के समानार्थी शब्द हैं; 'शत्रु' इसका विलोम (दुश्मन) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "चींटा",
      description:
        "पाठ 6 — नन्हे पर मेहनती चींटे की कविता, परिश्रम, मिल-जुलकर काम करना और अनुस्वार (ं) का अभ्यास।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>ज़मीन पर कतार में चलते नन्हे <strong>चींटे</strong> को देखा है? वह अपने शरीर से भी बड़ा मीठा दाना उठाकर दीवार पर चढ़ता है—गिरे तो फिर उठता है, पर कभी हार नहीं मानता! <strong>चींटा</strong> कविता हमें <strong>मेहनत, लगन और अनुशासन</strong> सिखाती है।</p>
        <ul>
          <li>मेहनती चींटे से सीख लेना: बार-बार कोशिश करने से सफलता मिलती है।</li>
          <li><strong>अनुस्वार (ं)</strong> और <strong>चंद्रबिंदु (ँ)</strong> के सही प्रयोग सीखना।</li>
        </ul>
        <h2>2. कविता का संदेश</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">छोटा चींटा, बड़ी सीख!</span>
          <p>चींटे कभी अकेले या बिना सोचे काम नहीं करते—वे एक सीधी कतार में चलते हैं, आपस में रास्ता बताते हैं और बारिश से पहले अपने बिल में दाना इकट्ठा कर लेते हैं!</p>
        </div>
        <h2>3. शब्द-अर्थ व लिंग तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ</th><th>लिंग बदलें (पुल्लिंग/स्त्रीलिंग)</th></tr></thead>
          <tbody>
            <tr><td><strong>चींटा</strong></td><td>छोटा परिश्रमी कीट</td><td>चींटा &harr; <strong>चींटी</strong></td></tr>
            <tr><td><strong>परिश्रम</strong></td><td>कड़ी मेहनत</td><td>मेहनत करने वाला = परिश्रमी</td></tr>
            <tr><td><strong>कतार</strong></td><td>सीधी पंक्ति (लाइन)</td><td>चींटियाँ कतार में चलती हैं।</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — चींटा कैसे चलता है?</span><p><strong>प्रश्न:</strong> चींटे हमेशा कैसे चलते दिखाई देते हैं?</p><p><strong>उत्तर:</strong> चींटे हमेशा एक सीधी <strong>कतार (लाइन)</strong> में मिलकर चलते हैं।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — लिंग बदलो</span><p><strong>प्रश्न:</strong> <em>चींटा, लड़का, मोर</em> के स्त्रीलिंग शब्द लिखो।</p><p><strong>उत्तर:</strong> चींटा &rarr; <strong>चींटी</strong> | लड़का &rarr; <strong>लड़की</strong> | मोर &rarr; <strong>मोरनी</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — चींटे से सीख</span><p><strong>प्रश्न:</strong> अगर आपको कोई सवाल पहली बार में न आए, तो चींटे से क्या सीख लेनी चाहिए?</p><p><strong>उत्तर:</strong> हार नहीं माननी चाहिए—दोबारा ध्यान से कोशिश करने पर काम ज़रूर हो जाता है!</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">परिश्रम ही कुंजी है!</span><p>कोशिश करने वालों की कभी हार नहीं होती—नन्हे चींटे से रोज़ थोड़ा अभ्यास करना सीखें।</p></div>
      `,
      questions: [
        {
          text: "चींटा हमें जीवन में कौन-सा सबसे बड़ा गुण सिखाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस्य करना" },
            { id: "b", text: "मेहनत और कभी हार न मानना" },
            { id: "c", text: "लड़ाई करना" },
            { id: "d", text: "दिन भर सोना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नन्हा चींटा बार-बार गिरने पर भी दाना उठाकर ले जाता है—यह मेहनत और लगन सिखाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'चींटा' शब्द का स्त्रीलिंग रूप क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चींटी" },
            { id: "b", text: "चींटे" },
            { id: "c", text: "चूहा" },
            { id: "d", text: "तितली" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'चींटा' पुल्लिंग है और उसका स्त्रीलिंग 'चींटी' होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चींटियाँ अक्सर एक सीधी कतार (पंक्ति) में चलती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चींटियाँ गंध का पीछा करते हुए एक सीधी पंक्ति में चलती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही पुल्लिंग — स्त्रीलिंग जोड़े चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चींटा — चींटी" },
            { id: "b", text: "बकरा — बकरी" },
            { id: "c", text: "मुर्गा — मुर्गी" },
            { id: "d", text: "शेर — गाय" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "चींटा-चींटी, बकरा-बकरी और मुर्गा-मुर्गी सही जोड़े हैं। शेर का स्त्रीलिंग शेरनी होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार चींटे बारिश आने से पहले अपने बिल में क्या इकट्ठा कर लेते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रंगीन पत्थर" },
            { id: "b", text: "खाने के दाने" },
            { id: "c", text: "सूखे पत्ते" },
            { id: "d", text: "मिट्टी के बर्तन" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मेहनती चींटे बारिश से पहले ही मेहनत करके अपने बिल में दाने इकट्ठा कर लेते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'परिश्रम' शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस करना" },
            { id: "b", text: "कड़ी मेहनत" },
            { id: "c", text: "सोते रहना" },
            { id: "d", text: "गुस्सा करना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'परिश्रम' का अर्थ कड़ी मेहनत होता है और मेहनत करने वाले को परिश्रमी कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अगर आपको कोई कठिन सवाल पहली बार में समझ न आए, तो नन्हे चींटे से क्या सीख लेनी चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किताब बंद करके हार मान लेनी चाहिए" },
            { id: "b", text: "हार न मानकर दोबारा ध्यान से कोशिश करनी चाहिए" },
            { id: "c", text: "किसी और का उत्तर नकल कर लेना चाहिए" },
            { id: "d", text: "रोने लगना चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जिस तरह चींटा गिरने पर भी बार-बार उठकर चढ़ता है, वैसे ही हमें भी बिना हार माने फिर से कोशिश करनी चाहिए।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'मोर' शब्द का स्त्रीलिंग रूप 'मोरनी' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! पुल्लिंग 'मोर' का स्त्रीलिंग रूप 'मोरनी' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अनुस्वार (ं) की बिंदी वाले सभी सही शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रंग" },
            { id: "b", text: "पंक्ति" },
            { id: "c", text: "पतंग" },
            { id: "d", text: "आँख" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "रंग, पंक्ति और पतंग में अनुस्वार (ं) की बिंदी है; 'आँख' में चंद्रबिंदु (ँ) लगा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "टिल्लू जी",
      description:
        "पाठ 7 — टिल्लू जी की हास्य कविता, संयुक्ताक्षर (ल्ल = ल + ल) और कल्पनाशील तुकबंदी का आनंद।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><strong>टिल्लू जी</strong> एक बेहद मज़ेदार और हँसी से भरपूर बाल-कविता है! इसकी अनोखी तुकबंदी पढ़कर बच्चों के चेहरे खिल उठते हैं। साथ ही हम <strong>ल्ल</strong> जैसे द्वित्व व्यंजन (एक ही अक्षर आधा और फिर पूरा) पढ़ना सीखते हैं।</p>
        <ul>
          <li>हास्य कविता को लय और भाव से पढ़ना।</li>
          <li><strong>द्वित्व व्यंजन</strong> (<span class="note-formula">टिल्लू, बिल्ली, पिल्ला, दिल्ली</span>) पहचानना।</li>
        </ul>
        <h2>2. कविता का मज़ेदार रंग</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">हँसी और तुक का खेल!</span>
          <p>कविता में टिल्लू जी अनोखी और हँसी भरी हरकतें करते हैं—जैसे स्कूल के बस्ते या किताबों के साथ मज़ेदार गड़बड़ियाँ! ऐसी कविताएँ पढ़ने की रुचि बढ़ाती हैं और शब्दों से खेलना सिखाती हैं।</p>
        </div>
        <h2>3. द्वित्व व्यंजन (आधा + पूरा अक्षर) तालिका</h2>
        <table>
          <thead><tr><th>द्वित्व अक्षर</th><th>उदाहरण शब्द</th><th>विशेषता</th></tr></thead>
          <tbody>
            <tr><td><strong>ल्ल</strong> (ल् + ल)</td><td>टिल्लू, बिल्ली, दिल्ली, गल्ला</td><td>ल पर ज़ोर देकर बोलते हैं</td></tr>
            <tr><td><strong>ट्ट</strong> (ट् + ट)</td><td>लट्टू, पट्टा, खट्टा</td><td>ट पर ज़ोर</td></tr>
            <tr><td><strong>च्च</strong> (च् + च)</td><td>बच्चा, सच्चा, कच्चा</td><td>च पर ज़ोर</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — 'ल्ल' वाले शब्द</span><p><strong>प्रश्न:</strong> 'टिल्लू' में 'ल्ल' आया है। इसी तरह 'ल्ल' वाले दो और शब्द लिखो।</p><p><strong>उत्तर:</strong> <strong>बिल्ली</strong> और <strong>दिल्ली</strong> (या गुल्ला, बल्ला)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — शब्द तोड़कर देखो</span><p><strong>प्रश्न:</strong> 'बच्चा' शब्द में कौन-सा अक्षर आधा और कौन-सा पूरा है?</p><p><strong>उत्तर:</strong> पहला <strong>च्</strong> आधा है और दूसरा <strong>चा</strong> पूरा है।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — कविता की लय</span><p><strong>प्रश्न:</strong> 'टिल्लू' से मिलता-जुलता एक मज़ेदार नाम बताओ।</p><p><strong>उत्तर:</strong> <strong>पिल्लू / लल्लू / मिल्लू</strong>।</p></div>
        <h2>5. अभ्यास टिप</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">बोलकर पढ़ें!</span><p>द्वित्व व्यंजन वाले शब्दों को थोड़ा रुककर व स्पष्ट बोलने से उच्चारण बिल्कुल साफ हो जाता है।</p></div>
      `,
      questions: [
        {
          text: "'टिल्लू' शब्द में किस अक्षर का आधा व पूरा रूप (द्वित्व) साथ आया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क" },
            { id: "b", text: "ल (ल्ल)" },
            { id: "c", text: "म" },
            { id: "d", text: "प" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "टिल्लू में आधा ल और पूरा ल (ल्ल) एक साथ जुड़े हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से किस शब्द में 'ल्ल' आया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिल्ली" },
            { id: "b", text: "किताब" },
            { id: "c", text: "सूरज" },
            { id: "d", text: "कमल" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'बिल्ली' में 'ल्ल' द्वित्व व्यंजन है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'बच्चा' और 'सच्चा' में आधा च और पूरा च साथ आते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बच्चा और सच्चा दोनों में 'च्च' का प्रयोग होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "द्वित्व व्यंजन (आधा + पूरा अक्षर) वाले सभी शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "टिल्लू" },
            { id: "b", text: "बल्ला" },
            { id: "c", text: "लट्टू" },
            { id: "d", text: "नमक" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "टिल्लू (ल्ल), बल्ला (ल्ल) और लट्टू (ट्ट) में द्वित्व व्यंजन हैं। नमक में कोई आधा अक्षर नहीं है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'बच्चा' शब्द में कौन-सा अक्षर आधा और कौन-सा पूरा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ब आधा और चा पूरा" },
            { id: "b", text: "पहला च् आधा और दूसरा चा पूरा" },
            { id: "c", text: "दोनों अक्षर आधे हैं" },
            { id: "d", text: "कोई अक्षर आधा नहीं है" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'बच्चा' में 'च्च' द्वित्व व्यंजन है, जिसमें पहला च् आधा और दूसरा चा पूरा होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "द्वित्व व्यंजन 'ट्ट' (ट् + ट) से बना सही शब्द कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिल्ली" },
            { id: "b", text: "सच्चा" },
            { id: "c", text: "लट्टू" },
            { id: "d", text: "नमक" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'लट्टू' (पट्टा, खट्टा की तरह) में 'ट्ट' द्वित्व व्यंजन आया है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'टिल्लू जी' जैसी हास्य कविताएँ पढ़ने से बच्चों को क्या मुख्य लाभ होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पढ़ने में रुचि बढ़ती है और शब्दों से खेलने का आनंद मिलता है" },
            { id: "b", text: "किताबें फट जाती हैं" },
            { id: "c", text: "बच्चे पढ़ना भूल जाते हैं" },
            { id: "d", text: "बस्ते खो जाते हैं" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "लय और तुकबंदी वाली हास्य कविताएँ बच्चों में पढ़ने के प्रति उत्साह जगाती हैं और भाषा-कौशल बढ़ाती हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "द्वित्व व्यंजन वाले शब्दों को थोड़ा रुककर व स्पष्ट बोलने से उच्चारण बिल्कुल साफ हो जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! आधे और पूरे व्यंजन पर हल्का ज़ोर देकर बोलने से शब्द का उच्चारण शुद्ध होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'टिल्लू' से मिलते-जुलते तुकांत (Rhyming) शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पिल्लू" },
            { id: "b", text: "मिल्लू" },
            { id: "c", text: "लल्लू" },
            { id: "d", text: "हाथी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पिल्लू, मिल्लू और लल्लू की लय व अंतिम ध्वनि 'टिल्लू' से मिलती है; 'हाथी' अलग है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "तीन दोस्त",
      description:
        "पाठ 8 — लाल, पीले और नीले तीन रंगीन दोस्तों के मिलने से नए रंग बनने की अनोखी कहानी और रंगों का विज्ञान।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>क्या आपने कभी पानी वाले दो रंग आपस में मिलाकर कोई तीसरा नया रंग बनाया है? <strong>तीन दोस्त</strong> कहानी में <strong>लाल, पीला और नीला</strong> तीन पक्के दोस्त हैं—जब वे हाथ मिलाते हैं तो जादू से <strong>नारंगी, हरा और बैंगनी</strong> रंग बन जाते हैं!</p>
        <ul>
          <li>तीन मुख्य रंग (<strong>प्राथमिक रंग</strong>) जानना: लाल, पीला, नीला।</li>
          <li>दो रंगों को मिलाकर नया रंग बनाने का जादू सीखना।</li>
        </ul>
        <h2>2. रंग मिलाने का जादू!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">तीन दोस्तों का कमाल</span>
          <p>एक घर में लाल, पीला और नीला रंग रहते थे। जब लाल और पीले ने हाथ मिलाया, तो <strong>नारंगी</strong> रंग बना! जब पीले और नीले मिले, तो <strong>हरा</strong> बना! और लाल व नीले के मिलने से सुंदर <strong>बैंगनी</strong> रंग चमक उठा!</p>
        </div>
        <h2>3. रंग मिलान तालिका</h2>
        <table>
          <thead><tr><th>पहला दोस्त</th><th>दूसरा दोस्त</th><th>नया बना रंग</th><th>प्रकृति में उदाहरण</th></tr></thead>
          <tbody>
            <tr><td>लाल</td><td>पीला</td><td><strong>नारंगी (Orange)</strong></td><td>संतरा, गेंदा फूल</td></tr>
            <tr><td>पीला</td><td>नीला</td><td><strong>हरा (Green)</strong></td><td>पत्ते, तोता, घास</td></tr>
            <tr><td>लाल</td><td>नीला</td><td><strong>बैंगनी (Purple/Violet)</strong></td><td>बैंगन, जामुन</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — हरा रंग कैसे बना?</span><p><strong>प्रश्न:</strong> कौन-से दो रंग मिलाने पर हरा रंग बनता है?</p><p><strong>उत्तर:</strong> <strong>पीला</strong> और <strong>नीला</strong> रंग मिलाने पर <strong>हरा</strong> रंग बनता है।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — तीन मूल रंग</span><p><strong>प्रश्न:</strong> पाठ के 'तीन दोस्त' कौन-कौन से तीन रंग थे?</p><p><strong>उत्तर:</strong> <strong>लाल, पीला और नीला</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — चीज़ों के रंग</span><p><strong>प्रश्न:</strong> बताओ <em>जामुन</em> और <em>संतरा</em> किस रंग के होते हैं?</p><p><strong>उत्तर:</strong> जामुन <strong>बैंगनी</strong> और संतरा <strong>नारंगी</strong> रंग का होता है।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">मित्रता की सीख</span><p>जैसे अलग-अलग रंग मिलकर सुंदर नए रंग बनाते हैं, वैसे ही मिल-जुलकर रहने से दुनिया खूबसूरत बनती है!</p></div>
      `,
      questions: [
        {
          text: "'तीन दोस्त' कहानी के मुख्य तीन रंग-दोस्त कौन थे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लाल, पीला और नीला" },
            { id: "b", text: "काला, सफेद और भूरा" },
            { id: "c", text: "हरा, गुलाबी और सुनहरा" },
            { id: "d", text: "केवल सफेद" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "लाल, पीला और नीला तीन दोस्त थे जिन्होंने मिलकर नए रंग बनाए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पीला और नीला रंग आपस में मिलाने से कौन-सा रंग बनता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हरा" },
            { id: "b", text: "काला" },
            { id: "c", text: "गुलाबी" },
            { id: "d", text: "सफेद" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पीला + नीला = हरा रंग।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "लाल और पीला रंग मिलाने से नारंगी रंग बनता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "लाल और पीले के मिलने से संतरी/नारंगी रंग तैयार होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही रंग-मिलावट जोड़े चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "लाल + पीला = नारंगी" },
            { id: "b", text: "पीला + नीला = हरा" },
            { id: "c", text: "लाल + नीला = बैंगनी" },
            { id: "d", text: "हरा + हरा = लाल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लाल+पीला=नारंगी, पीला+नीला=हरा और लाल+नीला=बैंगनी बनते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "लाल और नीला रंग आपस में मिलाने से कौन-सा नया रंग बनता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हरा" },
            { id: "b", text: "नारंगी" },
            { id: "c", text: "बैंगनी" },
            { id: "d", text: "पीला" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "लाल और नीला रंग मिलाने से सुंदर बैंगनी रंग बनता है (जैसे बैंगन और जामुन का रंग)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गेंदा का फूल और संतरा किस रंग के होते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नारंगी" },
            { id: "b", text: "बैंगनी" },
            { id: "c", text: "नीला" },
            { id: "d", text: "काला" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "संतरा और गेंदा फूल नारंगी रंग के होते हैं (जो लाल और पीले के मिलने से बनता है)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'तीन दोस्त' कहानी में अलग-अलग रंगों के मिलकर नए सुंदर रंग बनाने से हमें क्या सीख मिलती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सबको अलग-अलग लड़कर रहना चाहिए" },
            { id: "b", text: "मिल-जुलकर और दोस्ती से रहने पर दुनिया अधिक खूबसूरत बनती है" },
            { id: "c", text: "सिर्फ एक ही रंग अच्छा होता है" },
            { id: "d", text: "रंग कभी नहीं मिलते" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जिस तरह अलग रंग मिलकर सुंदर नए रंग बनाते हैं, वैसे ही मिल-जुलकर दोस्ती से रहने पर जीवन सुंदर बनता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "पीला और नीला रंग मिलाने से हरा रंग बनता है, जो पेड़ों के पत्तों और तोते का रंग होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! पीला + नीला = हरा रंग, जो प्रकृति में पत्तों, घास और तोते में दिखता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कहानी के तीन मुख्य प्राथमिक रंग-दोस्त चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "लाल" },
            { id: "b", text: "पीला" },
            { id: "c", text: "नीला" },
            { id: "d", text: "काला" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लाल, पीला और नीला तीन प्राथमिक (मूल) रंग-दोस्त थे जिनसे नारंगी, हरा और बैंगनी रंग बने।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "दुनिया रंग-बिरंगी",
      description:
        "पाठ 9 — रंगों से सजी सुंदर प्रकृति, इंद्रधनुष के रंग, पक्षी-फूल और विशेषण शब्दों का ज्ञान।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>सोचो अगर दुनिया में हर चीज़ सिर्फ काली या सफेद होती तो कैसा लगता? बोरिंग न! <strong>दुनिया रंग-बिरंगी</strong> कविता हमारी धरती के सुंदर रंगों—नीला आकाश, हरी घास, लाल गुलाब, पीली सरसों और सफेद बादलों—का जश्न मनाती है।</p>
        <ul>
          <li>प्रकृति की वस्तुओं को उनके सही <strong>रंग (विशेषण)</strong> से जोड़ना।</li>
          <li>रंगों के हिंदी नाम शुद्ध लिखना।</li>
        </ul>
        <h2>2. रंग-बिरंगी प्रकृति</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">रंगों की बहार</span>
          <p>कविता हमें आसपास ध्यान से देखने को कहती है—पपीहा, तितली, फूल, सूरज, नदी और इंद्रधनुष सब रंगों से हमारी आँखों को खुशी देते हैं।</p>
        </div>
        <h2>3. वस्तु और रंग (विशेषण) तालिका</h2>
        <table>
          <thead><tr><th>वस्तु / प्रकृति</th><th>मुख्य रंग</th><th>विशेषण युक्त पद</th></tr></thead>
          <tbody>
            <tr><td>घास और पत्ते</td><td>हरा</td><td>हरी-भरी घास</td></tr>
            <tr><td>आकाश / आसमान</td><td>नीला</td><td>नीला गगन</td></tr>
            <tr><td>सूरजमुखी / सरसों</td><td>पीला</td><td>पीले-पीले फूल</td></tr>
            <tr><td>टमाटर / गुलाब</td><td>लाल</td><td>लाल-लाल टमाटर</td></tr>
            <tr><td>कोयल / कौआ</td><td>काला</td><td>काली कोयल</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — रंग बताओ</span><p><strong>प्रश्न:</strong> <em>हरी मिर्च, नीला आकाश, लाल सेब</em> में रंग बताने वाले शब्द कौन-से हैं?</p><p><strong>उत्तर:</strong> <strong>हरी, नीला, लाल</strong> (इन्हें विशेषण कहते हैं)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — सफ़ेद वस्तुएँ</span><p><strong>प्रश्न:</strong> प्रकृति की कोई दो सफेद चीज़ों के नाम लिखो।</p><p><strong>उत्तर:</strong> <strong>बर्फ, दूध, बादल</strong> (या चमेली का फूल)।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — वाक्य बनाओ</span><p><strong>प्रश्न:</strong> 'रंग-बिरंगी' शब्द का वाक्य में प्रयोग करो।</p><p><strong>उत्तर:</strong> बगीचे में <strong>रंग-बिरंगी</strong> तितलियाँ उड़ रही हैं।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">प्रकृति प्रेम</span><p>फूलों को पौधे पर ही खिले रहने दें—तभी बगीचा रंग-बिरंगा दिखेगा!</p></div>
      `,
      questions: [
        {
          text: "'हरी घास और नीला आसमान' में 'हरी' और 'नीला' क्या बता रहे हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रंग (विशेषण)" },
            { id: "b", text: "संख्या" },
            { id: "c", text: "समय" },
            { id: "d", text: "नाम" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हरी और नीला घास तथा आसमान के रंग (विशेषता) बता रहे हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कोयल का रंग कैसा होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "काला" },
            { id: "b", text: "नारंगी" },
            { id: "c", text: "नीला" },
            { id: "d", text: "पीला" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कोयल काले रंग की होती है और बहुत मीठा गाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पेड़ों के पत्ते आमतौर पर हरे रंग के होते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पत्तियों में हरे रंग का तत्व होता है जिससे वे हरी दिखती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही वस्तु और उसके रंग का मिलान चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पका आम — पीला" },
            { id: "b", text: "ताज़ा दूध — सफेद" },
            { id: "c", text: "साफ आकाश — नीला" },
            { id: "d", text: "कोयला — पीला" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पका आम पीला, दूध सफेद और साफ आकाश नीला होता है। कोयला काला होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "वाक्य 'बगीचे में रंग-बिरंगी तितलियाँ उड़ रही हैं।' में 'रंग-बिरंगी' किसकी विशेषता बता रहा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तितलियों की" },
            { id: "b", text: "उड़ने की" },
            { id: "c", text: "पानी की" },
            { id: "d", text: "कोयले की" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'रंग-बिरंगी' विशेषण शब्द है जो बताता है कि 'तितलियाँ' कई सुंदर रंगों की हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "प्रकृति की किन चीज़ों का रंग आमतौर पर सफेद होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "टमाटर और मिर्च" },
            { id: "b", text: "बर्फ, दूध और चमेली का फूल" },
            { id: "c", text: "कौआ और कोयला" },
            { id: "d", text: "सरसों और सूरजमुखी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बर्फ, दूध और चमेली के फूल (तथा रुई जैसे बादल) सफेद रंग के होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "वाक्य 'लाल-लाल टमाटर और पीली सरसों खेत में सुंदर दिखते हैं।' में रंग बताने वाले कितने विशेषण शब्द आए हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एक" },
            { id: "b", text: "दो (लाल-लाल और पीली)" },
            { id: "c", text: "चार" },
            { id: "d", text: "एक भी नहीं" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "इस वाक्य में टमाटर का रंग 'लाल-लाल' और सरसों का रंग 'पीली'—ये दो रंग-विशेषण आए हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "हमें बगीचे के सुंदर फूलों को तोड़ने के बजाय पौधे पर ही खिले रहने देना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! फूलों को पौधे पर खिले रहने देने से ही बगीचा रंग-बिरंगा व जीवंत दिखता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "नीचे दिए शब्दों में से सभी रंग बताने वाले विशेषण शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हरा" },
            { id: "b", text: "नीला" },
            { id: "c", text: "पीला" },
            { id: "d", text: "तितली" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "हरा, नीला और पीला रंग बताने वाले विशेषण हैं, जबकि 'तितली' एक संज्ञा (जीव का नाम) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "कौन",
      description:
        "पाठ 10 — सोहनलाल द्विवेदी की प्रसिद्ध पहेली कविता: रात को किताबें कुतरने और बटन बिखेरने वाला शरारती 'चूहा' कौन?",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p><em>"किसने बटन हमारे कुतरे? किसने स्याही को बिखराया?"</em> — <strong>कौन</strong> एक बड़ी मज़ेदार पहेली-कविता है! रात के सन्नाटे में कोई चुपके से आकर चप्पल, कागज और रस्सी कुतर जाता है। बूझो तो जानें वह शरारती जीव कौन है? जी हाँ—नटखट <strong>चूहा</strong>!</p>
        <ul>
          <li>कविता के संकेतों से पहेली सुलझाना।</li>
          <li><strong>प्रश्नवाचक शब्द</strong> (<span class="note-formula">कौन, किसने, क्या, कहाँ</span>) सीखना।</li>
        </ul>
        <h2>2. कविता के मज़ेदार संकेत</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">रात का शरारती मेहमान!</span>
          <ul>
            <li>बटन कुतर डाले, स्याही बिखरा दी और चट कर गया अनगिनत दाने!</li>
            <li>रात भर खुर-खुर, कुतर-कुतर करता रहा और सुबह होते ही अपने बिल में जा छिपा!</li>
            <li>इस पहेली का जवाब है—<strong>चूहा</strong>!</li>
          </ul>
        </div>
        <h2>3. शब्द-अर्थ व प्रश्न शब्द तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ</th><th>वाक्य</th></tr></thead>
          <tbody>
            <tr><td><strong>कुतरना</strong></td><td>छोटे दाँतों से टुकड़े-टुकड़े काटना</td><td>चूहे ने कागज कुतर दिया।</td></tr>
            <tr><td><strong>स्याही</strong></td><td>लिखने की रंगीन दवात/इंक</td><td>कलम में नीली स्याही है।</td></tr>
            <tr><td><strong>रद्दी</strong></td><td>बेकार कटे-फटे कागज</td><td>रद्दी को रीसाइकल करते हैं।</td></tr>
            <tr><td><strong>कौन / किसने</strong></td><td>सवाल पूछने वाले शब्द</td><td>बटन <strong>किसने</strong> कुतरे?</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — पहेली का उत्तर</span><p><strong>प्रश्न:</strong> 'कौन' कविता में रात को चीज़ें कुतरने वाला जीव कौन है?</p><p><strong>उत्तर:</strong> <strong>चूहा</strong>।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — प्रश्न चिह्न (?) पहचान</span><p><strong>प्रश्न:</strong> जिस वाक्य में 'कौन' या 'किसने' से सवाल पूछा जाए, उसके अंत में कौन-सा चिह्न लगता है?</p><p><strong>उत्तर:</strong> <strong>प्रश्नवाचक चिह्न (?)</strong> — जैसे: <em>शरारत किसने की?</em></p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — चूहों से किताबें कैसे बचाएँ?</span><p><strong>प्रश्न:</strong> अपनी किताबें और कपड़े चूहों से बचाने के लिए क्या करना चाहिए?</p><p><strong>उत्तर:</strong> घर को साफ रखना चाहिए, खाना ढककर रखना चाहिए और किताबें बंद अलमारी या बस्ते में रखनी चाहिए।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">व्याकरण टिप</span><p>प्रश्न पूछने वाले वाक्यों के अंत में हमेशा <strong>? (प्रश्न चिह्न)</strong> लगाएँ, पूर्ण विराम (।) नहीं!</p></div>
      `,
      questions: [
        {
          text: "'कौन' कविता में बटन और कागज कुतरने वाला शरारती जीव कौन है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हाथी" },
            { id: "b", text: "चूहा" },
            { id: "c", text: "शेर" },
            { id: "d", text: "कछुआ" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रात को खुर-खुर करके कागज, कपड़े व बटन कुतरने वाला जीव चूहा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कुतरना' शब्द का अर्थ क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तेज़ दाँतों से छोटे-छोटे टुकड़ों में काटना" },
            { id: "b", text: "गेंद फेंकना" },
            { id: "c", text: "पानी में तैरना" },
            { id: "d", text: "गाना गाना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चूहे और गिलहरी अपने तेज़ आगे के दाँतों से चीज़ें कुतरते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "जब हम कोई सवाल पूछते हैं, तो वाक्य के अंत में प्रश्नवाचक चिह्न (?) लगाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जैसे: 'तुम्हारा नाम क्या है?' के अंत में प्रश्न चिह्न (?) लगता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से सभी प्रश्न पूछने वाले शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कौन" },
            { id: "b", text: "किसने" },
            { id: "c", text: "कहाँ" },
            { id: "d", text: "बटन" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "कौन, किसने और कहाँ प्रश्नवाचक शब्द हैं। बटन एक संज्ञा (वस्तु) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के अनुसार रात भर खुर-खुर करने वाला चूहा सुबह होते ही कहाँ जा छिपता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आसमान में" },
            { id: "b", text: "अपने बिल में" },
            { id: "c", text: "स्कूल के बस्ते में" },
            { id: "d", text: "तालाब के अंदर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रात भर शैतानी करने के बाद सुबह होते ही नटखट चूहा अपने बिल में जा छिपता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'स्याही' शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पेंसिल का रबड़" },
            { id: "b", text: "लिखने की रंगीन दवात या इंक" },
            { id: "c", text: "कमीज़ का बटन" },
            { id: "d", text: "कपड़े की रस्सी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कलम में भरी जाने वाली लिखने की रंगीन इंक या दवात को 'स्याही' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "इनमें से किस वाक्य में विराम चिह्न बिल्कुल सही लगा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किताब का पन्ना किसने काटा।" },
            { id: "b", text: "किताब का पन्ना किसने काटा?" },
            { id: "c", text: "चूहा बिल में गया?" },
            { id: "d", text: "वह किताब अच्छी है?" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जहाँ 'किसने' से सवाल पूछा गया हो, वहाँ वाक्य के अंत में प्रश्नवाचक चिह्न (?) लगता है, पूर्ण विराम (।) नहीं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "चूहों से किताबें बचाने के लिए किताबें बंद अलमारी या बस्ते में रखनी चाहिए और खाना ढककर रखना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! घर की सफाई रखने, खाना ढकने और किताबें बंद अलमारी/बस्ते में रखने से चूहे नुकसान नहीं पहुँचा पाते।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कविता में चूहे ने रात को क्या-क्या शैतानियाँ कीं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बटन कुतर डाले" },
            { id: "b", text: "स्याही बिखरा दी" },
            { id: "c", text: "कागज, चप्पल और रस्सी कुतर दी" },
            { id: "d", text: "सारा कमरा झाड़ू से साफ कर दिया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "चूहे ने रात में बटन, कागज, चप्पल, रस्सी कुतरी और स्याही बिखराई—उसने कमरा साफ नहीं किया!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "बैंगनी जोजो",
      description:
        "पाठ 11 — रंगों और कल्पना से भरी मज़ेदार कहानी 'बैंगनी जोजो', ऐ (ै) की मात्रा व विशेषण का अभ्यास।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>क्या आपने कभी बैंगनी रंग का पिल्ला या दोस्त देखा है? <strong>बैंगनी जोजो</strong> एक कल्पनाशील व मज़ेदार कहानी है जो बच्चों को रंगों की अनोखी दुनिया, <strong>ऐ (ै) की मात्रा</strong> और संवेदनशीलता से जोड़ती है।</p>
        <ul>
          <li>कहानी में कल्पना और हास्य का आनंद लेना।</li>
          <li><strong>ऐ (ै)</strong> और <strong>ओ (ो)</strong> की मात्रा वाले शब्द पढ़ना।</li>
        </ul>
        <h2>2. कहानी का मुख्य भाव</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">जोजो का अनोखा रंग!</span>
          <p>जोजो एक प्यारा और अनोखा किरदार है जो अलग दिखने के कारण तरह-तरह के मज़ेदार अनुभवों से गुज़रता है। कहानी बताती है कि रूप-रंग से ज़्यादा प्यारा हमारा स्वभाव और दोस्ती होती है!</p>
        </div>
        <h2>3. मात्रा व शब्द तालिका</h2>
        <table>
          <thead><tr><th>मात्रा / शब्द</th><th>उदाहरण</th><th>अर्थ / पहचान</th></tr></thead>
          <tbody>
            <tr><td><strong>ऐ (ै) की मात्रा</strong></td><td>बैंगनी, सैर, थैला, पैदल</td><td>अक्षर के ऊपर दो मात्राएँ</td></tr>
            <tr><td><strong>ओ (ो) की मात्रा</strong></td><td>जोजो, मोटा, छोटा, सोना</td><td>अक्षर के बगल में ओ की मात्रा</td></tr>
            <tr><td><strong>बैंगनी</strong></td><td>बैंगन जैसा रंग</td><td>लाल + नीले से बना रंग</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — मात्रा पहचान</span><p><strong>प्रश्न:</strong> 'बैंगनी' शब्द में 'ब' पर कौन-सी मात्रा लगी है?</p><p><strong>उत्तर:</strong> <strong>ऐ (ै)</strong> की मात्रा और साथ में बिंदु (ं)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — सब्ज़ी से बना रंग</span><p><strong>प्रश्न:</strong> किस सब्ज़ी के नाम पर 'बैंगनी' रंग का नाम पड़ा?</p><p><strong>उत्तर:</strong> <strong>बैंगन</strong> के नाम पर!</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — मित्रता</span><p><strong>प्रश्न:</strong> क्या किसी दोस्त के अलग दिखने पर हमें उसका मज़ाक उड़ाना चाहिए?</p><p><strong>उत्तर:</strong> <strong>बिल्कुल नहीं!</strong> हर कोई अनोखा और खास होता है; हमें सबसे प्यार से मिलना चाहिए।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">याद रखें</span><p>अच्छी दोस्ती रंग-रूप देखकर नहीं, बल्कि अच्छे व्यवहार से होती है।</p></div>
      `,
      questions: [
        {
          text: "'बैंगनी' रंग का नाम किस सब्ज़ी के नाम से जुड़ा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलू" },
            { id: "b", text: "बैंगन" },
            { id: "c", text: "गाजर" },
            { id: "d", text: "पालक" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बैंगन के गहरे जामुनी-पर्पल रंग के कारण इसे बैंगनी रंग कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'बैंगनी' और 'सैर' में कौन-सी मात्रा आई है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ऐ (ै)" },
            { id: "b", text: "इ (ि)" },
            { id: "c", text: "उ (ु)" },
            { id: "d", text: "ओ (ो)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बैंगनी और सैर दोनों में अक्षर के ऊपर ऐ (ै) की दो मात्राएँ लगी हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हमें सबके साथ बिना किसी भेदभाव के मित्रता रखनी चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मित्रता और दयालुता सभी को खुश रखती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'ऐ (ै)' की मात्रा वाले सभी शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बैंगनी" },
            { id: "b", text: "थैला" },
            { id: "c", text: "पैदल" },
            { id: "d", text: "पेड़" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "बैंगनी, थैला और पैदल में ऐ (ै) की मात्रा है। पेड़ में ए (े) की मात्रा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'बैंगनी' शब्द में पहले अक्षर 'ब' पर कौन-सी मात्रा लगी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ए (े) की मात्रा" },
            { id: "b", text: "ऐ (ै) की मात्रा (और बिंदु)" },
            { id: "c", text: "ओ (ो) की मात्रा" },
            { id: "d", text: "उ (ु) की मात्रा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'बैंगनी' में 'ब' के ऊपर ऐ (ै) की दो मात्राएँ और बिंदु (ं) लगा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से किस शब्द में 'ओ (ो)' की मात्रा का प्रयोग हुआ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "थैला" },
            { id: "b", text: "पैदल" },
            { id: "c", text: "छोटा" },
            { id: "d", text: "सैर" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'छोटा' में 'छ' पर ओ (ो) की मात्रा लगी है, जबकि थैला, पैदल और सैर में ऐ (ै) की मात्रा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'बैंगनी जोजो' कहानी हमें दोस्ती और लोगों के प्रति व्यवहार के बारे में क्या मुख्य सीख देती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अच्छी दोस्ती रंग-रूप देखकर नहीं, बल्कि अच्छे स्वभाव और व्यवहार से होती है" },
            { id: "b", text: "अलग दिखने वाले दोस्तों का मज़ाक उड़ाना चाहिए" },
            { id: "c", text: "सिर्फ बैंगनी रंग के कपड़े पहनने चाहिए" },
            { id: "d", text: "पिल्लों से दोस्ती नहीं करनी चाहिए" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कहानी सिखाती है कि किसी के अलग रंग या रूप पर हँसना नहीं चाहिए—असली दोस्ती अच्छे स्वभाव से होती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "अगर कोई नया साथी अलग दिखता हो, तो भी हमें उसका मज़ाक न उड़ाकर सबसे प्यार से मिलना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! हर व्यक्ति अनोखा और खास होता है; हमें सबके साथ सम्मान और प्यार से रहना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'ओ (ो)' की मात्रा वाले सभी सही शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "जोजो" },
            { id: "b", text: "मोटा" },
            { id: "c", text: "सोना" },
            { id: "d", text: "थैला" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "जोजो, मोटा और सोना में ओ (ो) की मात्रा आई है; 'थैला' में ऐ (ै) की मात्रा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "तोसिया का सपना",
      description:
        "पाठ 12 — नन्ही तोसिया का अनोखा और रंगीन सपना, कल्पना शक्ति, विचित्र दृश्य और दिन-रात का फर्क।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>रात को मीठी नींद में आपने कभी अजब-गजब सपना देखा है? <strong>तोसिया का सपना</strong> में तोसिया सोते हुए अनोखी दुनिया देखती है—जहाँ रंग, मौसम और चीज़ें उलट-पुलट व मज़ेदार ढंग से दिखती हैं!</p>
        <ul>
          <li>कल्पनाशील कहानी पढ़ना और अपने सपने साझा करना।</li>
          <li><strong>सपना / नींद / रात</strong> से जुड़े शब्दों व वाक्यों का अभ्यास करना।</li>
        </ul>
        <h2>2. तोसिया के सपने की सैर</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सपनों की अनोखी दुनिया!</span>
          <p>सपने में कुछ भी संभव है—पेड़ों पर लड्डू उग सकते हैं, बादल जमीन पर आ सकते हैं और जानवर बातें कर सकते हैं! जब तोसिया सुबह जागती है, तो वह अपने सपने को याद कर मुस्कुराती है और दूसरों को सुनाती है।</p>
        </div>
        <h2>3. शब्द-अर्थ व विलोम तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ</th><th>विलोम शब्द</th></tr></thead>
          <tbody>
            <tr><td><strong>सपना</strong></td><td>सोते समय मन में दिखने वाले दृश्य (स्वप्न)</td><td>हकीकत / सच</td></tr>
            <tr><td><strong>जागना</strong></td><td>नींद से उठना</td><td>सोना</td></tr>
            <tr><td><strong>आँख</strong></td><td>देखने का अंग (नेत्र)</td><td>—</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — सपने कब आते हैं?</span><p><strong>प्रश्न:</strong> तोसिया ने अनोखे दृश्य कब देखे?</p><p><strong>उत्तर:</strong> जब वह सो रही थी, तब अपने <strong>सपने</strong> में।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — विलोम शब्द</span><p><strong>प्रश्न:</strong> 'सोना' (नींद) और 'रात' का उलटा शब्द बताओ।</p><p><strong>उत्तर:</strong> सोना &harr; <strong>जागना</strong> | रात &harr; <strong>दिन</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — अच्छी नींद</span><p><strong>प्रश्न:</strong> अच्छी नींद और अच्छे सपनों के लिए सोने से पहले क्या करना चाहिए?</p><p><strong>उत्तर:</strong> समय पर सोएँ, बहुत ज़्यादा मोबाइल-टीवी न देखें और शांत मन से कहानी सुनकर सोएँ।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">याद रखें</span><p>कल्पना करना रचनात्मकता बढ़ाता है—अपने सपनों के सुंदर चित्र बनाइए!</p></div>
      `,
      questions: [
        {
          text: "तोसिया ने अनोखी व रंग-बिरंगी चीज़ें कब देखीं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अपनी किताब में" },
            { id: "b", text: "सोते समय अपने सपने में" },
            { id: "c", text: "स्कूल की बस में" },
            { id: "d", text: "बाज़ार में" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सोते समय तोसिया ने एक अद्भुत और मज़ेदार सपना देखा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'जागना' शब्द का विलोम (उलटा) शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सोना" },
            { id: "b", text: "उठना" },
            { id: "c", text: "भागना" },
            { id: "d", text: "चलना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जागना का उलटा शब्द सोना (नींद लेना) होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बच्चों को स्वस्थ रहने के लिए रात में पूरी और अच्छी नींद लेनी चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पूरी नींद से दिमाग और शरीर स्वस्थ व ताज़ा रहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही विलोम (उलटे) जोड़े चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सोना — जागना" },
            { id: "b", text: "रात — दिन" },
            { id: "c", text: "सुबह — शाम" },
            { id: "d", text: "स्वप्न — सपना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सोना-जागना, रात-दिन और सुबह-शाम विलोम हैं। स्वप्न और सपना समान अर्थ वाले हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सपना' शब्द का एक और समानार्थी (पर्यायवाची) शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्वप्न" },
            { id: "b", text: "हकीकत" },
            { id: "c", text: "जागना" },
            { id: "d", text: "दोपहर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'सपना' का समानार्थी शब्द 'स्वप्न' होता है, जबकि 'हकीकत' इसका विलोम है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'आँख' शब्द के लिए सही समान अर्थ वाला शब्द चुनें:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कान" },
            { id: "b", text: "नेत्र" },
            { id: "c", text: "हाथ" },
            { id: "d", text: "पैर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आँख (देखने का अंग) का समानार्थी शब्द 'नेत्र' (या नयन) होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अच्छी नींद और मीठे सपनों के लिए सोने से पहले क्या करना सबसे अच्छा होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "देर रात तक मोबाइल और टीवी देखना" },
            { id: "b", text: "समय पर सोना, मोबाइल-टीवी से दूर रहना और शांत मन से कहानी सुनकर सोना" },
            { id: "c", text: "बिना सोए सारी रात खेलना" },
            { id: "d", text: "सोते समय शोर मचाना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "समय पर सोने और स्क्रीन से दूर रहकर शांत मन से कहानी सुनने से अच्छी नींद और प्यारे सपने आते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "सुबह जागने पर तोसिया अपने अनोखे सपने को याद करके उदास होकर रोने लगी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत! सुबह जागने पर तोसिया अपने मज़ेदार सपने को याद करके मुस्कुराती है और दूसरों को सुनाती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सपनों की कल्पनाशील दुनिया में कौन-सी अजब-गजब बातें दिख सकती हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पेड़ों पर लड्डू उगते दिखना" },
            { id: "b", text: "बादलों का ज़मीन पर नीचे आना" },
            { id: "c", text: "जानवरों का आपस में बातें करना" },
            { id: "d", text: "बिना सोए अँधेरे में मोबाइल चलाते रहना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सपने में कल्पना से पेड़ों पर लड्डू उगना, बादल नीचे आना और जानवरों का बातें करना सब संभव है; मोबाइल चलाना कोई सपना नहीं है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "तालाब",
      description:
        "पाठ 13 — तालाब के जीव-जंतु (मछली, मेंढक, बत्तख, कछुआ), कमल का फूल और जल-स्रोतों को स्वच्छ रखने की सीख।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>गाँव के बाहर शांत <strong>तालाब</strong> के किनारे आइए! पानी में लाल-गुलाबी <strong>कमल</strong> खिले हैं, मछलियाँ तैर रही हैं, बत्तखें तैरकर लहरें बना रही हैं और किनारे पर कछुआ व मेंढक बैठे हैं।</p>
        <ul>
          <li>तालाब में व किनारे रहने वाले जीवों और पौधों को पहचानना।</li>
          <li><strong>तालाब, नदी, कुआँ</strong> जैसे जल स्रोतों को स्वच्छ रखना।</li>
        </ul>
        <h2>2. तालाब की दुनिया</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">तालाब में कौन-कौन रहता है?</span>
          <p>तालाब एक छोटा प्राकृतिक या मानव-निर्मित जल-घर है जिसमें बारिश का पानी इकट्ठा होता है। इसमें <strong>मछली, बत्तख, मेंढक, कछुआ, बगुला</strong> और <strong>कमल-कुमुदिनी</strong> के फूल मिलते हैं।</p>
        </div>
        <h2>3. तालाब जीव व शब्द तालिका</h2>
        <table>
          <thead><tr><th>जीव / पौधा</th><th>कहाँ रहता है</th><th>विशेषता</th></tr></thead>
          <tbody>
            <tr><td><strong>मछली</strong></td><td>पानी के अंदर</td><td>पंखों से तैरती है, गलफड़ों से सांस लेती है</td></tr>
            <tr><td><strong>मेंढक</strong></td><td>पानी व ज़मीन दोनों पर</td><td>टर्र-टर्र बोलता है, उछलता है</td></tr>
            <tr><td><strong>कमल</strong></td><td>तालाब के पानी में</td><td>भारत का राष्ट्रीय फूल!</td></tr>
            <tr><td><strong>कछुआ</strong></td><td>पानी व किनारे पर</td><td>पीठ पर सख्त खोल</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — जलीय जीव</span><p><strong>प्रश्न:</strong> तालाब में रहने वाले तीन जीवों के नाम लिखो।</p><p><strong>उत्तर:</strong> <strong>मछली, मेंढक और कछुआ</strong> (या बत्तख)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — समान शब्द</span><p><strong>प्रश्न:</strong> 'पानी' के दो और शब्द बताओ।</p><p><strong>उत्तर:</strong> <strong>जल</strong> और <strong>नीर</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — पानी को गंदा न करें</span><p><strong>प्रश्न:</strong> तालाब में प्लास्टिक की थैलियाँ व कचरा क्यों नहीं फेंकना चाहिए?</p><p><strong>उत्तर:</strong> कचरे से पानी गंदा हो जाता है और मछलियों व जीवों की जान को खतरा होता है।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">जल सुरक्षा</span><p>तालाब, नदी और झरनों को हमेशा साफ रखें—स्वच्छ जल ही जीवन है।</p></div>
      `,
      questions: [
        {
          text: "भारत का राष्ट्रीय फूल कौन-सा है जो तालाब में खिलता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गुलाब" },
            { id: "b", text: "कमल" },
            { id: "c", text: "गेंदा" },
            { id: "d", text: "सूरजमुखी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कमल तालाब या झील में उगता है और भारत का राष्ट्रीय फूल है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से कौन-सा जीव पानी और ज़मीन दोनों पर रह सकता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेंढक" },
            { id: "b", text: "शेर" },
            { id: "c", text: "हाथी" },
            { id: "d", text: "ऊँट" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मेंढक पानी में तैर भी सकता है और ज़मीन पर उछलकर भी रह सकता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "तालाब में प्लास्टिक और कचरा फेंकने से पानी गंदा हो जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कचरा पानी को प्रदूषित करता है और जलीय जीवों को नुकसान पहुँचाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "तालाब के पास या अंदर पाए जाने वाले सभी नाम चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मछली" },
            { id: "b", text: "बत्तख" },
            { id: "c", text: "कमल" },
            { id: "d", text: "हवाई जहाज़" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "मछली, बत्तख और कमल तालाब में मिलते हैं। हवाई जहाज़ आकाश में उड़ता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "तालाब में तैरने वाली मछली पानी के अंदर किस अंग से साँस लेती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गलफड़ों से" },
            { id: "b", text: "पूंछ से" },
            { id: "c", text: "चोंच से" },
            { id: "d", text: "हाथों से" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मछली पानी में पंखों से तैरती है और गलफड़ों (Gills) की मदद से साँस लेती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'पानी' शब्द के दो सही पर्यायवाची (समान अर्थ) शब्द कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अग्नि और अनल" },
            { id: "b", text: "जल और नीर" },
            { id: "c", text: "वायु और पवन" },
            { id: "d", text: "धरा और भूमि" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'पानी' को जल, नीर और वारि भी कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "तालाब में प्लास्टिक की थैलियाँ और कचरा फेंकने से क्या नुकसान होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तालाब का पानी सुंदर हो जाता है" },
            { id: "b", text: "पानी गंदा हो जाता है और मछलियों व जलीय जीवों की जान को खतरा होता है" },
            { id: "c", text: "कमल के फूल दोगुने हो जाते हैं" },
            { id: "d", text: "मेंढक नाचना सीख जाते हैं" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "प्लास्टिक और कचरे से पानी प्रदूषित होता है, जिससे मछलियों, कछुओं और मेंढकों का जीवन खतरे में पड़ जाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कछुआ पानी और किनारे दोनों जगह रह सकता है और उसकी पीठ पर एक सख्त खोल होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! कछुआ तालाब के पानी और किनारे दोनों पर रहता है और उसकी पीठ पर रक्षा करने वाला सख्त खोल होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "तालाब में या उसके किनारे पाए जाने वाले फूलों व पक्षियों के नाम चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कमल" },
            { id: "b", text: "कुमुदिनी" },
            { id: "c", text: "बत्तख और बगुला" },
            { id: "d", text: "रेगिस्तानी ऊँट" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "कमल, कुमुदिनी, बत्तख और बगुला तालाब में या उसके किनारे मिलते हैं; ऊँट रेगिस्तान का पशु है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "बीज",
      description:
        "पाठ 14 — मिट्टी में सोए छोटे बीज के जागने, अंकुरित होने और धीरे-धीरे बड़ा वृक्ष बनने की कहानी।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>आम खाकर जो गुठली (<strong>बीज</strong>) निकलती है, उसमें एक पूरा विशाल आम का पेड़ छिपा होता है! <strong>बीज</strong> पाठ में मिट्टी के अंदर सोया छोटा बीज पानी और धूप की पुकार सुनकर जागता है और नन्हा अंकुर बनकर बाहर झाँकता है।</p>
        <ul>
          <li>बीज से पौधा बनने के चरण (अंकुरण) समझना।</li>
          <li>फलों के अंदर के बीजों (1 बीज बनाम अनेक बीज) को जानना।</li>
        </ul>
        <h2>2. नन्हे बीज की यात्रा</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">बीज से पौधा कैसे बना?</span>
          <ol>
            <li>किसान या बच्चा मिट्टी में <strong>बीज</strong> बोता है।</li>
            <li>बारिश या पानी से मिट्टी गीली होती है और <strong>सूरज</strong> की गर्मी मिलती है।</li>
            <li>नीचे <strong>जड़</strong> निकलती है और ऊपर कोमल हरा <strong>अंकुर</strong> निकलता है।</li>
            <li>धीरे-धीरे पत्ते, डालियाँ, फूल और फिर फल लगते हैं!</li>
          </ol>
        </div>
        <h2>3. एक बीज व अनेक बीज वाले फल तालिका</h2>
        <table>
          <thead><tr><th>एक बीज वाला फल</th><th>कई बीजों वाला फल</th><th>बीज उगने की ज़रूरतें</th></tr></thead>
          <tbody>
            <tr><td>आम, जामुन, आड़ू, लीची</td><td>पपीता, तरबूज, अमरुद, संतरा</td><td>मिट्टी + पानी + हवा + धूप</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — बीज को क्या चाहिए?</span><p><strong>प्रश्न:</strong> मिट्टी में दबे बीज को अंकुरित होने के लिए किन चीज़ों की ज़रूरत होती है?</p><p><strong>उत्तर:</strong> <strong>पानी, हवा और सूरज की धूप</strong> (गर्मी)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — एक और अनेक बीज</span><p><strong>प्रश्न:</strong> एक बीज वाले दो फल और कई बीजों वाले दो फलों के नाम बताओ।</p><p><strong>उत्तर:</strong> एक बीज: <strong>आम, जामुन</strong> | अनेक बीज: <strong>तरबूज, पपीता</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — जड़ और तना</span><p><strong>प्रश्न:</strong> पौधे का कौन-सा भाग मिट्टी के नीचे जाता है और कौन-सा ऊपर?</p><p><strong>उत्तर:</strong> <strong>जड़</strong> मिट्टी के नीचे और <strong>तना व पत्ते</strong> ऊपर सूरज की ओर बढ़ते हैं।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">प्रकृति प्रयोग!</span><p>भीगे चने या मूँग के दाने गीली रुई पर रखकर 2 दिन देखिए—आप खुद छोटा सफेद अंकुर निकलते देख सकते हैं!</p></div>
      `,
      questions: [
        {
          text: "एक छोटे बीज को जागकर पौधा बनने के लिए किसकी आवश्यकता होती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पानी, हवा और धूप" },
            { id: "b", text: "केवल पत्थर" },
            { id: "c", text: "प्लास्टिक का डिब्बा" },
            { id: "d", text: "फ्रिज की बर्फ" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बीज के अंकुरण के लिए नमी (पानी), हवा और उचित गर्मी (धूप) ज़रूरी हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से किस फल के अंदर केवल एक बड़ा बीज (गुठली) होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तरबूज" },
            { id: "b", text: "पपीता" },
            { id: "c", text: "आम" },
            { id: "d", text: "अमरुद" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आम में एक गुठली होती है, जबकि तरबूज, पपीता और अमरुद में बहुत सारे छोटे बीज होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पौधे की जड़ें मिट्टी के ऊपर हवा में बढ़ती हैं और फल मिट्टी के नीचे उगते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जड़ें मिट्टी के नीचे बढ़ती हैं और तना, पत्ते व अधिकतर फल ऊपर उगते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अनेक (बहुत सारे) बीजों वाले फल चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पपीता" },
            { id: "b", text: "तरबूज" },
            { id: "c", text: "अनार" },
            { id: "d", text: "जामुन" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पपीता, तरबूज और अनार में ढेर सारे बीज होते हैं। जामुन में एक बीज होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बीज से पौधा बनते समय पौधे का कौन-सा भाग मिट्टी के नीचे जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फूल" },
            { id: "b", text: "जड़" },
            { id: "c", text: "फल" },
            { id: "d", text: "पत्ते" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "अंकुरण के समय जड़ मिट्टी के नीचे जाती है और तना व पत्ते ऊपर सूरज की ओर बढ़ते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मिट्टी में बोए गए बीज को अंकुरित होने (जागने) के लिए किन चीज़ों की ज़रूरत होती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल पत्थर और अंधेरा" },
            { id: "b", text: "पानी, हवा और सूरज की धूप (गर्मी)" },
            { id: "c", text: "प्लास्टिक और धुआँ" },
            { id: "d", text: "केवल ठंडी बर्फ" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गीली मिट्टी से पानी, आसपास की हवा और सूरज की धूप (गर्मी) मिलने पर बीज जागकर नन्हा अंकुर बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भीगे हुए चने या मूँग के दाने गीली रुई पर 2 दिन रखने से क्या दिखाई देता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दाने गायब हो जाते हैं" },
            { id: "b", text: "दानों से छोटे सफेद अंकुर निकलते दिखाई देते हैं" },
            { id: "c", text: "रुई पत्थर बन जाती है" },
            { id: "d", text: "उन पर तुरंत बड़े आम लग जाते हैं" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पानी और हवा मिलने पर भीगे चने या मूँग के दानों से 2 दिन में छोटा सफेद अंकुर फूट आता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "एक आम की गुठली (बीज) के अंदर पूरे नए आम का पेड़ बनने की शक्ति छिपी होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! छोटे से बीज के अंदर ही पूरा नया पौधा या विशाल वृक्ष उगने का जीवन छिपा होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "केवल एक बीज (गुठली) वाले फलों के नाम चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आम" },
            { id: "b", text: "जामुन" },
            { id: "c", text: "लीची" },
            { id: "d", text: "तरबूज" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "आम, जामुन और लीची (तथा आड़ू) में केवल एक बड़ा बीज होता है। तरबूज में अनेक बीज होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "किसान",
      description:
        "पाठ 15 — हमारे अन्नदाता किसान की मेहनत, खेती के औज़ार (हल, ट्रैक्टर), फसलें और भोजन का आदर।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>हम रोज़ रोटी, चावल, दाल, सब्ज़ियाँ और फल खाते हैं—पर इन्हें खेत में पसीना बहाकर कौन उगाता है? हमारे मेहनती <strong>किसान</strong>! सर्दी हो, कड़ी धूप हो या बारिश, किसान खेत में काम करके पूरे देश का पेट भरते हैं।</p>
        <ul>
          <li>किसान के दैनिक कार्यों और खेती के औज़ारों को जानना।</li>
          <li>अन्न की बर्बादी न करने का संकल्प लेना।</li>
        </ul>
        <h2>2. किसान की मेहनत</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">खेत से थाली तक!</span>
          <p>किसान पहले खेत जोतता है, फिर बीज बोता है, समय पर पानी (सिंचाई) देता है, कीड़ों व पशुओं से फसल की रखवाली करता है और फसल पकने पर कटाई करता है। इसलिए किसान को <strong>अन्नदाता</strong> कहते हैं!</p>
        </div>
        <h2>3. खेती शब्द-अर्थ व औज़ार तालिका</h2>
        <table>
          <thead><tr><th>शब्द / औज़ार</th><th>अर्थ / उपयोग</th><th>फसल के उदाहरण</th></tr></thead>
          <tbody>
            <tr><td><strong>अन्नदाता</strong></td><td>अनाज देने वाला (किसान)</td><td>गेहूँ, धान (चावल), मक्का</td></tr>
            <tr><td><strong>हल / ट्रैक्टर</strong></td><td>खेत की मिट्टी जोतने के काम</td><td>दालें (चना, अरहर, मूँग)</td></tr>
            <tr><td><strong>सिंचाई</strong></td><td>फसलों को पानी देना</td><td>गन्ना, सरसों, सब्ज़ियाँ</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — अन्नदाता कौन है?</span><p><strong>प्रश्न:</strong> किसान को 'अन्नदाता' क्यों कहते हैं?</p><p><strong>उत्तर:</strong> क्योंकि किसान कड़ी मेहनत करके खेतों में हमारे खाने के लिए अन्न (अनाज, फल, सब्ज़ियाँ) उगाता है।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — तीन अनाजों के नाम</span><p><strong>प्रश्न:</strong> किसान द्वारा उगाए जाने वाले तीन अनाजों के नाम लिखो।</p><p><strong>उत्तर:</strong> <strong>गेहूँ, चावल (धान) और बाजरा / मक्का</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — किसान का सम्मान</span><p><strong>प्रश्न:</strong> हम किसान की मेहनत का सम्मान कैसे कर सकते हैं?</p><p><strong>उत्तर:</strong> अपनी थाली में भोजन कभी जूठा न छोड़कर और पानी बचाकर!</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">सुनहरा नियम</span><p>थाली में उतना ही खाना लें जितनी भूख हो—अनाज का एक दाना भी व्यर्थ न जाने दें।</p></div>
      `,
      questions: [
        {
          text: "खेतों में कड़ी मेहनत करके अनाज उगाने वाले को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किसान" },
            { id: "b", text: "पायलट" },
            { id: "c", text: "मोची" },
            { id: "d", text: "दर्ज़ी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "किसान खेतों में अनाज, दालें, फल और सब्ज़ियाँ उगाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "खेत में फसलों को पानी देने को क्या कहा जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सिंचाई" },
            { id: "b", text: "कटाई" },
            { id: "c", text: "बुनाई" },
            { id: "d", text: "सिलाई" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "खेत की फसलों को पानी देने की क्रिया सिंचाई कहलाती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "किसान को अन्नदाता कहा जाता है क्योंकि वह हमारे लिए भोजन उगाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हमारे भोजन का मुख्य आधार किसान की मेहनत है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "किसान द्वारा खेत में उगाई जाने वाली सभी चीज़ें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "गेहूँ" },
            { id: "b", text: "धान (चावल)" },
            { id: "c", text: "सब्ज़ियाँ" },
            { id: "d", text: "लोहे की कीलें" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "गेहूँ, धान और सब्ज़ियाँ खेत में उगती हैं। लोहे की कीलें कारखाने में बनती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "खेत की मिट्टी जोतने के लिए किसान किस औज़ार या मशीन का उपयोग करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हल या ट्रैक्टर" },
            { id: "b", text: "माइक्रोफ़ोन" },
            { id: "c", text: "रंगों की कूँची" },
            { id: "d", text: "छतरी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "किसान खेत की मिट्टी को नरम और तैयार करने के लिए हल या ट्रैक्टर से जोताई करता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "किसान फसल उगाने के लिए कौन-से काम सही क्रम में करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फसल काटना -> बीज बोना -> खेत जोतना" },
            { id: "b", text: "खेत जोतना -> बीज बोना -> सिंचाई व रखवाली करना -> फसल की कटाई करना" },
            { id: "c", text: "सिंचाई करना -> कटाई करना -> खेत जोतना" },
            { id: "d", text: "बीज बोना -> खेत जोतना -> रेत भरना" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सबसे पहले खेत जोतते हैं, फिर बीज बोते हैं, समय पर सिंचाई व देखभाल करते हैं और फसल पकने पर कटाई करते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "एक विद्यार्थी के रूप में हम अपने अन्नदाता किसान की मेहनत का सम्मान कैसे कर सकते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "थाली में सारा खाना जूठा छोड़कर" },
            { id: "b", text: "थाली में उतना ही खाना लेकर जितना खा सकें, अन्न बर्बाद न करके और पानी बचाकर" },
            { id: "c", text: "भोजन को कूड़ेदान में फेंककर" },
            { id: "d", text: "खेतों में कचरा डालकर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "अनाज का एक भी दाना व्यर्थ न जाने देना और पानी बचाना किसान की मेहनत का सबसे बड़ा सम्मान है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "चना, अरहर और मूँग दालों की फसलें हैं जो किसान खेत में उगाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! किसान अनाज के साथ-साथ चना, अरहर, मूँग जैसी दालें, गन्ना, सरसों व सब्ज़ियाँ भी उगाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "किसान द्वारा खेत में किए जाने वाले मुख्य कार्य चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मिट्टी जोतना" },
            { id: "b", text: "बीज बोना" },
            { id: "c", text: "समय पर सिंचाई करना" },
            { id: "d", text: "हवाई जहाज़ उड़ाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "मिट्टी जोतना, बीज बोना और सिंचाई करना खेती के मुख्य कार्य हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "मूली",
      description:
        "पाठ 16 — ज़मीन के नीचे उगी बड़ी-सी मूली और दादा-दादी, पोती, कुत्ता, बिल्ली व चूहे के मिलकर जोर लगाने की कहानी (एकता में शक्ति)।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>दादा जी ने बगीचे में एक मूली बोई—वह बढ़कर इतनी बड़ी हो गई कि अकेले दादा जी उसे खींच ही नहीं पाए! फिर दादी आईं, पोती आई, कुत्ता आया, बिल्ली आई और आखिर में नन्हा <strong>चूहा</strong> भी आया—सबने मिलकर जोर लगाया और "हईशा!" मूली बाहर आ गई!</p>
        <ul>
          <li><strong>एकता और सहयोग (Teamwork)</strong> की ताकत समझना।</li>
          <li>मिट्टी के नीचे उगने वाली सब्ज़ियाँ (<span class="note-formula">मूली, गाजर, आलू, शलजम</span>) जानना।</li>
        </ul>
        <h2>2. मिलकर काम करने का जादू</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सबका थोड़ा-थोड़ा जोर = बड़ी सफलता!</span>
          <p>दादा + दादी + पोती + कुत्ता + बिल्ली + छोटा चूहा = सबने एक-दूसरे को पकड़कर खींचा! भले ही चूहा सबसे छोटा था, पर उसके जुड़ते ही पूरा बल पूरा हो गया और बड़ी मूली निकल आई।</p>
        </div>
        <h2>3. ज़मीन के नीचे बनाम ऊपर सब्ज़ियाँ तालिका</h2>
        <table>
          <thead><tr><th>ज़मीन के नीचे (जड़/कंद)</th><th>ज़मीन के ऊपर (पत्ते/फल)</th></tr></thead>
          <tbody>
            <tr><td>मूली, गाजर, आलू, चुकंदर, प्याज़</td><td>टमाटर, भिंडी, पालक, गोभी, लौकी</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — कहानी की सीख</span><p><strong>प्रश्न:</strong> बड़ी मूली अकेले दादा जी से क्यों नहीं निकली और अंत में कैसे निकली?</p><p><strong>उत्तर:</strong> मूली बहुत बड़ी और गहरी थी। जब परिवार और जानवर—छोटे चूहे समेत—सबने <strong>मिलकर</strong> जोर लगाया, तब वह बाहर निकल आई!</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — क्रम बताओ</span><p><strong>प्रश्न:</strong> मूली खींचने में सबसे पहले कौन और सबसे अंत में कौन जुड़ा?</p><p><strong>उत्तर:</strong> सबसे पहले <strong>दादा जी</strong> और सबसे अंत में छोटा <strong>चूहा</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — मूली कैसी होती है?</span><p><strong>प्रश्न:</strong> मूली किस रंग की होती है और इसका कौन-सा भाग खाते हैं?</p><p><strong>उत्तर:</strong> मूली सफेद रंग की होती है (जड़), और इसके हरे पत्तों की भी स्वादिष्ट सब्ज़ी बनती है!</p></div>
        <h2>5. नैतिक शिक्षा</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">एकता में बल!</span><p>कोई भी साथी छोटा नहीं होता—मिलकर काम करने से कठिन काम भी आसान हो जाता है।</p></div>
      `,
      questions: [
        {
          text: "'मूली' कहानी में सबसे अंत में किसके जुड़ने पर मूली बाहर निकल आई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हाथी" },
            { id: "b", text: "छोटा चूहा" },
            { id: "c", text: "शेर" },
            { id: "d", text: "बंदर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "दादा, दादी, पोती, कुत्ता और बिल्ली के बाद अंत में छोटा चूहा जुड़ा और सबने मिलकर मूली खींच ली।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मूली पौधे के किस हिस्से में और कहाँ उगती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ज़मीन के नीचे (जड़)" },
            { id: "b", text: "ऊँचे पेड़ की चोटी पर" },
            { id: "c", text: "पानी के ऊपर तैरते हुए" },
            { id: "d", text: "बेल पर हवा में" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मूली और गाजर जड़ वाली सब्ज़ियाँ हैं जो मिट्टी के नीचे उगती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "यह कहानी सिखाती है कि मिल-जुलकर काम करने से कठिन कार्य भी पूरे हो जाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "एकता और सहयोग से बड़े से बड़ा काम आसान हो जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ज़मीन के नीचे उगने वाली सभी सब्ज़ियाँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मूली" },
            { id: "b", text: "गाजर" },
            { id: "c", text: "आलू" },
            { id: "d", text: "टमाटर" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "मूली, गाजर और आलू ज़मीन के नीचे उगते हैं, जबकि टमाटर ज़मीन के ऊपर पौधे पर लगते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'मूली' कहानी में अकेले दादा जी के बाद सबसे पहले मूली खींचने में मदद करने कौन आया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिल्ली" },
            { id: "b", text: "दादी" },
            { id: "c", text: "चूहा" },
            { id: "d", text: "कुत्ता" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मूली खींचने का क्रम था: दादा जी -> दादी -> पोती -> कुत्ता -> बिल्ली -> नन्हा चूहा!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मूली किस रंग की होती है और इसके किस हिस्से को खाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नीली होती है और केवल फूल खाते हैं" },
            { id: "b", text: "सफेद रंग की जड़ होती है और इसके हरे पत्तों की भी स्वादिष्ट सब्ज़ी बनती है" },
            { id: "c", text: "काली होती है और पेड़ की डाल पर लगती है" },
            { id: "d", text: "इसके केवल सूखे बीज खाए जाते हैं" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मूली सफेद रंग की जड़ है जिसे सलाद/सब्ज़ी में खाते हैं, और इसके हरे पत्तों का साग भी बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मूली' कहानी में नन्हे चूहे के जुड़ते ही भारी-भरकम मूली क्यों बाहर आ गई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि चूहे के पास जादुई छड़ी थी" },
            { id: "b", text: "क्योंकि दादा, दादी, पोती, कुत्ता, बिल्ली और चूहे सबका थोड़ा-थोड़ा बल मिलकर पूरा बल बन गया" },
            { id: "c", text: "क्योंकि बाकी सब लोग घर चले गए थे" },
            { id: "d", text: "क्योंकि मूली खुद ही हवा में उड़ गई" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "भले ही चूहा छोटा था, पर सबके साथ उसका बल जुड़ते ही एकता की शक्ति से काम पूरा हो गया—कोई साथी छोटा नहीं होता!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "टमाटर, भिंडी और लौकी ज़मीन के नीचे उगने वाली जड़ सब्ज़ियाँ हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत! टमाटर, भिंडी, पालक, गोभी और लौकी ज़मीन के ऊपर उगते हैं; मूली, गाजर और आलू ज़मीन के नीचे उगते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "ज़मीन के ऊपर पौधे पर उगने वाली सभी सब्ज़ियाँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "टमाटर" },
            { id: "b", text: "भिंडी" },
            { id: "c", text: "लौकी" },
            { id: "d", text: "गाजर" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "टमाटर, भिंडी और लौकी ज़मीन के ऊपर लगते हैं, जबकि गाजर ज़मीन के नीचे उगने वाली जड़ है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "बरसात और मेंढक",
      description:
        "पाठ 17 — बरसात आने पर मेंढकों की खुशी, टर्र-टर्र की गूँज, मानसून के दृश्य और र/रेफ (र्) वाले शब्द।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>बादल गरजे, ठंडी बूँदें बरसीं—और तालाब के किनारे कौन फुदक-फुदक कर गाने लगा? टर्र-टर्र करते हरे <strong>मेंढक</strong>! <strong>बरसात और मेंढक</strong> पाठ बारिश में मेंढकों की मस्ती और मानसून की रौनक दिखाता है।</p>
        <ul>
          <li>बरसात से जुड़े प्राणी (मेंढक, मोर, केंचुआ) और मौसम पहचानना।</li>
          <li><strong>रेफ की मात्रा (र्)</strong> (जैसे <em>टर्र, वर्षा, सूर्य</em>) और <strong>अं/अनुस्वार (ं)</strong> (<span class="note-formula">मेंढक</span>) जानना।</li>
        </ul>
        <h2>2. बारिश में मेंढकों का उत्सव</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">टर्र-टर्र संगीत!</span>
          <p>गर्मी में सूखी मिट्टी से परेशान मेंढक जैसे ही पहली बारिश की बूँदें देखते हैं, खुश होकर उछलते हैं और "टर्र-टर्र" की मधुर आवाज़ निकालते हैं। मेंढक खेतों में कीड़े खाकर किसानों की भी मदद करते हैं!</p>
        </div>
        <h2>3. शब्द-अर्थ व बोली तालिका</h2>
        <table>
          <thead><tr><th>शब्द / जीव</th><th>अर्थ / बोली</th><th>विशेष पहचान</th></tr></thead>
          <tbody>
            <tr><td><strong>मेंढक</strong></td><td>जल व थल दोनों का जीव</td><td>आवाज़: <strong>टर्र-टर्र</strong></td></tr>
            <tr><td><strong>बरसात</strong></td><td>वर्षा, मानसून</td><td>तालाब व कुएँ भरते हैं</td></tr>
            <tr><td><strong>फुदकना</strong></td><td>छोटे-छोटे कूद लगाना</td><td>मेंढक फुदक कर चलता है।</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — मेंढक की आवाज़</span><p><strong>प्रश्न:</strong> बारिश में मेंढक खुश होकर कैसी आवाज़ निकालते हैं?</p><p><strong>उत्तर:</strong> <strong>टर्र-टर्र</strong>।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — बारिश के दो और मित्र</span><p><strong>प्रश्न:</strong> बारिश आने पर मेंढक के अलावा कौन-सा पक्षी नाचता है?</p><p><strong>उत्तर:</strong> <strong>मोर</strong> अपने सुंदर पंख फैलाकर नाचता है।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — समानार्थक शब्द</span><p><strong>प्रश्न:</strong> 'बरसात' के दो और नाम लिखो।</p><p><strong>उत्तर:</strong> <strong>वर्षा</strong> और <strong>बारिश</strong> (या बरखा)।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">सावधानी</span><p>बारिश के रुके गंदे पानी से दूर रहें ताकि मच्छर न काटें, और बारिश के पानी को बचाने में मदद करें।</p></div>
      `,
      questions: [
        {
          text: "मेंढक की आवाज़ को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "टर्र-टर्र (टर्राना)" },
            { id: "b", text: "हिनहिनाना" },
            { id: "c", text: "रंभाना" },
            { id: "d", text: "चहचहाना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मेंढक बारिश में टर्र-टर्र की आवाज़ करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बारिश आने पर कौन-सा पक्षी अपने सुंदर पंख फैलाकर नाचता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कौआ" },
            { id: "b", text: "मोर" },
            { id: "c", text: "उल्लू" },
            { id: "d", text: "चील" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मोर काले बादलों और बारिश को देखकर खुशी से नाचता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मेंढक फुदक-फुदक कर चलता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मेंढक की पिछली टाँगें लंबी होती हैं जिनसे वह उछलकर फुदकता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'बरसात' शब्द के सही समान अर्थ (पर्यायवाची) चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बारिश" },
            { id: "b", text: "वर्षा" },
            { id: "c", text: "बरखा" },
            { id: "d", text: "धूप" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "बारिश, वर्षा और बरखा सभी बरसात के समान अर्थ वाले शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मेंढक खेतों में क्या खाकर किसानों की मदद करते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पकी हुई रोटियाँ" },
            { id: "b", text: "फसल को नुकसान पहुँचाने वाले कीड़े" },
            { id: "c", text: "चमकीले कंकड़" },
            { id: "d", text: "बड़े आम" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मेंढक खेतों के छोटे कीड़ों को खाकर फसलों की रक्षा करने में किसानों की मदद करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से किस शब्द में 'रेफ (र्)' की मात्रा का प्रयोग हुआ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तालाब" },
            { id: "b", text: "वर्षा" },
            { id: "c", text: "बारिश" },
            { id: "d", text: "मेंढक" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'वर्षा' (तथा टर्र, सूर्य) में ऊपर लगने वाली रेफ (र्) की मात्रा आई है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "बारिश के मौसम में मच्छरों से होने वाली बीमारियों से बचने के लिए हमें क्या सावधानी रखनी चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "घर के बाहर गंदा पानी जमा रहने देना चाहिए" },
            { id: "b", text: "रुके हुए गंदे पानी से दूर रहना चाहिए और पानी जमा न होने देना चाहिए" },
            { id: "c", text: "सारे पौधे काट देने चाहिए" },
            { id: "d", text: "कभी नहाना नहीं चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बारिश के रुके गंदे पानी में मच्छर पनपते हैं, इसलिए हमें उससे दूर रहना चाहिए और साफ बारिश के पानी को बचाना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "मेंढक केवल पानी के अंदर ही रह सकता है, वह ज़मीन पर बिल्कुल नहीं रह सकता।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत! मेंढक जल और थल (पानी व ज़मीन) दोनों पर रहने वाला जीव है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "बरसात के मौसम से जुड़े सभी प्राणी चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मेंढक" },
            { id: "b", text: "मोर" },
            { id: "c", text: "केंचुआ" },
            { id: "d", text: "बर्फीला ध्रुवीय भालू" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "मेंढक, मोर और केंचुआ बारिश के मौसम में खूब दिखाई देते हैं; ध्रुवीय भालू बर्फीले ध्रुवीय क्षेत्रों में रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "शेर और चूहे की दोस्ती",
      description:
        "पाठ 18 — पंचतंत्र की अमर कहानी: बलशाली शेर और नन्हे चूहे की दोस्ती, दया का फल और छोटे की भी मदद का महत्व।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>क्या एक नन्हा चूहा जंगल के राजा बब्बर शेर की जान बचा सकता है? <strong>शेर और चूहे की दोस्ती</strong> यही कमाल दिखाती है! जब शेर ने चूहे पर दया करके उसे छोड़ दिया, तो कुछ ही दिन बाद जाल में फँसे शेर को उसी चूहे ने अपने तेज़ दाँतों से जाल काटकर आज़ाद किया!</p>
        <ul>
          <li>कहानी के चारों भाग क्रम से सुनाना।</li>
          <li>नैतिक शिक्षा समझना: <em>भलाई का बदला भलाई मिलता है; किसी को छोटा न समझें!</em></li>
        </ul>
        <h2>2. कहानी के 4 चरण</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">दया और सच्ची दोस्ती</span>
          <ol>
            <li>सोते हुए शेर पर गलती से नन्हा चूहा चढ़ गया—शेर ने गुस्से में उसे पंजे में पकड़ा।</li>
            <li>चूहे ने माफ़ी माँगी और कहा, "किसी दिन मैं भी आपके काम आऊँगा!" शेर हँसा, पर दया करके छोड़ दिया।</li>
            <li>कुछ दिनों बाद शिकारी के जाल में शेर फँस गया और ज़ोर से दहाड़ा।</li>
            <li>चूहा दौड़कर आया, अपने तेज़ दाँतों से रस्सियाँ कुतर डालीं—और दोनों पक्के दोस्त बन गए!</li>
          </ol>
        </div>
        <h2>3. शब्द-अर्थ व विलोम तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ</th><th>विलोम शब्द</th></tr></thead>
          <tbody>
            <tr><td><strong>दया</strong></td><td>करुणा, किसी पर मेहरबानी</td><td>निर्दयता</td></tr>
            <tr><td><strong>जाल</strong></td><td>शिकारी का फंदा</td><td>—</td></tr>
            <tr><td><strong>मजबूत / बलशाली</strong></td><td>ताकतवर (शेर)</td><td>कमजोर</td></tr>
            <tr><td><strong>आज़ाद</strong></td><td>स्वतंत्र, बंधन से मुक्त</td><td>कैद / बंद</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — शेर आज़ाद कैसे हुआ?</span><p><strong>प्रश्न:</strong> शिकारी के जाल में फँसे शेर को किसने और कैसे छुड़ाया?</p><p><strong>उत्तर:</strong> नन्हे <strong>चूहे</strong> ने अपने तेज़ दाँतों से जाल की रस्सियाँ कुतर कर शेर को छुड़ाया।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — कहानी की मुख्य सीख</span><p><strong>प्रश्न:</strong> इस कहानी से हमें क्या शिक्षा मिलती है?</p><p><strong>उत्तर:</strong> कभी किसी को छोटा समझकर उसका मज़ाक नहीं उड़ाना चाहिए और हमेशा सब पर दया करनी चाहिए।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — जानवर और बोली</span><p><strong>प्रश्न:</strong> शेर कैसे बोलता है और कहाँ रहता है?</p><p><strong>उत्तर:</strong> शेर <strong>दहाड़ता</strong> है और जंगल की <strong>गुफा (माँद)</strong> में रहता है।</p></div>
        <h2>5. नैतिक शिक्षा</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">अनमोल वचन</span><p>छोटी-सी भलाई भी कभी व्यर्थ नहीं जाती—मुसीबत के समय एक छोटा दोस्त भी बड़ा सहारा बनता है।</p></div>
      `,
      extraNotes: [
        {
          title: "शेर और चूहे की दोस्ती — कहानी और नैतिक शिक्षा पत्र",
          description: "4-चरण कहानी क्रम और मुख्य विलोम शब्द।",
          htmlContent: `
            <h2>कहानी क्रम</h2>
            <p>1. चूहे द्वारा शेर की नींद टूटना &rarr; 2. शेर का दया कर छोड़ देना &rarr; 3. शेर का जाल में फँसना &rarr; 4. चूहे द्वारा जाल काटना और मित्रता!</p>
          `,
        },
      ],
      questions: [
        {
          text: "जाल में फँसे शेर की मदद किसने की?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हाथी ने" },
            { id: "b", text: "चूहे ने" },
            { id: "c", text: "बंदर ने" },
            { id: "d", text: "लोमड़ी ने" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नन्हे चूहे ने अपने तेज़ दाँतों से शिकारी का जाल कुतर दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'आज़ाद' शब्द का सही विलोम (उलटा) शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्वतंत्र" },
            { id: "b", text: "कैद" },
            { id: "c", text: "खुला" },
            { id: "d", text: "तेज़" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आज़ाद का अर्थ मुक्त होता है और उसका विलोम 'कैद' (बंधा हुआ) होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शेर ने चूहे पर दया करके उसे छोड़ दिया था, जिसका अच्छा फल उसे आगे मिला।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! कर भला तो हो भला—शेर की दया के कारण ही चूहे ने उसकी जान बचाई।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इस कहानी से मिलने वाली सही सीखें चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "किसी को छोटा या बेकार नहीं समझना चाहिए।" },
            { id: "b", text: "दूसरों पर दया और मदद करनी चाहिए।" },
            { id: "c", text: "सच्चे मित्र मुसीबत में काम आते हैं।" },
            { id: "d", text: "हमेशा गुस्से में रहना चाहिए।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "यह कहानी दयालुता, सम्मान और सच्ची मित्रता की शिक्षा देती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शेर जंगल में कहाँ रहता है और उसकी आवाज़ को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "घोंसले में रहता है और चहचहाता है" },
            { id: "b", text: "जंगल की गुफा (माँद) में रहता है और दहाड़ता है" },
            { id: "c", text: "तालाब में रहता है और टर्र-टर्र करता है" },
            { id: "d", text: "पेड़ पर रहता है और म्याऊँ करता है" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शेर जंगल की गुफा या माँद में रहता है और ज़ोर से दहाड़ता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "नन्हे चूहे ने शिकारी के मज़बूत जाल को कैसे काटा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कैंची से" },
            { id: "b", text: "अपने तेज़ दाँतों से रस्सियाँ कुतर कर" },
            { id: "c", text: "पानी डालकर" },
            { id: "d", text: "हवा फूँककर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चूहे ने दौड़कर आकर अपने तेज़ दाँतों से शिकारी के जाल की रस्सियाँ कुतर डालीं और शेर को आज़ाद किया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'दया' शब्द का सही विलोम (उलटा) शब्द क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "करुणा" },
            { id: "b", text: "मेहरबानी" },
            { id: "c", text: "निर्दयता" },
            { id: "d", text: "मित्रता" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'दया' (करुणा) का विलोम 'निर्दयता' होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "जब नन्हा चूहा गलती से सोते हुए शेर पर चढ़ गया, तो शेर ने गुस्से में उसे खा लिया।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत! शेर ने चूहे की माफ़ी सुनकर उस पर दया की और उसे जीवित छोड़ दिया था।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "इस कहानी की सही घटनाएँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सोते हुए शेर पर गलती से नन्हा चूहा चढ़ गया" },
            { id: "b", text: "शेर ने दया करके चूहे को छोड़ दिया" },
            { id: "c", text: "शिकारी के जाल में फँसे शेर को चूहे ने कुतर कर आज़ाद किया" },
            { id: "d", text: "शेर और चूहा जीवन भर दुश्मन बन गए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "शेर के दया दिखाने और चूहे के मदद करने के बाद दोनों पक्के दोस्त बन गए, दुश्मन नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "आउट",
      description:
        "पाठ 19 — जीत और बबलू के क्रिकेट/गिल्ली-डंडा जैसे मैदानी खेल की कहानी, खेल भावना और ईमानदारी से खेलना।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>मैदान में बच्चों की टोली क्रिकेट या पिट्ठू खेल रही है! बॉल उछली, कैच लपका और सब चिल्लाए—<strong>"आउट!"</strong> इस पाठ में जीत और बबलू खेलते-खेलते सीखते हैं कि खेल में हार-जीत से बड़ा है <strong>ईमानदारी और खेल भावना</strong>!</p>
        <ul>
          <li>बाहरी मैदानी खेलों के लाभ जानना (स्वास्थ्य, दोस्ती, टीम भावना)।</li>
          <li>अंग्रेज़ी से हिंदी में आए खेल शब्दों (<span class="note-formula">आउट, बैट, बॉल, क्रिकेट</span>) का प्रयोग।</li>
        </ul>
        <h2>2. खेल का मैदान और खेल भावना</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">खेल के तीन सुनहरे नियम</span>
          <ol>
            <li>खेल हमेशा <strong>ईमानदारी</strong> और नियमों से खेलें—आउट होने पर झगड़ा न करें!</li>
            <li>सबको बारी-बारी से बैटिंग व बॉलिंग का मौका दें।</li>
            <li>हारने पर निराश न हों और जीतने वाले को बधाई दें।</li>
          </ol>
        </div>
        <h2>3. खेल शब्द व विलोम तालिका</h2>
        <table>
          <thead><tr><th>खेल शब्द</th><th>अर्थ / उपयोग</th><th>विलोम / जोड़ी</th></tr></thead>
          <tbody>
            <tr><td><strong>आउट (Out)</strong></td><td>खेल के नियम से पारी समाप्त होना</td><td>अंदर (In) / खेल में बने रहना</td></tr>
            <tr><td><strong>जीत</strong></td><td>विजय</td><td>जीत &harr; <strong>हार</strong></td></tr>
            <tr><td><strong>ईमानदार</strong></td><td>सच बोलने वाला</td><td>बेईमान</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — मैदानी खेल</span><p><strong>प्रश्न:</strong> घर के बाहर मैदान में खेले जाने वाले तीन खेलों के नाम बताओ।</p><p><strong>उत्तर:</strong> <strong>क्रिकेट, फुटबॉल, खो-खो</strong> (या कबड्डी, पिट्ठू, बैडमिंटन)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — विलोम</span><p><strong>प्रश्न:</strong> 'जीत' और 'बाहर' के उलटे शब्द लिखो।</p><p><strong>उत्तर:</strong> जीत &harr; <strong>हार</strong> | बाहर &harr; <strong>अंदर</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — आउट होने पर</span><p><strong>प्रश्न:</strong> यदि आप खेल में सचमुच आउट हो जाएँ, तो क्या करना चाहिए?</p><p><strong>उत्तर:</strong> ईमानदारी से अपनी बारी समाप्त कर दूसरे साथी को खेलने का मौका देना चाहिए।</p></div>
        <h2>5. स्वास्थ्य टिप</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">खेलो और बढ़ो!</span><p>रोज़ शाम को मोबाइल या टीवी की जगह कम से कम 1 घंटा बाहर दौड़-भाग वाले खेल जरूर खेलें।</p></div>
      `,
      questions: [
        {
          text: "खेल खेलते समय सबसे ज़रूरी बात क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ईमानदारी और खेल भावना" },
            { id: "b", text: "हारने पर झगड़ा करना" },
            { id: "c", text: "बल्ला लेकर भाग जाना" },
            { id: "d", text: "नियम तोड़ना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नियमों का पालन और ईमानदारी ही सच्चे खिलाड़ी की पहचान है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'जीत' शब्द का विलोम (उलटा) शब्द क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हार" },
            { id: "b", text: "विजय" },
            { id: "c", text: "खुशी" },
            { id: "d", text: "मेहनत" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जीत का विलोम 'हार' होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "क्रिकेट खेल में आउट होने पर बिना झगड़ा किए दूसरे खिलाड़ी को बारी देनी चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "यह अच्छी खेल भावना और मित्रता को दिखाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मैदान में खेले जाने वाले सभी खेल (Outdoor Games) चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "क्रिकेट" },
            { id: "b", text: "कबड्डी" },
            { id: "c", text: "फुटबॉल" },
            { id: "d", text: "लूडो" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "क्रिकेट, कबड्डी और फुटबॉल मैदानी खेल हैं। लूडो घर के भीतर बैठकर खेला जाने वाला खेल है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'बाहर' शब्द का सही विलोम (उलटा) शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अंदर" },
            { id: "b", text: "ऊपर" },
            { id: "c", text: "दूर" },
            { id: "d", text: "मैदान" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'बाहर' का विलोम 'अंदर' होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'ईमानदार' शब्द का विलोम (उलटा) शब्द क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सच्चा" },
            { id: "b", text: "बेईमान" },
            { id: "c", text: "खिलाड़ी" },
            { id: "d", text: "विजेता" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'ईमानदार' का सही विलोम 'बेईमान' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "खेल के मैदान में अगर कोई दोस्त खेल हार जाए, तो हमें कैसा व्यवहार करना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उसका मज़ाक उड़ाना चाहिए" },
            { id: "b", text: "उसे चिढ़ाए बिना हिम्मत देनी चाहिए और जीतने वाले को बधाई देनी चाहिए" },
            { id: "c", text: "बैट और बॉल फेंककर घर चले जाना चाहिए" },
            { id: "d", text: "अंपायर से झगड़ा करना चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सच्ची खेल भावना में हारने वाले को प्रोत्साहित किया जाता है और जीतने वाले को बधाई दी जाती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "बच्चों को रोज़ शाम को मोबाइल या टीवी की जगह कम से कम 1 घंटा बाहर दौड़-भाग वाले खेल खेलने चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! मैदानी खेल स्वास्थ्य, दोस्ती और टीम भावना को मज़बूत बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "खेल के मैदान के तीन सुनहरे नियम चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "ईमानदारी और नियमों से खेलना" },
            { id: "b", text: "सबको बारी-बारी से बैटिंग व बॉलिंग का मौका देना" },
            { id: "c", text: "आउट होने पर झगड़ा न करना" },
            { id: "d", text: "खेल में बेईमानी करके बॉल छिपा देना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "ईमानदारी, सबको मौका देना और आउट होने पर झगड़ा न करना खेल के सुनहरे नियम हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "छुपान-छुपाई",
      description:
        "पाठ 20 — बचपन का प्रिय खेल छुपान-छुपाई (आँख-मिचौली), गिनती, मिल-जुलकर खेलना और सुरक्षित स्थान चुनना।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>"एक, दो, तीन... दस, मैं आया!" — कौन-सा खेल याद आया? जी हाँ, <strong>छुपान-छुपाई</strong> (लुका-छिपी)! बिना किसी महँगे खिलौने के खेला जाने वाला यह सबसे मज़ेदार खेल दोस्ती, गिनती और सतर्कता बढ़ाता है।</p>
        <ul>
          <li>गिनती (<span class="note-formula">1 से 20</span> हिंदी अंक/शब्द) और पारंपरिक खेल जानना।</li>
          <li>छिपने की <strong>सुरक्षित जगहें</strong> चुनना सीखना।</li>
        </ul>
        <h2>2. छुपान-छुपाई कैसे खेलते हैं?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">खेल के आसान नियम</span>
          <p>एक बच्चा आँखें बंद करके 10 या 20 तक गिनती गिनता है, तब तक बाकी सभी बच्चे इधर-उधर छिप जाते हैं। फिर वह सबको ढूँढता है और "धप्पा!" कहता है। सबसे पहले पकड़ा जाने वाला दोस्त अगली बारी गिनता है!</p>
        </div>
        <h2>3. हिंदी गिनती (1 से 10) तालिका</h2>
        <table>
          <thead><tr><th>अंक</th><th>हिंदी शब्द</th><th>अंक</th><th>हिंदी शब्द</th></tr></thead>
          <tbody>
            <tr><td>१ (1)</td><td>एक</td><td>६ (6)</td><td>छह</td></tr>
            <tr><td>२ (2)</td><td>दो</td><td>७ (7)</td><td>सात</td></tr>
            <tr><td>३ (3)</td><td>तीन</td><td>८ (8)</td><td>आठ</td></tr>
            <tr><td>४ (4)</td><td>चार</td><td>९ (9)</td><td>नौ</td></tr>
            <tr><td>५ (5)</td><td>पाँच</td><td>१० (10)</td><td>दस</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — हिंदी संख्या</span><p><strong>प्रश्न:</strong> 4, 7 और 9 को हिंदी शब्दों में लिखो।</p><p><strong>उत्तर:</strong> 4 = <strong>चार</strong>, 7 = <strong>सात</strong>, 9 = <strong>नौ</strong>।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — सुरक्षित छिपना</span><p><strong>प्रश्न:</strong> छुपान-छुपाई खेलते समय कहाँ <strong>नहीं</strong> छिपना चाहिए?</p><p><strong>उत्तर:</strong> बिजली के खंभे, बंद अलमारी/बक्से, अँधेरे कोने या सड़क की गाड़ियों के पीछे कभी नहीं छिपना चाहिए!</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — अन्य नाम</span><p><strong>प्रश्न:</strong> छुपान-छुपाई को और किस नाम से जाना जाता है?</p><p><strong>उत्तर:</strong> <strong>लुका-छिपी</strong> या अंग्रेज़ी में <em>Hide and Seek</em>।</p></div>
        <h2>5. सुरक्षा टिप</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">सुरक्षित खेल!</span><p>खेलते समय कभी भी अँधेरी बंद जगह, कुएँ के पास या सड़क पर न छिपें—हमेशा सुरक्षित आँगन या पार्क की सीमा में ही खेलें।</p></div>
      `,
      questions: [
        {
          text: "छुपान-छुपाई खेल में एक साथी आँखें बंद करके क्या करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गिनती गिनता है" },
            { id: "b", text: "सो जाता है" },
            { id: "c", text: "घर चला जाता है" },
            { id: "d", text: "खाना बनाता है" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जब बाकी बच्चे छिपते हैं, तब एक साथी आँखें बंद करके 10 या 20 तक गिनती गिनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अंक '8' को हिंदी शब्दों में क्या लिखते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सात" },
            { id: "b", text: "आठ" },
            { id: "c", text: "नौ" },
            { id: "d", text: "छह" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "7 = सात, 8 = आठ, 9 = नौ।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "छुपान-छुपाई खेलते समय सड़क की खड़ी गाड़ियों के नीचे छिपना सुरक्षित होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गाड़ियों के पास या नीचे छिपना बेहद खतरनाक हो सकता है—हमेशा सुरक्षित पार्क/आँगन में ही छिपें।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "खेलते समय सुरक्षित रहने के सही नियम चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "केवल पार्क या घर के सुरक्षित हिस्से में छिपना" },
            { id: "b", text: "बंद बक्से या फ्रिज में कभी न छिपना" },
            { id: "c", text: "सबको मिल-जुलकर बारी से खेलना" },
            { id: "d", text: "अंधेरी सड़क पर दौड़ना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सुरक्षित क्षेत्र चुनना, बंद बक्सों से दूर रहना और बारी से खेलना सुरक्षित खेल के नियम हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अंक 4, 7 और 9 को हिंदी शब्दों में सही क्रम में कैसे लिखते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पाँच, आठ, दस" },
            { id: "b", text: "चार, सात, नौ" },
            { id: "c", text: "तीन, छह, नौ" },
            { id: "d", text: "चार, छह, आठ" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हिंदी गिनती में 4 = चार, 7 = सात और 9 = नौ लिखा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "छुपान-छुपाई खेल का दूसरा लोकप्रिय हिंदी नाम क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शतरंज" },
            { id: "b", text: "लुका-छिपी" },
            { id: "c", text: "लट्टू" },
            { id: "d", text: "कबड्डी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "छुपान-छुपाई को लुका-छिपी (और अंग्रेज़ी में Hide and Seek) भी कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "छुपान-छुपाई खेल में जब खोजने वाला साथी किसी छिपे दोस्त को देख लेता है, तो वह क्या बोलकर उसे पकड़ता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "छुट्टी!" },
            { id: "b", text: "धप्पा!" },
            { id: "c", text: "गुड नाइट!" },
            { id: "d", text: "आराम!" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "छिपे हुए साथी को देखते ही खोजने वाला 'धप्पा!' कहता है और सबसे पहले पकड़ा जाने वाला दोस्त अगली बारी गिनता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "छुपान-छुपाई खेलने के लिए किसी महँगे खिलौने की ज़रूरत नहीं होती; यह दोस्ती, गिनती और सतर्कता बढ़ाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! यह पारंपरिक खेल बिना किसी महँगे खिलौने के मिल-जुलकर खेला जाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "छुपान-छुपाई खेलते समय किन खतरनाक जगहों पर कभी नहीं छिपना चाहिए?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बिजली के खंभे के पास" },
            { id: "b", text: "बंद अलमारी या बंद बक्से के अंदर" },
            { id: "c", text: "सड़क पर खड़ी गाड़ियों के पीछे या नीचे" },
            { id: "d", text: "सुरक्षित बगीचे में बड़े पेड़ के पीछे" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "बिजली के खंभे, बंद बक्से/अलमारी, कुएँ के पास और सड़क की गाड़ियों के पास छिपना बेहद खतरनाक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "हाथी साइकिल चला रहा था",
      description:
        "पाठ 21 — साइकिल चलाते हाथी की हँसी-मज़ाक भरी कहानी, कल्पना, छोटे-बड़े का मज़ेदार मेल और यातायात के साधन।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>टुन-टुन-टुन! ज़रा सोचिए—एक विशाल मोटे-ताज़े <strong>हाथी</strong> को छोटी-सी साइकिल की गद्दी पर बैठे हुए! <strong>हाथी साइकिल चला रहा था</strong> एक बेहद रोचक हास्य कथा/चित्रकथा है जिसमें जानवर अपनी-अपनी कलाकारी व कल्पना की दुनिया में खो जाते हैं।</p>
        <ul>
          <li>काल्पनिक और हास्य कहानी का आनंद लेना।</li>
          <li><strong>साइकिल के भाग</strong> और दोपहिया वाहन का ज्ञान बढ़ाना।</li>
        </ul>
        <h2>2. कहानी का मज़ेदार दृश्य</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">जब हाथी चला साइकिल पर!</span>
          <p>जंगल की सड़क पर हाथी दादा साइकिल के पैडल मारते हुए जा रहे थे। रास्ते में चींटी, खरगोश, बंदर या दूसरे साथी देखकर दंग रह गए! बच्चों को यह सोचकर खूब हँसी आती है कि इतने भारी हाथी की साइकिल के पहियों का क्या हाल हुआ होगा!</p>
        </div>
        <h2>3. शब्द-अर्थ व समानार्थक तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ / पर्यायवाची</th><th>पहचान</th></tr></thead>
          <tbody>
            <tr><td><strong>हाथी</strong></td><td>गज, हस्ती</td><td>सबसे बड़ा स्थलीय जानवर, लंबी सूँड़</td></tr>
            <tr><td><strong>साइकिल</strong></td><td>दो पहियों वाली सवारी</td><td>बिना पेट्रोल के, पैरों से चलती है</td></tr>
            <tr><td><strong>सवारी</strong></td><td>वाहन पर बैठकर चलना</td><td>सवारी करते समय सावधानी ज़रूरी</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — हाथी का पर्यायवाची</span><p><strong>प्रश्न:</strong> 'हाथी' का एक और हिंदी नाम बताओ।</p><p><strong>उत्तर:</strong> <strong>गज</strong> (या हस्ती)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — कल्पना का प्रश्न</span><p><strong>प्रश्न:</strong> क्या सचमुच कोई हाथी छोटी साइकिल चला सकता है? क्यों नहीं?</p><p><strong>उत्तर:</strong> नहीं, क्योंकि हाथी का शरीर बहुत बड़ा और भारी होता है—यह एक मज़ेदार <strong>कल्पना</strong> है!</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — साइकिल चलाने का लाभ</span><p><strong>प्रश्न:</strong> साइकिल चलाना पर्यावरण के लिए अच्छा क्यों है?</p><p><strong>उत्तर:</strong> साइकिल से कोई धुआँ नहीं निकलता, हवा साफ रहती है और हमारा व्यायाम भी होता है।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">याद रखें</span><p>काल्पनिक कहानियाँ हमारी सोच और मुस्कान दोनों को पंख देती हैं!</p></div>
      `,
      questions: [
        {
          text: "पाठ के शीर्षक के अनुसार हाथी क्या चला रहा था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "साइकिल" },
            { id: "b", text: "हवाई जहाज़" },
            { id: "c", text: "रेलगाड़ी" },
            { id: "d", text: "नाव" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मज़ेदार कल्पना वाली कहानी में हाथी साइकिल चला रहा था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'हाथी' शब्द का सही समान अर्थ (पर्यायवाची) क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गज" },
            { id: "b", text: "मृग" },
            { id: "c", text: "खग" },
            { id: "d", text: "मीन" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गज और हस्ती हाथी के पर्यायवाची हैं। मृग=हिरन, खग=पक्षी, मीन=मछली।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "साइकिल चलाने से हवा में प्रदूषण (धुआँ) नहीं फैलता।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "साइकिल बिना ईंधन के चलती है, इसलिए कोई धुआँ नहीं छोड़ती।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से हाथी के शरीर की सही विशेषताएँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "लंबी सूँड़" },
            { id: "b", text: "बड़े पंखे जैसे कान" },
            { id: "c", text: "खंभे जैसे मज़बूत पैर" },
            { id: "d", text: "उड़ने के लिए दो बड़े पंख" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "हाथी के पास लंबी सूँड़, बड़े कान और मज़बूत पैर होते हैं; पंख नहीं होते।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "साइकिल कितने पहियों वाली सवारी होती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एक पहिए वाली" },
            { id: "b", text: "दो पहियों वाली" },
            { id: "c", text: "चार पहियों वाली" },
            { id: "d", text: "छह पहियों वाली" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "साइकिल दो पहियों वाली सवारी होती है जो पैडल मारने पर पैरों से चलती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "क्या सचमुच कोई विशाल हाथी छोटी-सी साइकिल चला सकता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हाँ, हाथी रोज़ स्कूल साइकिल से जाता है" },
            { id: "b", text: "नहीं, क्योंकि हाथी का शरीर बहुत बड़ा और भारी होता है—यह एक मज़ेदार हास्य कल्पना है" },
            { id: "c", text: "हाँ, जब वह उड़ता है" },
            { id: "d", text: "केवल पानी के अंदर" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असली जीवन में हाथी बहुत बड़ा व भारी होता है; यह एक रोचक काल्पनिक और हास्य कहानी है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "साइकिल चलाना हमारे स्वास्थ्य और पर्यावरण दोनों के लिए क्यों अच्छा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "इससे बहुत ज़्यादा काला धुआँ निकलता है" },
            { id: "b", text: "इससे कोई धुआँ नहीं निकलता, हवा साफ रहती है और हमारा अच्छा व्यायाम भी होता है" },
            { id: "c", text: "इसमें बहुत सारा पेट्रोल खर्च होता है" },
            { id: "d", text: "इससे सड़कें टूट जाती हैं" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "साइकिल चलाने से वायु प्रदूषण नहीं होता और पैडल चलाने से शरीर का बढ़िया व्यायाम होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "साइकिल चलाने के लिए उसमें पेट्रोल या डीज़ल भरवाना ज़रूरी होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत! साइकिल बिना पेट्रोल-डीज़ल के पैरों से पैडल मारकर चलाई जाती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'हाथी' के सही पर्यायवाची (समान अर्थ) शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "गज" },
            { id: "b", text: "हस्ती" },
            { id: "c", text: "मतंग" },
            { id: "d", text: "अश्व" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "गज, हस्ती और मतंग हाथी के पर्यायवाची हैं; 'अश्व' घोड़े को कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "चार दिशाएँ",
      description:
        "पाठ 22 — पूरब, पश्चिम, उत्तर और दक्षिण चारों दिशाओं की पहचान, उगते सूरज से दिशा ज्ञान और रास्ता समझना।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>अगर कोई पूछे कि आपका स्कूल घर से किस ओर है, तो आप कैसे बताएँगे? <strong>चार दिशाएँ</strong> पाठ हमें आसान तरीके से <strong>पूरब (East), पश्चिम (West), उत्तर (North),</strong> और <strong>दक्षिण (South)</strong> दिशाओं की पहचान कराता है!</p>
        <ul>
          <li>चारों मुख्य दिशाओं के हिंदी व अंग्रेज़ी नाम याद करना।</li>
          <li>उगते हुए सूरज की मदद से चारों दिशाएँ तुरंत पहचानना।</li>
        </ul>
        <h2>2. उगते सूरज का अचूक तरीका!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सुबह सूरज की ओर मुँह करके खड़े हो जाइए:</span>
          <ul>
            <li>आपके <strong>सामने</strong> हमेशा <strong>पूरब (East)</strong> है!</li>
            <li>आपकी <strong>पीठ के पीछे</strong> हमेशा <strong>पश्चिम (West)</strong> है!</li>
            <li>आपके <strong>बाएँ हाथ (Left)</strong> की तरफ <strong>उत्तर (North)</strong> है!</li>
            <li>आपके <strong>दाएँ हाथ (Right)</strong> की तरफ <strong>दक्षिण (South)</strong> है!</li>
          </ul>
        </div>
        <h2>3. चारों दिशाएँ तालिका</h2>
        <table>
          <thead><tr><th>दिशा (हिंदी)</th><th>अंग्रेज़ी नाम</th><th>पहचान संकेत</th></tr></thead>
          <tbody>
            <tr><td><strong>पूरब (पूर्व)</strong></td><td>East</td><td>सुबह सूरज यहाँ से निकलता (उगता) है</td></tr>
            <tr><td><strong>पश्चिम</strong></td><td>West</td><td>शाम को सूरज यहाँ डूबता (अस्त होता) है</td></tr>
            <tr><td><strong>उत्तर</strong></td><td>North</td><td>भारत के नक्शे में सबसे ऊपर (हिमालय की ओर)</td></tr>
            <tr><td><strong>दक्षिण</strong></td><td>South</td><td>भारत के नक्शे में नीचे (समुद्र की ओर)</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — सूरज कहाँ डूबता है?</span><p><strong>प्रश्न:</strong> सूरज किस दिशा में निकलता है और किस दिशा में डूबता है?</p><p><strong>उत्तर:</strong> सूरज <strong>पूरब</strong> में निकलता है और <strong>पश्चिम</strong> में डूबता है।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — हाथ से दिशा पहचान</span><p><strong>प्रश्न:</strong> अगर आपका मुँह पूरब की ओर है, तो आपके बाएँ (Left) हाथ की ओर कौन-सी दिशा होगी?</p><p><strong>उत्तर:</strong> <strong>उत्तर (North)</strong> दिशा!</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — विलोम दिशाएँ</span><p><strong>प्रश्न:</strong> 'पूरब' और 'उत्तर' के विपरीत दिशाएँ कौन-सी हैं?</p><p><strong>उत्तर:</strong> पूरब &harr; <strong>पश्चिम</strong> | उत्तर &harr; <strong>दक्षिण</strong>।</p></div>
        <h2>5. अभ्यास टिप</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">याद रखें!</span><p>बायाँ (Left) और दायाँ (Right) ध्यान से पहचानें, और सुबह धूप की तरफ खड़े होकर एक बार अभ्यास जरूर करें।</p></div>
      `,
      extraNotes: [
        {
          title: "चार दिशाएँ — त्वरित स्मरण चार्ट",
          description: "सूर्योदय के आधार पर चारों दिशाएँ पहचानने की सरल विधि।",
          htmlContent: `
            <h2>चार दिशाएँ सूत्र</h2>
            <p><span class="note-formula">सामने = पूरब</span> | <span class="note-formula">पीछे = पश्चिम</span> | <span class="note-formula">बाएँ = उत्तर</span> | <span class="note-formula">दाएँ = दक्षिण</span></p>
          `,
        },
      ],
      questions: [
        {
          text: "सूरज सुबह किस दिशा में उगता (निकलता) है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पश्चिम" },
            { id: "b", text: "पूरब (पूर्व)" },
            { id: "c", text: "उत्तर" },
            { id: "d", text: "दक्षिण" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सूर्य हमेशा पूरब दिशा में उगता है और पश्चिम में अस्त होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "यदि आप उगते सूरज (पूरब) की तरफ मुँह करके खड़े हों, तो आपकी पीठ के पीछे कौन-सी दिशा होगी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उत्तर" },
            { id: "b", text: "दक्षिण" },
            { id: "c", text: "पश्चिम" },
            { id: "d", text: "पूरब" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पूरब के ठीक विपरीत दिशा पश्चिम होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भारत के मानचित्र में हिमालय उत्तर दिशा में है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नक्शे में ऊपर की ओर उत्तर दिशा होती है, जहाँ हिमालय पर्वत स्थित है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "इनमें से चारों मुख्य दिशाओं के सही नाम चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पूरब" },
            { id: "b", text: "पश्चिम" },
            { id: "c", text: "उत्तर" },
            { id: "d", text: "दक्षिण" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पूरब, पश्चिम, उत्तर और दक्षिण चारों मुख्य दिशाएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शाम के समय सूरज किस दिशा में डूबता (अस्त होता) है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पूरब" },
            { id: "b", text: "पश्चिम" },
            { id: "c", text: "उत्तर" },
            { id: "d", text: "दक्षिण" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सूरज सुबह पूरब (East) में उगता है और शाम को पश्चिम (West) में डूबता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अगर आपका मुँह सुबह उगते सूरज (पूरब) की ओर है, तो आपके दाएँ (Right) हाथ की तरफ कौन-सी दिशा होगी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उत्तर (North)" },
            { id: "b", text: "दक्षिण (South)" },
            { id: "c", text: "पश्चिम (West)" },
            { id: "d", text: "पूरब (East)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पूरब की ओर मुँह करने पर: सामने पूरब, पीछे पश्चिम, बाएँ हाथ की तरफ उत्तर और दाएँ हाथ की तरफ दक्षिण होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'उत्तर' और 'पूरब' दिशाओं के ठीक विपरीत (उलटी) दिशाएँ क्रमशः कौन-सी हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दक्षिण और पश्चिम" },
            { id: "b", text: "पश्चिम और दक्षिण" },
            { id: "c", text: "पूरब और उत्तर" },
            { id: "d", text: "दक्षिण और उत्तर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "उत्तर का विपरीत दक्षिण (North <-> South) और पूरब का विपरीत पश्चिम (East <-> West) होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "यदि आप उगते सूरज (पूरब) की ओर मुँह करके खड़े हैं, तो आपके बाएँ (Left) हाथ की तरफ उत्तर दिशा होगी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! उगते सूरज (पूरब) की ओर मुँह करने पर बाएँ हाथ की तरफ हमेशा उत्तर (North) दिशा होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भारत के मानचित्र (नक्शे) और दिशाओं से जुड़े सही कथन चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उत्तर दिशा नक्शे में सबसे ऊपर (हिमालय की ओर) होती है" },
            { id: "b", text: "दक्षिण दिशा नक्शे में नीचे (समुद्र की ओर) होती है" },
            { id: "c", text: "सुबह सूरज पूरब दिशा से निकलता है" },
            { id: "d", text: "शाम को सूरज उत्तर दिशा में डूबता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नक्शे में ऊपर उत्तर, नीचे दक्षिण होता है और सूरज पूरब में उगकर पश्चिम में डूबता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "चंदा मामा",
      description:
        "पाठ 23 — रात के आसमान में चमकते चंदा मामा की प्यारी कविता, तारों का साथ और बचपन की मीठी कल्पनाएँ।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>जब रात को चाँदनी छिटकती है तो बच्चे छत या आँगन में बैठकर <strong>चंदा मामा</strong> को निहारते हैं! यह प्यारी कविता बताती है कि चंदा मामा सबके साथ समान रूप से अपनी शीतल रोशनी बाँटते हैं और हर बच्चे को अपने पास लगते हैं।</p>
        <ul>
          <li>चाँद व तारों की कविता का सस्वर पाठ करना।</li>
          <li><strong>चाँद</strong> के पर्यायवाची (<span class="note-formula">चंदा, चंद्रमा, शशि</span>) सीखना।</li>
        </ul>
        <h2>2. कविता का भाव</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सबके प्यारे चंदा मामा</span>
          <p>हम जहाँ भी चलते हैं, ऐसा लगता है मानो चंदा मामा भी हमारे साथ-साथ चल रहे हैं! वे बिना किसी भेदभाव के गाँव, शहर, झोपड़ी और महल सब पर एक जैसी ठंडी चाँदनी बिखेरते हैं।</p>
        </div>
        <h2>3. शब्द-अर्थ व पर्यायवाची तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ / पर्यायवाची</th><th>उदाहरण</th></tr></thead>
          <tbody>
            <tr><td><strong>चंदा</strong></td><td>चाँद, चंद्रमा, शशि</td><td>चंदा मामा चमक रहे हैं।</td></tr>
            <tr><td><strong>चाँदनी</strong></td><td>चाँद की शीतल रोशनी</td><td>चाँदनी रात सुहानी लगती है।</td></tr>
            <tr><td><strong>आसमान</strong></td><td>आकाश, नभ, गगन</td><td>आसमान में तारे टिमटिमाते हैं।</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — चाँद की रोशनी</span><p><strong>प्रश्न:</strong> चाँद की ठंडी रोशनी को क्या कहते हैं?</p><p><strong>उत्तर:</strong> <strong>चाँदनी</strong>! (और सूरज की रोशनी को <strong>धूप</strong> कहते हैं)।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — पर्यायवाची शब्द</span><p><strong>प्रश्न:</strong> 'चाँद' और 'आसमान' के दो-दो पर्यायवाची लिखो।</p><p><strong>उत्तर:</strong> चाँद &rarr; <strong>चंद्रमा, शशि</strong> | आसमान &rarr; <strong>आकाश, गगन</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — शीतल बनाम गर्म</span><p><strong>प्रश्न:</strong> सूरज और चाँद की रोशनी में क्या फर्क महसूस होता है?</p><p><strong>उत्तर:</strong> सूरज की धूप गर्म और तेज़ होती है, जबकि चाँद की चाँदनी ठंडी (शीतल) और सुकून भरी होती है।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">संदेश</span><p>चंदा मामा की तरह हमें भी बिना भेदभाव के सबके साथ प्यार और खुशी बाँटनी चाहिए।</p></div>
      `,
      questions: [
        {
          text: "चाँद की ठंडी और सफेद रोशनी को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धूप" },
            { id: "b", text: "चाँदनी" },
            { id: "c", text: "भाप" },
            { id: "d", text: "बिजली" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सूरज की रोशनी धूप और चाँद की रोशनी चाँदनी कहलाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से 'चाँद' का पर्यायवाची शब्द कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सूर्य" },
            { id: "b", text: "चंद्रमा" },
            { id: "c", text: "पवन" },
            { id: "d", text: "जल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चंद्रमा, चंदा और शशि चाँद के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रात में चाँद के साथ-साथ आसमान में तारे भी चमकते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रात के साफ आसमान में चाँद और तारे दोनों चमकते दिखाई देते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'आसमान' के सही पर्यायवाची शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आकाश" },
            { id: "b", text: "गगन" },
            { id: "c", text: "नभ" },
            { id: "d", text: "धरती" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "आकाश, गगन और नभ आसमान के पर्यायवाची हैं। धरती ज़मीन को कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सूरज की गर्म और तेज़ रोशनी को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चाँदनी" },
            { id: "b", text: "धूप" },
            { id: "c", text: "छाँव" },
            { id: "d", text: "ओस" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सूरज की रोशनी को 'धूप' कहते हैं, जबकि चाँद की ठंडी रोशनी को 'चाँदनी' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चंदा मामा गाँव, शहर, झोपड़ी और महल सब पर कैसी चाँदनी बिखेरते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सिर्फ महलों पर ज़्यादा रोशनी" },
            { id: "b", text: "बिना किसी भेदभाव के सब पर एक जैसी ठंडी चाँदनी" },
            { id: "c", text: "सिर्फ शहरों में रोशनी" },
            { id: "d", text: "केवल दोपहर के समय रोशनी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चंदा मामा बिना किसी भेदभाव के अमीर-गरीब, गाँव-शहर, झोपड़ी और महल सब पर समान शीतल चाँदनी बाँटते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'चंदा मामा' कविता से हमें अपने जीवन में कौन-सी सुंदर सीख मिलती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सिर्फ अपने लिए चीज़ें बचाकर रखनी चाहिए" },
            { id: "b", text: "चंदा मामा की तरह हमें भी बिना भेदभाव के सबके साथ प्यार और खुशी बाँटनी चाहिए" },
            { id: "c", text: "रात को छत से कूदना चाहिए" },
            { id: "d", text: "दिन में कभी बाहर नहीं निकलना चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जिस तरह चंदा मामा सबको समान चाँदनी देते हैं, वैसे ही हमें भी बिना भेदभाव सबके साथ प्यार बाँटना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "चाँद और सूरज दोनों की रोशनी एक जैसी तेज़ और गर्म होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत! सूरज की धूप तेज़ और गर्म होती है, जबकि चाँद की चाँदनी ठंडी (शीतल) और सुकून भरी होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'चाँद' के सभी सही पर्यायवाची (समान अर्थ) शब्द चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "चंदा" },
            { id: "b", text: "चंद्रमा" },
            { id: "c", text: "शशि" },
            { id: "d", text: "दिवाकर" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "चंदा, चंद्रमा और शशि चाँद के पर्यायवाची हैं; 'दिवाकर' सूरज का पर्यायवाची है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "गिरे ताल में चंदा मामा",
      description:
        "पाठ 24 — तालाब के पानी में चाँद की परछाईं (प्रतिबिंब) देखने का कौतुक और मज़ेदार लोककथा/कविता।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>अरे देखो! क्या चंदा मामा सचमुच आकाश से फिसलकर पानी के तालाब में गिर पड़े?! <strong>गिरे ताल में चंदा मामा</strong> एक बड़ी प्यारी कथा-कविता है जहाँ तालाब के शांत पानी में चमकते चाँद की <strong>परछाईं (प्रतिबिंब)</strong> देखकर बच्चे व जानवर हैरान रह जाते हैं—और पानी हिलते ही चाँद टुकड़ों में बिखरता लगता है!</p>
        <ul>
          <li>पानी या आईने में बनने वाले <strong>प्रतिबिंब (Reflection)</strong> को समझना।</li>
          <li><strong>ताल / तालाब</strong> और <strong>लहरों</strong> से जुड़े शब्द सीखना।</li>
        </ul>
        <h2>2. तालाब में चाँद का जादू</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पानी का आईना!</span>
          <p>जब तालाब का पानी बिल्कुल शांत होता है, तो वह आईने (दर्पण) जैसा काम करता है और ऊपर चमकता चाँद पानी में दिखाई देता है। लेकिन जैसे ही कोई मछली या कंकड़ पानी में लहर बनाता है, चाँद की वह परछाईं हिलकर नाचती-सी लगती है!</p>
        </div>
        <h2>3. शब्द-अर्थ तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ</th><th>वाक्य</th></tr></thead>
          <tbody>
            <tr><td><strong>ताल</strong></td><td>तालाब, सरोवर</td><td>ताल में चाँद दिख रहा था।</td></tr>
            <tr><td><strong>परछाईं / प्रतिबिंब</strong></td><td>पानी या शीशे में दिखने वाला अक्स</td><td>पानी में मेरी परछाईं दिखी।</td></tr>
            <tr><td><strong>लहरें</strong></td><td>पानी में उठने वाली हलचल</td><td>हवा से ताल में लहरें उठीं।</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — पानी में क्या था?</span><p><strong>प्रश्न:</strong> क्या चंदा मामा सचमुच तालाब में गिरे थे? तालाब में क्या दिख रहा था?</p><p><strong>उत्तर:</strong> नहीं, चंदा मामा आसमान में ही थे—तालाब के शांत पानी में उनकी <strong>परछाईं (प्रतिबिंब)</strong> दिख रही थी।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — चाँद हिलता क्यों दिखा?</span><p><strong>प्रश्न:</strong> पानी में कंकड़ फेंकने या लहर उठने पर चाँद टूटता या नाचता क्यों दिखा?</p><p><strong>उत्तर:</strong> क्योंकि पानी में <strong>लहरें</strong> उठने से उस पर बनने वाली परछाईं हिल गई।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — समानार्थक शब्द</span><p><strong>प्रश्न:</strong> 'ताल' के दो और हिंदी शब्द बताओ।</p><p><strong>उत्तर:</strong> <strong>तालाब</strong> और <strong>सरोवर</strong>।</p></div>
        <h2>5. विज्ञान से जुड़ा मज़ेदार तथ्य</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">करके देखो!</span><p>एक कटोरी में साफ पानी भरकर उसमें अपना चेहरा देखिए—जब पानी शांत हो तो चेहरा साफ दिखेगा, और हिलाने पर हिलता दिखेगा!</p></div>
      `,
      questions: [
        {
          text: "तालाब के पानी में असल में क्या दिखाई दे रहा था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आसमान के चाँद की परछाईं (प्रतिबिंब)" },
            { id: "b", text: "चाँदी की थाली" },
            { id: "c", text: "एक गोल पत्थर" },
            { id: "d", text: "बिजली का बल्ब" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शांत तालाब का पानी दर्पण की तरह काम करता है, जिसमें आसमान के चाँद का प्रतिबिंब दिखता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'ताल' शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तालाब (सरोवर)" },
            { id: "b", text: "पेड़" },
            { id: "c", text: "सड़क" },
            { id: "d", text: "घर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ताल, तालाब और सरोवर समान अर्थ वाले शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पानी में लहरें उठने पर उसमें दिखने वाली परछाईं भी हिलने लगती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शांत पानी में परछाईं स्थिर दिखती है, और लहरें उठने पर हिलती हुई दिखती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से किन चीज़ों में हम अपनी परछाईं (अक्स) देख सकते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शीशा (आईना)" },
            { id: "b", text: "शांत तालाब का साफ पानी" },
            { id: "c", text: "चमकती स्टील की नई थाली" },
            { id: "d", text: "मिट्टी की दीवार" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "शीशा, शांत पानी और चमकदार स्टील सतह प्रकाश को परावर्तित कर परछाईं दिखाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "जब तालाब का पानी बिल्कुल शांत होता है, तो वह किसकी तरह काम करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लकड़ी के बक्से की तरह" },
            { id: "b", text: "आईने (दर्पण) की तरह" },
            { id: "c", text: "सड़क की तरह" },
            { id: "d", text: "मिट्टी की दीवार की तरह" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शांत और साफ पानी आईने (दर्पण) की तरह काम करता है और ऊपर चमकते चाँद की परछाईं दिखाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पानी में कंकड़ फेंकने पर चाँद की परछाईं टूटती या नाचती हुई क्यों दिखाई देती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि चाँद सचमुच टूट गया" },
            { id: "b", text: "क्योंकि पानी में लहरें उठने से उसमें बनने वाली परछाईं हिलने लगती है" },
            { id: "c", text: "क्योंकि कंकड़ आसमान तक पहुँच गया" },
            { id: "d", text: "क्योंकि हवा बंद हो गई" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "तालाब के शांत पानी में कंकड़ या मछली से लहरें उठते ही प्रतिबिंब (परछाईं) हिलकर बिखरता हुआ लगता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'लहरें' शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पेड़ की सूखी टहनियाँ" },
            { id: "b", text: "पानी में हवा या कंकड़ से उठने वाली हलचल" },
            { id: "c", text: "आसमान के छोटे तारे" },
            { id: "d", text: "मिट्टी के बर्तन" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हवा या किसी चीज़ के गिरने से पानी की सतह पर उठने वाली हलचल को 'लहरें' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "चंदा मामा सचमुच आकाश से फिसलकर तालाब के पानी में गिर पड़े थे।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत! चंदा मामा आसमान में ही थे; तालाब के पानी में तो केवल उनकी परछाईं (प्रतिबिंब) दिखाई दे रही थी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'ताल' शब्द के सभी सही समान अर्थ (पर्यायवाची) चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "तालाब" },
            { id: "b", text: "सरोवर" },
            { id: "c", text: "जलाशय" },
            { id: "d", text: "पहाड़" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "तालाब, सरोवर और जलाशय 'ताल' के समान अर्थ वाले शब्द हैं; 'पहाड़' पर्वत को कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "सबसे बड़ा छाता",
      description:
        "पाठ 25 — मूसलाधार बारिश में छाते के नीचे सबको जगह देने की प्यारी कहानी, उदारता, साझा करना और आकार (छोटा-बड़ा)।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>तेज़ बारिश हो रही है! एक बच्चे के पास छोटा नीला छाता है—पर बारिश से बचने के लिए पहले बिल्ली आती है, फिर पिल्ला, फिर खरगोश और कई दोस्त! धीरे-धीरे छाता कैसे <strong>सबसे बड़ा छाता</strong> बन जाता है जो सबको पनाह देता है—यह पाठ हमें <strong>दया, साझा करने और उदारता</strong> की अद्भुत सीख देता है!</p>
        <ul>
          <li>आकार तुलना सीखना: <strong>छोटा &rarr; बड़ा &rarr; सबसे बड़ा</strong>।</li>
          <li>ज़रूरत के समय दूसरों की मदद करने का गुण अपनाना।</li>
        </ul>
        <h2>2. छाते के नीचे प्यार की जगह</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">दिल बड़ा हो तो जगह कम नहीं पड़ती!</span>
          <p>जब भी कोई बारिश में भीगता हुआ आया, बच्चे ने "न" नहीं कहा—उसने प्यार से कहा, "आ जाओ, मेरे छाते में आ जाओ!" सचमुच, जब हम दूसरों के साथ अपनी चीज़ें बाँटते हैं, तो छोटी-सी चीज़ भी सबके लिए बड़ी हो जाती है।</p>
        </div>
        <h2>3. विशेषण की तीन अवस्थाएँ (आकार तुलना) तालिका</h2>
        <table>
          <thead><tr><th>सामान्य</th><th>तुलना</th><th>सबसे अधिक</th></tr></thead>
          <tbody>
            <tr><td>बड़ा</td><td>उससे बड़ा</td><td><strong>सबसे बड़ा</strong></td></tr>
            <tr><td>छोटा</td><td>उससे छोटा</td><td><strong>सबसे छोटा</strong></td></tr>
            <tr><td>ऊँचा</td><td>उससे ऊँचा</td><td><strong>सबसे ऊँचा</strong></td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — छाते का उपयोग</span><p><strong>प्रश्न:</strong> हम छाते का उपयोग किन दो मौसमों में करते हैं?</p><p><strong>उत्तर:</strong> <strong>बारिश (वर्षा)</strong> में भीगने से बचने के लिए और <strong>तेज़ धूप (गर्मी)</strong> से बचने के लिए।</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — विलोम शब्द</span><p><strong>प्रश्न:</strong> 'सबसे बड़ा' और 'भीगा' के उलटे शब्द लिखो।</p><p><strong>उत्तर:</strong> सबसे बड़ा &harr; <strong>सबसे छोटा</strong> | भीगा (गीला) &harr; <strong>सूखा</strong>।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — साझा करना</span><p><strong>प्रश्न:</strong> यदि स्कूल की छुट्टी के समय बारिश हो रही हो और आपके दोस्त के पास छाता न हो, तो आप क्या करेंगे?</p><p><strong>उत्तर:</strong> हम अपने छाते के नीचे दोस्त को भी लेकर साथ चलेंगे!</p></div>
        <h2>5. नैतिक शिक्षा</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">याद रखें</span><p>बाँटने से खुशी कभी कम नहीं होती—हमेशा बढ़ती है!</p></div>
      `,
      questions: [
        {
          text: "'सबसे बड़ा छाता' कहानी हमें कौन-सा सुंदर मूल्य सिखाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दूसरों की मदद करना और अपनी चीज़ें बाँटना" },
            { id: "b", text: "किसी को अपने पास न आने देना" },
            { id: "c", text: "केवल अपने बारे में सोचना" },
            { id: "d", text: "छाता तोड़ देना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बारिश में सबको छाते के नीचे जगह देना उदारता, दया और साझा करने की भावना सिखाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'गीला' शब्द का सही विलोम (उलटा) शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ठंडा" },
            { id: "b", text: "सूखा" },
            { id: "c", text: "भारी" },
            { id: "d", text: "काला" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गीला का विलोम 'सूखा' होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "छाता हमें बारिश के पानी और तेज़ धूप दोनों से बचा सकता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "छाते का उपयोग मानसून में बारिश और गर्मियों में धूप से बचाव के लिए किया जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बारिश में भीगने से बचाने वाली सभी वस्तुएँ चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "छाता" },
            { id: "b", text: "रेनकोट (बरसाती)" },
            { id: "c", text: "गमबूट" },
            { id: "d", text: "सूती रुमाल" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "छाता, रेनकोट और गमबूट बारिश से बचाते हैं। सूती रुमाल पानी सोखकर भीग जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "तेज़ बारिश में बच्चे के छोटे नीले छाते के नीचे बारिश से बचने के लिए कौन-कौन से दोस्त आए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिल्ली, पिल्ला और खरगोश जैसे दोस्त" },
            { id: "b", text: "केवल मछलियाँ और मेंढक" },
            { id: "c", text: "सिर्फ कारें और बसें" },
            { id: "d", text: "कोई भी नहीं आया" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बारिश से बचने के लिए पहले बिल्ली, फिर पिल्ला, खरगोश और कई दोस्त छाते के नीचे आए और बच्चे ने सबको प्यार से जगह दी!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आकार बढ़ने के अनुसार विशेषण की तीन अवस्थाओं का सही क्रम कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सबसे बड़ा -> बड़ा -> छोटा" },
            { id: "b", text: "छोटा -> बड़ा -> सबसे बड़ा" },
            { id: "c", text: "बड़ा -> छोटा -> सबसे छोटा" },
            { id: "d", text: "छोटा -> सबसे बड़ा -> बड़ा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आकार बढ़ने का सही क्रम है: छोटा -> बड़ा -> सबसे बड़ा।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "यदि स्कूल की छुट्टी के समय बारिश हो रही हो और आपके दोस्त के पास छाता न हो, तो कहानी के अनुसार हमें क्या करना चाहिए?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दोस्त को बारिश में भीगने देना चाहिए" },
            { id: "b", text: "अपने छाते के नीचे दोस्त को भी लेकर साथ चलना चाहिए" },
            { id: "c", text: "अपना छाता छिपाकर भाग जाना चाहिए" },
            { id: "d", text: "छाते को उलटा पकड़ लेना चाहिए" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बाँटने से खुशी बढ़ती है! अपने छाते में दोस्त को साथ लेकर चलना उदारता और सच्ची मित्रता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'सबसे बड़ा' शब्द का सही विलोम (उलटा) 'सबसे छोटा' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! 'सबसे बड़ा' का ठीक उलटा 'सबसे छोटा' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कहानी 'सबसे बड़ा छाता' से हमें कौन-से अच्छे गुण सीखने को मिलते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दयालुता और उदारता" },
            { id: "b", text: "ज़रूरत के समय दूसरों की मदद करना" },
            { id: "c", text: "अपनी चीज़ें खुशी से साझा करना (बाँटना)" },
            { id: "d", text: "स्वार्थी बनकर किसी की मदद न करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "यह कहानी दया, सहायता और उदारता से अपनी चीज़ें साझा करने का सुंदर मूल्य सिखाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "बादल",
      description:
        "पाठ 26 — काले-सफेद बादलों की सुंदर कविता, बिजली, गर्जन, बारिश और धरती पर हरियाली लाने वाले बादलों का वर्णन।",
      htmlContent: `
        <h2>1. पाठ परिचय और सीखने के उद्देश्य</h2>
        <p>सारंगी कक्षा 2 का अंतिम पाठ <strong>बादल</strong> हमें आसमान में सैर करने वाले प्यारे बादलों से मिलाता है! कभी सफेद रूई जैसे हल्के, कभी काले पहाड़ जैसे घने—बादल हवा के रथ पर बैठकर दूर-दूर से पानी लाते हैं और प्यासी धरती की प्यास बुझाते हैं!</p>
        <ul>
          <li>बादल कैसे बनते और बरसते हैं—सरल समझ बनाना।</li>
          <li><strong>बादल</strong> के पर्यायवाची (<span class="note-formula">मेघ, घन, जलधर</span>) सीखना।</li>
        </ul>
        <h2>2. बादलों का कमाल</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कैसे आते हैं बादल?</span>
          <p>सूरज की गर्मी से समुद्र और नदियों का पानी भाप बनकर ऊपर उठता है। ऊपर जाकर वही भाप ठंडी होकर छोटे-छोटे पानी के कणों के रूप में <strong>बादल</strong> बन जाती है! जब बादल भारी हो जाते हैं, तब वे झमाझम बारिश बनकर धरती पर लौट आते हैं।</p>
        </div>
        <h2>3. बादल शब्द-अर्थ व पर्यायवाची तालिका</h2>
        <table>
          <thead><tr><th>शब्द</th><th>अर्थ / पर्यायवाची</th><th>कविता से जुड़ाव</th></tr></thead>
          <tbody>
            <tr><td><strong>बादल</strong></td><td>मेघ, घन, जलधर</td><td>आसमान में तैरकर बारिश लाते हैं।</td></tr>
            <tr><td><strong>गर्जन</strong></td><td>बादलों के टकराने की गड़गड़ाहट</td><td>गरज-गरज कर बरसे बादल।</td></tr>
            <tr><td><strong>हरियाली</strong></td><td>पेड़-पौधों का हरा-भरा होना</td><td>बारिश से चारों ओर हरियाली छाती है।</td></tr>
          </tbody>
        </table>
        <h2>4. हल किए गए प्रश्न-उत्तर</h2>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 1 — बादल क्या लाते हैं?</span><p><strong>प्रश्न:</strong> काले बादल धरती के लिए क्या अमूल्य उपहार लाते हैं?</p><p><strong>उत्तर:</strong> <strong>बारिश (पानी)</strong>, जिससे फसलें, पेड़-पौधे और नदियाँ फिर से जीवंत हो उठती हैं!</p></div>
        <div class="note-box note-box-violet"><span class="note-box-title">उदाहरण 2 — पर्यायवाची शब्द</span><p><strong>प्रश्न:</strong> 'बादल' के दो अन्य नाम लिखो।</p><p><strong>उत्तर:</strong> <strong>मेघ</strong> और <strong>घन</strong> (या जलधर)।</p></div>
        <div class="note-box note-box-emerald"><span class="note-box-title">उदाहरण 3 — सफेद बनाम काले बादल</span><p><strong>प्रश्न:</strong> किस रंग के बादल अधिक बारिश लाते हैं?</p><p><strong>उत्तर:</strong> घने और गहरे <strong>काले/सलेटी बादल</strong>! वे पानी की भारी बूँदों से भरे होते हैं।</p></div>
        <h2>5. सीख</h2>
        <div class="note-box note-box-amber"><span class="note-box-title">धन्यवाद प्रकृति!</span><p>बादलों की तरह दूसरों की प्यास बुझाने व मदद करने वाला स्वभाव अपनाएँ—और बारिश के पानी को व्यर्थ न बहने दें!</p></div>
      `,
      extraNotes: [
        {
          title: "सारंगी कक्षा 2 — संपूर्ण व्याकरण व पर्यायवाची संग्रह",
          description: "कक्षा 2 के सभी मुख्य पर्यायवाची, विलोम और वचन नियम।",
          htmlContent: `
            <h2>कक्षा 2 त्वरित व्याकरण</h2>
            <ul>
              <li><strong>पर्यायवाची:</strong> घर=गृह | माँ=जननी | हाथी=गज | चाँद=चंद्रमा | बादल=मेघ | तालाब=सरोवर | पानी=जल</li>
              <li><strong>विलोम:</strong> धूप&harr;छाँव | सोना&harr;जागना | जीत&harr;हार | आज़ाद&harr;कैद | गीला&harr;सूखा | पूरब&harr;पश्चिम</li>
              <li><strong>वचन:</strong> कहानी&rarr;कहानियाँ | बात&rarr;बातें | कपड़ा&rarr;कपड़े | पौधा&rarr;पौधे</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "इनमें से 'बादल' शब्द का पर्यायवाची (समान अर्थ) कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेघ" },
            { id: "b", text: "सूरज" },
            { id: "c", text: "पहाड़" },
            { id: "d", text: "धरती" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मेघ, घन और जलधर बादल के पर्यायवाची शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आसमान में बादल मुख्य रूप से किससे बनते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ऊपर उठी जलवाष्प (पानी के छोटे कणों) से" },
            { id: "b", text: "रुई के गोलों से" },
            { id: "c", text: "कागज के टुकड़ों से" },
            { id: "d", text: "चीनी से" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सूरज की गर्मी से पानी भाप बनकर ऊपर उठता है और ठंडा होकर बादल बनाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "बादलों के बरसने से खेतों और जंगलों में हरियाली आती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बारिश का पानी पेड़-पौधों व फसलों को सींचकर चारों ओर हरियाली लाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बारिश और बादलों से जुड़े सभी सही कथन चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "घने काले बादल बारिश लाते हैं।" },
            { id: "b", text: "बादल आसमान में हवा के साथ चलते हैं।" },
            { id: "c", text: "बारिश से नदियाँ और तालाब भरते हैं।" },
            { id: "d", text: "बादल पत्थर के बने होते हैं।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "घने बादल हवा के साथ चलते हैं और बारिश लाकर नदियों-तालाबों को भरते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सूरज की गर्मी से समुद्र और नदियों का पानी क्या बनकर ऊपर आसमान में उठता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पत्थर" },
            { id: "b", text: "भाप" },
            { id: "c", text: "मिट्टी" },
            { id: "d", text: "कोयला" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सूरज की गर्मी से पानी भाप बनकर ऊपर उठता है और ठंडा होकर छोटे-छोटे पानी के कणों के रूप में बादल बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बादलों के टकराने से होने वाली तेज़ गड़गड़ाहट को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हरियाली" },
            { id: "b", text: "गर्जन" },
            { id: "c", text: "चाँदनी" },
            { id: "d", text: "सिंचाई" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बादलों के टकराने पर आने वाली गड़गड़ाहट की आवाज़ को 'गर्जन' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "किस तरह के बादल पानी की भारी बूँदों से भरे होने के कारण अधिक बारिश लाते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हल्के रुई जैसे छोटे सफेद बादल" },
            { id: "b", text: "घने और गहरे काले/सलेटी बादल" },
            { id: "c", text: "गुलाबी कागज़ के बादल" },
            { id: "d", text: "बिल्कुल खाली आसमान" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घने और गहरे काले/सलेटी बादल पानी की भारी बूँदों से भरे होते हैं, इसलिए वे झमाझम बारिश बरसाते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "बादल धरती पर बारिश लाकर फसलों, पेड़-पौधों और नदियों को फिर से जीवंत कर देते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! बारिश से प्यासी धरती की प्यास बुझती है और चारों ओर हरियाली छा जाती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'बादल' शब्द के सभी सही पर्यायवाची (समान अर्थ) चुनें:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मेघ" },
            { id: "b", text: "घन" },
            { id: "c", text: "जलधर" },
            { id: "d", text: "अग्नि" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "मेघ, घन और जलधर बादल के पर्यायवाची हैं; 'अग्नि' का अर्थ आग होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
