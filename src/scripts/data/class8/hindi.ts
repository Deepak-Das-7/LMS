import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS8_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "मल्हार (NCERT Class 8 Malhar) — कविता, कहानी, पत्र, दोहे, एकांकी, आत्मकथात्मक गद्य, भावार्थ, शब्दार्थ और व्यावहारिक हिंदी व्याकरण का संपूर्ण अध्ययन।",
  books: [
    {
      title: "Class 8 Malhar Hindi — Complete Sahitya, Bhavarth & Vyakaran Handbook",
      author: "EduPulse Hindi Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Hindi",
      description:
        "Downloadable study handbook summarizing all 10 chapters of NCERT Class 8 Malhar (poetry, short stories, epistolary travelogue, Kabir Dohe, one-act play, and autobiographical prose) along with Class 8 Hindi grammar essentials.",
      fileName: "class8-malhar-hindi-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Malhar Chapters 1 to 5 (Summary & Themes)",
          lines: [
            "1. Swadesh (Kavita - Shridhar Pathak): Patriotic verse celebrating India's snow-crowned Himalayas, sacred rivers, green plains, cultural unity, and duty to serve the motherland.",
            "2. Do Gauraiya (Kahani - Bhisham Sahni): Sensitive, humorous family story about two house sparrows nesting in the courtyard and teaching coexistence with urban birds.",
            "3. Ek Ashirwad (Kahani): Narrative illustrating how selfless kindness and respectful humility earn genuine blessings that transform human character.",
            "4. Haridwar (Patra): Epistolary travelogue describing Har Ki Pauri, evening Ganga Aarti, Rishikesh/ashrams, river cleanliness, and informal letter format.",
            "5. Kabir ke Dohe (Sant Kabirdas): Timeless couplets on sweet speech ('Aisi vani boliye'), inner purity over ritualism, guru's guidance, and humility.",
          ],
        },
        {
          heading: "Part II: Malhar Chapters 6 to 10 (Summary & Themes)",
          lines: [
            "6. Ek Tokri Bhar Mitti (Madhavrao Sapre): Classic early Hindi story where a poor widow's dignity and love for her ancestral soil melts a proud zamindar's heart.",
            "7. Mat Bandho (Kavita): Inspiring poem urging humanity not to cage rivers, birds, winds, or free creative thoughts.",
            "8. Naye Mehman (Ekanki - Udayshankar Bhatt): Witty one-act play on a sweltering summer night in a small city flat when unexpected guests test hospitality and patience.",
            "9. Aadmi ka Anupat (Kavita): Reflective verse measuring a human being not by wealth or height, but by compassion, courage, and labour.",
            "10. Ek Kahani Yeh Bhi (Mannu Bhandari): Autobiographical narrative tracing childhood in Ajmer, father's complexes, teacher Sheela Agrawal's mentorship, and participation in the freedom movement.",
          ],
        },
        {
          heading: "Class 8 Hindi Vyakaran (Grammar) Checklist",
          lines: [
            "1. Vakya-Bhed (Saral, Sanyukt, Mishra), Samas (Avyayibhav, Tatpurush, Dvandva, Dvigu, Karmadharaya, Bahuvrihi).",
            "2. Sandhi (Svara Sandhi: Dirgha, Guna, Vriddhi, Yan), Upsarg-Pratyay, Muhavare & Lokoktiyan.",
            "3. Alankar (Anupras, Yamak, Upama, Rupak), Patra-Lekhan (Aupcharik & Anaupcharik), and Anuchchhed-Lekhan.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 8 Hindi (Malhar) — Chapters 1 to 5 Assessment",
      description:
        "Term I assessment covering स्वदेश, दो गौरैया, एक आशीर्वाद, हरिद्वार, तथा कबीर के दोहे।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "स्वदेश (कविता)",
        "दो गौरैया (कहानी)",
        "एक आशीर्वाद (कहानी)",
        "हरिद्वार (पत्र)",
        "कबीर के दोहे",
      ],
    },
    {
      title: "Class 8 Hindi (Malhar) — Chapters 6 to 10 Assessment",
      description:
        "Term II assessment covering एक टोकरी भर मिट्टी, मत बाँधो, नए मेहमान, आदमी का अनुपात, तथा एक कहानी यह भी।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "एक टोकरी भर मिट्टी",
        "मत बाँधो (कविता)",
        "नए मेहमान (एकांकी)",
        "आदमी का अनुपात (कविता)",
        "एक कहानी यह भी (कहानी)",
      ],
    },
  ],
  chapters: [
    {
      title: "स्वदेश (कविता)",
      description:
        "भारत के प्राकृतिक सौंदर्य, गौरवशाली परंपरा और मातृभूमि के प्रति निस्वार्थ कर्तव्य-भाव को जगाने वाली देशभक्ति कविता।",
      htmlContent: `
        <h2>1. शिक्षण उद्देश्य एवं कविता का परिचय (Introduction)</h2>
        <p><strong>'स्वदेश'</strong> कविता में कवि ने भारतभूमि के अनुपम प्राकृतिक वैभव—उत्तर में प्रहरी हिमालय, कल-कल बहती गंगा-यमुना जैसी पावन नदियाँ, हरी-भरी शस्य-श्यामला धरती और ऋतुओं की विविधता—का सजीव चित्रण किया है। यह कविता विद्यार्थियों में राष्ट्रप्रेम, प्रकृति-संरक्षण और परिश्रम से देश को आगे बढ़ाने की प्रेरणा जगाती है।</p>
        <ul>
          <li>मातृभूमि की भौगोलिक और सांस्कृतिक विशेषताओं को समझना।</li>
          <li>कविता की लय, तुक, उपमा और मानवीकरण अलंकार की पहचान करना।</li>
          <li>तत्सम शब्दों एवं पर्यायवाची शब्दावली का अभ्यास करना।</li>
        </ul>

        <h2>2. मुख्य भावार्थ एवं शब्दार्थ तालिका</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कविता का केंद्रीय भाव (Central Theme)</span>
          <p>सच्चा देशप्रेम केवल गीत गाने में नहीं, बल्कि अपने देश की मिट्टी, नदियों, संस्कृति और नागरिकों के सम्मान व सेवा में निहित है।</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>अर्थ (Meaning)</th>
              <th>पर्यायवाची / व्याकरणिक टिप्पणी</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">स्वदेश</span></td>
              <td>अपना देश / मातृभूमि</td>
              <td>स्व (उपसर्ग) + देश (मूल शब्द)</td>
            </tr>
            <tr>
              <td><span class="note-formula">शस्य-श्यामला</span></td>
              <td>हरी-भरी फसलों से सुशोभित धरती</td>
              <td>कर्मधारय समास की छटा</td>
            </tr>
            <tr>
              <td><span class="note-formula">हिमगिरि</span></td>
              <td>बर्फ से ढका पर्वत (हिमालय)</td>
              <td>हिम + गिरि (पर्याय: नगराज, पर्वतराज)</td>
            </tr>
            <tr>
              <td><span class="note-formula">पावन</span></td>
              <td>पवित्र, निर्मल</td>
              <td>पौ + अन (अयादि संधि)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल किए गए प्रश्न एवं व्याकरण अभ्यास</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — भाव स्पष्टीकरण</span>
          <p><strong>प्रश्न:</strong> कविता में भारत को केवल भूखंड न मानकर 'मातृभूमि' क्यों कहा गया है?</p>
          <p><strong>उत्तर:</strong> क्योंकि जिस प्रकार माँ अपनी संतान को अन्न, जल, आश्रय और संस्कार देती है, उसी प्रकार भारत की नदियाँ, पर्वत, वन और उपजाऊ धरती सभी देशवासियों का पालन-पोषण करते हैं।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — उपसर्ग एवं प्रत्यय</span>
          <p><strong>प्रश्न:</strong> <em>'स्वदेश'</em> और <em>'गौरवशाली'</em> में उपसर्ग/प्रत्यय अलग कीजिए।</p>
          <p><strong>उत्तर:</strong> <span class="note-formula">स्व + देश</span> ('स्व' उपसर्ग) तथा <span class="note-formula">गौरव + शाली</span> ('शाली' प्रत्यय)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — पर्यायवाची शब्द</span>
          <p><strong>धरा:</strong> पृथ्वी, वसुधा, भू | <strong>सरिता:</strong> नदी, तटिनी, तरंगिणी।</p>
        </div>

        <h2>4. परीक्षा उपयोगी सुझाव एवं त्वरित पुनरावृत्ति</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप (Exam Caution)</span>
          <ul>
            <li>भावार्थ लिखते समय कविता की पंक्तियों के प्रतीकात्मक अर्थ (जैसे हिमालय = रक्षक/गौरव) अवश्य स्पष्ट करें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'स्वदेश' कविता का मुख्य संदेश क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल विदेश यात्रा करना" },
            { id: "b", text: "मातृभूमि के प्राकृतिक सौंदर्य से प्रेम करना और उसके प्रति कर्तव्य निभाना" },
            { id: "c", text: "प्रकृति के संसाधनों का अंधाधुंध दोहन करना" },
            { id: "d", text: "अपने देश के इतिहास को भूल जाना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कविता देश के प्राकृतिक वैभव का गुणगान करते हुए कर्तव्यनिष्ठ राष्ट्रप्रेम की प्रेरणा देती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'स्वदेश' शब्द में कौन-सा उपसर्ग प्रयुक्त हुआ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सु" },
            { id: "b", text: "स्व" },
            { id: "c", text: "देश" },
            { id: "d", text: "स" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'स्व' (अपना) उपसर्ग और 'देश' मूल शब्द के योग से 'स्वदेश' बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'हिमगिरि' शब्द का अर्थ हिमालय (बर्फ से ढका पर्वत) होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। 'हिम' अर्थात् बर्फ और 'गिरि' अर्थात् पर्वत।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'स्वदेश' कविता के संदर्भ में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "इसमें देश की नदियों, पर्वतों और हरियाली का गौरवगान है" },
            { id: "b", text: "कविता देशवासियों को एकता और परिश्रम की प्रेरणा देती है" },
            { id: "c", text: "'धरा' और 'वसुधा' पृथ्वी के पर्यायवाची हैं" },
            { id: "d", text: "कविता प्रकृति की उपेक्षा करने की शिक्षा देती है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) कविता के मूल भाव एवं व्याकरण के अनुरूप हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कविता में प्रयुक्त 'शस्य-श्यामला' विशेषण का सटीक अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बंजर और सूखी भूमि" },
            { id: "b", text: "केवल बर्फीले पहाड़" },
            { id: "c", text: "हरी-भरी फसलों से सुशोभित धरती" },
            { id: "d", text: "समुद्री रेगिस्तान" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'शस्य' का अर्थ फसल/अन्न है; अतः 'शस्य-श्यामला' अर्थात् लहलहाती फसलों से हरी-भरी भूमि।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'पावन' शब्द का सही संधि-विच्छेद और संधि का प्रकार कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पौ + अन (अयादि स्वर संधि)" },
            { id: "b", text: "पा + वन (दीर्घ स्वर संधि)" },
            { id: "c", text: "पो + अन (गुण स्वर संधि)" },
            { id: "d", text: "पाव + न (व्यंजन संधि)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "अयादि संधि के नियमानुसार 'औ' + 'अ' के मेल से 'आव्' बनता है: पौ + अन = पावन।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथन (A): 'स्वदेश' कविता में भारत को केवल एक भूखंड न मानकर 'मातृभूमि' कहा गया है। कारण (R): जिस प्रकार माँ अपनी संतान का पालन-पोषण करती है, उसी प्रकार देश की नदियाँ, पर्वत और उपजाऊ धरती देशवासियों को अन्न, जल और आश्रय देती हैं।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A और R दोनों सही हैं, तथा R, A की सही व्याख्या करता है" },
            { id: "b", text: "A और R दोनों सही हैं, किंतु R, A की सही व्याख्या नहीं करता है" },
            { id: "c", text: "A सही है, किंतु R गलत है" },
            { id: "d", text: "A गलत है, किंतु R सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "भारत की प्राकृतिक संपदा—नदियाँ, वन और उर्वर भूमि—माँ की तरह सभी नागरिकों का पोषण करती हैं, इसी कारण भारत को मातृभूमि कहा गया है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'सरिता' शब्द के पर्यायवाची शब्दों में 'नदी', 'तटिनी' और 'तरंगिणी' शामिल हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। सरिता, नदी, तटिनी और तरंगिणी सभी एक ही अर्थ (नदी) के पर्यायवाची हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "व्याकरण एवं शब्द-निर्माण की दृष्टि से सही विकल्प चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'गौरवशाली' शब्द में 'शाली' प्रत्यय जुड़ा है" },
            { id: "b", text: "'शस्य-श्यामला' पद में कर्मधारय समास की छटा दिखाई देती है" },
            { id: "c", text: "'स्वदेश' शब्द 'सु' उपसर्ग और 'वदेश' मूल शब्द से बना है" },
            { id: "d", text: "'हिमगिरि' के पर्यायवाची 'नगराज' और 'पर्वतराज' भी हो सकते हैं" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "गौरव + शाली (a), कर्मधारय समास (b), और नगराज/पर्वतराज (d) सही हैं; 'स्वदेश' में 'स्व' उपसर्ग और 'देश' मूल शब्द है (c गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "दो गौरैया (कहानी)",
      description:
        "भीष्म साहनी की संवेदनशील एवं हल्की-फुल्की कहानी जो मनुष्य और घर-आँगन में रहने वाले पक्षियों के सह-अस्तित्व को दर्शाती है।",
      htmlContent: `
        <h2>1. पाठ-परिचय एवं कथानक (Story Overview)</h2>
        <p>प्रसिद्ध कथाकार <strong>भीष्म साहनी</strong> द्वारा रचित कहानी <strong>'दो गौरैया'</strong> एक मध्यमवर्गीय घर की रोज़मर्रा की घटना पर आधारित है। घर में अचानक दो नन्ही गौरैया आ जाती हैं और रोशनदान या पंखे के पास अपना घोंसला बनाने लगती हैं। पहले तो घर के सदस्य उन्हें भगाने की कोशिश करते हैं, पर धीरे-धीरे उनका चहचहाना, निडरता और परिवार के प्रति अपनापन सभी का मन मोह लेता है।</p>
        <ul>
          <li>पशु-पक्षियों के प्रति संवेदनशीलता और सह-अस्तित्व की भावना समझना।</li>
          <li>भीष्म साहनी की सहज, आत्मीय और सूक्ष्म हास्य से भरी शैली का विश्लेषण।</li>
          <li>मुहावरे एवं वाक्य-रूपांतरण (सरल से मिश्र वाक्य) का अभ्यास।</li>
        </ul>

        <h2>2. पात्र विश्लेषण एवं शब्द-भंडार</h2>
        <table>
          <thead>
            <tr>
              <th>पात्र / प्रतीक</th>
              <th>प्रवृत्ति (Traits)</th>
              <th>कहानी में भूमिका</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>पिताजी</strong></td>
              <td>शुरू में चिड़चिड़े, पर भीतर से भावुक</td>
              <td>गौरैया को भगाने के सारे उपाय असफल होने पर अंततः उन्हें स्वीकार कर लेते हैं</td>
            </tr>
            <tr>
              <td><strong>माँ</strong></td>
              <td>ममतामयी, व्यावहारिक</td>
              <td>पक्षियों के घोंसले और चहचहाहट में घर की रौनक देखती हैं</td>
            </tr>
            <tr>
              <td><strong>दो गौरैया</strong></td>
              <td>निडर, परिश्रमी, आत्मीय</td>
              <td>बिन-बुलाए मेहमान से घर के प्यारे सदस्य बन जाती हैं</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कहानी का मूल संदेश</span>
          <p>प्रकृति और छोटे जीव-जंतु हमारे शत्रु नहीं, बल्कि हमारे परिवेश के सहचर हैं। कंक्रीट के घरों में भी यदि करुणा की थोड़ी-सी जगह हो, तो गौरैया जैसी लुप्त होती चिड़ियाँ फिर आँगन चहका सकती हैं।</p>
        </div>

        <h2>3. हल किए गए प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — आशय स्पष्ट कीजिए</span>
          <p><strong>प्रश्न:</strong> लेखक के पिताजी गौरैया को घर से बाहर क्यों निकालना चाहते थे और बाद में उनका मन कैसे बदल गया?</p>
          <p><strong>उत्तर:</strong> शुरू में तिनकों की गंदगी और शोर से पिताजी परेशान थे। किंतु जब उन्होंने देखा कि गौरैया घर के हर सदस्य से बेझिझक घुलमिल गई हैं और दरवाज़े बंद करने पर भी लौट आती हैं, तो उनकी जिद स्नेह में बदल गई।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — पर्यावरणीय जुड़ाव</span>
          <p><strong>प्रश्न:</strong> आज के शहरों में गौरैया कम क्यों दिखाई देती हैं?</p>
          <p><strong>उत्तर:</strong> पक्के बंद मकान (रोशनदान का न होना), पेड़ों की कटाई, कीटनाशकों का उपयोग और मोबाइल टावरों के विकिरण से गौरैया के आवास घट गए हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — मुहावरा प्रयोग</span>
          <p><strong>तिनका-तिनका जोड़ना</strong> — बहुत परिश्रम से थोड़ा-थोड़ा इकट्ठा करना। <span class="note-formula">वाक्य: गौरैया ने तिनका-तिनका जोड़कर रोशनदान में सुंदर घोंसला बनाया।</span></p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">ध्यान रखने योग्य बिंदु</span>
          <ul>
            <li>लेखक का नाम <strong>भीष्म साहनी</strong> तथा कहानी में हास्य व करुणा का संतुलन अवश्य याद रखें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'दो गौरैया' कहानी के रचनाकार कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रेमचंद" },
            { id: "b", text: "भीष्म साहनी" },
            { id: "c", text: "मन्नू भंडारी" },
            { id: "d", text: "कबीरदास" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'दो गौरैया' प्रसिद्ध साहित्यकार भीष्म साहनी की संवेदनशील कहानी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कहानी के अंत में परिवार का गौरैया के प्रति व्यवहार कैसा हो जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वे घर छोड़कर चले जाते हैं" },
            { id: "b", text: "वे गौरैया को आत्मीय मेहमान के रूप में अपना लेते हैं" },
            { id: "c", text: "वे उन्हें पिंजरे में कैद कर देते हैं" },
            { id: "d", text: "वे घोंसला तोड़ देते हैं" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "प्रारंभिक झिझक के बाद परिवार गौरैया के साथ सह-अस्तित्व और स्नेह से रहने लगता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'दो गौरैया' कहानी प्रकृति और मनुष्य के सह-अस्तित्व की सीख देती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। यह कहानी पक्षियों के प्रति संवेदनशीलता और सह-अस्तित्व का सुंदर उदाहरण है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शहरों में गौरैया की संख्या घटने के सही कारण कौन-से हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पेड़ों की कमी और हरियाली घटना" },
            { id: "b", text: "बंद कंक्रीट मकानों में घोंसले की जगह न मिलना" },
            { id: "c", text: "दाना-पानी की अनुपलब्धता व कीटनाशक" },
            { id: "d", text: "गौरैया का केवल समुद्र में रहना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) शहरीकरण से गौरैया के घटने के प्रमुख पारिस्थितिक कारण हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कहानी की शुरुआत में पिताजी गौरैया को घर से बाहर क्यों निकालना चाहते थे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि गौरैया घर का सारा अनाज खा जाती थीं" },
            { id: "b", text: "क्योंकि वे पक्षियों से डरते थे" },
            { id: "c", text: "क्योंकि वे तिनकों की गंदगी और गौरैया के शोर से परेशान थे" },
            { id: "d", text: "क्योंकि वे घर खाली करना चाहते थे" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "प्रारंभ में रोशनदान और पंखे के पास गिरते तिनकों व लगातार चीं-चीं के शोर से पिताजी चिड़चिड़े हो रहे थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कहानी के संदर्भ में 'तिनका-तिनका जोड़ना' मुहावरे का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बिना सोचे-समझे धन उड़ाना" },
            { id: "b", text: "बहुत परिश्रम से थोड़ा-थोड़ा इकट्ठा करके कुछ बनाना" },
            { id: "c", text: "जल्दी से घर छोड़कर भाग जाना" },
            { id: "d", text: "लड़ाई-झगड़ा मोल लेना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "जैसे गौरैया एक-एक तिनका लाकर घोंसला बुनती है, वैसे ही 'तिनका-तिनका जोड़ना' का अर्थ निरंतर परिश्रम से थोड़ा-थोड़ा संचय करना है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथन (A): दरवाज़े बंद करने और भगाने के सारे उपाय असफल होने के बाद पिताजी की जिद अंततः स्नेह में बदल गई। कारण (R): गौरैया की निडरता, चहचहाहट और घर के सदस्यों से सहज अपनापन देखकर पिताजी की कोमल संवेदना जाग उठी।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A और R दोनों सही हैं, तथा R, A की सही व्याख्या करता है" },
            { id: "b", text: "A और R दोनों सही हैं, किंतु R, A की सही व्याख्या नहीं करता है" },
            { id: "c", text: "A सही है, किंतु R गलत है" },
            { id: "d", text: "A गलत है, किंतु R सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पिताजी बाहर से चिड़चिड़े दिखते थे, पर गौरैया के आत्मीय लगाव ने उनके भीतर छिपे स्नेह और सहानुभूति को जगा दिया।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'दो गौरैया' कहानी में माँ गौरैया के घोंसले और चहचहाहट में घर की रौनक देखती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। माँ का दृष्टिकोण ममतामयी और व्यावहारिक है; वे पक्षियों की उपस्थिति में घर का जीवंत सुख देखती हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'दो गौरैया' कहानी तथा उसके शिल्प के संबंध में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "यह कहानी एक मध्यमवर्गीय घर की रोज़मर्रा की घटना पर आधारित है" },
            { id: "b", text: "कहानी के अंत में परिवार दोनों गौरैया को पिंजरे में बंद कर बाज़ार में बेच देता है" },
            { id: "c", text: "भीष्म साहनी ने कथा में सहज आत्मीयता और सूक्ष्म हास्य का सुंदर संतुलन रखा है" },
            { id: "d", text: "छोटे जीव-जंतु हमारे शत्रु नहीं, बल्कि हमारे परिवेश के सहचर हैं" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (c), और (d) कहानी के यथार्थ और संदेश के अनुरूप हैं; परिवार गौरैया को स्वतंत्र रहने देता है, बेचता नहीं (b गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "एक आशीर्वाद (कहानी)",
      description:
        "निस्वार्थ सेवा, विनम्रता और सच्चे आशीर्वाद की शक्ति को दर्शाती प्रेरणादायक कथा।",
      htmlContent: `
        <h2>1. पाठ-परिचय एवं कथा-सार</h2>
        <p><strong>'एक आशीर्वाद'</strong> मानवीय संवेदना और सद्भाव पर आधारित एक मर्मस्पर्शी कहानी है। यह कथा बताती है कि किसी बुजुर्ग, असहाय या जरूरतमंद व्यक्ति की निस्वार्थ मदद करने पर हृदय से निकला एक सच्चा आशीर्वाद धन-दौलत और दिखावे से कहीं अधिक मूल्यवान होता है।</p>
        <ul>
          <li>परोपकार और विनम्रता के नैतिक मूल्य को जीवन से जोड़ना।</li>
          <li>कथा में आए विशेषण और भाववाचक संज्ञा शब्दों की पहचान करना।</li>
        </ul>

        <h2>2. मुख्य मूल्य एवं व्याकरण तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>शब्द</th>
              <th>शब्द-भेद / निर्माण</th>
              <th>अर्थ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">आशीर्वाद</span></td>
              <td>भाववाचक संज्ञा (आशीः + वाद = विसर्ग संधि)</td>
              <td>मंगलकामना, शुभाशीष</td>
            </tr>
            <tr>
              <td><span class="note-formula">कृतज्ञता</span></td>
              <td>कृतज्ञ + ता (भाववाचक संज्ञा)</td>
              <td>उपकार मानने का भाव</td>
            </tr>
            <tr>
              <td><span class="note-formula">निस्वार्थ</span></td>
              <td>निः + स्वार्थ (विसर्ग संधि)</td>
              <td>बिना किसी स्वार्थ के</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कहानी का जीवन-दर्शन</span>
          <p>सच्चा सुख पाने में नहीं, देने में है। जब हम बिना किसी प्रतिफल की अपेक्षा के किसी के काम आते हैं, तो मन में अपार शांति और आत्मबल जन्म लेता है।</p>
        </div>

        <h2>3. हल किए गए प्रश्न</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — मूल्यपरक प्रश्न</span>
          <p><strong>प्रश्न:</strong> किसी भी व्यक्ति के दिए हुए आशीर्वाद का जीवन में क्या महत्व होता है?</p>
          <p><strong>उत्तर:</strong> हृदय से निकला आशीर्वाद सकारात्मक ऊर्जा, आत्मविश्वास और कठिन परिस्थितियों से लड़ने का नैतिक संबल प्रदान करता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — वर्तनी सुधार (Spelling Check)</span>
          <p>अशुद्ध: <del>आर्शीवाद</del> | शुद्ध: <span class="note-formula">आशीर्वाद</span> (यहाँ 'र्' रेफ 'व' के ऊपर लगता है, 'श' के ऊपर नहीं!)</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — विलोम शब्द</span>
          <p>कृतज्ञ × कृतघ्न | स्वार्थ × निस्वार्थ | आशीर्वाद × अभिशाप।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">वर्तनी सावधानी</span>
          <ul>
            <li>परीक्षा में <strong>'आशीर्वाद'</strong> की सही वर्तनी ('व' पर रेफ) लिखने का विशेष ध्यान रखें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "निम्नलिखित में से किस शब्द की वर्तनी (Spelling) पूर्णतः शुद्ध है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आर्शीवाद" },
            { id: "b", text: "आशीर्वाद" },
            { id: "c", text: "आशिर्वाद" },
            { id: "d", text: "अशीर्वाद" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "आशीः + वाद से 'आशीर्वाद' बनता है जिसमें दीर्घ 'ई' और 'व' के ऊपर रेफ (र्) होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'कृतज्ञ' शब्द का सही विलोम (Opposite) क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दयालु" },
            { id: "b", text: "कृतघ्न" },
            { id: "c", text: "विनम्र" },
            { id: "d", text: "सज्जन" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "किए गए उपकार को मानने वाला 'कृतज्ञ' तथा न मानने वाला 'कृतघ्न' कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "निस्वार्थ सेवा से प्राप्त आशीर्वाद दिखावटी उपहारों से अधिक मूल्यवान होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। निस्वार्थ सहायता से प्राप्त मंगलकामना मन को सच्चा संतोष देती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पाठ के अनुसार सच्चे आशीर्वाद और परोपकार से जुड़े सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "परोपकार बिना किसी लालच के किया जाता है" },
            { id: "b", text: "बड़ों का सम्मान और असहायों की मदद मानवीय धर्म है" },
            { id: "c", text: "'निस्वार्थ' में विसर्ग संधि (निः + स्वार्थ) है" },
            { id: "d", text: "मदद करने से पहले हमेशा धन माँगना चाहिए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) कहानी के नैतिक संदेश और व्याकरण को सही दर्शाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'आशीर्वाद' शब्द का सही संधि-विच्छेद और संधि भेद कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आशी + रवाद (स्वर संधि)" },
            { id: "b", text: "आशिः + वाद (व्यंजन संधि)" },
            { id: "c", text: "आशीः + वाद (विसर्ग संधि)" },
            { id: "d", text: "आश + ईर्वाद (गुण संधि)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "विसर्ग संधि के नियमानुसार 'आशीः + वाद' में विसर्ग का 'र्' (रेफ) होकर 'आशीर्वाद' बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखित में से किस विकल्प के दोनों शब्द 'भाववाचक संज्ञा' के सही उदाहरण हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बुजुर्ग और उपहार" },
            { id: "b", text: "धन और दौलत" },
            { id: "c", text: "शांति और व्यक्ति" },
            { id: "d", text: "कृतज्ञता और विनम्रता" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'कृतज्ञता' (उपकार मानने का भाव) तथा 'विनम्रता' (नम्र होने का भाव) दोनों भाववाचक संज्ञाएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथन (A): किसी असहाय व्यक्ति की निस्वार्थ सहायता करने से मिला सच्चा आशीर्वाद कठिन समय में आत्मबल देता है। कारण (R): जब हम बिना किसी प्रतिफल की अपेक्षा के किसी के काम आते हैं, तो मन में सकारात्मक ऊर्जा और आंतरिक शांति जन्म लेती है।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A और R दोनों सही हैं, तथा R, A की सही व्याख्या करता है" },
            { id: "b", text: "A और R दोनों सही हैं, किंतु R, A की सही व्याख्या नहीं करता है" },
            { id: "c", text: "A सही है, किंतु R गलत है" },
            { id: "d", text: "A गलत है, किंतु R सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "कहानी का जीवन-दर्शन यही है कि सच्चा सुख देने में है और हृदय से निकला आशीर्वाद नैतिक संबल प्रदान करता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'आशीर्वाद' शब्द का सही विलोम 'वरदान' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। 'आशीर्वाद' का सटीक विलोम 'अभिशाप' होता है, जबकि 'वरदान' इसका समानार्थी है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "व्याकरण और पाठ के मूल भाव के अनुसार सही विकल्प चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'स्वार्थ' शब्द का विलोम 'निस्वार्थ' है" },
            { id: "b", text: "'आशीर्वाद' की शुद्ध वर्तनी में 'र्' रेफ 'श' के ऊपर लगाया जाता है" },
            { id: "c", text: "सच्चा सुख वस्तुएँ बटोरने में नहीं, बल्कि निःस्वार्थ सेवा करने में है" },
            { id: "d", text: "'कृतज्ञता' शब्द 'कृतज्ञ' विशेषण में 'ता' प्रत्यय जोड़कर बना है" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (c), और (d) सही हैं; 'आशीर्वाद' में रेफ 'व' के ऊपर लगता है, 'श' के ऊपर नहीं (b गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "हरिद्वार (पत्र)",
      description:
        "यात्रा-वृत्तांत आधारित अनौपचारिक पत्र — हरिद्वार की सांस्कृतिक विरासत, गंगा आरती, पर्यावरण-चेतना और पत्र-लेखन कला।",
      htmlContent: `
        <h2>1. पाठ-परिचय एवं पत्र-शैली</h2>
        <p><strong>'हरिद्वार'</strong> पाठ <strong>पत्र-विधा</strong> (Epistolary form) में लिखा गया एक रोचक यात्रा-वृत्तांत है। इस पत्र के माध्यम से उत्तराखंड के प्रसिद्ध तीर्थ एवं सांस्कृतिक नगर हरिद्वार, <strong>हर की पौड़ी</strong>, शाम की भव्य <strong>गंगा आरती</strong>, पहाड़ों की तलहटी की शीतल हवा तथा नदियों को स्वच्छ रखने की जिम्मेदारी का सजीव वर्णन मिलता है।</p>
        <ul>
          <li>अनौपचारिक पत्र (Informal Letter) के सही प्रारूप को समझना।</li>
          <li>तीर्थ-स्थलों के ऐतिहासिक, भौगोलिक और पर्यावरणीय महत्व को जानना।</li>
        </ul>

        <h2>2. अनौपचारिक पत्र का प्रारूप (Letter Format)</h2>
        <table>
          <thead>
            <tr>
              <th>पत्र का भाग</th>
              <th>उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>प्रेषक का पता एवं दिनांक</strong></td>
              <td>हरिद्वार / छात्रावास कक्ष, दिनांक: ......</td>
            </tr>
            <tr>
              <td><strong>संबोधन व अभिवादन</strong></td>
              <td>आदरणीय पिताजी, सादर चरण-स्पर्श / प्रिय मित्र, सप्रेम नमस्ते</td>
            </tr>
            <tr>
              <td><strong>मुख्य विषय-वस्तु</strong></td>
              <td>कुशल-क्षेम तथा हरिद्वार की यात्रा, गंगा आरती और स्वच्छता का अनुभव</td>
            </tr>
            <tr>
              <td><strong>समापन व हस्ताक्षर</strong></td>
              <td>आपका आज्ञाकारी पुत्र / तुम्हारा मित्र — क. ख. ग.</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">सांस्कृतिक एवं पर्यावरणीय संदेश</span>
          <p>गंगा केवल एक नदी नहीं, भारतीय सभ्यता की जीवनरेखा है। तीर्थ स्थलों पर प्लास्टिक कचरा न फैलाना और जल को निर्मल रखना प्रत्येक यात्री का पहला धर्म है।</p>
        </div>

        <h2>3. हल किए गए प्रश्न</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — स्थान-परिचय</span>
          <p><strong>प्रश्न:</strong> हरिद्वार का नाम 'हरिद्वार' या 'हरद्वार' क्यों पड़ा माना जाता है और वहाँ का मुख्य आकर्षण क्या है?</p>
          <p><strong>उत्तर:</strong> इसे भगवान विष्णु (हरि) या शिव (हर) का द्वार माना जाता है जहाँ से गंगा हिमालय से निकलकर मैदानी भाग में प्रवेश करती हैं। 'हर की पौड़ी' की संध्याकालीन दीपों वाली गंगा आरती यहाँ का प्रमुख आकर्षण है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — विधा पहचान</span>
          <p><strong>प्रश्न:</strong> यदि आप अपने किसी मित्र को किसी दर्शनीय स्थान की सैर के बारे में लिखें, तो वह किस प्रकार का पत्र होगा?</p>
          <p><strong>उत्तर:</strong> यह <span class="note-formula">अनौपचारिक पत्र (व्यक्तिगत पत्र)</span> होगा, क्योंकि यह सगे-संबंधियों या मित्रों को लिखा जाता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — विशेषण-विशेष्य</span>
          <p>निर्मल जल (निर्मल = विशेषण, जल = विशेष्य) | पावन नगरी (पावन = विशेषण, नगरी = विशेष्य)।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">पत्र लेखन नियम</span>
          <ul>
            <li>आधुनिक CBSE प्रारूप में पता, दिनांक, संबोधन, विषय-वस्तु और समापन सभी बाईं ओर (left-aligned) लिखे जाते हैं।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "गंगा नदी हिमालय पर्वत से निकलकर मैदानी भाग में किस प्रमुख तीर्थ नगर के पास प्रवेश करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जयपुर" },
            { id: "b", text: "हरिद्वार" },
            { id: "c", text: "भोपाल" },
            { id: "d", text: "पुणे" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "गंगोत्री से निकलने वाली गंगा देवप्रयाग व ऋषिकेश होते हुए हरिद्वार में मैदानी भाग में प्रवेश करती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मित्र या माता-पिता को लिखा जाने वाला यात्रा-वर्णन पत्र किस श्रेणी में आता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "व्यापारिक पत्र" },
            { id: "b", text: "सरकारी परिपत्र" },
            { id: "c", text: "अनौपचारिक पत्र" },
            { id: "d", text: "संपादकीय पत्र" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "परिवार और मित्रों को लिखे जाने वाले व्यक्तिगत पत्र अनौपचारिक पत्र कहलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हर की पौड़ी हरिद्वार का एक प्रसिद्ध और ऐतिहासिक गंगा घाट है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। हर की पौड़ी पर प्रतिदिन संध्या समय भव्य गंगा आरती होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अनौपचारिक पत्र लिखते समय किन बातों का ध्यान रखना आवश्यक है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सटीक दिनांक और प्रेषक का पता लिखना" },
            { id: "b", text: "रिश्ते के अनुसार उचित संबोधन एवं अभिवादन" },
            { id: "c", text: "सहज, आत्मीय और स्पष्ट भाषा का प्रयोग" },
            { id: "d", text: "अत्यधिक कठिन कानूनी शब्दावली का प्रयोग" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) अच्छे अनौपचारिक पत्र की पहचान हैं; कानूनी शब्दावली औपचारिक पत्रों में होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "हरिद्वार की यात्रा के दौरान 'हर की पौड़ी' पर शाम के समय कौन-सा भव्य दृश्य यात्रियों का मन मोह लेता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नौका दौड़ प्रतियोगिता" },
            { id: "b", text: "दीपों के साथ होने वाली संध्याकालीन गंगा आरती" },
            { id: "c", text: "रेलवे इंजन प्रदर्शनी" },
            { id: "d", text: "रेगिस्तानी ऊँट मेला" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "हर की पौड़ी पर संध्या के समय दीपों, मंत्रोच्चार और घंटानाद के साथ होने वाली गंगा आरती हरिद्वार का प्रमुख आकर्षण है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'निर्मल जल' और 'पावन नगरी' में क्रमशः 'निर्मल' तथा 'पावन' शब्द व्याकरण की दृष्टि से क्या हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्रियापद" },
            { id: "b", text: "सर्वनाम" },
            { id: "c", text: "विशेषण (जो 'जल' और 'नगरी' विशेष्यों की विशेषता बताते हैं)" },
            { id: "d", text: "विस्मयादिबोधक अव्यय" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'निर्मल' (जल की विशेषता) और 'पावन' (नगरी की विशेषता) गुणवाचक विशेषण हैं, जबकि 'जल' व 'नगरी' विशेष्य हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आधुनिक CBSE पत्र-लेखन प्रारूप के अनुसार अनौपचारिक पत्र में प्रेषक का पता, दिनांक, संबोधन, विषय-वस्तु और समापन किस ओर रखे जाते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पता दाईं ओर और समापन पृष्ठ के बीच में" },
            { id: "b", text: "दिनांक सबसे नीचे और पता सबसे अंत में" },
            { id: "c", text: "संबोधन और विषय-वस्तु दाईं ओर" },
            { id: "d", text: "सभी अंग बाईं ओर (left-aligned) एक सीध में" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "आधुनिक CBSE प्रारूप में पता, दिनांक, संबोधन, मुख्य भाग तथा समापन सभी पृष्ठ के बाईं ओर से प्रारंभ किए जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "'हरिद्वार' पत्र में केवल पर्यटन का आनंद वर्णित है; नदियों को स्वच्छ रखने या प्लास्टिक न फैलाने की कोई जिम्मेदारी नहीं बताई गई है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। पाठ में स्पष्ट पर्यावरण-चेतना दी गई है कि तीर्थ स्थलों पर प्लास्टिक कचरा न फैलाना और गंगा जल को निर्मल रखना प्रत्येक यात्री का धर्म है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'हरिद्वार' पाठ एवं पत्र-शैली के संबंध में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "हरिद्वार को भगवान विष्णु (हरि) अथवा शिव (हर) का द्वार माना जाता है" },
            { id: "b", text: "पत्र में प्रयुक्त विधा को 'पत्र-विधा' (Epistolary form) कहा जाता है" },
            { id: "c", text: "मित्र को लिखे जाने वाले पत्र में 'आदरणीय महोदय, सेवा में' लिखना आवश्यक है" },
            { id: "d", text: "पिताजी को अनौपचारिक पत्र में 'सादर चरण-स्पर्श' उपयुक्त अभिवादन है" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (d) सही हैं; 'महोदय' व 'सेवा में' औपचारिक/कार्यालयी पत्रों में प्रयुक्त होते हैं, मित्र को नहीं (c गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "कबीर के दोहे",
      description:
        "संत कबीरदास के नीति, मधुर वाणी, गुरु-महिमा, विनम्रता और आडंबर-त्याग से जुड़े अमर दोहे एवं उनका सप्रसंग भावार्थ।",
      htmlContent: `
        <h2>1. कवि परिचय एवं भक्ति-परंपरा</h2>
        <p><strong>संत कबीरदास</strong> हिंदी साहित्य की निर्गुण भक्तिधारा (ज्ञानाश्रयी शाखा) के महानतम संत कवि थे। उनकी वाणी <em>'बीजक'</em> (साखी, सबद, रमैनी) में संकलित है। उनकी भाषा को <strong>सधुक्कड़ी या पंचमेल खिचड़ी</strong> कहा जाता है क्योंकि उसमें अवधी, ब्रज, खड़ी बोली, राजस्थानी और पंजाबी शब्दों का स्वाभाविक मेल मिलता है।</p>

        <h2>2. प्रमुख दोहे एवं सटीक भावार्थ</h2>
        <table>
          <thead>
            <tr>
              <th>दोहा (मुख्य भाव)</th>
              <th>जीवन-संदेश (Interpretation)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>"ऐसी बानी बोलिए, मन का आपा खोय।<br/>औरन को सीतल करे, आपहुँ सीतल होय।।"</strong></td>
              <td>अहंकार ('आपा') त्यागकर इतनी मधुर वाणी बोलनी चाहिए कि सुनने वालों के साथ-साथ स्वयं के मन को भी शांति मिले।</td>
            </tr>
            <tr>
              <td><strong>"गुरु गोविंद दोऊ खड़े, काके लागूँ पाँय।<br/>बलिहारी गुरु आपने, गोविंद दियो बताय।।"</strong></td>
              <td>सच्चे गुरु की महिमा ईश्वर से भी बढ़कर मानी गई है क्योंकि गुरु ही ईश्वर और सत्य का मार्ग दिखाते हैं।</td>
            </tr>
            <tr>
              <td><strong>"बुरा जो देखन मैं चला, बुरा न मिलिया कोय।<br/>जो दिल खोजा आपना, मुझसा बुरा न कोय।।"</strong></td>
              <td>दूसरों में दोष ढूँढ़ने से पहले आत्मनिरीक्षण (self-reflection) करना चाहिए।</td>
            </tr>
            <tr>
              <td><strong>"काल्ह करै सो आज कर, आज करै सो अब।<br/>पल में परलय होएगी, बहुरि करैगो कब।।"</strong></td>
              <td>आलस्य छोड़कर समय का सदुपयोग करना चाहिए; शुभ कार्य तुरंत कर लेना चाहिए।</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">दोहा छंद की संरचना (Metre Rule)</span>
          <p><strong>दोहा</strong> एक अर्धसममात्रिक छंद है। इसके पहले और तीसरे चरण में <span class="note-formula">13-13 मात्राएँ</span> तथा दूसरे और चौथे चरण में <span class="note-formula">11-11 मात्राएँ</span> होती हैं (कुल 24 मात्राएँ प्रति पंक्ति)।</p>
        </div>

        <h2>3. हल किए गए प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — भाषा एवं अलंकार</span>
          <p><strong>प्रश्न:</strong> <em>"बलिहारी गुरु आपने..."</em> तथा <em>"बुरा जो देखन..."</em> में कौन-सा अलंकार दिखाई देता है?</p>
          <p><strong>उत्तर:</strong> <em>'गुरु गोविंद'</em> में 'ग' वर्ण की आवृत्ति से <strong>अनुप्रास अलंकार</strong> है। साथ ही कबीर की भाषा सीधी, अनुभवजन्य और दोटूक है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — शब्दार्थ (तद्भव से मानक हिंदी)</span>
          <p>बानी = वाणी | सीतल = शीतल | आपा = अहंकार | काल्ह = कल | बहुरि = फिर।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — व्यावहारिक जीवन में उपयोग</span>
          <p>विद्यार्थी परीक्षा की तैयारी अंतिम दिन पर न टालें—<em>"काल्ह करै सो आज कर"</em> का यही व्यावहारिक अर्थ है।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <ul>
            <li>कबीर की भाषा: <strong>सधुक्कड़ी / पंचमेल खिचड़ी</strong>; छंद: <strong>दोहा (13, 11 मात्राएँ)</strong>।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "कबीर के दोहे — शब्दार्थ एवं छंद त्वरित कार्ड",
          description: "दोहा छंद मात्राएँ, सधुक्कड़ी शब्दावली और प्रमुख अलंकार।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति कार्ड</h2>
            <ul>
              <li><strong>छंद:</strong> दोहा — विषम चरण (1, 3): 13 मात्राएँ; सम चरण (2, 4): 11 मात्राएँ।</li>
              <li><strong>प्रमुख तद्भव शब्द:</strong> बानी (वाणी), सीतल (शीतल), पाँय (पैर), काल्ह (कल), परलय (प्रलय)।</li>
              <li><strong>संदेश:</strong> मधुर वाणी, समय-प्रबंधन, आत्मनिरीक्षण, गुरु-सम्मान।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'ऐसी बानी बोलिए, मन का आपा खोय' पंक्ति में 'आपा' शब्द का क्या अर्थ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धन-दौलत" },
            { id: "b", text: "अहंकार / घमंड" },
            { id: "c", text: "भोजन" },
            { id: "d", text: "मित्रता" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "यहाँ 'आपा खोना' का अर्थ अपने मन का अहंकार त्यागकर विनम्रता से बोलना है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "दोहा छंद के पहले और तीसरे चरण में कितनी-कितनी मात्राएँ होती हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11-11 मात्राएँ" },
            { id: "b", text: "13-13 मात्राएँ" },
            { id: "c", text: "16-16 मात्राएँ" },
            { id: "d", text: "24-24 मात्राएँ" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "दोहा अर्धसममात्रिक छंद है: 1 व 3 चरण में 13-13 मात्राएँ तथा 2 व 4 चरण में 11-11 मात्राएँ होती हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "संत कबीरदास की भाषा को साहित्य में 'सधुक्कड़ी' या 'पंचमेल खिचड़ी' कहा जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। कई क्षेत्रीय बोलियों के शब्दों के मेल के कारण उनकी भाषा को सधुक्कड़ी/पंचमेल खिचड़ी कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कबीरदास के दोहों से मिलने वाली सही शिक्षाएँ चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सदैव मीठी और अहंकार-रहित वाणी बोलनी चाहिए" },
            { id: "b", text: "दूसरों की निंदा करने के बजाय स्वयं के दोष सुधारने चाहिए" },
            { id: "c", text: "समय का मूल्य समझकर काम को कल पर नहीं टालना चाहिए" },
            { id: "d", text: "बाहरी दिखावा और घमंड ही सबसे बड़ा धर्म है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) कबीर के दोहों के मूल उपदेश हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'गुरु गोविंद दोऊ खड़े, काके लागूँ पाँय' दोहे में कबीरदास ने सबसे पहले किसके चरण स्पर्श करने और बलिहारी जाने का भाव व्यक्त किया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "धनवान राजा के" },
            { id: "b", text: "सच्चे गुरु के, क्योंकि गुरु ने ही ईश्वर का मार्ग बताया" },
            { id: "c", text: "केवल अपने मित्रों के" },
            { id: "d", text: "पड़ोसी के" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "कबीरदास गुरु की महिमा को ईश्वर से भी ऊपर मानते हैं क्योंकि सच्चे गुरु ही गोविंद (परमात्मा) की पहचान कराते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'गुरु गोविंद दोऊ खड़े' वाक्यांश में 'ग' वर्ण की क्रमशः आवृत्ति होने से कौन-सा अलंकार है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "यमक अलंकार" },
            { id: "b", text: "उत्प्रेक्षा अलंकार" },
            { id: "c", text: "अनुप्रास अलंकार" },
            { id: "d", text: "अतिशयोक्ति अलंकार" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "जब एक ही व्यंजन वर्ण ('ग') की एक से अधिक बार आवृत्ति होती है, तो वहाँ अनुप्रास अलंकार होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथन (A): कबीर कहते हैं कि 'बुरा जो देखन मैं चला, बुरा न मिलिया कोय। जो दिल खोजा आपना, मुझसा बुरा न कोय।' कारण (R): दूसरों की कमियाँ निकालने के बजाय आत्मनिरीक्षण करने से मनुष्य अपने वास्तविक दोषों को पहचानकर स्वयं में सुधार कर सकता है।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A और R दोनों सही हैं, तथा R, A की सही व्याख्या करता है" },
            { id: "b", text: "A और R दोनों सही हैं, किंतु R, A की सही व्याख्या नहीं करता है" },
            { id: "c", text: "A सही है, किंतु R गलत है" },
            { id: "d", text: "A गलत है, किंतु R सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "कबीर आत्मनिरीक्षण (self-reflection) को सर्वोत्तम सुधार का मार्ग मानते हैं; इसी भाव से यह दोहा रचा गया है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "दोहा एक सममात्रिक छंद है जिसके चारों चरणों में समान रूप से 16-16 मात्राएँ होती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। दोहा अर्धसममात्रिक छंद है: इसके प्रथम व तृतीय चरण में 13-13 मात्राएँ तथा द्वितीय व चतुर्थ चरण में 11-11 मात्राएँ होती हैं (चौपाई में 16-16 मात्राएँ होती हैं)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कबीरदास और उनके दोहों की भाषा के संबंध में सही तथ्य चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कबीर की रचनाएँ 'बीजक' (साखी, सबद, रमैनी) में संकलित हैं" },
            { id: "b", text: "तद्भव शब्द 'सीतल' का मानक रूप 'शीतल' और 'काल्ह' का 'कल' है" },
            { id: "c", text: "कबीर सगुण भक्ति के बजाय निर्गुण भक्तिधारा (ज्ञानाश्रयी शाखा) के प्रमुख संत कवि थे" },
            { id: "d", text: "कबीर ने 'काल्ह करै सो आज कर' में आलस्य करके काम टालने की सलाह दी है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) प्रामाणिक साहित्यिक व भाषिक तथ्य हैं; 'काल्ह करै सो आज कर' समय का सदुपयोग कर तुरंत कार्य करने की प्रेरणा देता है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "एक टोकरी भर मिट्टी",
      description:
        "माधवराव सप्रे (1901) की ऐतिहासिक हिंदी कहानी — एक गरीब विधवा के स्वाभिमान और मातृभूमि-ममता के आगे ज़मींदार का हृदय-परिवर्तन।",
      htmlContent: `
        <h2>1. ऐतिहासिक महत्व एवं कथा-सार</h2>
        <p><strong>पंडित माधवराव सप्रे</strong> द्वारा रचित और सन् 1901 में 'छत्तीसगढ़ मित्र' में प्रकाशित <strong>'एक टोकरी भर मिट्टी'</strong> को हिंदी की प्रथम मौलिक कहानियों में गिना जाता है। एक धनी ज़मींदार अपने महल का आँगन बढ़ाने के लिए पड़ोस की एक निर्धन विधवा की झोंपड़ी पर बलपूर्वक कब्जा कर लेता है।</p>
        <p>विधवा केवल इतनी विनती करती है कि उसे अपनी झोंपड़ी से <strong>एक टोकरी भर मिट्टी</strong> ले जाने दी जाए ताकि वह उसी से चूल्हा बनाकर रोटी सेक सके (क्योंकि उसकी पोती ने दूसरे स्थान की मिट्टी पर बनी रोटी खाने से इनकार कर दिया था)। जब टोकरी भर जाती है, तो वह ज़मींदार से टोकरी उठवाने को कहती है। शक्तिशाली ज़मींदार टोकरी नहीं उठा पाता। तब बुढ़िया का मार्मिक कथन—<em>"आपसे एक टोकरी भर मिट्टी नहीं उठती, तो इस झोंपड़ी में तो हजारों टोकरी मिट्टी है, उसका भार आप जन्मभर कैसे उठा पाएँगे?"</em>—ज़मींदार की आँखें खोल देता है और वह झोंपड़ी वापस कर देता है।</p>

        <h2>2. पात्र एवं संदेश तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>तत्व</th>
              <th>विश्लेषण (Analysis)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>निर्धन विधवा</strong></td>
              <td>स्वाभिमानी, सत्यनिष्ठ, अपनी मातृभूमि/घर की मिट्टी से गहरा भावनात्मक जुड़ाव रखने वाली</td>
            </tr>
            <tr>
              <td><strong>ज़मींदार</strong></td>
              <td>प्रारंभ में लोभी व अहंकारी, पर अंत में नैतिक विवेक जागने पर पश्चाताप से झोंपड़ी लौटा देता है</td>
            </tr>
            <tr>
              <td><strong>प्रतीक (Symbolism)</strong></td>
              <td>'एक टोकरी भर मिट्टी' अन्याय और पाप के असहनीय नैतिक बोझ का प्रतीक है</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कहानी का मुख्य संदेश</span>
          <p>सत्ता और धन से कमजोर का हक छीना जा सकता है, लेकिन सत्य, नैतिक साहस और स्वाभिमान अंततः बड़े से बड़े अन्यायी का हृदय बदल देता है।</p>
        </div>

        <h2>3. हल किए गए प्रश्न</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — मर्मस्पर्शी संवाद</span>
          <p><strong>प्रश्न:</strong> ज़मींदार एक टोकरी भर मिट्टी क्यों नहीं उठा सका और बुढ़िया ने इससे क्या सीख दी?</p>
          <p><strong>उत्तर:</strong> मिट्टी गीली और भारी थी तथा संभवतः अपराधबोध भी उसे जकड़ रहा था। बुढ़िया ने कहा कि जब एक टोकरी मिट्टी का भार नहीं उठता, तो पूरी झोंपड़ी की हजारों टोकरी मिट्टी (अन्याय) का पाप आप जीवनभर कैसे ढोएँगे?</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — कारण स्पष्टीकरण</span>
          <p><strong>प्रश्न:</strong> विधवा ने ज़मींदार से एक टोकरी मिट्टी क्यों माँगी थी?</p>
          <p><strong>उत्तर:</strong> उसकी छोटी पोती ने पुरानी झोंपड़ी की याद में भोजन त्याग दिया था; दादी ने सोचा कि पुरानी झोंपड़ी की मिट्टी से चूल्हा बनाने पर शायद पोती रोटी खा लेगी।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — मुहावरा</span>
          <p><strong>आँखें खुलना</strong> (होश आना / वास्तविकता का ज्ञान होना) — बुढ़िया की बात सुनकर ज़मींदार की आँखें खुल गईं।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">प्रमुख तथ्य</span>
          <ul>
            <li>लेखक: <strong>माधवराव सप्रे</strong> (प्रकाशन: 1901, 'छत्तीसगढ़ मित्र' पत्रिका)।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'एक टोकरी भर मिट्टी' कहानी के लेखक कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उदयशंकर भट्ट" },
            { id: "b", text: "माधवराव सप्रे" },
            { id: "c", text: "हरिशंकर परसाई" },
            { id: "d", text: "जयशंकर प्रसाद" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पंडित माधवराव सप्रे द्वारा 1901 में लिखी गई यह कहानी हिंदी की शुरुआती श्रेष्ठ कहानियों में से एक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "विधवा बुढ़िया के किस कथन ने ज़मींदार का हृदय परिवर्तित कर दिया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आप मुझे बहुत सारा सोना दे दीजिए" },
            { id: "b", text: "जब आपसे एक टोकरी मिट्टी नहीं उठती, तो झोंपड़ी की हजारों टोकरी मिट्टी का भार कैसे उठाएँगे?" },
            { id: "c", text: "मैं आपके विरुद्ध राजा के पास जाऊँगी" },
            { id: "d", text: "यह मिट्टी सोना बन जाएगी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "इस नैतिक प्रश्न ने ज़मींदार को अन्याय के बोझ का एहसास कराया और उसने झोंपड़ी लौटा दी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "ज़मींदार कहानी के अंत में विधवा को उसकी झोंपड़ी वापस नहीं करता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। पश्चाताप और क्षमा-याचना के साथ ज़मींदार विधवा को उसकी झोंपड़ी सम्मानपूर्वक लौटा देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'एक टोकरी भर मिट्टी' कहानी के संदर्भ में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "विधवा का अपनी झोंपड़ी की मिट्टी से गहरा भावनात्मक संबंध था" },
            { id: "b", text: "कहानी अन्याय और अहंकार पर सत्य व नैतिकता की जीत दिखाती है" },
            { id: "c", text: "विधवा अपनी पोती के लिए चूल्हा बनाने हेतु मिट्टी माँगती है" },
            { id: "d", text: "ज़मींदार बिना किसी प्रयास के टोकरी सिर पर रख लेता है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) कहानी की मुख्य घटनाओं और संदेश को दर्शाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सन् 1901 में प्रकाशित माधवराव सप्रे की ऐतिहासिक कहानी 'एक टोकरी भर मिट्टी' किस पत्रिका में छपी थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सरस्वती" },
            { id: "b", text: "हंस" },
            { id: "c", text: "छत्तीसगढ़ मित्र" },
            { id: "d", text: "धर्मयुग" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पंडित माधवराव सप्रे की यह प्रसिद्ध कहानी सन् 1901 में 'छत्तीसगढ़ मित्र' पत्रिका में प्रकाशित हुई थी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "\"बुढ़िया की मार्मिक बात सुनकर ज़मींदार की आँखें खुल गईं\" — वाक्य में 'आँखें खुलना' मुहावरे का सही अर्थ क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "नींद से जागकर टहलने जाना" },
            { id: "b", text: "होश आना या वास्तविकता व अपनी भूल का ज्ञान होना" },
            { id: "c", text: "अत्यधिक क्रोधित हो जाना" },
            { id: "d", text: "आँखों की रोशनी कम होना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'आँखें खुलना' का अर्थ भ्रम या अज्ञान दूर होकर सत्य का बोध होना (होश आना) है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कहानी में 'एक टोकरी भर मिट्टी' मुख्यतः किस गहरे प्रतीकात्मक अर्थ को प्रकट करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खेती में उपजाऊ खाद की कमी को" },
            { id: "b", text: "महल बनाने के लिए ईंटों की आवश्यकता को" },
            { id: "c", text: "ज़मींदार की शारीरिक कमजोरी के मज़ाक को" },
            { id: "d", text: "अन्याय और पाप के उस नैतिक बोझ को, जिसे शक्तिशाली व्यक्ति भी अंतरात्मा जागने पर सहन नहीं कर पाता" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "गीली भारी मिट्टी की टोकरी से बुढ़िया यह बोध कराती है कि जब एक टोकरी मिट्टी नहीं उठती तो अन्याय से हथियाई गई हजारों टोकरी मिट्टी का पाप जीवनभर कैसे उठेगा।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "निर्धन विधवा ने ज़मींदार से एक टोकरी मिट्टी इसलिए माँगी थी ताकि वह उसे बाज़ार में बेचकर धन कमा सके।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। उसकी छोटी पोती ने पुरानी झोंपड़ी की याद में दूसरे स्थान पर भोजन त्याग दिया था; दादी उसी मिट्टी से चूल्हा बनाकर पोती के लिए रोटी सेकना चाहती थी।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'एक टोकरी भर मिट्टी' कहानी के साहित्यिक व वैचारिक पक्ष से जुड़े सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "इसे हिंदी की प्रथम मौलिक कहानियों में से एक माना जाता है" },
            { id: "b", text: "सत्य, स्वाभिमान और नैतिक साहस बड़े से बड़े अन्यायी का हृदय बदल सकते हैं" },
            { id: "c", text: "अंत में ज़मींदार पश्चाताप किए बिना महल की दीवार और ऊँची कर देता है" },
            { id: "d", text: "ज़मींदार ने अपने महल का आँगन बढ़ाने के लिए विधवा की झोंपड़ी पर बलपूर्वक कब्जा किया था" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (d) कहानी के यथार्थ को दर्शाते हैं; अंत में ज़मींदार का हृदय-परिवर्तन होता है और वह झोंपड़ी वापस कर देता है (c गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "मत बाँधो (कविता)",
      description:
        "प्रकृति, कल्पना, विचारों और सृजनात्मकता की स्वतंत्रता का आह्वान करती प्रेरणादायक कविता।",
      htmlContent: `
        <h2>1. कविता का परिचय एवं मूल भाव</h2>
        <p><strong>'मत बाँधो'</strong> कविता मनुष्य को जड़ रूढ़ियों, संकीर्ण सीमाओं और स्वार्थी बंधनों को तोड़ने का संदेश देती है। जिस प्रकार बहती हवा, उफनती नदी, ऊँचे उड़ते पक्षी और खुली कल्पना को किसी दीवार या पिंजरे में कैद नहीं किया जा सकता, उसी प्रकार मानव के स्वतंत्र विचारों और सृजनशीलता को भी बाँधकर नहीं रखना चाहिए।</p>
        <ul>
          <li>स्वतंत्रता और प्रगतिशील चिंतन का महत्व समझना।</li>
          <li>कविता में प्रयुक्त निषेधवाचक (Imperative/Prohibitive) वाक्य-शैली का विश्लेषण।</li>
        </ul>

        <h2>2. प्रतीकों की तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>प्रतीक (Symbol)</th>
              <th>कविता में अर्थ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>नदी / धारा</strong></td>
              <td>निरंतर प्रगति और बाधाओं को पार कर आगे बढ़ने का संकल्प</td>
            </tr>
            <tr>
              <td><strong>पक्षी / पवन</strong></td>
              <td>मुक्ति, स्वच्छंद उड़ान और असीम आकाश की चाह</td>
            </tr>
            <tr>
              <td><strong>बंधन / दीवार</strong></td>
              <td>रूढ़िवादिता, संकीर्ण सोच और विकास में बाधक नियम</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">केंद्रीय संदेश</span>
          <p>सृजन और जीवन तभी खिलते हैं जब उन्हें मुक्त वातावरण मिले। अनुशासन और मर्यादा आवश्यक हैं, किंतु अन्यायपूर्ण बंधन विकास को रोकते हैं।</p>
        </div>

        <h2>3. हल किए गए प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — भाव स्पष्ट कीजिए</span>
          <p><strong>प्रश्न:</strong> कवि ने नदियों, हवाओं या विचारों को न बाँधने का आग्रह क्यों किया है?</p>
          <p><strong>उत्तर:</strong> क्योंकि प्रवाह और गतिशीलता ही जीवन की पहचान है। बंध जाने पर पानी सड़ जाता है और विचार कुंठित हो जाते हैं।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — वाक्य प्रकार (व्याकरण)</span>
          <p><strong>"मत बाँधो"</strong> किस प्रकार का वाक्य है? — <span class="note-formula">निषेधवाचक / आज्ञार्थक वाक्य</span> (जहाँ किसी कार्य को न करने का निर्देश या आग्रह हो)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — पर्यायवाची</span>
          <p>पवन: वायु, समीर, अनिल | गगन: आकाश, नभ, अंबर।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">लेखन टिप</span>
          <ul>
            <li>प्रतीकात्मक शब्दों (हवा, नदी, पंख) की व्याख्या करते समय 'प्रगति' और 'वैचारिक स्वतंत्रता' का उल्लेख जरूर करें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'मत बाँधो' कविता मुख्य रूप से किस भावना का समर्थन करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस्य और निष्क्रियता" },
            { id: "b", text: "स्वतंत्रता, गतिशीलता और मुक्त सृजनशीलता" },
            { id: "c", text: "सभी नदियों का प्रवाह रोक देना" },
            { id: "d", text: "केवल पुरानी रूढ़ियों से चिपके रहना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "कविता विचारों, प्रकृति और कल्पना की स्वच्छंद उड़ान व गतिशीलता का समर्थन करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अनिल' शब्द निम्नलिखित में से किसका पर्यायवाची है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आग (अग्नि)" },
            { id: "b", text: "हवा (पवन)" },
            { id: "c", text: "जल" },
            { id: "d", text: "पर्वत" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'अनिल' का अर्थ हवा/पवन होता है, जबकि 'अनल' का अर्थ आग होता है (श्रुतिसम भिन्नार्थक शब्द)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मत बाँधो' वाक्य में निषेध का भाव निहित है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। 'मत' शब्द किसी कार्य को रोकने या न करने का निषेधवाचक संकेत देता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के प्रतीकों के आधार पर सही मिलान चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बहती नदी — निरंतर प्रगति का प्रतीक" },
            { id: "b", text: "पक्षी की उड़ान — स्वतंत्रता की चाह" },
            { id: "c", text: "दीवारें/पिंजरा — संकीर्ण बंधन" },
            { id: "d", text: "जड़ता — सर्वोच्च प्रगति का प्रतीक" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) कविता के प्रतीकात्मक अर्थों को सही रूप से व्यक्त करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अर्थ की दृष्टि से 'मत बाँधो' किस प्रकार का वाक्य है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रश्नवाचक वाक्य" },
            { id: "b", text: "संदेहवाचक वाक्य" },
            { id: "c", text: "निषेधवाचक / आज्ञार्थक वाक्य" },
            { id: "d", text: "इच्छावाचक वाक्य" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'मत' अव्यय किसी कार्य को न करने का निर्देश या आग्रह दर्शाता है, इसलिए यह निषेधवाचक/आज्ञार्थक वाक्य है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखित में से किस विकल्प में केवल 'गगन' (आकाश) के सही पर्यायवाची शब्द दिए गए हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "समीर, अनल, पावक" },
            { id: "b", text: "आकाश, नभ, अंबर" },
            { id: "c", text: "सरिता, तटिनी, वारि" },
            { id: "d", text: "धरा, अचल, गिरि" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "आकाश, नभ और अंबर 'गगन' के पर्यायवाची हैं; 'अनल/पावक' आग के और 'वारि' जल का पर्यायवाची है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कथन (A): कवि नदियों की धारा, पवन और मानव विचारों को जड़ बंधनों में न बाँधने का आग्रह करता है। कारण (R): गतिशीलता और मुक्त वातावरण ही जीवन एवं सृजनशीलता को जीवित रखते हैं, जबकि अन्यायपूर्ण बंधन विकास को कुंठित कर देते हैं।",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A और R दोनों सही हैं, तथा R, A की सही व्याख्या करता है" },
            { id: "b", text: "A और R दोनों सही हैं, किंतु R, A की सही व्याख्या नहीं करता है" },
            { id: "c", text: "A सही है, किंतु R गलत है" },
            { id: "d", text: "A गलत है, किंतु R सही है" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "जैसे बंध जाने पर नदी का जल स्थिर होकर सड़ने लगता है, वैसे ही कठोर रूढ़ियाँ विचारों की सृजनशीलता को समाप्त कर देती हैं।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कविता के अनुसार, बहते हुए जल को बांधकर बिल्कुल स्थिर कर देने से वह सदैव ताजा और गतिशील बना रहता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। प्रवाह ही जीवन की पहचान है; बंध जाने पर पानी सड़ जाता है और विचार कुंठित हो जाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मत बाँधो' कविता और उसके व्याकरणिक तत्वों के संदर्भ में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'पवन', 'वायु', 'समीर' और 'अनिल' हवा के पर्यायवाची हैं" },
            { id: "b", text: "'अनल' और 'अनिल' दोनों का अर्थ बिल्कुल समान (हवा) होता है" },
            { id: "c", text: "कविता में पक्षी और पवन असीम आकाश की स्वच्छंद उड़ान के प्रतीक हैं" },
            { id: "d", text: "सृजन और जीवन को खिलने के लिए मुक्त किंतु मर्यादित वातावरण चाहिए" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (c), और (d) सही हैं; 'अनल' का अर्थ आग होता है जबकि 'अनिल' का अर्थ हवा होता है (b गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "नए मेहमान (एकांकी)",
      description:
        "उदयशंकर भट्ट का प्रसिद्ध हास्य-व्यंग्य एकांकी — महानगर के छोटे मकान, गर्मी की रात, अतिथि-सत्कार और आधुनिक शहरी जीवन की विडंबना।",
      htmlContent: `
        <h2>1. एकांकी विधा एवं कथावस्तु</h2>
        <p>सुप्रसिद्ध नाटककार <strong>उदयशंकर भट्ट</strong> द्वारा रचित <strong>'नए मेहमान'</strong> एक रोचक सामाजिक-हास्य एकांकी (One-act play) है। महानगर में एक छोटे-से मकान में रहने वाले <strong>विश्वनाथ</strong> और उनकी पत्नी <strong>रेवती</strong> भीषण गर्मी से परेशान हैं। ऊपर से छत पर सोने और पानी की किल्लत के बीच अचानक अनजान या दूर के मेहमान (बाबूलाल और नन्हेमल) आ धमकते हैं।</p>
        <p>मेहमानों के आने से उत्पन्न उहापोह, भारतीय 'अतिथि देवो भव' की मर्यादा बनाम छोटे घर की मजबूरी, तथा अंत में जब पता चलता है कि मेहमान गलत पते पर या किसी और के यहाँ आए थे—यह सब नाटक को अत्यंत मनोरंजक बना देता है।</p>

        <h2>2. प्रमुख पात्र एवं संवाद विश्लेषण</h2>
        <table>
          <thead>
            <tr>
              <th>पात्र</th>
              <th>चरित्र की विशेषता</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>विश्वनाथ</strong></td>
              <td>परेशान किंतु शिष्ट गृहस्वामी; गर्मी व जगह की तंगी से झुँझलाता है फिर भी सत्कार निभाने की कोशिश करता है</td>
            </tr>
            <tr>
              <td><strong>रेवती</strong></td>
              <td>व्यावहारिक और व्यस्त गृहिणी; रसोई, पानी और मेहमानदारी के बीच संतुलन बनाने की कोशिश करती है</td>
            </tr>
            <tr>
              <td><strong>नन्हेमल / बाबूलाल</strong></td>
              <td>बेफिक्र और बातूनी मेहमान, जिनकी उपस्थिति से हास्य-परिस्थिति बनती है</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">एकांकी की विशेषता (Elements of Ekanki)</span>
          <p><strong>एकांकी</strong> एक अंक का छोटा नाटक होता है जिसमें एक मुख्य घटना, सीमित पात्र, चुस्त संवाद (Dialogues) तथा रंगमंचीय संकेत (Stage directions) होते हैं।</p>
        </div>

        <h2>3. हल किए गए प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — शहरी जीवन की समस्या</span>
          <p><strong>प्रश्न:</strong> विश्वनाथ के घर में नए मेहमानों के आने से घबराहट क्यों हो गई?</p>
          <p><strong>उत्तर:</strong> महानगर का घर बहुत छोटा था, रात में भयंकर गर्मी थी, पानी की भी कमी थी और पहले से कोई पूर्व सूचना नहीं थी।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — हास्य का कारण</span>
          <p><strong>प्रश्न:</strong> एकांकी में हास्य कैसे उत्पन्न होता है?</p>
          <p><strong>उत्तर:</strong> जब पसीने से तर विश्वनाथ और रेवती किसी तरह अनजान मेहमानों की सेवा में जुटे रहते हैं और बाद में गलत घर में आ जाने जैसी विडंबनापूर्ण स्थिति सामने आती है, तो स्वाभाविक हास्य उत्पन्न होता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — विलोम व वचन</span>
          <p>अतिथि × मेज़बान (आतिथेय) | मेहमान (एकवचन/बहुवचन प्रयोग: मेहमान आए हैं)।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">याद रखें</span>
          <ul>
            <li>लेखक: <strong>उदयशंकर भट्ट</strong>; विधा: <strong>एकांकी (1 अंक का नाटक)</strong>; मुख्य पात्र: <strong>विश्वनाथ व रेवती</strong>।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'नए मेहमान' पाठ की साहित्यिक विधा क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "महाकाव्य" },
            { id: "b", text: "एकांकी (एक अंक का नाटक)" },
            { id: "c", text: "जीवनी" },
            { id: "d", text: "संस्मरण" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "उदयशंकर भट्ट द्वारा रचित 'नए मेहमान' एक प्रसिद्ध हास्य-व्यंग्य एकांकी है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'नए मेहमान' एकांकी में गृहस्वामी और उनकी पत्नी का नाम क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "विश्वनाथ और रेवती" },
            { id: "b", text: "रामनाथ और सुमित्रा" },
            { id: "c", text: "गोपाल और राधा" },
            { id: "d", text: "मोहन और कमला" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "विश्वनाथ और रेवती इस एकांकी के मुख्य दंपति पात्र हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "एकांकी में रंगमंचीय अभिनय के लिए संवादों की भूमिका अत्यंत महत्वपूर्ण होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। नाटक और एकांकी संवाद-प्रधान दृश्य काव्य हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'नए मेहमान' एकांकी से जुड़ी सही बातें चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "इसके लेखक उदयशंकर भट्ट हैं" },
            { id: "b", text: "इसमें बड़े शहरों के छोटे घरों और अनपेक्षित अतिथियों से जुड़ी स्थिति का चित्रण है" },
            { id: "c", text: "गर्मी और पानी की कमी से परेशानी बढ़ती है" },
            { id: "d", text: "यह एक अत्यंत दुखांत ऐतिहासिक युद्ध कथा है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) एकांकी की विषय-वस्तु को सटीकता से बताते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'नए मेहमान' एकांकी में भीषण गर्मी की रात को विश्वनाथ के घर बिना पूर्व सूचना के कौन-से दो अनजान मेहमान आ जाते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "रामप्रसाद और श्यामलाल" },
            { id: "b", text: "बाबूलाल और नन्हेमल" },
            { id: "c", text: "हरिदास और तुलसीदास" },
            { id: "d", text: "सुशील और रमेश" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "महानगर की तपती रात में बिना पूर्व सूचना के बाबूलाल और नन्हेमल नामक मेहमान विश्वनाथ के छोटे मकान में आ धमकते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अतिथि' शब्द का सही विलोम (Opposite) निम्नलिखित में से कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेहमान" },
            { id: "b", text: "अभ्यागत" },
            { id: "c", text: "आतिथेय (मेज़बान)" },
            { id: "d", text: "पाहुन" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'मेहमान', 'अभ्यागत' और 'पाहुन' अतिथि के पर्यायवाची हैं; 'आतिथेय' (मेज़बान) अतिथि का विलोम है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'नए मेहमान' एकांकी में मुख्य हास्य किस सामाजिक विडंबना से उत्पन्न होता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मेहमानों के पास अपने बड़े महल होने से" },
            { id: "b", text: "विश्वनाथ द्वारा मेहमानों को तुरंत पुलिस बुलाकर भगा देने से" },
            { id: "c", text: "रेवती के घर छोड़कर मायके चले जाने से" },
            { id: "d", text: "छोटे घर, गर्मी व जल-संकट के बीच 'अतिथि देवो भव' निभाने की जद्दोजहद और अंत में मेहमानों का गलत पते पर आ जाना खुलने से" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पसीने और अभाव में अनजान मेहमानों का सत्कार करते दंपती की खीझ और अंत में गलत घर में आने का रहस्य खुलना स्वाभाविक हास्य रचता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "एकांकी नाटक में सामान्यतः पाँच से सात लंबे अंक तथा सैकड़ों पात्र होते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। एकांकी केवल एक ही अंक का संक्षिप्त नाटक होता है जिसमें एक मुख्य घटना, सीमित पात्र और चुस्त संवाद होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "एकांकी विधा और 'नए मेहमान' पाठ के आधार पर सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "एकांकी में मंचन के लिए चुस्त संवाद और रंगमंचीय संकेत (Stage directions) अत्यंत महत्वपूर्ण होते हैं" },
            { id: "b", text: "एकांकी में रेवती की भूमिका अत्यंत व्यस्त, व्यावहारिक और संवेदनशील गृहिणी की है" },
            { id: "c", text: "'मेहमान' शब्द का बहुवचन प्रयोग 'मेहमानों ने भोजन किया' या 'मेहमान आए हैं' दोनों रूपों में होता है" },
            { id: "d", text: "कहानी की घटना कड़ाके की बर्फीली सर्दी के दिनों में एक विशाल हवेली में घटती है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) सही हैं; घटना भीषण गर्मी की रात में महानगर के एक छोटे तंग मकान में घटती है (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "आदमी का अनुपात (कविता)",
      description:
        "मनुष्य की सच्ची पहचान उसके बाहरी आकार, पद या संपत्ति से नहीं बल्कि उसके मानवीय गुणों, करुणा और संवेदना से होती है।",
      htmlContent: `
        <h2>1. कविता का परिचय एवं विषय-वस्तु</h2>
        <p><strong>'आदमी का अनुपात'</strong> एक गहन चिंतनपरक कविता है। आमतौर पर दुनिया किसी व्यक्ति को उसके कद, धन, पद या भौतिक उपलब्धियों के अनुपात में नापती है। इसके विपरीत कवि बताता है कि मनुष्य का वास्तविक 'अनुपात' (मूल्य/कद) उसकी ईमानदारी, मेहनत, करुणा, साहस और दूसरों के दुख को महसूस करने की क्षमता से तय होता है।</p>
        <ul>
          <li>'अनुपात' शब्द के गणितीय व मानवीय-सामाजिक अर्थों की तुलना।</li>
          <li>सच्चे मनुष्यत्व के गुणों का विश्लेषण।</li>
        </ul>

        <h2>2. बाहरी बनाम आंतरिक मूल्यांकन</h2>
        <table>
          <thead>
            <tr>
              <th>मापदंड</th>
              <th>भौतिक दृष्टि</th>
              <th>कवि की मानवीय दृष्टि</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>सफलता</strong></td>
              <td>बड़ा पद और असीमित संपत्ति</td>
              <td>चरित्र की दृढ़ता और कर्तव्यनिष्ठा</td>
            </tr>
            <tr>
              <td><strong>बड़प्पन</strong></td>
              <td>अहंकार व शक्ति प्रदर्शन</td>
              <td>संवेदना, विनम्रता और परोपकार</td>
            </tr>
            <tr>
              <td><strong>अनुपात (Ratio)</strong></td>
              <td>दो राशियों की तुलना</td>
              <td>मनुष्य के कर्म और आदर्शों का संतुलन</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कविता का सार</span>
          <p>यदि मनुष्य के भीतर संवेदना और न्यायप्रियता नहीं है, तो ऊँचे से ऊँचा पद भी उसे महान नहीं बना सकता। कर्म और सद्गुण ही आदमी को 'इंसान' बनाते हैं।</p>
        </div>

        <h2>3. हल किए गए प्रश्न</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — शीर्षक की सार्थकता</span>
          <p><strong>प्रश्न:</strong> कविता का शीर्षक <em>'आदमी का अनुपात'</em> क्यों रखा गया है?</p>
          <p><strong>उत्तर:</strong> जिस प्रकार गणित में अनुपात से दो चीजों का सही संबंध पता चलता है, उसी प्रकार जीवन में मनुष्य के विचार, वाणी और कर्म के बीच का संतुलन ही उसका सही मानवीय अनुपात बताता है।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — उपसर्ग/प्रत्यय अभ्यास</span>
          <p><strong>असमानता:</strong> अ (उपसर्ग) + समान (मूल शब्द) + ता (प्रत्यय) | <strong>मानवीयता:</strong> मानव + ईय + ता।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — भाववाचक संज्ञा बनाइए</span>
          <p>आदमी → आदमियत | मनुष्य → मनुष्यता | ऊँचा → ऊँचाई।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा बिंदु</span>
          <ul>
            <li>उत्तर में 'बाहरी आडंबर' के मुकाबले 'आंतरिक सद्गुणों' के महत्व पर अवश्य बल दें।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'आदमी का अनुपात' कविता के अनुसार मनुष्य की असली महानता किससे मापी जाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उसके महल और गाड़ियों से" },
            { id: "b", text: "उसकी संवेदना, श्रम, सच्चाई और मानवीय गुणों से" },
            { id: "c", text: "उसके शारीरिक भार से" },
            { id: "d", text: "उसके महँगे कपड़ों से" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "कविता सिखाती है कि मनुष्य का सच्चा कद उसके सद्गुणों और संवेदनशीलता से तय होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'असमानता' शब्द में प्रयुक्त उपसर्ग और प्रत्यय का सही युग्म कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उपसर्ग: अ, प्रत्यय: ता" },
            { id: "b", text: "उपसर्ग: अस, प्रत्यय: नता" },
            { id: "c", text: "उपसर्ग: स, प्रत्यय: मान" },
            { id: "d", text: "कोई उपसर्ग नहीं" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "अ (उपसर्ग) + समान (मूल शब्द) + ता (प्रत्यय) = असमानता।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मनुष्य' शब्द से बनने वाली भाववाचक संज्ञा 'मनुष्यता' है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। 'मनुष्य' में 'ता' प्रत्यय जुड़कर 'मनुष्यता' भाववाचक संज्ञा बनती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कविता के आधार पर सच्चे मनुष्य के गुण चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दूसरों के प्रति करुणा और सहानुभूति" },
            { id: "b", text: "कथनी और करनी में समानता" },
            { id: "c", text: "श्रम का सम्मान और आत्मगौरव" },
            { id: "d", text: "गरीबों के प्रति घृणा और अहंकार" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) मानवीय गरिमा के वास्तविक आधार हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'मानवीयता' शब्द में मूल शब्द और प्रत्ययों का सही विभाजन कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मानवी + यता" },
            { id: "b", text: "मानव + ईय + ता" },
            { id: "c", text: "मान + वी + यता" },
            { id: "d", text: "मन + ईयता" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'मानव' मूल शब्द में 'ईय' प्रत्यय लगने से 'मानवीय' तथा 'ता' प्रत्यय जुड़ने से 'मानवीयता' भाववाचक संज्ञा बनती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "निम्नलिखित में से किस विकल्प में भाववाचक संज्ञाओं के दोनों रूप पूर्णतः शुद्ध हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आदमी → आदमियत, ऊँचा → ऊँचाई" },
            { id: "b", text: "आदमी → आदमीपन, ऊँचा → ऊँचपन" },
            { id: "c", text: "मनुष्य → मनुष्याई, ऊँचा → ऊँचाहट" },
            { id: "d", text: "आदमी → आदमत्व, सफल → सफलपन" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'आदमी' से 'आदमियत' और 'ऊँचा' से 'ऊँचाई' शुद्ध मानक भाववाचक संज्ञाएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "कविता का शीर्षक 'आदमी का अनुपात' क्यों रखा गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्योंकि कविता में केवल शरीर की लंबाई और भार का सूत्र दिया गया है" },
            { id: "b", text: "क्योंकि यह बैंक खातों के ब्याज की गणना सिखाती है" },
            { id: "c", text: "क्योंकि केवल अमीर लोगों की संपत्ति की तुलना की गई है" },
            { id: "d", text: "क्योंकि जैसे गणित में अनुपात राशियों का संबंध दिखाता है, वैसे ही व्यक्ति के विचार, वाणी और कर्म का संतुलन उसका वास्तविक मानवीय मूल्य तय करता है" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "शीर्षक भौतिक व गणितीय अनुपात से हटकर जीवन के नैतिक संतुलन—सद्विचार, करुणा और कर्म—को मनुष्य का असली पैमाना बताता है।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "कविता के अनुसार, ऊँचे पद और विशाल संपत्ति के बिना किसी व्यक्ति में मानवता नहीं हो सकती।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "गलत। कवि स्पष्ट करते हैं कि यदि भीतर संवेदना व न्यायप्रियता न हो, तो बड़ा पद भी मनुष्य को महान नहीं बना सकता; सद्गुण ही असली पहचान हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'आदमी का अनुपात' कविता एवं व्याकरण के संदर्भ में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कविता बाहरी आडंबर और शक्ति-प्रदर्शन की अपेक्षा आंतरिक सद्गुणों को श्रेष्ठ मानती है" },
            { id: "b", text: "सच्ची सफलता चरित्र की दृढ़ता और कर्तव्यनिष्ठा में निहित है" },
            { id: "c", text: "'असमानता' में 'अस' उपसर्ग और 'मानता' मूल शब्द है" },
            { id: "d", text: "परिश्रम, विनम्रता और परोपकार व्यक्ति को वास्तविक 'इंसान' बनाते हैं" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (d) सही हैं; 'असमानता' का विश्लेषण अ (उपसर्ग) + समान (मूल शब्द) + ता (प्रत्यय) होता है (c गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "एक कहानी यह भी (कहानी)",
      description:
        "मन्नू भंडारी की आत्मकथात्मक रचना — अजमेर का बचपन, पिता के अंतर्विरोध, प्राध्यापिका शीला अग्रवाल का मार्गदर्शन और स्वतंत्रता संग्राम की चेतना।",
      htmlContent: `
        <h2>1. लेखिका परिचय एवं पाठ-सार</h2>
        <p><strong>मन्नू भंडारी</strong> हिंदी की नई कहानी आंदोलन की प्रमुख लेखिका हैं। <strong>'एक कहानी यह भी'</strong> उनके आत्मकथ्य का एक महत्वपूर्ण अंश है। इसमें वे अपने बचपन (इंदौर से अजमेर आना), अपने पिता के क्रोधी किंतु शिक्षा-प्रेमी स्वभाव (जो उन्हें रसोई को 'भटियारखाना' कहकर देश-दुनिया की राजनीतिक बहसों में बैठाते थे), तथा अपनी बड़ी बहन सुशीला से हुई तुलना के कारण उपजी हीनभावना का बेबाक वर्णन करती हैं।</p>
        <p>कॉलेज में उनकी हिंदी प्राध्यापिका <strong>शीला अग्रवाल</strong> ने उन्हें केवल अच्छा साहित्य ही नहीं पढ़ाया, बल्कि 1946–47 के स्वतंत्रता आंदोलन में सक्रिय रूप से जुड़ने का साहस और आत्मविश्वास भी दिया।</p>

        <h2>2. प्रमुख पात्र एवं प्रभाव तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>व्यक्तित्व</th>
              <th>मन्नू भंडारी के जीवन पर प्रभाव</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>पिताजी</strong></td>
              <td>आर्थिक झटकों से शक्की व क्रोधी हुए, पर बेटी को राजनीति व साहित्य की बहसों में शामिल कर बौद्धिक जागरण दिया</td>
            </tr>
            <tr>
              <td><strong>माँ</strong></td>
              <td>अत्यंत सहनशील, धैर्यवती व त्याग की मूर्ति (लेखिका इन्हें आदर्श मानकर भी इनकी अन्याय सहने की सीमा स्वीकार नहीं करतीं)</td>
            </tr>
            <tr>
              <td><strong>शीला अग्रवाल (प्राध्यापिका)</strong></td>
              <td>साहित्यिक रुचि जगाई और लड़कियों की टोली में स्वतंत्रता-संग्राम का निर्भीक नेतृत्व करने की प्रेरणा दी</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख संदेश (Empowerment & Mentorship)</span>
          <p>सच्ची शिक्षा केवल किताबों तक सीमित नहीं रहती; एक प्रेरक गुरु विद्यार्थी के भीतर छिपे भय को समाप्त कर उसे समाज के लिए निर्भीक और जागरूक नागरिक बनाता है।</p>
        </div>

        <h2>3. हल किए गए प्रश्न एवं व्याकरण</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 1 — पिता का अंतर्विरोध</span>
          <p><strong>प्रश्न:</strong> लेखिका के पिता ने रसोई को 'भटियारखाना' क्यों कहा?</p>
          <p><strong>उत्तर:</strong> वे चाहते थे कि लड़कियाँ केवल चूल्हे-चौके में प्रतिभा नष्ट न करें, बल्कि देश-दुनिया के हालात और राजनीतिक बहसों से परिचित हों। हालांकि बाहर जुलूसों में मन्नू के जाने पर उनकी सामाजिक प्रतिष्ठा आड़े आती थी—यही उनका अंतर्विरोध था।</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">अभ्यास 2 — प्राध्यापिका का योगदान</span>
          <p><strong>प्रश्न:</strong> शीला अग्रवाल ने मन्नू भंडारी का व्यक्तित्व कैसे निखारा?</p>
          <p><strong>उत्तर:</strong> उन्होंने प्रेमचंद, जैनेंद्र, यशपाल, अज्ञेय जैसे लेखकों का साहित्य पढ़ने को दिया और चर्चाओं के माध्यम से उनमें स्वतंत्र सोच व नेतृत्व-क्षमता विकसित की।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">अभ्यास 3 — संधि एवं समास</span>
          <p><strong>अंतर्विरोध:</strong> अन्तः + विरोध (विसर्ग संधि) | <strong>आत्मकथ्य:</strong> अपना कथ्य (तत्पुरुष समास)।</p>
        </div>

        <h2>4. परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">त्वरित स्मरण बिंदु</span>
          <ul>
            <li>लेखिका: <strong>मन्नू भंडारी</strong>; नगर: <strong>अजमेर (ब्रह्मपुरी मोहल्ला)</strong>; गुरु: <strong>शीला अग्रवाल</strong>; ऐतिहासिक संदर्भ: <strong>1946–47 स्वतंत्रता आंदोलन</strong>।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "मल्हार कक्षा 8 — संपूर्ण हिंदी व्याकरण त्वरित संदर्शिका",
          description: "समास, संधि, उपसर्ग-प्रत्यय, अलंकार और वाक्य-भेद का संक्षिप्त अभ्यास।",
          htmlContent: `
            <h2>कक्षा 8 हिंदी व्याकरण सारांश</h2>
            <table>
              <thead>
                <tr><th>विषय</th><th>मुख्य सूत्र व उदाहरण</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>संधि</strong></td><td>दीर्घ (विद्या+आलय=विद्यालय), गुण (महा+इंद्र=महेंद्र), विसर्ग (निः+स्वार्थ=निस्वार्थ, आशीः+वाद=आशीर्वाद)</td></tr>
                <tr><td><strong>समास</strong></td><td>द्वंद्व (माता-पिता), द्विगु (त्रिफला, चौराहा), कर्मधारय (नीलकमल), तत्पुरुष (देशभक्त = देश का भक्त)</td></tr>
                <tr><td><strong>अलंकार</strong></td><td>अनुप्रास (वर्ण की आवृत्ति: गुरु गोविंद), उपमा (सी, सा, सम: फूल-सी कोमल)</td></tr>
                <tr><td><strong>वाक्य-भेद</strong></td><td>सरल (एक उद्देश्य-विधेय), संयुक्त (और/किंतु से जुड़े), मिश्र (जब-तब, क्योंकि, जो-सो)</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "'एक कहानी यह भी' आत्मकथात्मक पाठ की लेखिका कौन हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "महादेवी वर्मा" },
            { id: "b", text: "सुभद्रा कुमारी चौहान" },
            { id: "c", text: "मन्नू भंडारी" },
            { id: "d", text: "कृष्णा सोबती" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'एक कहानी यह भी' प्रसिद्ध लेखिका मन्नू भंडारी का आत्मकथात्मक गद्य है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कॉलेज में किस हिंदी प्राध्यापिका ने मन्नू भंडारी को साहित्य और स्वतंत्रता संग्राम से जुड़ने की प्रेरणा दी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शीला अग्रवाल" },
            { id: "b", text: "सुशीला देवी" },
            { id: "c", text: "सरोजिनी नायडू" },
            { id: "d", text: "अरुणा आसफ अली" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "प्राध्यापिका शीला अग्रवाल ने मन्नू भंडारी की साहित्यिक समझ और सामाजिक साहस दोनों को निखारा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "लेखिका के पिता रसोई को 'भटियारखाना' कहते थे क्योंकि वे चाहते थे कि बेटियाँ केवल रसोई तक सीमित न रहकर देश-दुनिया की बहसों में भाग लें।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। वे मानते थे कि रसोई में समय बिताने से बेटियों की बौद्धिक क्षमता दब जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'एक कहानी यह भी' के संदर्भ में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "लेखिका का बचपन मध्य प्रदेश से आकर अजमेर के ब्रह्मपुरी मोहल्ले में बीता" },
            { id: "b", text: "पिता के अंतर्विरोध और माँ के धैर्य का सजीव चित्रण हुआ है" },
            { id: "c", text: "आज़ादी के आंदोलन (1946–47) की छात्र गतिविधियों का उल्लेख मिलता है" },
            { id: "d", text: "लेखिका कभी स्कूल या कॉलेज नहीं गई थीं" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) मन्नू भंडारी के आत्मकथ्य के प्रामाणिक तथ्य हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "बचपन में पिता द्वारा बड़ी बहन सुशीला से तुलना किए जाने के कारण मन्नू भंडारी के मन में कौन-सी भावना उत्पन्न हो गई थी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अत्यधिक अहंकार" },
            { id: "b", text: "हीनभावना (स्वयं को कमतर समझने का भाव)" },
            { id: "c", text: "धन का लोभ" },
            { id: "d", text: "राजनीति से घृणा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "गोरी और स्वस्थ बड़ी बहन सुशीला से लगातार तुलना किए जाने के कारण लेखिका के भीतर गहरी हीनभावना घर कर गई थी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अंतर्विरोध' शब्द का सही संधि-विच्छेद और संधि का भेद कौन-सा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अंतर + विरोध (स्वर संधि)" },
            { id: "b", text: "अंत + विर + ओध (गुण संधि)" },
            { id: "c", text: "अन्तः + विरोध (विसर्ग संधि)" },
            { id: "d", text: "अन्तर्वि + रोध (व्यंजन संधि)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'अन्तः + विरोध' में विसर्ग का 'र्' (रेफ) में परिवर्तन होकर 'अंतर्विरोध' बनता है, जो विसर्ग संधि का उदाहरण है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'एक कहानी यह भी' पाठ में मन्नू भंडारी के पिता का सबसे प्रमुख अंतर्विरोध क्या था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वे खुद किताबें बेचते थे पर बेटी को पढ़ने नहीं देते थे" },
            { id: "b", text: "वे घर में तो बेटी को रसोई से दूर रखकर राजनीतिक बहसों में बैठाते थे, पर बाहर स्वतंत्रता जुलूसों का नेतृत्व करने पर सामाजिक प्रतिष्ठा के डर से विरोध करते थे" },
            { id: "c", text: "वे हिंदी प्राध्यापिका शीला अग्रवाल के विरुद्ध न्यायालय चले गए थे" },
            { id: "d", text: "वे अजमेर छोड़कर विदेश बस गए थे" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पिता एक ओर चाहते थे कि बेटी रसोई को 'भटियारखाना' समझकर देश-दुनिया के मामलों में जागरूक बने, पर दूसरी ओर बाहर सड़कों पर आंदोलन के समय पुरानी मर्यादा व प्रतिष्ठा उनके आड़े आती थी।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "लेखिका अपनी माँ के असीम धैर्य और त्याग का सम्मान करने के बावजूद अन्याय को चुपचाप सहने की उनकी सीमा को अपने आदर्श रूप में स्वीकार नहीं करतीं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही (True)" },
            { id: "false", text: "गलत (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सही। लेखिका माँ के त्याग के प्रति संवेदनशील होते हुए भी व्यक्तित्वहीन होकर सब कुछ सहते जाने को सही आदर्श नहीं मानतीं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'एक कहानी यह भी' आत्मकथ्य एवं व्याकरण के संबंध में सही कथन चुनिए:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्राध्यापिका शीला अग्रवाल ने लेखिका को प्रेमचंद, जैनेंद्र, यशपाल और अज्ञेय के साहित्य से जोड़ा" },
            { id: "b", text: "'आत्मकथ्य' शब्द में 'अपना कथ्य' के अर्थ में तत्पुरुष समास है" },
            { id: "c", text: "आर्थिक झटकों के बाद पिता का स्वभाव शक्की और क्रोधी हो गया था" },
            { id: "d", text: "लेखिका ने 1946–47 के स्वतंत्रता संग्राम की किसी भी छात्र गतिविधि में भाग नहीं लिया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), और (c) सही तथ्य हैं; शीला अग्रवाल की प्रेरणा से लेखिका ने 1946–47 के आंदोलन में लड़कियों की टोली का निर्भीक नेतृत्व किया था (d गलत है)।",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
