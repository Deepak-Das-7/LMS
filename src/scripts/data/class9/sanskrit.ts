import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS9_SANSKRIT: SeedSubjectSpec = {
  name: "Sanskrit",
  description:
    "शारदा (Sharda — NCERT 2026–27, NCF-SE) — कक्षा 9 संस्कृतम् के सभी 16 अध्यायाः (पाठ 1–11 एवं व्याकरण-परिशिष्ट 12–16): श्लोक-अन्वय, सन्धि-समास-वाच्य, शब्दरूप-धातुरूप तालिकाएँ तथा हिंदी-अंग्रेजी सरलार्थ सहित संपूर्ण अध्ययन।",
  books: [
    {
      title: "Class 9 Sharda (शारदा) — Complete Sanskrit Text, Anvaya & Grammar Compendium",
      author: "EduPulse Sanskrit Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "Sanskrit / Hindi / English",
      description:
        "Comprehensive PDF handbook covering Chapters 1 to 11 of Sharda along with Grammar Appendices 12 to 16 (Anvaya, Samas, Vachya, Shabda-Roop, Dhatu-Roop) with solved board-style exercises.",
      fileName: "class9-sharda-sanskrit-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "भाग १: शारदा गद्य-पद्य-नाट्य पाठाः (अध्यायाः 1 - 11)",
          lines: [
            "1. सत्यं शिवं सुन्दरं संस्कृतम् — संस्कृत भाषायाः वैज्ञानिकता, विश्वबन्धुत्वम् एवं ज्ञानपरम्परा।",
            "2. सुखस्य मूलं धर्मः — चाणक्यनीतेः सूक्तयः (धर्मः, अर्थः, विद्या, विनयः च)।",
            "3. आत्मवत्सर्वभूतेषु — प्राणिमात्रे दया, समदृष्टिः, हितोपदेश-कथा च।",
            "4. न खलु वयस्तेजसो हेतुः — बाल्यावस्थायाः तेजः, अष्टावक्रः, लवकुशौ अथवा अभिमन्यु-सदृशं शौर्यम्।",
            "5. एषा सा कृतकबुद्धिः — कृत्रिमबुद्धेः (Artificial Intelligence) संस्कृत-परिचयः व नैतिकोपयोगः।",
            "6. मनःपूतं समाचरेत् — मनुस्मृतेः आचार-शुद्धिः, सत्यं वद, आत्मपरीक्षणम्।",
            "7. उपायं चिन्तयेत् प्राज्ञः — पञ्चतन्त्रस्य बुद्धिचातुर्य-कथा।",
            "8. अन्नाद् आनन्दं प्रति — भारतीय-भोजनविज्ञानम्, सात्त्विकाहारः, अन्नस्य सम्मानः।",
            "9. कृतं प्रतिकृतं भूयात् — कृतज्ञता, परोपकारस्य प्रत्युपकारः।",
            "10. णमो अरिहन्ताणम् — प्राकृत-संस्कृत परम्परा, पञ्चपरमेष्ठि-नमस्कारः, अहिंसा।",
            "11. वर्णोच्चारण-शिक्षा २ — कण्ठ-तालु-मूर्धा-दन्त-ओष्ठादि उच्चारणस्थानानि एवं प्रयत्नः।",
          ],
        },
        {
          heading: "भाग २: व्याकरण-परिशिष्टम् (अध्यायाः 12 - 16)",
          lines: [
            "12. अन्वयः — श्लोकानां गद्यक्रमेण संयोजनम् (कर्ता-कर्म-क्रिया क्रमः)।",
            "13. समासः — अव्ययीभावः, तत्पुरुषः, कर्मधारयः, द्विगुः, द्वन्द्वः, बहुव्रीहिः।",
            "14. वाच्यम् — कर्तृवाच्यम्, कर्मवाच्यम्, भाववाच्यम् च (परिवर्तननियमाः)।",
            "15. शब्दरूपाणि — बालक, रमा, मुनि, नदी, भानु, मातृ, पितृ, अस्मद्, युष्मद्, तत्।",
            "16. धातुरूपाणि — पठ्, गम्, भू, कृ, अस् पञ्चसु लकारेषु (लट्, लृट्, लङ्, लोट्, विधिलिङ्)।",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 9 Sanskrit — शारदा पाठ-खंड परीक्षा (अध्यायाः 1–11)",
      description:
        "शारदा पाठ्यपुस्तक के पाठ 1 से 11 तक गद्य, पद्य, अर्थ, सन्धि एवं उच्चारण शिक्षा पर आधारित मूल्यांकन परीक्षा।",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "सत्यं शिवं सुन्दरं संस्कृतम्",
        "सुखस्य मूलं धर्मः",
        "आत्मवत्सर्वभूतेषु",
        "न खलु वयस्तेजसो हेतुः",
        "एषा सा कृतकबुद्धिः",
        "मनःपूतं समाचरेत्",
        "उपायं चिन्तयेत् प्राज्ञः",
        "अन्नाद् आनन्दं प्रति",
        "कृतं प्रतिकृतं भूयात्",
        "णमो अरिहन्ताणम्",
        "वर्णोच्चारण-शिक्षा २",
      ],
    },
    {
      title: "Class 9 Sanskrit — व्याकरण-परिशिष्ट परीक्षा (अध्यायाः 12–16)",
      description:
        "अन्वयः, समासः, वाच्य-परिवर्तनम्, शब्दरूपाणि तथा धातुरूपाणि पर आधारित संपूर्ण व्याकरण परीक्षा।",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "परिशिष्टम् १ — अन्वयः एवं श्लोक-रचना",
        "परिशिष्टम् २ — समास-प्रकरणम्",
        "परिशिष्टम् ३ — वाच्य-परिवर्तनम्",
        "परिशिष्टम् ४ — शब्दरूपाणि",
        "परिशिष्टम् ५ — धातुरूपाणि",
      ],
    },
  ],
  chapters: [
    {
      title: "सत्यं शिवं सुन्दरं संस्कृतम्",
      description:
        "पाठ 1 — संस्कृत भाषा की वैज्ञानिक संरचना, साहित्यिक समृद्धि, 'वसुधैव कुटुम्बकम्' की भावना एवं आधुनिक प्रासंगिकता।",
      htmlContent: `
        <h2>1. पाठ-परिचय एवं मूल भाव (Introduction & Core Theme)</h2>
        <p><em>शारदा</em> का प्रथम पाठ संस्कृत भाषा के त्रिवेणी स्वरूप—<strong>सत्य</strong> (तर्क एवं यथार्थ), <strong>शिव</strong> (लोक-कल्याण) तथा <strong>सुन्दर</strong> (काव्य-माधुर्य)—का गौरवगान करता है। संस्कृत न केवल वेद, उपनिषद्, रामायण, महाभारत एवं कालिदास-साहित्य की संवाहिका है, अपितु आयुर्वेद, गणित (आर्यभटीयम्), खगोलशास्त्र तथा संगणक-भाषाविज्ञान के लिए भी अत्यंत सुव्यवस्थित भाषा है।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख सूत्रवाक्य एवं अर्थ (Key Quotes)</span>
          <p><span class="note-formula">अमृतं संस्कृतं मित्र! सरसं सरलम् वचः। भाषासु महनीया यद् ज्ञानविज्ञानपोषिका॥</span></p>
          <p><strong>हिंदी अर्थ:</strong> हे मित्र! संस्कृत अमृत के समान सरस और सरल वाणी है; यह समस्त भाषाओं में आदरणीय है क्योंकि यह ज्ञान और विज्ञान दोनों का पोषण करती है।</p>
          <p><strong>English Meaning:</strong> Dear friend, Sanskrit is nectar-like, sweet and lucid speech; honoured among languages as the nurturer of both humanities and science.</p>
        </div>

        <h2>2. संस्कृत की वैज्ञानिक एवं सांस्कृतिक विशेषताएँ</h2>
        <table>
          <thead>
            <tr>
              <th>पक्ष (Aspect)</th>
              <th>संस्कृत वैशिष्ट्यम्</th>
              <th>उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>वर्णमाला-वैज्ञानिकता</strong></td>
              <td>उच्चारण स्थान (कण्ठ से ओष्ठ तक) व अल्पप्राण-महाप्राण के क्रम से वर्ण-विन्यास</td>
              <td>कवर्ग (कण्ठ्य) &rarr; पवर्ग (ओष्ठ्य)</td>
            </tr>
            <tr>
              <td><strong>शब्दानुशासन (व्याकरण)</strong></td>
              <td>पाणिनि की <em>अष्टाध्यायी</em> — सूत्रबद्ध नियमावली से असीम शब्द-निर्माण</td>
              <td>एक धातु से अनेक कृदन्त-तद्धित पद</td>
            </tr>
            <tr>
              <td><strong>विश्वबन्धुत्वम्</strong></td>
              <td>समस्त मानवता के कल्याण की प्रार्थना</td>
              <td><em>"वसुधैव कुटुम्बकम्"</em> / <em>"सर्वे भवन्तु सुखिनः"</em></td>
            </tr>
          </tbody>
        </table>

        <h2>3. सन्धि एवं शब्दार्थ अभ्यास</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">सन्धि-विच्छेदः</span>
          <ul>
            <li><strong>वसुधैव:</strong> <span class="note-formula">वसुधा + एव</span> (वृद्धि स्वर सन्धि)</li>
            <li><strong>ज्ञानविज्ञानपोषिका:</strong> ज्ञानस्य विज्ञानस्य च पोषिका (षष्ठी तत्पुरुषः)</li>
          </ul>
        </div>

        <h2>4. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — संस्कृतभाषा कथम् 'अमृतम्' उच्यते?</span>
          <p><strong>उत्तरम्:</strong> संस्कृतभाषा सरसा, सरला, मधुरा, ज्ञान-विज्ञान-पोषिका तथा भारतीय-संस्कृतेः आधारभूता अस्ति, अतः सा 'अमृतम्' उच्यते।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — संस्कृतस्य वैज्ञानिकग्रन्थानां नामानि लिखत।</span>
          <p><strong>उत्तरम्:</strong> चरकसंहिता, सुश्रुतसंहिता (आयुर्वेदः), आर्यभटीयम् (गणित-खगोलशास्त्रम्), अर्थशास्त्रम् (कौटिल्यः), अष्टाध्यायी (पाणिनिः)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — 'वसुधैव कुटुम्बकम्' इत्यस्य सन्धिविच्छेदं कृत्वा अर्थं लिखत।</span>
          <p><strong>उत्तरम्:</strong> <span class="note-formula">वसुधा + एव</span> (वृद्धि सन्धिः)। अर्थः—संपूर्ण पृथ्वी ही हमारा परिवार है।</p>
        </div>

        <h2>5. परीक्षा सावधानी (Exam Caution)</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>एकपदेन उत्तर लिखते समय विभक्ति का ध्यान रखें—यदि प्रश्न <em>'का भाषासु महनीया?'</em> (स्त्रीलिंग प्रथमा) है, तो उत्तर <strong>संस्कृतभाषा</strong> लिखें; पुल्लिंग <em>'संस्कृतः'</em> नहीं।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "सत्यं शिवं सुन्दरं संस्कृतम् — श्लोक व सन्धि सारांश",
          description: "Quick Sanskrit vocabulary, quotes, and Sandhi notes.",
          htmlContent: `
            <h2>मुख्य बिंदु</h2>
            <ul>
              <li><strong>अष्टाध्यायी:</strong> महर्षि पाणिनि (संस्कृत व्याकरण का विश्वप्रसिद्ध सूत्रग्रंथ)।</li>
              <li><strong>सन्धि:</strong> <span class="note-formula">वसुधा + एव = वसुधैव</span> (आ + ए = ऐ, वृद्धि सन्धि)।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'वसुधैव' पदस्य शुद्धः सन्धिविच्छेदः कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वसु + धैव" },
            { id: "b", text: "वसुधा + एव (वृद्धि सन्धिः)" },
            { id: "c", text: "वसुधै + व" },
            { id: "d", text: "वसुधे + एव" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "वृद्धिरेचि सूत्र से 'आ' के बाद 'ए' आने पर 'ऐ' हो जाता है: वसुधा + एव = वसुधैव।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृत-व्याकरणस्य प्रसिद्धः सूत्रग्रन्थः 'अष्टाध्यायी' केन महर्षिणा रचितः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वाल्मीकिना" },
            { id: "b", text: "पाणिनिना" },
            { id: "c", text: "कालिदासेन" },
            { id: "d", text: "भासेन" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "महर्षि पाणिनि ने लगभग चार सहस्र सूत्रों में 'अष्टाध्यायी' की रचना की।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृतभाषा केवलं पूजा-पाठस्य भाषा अस्ति; अस्यां विज्ञान-गणित-आयुर्वेदग्रन्थाः न सन्ति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। आयुर्वेद, गणित, खगोलशास्त्र, वास्तुशास्त्र और नीतिशास्त्र के अमूल्य ग्रंथ संस्कृत में रचे गए हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृतभाषायाः विषये शुद्धानि कथनानि चिनुत (Select ALL correct statements):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "एषा भाषा ज्ञान-विज्ञान-पोषिका अस्ति" },
            { id: "b", text: "अस्याः वर्णमाला उच्चारणस्थानानुसारं वैज्ञानिकी अस्ति" },
            { id: "c", text: "'वसुधैव कुटुम्बकम्' विश्वबन्धुत्वस्य सन्देशं ददाति" },
            { id: "d", text: "संस्कृतस्य कोऽपि व्याकरणनियमः न विद्यते" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "विकल्प a, b तथा c संस्कृत के वैज्ञानिक स्वरूप व विश्वबंधुत्व को दर्शाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "सुखस्य मूलं धर्मः",
      description:
        "पाठ 2 — चाणक्यनीति एवं नीतिशास्त्र पर आधारित सूक्तियाँ: सुख, धर्म, अर्थ, राज्य, विनय, इंद्रियनिग्रह व विद्या का पारस्परिक संबंध।",
      htmlContent: `
        <h2>1. पाठ-सार एवं चाणक्य-सूक्ति माला</h2>
        <p>आचार्य विष्णुगुप्त <strong>चाणक्य</strong> के नीति-सूत्रों पर आधारित यह पाठ मानव जीवन में वास्तविक सुख का कारण-कार्य सूत्र समझाता है। आधुनिक युग में लोग केवल धन या सुख के पीछे भागते हैं, किंतु चाणक्य एक अटूट शृंखला दिखाते हैं कि सच्चा सुख अंततः नीति, धर्म और आत्म-संयम से ही उत्पन्न होता है।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">मूल श्लोक / सूत्र-शृंखला</span>
          <p><span class="note-formula">सुखस्य मूलं धर्मः। धर्मस्य मूलम् अर्थः। अर्थस्य मूलं राज्यम्। राज्यस्य मूलम् इन्द्रियजयः। इन्द्रियजयस्य मूलं विनयः। विनयस्य मूलं वृद्धोपसेवा॥</span></p>
          <p><strong>हिंदी अर्थ:</strong> सुख की जड़ <strong>धर्म (कर्तव्य/नैतिकता)</strong> है; धर्म का आधार <strong>अर्थ (संपत्ति/संसाधन)</strong> है; अर्थ का आधार <strong>सुव्यवस्थित राज्य (शासन)</strong> है; राज्य की नींव <strong>इंद्रियों पर विजय (आत्मसंयम)</strong> है; इंद्रिय-विजय की जड़ <strong>विनय (विनम्रता)</strong> है; और विनय की जड़ <strong>गुरुजनों/वृद्धों की सेवा एवं ज्ञान-प्राप्ति</strong> है।</p>
        </div>

        <h2>2. कारण-कार्य तालिका (Cause-Effect Chain)</h2>
        <table>
          <thead>
            <tr>
              <th>सोपान (Step)</th>
              <th>संस्कृत पदम्</th>
              <th>अर्थः (Meaning)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>१</td>
              <td>वृद्धोपसेवा</td>
              <td>अनुभवी जनों/गुरुओं की सेवा से ज्ञान (Root of humility)</td>
            </tr>
            <tr>
              <td>२</td>
              <td>विनयः</td>
              <td>विनम्रता एवं अनुशासन (Humility)</td>
            </tr>
            <tr>
              <td>३</td>
              <td>इन्द्रियजयः</td>
              <td>मन और इंद्रियों पर नियंत्रण (Self-control)</td>
            </tr>
            <tr>
              <td>४</td>
              <td>राज्यम् &rarr; अर्थः &rarr; धर्मः</td>
              <td>सुशासन &rarr; समृद्धि &rarr; कर्तव्य-पालन</td>
            </tr>
            <tr>
              <td>५</td>
              <td><strong>सुखम्</strong></td>
              <td>स्थायी शांति एवं कल्याण (True lasting happiness)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. व्याकरण बिंदु: षष्ठी तत्पुरुष एवं गुण सन्धि</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">सन्धि एवं विभक्ति अभ्यास</span>
          <ul>
            <li><strong>वृद्धोपसेवा:</strong> <span class="note-formula">वृद्ध + उपसेवा</span> (अ + उ = ओ, <strong>गुण स्वर सन्धिः</strong>)।</li>
            <li><strong>इन्द्रियजयः:</strong> इन्द्रियाणां जयः (षष्ठी तत्पुरुषः समासः)।</li>
            <li><strong>प्रमुख विलोम:</strong> सुखम् &times; दुःखम् | धर्मः &times; अधर्मः | विनयः &times; अविनयः/दम्भः।</li>
          </ul>
        </div>

        <h2>4. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — एकपदेन उत्तरत: सुखस्य मूलं किम्? विनयस्य च मूलं किम्?</span>
          <p><strong>उत्तरम्:</strong> सुखस्य मूलं <strong>धर्मः</strong>। विनयस्य मूलं <strong>वृद्धोपसेवा</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — राज्यस्य रक्षणाय 'इन्द्रियजयः' किमर्थम् आवश्यकः?</span>
          <p><strong>उत्तरम्:</strong> यदि शासक वा नागरिकः काम-क्रोध-लोभ-मोहादि इन्द्रियाणां वशीभूतः भवति, तर्हि सः अन्यायं करिष्यति। अतः सुशासनाय आत्मसंयमः अनिवार्यः।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — पूर्णवाक्येन उत्तरत: धनं (अर्थः) किमर्थं धर्मस्य मूलं कथ्यते?</span>
          <p><strong>उत्तरम्:</strong> दान-परोपकार-यज्ञ-जनसेवादिकानि धर्मकार्याणि न्यायपूर्वकम् आर्जितेन धनेन (अर्थेन) एव सुचारुरूपेण सम्पाद्यन्ते, अतः अर्थः धर्मस्य मूलं कथ्यते।</p>
        </div>

        <h2>5. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>संपूर्ण सूत्रक्रम उल्टे या सीधे दोनों रूपों में पूछा जाता है—कम से कम <span class="note-formula">वृद्धोपसेवा &rarr; विनयः &rarr; इन्द्रियजयः &rarr; राज्यम् &rarr; अर्थः &rarr; धर्मः &rarr; सुखम्</span> क्रम कंठस्थ रखें।</p>
        </div>
      `,
      questions: [
        {
          text: "चाणक्य-सूक्त्यानुसारं 'सुखस्य मूलं' किम् अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आलस्यम्" },
            { id: "b", text: "धर्मः" },
            { id: "c", text: "क्रोधः" },
            { id: "d", text: "अहङ्कारः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पाठ का प्रथम सूत्र ही है—'सुखस्य मूलं धर्मः' (नैतिक कर्तव्य ही सुख की जड़ है)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'वृद्धोपसेवा' पदे कः सन्धिः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वृद्धि सन्धिः" },
            { id: "b", text: "गुण सन्धिः (वृद्ध + उपसेवा)" },
            { id: "c", text: "यण् सन्धिः" },
            { id: "d", text: "दीर्घ सन्धिः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "अ + उ = ओ होने से वृद्ध + उपसेवा = वृद्धोपसेवा में गुण स्वर सन्धि है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आचार्य चाणक्य के अनुसार विनय (विनम्रता) की जड़ गुरुजनों और अनुभवी वृद्धों की सेवा व ज्ञान-ग्रहण है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। 'विनयस्य मूलं वृद्धोपसेवा' स्पष्ट प्रमाण है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "चाणक्यनीत्यानुसारं सुव्यवस्थायाः सोपानेषु सम्यक् सम्बन्धं चिनुत:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "धर्मस्य मूलम् अर्थः अस्ति" },
            { id: "b", text: "राज्यस्य मूलम् इन्द्रियजयः अस्ति" },
            { id: "c", text: "इन्द्रियजयस्य मूलं विनयः अस्ति" },
            { id: "d", text: "सुखस्य मूलं केवलं स्वार्थः अस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "धर्म, अर्थ, राज्य, इंद्रियजय और विनय एक-दूसरे की नींव हैं; स्वार्थ सुख का मूल नहीं है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "आत्मवत्सर्वभूतेषु",
      description:
        "पाठ 3 — प्राणिमात्र में समदृष्टि एवं करुणा, 'मातृवत् परदारेषु परद्रव्येषु लोष्ठवत्' तथा परोपकार की शिक्षा।",
      htmlContent: `
        <h2>1. पाठस्य मूलभावः — समदृष्टिः एवं करुणा</h2>
        <p><strong>'आत्मवत्सर्वभूतेषु'</strong> (सभी प्राणियों को अपने समान समझना) भारतीय नीतिशास्त्र का सर्वोपरि आदर्श है। यदि कोई पण्डित या ज्ञानी सभी जीवों में अपनी ही आत्मा की भाँति सुख-दुःख का अनुभव करता है, दूसरों के धन को मिट्टी के ढेले के समान निष्काम भाव से देखता है और किसी प्राणी को कष्ट नहीं पहुँचाता—वही वास्तविक ज्ञानी है।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख श्लोकः एवं अन्वयः</span>
          <p><span class="note-formula">मातृवत् परदारेषु परद्रव्येषु लोष्ठवत्। आत्मवत् सर्वभूतेषु यः पश्यति स पण्डितः॥</span></p>
          <p><strong>अन्वयः:</strong> यः परदारेषु मातृवत्, परद्रव्येषु लोष्ठवत्, सर्वभूतेषु (च) आत्मवत् पश्यति, सः पण्डितः (भवति)।</p>
          <p><strong>हिंदी/English अर्थ:</strong> जो पराई स्त्रियों को माता के समान, पराए धन को मिट्टी के ढेले के समान और समस्त प्राणियों को अपने समान देखता है, वही सच्चा पण्डित (बुद्धिमान) है।</p>
        </div>

        <h2>2. शब्दार्थ एवं प्रत्यय तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत पदम्</th>
              <th>विग्रह / प्रत्ययः</th>
              <th>हिंदी व English अर्थ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>आत्मवत्</td>
              <td>आत्मन् + वति (वत्)</td>
              <td>अपने समान (like one's own self)</td>
            </tr>
            <tr>
              <td>लोष्ठवत्</td>
              <td>लोष्ठ + वत्</td>
              <td>मिट्टी के ढेले के समान (like a clod of earth)</td>
            </tr>
            <tr>
              <td>सर्वभूतेषु</td>
              <td>सप्तमी बहुवचन</td>
              <td>सभी प्राणियों में (in all living beings)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — शास्त्रानुसारं कः 'पण्डितः' कथ्यते?</span>
          <p><strong>उत्तरम्:</strong> यः परधनं लोष्ठवत्, परस्त्रियं मातृवत्, सर्वप्राणिनश्च आत्मवत् पश्यति, स एव वास्तविकः पण्डितः कथ्यते।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — 'अहिंसा' तथा 'आत्मवत्सर्वभूतेषु' मध्ये कः सम्बन्धः?</span>
          <p><strong>उत्तरम्:</strong> यदा वयं सर्वजीवेषु स्वकीयां पीडाम् अनुभवामः, तदा कस्यापि हिंसां कर्तुं न शक्नुमः। अतः समदृष्टिः अहिंसायाः जननी अस्ति।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — सन्धि-विच्छेदं कुरुत: 'सर्वभूतेष्वपि', 'लोष्ठवदात्मवत्'</span>
          <p><strong>उत्तरम्:</strong> <span class="note-formula">सर्वभूतेषु + अपि</span> (यण् सन्धिः); <span class="note-formula">लोष्ठवत् + आत्मवत्</span> (जश्त्व व्यंजन सन्धिः)।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>अव्यय-प्रत्यय <strong>'वत्'</strong> का अर्थ 'के समान' होता है और इससे बने पद (आत्मवत्, मातृवत्, लोष्ठवत्) अव्यय होते हैं—इनके रूप नहीं चलते।</p>
        </div>
      `,
      questions: [
        {
          text: "'आत्मवत्सर्वभूतेषु' श्लोकानुसारं सच्चा पण्डितः परद्रव्येषु (पराए धन को) कथं पश्यति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्वर्णवत्" },
            { id: "b", text: "लोष्ठवत् (मिट्टी के ढेले के समान)" },
            { id: "c", text: "अमृतवत्" },
            { id: "d", text: "रत्नवत्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "सच्चा ज्ञानी दूसरे के धन पर ललचाता नहीं, उसे मिट्टी के ढेले (लोष्ठवत्) के समान तुच्छ समझता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सर्वभूतेषु' पदे का विभक्तिः किं च वचनम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रथमा एकवचनम्" },
            { id: "b", text: "तृतीया बहुवचनम्" },
            { id: "c", text: "सप्तमी बहुवचनम्" },
            { id: "d", text: "षष्ठी द्विवचनम्" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "अकारान्त 'सर्वभूत' शब्द की सप्तमी विभक्ति बहुवचन रूप 'सर्वभूतेषु' (सभी प्राणियों में) होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'आत्मवत्', 'मातृवत्' और 'लोष्ठवत्' पदों में विद्यमान '-वत्' प्रत्यय का अर्थ 'के समान' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। 'तेन तुल्यं क्रिया चेद्वतिः' सूत्र से सादृश्य अर्थ में वत् (वति) प्रत्यय लगता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "समदृष्टि-पाठस्य मुख्यशिक्षाः काः सन्ति? (Select ALL)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सर्वप्राणिषु स्वकीय-आत्मवत् व्यवहारः करणीयः" },
            { id: "b", text: "परधने लोभः न कर्तव्यः" },
            { id: "c", text: "परोपकारः करुणा च मनुष्यस्य श्रेष्ठगुणौ स्तः" },
            { id: "d", text: "केवलं स्वार्थसिद्ध्यै अन्येषां पीडनं उचितम्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "समता, अलोभ और प्राणि-करुणा इस पाठ की आधारभूत शिक्षाएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "न खलु वयस्तेजसो हेतुः",
      description:
        "पाठ 4 — 'निश्चय ही आयु तेज या प्रतिभा का मापदंड नहीं होती' — युवा/बाल तेजस्वी चरित्र (अष्टावक्र, लव-कुश वा प्रह्लाद-सदृश तेजस्विता), पराक्रम तथा ज्ञान-गौरव।",
      htmlContent: `
        <h2>1. पाठस्य मूलभावः — गुण-गौरव बनाम वयः (आयु)</h2>
        <p>महाकवि भवभूति एवं संस्कृत वाङ्मय की प्रसिद्ध सूक्ति <strong>"गुणाः पूजास्थानं गुणेषु न च लिङ्गं न च वयः"</strong> तथा <strong>"न खलु वयस्तेजसो हेतुः"</strong> (आयु कभी तेज, बुद्धि वा शौर्य का कारण नहीं होती) पर आधारित यह पाठ प्रमाणित करता है कि अल्प आयु का बालक भी अपने तपोबल, अध्ययन व निर्भीकता से बड़े-बड़ों को विस्मित कर सकता है—जैसे छोटी उम्र के <em>अष्टावक्र</em> ने जनक-सभा में शास्त्रार्थ जीता और बालक <em>लव-कुश</em> या <em>अभिमन्यु</em> ने अद्भुत पराक्रम दिखाया।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख श्लोक एवं भावार्थ</span>
          <p><span class="note-formula">गुणाः पूजास्थानं गुणेषु न च लिङ्गं न च वयः।</span></p>
          <p><strong>अर्थः</strong> गुणीजनों में सदैव उनके <strong>गुण</strong> ही पूजे जाते हैं—न कि उनका लिंग (स्त्री/पुरुष) या उनकी कम/अधिक आयु!</p>
          <p><span class="note-formula">बालादपि ग्रहीतव्यं युक्तमुक्तं मनीषिभिः। रवेरविषये किं न प्रदीपस्य प्रकाशनम्॥</span></p>
          <p><strong>अर्थः</strong> बुद्धिमान लोगों को छोटे बालक से भी तर्कसंगत अच्छी बात सीख लेनी चाहिए—जहाँ सूर्य नहीं पहुँचता, क्या वहाँ छोटा दीपक भी प्रकाश नहीं फैलाता?</p>
        </div>

        <h2>2. व्याकरण बिंदु: अव्यय एवं सन्धि</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>विश्लेषणम् / अर्थः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>खलु</strong></td>
              <td>निश्चयसूचक अव्यय (निश्चय ही / indeed)</td>
            </tr>
            <tr>
              <td><strong>वयस्तेजसो</strong></td>
              <td><span class="note-formula">वयः + तेजसो</span> (विसर्ग सत्व सन्धिः) — आयु और तेज का</td>
            </tr>
            <tr>
              <td><strong>हेतुः</strong></td>
              <td>कारणम् (cause / criterion)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — 'न खलु वयस्तेजसो हेतुः' इत्यस्य आशयः कः?</span>
          <p><strong>उत्तरम्:</strong> कस्यापि जनस्य तेजः, बुद्धिमत्ता, विद्या वा शौर्यं तस्य दीर्घ-आयुरुपरि न निर्भरति; अल्पवयस्कः बालकः अपि साधना-कौशलेन तेजस्वी भवितुम् अर्हति।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — गुणेषु किं पूजास्थानं भवति?</span>
          <p><strong>उत्तरम्:</strong> गुणेषु केवलं <strong>गुणाः</strong> एव पूजास्थानं भवन्ति, न तु लिङ्गं न च वयः।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — रवेः अविषये कः प्रकाशं करोति?</span>
          <p><strong>उत्तरम्:</strong> रवेः (सूर्यस्य) अविषये (अन्धकारपूर्णे कक्षे) लघुः <strong>प्रदीपः (दीपकः)</strong> अपि प्रकाशं करोति।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p><strong>'वयः'</strong> शब्द सकारान्त नपुंसकलिंग (वयस) है, जिसका अर्थ 'आयु (Age)' होता है, न कि 'वायु' या 'वयस्क'!</p>
        </div>
      `,
      questions: [
        {
          text: "'न खलु वयस्तेजसो हेतुः' इति वाक्ये 'वयः' पदस्य शुद्धः अर्थः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पवनः" },
            { id: "b", text: "आयुः / अवस्था (Age)" },
            { id: "c", text: "धनम्" },
            { id: "d", text: "पर्वतः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "संस्कृत में 'वयस्' (प्रथमा वयः) का अर्थ आयु या उम्र होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सुभाषितानुसारं कः 'पूजास्थानम्' भवति, न च लिङ्गं न च वयः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवलं धनी जनः" },
            { id: "b", text: "गुणाः (सद्गुणाः)" },
            { id: "c", text: "केवलं वृद्धः" },
            { id: "d", text: "अहङ्कारः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'गुणाः पूजास्थानं गुणेषु न च लिङ्गं न च वयः' — गुणवान व्यक्ति के गुण ही सम्मान के पात्र होते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सुभाषित के अनुसार जहाँ सूर्य का प्रकाश नहीं जाता, वहाँ छोटे दीपक का प्रकाश भी निरर्थक होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। छोटा दीपक भी अंधेरे कमरे को आलोकित करता है, वैसे ही छोटे बालक की भी ज्ञानयुक्त बात ग्रहण करनी चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अस्मात् पाठात् प्राप्ताः मुख्यप्रेरणाः काः? (Select ALL)",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "तेजः प्रतिभा च आयुषः उपरि न निर्भरतः" },
            { id: "b", text: "बालात् अपि युक्तियुक्तं सुवचनं ग्राह्यम्" },
            { id: "c", text: "मनुष्यस्य सम्मानः तस्य सद्गुणैः एव भवति" },
            { id: "d", text: "युवा छात्राः कदापि विद्वांसः न भवितुम् अर्हन्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "विकल्प a, b व c प्रतिभा, विनम्र ज्ञान-ग्रहण और गुणों के सम्मान की शिक्षा देते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "एषा सा कृतकबुद्धिः",
      description:
        "पाठ 5 — आधुनिक संस्कृत-संवाद पाठ: कृत्रिमबुद्धिः (Artificial Intelligence / AI) के कार्य, मानवीय जीवन में उपयोग, तथा उसके नैतिक एवं विवेकपूर्ण प्रयोग की आवश्यकता।",
      htmlContent: `
        <h2>1. पाठ-परिचयः — संस्कृते आधुनिकं विज्ञानम् (Artificial Intelligence)</h2>
        <p><em>शारदा</em> पाठ्यपुस्तक का यह नवीन, समसामयिक पाठ प्रमाणित करता है कि संस्कृत केवल प्राचीन कथाओं की भाषा नहीं, बल्कि आज के <strong>कृत्रिमबुद्धि (Artificial Intelligence — 'कृतकबुद्धिः')</strong> और रोबोटिक्स जैसे तकनीकी विषयों को भी सहजता से अभिव्यक्त कर सकती है। कक्षा या प्रदर्शनी में छात्रों व शिक्षक के संवाद द्वारा बताया गया है कि <em>कृतकबुद्धिः</em> संगणक-यंत्रों द्वारा दत्तांश-विश्लेषण (Data Analysis), भाषा-अनुवाद, चिकित्सा-निदान तथा यातायात-प्रबंधन में किस प्रकार सहायक है।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">मानवबुद्धिः बनाम कृतकबुद्धिः (Human vs Artificial Intelligence)</span>
          <p><strong>कृतकबुद्धिः</strong> मानव-निर्मित कलनविधि (Algorithms) व दत्तांश से शीघ्र गणना करती है, किंतु उसमें <strong>संवेदना, करुणा, विवेक और नैतिक उत्तरदायित्व</strong> नहीं होता। अतः यंत्र को स्वामी नहीं, अपितु मानव-कल्याण का सहायक उपकरण ही रहना चाहिए!</p>
        </div>

        <h2>2. संस्कृत-तकनीकी शब्दावली तालिका (Modern Sanskrit Lexicon)</h2>
        <table>
          <thead>
            <tr>
              <th>संस्कृत पदम्</th>
              <th>अंग्रेजी / हिंदी अर्थः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>कृतकबुद्धिः</strong></td>
              <td>Artificial Intelligence (कृत्रिम बुद्धि)</td>
            </tr>
            <tr>
              <td><strong>सङ्गणकम्</strong></td>
              <td>Computer (संगणक / कंप्यूटर)</td>
            </tr>
            <tr>
              <td><strong>दत्तांशः</strong></td>
              <td>Data (आँकड़े)</td>
            </tr>
            <tr>
              <td><strong>यन्त्रमानवः</strong></td>
              <td>Robot (रोबोट)</td>
            </tr>
            <tr>
              <td><strong>अन्तर्जालम्</strong></td>
              <td>Internet (इंटरनेट)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — 'कृतकबुद्धिः' केषु क्षेत्रेषु उपयुज्यते?</span>
          <p><strong>उत्तरम्:</strong> कृतकबुद्धिः चिकित्साक्षेत्रे, शिक्षायां, कृषि-मौसम-पूर्वानुमाने, भाषा-अनुवादे, यातायात-नियन्त्रणे तथा सङ्गणक-सुरक्षायां च उपयुज्यते।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — कृतकबुद्धेः प्रयोगे का सावधानी आवश्यकी?</span>
          <p><strong>उत्तरम्:</strong> दत्तांश-गोपनीयता (Privacy), असत्य-सूचनायाः (Deepfake) निवारणं, नैतिक-निर्णयाः तथा स्वकीय-चिन्तनशक्तेः संरक्षणम् अत्यन्तम् आवश्यकम्।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — किमर्थं मानवबुद्धिः कृतकबुद्धेः श्रेष्ठा वर्तते?</span>
          <p><strong>उत्तरम्:</strong> यतः कृतकबुद्धिः मानव-मस्तिष्केण एव निर्मिता, मानवबुद्धौ च संवेदना, मौलिक-सृजनशीलता तथा सदसद्विवेकः विद्यन्ते।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>'कृतक' का अर्थ है <em>कृत्रिम / मानव-निर्मित (Artificial)</em>। 'एषा सा कृतकबुद्धिः' में <strong>एषा</strong> और <strong>सा</strong> स्त्रीलिंग सर्वनाम हैं क्योंकि <em>बुद्धिः</em> शब्द स्त्रीलिंग है।</p>
        </div>
      `,
      questions: [
        {
          text: "'एषा सा कृतकबुद्धिः' अस्मिन् पाठे 'कृतकबुद्धिः' इत्यनेन कः आधुनिकः विषयः अभिप्रेतः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्राचीन-ज्योतिषम्" },
            { id: "b", text: "Artificial Intelligence (कृत्रिम बुद्धि)" },
            { id: "c", text: "धनुर्विद्या" },
            { id: "d", text: "कृषि-सिञ्चनम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'कृतकबुद्धिः' का अर्थ मानव द्वारा निर्मित कृत्रिम बुद्धि (Artificial Intelligence) है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संस्कृत-तकनीकी शब्दावल्यां 'Robot' तथा 'Internet' कृते शुद्धौ संस्कृतशब्दौ कौ स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चक्रम् तथा आकाशः" },
            { id: "b", text: "यन्त्रमानवः तथा अन्तर्जालम्" },
            { id: "c", text: "रथः तथा तन्तुः" },
            { id: "d", text: "दूतः तथा पत्रम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Robot को यन्त्रमानवः और Internet को अन्तर्जालम् कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कृतकबुद्धेः (AI) उपयोगेन मानवस्य नैतिक-विवेकस्य करुणायाश्च आवश्यकता समाप्ता भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। तकनीक का सही और कल्याणकारी उपयोग करने के लिए मानवीय विवेक व नैतिकता की आवश्यकता और भी बढ़ जाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कृतकबुद्धेः विषये शुद्धानि कथनानि चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "एषा चिकित्सा-शिक्षा-कृषि-क्षेत्रेषु सहायिका भवति" },
            { id: "b", text: "अस्याः उपयोगः विवेकपूर्वकं नैतिकमर्यादायां करणीयः" },
            { id: "c", text: "सङ्गणक-कलनविधिद्वारा दत्तांश-विश्लेषणं करोति" },
            { id: "d", text: "संस्कृतभाषया आधुनिकविज्ञानाभिव्यक्तिः असम्भवा अस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "संस्कृत अत्यंत सक्षम भाषा है और पाठ AI के लाभ व नैतिक सावधानियाँ दोनों स्पष्ट करता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "मनःपूतं समाचरेत्",
      description:
        "पाठ 6 — मनुस्मृतेः आचार-शुद्धिः (दृष्टि से देख कर पैर रखें, वस्त्र से छान कर जल पिएँ, सत्य बोलें तथा अंतःकरण से पवित्र आचरण करें)।",
      htmlContent: `
        <h2>1. श्लोकः, अन्वयः एवं त्रिवेणी-शुद्धिः</h2>
        <p>यह अत्यंत प्रसिद्ध आचार-शिक्षा श्लोक दैनिक स्वच्छता, सत्यनिष्ठा और अंतरात्मा की आवाज़ (Conscience) के पालन का मार्ग बताता है:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मूल श्लोकः एवं अन्वयः</span>
          <p><span class="note-formula">दृष्टिपूतं न्यसेत् पादं वस्त्रपूतं जलं पिबेत्। सत्यपूतां वदेद् वाचं मनःपूतं समाचरेत्॥</span></p>
          <p><strong>अन्वयः:</strong> (मनुष्यः) दृष्ट्या पूतं पादं न्यसेत्, वस्त्रेण पूतं जलं पिबेत्, सत्येन पूतां वाचं वदेत्, मनसा पूतं (कर्म) समाचरेत्।</p>
          <p><strong>हिंदी अर्थ:</strong> भली-भाँति देखकर (शुद्ध मार्ग पर) पैर रखें; कपड़े से छानकर शुद्ध जल पिएँ; सत्य से पवित्र वाणी बोलें; तथा मन (अंतरात्मा) से पवित्र/सही लगने वाला आचरण ही करें।</p>
        </div>

        <h2>2. चतुर्विध-शुद्धि-तालिका (Four Purities of Daily Conduct)</h2>
        <table>
          <thead>
            <tr>
              <th>कर्म (Action)</th>
              <th>शुद्धेः साधनम्</th>
              <th>समास-विग्रहः (तृतीया तत्पुरुषः)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>चलनम् (Walking)</td>
              <td>दृष्टिः (सावधानी व अहिंसा)</td>
              <td>दृष्टिपूतम् = दृष्ट्या पूतम्</td>
            </tr>
            <tr>
              <td>पानम् (Drinking)</td>
              <td>वस्त्रम् (स्वास्थ्य एवं स्वच्छता)</td>
              <td>वस्त्रपूतम् = वस्त्रेण पूतम्</td>
            </tr>
            <tr>
              <td>भाषणम् (Speaking)</td>
              <td>सत्यम् (प्रामाणिकता)</td>
              <td>सत्यपूताम् = सत्येन पूताम्</td>
            </tr>
            <tr>
              <td>आचरणम् (Conduct)</td>
              <td>मनः (अंतःकरण की शुद्धि)</td>
              <td>मनःपूतम् = मनसा पूतम्</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — 'मनःपूतं समाचरेत्' इत्यस्य किं तात्पर्यम्?</span>
          <p><strong>उत्तरम्:</strong> यत् कर्म कुर्वन् अस्माकं मनसि ग्लानिः शङ्का वा न भवेत्, अर्थात् यत् अन्तरात्मा शुद्धं कल्याणकरं च मन्यते, तदेव आचरणं कर्तव्यम्।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — विधिलिङ् लकारस्य पदानि श्लोकात् चिनुत।</span>
          <p><strong>उत्तरम्:</strong> <strong>न्यसेत्, पिबेत्, वदेत्, समाचरेत्</strong> — एतानि सर्वाणि विधिलिङ् लकारस्य (प्रथमपुरुष एकवचनस्य, 'चाहिए' अर्थे) क्रियापदानि सन्ति।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — कीदृशं जलं कीदृशी च वाक् सेवनीया?</span>
          <p><strong>उत्तरम्:</strong> वस्त्रपूतं (छना हुआ स्वच्छ) जलं पिबेत्, सत्यपूता (सत्य से पवित्र) च वाक् वदेत्।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>यहाँ <strong>'पूतम्'</strong> (पू + क्त प्रत्यय) का अर्थ <em>पवित्र / शुद्ध किया गया (Purified)</em> है, न कि 'पुत्र'! तथा <em>न्यसेत् / पिबेत् / वदेत्</em> विधिलिङ् लकार में हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "'दृष्टिपूतं न्यसेत् पादं...' श्लोकानुसारं कीदृशं जलं पिबेत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मनःपूतम्" },
            { id: "b", text: "वस्त्रपूतम्" },
            { id: "c", text: "सत्यपूतम्" },
            { id: "d", text: "अशुद्धम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "श्लोक में स्पष्ट निर्देश है—'वस्त्रपूतं जलं पिबेत्' (वस्त्र से छानकर स्वच्छ जल पिएँ)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "श्लोके प्रयुक्तानि 'न्यसेत्, पिबेत्, वदेत्, समाचरेत्' क्रियापदानि कस्मिन् लकारे सन्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "लट् लकारे" },
            { id: "b", text: "लृट् लकारे" },
            { id: "c", text: "विधिलिङ् लकारे" },
            { id: "d", text: "लङ् लकारे" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "उपदेश व कर्तव्य ('चाहिए') के अर्थ में विधिलिङ् लकार (एत् प्रत्यय) का प्रयोग हुआ है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'मनःपूतम्' पदे प्रयुक्तस्य 'पूतम्' शब्दस्य अर्थः 'पुत्रः' भवति।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'पूतम्' (पूञ् पवने + क्त) का अर्थ 'पवित्र/शुद्ध' होता है; 'पुत्र' को पूत तद्भव हिंदी में कहते हैं, संस्कृत में नहीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "श्लोकस्य चतुर्षु निर्देशेषु शुद्धं मेलनं चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "दृष्टिपूतं पादं न्यसेत्" },
            { id: "b", text: "सत्यपूतां वाचं वदेत्" },
            { id: "c", text: "मनःपूतं समाचरेत्" },
            { id: "d", text: "असत्यपूतां वाचं वदेत्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "दृष्टि से देखकर चलना, सत्य बोलना तथा मन से पवित्र आचरण करना—तीनों श्लोक के प्रत्यक्ष निर्देश हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "उपायं चिन्तयेत् प्राज्ञः",
      description:
        "पाठ 7 — पञ्चतन्त्र की नीति-कथा: 'यस्य बुद्धिर्बलं तस्य' — कठिन संकट में भी घबराने के बजाय बुद्धिमान उपाय से समाधान खोजना (काक-सर्प वा शशक-सिंह कथा-परम्परा)।",
      htmlContent: `
        <h2>1. कथा-सार एवं नीति-सूत्र</h2>
        <p>विष्णुशर्मा प्रणीत <strong>पञ्चतन्त्र</strong> की कथा-परंपरा से प्रेरित यह पाठ सिखाता है कि शारीरिक शक्ति की सीमा होती है, पर <strong>उपाय और प्रत्युत्पन्नमति (Presence of mind)</strong> से दुर्बल प्राणी भी शक्तिशाली संकट पर विजय पा सकता है। जैसा सूत्र कहता है—</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मूल नीतिश्लोकः</span>
          <p><span class="note-formula">उपायं चिन्तयेत् प्राज्ञः अपायमपि चिन्तयेत्। बुद्धिर्यस्य बलं तस्य निर्बुद्धेस्तु कुतो बलम्॥</span></p>
          <p><strong>हिंदी अर्थ:</strong> बुद्धिमान व्यक्ति को किसी कार्य का <strong>उपाय</strong> (समाधान) सोचते समय संभावित <strong>अपाय</strong> (खतरे/विघ्न) का भी विचार कर लेना चाहिए। जिसके पास बुद्धि है, उसी के पास वास्तविक बल है; बुद्धिहीन के पास बल कहाँ!</p>
        </div>

        <h2>2. शब्दार्थ एवं प्रत्यय विश्लेषण</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>अर्थः / व्याकरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>प्राज्ञः</strong></td>
              <td>प्रकृष्टः ज्ञः — बुद्धिमान् / विवेकी पुरुषः</td>
            </tr>
            <tr>
              <td><strong>उपायः &times; अपायः</strong></td>
              <td>उपाय = युक्ति/समाधान | अपाय = हानि/विघ्न (विलोमपदम्)</td>
            </tr>
            <tr>
              <td><strong>चिन्तयेत्</strong></td>
              <td>चिन्त् धातुः, विधिलिङ् प्रथमपुरुष एकवचनम् (सोचे / should think)</td>
            </tr>
            <tr>
              <td><strong>निर्बुद्धेः</strong></td>
              <td>निर्गता बुद्धिः यस्मात् तस्य (षष्ठी एकवचनम् — बुद्धिहीनस्य)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — प्राज्ञेन जनेन उपायेन सह किं चिन्तनीयम्?</span>
          <p><strong>उत्तरम्:</strong> प्राज्ञेन जनेन उपायेन सह <strong>अपायः (सम्भाव्या हानिः/विघ्नः)</strong> अपि चिन्तनीयः।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — 'बुद्धिर्यस्य बलं तस्य' इति कथं सिद्ध्यति?</span>
          <p><strong>उत्तरम्:</strong> पञ्चतन्त्र-कथासु शशकः (खरगोश) बुद्धिबलेन महाबलं सिंहं कूपे पातयति अथवा काकदम्पती उपायेन दुष्टसर्पात् रक्षां प्राप्नुतः—एवं बुद्ध्या एव वास्तविकं बलं सिद्ध्यति।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — सन्धि-विच्छेदं कुरुत: 'बुद्धिर्यस्य', 'निर्बुद्धेस्तु'</span>
          <p><strong>उत्तरम्:</strong> <span class="note-formula">बुद्धिः + यस्य</span> (विसर्ग रुत्व सन्धिः); <span class="note-formula">निर्बुद्धेः + तु</span> (विसर्ग सत्व सन्धिः)।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>ध्यान रहे: केवल चालाकी करना नहीं, बल्कि <strong>'अपायमपि चिन्तयेत्'</strong> अर्थात परिणाम व संभावित खतरे की पूर्व-योजना बनाना ही प्रज्ञा कहलाती है।</p>
        </div>
      `,
      questions: [
        {
          text: "नीतिश्लोकानुसारं प्राज्ञः जनः उपायं चिन्तयन् अन्यत् किं चिन्तयेत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवलम् आलस्यम्" },
            { id: "b", text: "अपायम् (संभावित खतरे व विघ्न)" },
            { id: "c", text: "भोजनम्" },
            { id: "d", text: "निद्राम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'उपायं चिन्तयेत् प्राज्ञः अपायमपि चिन्तयेत्' — समाधान के साथ संभावित हानि पर भी विचार करना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'बुद्धिर्यस्य' पदे सन्धि-विच्छेदः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बुद्धि + र्यस्य" },
            { id: "b", text: "बुद्धिः + यस्य (विसर्ग रुत्व सन्धिः)" },
            { id: "c", text: "बुद्धी + अस्य" },
            { id: "d", text: "बुद्धिर् + अस्य" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "इ के बाद विसर्ग और य आने पर विसर्ग का 'र्' हो जाता है: बुद्धिः + यस्य = बुद्धिर्यस्य।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "पञ्चतन्त्र की कथाओं के अनुसार बुद्धि की तुलना में शारीरिक बल सदैव श्रेष्ठ होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'बुद्धिर्यस्य बलं तस्य' अर्थात बुद्धि ही वास्तविक और सबसे बड़ी शक्ति है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अस्य पाठस्य मूलतत्त्वानि चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सङ्कटसमये धैर्येण बुद्धिमत्-उपायः चिन्तनीयः" },
            { id: "b", text: "कार्यारम्भात् पूर्वं संभाव्य-अपायः (जोखिम) विचारणीयः" },
            { id: "c", text: "बुद्धिबलेन कठिनसमस्यायाः अपि समाधानं भवति" },
            { id: "d", text: "प्रत्येकस्मिन् विवादे क्रोधः एव उत्तमः मार्गः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "धैर्य, दूरदर्शिता (अपाय-चिंतन) और बुद्धिबल पाठ के प्रमुख संदेश हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "अन्नाद् आनन्दं प्रति",
      description:
        "पाठ 8 — भारतीय आहार-संस्कृति, आयुर्वेदसम्मत सात्त्विक भोजन, अन्न का सम्मान ('अन्नं न निन्द्यात्'), ऋतुचर्या व 'यथा अन्नं तथा मनः'।",
      htmlContent: `
        <h2>1. पाठ-सारः — अन्नं ब्रह्म, स्वस्थं जीवनम्</h2>
        <p>तैत्तिरीयोपनिषद् एवं आयुर्वेद की ज्ञानपरंपरा से प्रेरित पाठ <strong>'अन्नाद् आनन्दं प्रति'</strong> (अन्न से आनंद की ओर) स्पष्ट करता है कि भोजन केवल पेट भरने की वस्तु नहीं, बल्कि शरीर, प्राण, बुद्धि और मन के आनंद का आधार है। जैसा शास्त्र कहते हैं—<em>"अन्नं न निन्द्यात्, अन्नं न परिचक्षीत, अन्नं बहु कुर्वीत"</em> (अन्न की निंदा न करें, अन्न व्यर्थ न फेंकें, अन्न का उत्पादन बढ़ाएँ)।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">त्रिविध आहारः एवं प्रभावः (गीता/आयुर्वेद मत)</span>
          <p><strong>"यथा अन्नं तथा मनः"</strong> — ताजा, सुपाच्य, रसयुक्त <strong>सात्त्विक आहार</strong> मन को प्रसन्न और शांत बनाता है; अत्यधिक तीखा-खट्टा-गरम <strong>राजसिक आहार</strong> चंचलता व क्रोध बढ़ाता है; तथा बासी-दूषित-अतिप्रसंस्कृत (Junk/Stale) <strong>तामसिक आहार</strong> आलस्य व रोग उत्पन्न करता है।</p>
        </div>

        <h2>2. स्वस्थ भोजन-नियमाः (Healthy Eating Principles)</h2>
        <table>
          <thead>
            <tr>
              <th>आयुर्वेद-नियमः</th>
              <th>सरल अर्थः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>मितभोजनम्</strong></td>
              <td>अतिभोजन से बचकर आमाशय का कुछ भाग जल व वायु हेतु रिक्त रखना</td>
            </tr>
            <tr>
              <td><strong>ऋतुभोजनम्</strong></td>
              <td>मौसम व स्थानीय जलवायु के अनुकूल ताजे फल-अन्न का सेवन</td>
            </tr>
            <tr>
              <td><strong>प्रसन्नमनसा भोजनम्</strong></td>
              <td>क्रोध, तनाव वा मोबाइल-व्यस्तता छोड़कर कृतज्ञता से चबाकर खाना</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — 'अन्नं न निन्द्यात्' इति उपदेशस्य आधुनिकं महत्त्वं किम्?</span>
          <p><strong>उत्तरम्:</strong> अद्य विश्वे कोटिशः जनाः बुभुक्षिताः सन्ति, परं बहुत्र भोजनं व्यर्थं क्षिप्यते। अन्नस्य सम्मानः, भोजन-अव्ययः (Zero Food Waste) तथा कृषकाणां श्रम-गौरवं अस्य उपदेशस्य प्राणः अस्ति।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — सात्त्विकः आहारः कीदृशः भवति?</span>
          <p><strong>उत्तरम्:</strong> यः आहारः आयुः, सत्त्वं, बलं, आरोग्यं, सुखं प्रीतिं च वर्धयति, सः रस्यः स्निग्धः स्थिरः हृद्यः च आहारः सात्त्विकः उच्यते।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — संधिविच्छेदं कुरुत: 'अन्नादानन्दम्', 'अतिभोजनम्'</span>
          <p><strong>उत्तरम्:</strong> <span class="note-formula">अन्नात् + आनन्दम्</span> (जश्त्व व्यंजन सन्धिः — त् के बाद आ आने पर द्); <span class="note-formula">अति + भोजनम्</span> (प्रसर्ग/उपसर्ग)।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>ध्यान रहे: पाठ के शीर्षक <strong>'अन्नाद्'</strong> में पञ्चमी विभक्ति एकवचन (<em>अन्नात्</em> + आ = जश्त्व सन्धि <em>अन्नाद्</em>) तथा <strong>'प्रति'</strong> के योग में <em>द्वितीया विभक्ति</em> ('आनन्दम्') प्रयुक्त हुई है!</p>
        </div>
      `,
      questions: [
        {
          text: "'अन्नाद् आनन्दं प्रति' शीर्षके 'प्रति' अव्ययस्य योगे 'आनन्दम्' पदे का विभक्तिः प्रयुक्ता?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रथमा" },
            { id: "b", text: "द्वितीया ('प्रति' उपपद विभक्तिः)" },
            { id: "c", text: "पञ्चमी" },
            { id: "d", text: "सप्तमी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'अभितः परितः समया निकषा हा प्रति योगेऽपि' वार्तिक से 'प्रति' के योग में सदैव द्वितीया विभक्ति होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आयुर्वेदानुसारं ताजा, सुपाच्यं एवं बल-आरोग्य-प्रदं भोजनं कीदृशः आहारः कथ्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तामसिकः" },
            { id: "b", text: "सात्त्विकः" },
            { id: "c", text: "विषाक्तः" },
            { id: "d", text: "दुर्गन्धितः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "सात्विक आहार शरीर को स्वास्थ्य और मन को प्रसन्नता व शांति प्रदान करता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बासी और अति-प्रसंस्कृत (Junk) भोजन मानसिक एकाग्रता और आनंद को बढ़ाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। बासी व अस्वस्थ भोजन तामसिक श्रेणी में आता है जो आलस्य और व्याधि लाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "भारतीय आहार-संस्कृतेः मूलनियमान् चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अन्नस्य निन्दा अव्ययः वा कदापि न करणीयः" },
            { id: "b", text: "ऋतु-अनुकूलं ताजं मितभोजनं स्वास्थ्यप्रदं भवति" },
            { id: "c", text: "भोजनस्य प्रभावः मनसः स्थितौ अपि भवति ('यथा अन्नं तथा मनः')" },
            { id: "d", text: "अन्नं देवदत्तं नास्ति अतः यथेच्छं क्षेप्तव्यम्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "अन्न का आदर, ऋतु-अनुरूप सात्विक मितभोजन तथा आहार-मन संबंध मुख्य शिक्षाएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "कृतं प्रतिकृतं भूयात्",
      description:
        "पाठ 9 — कृतज्ञता एवं प्रत्युपकार की कथा: उपकार का प्रत्युपकार करने का नैतिक धर्म तथा संकट में मित्रों के परस्पर सहयोग का महत्व।",
      htmlContent: `
        <h2>1. पाठ-सारः — कृतज्ञता एवं परस्पर उपकारः</h2>
        <p><strong>'कृतं प्रतिकृतं भूयात्'</strong> (किए गए उपकार के बदले उपकार होना चाहिए / Good should be returned with good) भारतीय संस्कृति के कृतज्ञता-भाव को उजागर करता है। संस्कृत नीति में <strong>कृतज्ञ</strong> (किए उपकार को मानने वाला) श्रेष्ठ माना गया है, जबकि <strong>कृतघ्न</strong> (उपकार भुलाने वाला) निंदनीय। कथा प्रसंग में छोटे प्राणी या मित्र भी समय आने पर महान उपकार का ऋण चुकाते हैं।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख नीति-विचारः</span>
          <p><span class="note-formula">कृतं प्रतिकृतं भूयात् एष धर्मः सनातनः।</span></p>
          <p><strong>अर्थः</strong> किए गए उपकार के बदले प्रत्युपकार करना (अथवा भलाई का उत्तर भलाई से देना) सनातन नैतिक कर्तव्य है।</p>
        </div>

        <h2>2. शब्द-निर्माण व विलोम तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>अर्थः / विश्लेषणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>कृतज्ञः &times; कृतघ्नः</strong></td>
              <td>उपकार मानने वाला &times; उपकार भुला देने वाला</td>
            </tr>
            <tr>
              <td><strong>उपकारः &times; अपकारः</strong></td>
              <td>भलाई &times; बुराई / हानि</td>
            </tr>
            <tr>
              <td><strong>प्रतिकृतम्</strong></td>
              <td>प्रति + कृ + क्त (प्रत्युपकार / return favour)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — 'कृतज्ञः' 'कृतघ्नः' च कः भवति?</span>
          <p><strong>उत्तरम्:</strong> यः अन्येन कृतम् उपकारं स्मरति, सः <strong>कृतज्ञः</strong>; यश्च उपकारं विस्मरति वा हानिं करोति, सः <strong>कृतघ्नः</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — समाजे परस्पर-सहायता किमर्थम् आवश्यकी?</span>
          <p><strong>उत्तरम्:</strong> कोऽपि जनः सर्वदा पूर्णः समर्थः वा न भवति। अद्य यः दुर्बलः अस्ति सः श्वः अस्माकं साहाय्यं कर्तुं शक्नोति—एवं मैत्री व विश्वासः वर्धेते।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — 'भूयात्' क्रियापदस्य लकारः पुरुषः वचनं च लिखत।</span>
          <p><strong>उत्तरम्:</strong> 'भू' धातुः, <strong>आशीर्लिङ् (अथवा विधिलिङ् अर्थे 'होवे')</strong>, प्रथमपुरुष एकवचनम्।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>यहाँ 'कृतं प्रतिकृतं भूयात्' का अर्थ <em>बदला लेने (Revenge)</em> से नहीं, अपितु <strong>सद्भाव व उपकार के बदले कृतज्ञतापूर्ण प्रत्युपकार</strong> से है!</p>
        </div>
      `,
      questions: [
        {
          text: "यः जनः अन्येन कृतम् उपकारं सदैव स्मरति सम्मानयति च, सः किं कथ्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कृतघ्नः" },
            { id: "b", text: "कृतज्ञः" },
            { id: "c", text: "निष्ठुरः" },
            { id: "d", text: "आलसी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "उपकार मानने वाले को 'कृतज्ञः' और न मानने वाले को 'कृतघ्नः' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'उपकारः' शब्दस्य उचितं विलोमपदं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सत्कारः" },
            { id: "b", text: "अपकारः" },
            { id: "c", text: "नमस्कारः" },
            { id: "d", text: "पुरस्कारः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "उपकार (भलाई) का शुद्ध विलोम 'अपकारः' (बुराई/अहित) होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "समाज में किसी छोटे या निर्बल प्राणी द्वारा किया गया सहयोग कभी काम नहीं आ सकता।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। समय पड़ने पर छोटा मित्र भी बड़े संकट से उबार सकता है; अतः किसी को तुच्छ न समझें।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अस्य पाठस्य नैतिक-शिक्षाः चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उपकारस्य प्रत्युपकारः (कृतज्ञता) करणीयः" },
            { id: "b", text: "सङ्कटसमये परस्परं सहायता कर्तव्या" },
            { id: "c", text: "कस्यापि लघुप्राणिनः अपमानः न करणीयः" },
            { id: "d", text: "कृतघ्नता श्रेष्ठतमः मानवीयः गुणः अस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation: "कृतज्ञता, परस्पर सहयोग तथा विनम्रता पाठ की मुख्य शिक्षाएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "णमो अरिहन्ताणम्",
      description:
        "पाठ 10 — जैन-प्राकृत परम्परा का पवित्र णमोकार महामंत्र (पञ्चपरमेष्ठि-वन्दना), प्राकृत से संस्कृत रूपांतरण, 'अहिंसा परमो धर्मः' एवं क्षमा-संयम।",
      htmlContent: `
        <h2>1. पाठ-परिचयः — पञ्चपरमेष्ठि-नमस्कारः (Navkar / Namokar Mantra)</h2>
        <p><strong>'णमो अरिहन्ताणम्'</strong> भारत की समृद्ध प्राकृत-संस्कृत श्रमण परंपरा का परिचय देता है। इसमें किसी व्यक्ति विशेष की नहीं, अपितु पाँच श्रेष्ठ आध्यात्मिक गुणों वाले <strong>पञ्चपरमेष्ठियों</strong> (अरिहंत, सिद्ध, आचार्य, उपाध्याय एवं सर्व साधु) को वंदन किया गया है—जो <strong>अहिंसा, सत्य, अस्तेय, ब्रह्मचर्य और अपरिग्रह</strong> के प्रतीक हैं।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">णमोकार-मन्त्रः एवं संस्कृत-रूपांतरम्</span>
          <p><span class="note-formula">णमो अरिहन्ताणं, णमो सिद्धाणं, णमो आयरियाणं, णमो उवज्झायाणं, णमो लोए सव्वसाहूणं।</span></p>
          <p><strong>संस्कृत-छाया:</strong> नमोऽर्हद्भ्यः, नमः सिद्धेभ्यः, नमः आचार्येभ्यः, नमः उपाध्यायेभ्यः, नमो लोके सर्वसाधुभ्यः।</p>
        </div>

        <h2>2. प्राकृत-संस्कृत पञ्चपरमेष्ठि तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>प्राकृत पदम्</th>
              <th>संस्कृत पदम्</th>
              <th>अर्थः (Meaning)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>अरिहन्ताणम्</strong></td>
              <td>अर्हद्भ्यः / अरिहन्तेभ्यः</td>
              <td>जिन्होंने राग-द्वेष रूपी आंतरिक शत्रुओं (अरि) को जीत लिया हो</td>
            </tr>
            <tr>
              <td><strong>सिद्धाणम्</strong></td>
              <td>सिद्धेभ्यः</td>
              <td>जिन्होंने पूर्ण ज्ञान व मोक्ष प्राप्त कर लिया हो</td>
            </tr>
            <tr>
              <td><strong>आयरियाणम्</strong></td>
              <td>आचार्येभ्यः</td>
              <td>जो स्वयं सदाचार का पालन कर संघ का मार्गदर्शन करते हैं</td>
            </tr>
            <tr>
              <td><strong>उवज्झायाणम्</strong></td>
              <td>उपाध्यायेभ्यः</td>
              <td>जो शास्त्रों का अध्ययन-अध्यापन कराने वाले शिक्षक हैं</td>
            </tr>
            <tr>
              <td><strong>सव्वसाहूणं</strong></td>
              <td>सर्वसाधुभ्यः</td>
              <td>लोक में स्थित समस्त तपस्वी साधु-साध्वियाँ</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — 'णमोकार मन्त्रे' कति परमेष्ठिनः वन्दिताः सन्ति?</span>
          <p><strong>उत्तरम्:</strong> अस्मिन् मन्त्रे <strong>पञ्च (५)</strong> परमेष्ठिनः वन्दिताः सन्ति—अरिहन्ताः, सिद्धाः, आचार्याः, उपाध्यायाः, साधवश्च।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — 'अरिहन्त' शब्दस्य व्युत्पत्तिः अर्थश्च कः?</span>
          <p><strong>उत्तरम्:</strong> 'अरि' (काम-क्रोध-लोभादि शत्रवः) हन्ति (नाशयति) इति <strong>अरिहन्तः</strong>।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — 'नमः' योगे का विभक्तिः भवति?</span>
          <p><strong>उत्तरम्:</strong> <em>'नमःस्वस्तिस्वाहास्वधा...'</em> सूत्र से <strong>'नमः'</strong> के योग में सदैव <strong>चतुर्थी विभक्तिः</strong> होती है (यथा—सिद्धेभ्यः नमः, गुरवे नमः)।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">व्याकरण सावधानी</span>
          <p>संस्कृत में अनुवाद करते समय 'नमः' के साथ चतुर्थी विभक्ति ('आचार्येभ्यः नमः') लिखें; प्राकृत में 'णमो' के साथ षष्ठी बहुवचन रूप ('अरिहन्ताणम्') प्रयुक्त होता है!</p>
        </div>
      `,
      questions: [
        {
          text: "णमोकार-मन्त्रानुसारं 'आयरियाणं' तथा 'उवज्झायाणं' इत्येतयोः शुद्धे संस्कृत-रूपे के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "आचार्याः तथा उपाध्यायाः" },
            { id: "b", text: "आचार्येभ्यः तथा उपाध्यायेभ्यः" },
            { id: "c", text: "आर्यः तथा उदयः" },
            { id: "d", text: "अरण्यम् तथा उद्यानम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "प्राकृत के 'आयरियाणं' का संस्कृत 'आचार्येभ्यः' और 'उवज्झायाणं' का 'उपाध्यायेभ्यः' ('नमः' योग में चतुर्थी बहुवचन) होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'नमः' अव्ययस्य योगे संस्कृते का विभक्तिः प्रयुज्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "द्वितीया" },
            { id: "b", text: "चतुर्थी (यथा—सिद्धेभ्यः नमः)" },
            { id: "c", text: "पञ्चमी" },
            { id: "d", text: "सप्तमी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'नमःस्वस्तिस्वाहास्वधालंवषड्योगाच्च' सूत्र से नमः के योग में चतुर्थी विभक्ति लगती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "णमोकार मंत्र में किसी विशेष व्यक्ति का नहीं अपितु पाँच श्रेणियों के आध्यात्मिक सद्गुणों का वंदन किया जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। अरिहंत, सिद्ध, आचार्य, उपाध्याय और साधु—ये पाँच पदवी/गुणवाचक वंदनाएँ हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पञ्चपरमेष्ठिषु के के सम्मिलिताः सन्ति? (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अरिहन्ताः तथा सिद्धाः" },
            { id: "b", text: "आचार्याः तथा उपाध्यायाः" },
            { id: "c", text: "लोके स्थिताः सर्वसाधवः" },
            { id: "d", text: "अहङ्कारिणः सम्राजः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "अरिहंत, सिद्ध, आचार्य, उपाध्याय और सर्व साधु—यही पाँच परमेष्ठी कहलाते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "वर्णोच्चारण-शिक्षा २",
      description:
        "पाठ 11 — पाणिनीय शिक्षा पर आधारित वर्णों के उच्चारण-स्थान (कण्ठ, तालु, मूर्धा, दन्त, ओष्ठ, नासिका) तथा आभ्यन्तर-बाह्य प्रयत्न (अल्पप्राण-महाप्राण, घोष-अघोष)।",
      htmlContent: `
        <h2>1. वर्णोच्चारण-शिक्षा: उच्चारण-स्थानानि (Places of Articulation)</h2>
        <p>पाणिनीय शिक्षा में प्रत्येक स्वर एवं व्यंजन का उच्चारण मुख के किस अंग से होता है, इसका पूर्णतः वैज्ञानिक वर्गीकरण सूत्रबद्ध किया गया है। शुद्ध संस्कृत वाचन एवं सन्धि-ज्ञान हेतु ये सूत्र अत्यंत उपयोगी हैं:</p>
        <table>
          <thead>
            <tr>
              <th>सूत्रम्</th>
              <th>वर्णाः</th>
              <th>उच्चारणस्थानम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">अकुहविसर्जनीयानां कण्ठः</span></td>
              <td>अ, आ, क् ख् ग् घ् ङ्, ह्, विसर्गः (ः)</td>
              <td><strong>कण्ठः</strong> (कण्ठ्य)</td>
            </tr>
            <tr>
              <td><span class="note-formula">इचुयशानां तालु</span></td>
              <td>इ, ई, च् छ् ज् झ् ञ्, य्, श्</td>
              <td><strong>तालु</strong> (तालव्य)</td>
            </tr>
            <tr>
              <td><span class="note-formula">ऋटुरषाणां मूर्धा</span></td>
              <td>ऋ, ॠ, ट् ठ् ड् ढ् ण्, र्, ष्</td>
              <td><strong>मूर्धा</strong> (मूर्धन्य)</td>
            </tr>
            <tr>
              <td><span class="note-formula">लृतुलसानां दन्ताः</span></td>
              <td>लृ, त् थ् द् ध् न्, ल्, स्</td>
              <td><strong>दन्ताः</strong> (दन्त्य)</td>
            </tr>
            <tr>
              <td><span class="note-formula">उपूपध्मानीयानाम् ओष्ठौ</span></td>
              <td>उ, ऊ, प् फ् ब् भ् म्</td>
              <td><strong>ओष्ठौ</strong> (ओष्ठ्य)</td>
            </tr>
            <tr>
              <td><span class="note-formula">ञमङणनानां नासिका च</span></td>
              <td>ञ्, म्, ङ्, ण्, न् (अनुस्वारश्च)</td>
              <td>स्ववर्ग-स्थान + <strong>नासिका</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>2. संयुक्त स्वर स्थान व बाह्य प्रयत्नः</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">ए-ऐ, ओ-औ, वकार तथा अल्पप्राण-महाप्राण</span>
          <ul>
            <li><strong>एदैतोः कण्ठतालु:</strong> ए, ऐ &rarr; कण्ठ + तालु।</li>
            <li><strong>ओदौतोः कण्ठोष्ठम्:</strong> ओ, औ &rarr; कण्ठ + ओष्ठ।</li>
            <li><strong>वकारस्य दन्तोष्ठम्:</strong> व् &rarr; दन्त + ओष्ठ।</li>
            <li><strong>अल्पप्राण (हल्की श्वास):</strong> वर्ग के <strong>१, ३, ५</strong> वर्ण + य् र् ल् व्।</li>
            <li><strong>महाप्राण (अधिक श्वास):</strong> वर्ग के <strong>२, ४</strong> वर्ण + श् ष् स् ह्।</li>
          </ul>
        </div>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — 'श', 'ष', 'स' एतेषां त्रयाणाम् उच्चारणस्थानानि पृथक्-पृथक् लिखत।</span>
          <p><strong>उत्तरम्:</strong> श् = <strong>तालु</strong> (इचुयशानां तालु); ष् = <strong>मूर्धा</strong> (ऋटुरषाणां मूर्धा); स् = <strong>दन्ताः</strong> (लृतुलसानां दन्ताः)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — कण्ठतालु-उच्चारितौ द्वौ स्वरौ कौ स्तः?</span>
          <p><strong>उत्तरम्:</strong> <strong>ए</strong> तथा <strong>ऐ</strong> ('एदैतोः कण्ठतालु' यतः ए = अ + इ)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — चवर्गस्य पञ्चम-वर्णस्य ('ञ्') उच्चारणस्थाने के स्तः?</span>
          <p><strong>उत्तरम्:</strong> तालु + नासिका (अनुनासिकत्वात् द्वे स्थाने)।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>अधिकतर छात्र <strong>श् (तालव्य)</strong> और <strong>ष् (मूर्धन्य)</strong> को एक समझ बैठते हैं—<em>यश्</em> तालु से और <em>टवर्ग-र-ष</em> मूर्धा से बोले जाते हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "'ऋटुरषाणां _____' सूत्रानुसारं 'ट', 'र', 'ष' वर्णानां शुद्धम् उच्चारणस्थानं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कण्ठः" },
            { id: "b", text: "तालु" },
            { id: "c", text: "मूर्धा" },
            { id: "d", text: "ओष्ठौ" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "पाणिनीय सूत्र 'ऋटुरषाणां मूर्धा' से ऋ, टवर्ग, र् तथा ष् का स्थान मूर्धा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'वकारस्य दन्तोष्ठम्' इत्यस्मात् सूत्रात् 'व्' वर्णस्य उच्चारणस्थानं किम् अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कण्ठतालु" },
            { id: "b", text: "दन्त + ओष्ठ (दन्तोष्ठम्)" },
            { id: "c", text: "केवलं नासिका" },
            { id: "d", text: "मूर्धा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'वकारस्य दन्तोष्ठम्' सूत्र के अनुसार 'व्' के उच्चारण में ऊपरी दाँत और निचला होंठ मिलते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "वर्गों के प्रथम, तृतीय और पञ्चम व्यञ्जन 'महाप्राण' कहलाते हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। वर्ग के १, ३, ५ वर्ण अल्पप्राण (कम श्वास वाले) और २, ४ वर्ण महाप्राण होते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "शुद्धानि उच्चारणस्थान-मेलनानि चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "ह् तथा विसर्गः (ः) — कण्ठः" },
            { id: "b", text: "च्, य् तथा श् — तालु" },
            { id: "c", text: "त्, ल् तथा स् — दन्ताः" },
            { id: "d", text: "प्, फ्, ब् — मूर्धा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "पवर्ग (प्, फ्, ब्, भ्, म्) ओष्ठ से उच्चरित होता है; शेष तीनों युग्म पूर्णतः शुद्ध हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "परिशिष्टम् १ — अन्वयः एवं श्लोक-रचना",
      description:
        "परिशिष्ट 1 (Ch. 12) — पद्य से गद्य-क्रम (अन्वयः) बनाने के नियम: कर्ता-कर्म-क्रिया संयोजन, सर्वनाम-अध्याहार तथा श्लोकार्थ बोध।",
      htmlContent: `
        <h2>1. अन्वयः किम्? (What is Anvaya?)</h2>
        <p>संस्कृत श्लोकों में छंद (Meter) के नियम बनाए रखने के लिए शब्दों का क्रम प्रायः आगे-पीछे कर दिया जाता है। जब हम छंदोबद्ध श्लोक के पदों को पुनः <strong>स्वाभाविक गद्य-क्रम (कर्ता &rarr; विशेषण &rarr; कर्म/अधिकरण &rarr; क्रिया)</strong> में सजाकर सार्थक वाक्य बनाते हैं, उसे <strong>अन्वयः</strong> कहते हैं।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">अन्वय-निर्माणस्य पञ्च सोपानानि (5-Step Rule)</span>
          <ol>
            <li>सर्वप्रथम श्लोक की समस्त <strong>संधियाँ</strong> अलग करें (पृथक्करण)।</li>
            <li>श्लोक का मुख्य <strong>क्रियापद (Verb)</strong> पहचानकर अंत में रखें।</li>
            <li>क्रिया से <em>'कः?'</em> (कौन) पूछकर <strong>कर्ता (प्रथमा विभक्ति)</strong> सबसे पहले रखें।</li>
            <li><em>'किम्/कम्?'</em> पूछकर <strong>कर्म</strong> और उसके विशेषणों को साथ जोड़ें।</li>
            <li>अव्ययों (च, अपि, तु, एव) और छूटे हुए कर्ता/क्रिया (अध्याहार कोष्ठक में) को उचित स्थान पर रखें।</li>
          </ol>
        </div>

        <h2>2. सप्रमाण अन्वयः उदाहरणानि (Solved Examples)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् १ — विद्या-महिमा श्लोकः</span>
          <p><strong>श्लोकः:</strong> <span class="note-formula">विद्या ददाति विनयं विनयाद् याति पात्रताम्। पात्रत्वाद् धनमाप्नोति धनाद् धर्मं ततः सुखम्॥</span></p>
          <p><strong>अन्वयः:</strong> विद्या विनयं ददाति, विनयात् (जनः) पात्रतां याति, पात्रत्वात् धनम् आप्नोति, धनात् धर्मं (प्राप्नोति), ततः सुखम् (प्राप्नोति)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् २ — परोपकार-सुभाषितम्</span>
          <p><strong>श्लोकः:</strong> <span class="note-formula">परोपकाराय फलन्ति वृक्षाः परोपकाराय वहन्ति नद्यः। परोपकाराय दुहन्ति गावः परोपकारार्थमिदं शरीरम्॥</span></p>
          <p><strong>अन्वयः:</strong> वृक्षाः परोपकाराय फलन्ति, नद्यः परोपकाराय वहन्ति, गावः परोपकाराय दुहन्ति, इदं शरीरं (अपि) परोपकारार्थम् (अस्ति)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् ३ — रिक्तस्थान-अन्वय अभ्यासः (Exam Style)</span>
          <p><strong>श्लोकः:</strong> <em>आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः।</em></p>
          <p><strong>अन्वयः:</strong> हि <strong>मनुष्याणां</strong> शरीरस्थः महान् <strong>रिपुः</strong> <strong>आलस्यम्</strong> (अस्ति)।</p>
        </div>

        <h2>3. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>अन्वय में मूल श्लोक के शब्दों की विभक्ति या वचन कभी न बदलें—केवल संधि अलग कर सही क्रम में रखें।</p>
        </div>
      `,
      questions: [
        {
          text: "पद्यस्य (श्लोकस्य) पदानां गद्य-क्रमेण (कर्ता-कर्म-क्रिया-क्रमेण) संयोजनं किं कथ्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सन्धिः" },
            { id: "b", text: "अन्वयः" },
            { id: "c", text: "समासः" },
            { id: "d", text: "प्रत्ययः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "श्लोक के शब्दों को गद्य के स्वाभाविक अर्थ-क्रम में रखना 'अन्वय' कहलाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'सत्सङ्गतिः कथय किं न करोति पुंसाम्' अस्य शुद्धः अन्वयः कः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कथय, सत्सङ्गतिः पुंसां किं न करोति?" },
            { id: "b", text: "पुंसां कथय न किं करोति सत्सङ्गतिः?" },
            { id: "c", text: "करोति किं पुंसां न सत्सङ्गतिः कथय?" },
            { id: "d", text: "न पुंसां कथय सत्सङ्गतिः किम्?" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "सम्बोधन/आदेश 'कथय' के बाद कर्ता (सत्सङ्गतिः) &rarr; संबंध (पुंसाम्) &rarr; कर्म (किम्) &rarr; निषेध+क्रिया (न करोति) क्रम शुद्ध है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "अन्वय करते समय श्लोक के शब्दों की मूल विभक्ति और वचन को अपनी इच्छा से बदल देना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। अन्वय में केवल संधि-विच्छेद और पद-क्रम व्यवस्थित किया जाता है; विभक्ति-वचन ज्यों के त्यों रहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "शुद्ध-अन्वय-निर्माणस्य नियमाः के सन्ति? (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "प्रथमं संयुक्तपदानां सन्धि-विच्छेदः करणीयः" },
            { id: "b", text: "मुख्य-क्रियापदं वाक्यान्ते स्थापनीयम्" },
            { id: "c", text: "विशेषणं विशेष्यस्य समीपे स्थापनीयम्" },
            { id: "d", text: "श्लोकस्य क्रियापदानि सर्वेषु अन्वयेषु लोप्तव्यानि" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation: "संधि-विच्छेद, क्रिया का अंत में स्थापन और विशेषण-विशेष्य निकटता अन्वय के मुख्य नियम हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "परिशिष्टम् २ — समास-प्रकरणम्",
      description:
        "परिशिष्ट 2 (Ch. 13) — समसनं समासः: अव्ययीभावः, तत्पुरुषः, कर्मधारयः, द्विगुः, द्वन्द्वः एवं बहुव्रीहिः समासों के लक्षण, विग्रह एवं भेद।",
      htmlContent: `
        <h2>1. समासः — संक्षेपीकरण की प्रक्रिया</h2>
        <p><strong>'समसनम्' इति समासः</strong> — जब दो या अधिक पद अपनी बीच की विभक्तियों को छोड़कर एक नवीन समस्तपद (Compound Word) बनाते हैं, तो उसे <strong>समास</strong> कहते हैं। अर्थ स्पष्ट करने के लिए उसे फिर से अलग करने को <strong>विग्रहः</strong> कहते हैं।</p>

        <h2>2. षट्-समास तालिका (Six Major Compounds)</h2>
        <table>
          <thead>
            <tr>
              <th>समासः</th>
              <th>प्रधान-पदम् एवं लक्षणम्</th>
              <th>उदाहरणम् एवं विग्रहः</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>अव्ययीभावः</strong></td>
              <td>पूर्वपदं प्रधानं तथा अव्ययम् (नपुंसकलिंग एकवचन)</td>
              <td>यथाशक्ति (शक्तिम् अनतिक्रम्य); उपगङ्गम् (गङ्गायाः समीपम्); निर्मक्षिकम् (मक्षिकाणाम् अभावः)</td>
            </tr>
            <tr>
              <td><strong>तत्पुरुषः</strong></td>
              <td>उत्तरपदं प्रधानम्; द्वितीया से सप्तमी तक विभक्ति-लोप</td>
              <td>राजपुरुषः (राज्ञः पुरुषः); ग्रामगतः (ग्रामं गतः); वृक्षपतितः (वृक्षात् पतितः)</td>
            </tr>
            <tr>
              <td><strong>कर्मधारयः</strong></td>
              <td>विशेषण-विशेष्य अथवा उपमान-उपमेय संबंधः</td>
              <td>नीलोत्पलम् (नीलम् उत्पलम्); महापुरुषः (महान् च असौ पुरुषः); घनश्यामः (घनः इव श्यामः)</td>
            </tr>
            <tr>
              <td><strong>द्विगुः</strong></td>
              <td>पूर्वपदं संख्यावाचकम् (समूह अर्थे)</td>
              <td>पञ्चवटी (पञ्चानां वटानां समाहारः); त्रिभुवनम् (त्रयाणां भुवनानां समाहारः)</td>
            </tr>
            <tr>
              <td><strong>द्वन्द्वः</strong></td>
              <td>उभयपदं प्रधानम् ('च' कारार्थे)</td>
              <td>मातापितरौ (माता च पिता च); रामलक्ष्मणौ (रामः च लक्ष्मणः च)</td>
            </tr>
            <tr>
              <td><strong>बहुव्रीहिः</strong></td>
              <td>अन्यपदार्थः प्रधानः ('यस्य सः')</td>
              <td>पीताम्बरः (पीतम् अम्बरं यस्य सः — श्रीकृष्णः); दशाननः (दश आननानि यस्य सः — रावणः)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — 'चक्रपाणिः' तथा 'नीलकण्ठः' इत्यत्र समास-नाम विग्रहं च लिखत।</span>
          <p><strong>उत्तरम्:</strong> चक्रं पाणौ यस्य सः = <strong>चक्रपाणिः (विष्णुः)</strong> — बहुव्रीहि समासः। नीलः कण्ठः यस्य सः = <strong>नीलकण्ठः (शिवः)</strong> — बहुव्रीहि समासः।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — कर्मधारय व बहुव्रीहि में अंतर कैसे पहचानें?</span>
          <p><strong>उत्तरम्:</strong> यदि <em>'पीताम्बरम्'</em> का अर्थ 'पीला वस्त्र' (अम्बर पर बल) हो तो कर्मधारय (पीतम् अम्बरम्); यदि <em>'पीताम्बरः'</em> का अर्थ 'पीले वस्त्र धारण करने वाले श्रीकृष्ण' (तीसरे व्यक्ति पर बल) हो तो बहुव्रीहि समास होता है!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — विग्रहं कुरुत: 'प्रतिदिनम्', 'सुखदुःखे', 'शताब्दी'</span>
          <p><strong>उत्तरम्:</strong> दिनं दिनं प्रति (अव्ययीभावः); सुखं च दुःखं च (द्वन्द्वः); शतानाम् अब्दानां समाहारः (द्विगुः)।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">सावधानी</span>
          <p>'द्विगु' समास हमेशा समूहार्थ में होता है; यदि संख्या-पूर्वपद वाला शब्द किसी <em>तीसरे व्यक्ति</em> का बोध कराए (जैसे <strong>त्रिनेत्रः</strong> = तीन नेत्र हैं जिसके अर्थात शिव, <strong>चतुर्मुखः</strong> = ब्रह्मा), तो वह द्विगु नहीं बल्कि <strong>बहुव्रीहि</strong> समास होगा!</p>
        </div>
      `,
      questions: [
        {
          text: "'यथाशक्ति' पदे कः समासः विग्रहश्च कः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "तत्पुरुषः — यथा च शक्तिः" },
            { id: "b", text: "अव्ययीभावः — शक्तिम् अनतिक्रम्य" },
            { id: "c", text: "द्वन्द्वः — शक्तिः च यथा च" },
            { id: "d", text: "द्विगुः — यथानां शक्तीनां समाहारः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'यथा' अव्यय के अनतिक्रमण अर्थ में 'शक्तिम् अनतिक्रम्य' विग्रह होकर अव्ययीभाव समास बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'त्रिनेत्रः' (त्रीणि नेत्राणि यस्य सः — शिवः) इत्यत्र कः समासः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "द्विगु समासः" },
            { id: "b", text: "बहुव्रीहि समासः" },
            { id: "c", text: "अव्ययीभाव समासः" },
            { id: "d", text: "द्वन्द्व समासः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "संख्यावाची 'त्रि' होते हुए भी अन्यपद (भगवान शिव) प्रधान होने के कारण यह बहुव्रीहि समास है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "द्वन्द्व समास में दोनों पदों का अर्थ समान रूप से प्रधान होता है और विग्रह में 'च' लगता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "सत्यम्। 'उभयपदार्थप्रधानो द्वन्द्वः' — यथा रामः च लक्ष्मणः च = रामलक्ष्मणौ।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "समास-विग्रहयोः शुद्धानि युग्मानि चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मातापितरौ = माता च पिता च (द्वन्द्वः)" },
            { id: "b", text: "राजपुत्रः = राज्ञः पुत्रः (तत्पुरुषः)" },
            { id: "c", text: "पञ्चपात्रम् = पञ्चानां पात्राणां समाहारः (द्विगुः)" },
            { id: "d", text: "नीलकमलम् = नीलात् कमलम् (अव्ययीभावः)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "'नीलकमलम्' (नीलं कमलम्) विशेषण-विशेष्य होने से कर्मधारय समास है; शेष तीनों युग्म शुद्ध हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "परिशिष्टम् ३ — वाच्य-परिवर्तनम्",
      description:
        "परिशिष्ट 3 (Ch. 14) — कर्तृवाच्यम्, कर्मवाच्यम् तथा भाववाच्यम्: विभक्ति-नियमाः, 'यक्' प्रत्यय-युक्त आत्मनेपद क्रियारूप तथा परिवर्तन अभ्यासः।",
      htmlContent: `
        <h2>1. वाच्य-त्रयस्य परिचयः (Three Voices in Sanskrit)</h2>
        <p>क्रिया के कहने का ढंग (Voice) <strong>वाच्य</strong> कहलाता है—अर्थात् वाक्य में क्रिया कर्ता, कर्म या स्वयं भाव में से किसका अनुसरण करती है:</p>
        <table>
          <thead>
            <tr>
              <th>वाच्यम्</th>
              <th>कर्ता विभक्तिः</th>
              <th>कर्म विभक्तिः</th>
              <th>क्रिया नियमः</th>
              <th>उदाहरणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>कर्तृवाच्यम्</strong> (Active)</td>
              <td>प्रथमा (1)</td>
              <td>द्वितीया (2)</td>
              <td><strong>कर्तृ-अनुसारम्</strong> (परस्मै/आत्मनेपद)</td>
              <td><span class="note-formula">बालकः पुस्तकं पठति।</span></td>
            </tr>
            <tr>
              <td><strong>कर्मवाच्यम्</strong> (Passive)</td>
              <td>तृतीया (3)</td>
              <td>प्रथमा (1)</td>
              <td><strong>कर्म-अनुसारम्</strong> (मूलधातु + य + ते/एते/अन्ते)</td>
              <td><span class="note-formula">बालकेन पुस्तकं पठ्यते।</span></td>
            </tr>
            <tr>
              <td><strong>भाववाच्यम्</strong> (Impersonal)</td>
              <td>तृतीया (3)</td>
              <td><em>अकर्मक (नास्ति)</em></td>
              <td>सदैव <strong>प्रथमपुरुष एकवचन</strong> (ते)</td>
              <td><span class="note-formula">बालकेन हस्यते।</span></td>
            </tr>
          </tbody>
        </table>

        <h2>2. महत्वपूर्ण धातुओं के कर्मवाच्य (य + ते) रूप</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">ध्यान देने योग्य परिवर्तित क्रियारूप</span>
          <ul>
            <li>पठ् &rarr; पठ्यते | लिख् &rarr; लिख्यते | गम् &rarr; गम्यते | दृश् &rarr; दृश्यते</li>
            <li><strong>संप्रसारण (इ/उ/ऋ परिवर्तन):</strong> दा &rarr; <strong>दीयते</strong> | पा &rarr; <strong>पीयते</strong> | कृ &rarr; <strong>क्रियते</strong> | भू &rarr; <strong>भूयते</strong> | वच् &rarr; <strong>उच्यते</strong> | स्वप् &rarr; <strong>सुप्यते</strong>।</li>
          </ul>
        </div>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Transformations)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् १ — वचन-परिवर्तनम् (एकवचनात् बहुवचने कर्म)</span>
          <p><strong>कर्तृवाच्य:</strong> <em>अहं फले खादामि।</em> (मैं दो फल खाता हूँ)</p>
          <p><strong>कर्मवाच्य:</strong> <em>मया <strong>फले खाद्येते</strong>।</em> (यहाँ कर्म 'फले' द्विवचन है, अतः क्रिया भी द्विवचन 'खाद्येते' हुई!)</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् २ — कर्मवाच्यात् कर्तृवाच्यम्</span>
          <p><strong>कर्मवाच्य:</strong> <em>छात्रैः श्लोकाः स्मर्यन्ते।</em></p>
          <p><strong>कर्तृवाच्य:</strong> <em>छात्राः श्लोकान् स्मरन्ति।</em></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">उदाहरणम् ३ — अकर्मक धातु का भाववाच्यम्</span>
          <p><strong>कर्तृवाच्य:</strong> <em>त्वं तिष्ठसि।</em> &rarr; <strong>भाववाच्य:</strong> <em>त्वया स्थीयते।</em> (कर्ता तृतीया 'त्वया', क्रिया सदैव प्र. पु. एकवचन 'स्थीयते')।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">१२१ &rarr; ३११ सूत्र स्मरणम्</span>
          <p><strong>कर्तृवाच्य = १२१</strong> (कर्ता १, कर्म २, क्रिया १-कर्तानुसार) तथा <strong>कर्मवाच्य = ३११</strong> (कर्ता ३, कर्म १, क्रिया १-कर्मानुसार)। कर्मवाच्य में यदि कर्ता 'मया' (उत्तम पुरुष) हो फिर भी कर्म 'ग्रन्थः' (प्रथम पुरुष) होने से क्रिया <strong>पठ्यते</strong> (प्रथम पुरुष) ही लगेगी!</p>
        </div>
      `,
      questions: [
        {
          text: "'छात्रः ग्रन्थं पठति' अस्य वाक्यस्य शुद्धं कर्मवाच्यं किम्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "छात्रेण ग्रन्थं पठति" },
            { id: "b", text: "छात्रेण ग्रन्थः पठ्यते" },
            { id: "c", text: "छात्रः ग्रन्थः पठ्यते" },
            { id: "d", text: "छात्राय ग्रन्थः पठ्यन्ते" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "कर्मवाच्य (3-1-1) के अनुसार कर्ता तृतीया (छात्रेण), कर्म प्रथमा (ग्रन्थः) तथा क्रिया कर्मानुसार एकवचन (पठ्यते) होगी।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'अहं जलं पिबामि' अस्य कर्मवाच्य-परिवर्तनं चिनुत:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "मया जलं पीयते" },
            { id: "b", text: "मया जलं पिब्यते" },
            { id: "c", text: "मां जलं पीये" },
            { id: "d", text: "अहं जलं पीयते" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'अहम्' की तृतीया 'मया', 'जलं' (नपुंसक प्रथमा) तथा 'पा' धातु से कर्मवाच्य में 'पीयते' रूप बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "भाववाच्य केवल अकर्मक धातुओं के साथ होता है और उसमें क्रिया सदैव प्रथम पुरुष एकवचन में रहती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सत्यम्। भाववाच्य में कर्म नहीं होता, कर्ता तृतीया में और क्रिया सदा प्रथमपुरुष एकवचन (हस्यते, स्थीयते, सुप्पते) रहती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "वाच्य-परिवर्तनस्य शुद्धाः क्रिया-युग्माः के सन्ति? (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "करोति &rarr; क्रियते" },
            { id: "b", text: "ददाति &rarr; दीयते" },
            { id: "c", text: "पश्यति &rarr; दृश्यते" },
            { id: "d", text: "पठति &rarr; पठति एव (न कोऽपि भेदः)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation: "कर्मवाच्य में कृ&rarr;क्रियते, दा&rarr;दीयते, दृश्&rarr;दृश्यते और पठ्&rarr;पठ्यते बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "परिशिष्टम् ४ — शब्दरूपाणि",
      description:
        "परिशिष्ट 4 (Ch. 15) — अकारान्त-इकारान्त-उकारान्त-ऋकारान्त संज्ञा शब्दों (बालक, लता, मुनि, नदी, भानु, मातृ/पितृ) तथा सर्वनामों (अस्मद्, युष्मद्, तत्, किम्) के रूपाभ्यास व कारक-प्रयोग।",
      htmlContent: `
        <h2>1. संज्ञा-सर्वनाम रूपाणां व्यावहारिकः परिचयः</h2>
        <p>संस्कृत वाक्यरचना में शुद्ध विभक्ति-चयन के लिए अकारान्त पुल्लिंग, आकारान्त स्त्रीलिंग, इकारान्त, ऋकारान्त एवं प्रमुख सर्वनामों के रूप कंठस्थ होना अनिवार्य है। विशेषतः तृतीया, चतुर्थी, पञ्चमी, षष्ठी और सप्तमी में होने वाले सूक्ष्म अंतरों पर ध्यान दें:</p>

        <table>
          <thead>
            <tr>
              <th>विभक्तिः</th>
              <th>बालक (अ-पुं.)</th>
              <th>लता (आ-स्त्री.)</th>
              <th>मुनि (इ-पुं.)</th>
              <th>पितृ (ऋ-पुं.)</th>
              <th>अस्मद् (मैं/हम)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>प्रथमा</td>
              <td>बालकः, बालकौ, बालकाः</td>
              <td>लता, लते, लताः</td>
              <td>मुनिः, मुनी, मुनयः</td>
              <td>पिता, पितरौ, पितरः</td>
              <td>अहम्, आवाम्, वयम्</td>
            </tr>
            <tr>
              <td>द्वितीया</td>
              <td>बालकम्, बालकौ, बालकान्</td>
              <td>लताम्, लते, लताः</td>
              <td>मुनिम्, मुनी, मुनीन्</td>
              <td>पितरम्, पितरौ, पितॄन्</td>
              <td>माम्, आवाम्, अस्मान्</td>
            </tr>
            <tr>
              <td>तृतीया</td>
              <td>बालकेन, बालकाभ्याम्, बालकैः</td>
              <td>लतया, लताभ्याम्, लताभिः</td>
              <td>मुनिना, मुनिभ्याम्, मुनिभिः</td>
              <td>पित्रा, पितृभ्याम्, पितृभिः</td>
              <td>मया, आवाभ्याम्, अस्माभिः</td>
            </tr>
            <tr>
              <td>चतुर्थी</td>
              <td>बालकाय, बालकाभ्याम्, बालकेभ्यः</td>
              <td>लतायै, लताभ्याम्, लताभ्यः</td>
              <td>मुनये, मुनिभ्याम्, मुनिभ्यः</td>
              <td>पित्रे, पितृभ्याम्, पितृभ्यः</td>
              <td>मह्यम्, आवाभ्याम्, अस्मभ्यम्</td>
            </tr>
            <tr>
              <td>पञ्चमी</td>
              <td>बालकात्, बालकाभ्याम्, बालकेभ्यः</td>
              <td>लतायाः, लताभ्याम्, लताभ्यः</td>
              <td>मुनेः, मुनिभ्याम्, मुनिभ्यः</td>
              <td>पितुः, पितृभ्याम्, पितृभ्यः</td>
              <td>मत्, आवाभ्याम्, अस्मत्</td>
            </tr>
            <tr>
              <td>षष्ठी</td>
              <td>बालकस्य, बालकयोः, बालकानाम्</td>
              <td>लतायाः, लतयोः, लतानाम्</td>
              <td>मुनेः, मुन्योः, मुनीनाम्</td>
              <td>पितुः, पित्रोः, पितॄणाम्</td>
              <td>मम, आवयोः, अस्माकम्</td>
            </tr>
            <tr>
              <td>सप्तमी</td>
              <td>बालके, बालकयोः, बालकेषु</td>
              <td>लतायाम्, लतयोः, लतासु</td>
              <td>मुनौ, मुन्योः, मुनिषु</td>
              <td>पितरि, पित्रोः, पितृषु</td>
              <td>मयि, आवयोः, अस्मासु</td>
            </tr>
          </tbody>
        </table>

        <h2>2. उपपद-विभक्तिः (Special Preposition Case Rules)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">परीक्षायाम् अत्यन्तम् उपयोगिनः नियमाः</span>
          <ul>
            <li><strong>द्वितीया:</strong> उभयतः, परितः, समया, निकषा, प्रति, विना (<em>ग्रामं परितः वृक्षाः सन्ति</em>)।</li>
            <li><strong>तृतीया:</strong> सह, साकम्, समम्, अलम् (निषेधार्थे), हीनः (<em>पित्रा सह पुत्रः गच्छति</em>)।</li>
            <li><strong>चतुर्थी:</strong> दा (देना), रुच् (अच्छा लगना), नमः, स्वस्ति (<em>बालकाय मोदकं रोचते</em>)।</li>
            <li><strong>पञ्चमी:</strong> बहिः, भी (डरना), ऋते, पृथक् (<em>सिंहात् बालकः बिभेति</em>)।</li>
          </ul>
        </div>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — '_____ सह सीता वनम् अगच्छत्।' (राम)</span>
          <p><strong>उत्तरम्:</strong> 'सह' के योग में तृतीया विभक्ति &rarr; <strong>रामेण</strong> सह सीता वनम् अगच्छत्।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — '_____ मोदकं रोचते।' (लता)</span>
          <p><strong>उत्तरम्:</strong> 'रुच्' धातु (रुच्यर्थानां प्रीयमाणः) के योग में चतुर्थी विभक्ति &rarr; <strong>लतायै</strong> मोदकं रोचते।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — 'मुनि' तथा 'पितृ' शब्दयोः सप्तमी एकवचन रूपे लिखत।</span>
          <p><strong>उत्तरम्:</strong> मुनि &rarr; <strong>मुनौ</strong>; पितृ &rarr; <strong>पितरि</strong>।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">णत्व विधान व हलन्त सावधानी</span>
          <p>'राम', 'नर', 'पितृ', 'मुनि' आदि में <strong>र्</strong> या <strong>ष्</strong> होने पर तृतीया/षष्ठी बहुवचन में 'न' का <strong>'ण'</strong> हो जाता है—जैसे <em>रामेण</em> (बालकेन में नहीं), <em>पितॄणाम्</em>, <em>मुनिषु / लतासु</em> ('सु' vs 'षु' का भेद ध्यान रखें)।</p>
        </div>
      `,
      questions: [
        {
          text: "'_____ नमः।' (गुरु) — रिक्तस्थानपूर्त्यर्थं शुद्धं रूपं चिनुत:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गुरुम्" },
            { id: "b", text: "गुरवे" },
            { id: "c", text: "गुरोः" },
            { id: "d", text: "गुरौ" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'नमः' के योग में चतुर्थी विभक्ति होती है और उकारान्त 'गुरु' की चतुर्थी एकवचन 'गुरवे' है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'पितृ' शब्दस्य तृतीया एकवचनं तथा सप्तमी एकवचनं रूपे के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पित्रा तथा पितरि" },
            { id: "b", text: "पित्रे तथा पितुः" },
            { id: "c", text: "पितरं तथा पितुः" },
            { id: "d", text: "पितृणा तथा पित्रे" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "ऋकारान्त 'पितृ' का तृतीया एकवचन 'पित्रा' और सप्तमी एकवचन 'पितरि' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'सह' अव्यय के योग में संस्कृत में सदैव पञ्चमी विभक्ति का प्रयोग किया जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'सहयुक्तेऽप्रधाने' सूत्र से 'सह/साकं/समम्' के योग में तृतीया विभक्ति (जैसे मित्रेण सह) होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अधोलिखितेषु शुद्धानि उपपद-विभक्ति-वाक्यानि चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "विद्यालयं परितः वृक्षाः सन्ति (परितः योगे द्वितीया)" },
            { id: "b", text: "मात्रा सह पुत्री गच्छति (सह योगे तृतीया)" },
            { id: "c", text: "चोरात् बालकः बिभेति (भी धातु योगे पञ्चमी)" },
            { id: "d", text: "बालकस्य मोदकं रोचते (रुच् धातु योगे षष्ठी)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "'रुच्' के योग में षष्ठी नहीं अपितु चतुर्थी ('बालकाय मोदकं रोचते') होती है; शेष तीनों शुद्ध हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "परिशिष्टम् ५ — धातुरूपाणि",
      description:
        "परिशिष्ट 5 (Ch. 16) — परस्मैपदी एवं आत्मनेपदी धातुरूपाणि (पठ्, गम्, भू, कृ, अस्, सेव्, लभ्) पञ्चसु लकारेषु (लट्, लृट्, लङ्, लोट्, विधिलिङ्) तथा काल-परिवर्तनम्।",
      htmlContent: `
        <h2>1. पञ्च लकाराः — काल एवं भाव-प्रयोगः</h2>
        <p>संस्कृत में क्रिया की मुख्य काल/अर्थ अवस्थाएँ पाँच प्रमुख लकारों द्वारा व्यक्त होती हैं:</p>
        <table>
          <thead>
            <tr>
              <th>लकारः</th>
              <th>अर्थः (Tense / Mood)</th>
              <th>'पठ्' प्रथमपुरुष एकवचन-द्विवचन-बहुवचन</th>
              <th>'भू (भव्)' प्रथमपुरुष</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>लट्</strong></td>
              <td>वर्तमान कालः (Present)</td>
              <td>पठति, पठतः, पठन्ति</td>
              <td>भवति, भवतः, भवन्ति</td>
            </tr>
            <tr>
              <td><strong>लृट्</strong></td>
              <td>भविष्यत् कालः (Future)</td>
              <td>पठिष्यति, पठिष्यतः, पठिष्यन्ति</td>
              <td>भविष्यति, भविष्यतः, भविष्यन्ति</td>
            </tr>
            <tr>
              <td><strong>लङ्</strong></td>
              <td>अनद्यतन भूतकालः (Past — 'अ' पूर्वम्)</td>
              <td>अपठत्, अपठताम्, अपठन्</td>
              <td>अभवत्, अभवताम्, अभवन्</td>
            </tr>
            <tr>
              <td><strong>लोट्</strong></td>
              <td>आज्ञा / अनुज्ञा (Imperative)</td>
              <td>पठतु, पठताम्, पठन्तु</td>
              <td>भवतु, भवताम्, भवन्तु</td>
            </tr>
            <tr>
              <td><strong>विधिलिङ्</strong></td>
              <td>चाहिए / उपदेशः (Potential)</td>
              <td>पठेत्, पठेताम्, पठेयुः</td>
              <td>भवेत्, भवेताम्, भवेयुः</td>
            </tr>
          </tbody>
        </table>

        <h2>2. विशिष्ट धातवः — 'अस्', 'कृ' तथा आत्मनेपदी 'सेव् / लभ्'</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">बहुप्रयुक्त रूप-स्मरणम्</span>
          <ul>
            <li><strong>अस् (होना):</strong> लट् (अस्ति, स्तः, सन्ति | अस्मि, स्वः, स्मः); लङ् (आसीत्, आस्ताम्, आसन्); लृट् (भविष्यति); लोट् (अस्तु, स्ताम्, सन्तु)।</li>
            <li><strong>कृ (करना):</strong> लट् (करोति, कुरुतः, कुर्वन्ति); लृट् (करिष्यति); लङ् (अकरोत्, अकुरुताम्, अकुर्वन्); लोट् (करोतु, कुरुताम्, कुर्वन्तु); विधिलिङ् (कुर्यात्, कुर्याताम्, कुर्युः)।</li>
            <li><strong>सेव् (सेवा करना — आत्मनेपद):</strong> लट् (सेवते, सेवेते, सेवन्ते); लृट् (सेविष्यते); लङ् (असेवत); लोट् (सेवताम्); विधिलिङ् (सेवेत)।</li>
          </ul>
        </div>

        <h2>3. अभ्यास प्रश्नोत्तर (Solved Exercises)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न १ — निर्देशानुसारं लकार-परिवर्तनं कुरुत: 'छात्राः पाठं पठन्ति।' (लङ् लकारे)</span>
          <p><strong>उत्तरम्:</strong> छात्राः पाठम् <strong>अपठन्</strong>। (प्रथमपुरुष बहुवचन में 'अ' + धातु + अन् जुड़ता है)।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न २ — 'वयं सत्यं _____।' ('वद्' विधिलिङ् उत्तमपुरुष बहुवचनम्)</span>
          <p><strong>उत्तरम्:</strong> वयं सत्यं <strong>वदेम</strong>। (एयम्, एव, एम — अतः उत्तमपुरुष बहुवचन 'वदेम')।</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">प्रश्न ३ — 'अस्' तथा 'गम्' धात्वोः लृट् (भविष्यत्) प्रथमपुरुष एकवचन रूपे लिखत।</span>
          <p><strong>उत्तरम्:</strong> अस् (भू आदेशः) &rarr; <strong>भविष्यति</strong>; गम् &rarr; <strong>गमिष्यति</strong>।</p>
        </div>

        <h2>4. परीक्षा सावधानी</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">लङ् व लोट् हलन्त भेदः</span>
          <p>लङ् लकार प्रथमपुरुष एकवचन में त् के नीचे <strong>हलन्त (अपठत्)</strong> अनिवार्य है, जबकि मध्यमपुरुष बहुवचन <em>अपठत</em> बिना हलन्त का होता है—यह अंतर अक्सर अंक काट देता है!</p>
        </div>
      `,
      questions: [
        {
          text: "'कृ' धातोः लट् लकार प्रथमपुरुष बहुवचनं तथा लृट् लकार प्रथमपुरुष एकवचनं रूपे के स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "करोन्ति तथा कृष्यति" },
            { id: "b", text: "कुर्वन्ति तथा करिष्यति" },
            { id: "c", text: "कुरुतः तथा करोषि" },
            { id: "d", text: "कुर्युः तथा अकरोत्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'कृ' धातु का लट् प्रथमपुरुष बहुवचन 'कुर्वन्ति' और भविष्यत् काल (लृट्) प्रथमपुरुष एकवचन 'करिष्यति' होता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "'ते सदा सत्यं _____।' (वद् — विधिलिङ् प्रथमपुरुष बहुवचनम्)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वदन्तु" },
            { id: "b", text: "वदेयुः" },
            { id: "c", text: "अवदन्" },
            { id: "d", text: "वदिष्यन्ति" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "विधिलिङ् प्रथमपुरुष बहुवचन में 'एयुः' जुड़कर 'वदेयुः' (उन्हें बोलना चाहिए) बनता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "आत्मनेपदी 'सेव्' धातु का लट् लकार प्रथमपुरुष एकवचन रूप 'सेवति' होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सत्यम् (True)" },
            { id: "false", text: "असत्यम् (False)" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "असत्यम्। 'सेव्' आत्मनेपदी धातु है, अतः इसका रूप 'सेवते, सेवेते, सेवन्ते' चलता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पञ्चसु लकारेषु शुद्धानि क्रियापदानि चिनुत (Select ALL):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अस् धातोः लङ् प्रथमपुरुष एकवचनम् = आसीत्" },
            { id: "b", text: "गम् धातोः लृट् प्रथमपुरुष बहुवचनम् = गमिष्यन्ति" },
            { id: "c", text: "पठ् धातोः लोट् प्रथमपुरुष एकवचनम् = पठतु" },
            { id: "d", text: "भू धातोः लट् उत्तमपुरुष बहुवचनम् = भवन्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "'भू' का लट् उत्तमपुरुष बहुवचन 'भवामः' होता है ('भवन्ति' प्रथमपुरुष है); शेष तीनों पूर्णतः शुद्ध हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
