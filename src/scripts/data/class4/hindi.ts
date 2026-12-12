import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS4_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "वीणा (Veena — NCERT Class 4) — कविता, लोककथा, यात्रा-पत्र, विज्ञान व अंतरिक्ष (आदित्य-L1), संतुलित आहार तथा संपूर्ण हिंदी व्याकरण के 13 अध्याय।",
  books: [
    {
      title: "Class 4 Veena Hindi — Complete Vocabulary & Vyakaran Study Guide",
      author: "EduPulse Hindi Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Hindi",
      description:
        "Downloadable PDF companion summarizing all 13 chapters of Class 4 Veena, key grammar rules (Sangya, Sarvanam, Visheshan, Kriya, Kaal, Muhavare, Paryayvachi), and comprehension tips.",
      fileName: "class4-veena-hindi-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Kavita, Prakriti & Kahani (Ch. 1 - 7)",
          lines: [
            "1. Chidiya Ka Geet (Poem): Freedom, curiosity, and a bird's joy in open nature.",
            "2. Bagiche Ka Ghongha (Story): Patience and noticing small wonders in a garden snail.",
            "3. Neem (Poem): Medicinal and cooling benefits of the Neem tree - bark, leaves, nimboli.",
            "4. Hamara Aahar (Essay): Balanced nutrition, pulses, milk, fruits, and avoiding junk food.",
            "5. Aasman Gira (Folk Tale): Critical thinking vs spreading baseless rumours (Chicken Little style).",
            "6. Jaipur Se Patra (Travel Letter): Pink City Jaipur heritage - Hawa Mahal, Amer Fort, Jantar Mantar.",
            "7. Nakali Heere (Story): Wisdom and honest judgment exposing fake gems.",
          ],
        },
        {
          heading: "Part II: Sanskrti, Vigyan & Khel (Ch. 8 - 13)",
          lines: [
            "8. Onam Ke Rang (Essay): Kerala's harvest festival, Pookkalam, Vallam Kali boat race, Mahabali story.",
            "9. Mithaiyon Ka Sammelan (Play/Humour): Sweets debating nutrition vs moderation.",
            "10. Camera (Information): How cameras capture memories, light, lens, and evolution of photography.",
            "11. Kavita Ka Kamal (Story): How poetry and humour win hearts.",
            "12. Shatranj Mein Maat (Wit Story): Chess strategy, intelligence, and presence of mind.",
            "13. Hamara Aditya (Space Essay): India's Aditya-L1 solar mission launched by ISRO to study the Sun.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 4 Hindi — Veena Unit I Exam (अध्याय 1–7)",
      description:
        "चिड़िया का गीत, बगीचे का घोंघा, नीम, हमारा आहार, आसमान गिरा, जयपुर से पत्र और नकली हीरे पर आधारित मूल्यांकन परीक्षा।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "चिड़िया का गीत",
        "बगीचे का घोंघा",
        "नीम",
        "हमारा आहार",
        "आसमान गिरा",
        "जयपुर से पत्र",
        "नकली हीरे",
      ],
    },
    {
      title: "Class 4 Hindi — Veena Unit II Exam (अध्याय 8–13)",
      description:
        "ओणम के रंग, मिठाइयों का सम्मेलन, कैमरा, कविता का कमाल, शतरंज में मात और हमारा आदित्य पर आधारित मूल्यांकन परीक्षा।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "ओणम के रंग",
        "मिठाइयों का सम्मेलन",
        "कैमरा",
        "कविता का कमाल",
        "शतरंज में मात",
        "हमारा आदित्य",
      ],
    },
  ],
  chapters: [
    {
      title: "चिड़िया का गीत",
      description:
        "अध्याय 1 — घोंसले से निकलकर विशाल आकाश और सुंदर संसार को देखने की चिड़िया की जिज्ञासा व आज़ादी का गीत।",
      htmlContent: `
        <h2>1. पाठ का परिचय व भावार्थ</h2>
        <p><strong>‘चिड़िया का गीत’</strong> कविता हमें एक नन्ही चिड़िया के माध्यम से बताती है कि जैसे-जैसे हम बड़े होते हैं, हमारी दुनिया भी छोटी-सी चारदीवारी से आगे बढ़कर विशाल होती जाती है। पहले चिड़िया समझती थी कि उसका छोटा घोंसला ही पूरा संसार है, पर उड़ान भरने पर उसने नीला आसमान, हरे जंगल और दूर-दूर तक फैली धरती देखी!</p>
        <ul>
          <li>नया सीखने की जिज्ञासा और आत्मविश्वास विकसित करना।</li>
          <li><strong>संज्ञा, पर्यायवाची</strong> तथा <strong>भाववाचक शब्द</strong> समझना।</li>
        </ul>

        <h2>2. शब्दार्थ एवं व्याकरण तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ</th>
              <th>पर्यायवाची शब्द</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">घोंसला (नीड़)</span></td>
              <td>पक्षियों के रहने का घर</td>
              <td>नीड़, आशियाना</td>
            </tr>
            <tr>
              <td><span class="note-formula">संसार</span></td>
              <td>दुनिया, विश्व</td>
              <td>जग, जगत, विश्व</td>
            </tr>
            <tr>
              <td><span class="note-formula">आसमान</span></td>
              <td>आकाश</td>
              <td>नभ, गगन, अंबर</td>
            </tr>
            <tr>
              <td><span class="note-formula">शाखा</span></td>
              <td>पेड़ की डाली</td>
              <td>डाली, टहनी</td>
            </tr>
          </tbody>
        </table>

        <h2>3. कविता की मुख्य सीख</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">जिज्ञासा से खुलते हैं ज्ञान के पंख</span>
          <p>जब तक हम छोटे दायरे में बंद रहते हैं, दुनिया छोटी लगती है। बाहर निकलकर पढ़ने, पूछने और अनुभव करने से ही असली संसार की विशालता समझ में आती है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — सोच का बदलाव</span>
          <p><strong>प्रश्न:</strong> शुरुआत में चिड़िया अपने संसार को छोटा क्यों समझती थी?</p>
          <p><strong>उत्तर:</strong> क्योंकि वह अंडे और फिर छोटे घोंसले के भीतर ही रहती थी; उसने बाहर का हरा बाग और नीला आकाश नहीं देखा था।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — पर्यायवाची शब्द</span>
          <p><strong>प्रश्न:</strong> ‘पक्षी’ और ‘आकाश’ के दो-दो पर्यायवाची लिखिए।</p>
          <p><strong>उत्तर:</strong> <strong>पक्षी:</strong> खग, विहग। <strong>आकाश:</strong> नभ, गगन।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — वचन बदलिए</span>
          <p><strong>प्रश्न:</strong> बहुवचन लिखिए: <em>चिड़िया, टहनी, पत्ता</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">चिड़िया &rarr; चिड़ियाँ</span>, <span class="note-formula">टहनी &rarr; टहनियाँ</span>, <span class="note-formula">पत्ता &rarr; पत्ते</span>।</p>
        </div>

        <h2>5. वर्तनी सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">‘चिड़िया’ बनाम ‘चिड़ियाँ’</span>
          <p>एक चिड़िया लिखते समय <em>या</em> पर चंद्रबिंदु नहीं लगता, पर अनेक <strong>चिड़ियाँ</strong> लिखते समय अंतिम <em>याँ</em> पर चंद्रबिंदु (ँ) अवश्य लगता है!</p>
        </div>
      `,
      questions: [
        {
          text: "‘चिड़िया का गीत’ कविता के अंत में चिड़िया क्या अनुभव करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "संसार केवल एक अंडे जितना है" },
            { id: "b", text: "बाहरी संसार बहुत विशाल और सुंदर है" },
            { id: "c", text: "उड़ना बहुत बेकार है" },
            { id: "d", text: "केवल घोंसला ही सब कुछ है" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घोंसले से बाहर उड़ान भरकर चिड़िया जानती है कि धरती और आकाश बहुत विशाल हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘चिड़िया’ का सही बहुवचन रूप क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चिड़िए" },
            { id: "b", text: "चिड़ियाँ" },
            { id: "c", text: "चिड़ियों" },
            { id: "d", text: "चिड़ी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'या' से समाप्त होने वाले स्त्रीलिंग शब्द के अंत में चंद्रबिंदु जोड़कर बहुवचन (चिड़ियाँ) बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘नभ’ और ‘गगन’ दोनों ‘आकाश’ के पर्यायवाची शब्द हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नभ, गगन, अंबर और आसमान सभी आकाश के समानार्थी शब्द हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखित में से ‘संसार’ के सही पर्यायवाची शब्द चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दुनिया" },
            { id: "b", text: "विश्व" },
            { id: "c", text: "जगत" },
            { id: "d", text: "तिनका" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "दुनिया, विश्व और जगत संसार के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘शाखा’ शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पेड़ की डाली" },
            { id: "b", text: "मिट्टी का बर्तन" },
            { id: "c", text: "बहता हुआ झरना" },
            { id: "d", text: "पक्षी का पंख" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शाखा का अर्थ पेड़ की डाली या टहनी होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘टहनी’ और ‘पत्ता’ शब्दों के सही बहुवचन रूप क्रमशः कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "टहनियाँ और पत्ते" },
            { id: "b", text: "टहनीयाँ और पत्ताएँ" },
            { id: "c", text: "टहने और पत्तीयों" },
            { id: "d", text: "टहनिए और पत्त" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "वचन बदलने पर 'टहनी' का बहुवचन 'टहनियाँ' और 'पत्ता' का बहुवचन 'पत्ते' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शुरुआत में चिड़िया अपने संसार को बहुत छोटा क्यों समझती थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि वह अंडे और छोटे घोंसले के भीतर ही रहती थी और उसने बाहर का बाग व आकाश नहीं देखा था" },
            { id: "b", text: "क्योंकि पेड़ के पास कोई नदी नहीं थी" },
            { id: "c", text: "क्योंकि रात में सूरज छिप जाता था" },
            { id: "d", text: "क्योंकि उसके पास घोंसला नहीं था" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "छोटे दायरे (अंडे और घोंसले) में बंद रहने के कारण चिड़िया बाहर के विशाल संसार से अनजान थी।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "एकवचन ‘चिड़िया’ लिखते समय ‘या’ पर चंद्रबिंदु नहीं लगता, पर बहुवचन ‘चिड़ियाँ’ में अंतिम ‘याँ’ पर चंद्रबिंदु (ँ) लगता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! एकवचन 'चिड़िया' बिना चंद्रबिंदु के लिखा जाता है, जबकि बहुवचन 'चिड़ियाँ' में अंतिम 'याँ' पर चंद्रबिंदु लगता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "निम्नलिखित में से ‘पक्षी’ और ‘घोंसला’ से जुड़े सही पर्यायवाची मिलान चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पक्षी — खग" },
            { id: "b", text: "पक्षी — विहग" },
            { id: "c", text: "घोंसला — नीड़ / आशियाना" },
            { id: "d", text: "घोंसला — पत्ता" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "खग और विहग पक्षी के पर्यायवाची हैं तथा नीड़ व आशियाना घोंसले के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "बगीचे का घोंघा",
      description:
        "अध्याय 2 — धीरे-धीरे चलने वाले घोंघे के धैर्य, प्रकृति-निरीक्षण और हर जीव के अनोखे गुण की रोचक कहानी।",
      htmlContent: `
        <h2>1. पाठ का परिचय व कथा-सार</h2>
        <p><strong>‘बगीचे का घोंघा’</strong> हमें एक छोटे-से मुलायम जीव घोंघे (Snail) की दुनिया दिखाता है। घोंघा अपनी पीठ पर अपना घुमावदार कड़ा खोल (शंख जैसा घर) लिए चलता है। भले ही उसकी चाल धीमी हो, पर वह बिना रुके अपने लक्ष्य तक पहुँचता है और वर्षा ऋतु में हरे पत्तों के बीच बड़े आनंद से घूमता है।</p>
        <ul>
          <li>धैर्य, निरंतरता और छोटे जीवों के प्रति संवेदनशीलता सीखना।</li>
          <li><strong>विशेषण</strong> (<em>धीमा, मुलायम, कठोर</em>) और <strong>विलोम शब्द</strong> का अभ्यास।</li>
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
              <td><span class="note-formula">घोंघा</span></td>
              <td>पीठ पर शंख-सा खोल लिए धीमे चलने वाला जीव</td>
              <td>—</td>
            </tr>
            <tr>
              <td><span class="note-formula">कठोर</span></td>
              <td>कड़ा, सख़्त (घोंघे का बाहरी खोल)</td>
              <td>मुलायम / कोमल</td>
            </tr>
            <tr>
              <td><span class="note-formula">धीमा</span></td>
              <td>धीरे-धीरे चलने वाला</td>
              <td>तेज़</td>
            </tr>
            <tr>
              <td><span class="note-formula">सुरक्षा</span></td>
              <td>बचाव, रक्षा</td>
              <td>असुरक्षा / ख़तरा</td>
            </tr>
          </tbody>
        </table>

        <h2>3. प्रकृति का अद्भुत कवच</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">घोंघे का चलता-फिरता घर</span>
          <p>जब भी कोई खतरा महसूस होता है या धूप बहुत तेज़ होती है, घोंघा तुरंत अपना पूरा मुलायम शरीर उस कड़े घुमावदार खोल के भीतर समेट लेता है!</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — घोंघे की विशेषता</span>
          <p><strong>प्रश्न:</strong> घोंघे की पीठ पर बना कठोर खोल किस काम आता है?</p>
          <p><strong>उत्तर:</strong> वह खोल घोंघे का सुरक्षा-कवच और घर है, जो उसे शिकारियों, धूप और सूखे से बचाता है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — विशेषण पहचानिए</span>
          <p><strong>प्रश्न:</strong> वाक्य से दो विशेषण चुनिए: <em>"छोटा घोंघा गीली मिट्टी पर धीमी चाल से चला।"</em></p>
          <p><strong>उत्तर:</strong> <strong>छोटा</strong> (घोंघे की विशेषता), <strong>गीली</strong> (मिट्टी की विशेषता), <strong>धीमी</strong> (चाल की विशेषता)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — जीवन की सीख</span>
          <p><strong>प्रश्न:</strong> धीमे चलने वाले घोंघे से हमें क्या सीख मिलती है?</p>
          <p><strong>उत्तर:</strong> यदि हम बिना रुके धैर्य और लगन से चलते रहें, तो कठिन काम भी अवश्य पूरा होता है।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>बगीचे में घोंघे, केंचुए या तितली दिखाई दें तो उन्हें हाथ से मसलें या परेशान न करें—उन्हें दूर से देखकर प्रकृति के नियम समझें।</p>
        </div>
      `,
      questions: [
        {
          text: "खतरा महसूस होने पर घोंघा अपना शरीर कहाँ छिपा लेता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पेड़ की चोटी पर उड़कर" },
            { id: "b", text: "अपनी पीठ पर बने कठोर खोल के भीतर" },
            { id: "c", text: "गहरे समुद्र में कूदकर" },
            { id: "d", text: "चिड़िया के घोंसले में" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घोंघे का घुमावदार कठोर खोल उसका सुरक्षित घर और कवच है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘कठोर’ शब्द का सही विलोम (उल्टा अर्थ) क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सख़्त" },
            { id: "b", text: "मजबूत" },
            { id: "c", text: "कोमल / मुलायम" },
            { id: "d", text: "ऊँचा" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कठोर का अर्थ सख़्त होता है और इसका विलोम कोमल या मुलायम है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "घोंघा बहुत तेज़ दौड़ने वाला जीव है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घोंघा अपनी धीमी किंतु निरंतर चाल के लिए जाना जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘छोटा घोंघा गीली पत्ती पर बैठा है।’ — इस वाक्य में कौन-कौन से विशेषण शब्द हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "छोटा" },
            { id: "b", text: "गीली" },
            { id: "c", text: "बैठा" },
            { id: "d", text: "पत्ती" },
          ],
          correctAnswers: ["a", "b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'छोटा' (घोंघा) और 'गीली' (पत्ती) विशेषता बताने वाले विशेषण हैं; 'पत्ती' संज्ञा और 'बैठा' क्रिया है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘धीमा’ शब्द का सही विलोम (उल्टा अर्थ) क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तेज़" },
            { id: "b", text: "शांत" },
            { id: "c", text: "मुलायम" },
            { id: "d", text: "छोटा" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'धीमा' का अर्थ धीरे-धीरे है और इसका विलोम 'तेज़' होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘छोटा घोंघा गीली मिट्टी पर धीमी चाल से चला।’ — इस वाक्य में ‘धीमी’ विशेषण किस शब्द की विशेषता बता रहा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चाल की" },
            { id: "b", text: "मिट्टी की" },
            { id: "c", text: "बगीचे की" },
            { id: "d", text: "बारिश की" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "यहाँ 'छोटा' घोंघे की, 'गीली' मिट्टी की और 'धीमी' चाल की विशेषता बताता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "घोंघे की पीठ पर बना कठोर घुमावदार खोल किस प्रकार उसकी रक्षा करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वह उसका सुरक्षा-कवच और घर है जो उसे शिकारियों, धूप और सूखे से बचाता है" },
            { id: "b", text: "वह खोल उसे हवा में तेज़ उड़ने में मदद करता है" },
            { id: "c", text: "वह खोल केवल सजावट के लिए होता है" },
            { id: "d", text: "वह खोल नदी में नाव की तरह चप्पू चलाता है" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "खतरा या तेज़ धूप महसूस होते ही घोंघा अपना मुलायम शरीर कठोर खोल के भीतर समेट लेता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "बगीचे में घोंघे, केंचुए या तितली दिखाई दें तो उन्हें हाथ से मसलना या परेशान करना नहीं चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! छोटे जीवों के प्रति संवेदनशील रहते हुए उन्हें दूर से देखकर प्रकृति को समझना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘बगीचे का घोंघा’ पाठ के आधार पर सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘सुरक्षा’ शब्द का विलोम ‘असुरक्षा / ख़तरा’ होता है" },
            { id: "b", text: "वर्षा ऋतु में घोंघा हरे पत्तों के बीच आनंद से घूमता है" },
            { id: "c", text: "धैर्य और लगन से निरंतर चलने पर कठिन कार्य भी पूरा होता है" },
            { id: "d", text: "घोंघा चील की तरह आसमान में उड़ता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सुरक्षा का विलोम असुरक्षा है, घोंघा बरसात में पत्तों पर घूमता है और हमें धैर्य व निरंतरता सिखाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "नीम",
      description:
        "अध्याय 3 — औषधीय गुणों से भरपूर नीम के पेड़ (दातुन, पत्तियाँ, निंबोली, छाल और छाया) की उपयोगिता बताती कविता।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘नीम’</strong> कविता भारतीय गाँवों और शहरों में मिलने वाले परम उपयोगी <strong>नीम के वृक्ष</strong> का गुणगान करती है। नीम की जड़ से लेकर फुनगी तक हर भाग—पत्तियाँ, दातुन, छाल, निंबोली और ठंडी छाया—मानव स्वास्थ्य और पर्यावरण के लिए वरदान है!</p>
        <ul>
          <li>नीम के पेड़ के औषधीय और दैनिक उपयोग जानना।</li>
          <li><strong>समानार्थी शब्द</strong>, <strong>विलोम</strong> और <strong>अर्थपूर्ण वाक्य</strong> बनाना।</li>
        </ul>

        <h2>2. नीम के विभिन्न अंग व उपयोग तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>नीम का भाग</th>
              <th>गुण / विशेषता</th>
              <th>उपयोग</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">कच्ची टहनी (दातुन)</span></td>
              <td>जीवाणुनाशक व कड़वी</td>
              <td>दाँत और मसूड़े साफ व मजबूत रखने में</td>
            </tr>
            <tr>
              <td><span class="note-formula">हरी पत्तियाँ</span></td>
              <td>चिकित्सा व कीटनाशक गुण</td>
              <td>अनाज व कपड़ों को कीड़ों से बचाने तथा त्वचा रोगों में</td>
            </tr>
            <tr>
              <td><span class="note-formula">निंबोली (फल)</span></td>
              <td>नीम का छोटा पीला/हरा फल</td>
              <td>निंबोली के तेल से साबुन और जैविक खाद बनाना</td>
            </tr>
            <tr>
              <td><span class="note-formula">घनी छाया</span></td>
              <td>शीतल और स्वच्छ हवा</td>
              <td>गर्मी में यात्रियों व पक्षियों को विश्राम देना</td>
            </tr>
          </tbody>
        </table>

        <h2>3. मुख्य संदेश</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">बिना स्वार्थ देने वाला वृक्ष</span>
          <p>कविता कहती है कि नीम न तो डॉक्टर की फीस माँगता है और न ही अधिक पानी या देखभाल—फिर भी हर किसी को स्वस्थ रखने में लगा रहता है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — स्वाद और गुण</span>
          <p><strong>प्रश्न:</strong> नीम की पत्तियाँ स्वाद में कैसी होती हैं और लोग उन्हें अनाज के डिब्बे में क्यों रखते हैं?</p>
          <p><strong>उत्तर:</strong> नीम की पत्तियाँ <strong>कड़वी</strong> होती हैं। इनकी कड़वाहट और प्राकृतिक गुणों के कारण गेहूँ-चावल में घुन या कीड़े नहीं लगते।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — विलोम शब्द</span>
          <p><strong>प्रश्न:</strong> विलोम लिखिए: <em>कड़वा, ठंडा, छाया, रोगी</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">कड़वा &harr; मीठा</span>, <span class="note-formula">ठंडा &harr; गर्म</span>, <span class="note-formula">छाया &harr; धूप</span>, <span class="note-formula">रोगी &harr; स्वस्थ / नीरोगी</span>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — पर्यायवाची शब्द</span>
          <p><strong>प्रश्न:</strong> ‘पेड़’ के तीन पर्यायवाची शब्द लिखिए।</p>
          <p><strong>उत्तर:</strong> <strong>वृक्ष, तरु, पादप</strong> (या विटप)।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>नीम के छोटे फल को <strong>निंबोली</strong> कहते हैं और उसकी टहनी से बनी दाँत साफ करने वाली डंडी को <strong>दातुन</strong> कहते हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "नीम के पेड़ पर लगने वाले छोटे फल को क्या कहा जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "निंबोली" },
            { id: "b", text: "कैरी" },
            { id: "c", text: "जामुन" },
            { id: "d", text: "बौर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नीम के फल को 'निंबोली' कहते हैं, जिससे उपयोगी तेल भी निकाला जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "नीम की पत्तियों को अनाज के भंडार में रखने से कीड़े दूर रहते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नीम की सूखी पत्तियों में प्राकृतिक कीटनाशक गुण होते हैं जो अनाज को सुरक्षित रखते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "नीम के पेड़ के कौन-कौन से भाग हमारे लिए उपयोगी होते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पत्तियाँ" },
            { id: "b", text: "टहनियाँ (दातुन)" },
            { id: "c", text: "निंबोली व छाल" },
            { id: "d", text: "प्लास्टिक के पत्ते" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नीम की पत्तियाँ, दातुन, छाल और निंबोली सभी औषधीय और उपयोगी हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘कड़वा’ शब्द का सही विलोम क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तीखा" },
            { id: "b", text: "मीठा" },
            { id: "c", text: "नमकीन" },
            { id: "d", text: "खारा" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कड़वा का विपरीत स्वाद मीठा होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "नीम की कच्ची टहनी से बनी डंडी, जिससे दाँत और मसूड़े साफ किए जाते हैं, क्या कहलाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दातुन" },
            { id: "b", text: "निंबोली" },
            { id: "c", text: "कलम" },
            { id: "d", text: "बाँसुरी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "नीम की कच्ची टहनी को दातुन कहते हैं जो जीवाणुनाशक गुणों से दाँत मजबूत रखती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘पेड़’ शब्द के सही पर्यायवाची शब्दों का समूह चुनिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वृक्ष, तरु, पादप" },
            { id: "b", text: "नभ, गगन, अंबर" },
            { id: "c", text: "सूर्य, दिनकर, भानु" },
            { id: "d", text: "जल, नीर, वारि" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "वृक्ष, तरु, पादप और विटप 'पेड़' के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘ठंडा’, ‘छाया’ और ‘रोगी’ शब्दों के सही विलोम क्रमशः कौन-से हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गर्म, धूप और स्वस्थ / नीरोगी" },
            { id: "b", text: "मीठा, अंधेरा और बीमार" },
            { id: "c", text: "सख़्त, बादल और कमज़ोर" },
            { id: "d", text: "शीतल, पेड़ और औषधि" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ठंडा ↔ गर्म, छाया ↔ धूप, और रोगी ↔ स्वस्थ / नीरोगी सही विलोम जोड़े हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "नीम के छोटे फल निंबोली के तेल से साबुन और जैविक खाद भी बनाई जाती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! निंबोली के तेल का उपयोग साबुन बनाने और जैविक खाद तैयार करने में होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "नीम के पेड़ की विशेषताओं से जुड़े सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "नीम की दातुन में जीवाणुनाशक गुण होते हैं" },
            { id: "b", text: "गर्मी में नीम की घनी छाया यात्रियों व पक्षियों को विश्राम देती है" },
            { id: "c", text: "नीम बिना किसी स्वार्थ या अधिक देखभाल के सबकी सेवा करता है" },
            { id: "d", text: "नीम की हरी पत्तियाँ स्वाद में गन्ने की तरह मीठी होती हैं" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "नीम जीवाणुनाशक, शीतल छाया देने वाला और निःस्वार्थ वृक्ष है; इसकी पत्तियाँ स्वाद में कड़वी होती हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "हमारा आहार",
      description:
        "अध्याय 4 — संतुलित भोजन (दाल, रोटी, सब्ज़ी, दूध, फल, मोटे अनाज), स्वास्थ्य और जंक फूड से बचाव पर ज्ञानवर्धक पाठ।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘हमारा आहार’</strong> पाठ हमें सिखाता है कि जैसा भोजन हम खाते हैं, वैसा ही हमारा शरीर और मन बनता है! ऊर्जा के लिए रोटी-चावल और बाजरा-रागी, बढ़ने के लिए दाल-दूध-दही और बीमारियों से बचने के लिए ताज़े फल व हरी सब्ज़ियाँ—यही है <strong>संतुलित आहार (Balanced Diet)</strong>।</p>
        <ul>
          <li>संतुलित आहार के तत्व और मोटे अनाजों (श्री अन्न) का महत्व जानना।</li>
          <li><strong>संज्ञा के भेद (व्यक्तिवाचक, जातिवाचक)</strong> तथा <strong>तदभव-विशेषण</strong> समझना।</li>
        </ul>

        <h2>2. भोजन के पोषक समूह तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>भोजन वर्ग</th>
              <th>मुख्य उदाहरण</th>
              <th>शरीर को लाभ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">अनाज व श्री अन्न</span></td>
              <td>गेहूँ, चावल, बाजरा, रागी, ज्वार</td>
              <td>खेलने और पढ़ने की ताकत (ऊर्जा) देते हैं</td>
            </tr>
            <tr>
              <td><span class="note-formula">प्रोटीन वाले आहार</span></td>
              <td>दालें, चना, दूध, दही, पनीर, मूँगफली</td>
              <td>मांसपेशियों और लंबाई के विकास में मदद</td>
            </tr>
            <tr>
              <td><span class="note-formula">रेशेदार फल-सब्ज़ियाँ</span></td>
              <td>पालक, गाजर, टमाटर, आँवला, अमरूद, सेब</td>
              <td>आँखों, दाँतों और रोग-प्रतिरोधक शक्ति के लिए</td>
            </tr>
          </tbody>
        </table>

        <h2>3. खाने की अच्छी आदतें</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">स्वस्थ थाली के नियम</span>
          <p>खाना हमेशा चबा-चबाकर और शांत मन से खाना चाहिए। अधिक तला-भुना बाज़ारू जंक फूड (चिप्स, कोल्ड ड्रिंक, अत्यधिक मिठाई) रोज़ खाने से आलस्य और दंत-रोग बढ़ते हैं।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — संतुलित भोजन क्यों ज़रूरी है?</span>
          <p><strong>प्रश्न:</strong> केवल एक ही तरह की चीज़ (जैसे केवल चावल या केवल मिठाई) खाने से क्या कमी रह जाती है?</p>
          <p><strong>उत्तर:</strong> शरीर को ऊर्जा, प्रोटीन, विटामिन और खनिज सभी चाहिए। एक ही चीज़ खाने से पूरे पोषक तत्व नहीं मिलते और शरीर कमजोर पड़ जाता है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — जातिवाचक बनाम व्यक्तिवाचक संज्ञा</span>
          <p><strong>प्रश्न:</strong> छांटिए: <em>फल, आम, सब्ज़ी, पालक, दूध</em>।</p>
          <p><strong>उत्तर:</strong> <strong>जातिवाचक (पूरी श्रेणी):</strong> फल, सब्ज़ी। <strong>विशेष नाम:</strong> आम, पालक।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — पानी की भूमिका</span>
          <p><strong>प्रश्न:</strong> भोजन पचाने में स्वच्छ पानी की क्या भूमिका है?</p>
          <p><strong>उत्तर:</strong> पानी भोजन को पचाने, शरीर का तापमान ठीक रखने और अपशिष्ट बाहर निकालने में मदद करता है।</p>
        </div>

        <h2>5. सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">खाते समय ध्यान दें</span>
          <p>बिना ढका हुआ सड़क किनारे का खुला भोजन मक्खियों और धूल से गंदा हो सकता है—हमेशा ताज़ा व ढका हुआ भोजन ही खाएँ।</p>
        </div>
      `,
      questions: [
        {
          text: "दालें, दूध, दही और पनीर हमारे शरीर को मुख्य रूप से क्या प्रदान करते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल चीनी" },
            { id: "b", text: "शरीर बढ़ाने वाला प्रोटीन" },
            { id: "c", text: "प्लास्टिक के कण" },
            { id: "d", text: "रंग-बिरंगा धुआँ" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "दाल, दूध, दही और पनीर प्रोटीन के उत्तम स्रोत हैं जो शरीर की वृद्धि करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रोज़ाना अधिक मात्रा में चिप्स और कोल्ड ड्रिंक पीना संतुलित आहार कहलाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "चिप्स और कोल्ड ड्रिंक जंक फूड हैं; संतुलित आहार में रोटी/अनाज, दाल, सब्ज़ियाँ, दूध व फल शामिल होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "स्वस्थ भोजन की अच्छी आदतें चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "खाने से पहले साबुन से हाथ धोना" },
            { id: "b", text: "भोजन को अच्छी तरह चबाकर खाना" },
            { id: "c", text: "मौसमी फल और हरी सब्ज़ियाँ खाना" },
            { id: "d", text: "टीवी देखते हुए जल्दी-जल्दी निगलना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "हाथ धोना, चबाकर खाना और ताज़े फल-सब्ज़ियाँ खाना सेहतमंद आदतें हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से कौन-सा पारंपरिक मोटा अनाज (श्री अन्न) है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बाजरा" },
            { id: "b", text: "नूडल्स" },
            { id: "c", text: "बर्गर" },
            { id: "d", text: "टॉफी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बाजरा, ज्वार और रागी पौष्टिक मोटे अनाज (श्री अन्न) हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "गेहूँ, चावल, बाजरा, रागी और ज्वार जैसे अनाज हमारे शरीर को मुख्य रूप से क्या देते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खेलने और पढ़ने की ताकत (ऊर्जा)" },
            { id: "b", text: "दाँतों में कैविटी" },
            { id: "c", text: "आलस्य और नींद" },
            { id: "d", text: "केवल रंग और खुशबू" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "अनाज और श्री अन्न हमारे शरीर को रोज़मर्रा के कामों और खेलने-पढ़ने की ऊर्जा देते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘फल, आम, सब्ज़ी, पालक’ में से कौन-से दो शब्द पूरी श्रेणी बताने वाली जातिवाचक संज्ञाएँ हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फल और सब्ज़ी" },
            { id: "b", text: "आम और पालक" },
            { id: "c", text: "आम और फल" },
            { id: "d", text: "पालक और सब्ज़ी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'फल' और 'सब्ज़ी' पूरी जाति या श्रेणी को दर्शाते हैं, जबकि 'आम' और 'पालक' विशेष नाम हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भोजन के साथ स्वच्छ पानी पीना हमारे शरीर के लिए क्यों आवश्यक है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पानी भोजन पचाने, शरीर का तापमान ठीक रखने और अपशिष्ट बाहर निकालने में मदद करता है" },
            { id: "b", text: "पानी से अनाज के दाने पेट में कठोर हो जाते हैं" },
            { id: "c", text: "पानी पीने से दूध और दाल की ज़रूरत खत्म हो जाती है" },
            { id: "d", text: "पानी केवल गर्मी में पिया जाता है, सर्दी में नहीं" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "स्वच्छ पानी पाचन क्रिया, तापमान नियंत्रण और शरीर से अपशिष्ट पदार्थ बाहर निकालने में सहायक है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "सड़क किनारे बिना ढका हुआ खुला भोजन मक्खियों और धूल से गंदा हो सकता है, इसलिए हमेशा ताज़ा व ढका हुआ भोजन ही खाना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! खुले भोजन पर धूल और मक्खियाँ बैठने से रोग फैल सकते हैं; हमेशा ढका व स्वच्छ भोजन खाएँ।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आँखों, दाँतों और रोग-प्रतिरोधक शक्ति के लिए लाभदायक रेशेदार फल-सब्ज़ियाँ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पालक और गाजर" },
            { id: "b", text: "आँवला और टमाटर" },
            { id: "c", text: "अमरूद और सेब" },
            { id: "d", text: "तले हुए चिप्स और कोल्ड ड्रिंक" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "पालक, गाजर, आँवला, टमाटर, अमरूद और सेब पौष्टिक रेशेदार फल-सब्ज़ियाँ हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "आसमान गिरा",
      description:
        "अध्याय 5 — बिना सच्चाई जाँचे अफ़वाहों पर विश्वास करने के नुकसान को दिखाती प्रसिद्ध लोककथा।",
      htmlContent: `
        <h2>1. पाठ का परिचय व कथा-सार</h2>
        <p><strong>‘आसमान गिरा’</strong> एक अत्यंत शिक्षाप्रद कहानी है। पेड़ के नीचे सोते हुए एक छोटे खरगोश (या चूज़े) के पास तेज़ आवाज़ के साथ एक बड़ा फल/पत्ता गिरा। बिना ऊपर देखे वह चिल्लाते हुए भागा—<em>"भागो, भागो, आसमान गिरा!"</em> रास्ते में लोमड़ी, हिरन, भालू और हाथी भी बिना कुछ जाँचे उसके पीछे दौड़ पड़े। अंत में समझदार शेर ने घटनास्थल पर ले जाकर सच दिखाया तो सब शर्मिंदा होकर हँस पड़े!</p>
        <ul>
          <li><strong>अफ़वाहों (Rumours)</strong> पर आँख मूँदकर भरोसा न करना और सच की जाँच करना।</li>
          <li><strong>संवाद चिह्न (‘...’, !, ?)</strong> तथा <strong>काल (भूतकाल/वर्तमान काल)</strong> पहचानना।</li>
        </ul>

        <h2>2. शब्दार्थ एवं व्याकरण तालिका</h2>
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
              <td><span class="note-formula">अफ़वाह</span></td>
              <td>बिना प्रमाण की झूठी या आधी बात</td>
              <td>हमें अफ़वाहें नहीं फैलानी चाहिए।</td>
            </tr>
            <tr>
              <td><span class="note-formula">हड़बड़ाहट</span></td>
              <td>जल्दबाज़ी और घबराहट</td>
              <td>हड़बड़ाहट में उसने पीछे मुड़कर नहीं देखा।</td>
            </tr>
            <tr>
              <td><span class="note-formula">तुरंत</span></td>
              <td>उसी क्षण, फौरन</td>
              <td>शेर ने तुरंत सच्चाई की जाँच की।</td>
            </tr>
            <tr>
              <td><span class="note-formula">अचानक</span></td>
              <td>एकदम से, सहसा</td>
              <td>अचानक पेड़ से एक पका फल गिरा।</td>
            </tr>
          </tbody>
        </table>

        <h2>3. जीवन की बड़ी सीख</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सुनो सबकी, पर जाँच ज़रूर करो!</span>
          <p>यदि कोई डरावनी या चौंकाने वाली खबर सुनाए, तो घबराकर आगे फैलाने के बजाय शांत होकर पूछें—<em>"क्या यह सच है? किसने अपनी आँखों से देखा?"</em></p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — असली कारण</span>
          <p><strong>प्रश्न:</strong> सचमुच क्या गिरा था जिसे खरगोश ने 'आसमान' समझ लिया?</p>
          <p><strong>उत्तर:</strong> पेड़ की डाल से एक सूखा पत्ता / बड़ा फल ज़ोर की आवाज़ से ज़मीन पर गिरा था, आसमान नहीं!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — काल पहचानिए</span>
          <p><strong>प्रश्न:</strong> कौन-सा वाक्य <strong>भूतकाल</strong> में है और कौन-सा <strong>भविष्यत् काल</strong> में? (क) सब जानवर पेड़ के नीचे गए। (ख) कल हम सब सच की जाँच करेंगे।</p>
          <p><strong>उत्तर:</strong> (क) <strong>भूतकाल</strong> (बीता समय: गए), (ख) <strong>भविष्यत् काल</strong> (आने वाला समय: करेंगे)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — शेर की समझदारी</span>
          <p><strong>प्रश्न:</strong> कहानी में शेर की कौन-सी बात आपको सबसे अच्छी लगी?</p>
          <p><strong>उत्तर:</strong> शेर बिना घबराए पहले उस जगह गया जहाँ से आवाज़ आई थी और सबको असली सबूत दिखाया।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">मुख्य शिक्षा</span>
          <p>बिना देखे-परखे किसी बात को मान लेना मूर्खता है; सत्य हमेशा जाँच और तर्क से सामने आता है।</p>
        </div>
      `,
      questions: [
        {
          text: "‘आसमान गिरा’ कहानी में वास्तव में पेड़ के नीचे क्या गिरा था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आसमान का एक नीला टुकड़ा" },
            { id: "b", text: "पेड़ से एक फल या सूखा पत्ता" },
            { id: "c", text: "चाँद का तारा" },
            { id: "d", text: "बड़ा-सा हवाई जहाज़" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पेड़ से गिरे पत्ते या फल की आवाज़ सुनकर घबराहट में 'आसमान गिरा' की अफ़वाह फैल गई थी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "किसने सभी जानवरों को घटनास्थल पर ले जाकर सच्चाई का पता लगाया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हाथी ने" },
            { id: "b", text: "शेर ने" },
            { id: "c", text: "हिरन ने" },
            { id: "d", text: "कछुए ने" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शेर ने बिना घबराए जांच की और सच साबित किया कि आसमान नहीं गिरा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "किसी भी अफ़वाह को सुनते ही बिना जाँचे दूसरों को आगे सुना देना समझदारी है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बिना जाँच के अफ़वाह फैलाने से व्यर्थ का डर और भ्रम पैदा होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही काल (Tense) वाले कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'खरगोश तेज़ भागा।' — भूतकाल है।" },
            { id: "b", text: "'मैं सच की जाँच करूँगा।' — भविष्यत् काल है।" },
            { id: "c", text: "'बच्चे पुस्तक पढ़ रहे हैं।' — वर्तमान काल है।" },
            { id: "d", text: "'कल वर्षा हुई थी।' — भविष्यत् काल है।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "(a) भूतकाल, (b) भविष्यत् काल और (c) वर्तमान काल सही हैं; 'कल वर्षा हुई थी' भूतकाल है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘आसमान गिरा’ कहानी में सबसे पहले किसके पास आवाज़ होने पर ‘आसमान गिरा’ की अफ़वाह शुरू हुई?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पेड़ के नीचे सोते हुए छोटे खरगोश (या चूज़े) के पास" },
            { id: "b", text: "गुफा में सोते हुए शेर के पास" },
            { id: "c", text: "तालाब में तैरते कछुए के पास" },
            { id: "d", text: "पहाड़ पर बैठे बाज़ के पास" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "पेड़ के नीचे सोते हुए छोटे खरगोश/चूज़े के पास पत्ता या फल गिरने पर वह बिना देखे भाग पड़ा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हड़बड़ाहट’ शब्द का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जल्दबाज़ी और घबराहट" },
            { id: "b", text: "गहरी नींद" },
            { id: "c", text: "शांत होकर सोचना" },
            { id: "d", text: "खुशी से नाचना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हड़बड़ाहट का अर्थ जल्दबाज़ी और घबराहट में बिना सोचे-समझे काम करना है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘कल हम सब सच की जाँच करेंगे।’ — यह वाक्य किस काल (Tense) का उदाहरण है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भविष्यत् काल" },
            { id: "b", text: "भूतकाल" },
            { id: "c", text: "वर्तमान काल" },
            { id: "d", text: "कोई काल नहीं" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'कल ... करेंगे' आने वाले समय को दर्शाता है, इसलिए यह भविष्यत् काल है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कहानी में शेर बिना घबराए पहले उस जगह गया जहाँ से आवाज़ आई थी और सबको असली सबूत दिखाया।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! शेर ने तर्क और जांच से सबको दिखा दिया कि वास्तव में पेड़ से फल या सूखा पत्ता गिरा था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘आसमान गिरा’ पाठ से मिलने वाली सही बातें चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "किसी भी चौंकाने वाली बात को आगे फैलाने से पहले सच्चाई की जाँच करनी चाहिए" },
            { id: "b", text: "‘तुरंत’ का अर्थ ‘उसी क्षण / फौरन’ और ‘अचानक’ का अर्थ ‘सहसा’ होता है" },
            { id: "c", text: "बिना देखे-परखे दूसरों के पीछे भागने से व्यर्थ का डर और भ्रम फैलता है" },
            { id: "d", text: "अफ़वाह सुनते ही बिना जाँचे सबको डराना बुद्धिमानी है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "सत्य हमेशा जाँच व तर्क से सामने आता है; अफ़वाहें बिना परखे कभी नहीं फैलानी चाहिए।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "जयपुर से पत्र",
      description:
        "अध्याय 6 — राजस्थान की राजधानी ‘गुलाबी नगरी जयपुर’ की सैर (हवामहल, आमेर किला, जंतर-मंतर, लोक कला) का वर्णन करता यात्रा-पत्र।",
      htmlContent: `
        <h2>1. पाठ का परिचय व यात्रा-विवरण</h2>
        <p><strong>‘जयपुर से पत्र’</strong> में एक विद्यार्थी अपनी सहेली/मित्र या परिवार को राजस्थान की खूबसूरत राजधानी <strong>जयपुर</strong> की यात्रा का रोचक अनुभव पत्र द्वारा भेजता है। पुराने शहर की इमारतों का गुलाबी रंग देखकर इसे <strong>‘गुलाबी नगरी’ (Pink City)</strong> कहा जाता है।</p>
        <ul>
          <li>जयपुर के प्रसिद्ध दर्शनीय स्थलों और राजस्थानी संस्कृति से परिचित होना।</li>
          <li><strong>यात्रा-पत्र (यात्रा-वृत्तांत)</strong> की शैली तथा <strong>संज्ञा-विशेषण</strong> शब्दों का अभ्यास।</li>
        </ul>

        <h2>2. जयपुर के प्रमुख दर्शनीय स्थल तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>प्रसिद्ध स्थल</th>
              <th>विशेषता</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">हवामहल</span></td>
              <td>सैकड़ों सुंदर झरोखों (खिड़कियों) वाला प्रसिद्ध पाँच मंजिला महल, जहाँ ठंडी हवा आती है</td>
            </tr>
            <tr>
              <td><span class="note-formula">आमेर किला</span></td>
              <td>पहाड़ी पर बना विशाल किला और शीशमहल</td>
            </tr>
            <tr>
              <td><span class="note-formula">जंतर-मंतर</span></td>
              <td>महाराजा जयसिंह द्वारा निर्मित प्राचीन खगोलीय वेधशाला (सूर्य घड़ी)</td>
            </tr>
            <tr>
              <td><span class="note-formula">बाज़ार व हस्तशिल्प</span></td>
              <td>कठपुतली, बंधेज (टाई-डाई) कपड़े, लाख की चूड़ियाँ और दाल-बाटी-चूरमा</td>
            </tr>
          </tbody>
        </table>

        <h2>3. विरासत का संरक्षण</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">ऐतिहासिक धरोहर की रक्षा हमारा कर्तव्य</span>
          <p>किलों और महलों की दीवारों पर नाम न लिखें, न ही कचरा फैलाएँ। स्वच्छ स्मारक हमारे देश के गौरव हैं!</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — उपनाम और कारण</span>
          <p><strong>प्रश्न:</strong> जयपुर को ‘गुलाबी नगरी’ क्यों कहा जाता है और इसकी स्थापना किसने की?</p>
          <p><strong>उत्तर:</strong> यहाँ की अधिकांश इमारतें व बाज़ार गुलाबी बलुआ पत्थर/रंग से रंगे हैं, इसलिए इसे गुलाबी नगरी कहते हैं। इसकी स्थापना महाराजा सवाई जयसिंह द्वितीय ने की थी।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — शब्द बनाइए (‘ई’ प्रत्यय जोड़कर)</span>
          <p><strong>प्रश्न:</strong> ‘ई’ लगाकर विशेषण बनाइए: <em>गुलाब, राजस्थान, भारत</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">गुलाब &rarr; गुलाबी</span>, <span class="note-formula">राजस्थान &rarr; राजस्थानी</span>, <span class="note-formula">भारत &rarr; भारतीय</span>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — जंतर-मंतर का उपयोग</span>
          <p><strong>प्रश्न:</strong> जंतर-मंतर में क्या कार्य होता था?</p>
          <p><strong>उत्तर:</strong> वहाँ धूप की छाया और बड़े पत्थरों के यंत्रों से समय, ग्रहों और नक्षत्रों की स्थिति मापी जाती थी।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">राज्य और राजधानी</span>
          <p><strong>जयपुर</strong> भारत के <strong>राजस्थान</strong> राज्य की राजधानी है।</p>
        </div>
      `,
      questions: [
        {
          text: "भारत के किस प्रसिद्ध शहर को ‘गुलाबी नगरी’ (Pink City) कहा जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उदयपुर" },
            { id: "b", text: "जयपुर" },
            { id: "c", text: "भोपाल" },
            { id: "d", text: "शिमला" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जयपुर (राजस्थान की राजधानी) को उसकी गुलाबी इमारतों के कारण 'गुलाबी नगरी' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सैकड़ों छोटे झरोखों (खिड़कियों) वाला प्रसिद्ध महल ‘हवामहल’ जयपुर में स्थित है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हवामहल अपनी 953 जालीदार खिड़कियों (झरोखों) और अनूठी वास्तुकला के लिए विश्वप्रसिद्ध है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से कौन-कौन से दर्शनीय स्थल जयपुर से जुड़े हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हवामहल" },
            { id: "b", text: "आमेर किला" },
            { id: "c", text: "जंतर-मंतर" },
            { id: "d", text: "ताजमहल (आगरा)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "हवामहल, आमेर किला और जंतर-मंतर जयपुर में हैं; ताजमहल आगरा में है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘गुलाब’ शब्द में ‘ई’ प्रत्यय जोड़ने पर कौन-सा नया विशेषण शब्द बनता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गुलाबन" },
            { id: "b", text: "गुलाबी" },
            { id: "c", text: "गुलाबिया" },
            { id: "d", text: "गुलाल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गुलाब + ई = गुलाबी (जैसे गुलाबी नगरी)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘गुलाबी नगरी’ जयपुर भारत के किस राज्य की राजधानी है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "राजस्थान" },
            { id: "b", text: "गुजरात" },
            { id: "c", text: "मध्य प्रदेश" },
            { id: "d", text: "उत्तराखंड" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जयपुर भारत के राजस्थान राज्य की राजधानी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "जयपुर में महाराजा जयसिंह द्वारा निर्मित प्राचीन खगोलीय वेधशाला ‘जंतर-मंतर’ में क्या कार्य होता था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धूप की छाया और बड़े पत्थर के यंत्रों से समय, ग्रहों और नक्षत्रों की स्थिति मापी जाती थी" },
            { id: "b", text: "वहाँ केवल नावों की दौड़ आयोजित होती थी" },
            { id: "c", text: "वहाँ लाख की चूड़ियाँ पिघलाई जाती थीं" },
            { id: "d", text: "वहाँ घोंघों का संग्रहालय बनाया गया था" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "जंतर-मंतर एक खगोलीय वेधशाला है जहाँ सूर्य घड़ी व पत्थर के यंत्रों से समय और ग्रह-नक्षत्र नापे जाते थे।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘राजस्थान’ और ‘भारत’ शब्दों में ‘ई’ प्रत्यय जोड़ने पर कौन-से विशेषण शब्द बनते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "राजस्थानी और भारतीय" },
            { id: "b", text: "राजस्थानन और भारतन" },
            { id: "c", text: "राजस्थाला और भारतीया" },
            { id: "d", text: "राजस्थानीय और भारतु" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "राजस्थान + ई = राजस्थानी तथा भारत + ई = भारतीय विशेषण बनते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "ऐतिहासिक किलों और महलों की दीवारों पर नाम लिखना या कचरा फैलाना हमारी विरासत को नुकसान पहुँचाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! ऐतिहासिक स्मारकों को स्वच्छ व सुरक्षित रखना हम सबका कर्तव्य है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "जयपुर के बाज़ारों और हस्तशिल्प से जुड़ी प्रसिद्ध चीज़ें चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कठपुतली और लाख की चूड़ियाँ" },
            { id: "b", text: "बंधेज (टाई-डाई) के कपड़े" },
            { id: "c", text: "दाल-बाटी-चूरमा" },
            { id: "d", text: "बर्फ से बनी इग्लू झोपड़ियाँ" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "जयपुर में कठपुतली, लाख की चूड़ियाँ, बंधेज वस्त्र और दाल-बाटी-चूरमा प्रसिद्ध हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "नकली हीरे",
      description:
        "अध्याय 7 — सच्चे और नकली की परख, ईमानदारी, विवेक और सूझबूझ को दर्शाती रोचक कहानी।",
      htmlContent: `
        <h2>1. पाठ का परिचय व कथा-सार</h2>
        <p><strong>‘नकली हीरे’</strong> कहानी बताती है कि बाहरी चमक-दमक हमेशा सच्ची नहीं होती! जब एक व्यापारी या दरबार में दो समान दिखने वाले हीरों (या रत्नों) में असली और नकली की पहचान करनी होती है, तो साधारण आँखें धोखा खा जाती हैं—पर सच्ची परख, अनुभव और बुद्धि से असली गुण तुरंत सामने आ जाते हैं।</p>
        <ul>
          <li>बाहरी दिखावे के बजाय गुणों और सत्य को परखना सीखना।</li>
          <li><strong>सच्चा-झूठा, असली-नकली</strong> जैसे विलोम और मुहावरे समझना।</li>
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
              <td><span class="note-formula">असली</span></td>
              <td>सच्चा, शुद्ध</td>
              <td>नकली</td>
            </tr>
            <tr>
              <td><span class="note-formula">परख</span></td>
              <td>जाँच, पहचान करने की क्षमता</td>
              <td>—</td>
            </tr>
            <tr>
              <td><span class="note-formula">जौहरी</span></td>
              <td>हीरे-मोती और रत्नों को परखने वाला पारखी</td>
              <td>—</td>
            </tr>
            <tr>
              <td><span class="note-formula">ईमानदार</span></td>
              <td>सच्चा और निष्कपट व्यक्ति</td>
              <td>बेईमान</td>
            </tr>
          </tbody>
        </table>

        <h2>3. मुख्य शिक्षा</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">हर चमकती चीज़ सोना या हीरा नहीं होती</span>
          <p>जैसे नकली काँच का टुकड़ा रोशनी में चमककर भी असली हीरा नहीं बन सकता, वैसे ही दिखावे से बड़ा असली चरित्र और सच्ची मेहनत होती है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — जौहरी कौन होता है?</span>
          <p><strong>प्रश्न:</strong> रत्नों और हीरों की सही पहचान करने वाले व्यक्ति को क्या कहते हैं?</p>
          <p><strong>उत्तर:</strong> उसे <strong>जौहरी</strong> (या पारखी) कहते हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — विलोम शब्द लिखिए</span>
          <p><strong>प्रश्न:</strong> उल्टे अर्थ लिखिए: <em>असली, ईमानदार, सस्ता, सच्चा</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">असली &harr; नकली</span>, <span class="note-formula">ईमानदार &harr; बेईमान</span>, <span class="note-formula">सस्ता &harr; महँगा</span>, <span class="note-formula">सच्चा &harr; झूठा</span>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — लोकोक्ति का अर्थ</span>
          <p><strong>प्रश्न:</strong> <em>"हीरे की परख जौहरी ही जानता है"</em> का क्या अर्थ है?</p>
          <p><strong>उत्तर:</strong> किसी भी विषय या व्यक्ति के असली गुणों की सही पहचान उस विषय के अनुभवी और ज्ञानी व्यक्ति ही कर पाते हैं।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">वर्तनी पर ध्यान दें</span>
          <p><strong>ईमानदार</strong> (बड़ी ई) और <strong>हीरा</strong> (बड़ी ई) शब्दों को शुद्ध लिखें।</p>
        </div>
      `,
      questions: [
        {
          text: "हीरे-मोती और रत्नों की पहचान करने वाले विशेषज्ञ को हिंदी में क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कुम्हार" },
            { id: "b", text: "जौहरी" },
            { id: "c", text: "माली" },
            { id: "d", text: "बढ़ई" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रत्नों और आभूषणों को परखने वाले को जौहरी कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘ईमानदार’ शब्द का सही विलोम शब्द क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नेक" },
            { id: "b", text: "बेईमान" },
            { id: "c", text: "चतुर" },
            { id: "d", text: "सरल" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'बे-' उपसर्ग जुड़कर ईमानदार का विलोम 'बेईमान' बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हर चमकने वाली चीज़ हमेशा असली हीरा या सोना ही होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बाहरी चमक धोखा दे सकती है; असली गुण की पहचान विवेक और परख से होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही विलोम (उल्टे अर्थ वाले) जोड़े चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "असली – नकली" },
            { id: "b", text: "सस्ता – महँगा" },
            { id: "c", text: "सच्चा – झूठा" },
            { id: "d", text: "हीरा – रत्न" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "असली-नकली, सस्ता-महँगा और सच्चा-झूठा विलोम हैं; हीरा एक प्रकार का रत्न है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘असली’ और ‘सच्चा’ शब्दों के सही विलोम शब्द क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नकली और झूठा" },
            { id: "b", text: "शुद्ध और सरल" },
            { id: "c", text: "कीमती और चमकीला" },
            { id: "d", text: "सुंदर और पुराना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असली का विलोम नकली तथा सच्चा का विलोम झूठा होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘परख’ शब्द का सही अर्थ क्या होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जाँच या सही पहचान करने की क्षमता" },
            { id: "b", text: "ज़ोर से हँसना" },
            { id: "c", text: "लंबी यात्रा करना" },
            { id: "d", text: "नया घर बनाना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "परख का अर्थ किसी वस्तु या व्यक्ति के गुणों की सही जाँच और पहचान है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘हीरे की परख जौहरी ही जानता है’ — इस लोकोक्ति का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "किसी विषय या वस्तु के असली गुणों की सही पहचान उस विषय के अनुभवी और ज्ञानी व्यक्ति ही कर पाते हैं" },
            { id: "b", text: "हीरा केवल रात में दिखाई देता है" },
            { id: "c", text: "काँच के टुकड़े भी हीरे की कीमत पर बिकते हैं" },
            { id: "d", text: "किसी भी काम में अनुभव की आवश्यकता नहीं होती" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "असली गुणों की पहचान पारखी, अनुभवी और समझदार व्यक्ति ही कर पाता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "बाहरी दिखावे और चमक-दमक की तुलना में असली चरित्र और सच्ची मेहनत अधिक महत्वपूर्ण होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! जैसे काँच चमककर भी असली हीरा नहीं बन सकता, वैसे ही दिखावे से बड़ा सच्चा चरित्र होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘नकली हीरे’ पाठ की वर्तनी और व्याकरण से जुड़े सही विकल्प चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘ईमानदार’ शब्द में बड़ी ‘ई’ से शुरुआत होती है" },
            { id: "b", text: "‘हीरा’ शब्द में बड़ी ‘ई’ की मात्रा लगती है" },
            { id: "c", text: "‘सस्ता’ का विलोम शब्द ‘महँगा’ होता है" },
            { id: "d", text: "‘बेईमान’ और ‘सच्चा’ एक-दूसरे के समानार्थी हैं" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "ईमानदार व हीरा की शुद्ध वर्तनी बड़ी 'ई' से होती है और सस्ता का विलोम महँगा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "ओणम के रंग",
      description:
        "अध्याय 8 — केरल के प्रमुख फसल पर्व ‘ओणम’ की परंपराएँ (पूक्कलम, वल्लम कली नौका दौड़, ओणम सद्य और राजा महाबली)।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘ओणम के रंग’</strong> हमें दक्षिण भारत के हरे-भरे राज्य <strong>केरल</strong> की संस्कृति से जोड़ता है। चिंगम मास (अगस्त-सितंबर) में फसल कटने की खुशी और दयालु राजा <strong>महाबली</strong> के स्वागत में दस दिनों तक <strong>ओणम</strong> बड़े उत्साह से मनाया जाता है!</p>
        <ul>
          <li>ओणम के मुख्य आकर्षण—<strong>पूक्कलम, वल्लम कली, ओणम सद्य</strong>—को जानना।</li>
          <li>भारत के विविध राज्यों के पर्वों का सम्मान करना।</li>
        </ul>

        <h2>2. ओणम के रंग: सांस्कृतिक तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>परंपरा</th>
              <th>अर्थ / विवरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">पूक्कलम (Pookkalam)</span></td>
              <td>ताज़े रंग-बिरंगे फूलों से आँगन में बनाई जाने वाली सुंदर रंगोली</td>
            </tr>
            <tr>
              <td><span class="note-formula">वल्लम कली (नौका दौड़)</span></td>
              <td>बड़ी सर्प जैसी नावों में सैकड़ों नाविकों की तालमेल भरी दौड़</td>
            </tr>
            <tr>
              <td><span class="note-formula">ओणम सद्य</span></td>
              <td>केले के पत्ते पर परोसा जाने वाला पारंपरिक स्वादिष्ट भोज (पायसम सहित)</td>
            </tr>
            <tr>
              <td><span class="note-formula">राजा महाबली</span></td>
              <td>लोकप्रिय प्रजा-वत्सल राजा जिनके स्वागत में घरों को सजाया जाता है</td>
            </tr>
          </tbody>
        </table>

        <h2>3. एकता और समरसता</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सौहार्द का त्योहार</span>
          <p>ओणम पर सब लोग नए वस्त्र (कसावु) पहनते हैं, झूलों का आनंद लेते हैं, गीत गाते हैं और बिना किसी भेदभाव के साथ मिलकर उत्सव मनाते हैं।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — नौका दौड़ का संदेश</span>
          <p><strong>प्रश्न:</strong> वल्लम कली (नौका दौड़) में सभी नाविक एक ही लय में चप्पू क्यों चलाते हैं?</p>
          <p><strong>उत्तर:</strong> यदि सभी नाविक एक साथ और एक ही ताल में चप्पू न चलाएँ, तो लंबी नाव तेज़ और सीधी नहीं दौड़ सकेगी। यह टीमवर्क सिखाता है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — शब्द बनाइए</span>
          <p><strong>प्रश्न:</strong> अर्थ लिखिए: <em>पूक्कलम</em> और <em>सद्य</em>।</p>
          <p><strong>उत्तर:</strong> मलयालम में ‘पू’ का अर्थ <strong>फूल</strong> और ‘कलम’ का अर्थ <strong>आकृति/रंगोली</strong> है। ‘सद्य’ का अर्थ केले के पत्ते पर परोसा <strong>पर्व भोज</strong> है।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — पर्यावरण के अनुकूल उत्सव</span>
          <p><strong>प्रश्न:</strong> केले के पत्ते पर भोजन करने का क्या लाभ है?</p>
          <p><strong>उत्तर:</strong> केला का पत्ता प्राकृतिक और बायोडिग्रेडेबल होता है; इससे प्लास्टिक कचरा नहीं फैलता।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p>ओणम <strong>केरल</strong> का पर्व है (जबकि पोंगल तमिलनाडु और बिहू असम का पर्व है)।</p>
        </div>
      `,
      questions: [
        {
          text: "ओणम मुख्य रूप से भारत के किस राज्य का प्रसिद्ध त्योहार है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पंजाब" },
            { id: "b", text: "केरल" },
            { id: "c", text: "असम" },
            { id: "d", text: "बिहार" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ओणम केरल का प्रमुख फसल और सांस्कृतिक उत्सव है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ओणम में ताज़े फूलों से बनाई जाने वाली सुंदर रंगोली को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पूक्कलम" },
            { id: "b", text: "गरबा" },
            { id: "c", text: "दांडिया" },
            { id: "d", text: "पतंग" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "फूलों की इस खूबसूरत रंगोली को मलयालम में 'पूक्कलम' कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ओणम के दिन पारंपरिक भोज (ओणम सद्य) केले के हरे पत्ते पर परोसा जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ओणम सद्य केले के पत्ते पर अनेक व्यंजनों और मीठी पायसम के साथ परोसा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ओणम उत्सव से जुड़ी सही बातें चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "राजा महाबली के स्वागत की परंपरा" },
            { id: "b", text: "वल्लम कली (सर्प नौका दौड़)" },
            { id: "c", text: "फूलों की रंगोली (पूक्कलम)" },
            { id: "d", text: "बर्फ के स्नोमैन बनाना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "राजा महाबली, वल्लम कली और पूक्कलम ओणम के अभिन्न अंग हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ओणम पर्व किस दयालु और प्रजा-वत्सल राजा के स्वागत में मनाया जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "राजा महाबली" },
            { id: "b", text: "महाराजा जयसिंह" },
            { id: "c", text: "सम्राट अशोक" },
            { id: "d", text: "राजा पोरस" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "केरल में मान्यता है कि ओणम पर दयालु राजा महाबली अपनी प्रजा से मिलने आते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "वल्लम कली (नौका दौड़) में सभी नाविक एक ही लय में चप्पू क्यों चलाते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ताकि लंबी सर्प-नौका तेज़ और सीधी दौड़ सके — यह तालमेल और टीमवर्क सिखाता है" },
            { id: "b", text: "ताकि नाव पानी के बीच में रुक जाए" },
            { id: "c", text: "ताकि फूलों की रंगोली पानी में बह जाए" },
            { id: "d", text: "ताकि नाविक अलग-अलग दिशा में घूम जाएँ" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सैकड़ों नाविकों के एक लय में चप्पू चलाने से ही विशाल नौका तेज़ी और संतुलन से आगे बढ़ती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "मलयालम शब्द ‘पूक्कलम’ में ‘पू’ और ‘कलम’ का क्या अर्थ होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "‘पू’ का अर्थ फूल और ‘कलम’ का अर्थ आकृति / रंगोली" },
            { id: "b", text: "‘पू’ का अर्थ नाव और ‘कलम’ का अर्थ पानी" },
            { id: "c", text: "‘पू’ का अर्थ लेखनी और ‘कलम’ का अर्थ कागज़" },
            { id: "d", text: "‘पू’ का अर्थ राजा और ‘कलम’ का अर्थ महल" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "मलयालम में 'पू' मतलब फूल और 'कलम' मतलब आकृति/रंगोली होता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "केले के पत्ते पर भोजन करने से प्लास्टिक का कचरा नहीं फैलता क्योंकि केले का पत्ता प्राकृतिक और बायोडिग्रेडेबल होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! केले का पत्ता पर्यावरण के अनुकूल और पूरी तरह प्राकृतिक होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भारत के राज्यों और उनके प्रमुख फसल पर्वों के सही जोड़े चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "ओणम — केरल" },
            { id: "b", text: "पोंगल — तमिलनाडु" },
            { id: "c", text: "बिहू — असम" },
            { id: "d", text: "ओणम — राजस्थान" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "ओणम केरल का, पोंगल तमिलनाडु का और बिहू असम का प्रसिद्ध पर्व है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "मिठाइयों का सम्मेलन",
      description:
        "अध्याय 9 — हास्य व नाट्य शैली में भारतीय मिठाइयों (लड्डू, जलेबी, बर्फी, गुलाबजामुन, पेड़ा) की रोचक बैठक व संयम का संदेश।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘मिठाइयों का सम्मेलन’</strong> एक बेहद गुदगुदाने वाला संवाद/एकांकी पाठ है! कल्पना कीजिए कि हलवाई की दुकान बंद होने पर <strong>लड्डू, जलेबी, रसगुल्ला, गुलाबजामुन, पेड़ा और बर्फी</strong> आपस में सम्मेलन करके बहस करने लगें कि उन सबमें सर्वश्रेष्ठ कौन है! अंत में सब समझते हैं कि हर मिठाई अपने स्वाद व अवसर पर खास है, पर बच्चों को मिठाई <strong>सीमित मात्रा</strong> में ही खानी चाहिए।</p>
        <ul>
          <li>संवाद लेखन (Dialogue) और <strong>विराम चिह्न (उद्धरण ‘...’, प्रश्न ?, विस्मय !)</strong> समझना।</li>
          <li>ज्यादा मीठा खाने से दाँतों व सेहत पर पड़ने वाले असर को जानना।</li>
        </ul>

        <h2>2. सम्मेलन के पात्र व व्याकरण तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>मिठाई</th>
              <th>विशेषता / स्वाद</th>
              <th>बनाने की मुख्य सामग्री</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">लड्डू</span></td>
              <td>गोल, दानेदार, त्योहारों की शान</td>
              <td>बेसन / मोतीचूर बूंदी, घी, चीनी/गुड़</td>
            </tr>
            <tr>
              <td><span class="note-formula">जलेबी</span></td>
              <td>रसीली, कुरकुरी, गोल घुमावदार</td>
              <td>मैदा, चाशनी, घी/तेल</td>
            </tr>
            <tr>
              <td><span class="note-formula">रसगुल्ला / बर्फी</span></td>
              <td>मुलायम, दूध से बनी मिठाई</td>
              <td>छेना / खोया (मावा) और चीनी</td>
            </tr>
          </tbody>
        </table>

        <h2>3. मीठे के साथ संतुलन ज़रूरी!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मिठाई का आनंद — पर कुल्ला व ब्रश न भूलें</span>
          <p>त्योहारों पर थोड़ी मिठाई खाने के बाद पानी से अच्छी तरह कुल्ला करना और रात को ब्रश करना दाँतों को कीड़ों (कैविटी) से बचाता है। गुड़, खजूर और ताज़े फल भी प्राकृतिक मिठास देते हैं!</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — घमंड छोड़ने की सीख</span>
          <p><strong>प्रश्न:</strong> सम्मेलन में मिठाइयों को अंत में क्या समझ आया?</p>
          <p><strong>उत्तर:</strong> किसी एक को श्रेष्ठ मानने के बजाय सभी मिठाइयाँ मिलकर त्योहारों में खुशियाँ बाँटती हैं—और संयम से खाने पर ही वे अच्छी लगती हैं।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — एकवचन से बहुवचन</span>
          <p><strong>प्रश्न:</strong> बहुवचन बनाइए: <em>मिठाई, जलेबी, लड्डू, सम्मेलन</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">मिठाई &rarr; मिठाइयाँ</span>, <span class="note-formula">जलेबी &rarr; जलेबियाँ</span>, <span class="note-formula">लड्डू &rarr; लड्डू (अनेक लड्डू)</span>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — संज्ञा से विशेषण</span>
          <p><strong>प्रश्न:</strong> <em>‘रस’</em> और <em>‘मीठा’</em> से भाव/विशेषण बनाइए।</p>
          <p><strong>उत्तर:</strong> रस &rarr; <strong>रसीला / रसीली</strong>; मीठा &rarr; <strong>मिठास / मिठाई</strong>।</p>
        </div>

        <h2>5. वर्तनी सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">‘मिठाई’ से ‘मिठाइयाँ’</span>
          <p>ध्यान दें—‘मिठाई’ में बड़ी <strong>ई</strong> है, पर बहुवचन <strong>मिठाइयाँ</strong> लिखते समय वह छोटी <strong>इ</strong> बन जाती है!</p>
        </div>
      `,
      questions: [
        {
          text: "‘मिठाई’ शब्द का शुद्ध बहुवचन रूप क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मिठाईयाँ" },
            { id: "b", text: "मिठाइयाँ" },
            { id: "c", text: "मिठाएँ" },
            { id: "d", text: "मिठासे" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बहुवचन बनाने पर 'ई' छोटा होकर 'इ' में बदल जाता है: मिठाइयाँ।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘सम्मेलन’ शब्द का क्या अर्थ होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अकेले बैठकर रोना" },
            { id: "b", text: "कई लोगों या पात्रों की बैठक / सभा" },
            { id: "c", text: "खेल का मैदान" },
            { id: "d", text: "बाज़ार की बंद दुकान" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सम्मेलन का अर्थ किसी विषय पर चर्चा के लिए एकत्रित सभा या बैठक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हर समय केवल बहुत ज्यादा मिठाइयाँ खाने से दाँतों को नुकसान हो सकता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "अत्यधिक शक्कर से दाँतों में कैविटी हो सकती है; मिठाई सीमित मात्रा में खानी चाहिए और बाद में कुल्ला व ब्रश करना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से कौन-कौन से शब्द मिठाई की विशेषता (विशेषण) बताते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रसीली" },
            { id: "b", text: "कुरकुरी" },
            { id: "c", text: "मीठी" },
            { id: "d", text: "खायी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "रसीली, कुरकुरी और मीठी गुण बताने वाले विशेषण हैं; 'खायी' क्रिया शब्द है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रसगुल्ला और बर्फी मुख्य रूप से किस सामग्री से बनाए जाते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दूध से बने छेना या खोया (मावा) और चीनी से" },
            { id: "b", text: "केवल बेसन और नमक से" },
            { id: "c", text: "गेहूँ के भूसे और मिर्च से" },
            { id: "d", text: "सिर्फ़ बर्फ और पानी से" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रसगुल्ला छेना से और बर्फी खोया (मावा) व चीनी से तैयार की जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘जलेबी’ शब्द का शुद्ध बहुवचन रूप क्या होगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जलेबियाँ" },
            { id: "b", text: "जलेबीयाँ" },
            { id: "c", text: "जलेबों" },
            { id: "d", text: "जलेबे" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "बहुवचन बनाने पर 'ई' की मात्रा छोटी 'इ' में बदलती है और अंत में 'याँ' जुड़ता है: जलेबियाँ।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘रस’ और ‘मीठा’ शब्दों से बनने वाले सही विशेषण व भाववाचक शब्द चुनिए:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रस -> रसीला / रसीली; मीठा -> मिठास / मिठाई" },
            { id: "b", text: "रस -> रसना; मीठा -> कड़वाहट" },
            { id: "c", text: "रस -> सूखा; मीठा -> तीखा" },
            { id: "d", text: "रस -> बेसन; मीठा -> सम्मेलन" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रस से 'रसीला/रसीली' विशेषण तथा मीठा से 'मिठास/मिठाई' शब्द बनते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "मिठाई खाने के बाद पानी से अच्छी तरह कुल्ला करने और रात को ब्रश करने से दाँतों को कैविटी से बचाया जा सकता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! मीठा सीमित मात्रा में खाकर कुल्ला व ब्रश करना दाँतों को स्वस्थ रखता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘मिठाइयों का सम्मेलन’ पाठ से जुड़े सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "संवाद लेखन में उद्धरण चिह्न (‘...’), प्रश्न चिह्न (?) और विस्मय चिह्न (!) का उपयोग होता है" },
            { id: "b", text: "अंत में सभी मिठाइयाँ घमंड छोड़कर मिल-जुलकर खुशियाँ बाँटने की सीख समझती हैं" },
            { id: "c", text: "गुड़, खजूर और ताज़े फल भी प्राकृतिक मिठास प्रदान करते हैं" },
            { id: "d", text: "‘मिठाई’ से बहुवचन बनाते समय बड़ी ‘ई’ हमेशा वैसी ही रहती है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "विराम चिह्नों का प्रयोग, घमंड त्यागने की सीख और प्राकृतिक मिठास के स्रोत सही हैं; बहुवचन 'मिठाइयाँ' में छोटी 'इ' होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "कैमरा",
      description:
        "अध्याय 10 — कैमरे के आविष्कार, प्रकाश व लेंस की भूमिका और पुराने बड़े कैमरों से आधुनिक डिजिटल कैमरे तक की रोचक यात्रा।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘कैमरा’</strong> एक रोचक ज्ञानवर्धक पाठ है जो हमें बताता है कि यादगार पलों को तस्वीर में कैद करने वाला कैमरा कैसे काम करता है! पुराने समय में बड़े-बड़े लकड़ी के बक्से जैसे कैमरों से लेकर फिल्म-रोल वाले कैमरों और आज के छोटे डिजिटल/मोबाइल कैमरों तक विज्ञान ने कितनी लंबी छलाँग लगाई है।</p>
        <ul>
          <li>कैमरे के मुख्य भागों—<strong>लेंस (Lens), शटर, प्रकाश</strong>—का कार्य समझना।</li>
          <li>हिंदी में तकनीकी व आगत शब्द (जैसे <em>फ़ोटो, लेंस, कैमरा, एल्बम</em>) का सही प्रयोग सीखना।</li>
        </ul>

        <h2>2. कैमरा शब्दावली तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ / कार्य</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">लेंस (Lens)</span></td>
              <td>पारदर्शी काँच जो बाहर के दृश्य का प्रकाश भीतर केंद्रित करता है</td>
            </tr>
            <tr>
              <td><span class="note-formula">तस्वीर / छायाचित्र</span></td>
              <td>कैमरे द्वारा खींची गई छवि (Photo)</td>
            </tr>
            <tr>
              <td><span class="note-formula">फ़्लैश (Flash)</span></td>
              <td>अँधेरे में तस्वीर साफ लेने के लिए चमकने वाला क्षणिक प्रकाश</td>
            </tr>
            <tr>
              <td><span class="note-formula">एल्बम</span></td>
              <td>यादगार तस्वीरों को सँजोकर रखने की पुस्तिका</td>
            </tr>
          </tbody>
        </table>

        <h2>3. कैमरा और हमारी आँख में समानता!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रकृति का पहला कैमरा</span>
          <p>हमारी <strong>आँख</strong> भी बिल्कुल एक कैमरे की तरह काम करती है! आँख में भी एक लेंस होता है जो प्रकाश की मदद से सामने की चीज़ों की तस्वीर बनाता है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — प्रकाश क्यों ज़रूरी है?</span>
          <p><strong>प्रश्न:</strong> बिल्कुल घुप अँधेरे में बिना फ़्लैश के साफ फ़ोटो क्यों नहीं आ पाती?</p>
          <p><strong>उत्तर:</strong> कैमरे में तस्वीर बनने के लिए वस्तु पर <strong>प्रकाश (रोशनी)</strong> पड़ना ज़रूरी है; उसी प्रकाश को लेंस अंदर ग्रहण करता है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — पुराने और नए कैमरे में अंतर</span>
          <p><strong>प्रश्न:</strong> पुराने फिल्म-रोल कैमरे और आज के डिजिटल कैमरे में एक बड़ा अंतर बताइए।</p>
          <p><strong>उत्तर:</strong> पुराने कैमरे में रील धुलवाकर प्रिंट आने पर ही फ़ोटो दिखती थी, जबकि आज के डिजिटल कैमरे में फ़ोटो <strong>तुरंत स्क्रीन पर</strong> दिख जाती है और हज़ारों तस्वीरें मेमोरी में रह सकती हैं।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — पर्यायवाची शब्द</span>
          <p><strong>प्रश्न:</strong> ‘प्रकाश’ और ‘तस्वीर’ के एक-एक समानार्थी शब्द लिखिए।</p>
          <p><strong>उत्तर:</strong> प्रकाश = <strong>रोशनी / उजाला</strong>; तस्वीर = <strong>चित्र / छायाचित्र</strong>।</p>
        </div>

        <h2>5. सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">कैमरा शिष्टाचार</span>
          <p>किसी भी व्यक्ति की तस्वीर खींचने से पहले हमेशा उसकी अनुमति लेना और संग्रहालयों में ‘नो फ़ोटोग्राफ़ी’ नियम का पालन करना अच्छा शिष्टाचार है।</p>
        </div>
      `,
      questions: [
        {
          text: "कैमरे में तस्वीर बनने के लिए सबसे ज़रूरी तत्व क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तेज़ हवा" },
            { id: "b", text: "प्रकाश (रोशनी)" },
            { id: "c", text: "बर्फ" },
            { id: "d", text: "कोयला" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "लेंस वस्तु से आने वाले प्रकाश को अंदर केंद्रित करके तस्वीर बनाता है; बिना प्रकाश फ़ोटो नहीं बन सकती।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हमारे शरीर का कौन-सा अंग बिल्कुल एक प्राकृतिक कैमरे की तरह काम करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आँख" },
            { id: "b", text: "दाँत" },
            { id: "c", text: "नाखून" },
            { id: "d", text: "घुटने" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "हमारी आँख में भी प्राकृतिक लेंस होता है जो प्रकाश से चित्र बनाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आज के डिजिटल कैमरे में खींची गई तस्वीर देखने के लिए कई दिनों तक रील धुलवाने का इंतज़ार करना पड़ता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "रील धुलवाने का इंतज़ार पुराने फिल्म कैमरों में होता था; डिजिटल कैमरे में तस्वीर तुरंत स्क्रीन पर दिख जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कैमरे के बारे में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "लेंस प्रकाश को भीतर केंद्रित करता है।" },
            { id: "b", text: "कम रोशनी में फ़्लैश प्रकाश देने में मदद करता है।" },
            { id: "c", text: "तस्वीर को हिंदी में छायाचित्र भी कहते हैं।" },
            { id: "d", text: "कैमरा बिना लेंस और रोशनी के काम करता है।" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लेंस, प्रकाश/फ़्लैश कैमरे के मूल भाग हैं और तस्वीर को छायाचित्र भी कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कैमरे का कौन-सा पारदर्शी काँच वाला भाग बाहर के दृश्य का प्रकाश भीतर केंद्रित करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लेंस (Lens)" },
            { id: "b", text: "एल्बम" },
            { id: "c", text: "फीता" },
            { id: "d", text: "बटन" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "लेंस बाहर से आने वाले प्रकाश को कैमरे के भीतर केंद्रित कर तस्वीर बनाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "यादगार तस्वीरों को सँजोकर रखने वाली पुस्तिका को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एल्बम" },
            { id: "b", text: "शटर" },
            { id: "c", text: "लेंस" },
            { id: "d", text: "दर्पण" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "तस्वीरों को संभालकर रखने की पुस्तिका को एल्बम कहा जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कम रोशनी या अँधेरे में तस्वीर साफ लेने के लिए कैमरे का कौन-सा हिस्सा क्षणिक प्रकाश चमकाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "फ़्लैश (Flash)" },
            { id: "b", text: "बैटरी कवर" },
            { id: "c", text: "हैंडल" },
            { id: "d", text: "मेमोरी पट्टी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "फ़्लैश अँधेरे में तुरंत क्षणिक प्रकाश देता है जिससे साफ फ़ोटो खिंच सके।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "किसी भी व्यक्ति की तस्वीर खींचने से पहले उसकी अनुमति लेना और संग्रहालयों में ‘नो फ़ोटोग्राफ़ी’ नियम का पालन करना अच्छा शिष्टाचार है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! कैमरा शिष्टाचार में निजता का सम्मान और नियमों का पालन बेहद ज़रूरी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘कैमरा’ पाठ के आधार पर सही पर्यायवाची और तथ्य चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "‘प्रकाश’ के समानार्थी शब्द ‘रोशनी’ और ‘उजाला’ हैं" },
            { id: "b", text: "‘तस्वीर’ के समानार्थी शब्द ‘चित्र’ और ‘छायाचित्र’ हैं" },
            { id: "c", text: "आज के डिजिटल कैमरे में फ़ोटो तुरंत स्क्रीन पर दिख जाती है" },
            { id: "d", text: "पुराने फिल्म-रोल कैमरे में रील धुलवाए बिना ही फ़ोटो डिजिटल स्क्रीन पर दिख जाती थी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "प्रकाश व तस्वीर के पर्यायवाची तथा डिजिटल कैमरे की तुरंत स्क्रीन सुविधा सही कथन हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "कविता का कमाल",
      description:
        "अध्याय 11 — शब्दों की लय, तुकबंदी और कविता की शक्ति से मन को आनंदित व प्रेरित करने वाली रोचक कहानी।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘कविता का कमाल’</strong> बताता है कि सुंदर शब्दों और लय में पिरोई गई कविता किसी रूखे या कठिन संदेश को भी मधुर, यादगार और असरदार बना देती है! तुकबंदी और कल्पना से बच्चे स्वयं छोटी-छोटी प्यारी कविताएँ गढ़ सकते हैं।</p>
        <ul>
          <li>यह समझना कि गद्य (सामान्य वाक्य) और पद्य (कविता) में क्या अंतर है।</li>
          <li><strong>तुकांत शब्द (Rhyming Words)</strong> मिलाकर खुद की दो-चार पंक्तियाँ बनाना सीखना।</li>
        </ul>

        <h2>2. गद्य बनाम कविता तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>बिंदु</th>
              <th>गद्य (कहानी / निबंध)</th>
              <th>पद्य (कविता)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">बनावट</span></td>
              <td>सामान्य वाक्यों और अनुच्छेदों में लिखा जाता है</td>
              <td>छंद, लय, ताल और पंक्तियों में सजाया जाता है</td>
            </tr>
            <tr>
              <td><span class="note-formula">असर</span></td>
              <td>विस्तार से जानकारी व घटनाएँ बताता है</td>
              <td>कम शब्दों में गहरी भावना जगाता है और जल्दी याद होता है</td>
            </tr>
            <tr>
              <td><span class="note-formula">कवि / कवयित्री</span></td>
              <td>लिखने वाला: लेखक / लेखिका</td>
              <td>लिखने वाला: <strong>कवि</strong> (पुरुष) / <strong>कवयित्री</strong> (स्त्री)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अपनी कविता कैसे बनाएँ?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कविता बुनने के 3 आसान कदम</span>
          <p>1. कोई प्यारा विषय चुनें (जैसे बारिश, तितली, पतंग)।<br/>
          2. उससे जुड़े तुकांत शब्द सोचें (<span class="note-formula">आई &ndash; लाई</span>, <span class="note-formula">उड़ती &ndash; जुड़ती</span>)।<br/>
          3. छोटी लयदार पंक्तियों में पिरो दें!</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — लिंग परिवर्तन (कवि / लेखक)</span>
          <p><strong>प्रश्न:</strong> स्त्रीलिंग लिखिए: <em>कवि, लेखक, गायक</em>।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">कवि &rarr; कवयित्री</span>, <span class="note-formula">लेखक &rarr; लेखिका</span>, <span class="note-formula">गायक &rarr; गायिका</span>।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — तुक मिलाइए</span>
          <p><strong>प्रश्न:</strong> दो पंक्तियों की छोटी तुकबंदी पूरी कीजिए: <em>"रिमझिम-रिमझिम बारिश आई, / ____"</em></p>
          <p><strong>उत्तर:</strong> <em>"अपने संग में ठंडक लाई!"</em> (या <em>"खेतों में हरियाली छाई!"</em>)</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — कविता का कमाल</span>
          <p><strong>प्रश्न:</strong> सीधे डाँटने या समझाने की तुलना में कविता से कही बात जल्दी असर क्यों करती है?</p>
          <p><strong>उत्तर:</strong> कविता में मधुरता, हास्य और लय होती है, जिससे सुनने वाले को बुरा नहीं लगता और बात दिल में उतर जाती है।</p>
        </div>

        <h2>5. वर्तनी सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">शुद्ध वर्तनी: ‘कवयित्री’!</span>
          <p>परीक्षा में अक्सर पूछा जाता है—‘कवि’ का स्त्रीलिंग <strong>कवयित्री</strong> (क-व-यि-त्री) लिखा जाता है, <em>कवियत्री</em> नहीं!</p>
        </div>
      `,
      questions: [
        {
          text: "‘कवि’ शब्द का शुद्ध स्त्रीलिंग रूप कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कविनी" },
            { id: "b", text: "कवयित्री" },
            { id: "c", text: "कविया" },
            { id: "d", text: "कविता" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कवि का शुद्ध स्त्रीलिंग रूप 'कवयित्री' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘रिमझिम-रिमझिम बारिश आई’ के साथ कौन-सी पंक्ति सही तुक बनाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धूप बहुत तेज़ निकलती है।" },
            { id: "b", text: "धरती पर हरियाली छाई।" },
            { id: "c", text: "बच्चा स्कूल जाता है।" },
            { id: "d", text: "सूरज चमकता है।" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'आई' और 'छाई' में लय और तुक मिलता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता को लय और तुकबंदी की वजह से गुनगुनाना और याद रखना आसान होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "लय, ताल और तुक कविता को आकर्षक और याद रखने में सरल बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "इनमें से एक अच्छी कविता की विशेषताएँ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मधुर लय और ताल" },
            { id: "b", text: "सुंदर कल्पना और भावनाएँ" },
            { id: "c", text: "चुने हुए प्रभावशाली शब्द" },
            { id: "d", text: "सौ पन्नों की बिना लय वाली समय-सारणी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "लय, भावनाएँ और सुंदर शब्द कविता को जीवंत बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सामान्य वाक्यों और अनुच्छेदों में लिखी जाने वाली कहानी या निबंध की विधा को क्या कहते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गद्य" },
            { id: "b", text: "पद्य" },
            { id: "c", text: "दोहा" },
            { id: "d", text: "तुक" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कहानी, निबंध आदि सामान्य वाक्यों में लिखे जाते हैं, जिसे 'गद्य' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘लेखक’ और ‘गायक’ शब्दों के शुद्ध स्त्रीलिंग रूप क्रमशः क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लेखिका और गायिका" },
            { id: "b", text: "लेखनी और गायनी" },
            { id: "c", text: "लेखिया और गाया" },
            { id: "d", text: "लेखित्री और गायकनी" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "लेखक -> लेखिका तथा गायक -> गायिका शुद्ध स्त्रीलिंग रूप हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सीधे डाँटने या समझाने की तुलना में कविता से कही गई बात सुनने वाले पर जल्दी असर क्यों करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कविता में मधुरता, हास्य और लय होती है जिससे बुरा नहीं लगता और बात दिल में उतर जाती है" },
            { id: "b", text: "कविता में हमेशा कठिन गणित के सूत्र होते हैं" },
            { id: "c", text: "कविता बहुत ऊँची आवाज़ में गुस्से से बोली जाती है" },
            { id: "d", text: "कविता में कोई अर्थ नहीं होता" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "कविता की मधुरता, लय और सरल भावनाएँ सुनने वाले के मन को सहज ही छू लेती हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "छंद, लय, ताल और पंक्तियों में सजी रचना को पद्य (कविता) कहते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! पद्य (कविता) में छंद, लय, ताल और पंक्तियों का सौंदर्य होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अपनी नई कविता बुनने के 3 आसान और सही कदम चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कोई प्यारा विषय चुनना, जैसे बारिश, तितली या पतंग" },
            { id: "b", text: "विषय से जुड़े तुकांत शब्द सोचना, जैसे आई–लाई या उड़ती–जुड़ती" },
            { id: "c", text: "शब्दों को छोटी लयदार पंक्तियों में पिरोना" },
            { id: "d", text: "बिना लय और भाव के केवल फोन नंबर लिख देना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "अच्छा विषय चुनना, तुकांत शब्द खोजना और लयदार पंक्तियाँ बुनना कविता लिखने के आसान चरण हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "शतरंज में मात",
      description:
        "अध्याय 12 — भारतीय खेल शतरंज (चतुरंग), बुद्धि-कौशल, विनम्रता और घमंड के बजाय रणनीति की जीत दिखाती कहानी।",
      htmlContent: `
        <h2>1. पाठ का परिचय व उद्देश्य</h2>
        <p><strong>‘शतरंज में मात’</strong> एक दिमागी खेल और बुद्धिमत्ता की कहानी है। क्या आप जानते हैं कि दुनिया भर में खेले जाने वाले <strong>शतरंज (Chess)</strong> की शुरुआत प्राचीन भारत में <strong>‘चतुरंग’</strong> नाम से हुई थी? कहानी दिखाती है कि जब एक घमंडी खिलाड़ी अपनी जीत का दंभ भरता है, तो शांत और दूरदर्शी खिलाड़ी सही चाल चलकर उसे ‘मात’ (Checkmate) दे देता है!</p>
        <ul>
          <li>शतरंज की बिसात, मोहरों और रणनीति के मूल शब्दों को जानना।</li>
          <li><strong>मुहावरा ‘मात देना’</strong>, <strong>धैर्य</strong> और <strong>हार-जीत में विनम्रता</strong> सीखना।</li>
        </ul>

        <h2>2. शतरंज शब्दावली व मुहावरे तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द / मुहावरा</th>
              <th>अर्थ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">चतुरंग</span></td>
              <td>शतरंज का प्राचीन भारतीय नाम</td>
            </tr>
            <tr>
              <td><span class="note-formula">बिसात</span></td>
              <td>64 खानों (सफ़ेद व काले वर्गों) वाला शतरंज का बोर्ड</td>
            </tr>
            <tr>
              <td><span class="note-formula">मोहरे</span></td>
              <td>राजा, वज़ीर (रानी), हाथी, घोड़ा, ऊँट और प्यादे</td>
            </tr>
            <tr>
              <td><span class="note-formula">मात देना (शह और मात)</span></td>
              <td>प्रतिद्वंद्वी को पूरी तरह हरा देना / पराजित करना</td>
            </tr>
          </tbody>
        </table>

        <h2>3. शतरंज खेलने से दिमाग कैसे तेज़ होता है?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सोचकर चाल चलने की कला</span>
          <p>शतरंज हमें सिखाता है कि कोई भी कदम उठाने से पहले आगे के 2–3 परिणाम सोच लेने चाहिए—और कभी भी अपने सामने वाले को छोटा समझकर लापरवाही नहीं करनी चाहिए!</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — शतरंज की बिसात में कितने खाने?</span>
          <p><strong>प्रश्न:</strong> शतरंज के बोर्ड (बिसात) में कुल कितने वर्ग होते हैं?</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">8 &times; 8 = 64 खाने</span> (32 हल्के और 32 गहरे रंग के)।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — मुहावरे का प्रयोग</span>
          <p><strong>प्रश्न:</strong> <em>‘मात देना’</em> मुहावरे का वाक्य में प्रयोग कीजिए।</p>
          <p><strong>उत्तर:</strong> <em>अपनी शांत रणनीति से नन्ही प्रज्ञा ने विद्यालय की शतरंज प्रतियोगिता में सभी को मात दे दी।</em></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — भारतीय शतरंज गौरव</span>
          <p><strong>प्रश्न:</strong> दो प्रसिद्ध भारतीय शतरंज खिलाड़ियों (ग्रैंडमास्टरों) के नाम लिखिए।</p>
          <p><strong>उत्तर:</strong> विश्वनाथन आनंद, डी. गुकेश, आर. प्रज्ञानानंदा, कोनेरू हंपी।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">घमंड हार की जड़ है</span>
          <p>खेल में जो खिलाड़ी अति-आत्मविश्वास (घमंड) में चूर होकर ध्यान भटकाता है, वह अक्सर जीती हुई बाज़ी भी हार जाता है।</p>
        </div>
      `,
      questions: [
        {
          text: "प्राचीन भारत में शतरंज को किस नाम से जाना जाता था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गिल्ली-डंडा" },
            { id: "b", text: "चतुरंग" },
            { id: "c", text: "कबड्डी" },
            { id: "d", text: "लगोरी" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शतरंज की उत्पत्ति प्राचीन भारत में 'चतुरंग' के रूप में हुई थी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शतरंज के बोर्ड (बिसात) पर कुल कितने चौकोर खाने होते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "32" },
            { id: "b", text: "48" },
            { id: "c", text: "64" },
            { id: "d", text: "100" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शतरंज की बिसात में 8 पंक्तियाँ और 8 स्तंभ यानी 8 × 8 = 64 खाने होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘मात देना’ मुहावरे का अर्थ हरा देना या पराजित करना होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शतरंज में शह-मात होने पर खेल समाप्त हो जाता है; मुहावरे के रूप में 'मात देना' अर्थ है हराना।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शतरंज के मोहरों के सही नाम चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "राजा और वज़ीर (रानी)" },
            { id: "b", text: "हाथी और घोड़ा" },
            { id: "c", text: "ऊँट और प्यादा" },
            { id: "d", text: "बल्ला और विकेट" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "राजा, वज़ीर, हाथी, घोड़ा, ऊँट और प्यादा शतरंज के मोहरे हैं; बल्ला-विकेट क्रिकेट से जुड़े हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "64 खानों (32 हल्के व 32 गहरे वर्गों) वाले शतरंज के बोर्ड को हिंदी में क्या कहा जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिसात" },
            { id: "b", text: "तिजोरी" },
            { id: "c", text: "पिटारा" },
            { id: "d", text: "मंच" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शतरंज के 64 खानों वाले बोर्ड को 'बिसात' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शतरंज का खेल हमें कौन-सा महत्वपूर्ण जीवन-कौशल सिखाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कोई भी कदम उठाने से पहले आगे के परिणाम सोच लेना और किसी को छोटा न समझना" },
            { id: "b", text: "बिना सोचे जल्दी से हर मोहरा आगे फेंक देना" },
            { id: "c", text: "जीतने पर दूसरों का मज़ाक उड़ाना" },
            { id: "d", text: "हारने पर बिसात उठाकर भाग जाना" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "शतरंज दूरदर्शिता, सोचकर कदम उठाने और सामने वाले खिलाड़ी का सम्मान करने की सीख देता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "‘शतरंज में मात’ पाठ के अनुसार अक्सर जीती हुई बाज़ी भी कौन-सा खिलाड़ी हार जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जो खिलाड़ी अति-आत्मविश्वास (घमंड) में चूर होकर ध्यान भटकाता है" },
            { id: "b", text: "जो खिलाड़ी शांत रहकर चाल सोचता है" },
            { id: "c", text: "जो खिलाड़ी नियमों का पालन करता है" },
            { id: "d", text: "जो खिलाड़ी विनम्रता दिखाता है" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "घमंड और लापरवाही हार की जड़ हैं; शांत व दूरदर्शी रणनीति से ही जीत मिलती है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "विश्वनाथन आनंद, डी. गुकेश, आर. प्रज्ञानानंदा और कोनेरू हंपी प्रसिद्ध भारतीय शतरंज ग्रैंडमास्टर हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! इन सभी भारतीय खिलाड़ियों ने विश्व स्तर पर शतरंज में भारत का गौरव बढ़ाया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘शतरंज में मात’ पाठ के आधार पर सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शतरंज की बिसात में 8 पंक्तियाँ और 8 स्तंभ यानी 64 खाने होते हैं" },
            { id: "b", text: "‘शह और मात’ का अर्थ प्रतिद्वंद्वी को पूरी तरह पराजित करना है" },
            { id: "c", text: "धैर्य और विनम्र रणनीति से कठिन बाज़ी भी जीती जा सकती है" },
            { id: "d", text: "शतरंज में खिलाड़ियों को बल्ला और गेंद लेकर दौड़ना पड़ता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "64 खानों की बिसात, शह-मात का अर्थ और धैर्यपूर्ण रणनीति शतरंज से जुड़े सही तथ्य हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "हमारा आदित्य",
      description:
        "अध्याय 13 — भारत के गौरवशाली प्रथम सूर्य मिशन ‘आदित्य-L1’ (ISRO), सूर्य के अध्ययन और अंतरिक्ष विज्ञान पर प्रेरणादायक पाठ।",
      htmlContent: `
        <h2>1. पाठ का परिचय व विज्ञान संदर्भ</h2>
        <p><strong>‘हमारा आदित्य’</strong> वीणा कक्षा 4 का प्रेरणादायी अंतिम अध्याय है! चंद्रयान की सफलता के बाद भारतीय अंतरिक्ष अनुसंधान संगठन <strong>(ISRO)</strong> ने सूर्य का अध्ययन करने के लिए भारत का पहला अंतरिक्ष यान <strong>‘आदित्य-L1’</strong> भेजा! संस्कृत व हिंदी में ‘आदित्य’ का अर्थ <strong>सूर्य (सूरज)</strong> होता है।</p>
        <ul>
          <li><strong>आदित्य-L1</strong> मिशन का उद्देश्य और स्थान (लैग्रांज बिंदु L1) समझना।</li>
          <li>वैज्ञानिक जिज्ञासा, शब्द-संरचना और <strong>सूर्य के पर्यायवाची</strong> शब्द सीखना।</li>
        </ul>

        <h2>2. अंतरिक्ष विज्ञान शब्दावली तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द / नाम</th>
              <th>अर्थ / विवरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">आदित्य</span></td>
              <td>सूर्य / सूरज (प्रातःकालीन व प्रकाशमान सूर्य का नाम)</td>
            </tr>
            <tr>
              <td><span class="note-formula">ISRO (इसरो)</span></td>
              <td>भारतीय अंतरिक्ष अनुसंधान संगठन (श्रीहरिकोटा से प्रक्षेपण)</td>
            </tr>
            <tr>
              <td><span class="note-formula">L1 (लैग्रांज बिंदु-1)</span></td>
              <td>पृथ्वी से लगभग 15 लाख किमी दूर वह स्थान जहाँ से बिना ग्रहण के सूर्य लगातार दिखता है</td>
            </tr>
            <tr>
              <td><span class="note-formula">प्रक्षेपण (Launch)</span></td>
              <td>रॉकेट द्वारा अंतरिक्ष यान को अंतरिक्ष में भेजना</td>
            </tr>
          </tbody>
        </table>

        <h2>3. क्या आदित्य-L1 सूरज पर उतरता है?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">रोचक वैज्ञानिक तथ्य!</span>
          <p>सूर्य आग और अत्यंत गर्म गैस (प्लाज़्मा) का विशाल गोला है—उस पर उतरना असंभव है! इसलिए आदित्य-L1 पृथ्वी से 15 लाख किमी दूर सुरक्षित <strong>L1 कक्षा</strong> में रहकर दूरबीन व सेंसरों से सूर्य की बाहरी परत (कोरोना) और सौर हवाओं का अध्ययन करता है।</p>
        </div>

        <h2>4. हल सहित अभ्यास प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 1 — मिशन का नाम ‘आदित्य’ क्यों?</span>
          <p><strong>प्रश्न:</strong> भारत के सौर मिशन का नाम ‘आदित्य-L1’ क्यों रखा गया?</p>
          <p><strong>उत्तर:</strong> क्योंकि हिंदी और संस्कृत में सूर्य का एक प्रमुख नाम <strong>आदित्य</strong> है और यह यान सूर्य-पृथ्वी के बीच <strong>L1 बिंदु</strong> पर स्थापित होकर सूर्य का अध्ययन करता है।</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास प्रश्न 2 — ‘आदित्य / सूर्य’ के पर्यायवाची</span>
          <p><strong>प्रश्न:</strong> ‘आदित्य’ के चार पर्यायवाची शब्द लिखिए।</p>
          <p><strong>उत्तर:</strong> <strong>सूर्य, सूरज, दिनकर, भानु</strong> (या भास्कर, रवि)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास प्रश्न 3 — पृथ्वी पर सूर्य का महत्व</span>
          <p><strong>प्रश्न:</strong> पृथ्वी पर जीवन के लिए सूर्य क्यों अनिवार्य है?</p>
          <p><strong>उत्तर:</strong> सूर्य हमें ऊष्मा और प्रकाश देता है, पौधे धूप से भोजन बनाते हैं और सूर्य की गर्मी से ही बारिश (जलचक्र) होती है।</p>
        </div>

        <h2>5. परीक्षा बिंदु</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <p><strong>चंद्रयान</strong> चंद्रमा के लिए था, और <strong>आदित्य-L1</strong> सूर्य के अध्ययन के लिए भारत का पहला अंतरिक्ष मिशन है!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "हमारा आदित्य — आदित्य-L1 एवं सूर्य पर्यायवाची पत्रक",
          description: "आदित्य-L1 मिशन के मुख्य बिंदु व सूर्य के पर्यायवाची शब्द।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति</h2>
            <ul>
              <li><strong>आदित्य का अर्थ:</strong> सूर्य | <strong>संस्था:</strong> ISRO</li>
              <li><strong>पर्यायवाची:</strong> सूर्य, रवि, दिनकर, दिवाकर, भास्कर, भानु।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "भारत का प्रथम अंतरिक्ष मिशन ‘आदित्य-L1’ किसका अध्ययन करने के लिए भेजा गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मंगल ग्रह का" },
            { id: "b", text: "सूर्य (सूरज) का" },
            { id: "c", text: "शनि के छल्लों का" },
            { id: "d", text: "समुद्र की गहराई का" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आदित्य का अर्थ सूर्य होता है; आदित्य-L1 सूर्य के अध्ययन के लिए ISRO का पहला सौर मिशन है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘आदित्य-L1’ यान सीधे सूर्य की सतह पर जाकर उतरा है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सूर्य अत्यधिक गर्म गैस का गोला है; आदित्य-L1 पृथ्वी से लगभग 15 लाख किमी दूर L1 बिंदु पर रहकर सूर्य को देखता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "निम्नलिखित में से कौन-कौन से शब्द ‘आदित्य’ (सूर्य) के पर्यायवाची हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दिनकर" },
            { id: "b", text: "भास्कर" },
            { id: "c", text: "रवि" },
            { id: "d", text: "शशि" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "दिनकर, भास्कर और रवि सूर्य के पर्यायवाची हैं; 'शशि' चंद्रमा का पर्यायवाची है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भारत के ‘आदित्य-L1’ मिशन का प्रक्षेपण किस अंतरिक्ष संगठन ने किया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ISRO (इसरो)" },
            { id: "b", text: "WHO" },
            { id: "c", text: "FIFA" },
            { id: "d", text: "NCERT" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ISRO (भारतीय अंतरिक्ष अनुसंधान संगठन) ने 2 सितंबर 2023 को आदित्य-L1 का सफल प्रक्षेपण किया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हिंदी और संस्कृत में ‘आदित्य’ शब्द का क्या अर्थ होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सूर्य / सूरज" },
            { id: "b", text: "चंद्रमा" },
            { id: "c", text: "समुद्र" },
            { id: "d", text: "पर्वत" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "आदित्य का अर्थ सूर्य (सूरज) होता है; इसलिए भारत के सौर मिशन का नाम आदित्य-L1 रखा गया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "आदित्य-L1 अंतरिक्ष यान पृथ्वी से लगभग 15 लाख किमी दूर किस विशेष स्थान पर रहकर बिना ग्रहण के लगातार सूर्य को देखता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "L1 (लैग्रांज बिंदु-1)" },
            { id: "b", text: "चंद्रमा का दक्षिणी ध्रुव" },
            { id: "c", text: "मंगल ग्रह की सतह" },
            { id: "d", text: "अटलांटिक महासागर" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "L1 (लैग्रांज बिंदु-1) पृथ्वी और सूर्य के बीच वह स्थान है जहाँ से बिना किसी ग्रहण की बाधा के सूर्य लगातार दिखाई देता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पृथ्वी पर जीवन के लिए सूर्य क्यों अनिवार्य है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सूर्य हमें ऊष्मा व प्रकाश देता है, पौधे धूप से भोजन बनाते हैं और सूर्य की गर्मी से ही बारिश (जलचक्र) होती है" },
            { id: "b", text: "सूर्य केवल रात के समय चाँदनी फैलाता है" },
            { id: "c", text: "सूर्य से केवल रॉकेट चलते हैं, पौधों को धूप नहीं चाहिए" },
            { id: "d", text: "सूर्य पृथ्वी की सारी नदियों को सुखा देता है" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ऊष्मा, प्रकाश, पौधों का भोजन निर्माण और जलचक्र (वर्षा) सभी सूर्य की ऊर्जा पर निर्भर हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "‘चंद्रयान’ चंद्रमा के अध्ययन के लिए था, और ‘आदित्य-L1’ सूर्य के अध्ययन के लिए भारत का पहला अंतरिक्ष मिशन है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "ग़लत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही! चंद्रयान चंद्र मिशन है जबकि आदित्य-L1 सूर्य का अध्ययन करने वाला भारत का पहला सौर मिशन है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "‘हमारा आदित्य’ पाठ के आधार पर सही वैज्ञानिक तथ्य और पर्यायवाची चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "रॉकेट द्वारा अंतरिक्ष यान को अंतरिक्ष में भेजना ‘प्रक्षेपण’ (Launch) कहलाता है" },
            { id: "b", text: "आदित्य-L1 दूरबीन व सेंसरों से सूर्य की बाहरी परत (कोरोना) और सौर हवाओं का अध्ययन करता है" },
            { id: "c", text: "‘सूरज’, ‘दिवाकर’ और ‘भानु’ भी ‘आदित्य’ के पर्यायवाची शब्द हैं" },
            { id: "d", text: "सूर्य ठंडी बर्फ से बनी चट्टान है जिस पर यान सीधे उतर सकता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "प्रक्षेपण का अर्थ Launch है, आदित्य-L1 कोरोना व सौर हवाओं का अध्ययन करता है, और सूरज-दिवाकर-भानु सूर्य के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
