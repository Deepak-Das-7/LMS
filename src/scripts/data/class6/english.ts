import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS6_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Poorvi (NCERT Class 6) — Five engaging units covering fables, friendship, nature, sports & wellness, and Indian culture & perseverance across 15 chapters.",
  books: [
    {
      title: "Class 6 Poorvi — Complete Literature, Grammar & Vocabulary Guide",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF guide covering all 5 units and 15 chapters of Class 6 Poorvi with chapter summaries, character profiles, poetic devices, and grammar sheets.",
      fileName: "class6-poorvi-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Units 1 & 2: Fables, Folk Tales & Friendship (Ch. 1 - 6)",
          lines: [
            "1. A Bottle of Dew: Rama Natha learns that hard work—not magic potions—creates real wealth.",
            "2. The Raven and the Fox: Jean de La Fontaine's fable warning against vanity and sweet flattery.",
            "3. Rama to the Rescue: Clever husband-and-wife teamwork uses presence of mind to alert kotwal Rama against a thief.",
            "4. The Unlikely Best Friends: Touching tale of Gajaraj the elephant and Buntee the dog proving friendship knows no size.",
            "5. A Friend's Prayer: Warm lyric poem celebrating loyalty, kindness, and wishing the very best for a friend.",
            "6. The Chair: Mario discovers through a magic chair who his true friends really are.",
          ],
        },
        {
          heading: "Units 3, 4 & 5: Nature, Wellness & Incredible India (Ch. 7 - 15)",
          lines: [
            "7. Neem Baba: Dialogue with an ancient Neem tree revealing its medicinal uses (leaves, bark, twigs, seed oil).",
            "8. What a Bird Thought: Poem tracing a bird's expanding worldview from shell -> nest -> leaves -> open sky.",
            "9. Spices that Heal Us: Grandmother's kitchen wisdom on turmeric, ginger, cumin, cardamom, clove, and fenugreek.",
            "10. Change of Heart: Prabhat learns from Surya that enjoying the game matters more than winning at all costs.",
            "11. The Winner: Short lyric poem capturing breathless joy and dusk-time outdoor play.",
            "12. Yoga-A Way of Life: Holistic guide to asanas, pranayama, mindfulness, and WHO recognition of yoga.",
            "13. Hamara Bharat-Incredible India!: Ek Bharat Shreshtha Bharat celebration of regional arts (Aipan, Dhokra, Kondapalli, Coconut craft).",
            "14. The Kites: Daphne Lister's imaginative poem comparing colourful kites to soaring paper birds.",
            "15. Ila Sachani: Embroidering Dreams with her Feet: Inspiring biography of Kathiawar embroidery artist Ila Sachani.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 6 English — Poorvi Units 1-3 Assessment (Ch. 1 to 9)",
      description:
        "Comprehensive unit exam covering Fables & Folk Tales, Friendship, and Nurturing Nature.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "A Bottle of Dew",
        "The Raven and the Fox",
        "Rama to the Rescue",
        "The Unlikely Best Friends",
        "A Friend's Prayer",
        "The Chair",
        "Neem Baba",
        "What a Bird Thought",
        "Spices that Heal Us",
      ],
    },
    {
      title: "Class 6 English — Poorvi Units 4-5 Assessment (Ch. 10 to 15)",
      description:
        "Comprehensive unit exam covering Sports & Wellness and Culture & Tradition.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Change of Heart",
        "The Winner",
        "Yoga—A Way of Life",
        "Hamara Bharat—Incredible India!",
        "The Kites",
        "Ila Sachani: Embroidering Dreams with her Feet",
      ],
    },
  ],
  chapters: [
    {
      title: "A Bottle of Dew",
      description:
        "Unit 1 – Fables and Folk Tales. Rama Natha learns that honest hard work, not magic shortcuts, brings lasting prosperity.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Introduction</h2>
        <p><strong>"A Bottle of Dew"</strong> by Sudha Murty opens <em>Poorvi</em> Unit 1 with a memorable lesson. Rama Natha, the son of a rich landlord, wastes years looking for a magic potion to turn objects into gold until wise sage Mahipati gives him an unusual task—collecting five litres of morning dew from banana plants he tends himself! Through six patient years of planting, watering, and harvesting, Rama Natha discovers that hard work—not magic—creates lasting prosperity.</p>
        <ul>
          <li>Understand the central theme that <strong>honest labour and perseverance</strong> are the real magic behind wealth.</li>
          <li>Master <strong>homophones</strong> (<span class="note-formula">dew / due</span>, <span class="note-formula">won / one</span>, <span class="note-formula">son / sun</span>, <span class="note-formula">see / sea</span>) in context.</li>
          <li>Practise sequencing plot events and writing compound sentences with conjunctions.</li>
        </ul>

        <h2>2. Story Analysis & Character Journey</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How the Sage's "Trick" Worked</span>
          <p>Sage Mahipati knew no potion could turn copper to gold. By asking Rama Natha to plant and water banana trees himself to gather five litres of morning dew, the sage gently redirected Rama Natha's energy into productive farming! Over six years, Rama Natha cleared wasteland and grew lush banana rows while his wife <strong>Madhumati</strong> gathered and sold abundant baskets of fruit in the market—turning honest effort into trunks of real gold coins.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Initial Attitude / Role</th>
              <th>Transformation / Wisdom</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rama Natha</strong></td>
              <td>Lazy daydreamer hunting magic potions; neglected inherited land</td>
              <td>Becomes a diligent, proud, self-reliant farmer</td>
            </tr>
            <tr>
              <td><strong>Madhumati</strong></td>
              <td>Practical, patient, supportive wife</td>
              <td>Turns the harvest into steady income at the market</td>
            </tr>
            <tr>
              <td><strong>Sage Mahipati</strong></td>
              <td>Wise, compassionate mentor</td>
              <td>Teaches the dignity of labour through action rather than scolding</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining the Turning Point</span>
          <p><strong>Question:</strong> Why did Sage Mahipati drop a few drops of dew onto a copper vessel that did NOT turn to gold?</p>
          <p><strong>Answer:</strong> To shock Rama Natha out of believing in shortcuts! Before Rama Natha could feel cheated, Madhumati brought in chests of gold coins—and the sage revealed that <em>their own six years of farming</em> had created the "magic" gold!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Homophones Practice</span>
          <p><strong>Problem:</strong> Choose the right word: (a) Morning (dew / due) glistened on the leaves. (b) Their hard work (won / one) great rewards. (c) The landlord's (son / sun) loved magic.</p>
          <p><strong>Solution:</strong> (a) <strong>dew</strong> (tiny morning water drops); (b) <strong>won</strong> (past of win); (c) <strong>son</strong> (male child).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Vocabulary &amp; Antonyms</span>
          <p><strong>potion</strong> (magical liquid) | <strong>tract</strong> (stretch of land) | <strong>diligent</strong> (hardworking &harr; lazy) | <strong>wisely</strong> (sensibly &harr; foolishly) | <strong>prosperity</strong> (wealth &amp; well-being &harr; poverty).</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Moral &amp; Grammar Watch</span>
          <p>There is <strong>no shortcut to success</strong>; patience, planning, and honest labour turn ordinary effort into "gold." In exams, double-check homophones by reading the full sentence meaning (<span class="note-formula">dew</span> = moisture; <span class="note-formula">due</span> = owed/expected).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "A Bottle of Dew — Character, Homophones & Moral Sheet",
          description: "Quick revision of Sudha Murty's story, character traits, and homophone pairs.",
          htmlContent: `
            <h2>A Bottle of Dew Quick Sheet</h2>
            <ul>
              <li><strong>Author:</strong> Sudha Murty | <strong>Characters:</strong> Rama Natha, Madhumati, Sage Mahipati.</li>
              <li><strong>Core Lesson:</strong> Hard work &amp; perseverance—not magic potions—create real wealth.</li>
              <li><strong>Homophones:</strong> <span class="note-formula">dew/due</span>, <span class="note-formula">won/one</span>, <span class="note-formula">son/sun</span>, <span class="note-formula">right/write</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What task did Sage Mahipati give Rama Natha so he could supposedly make a magic potion?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dig for diamonds in a river" },
            { id: "b", text: "Plant banana trees and collect five litres of morning dew himself" },
            { id: "c", text: "Sleep under a banyan tree for five years" },
            { id: "d", text: "Buy gold coins from a jeweller" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Sage Mahipati asked Rama Natha to grow banana plants himself and gather five litres of morning dew from their leaves.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Rama Natha's gold coins actually came from selling bananas harvested through six years of hard work.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "While Rama Natha tended the plantation for dew, Madhumati sold the abundant bananas in the market and saved gold coins.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the correct homophone: 'Tiny drops of ______ sparkled on the banana leaves at dawn.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "due" },
            { id: "b", text: "dew" },
            { id: "c", text: "do" },
            { id: "d", text: "dough" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Dew' refers to moisture droplets that condense on cool surfaces overnight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL values demonstrated in 'A Bottle of Dew':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Honest hard work creates real prosperity" },
            { id: "b", text: "Wise guidance can transform a lazy person" },
            { id: "c", text: "Teamwork between spouses brings success" },
            { id: "d", text: "Magic shortcuts are better than effort" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The tale highlights diligent labour, Sage Mahipati's wise guidance, and Madhumati's supportive partnership.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who authored 'A Bottle of Dew', and how did Rama Natha's wife Madhumati help turn the banana plantation into gold coins?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sudha Murty; Madhumati gathered and sold the abundant banana harvest in the market" },
            { id: "b", text: "Jean de La Fontaine; Madhumati mixed dew with copper pots" },
            { id: "c", text: "Jill Wolf; Madhumati dug for gold in the forest" },
            { id: "d", text: "Daphne Lister; Madhumati borrowed coins from the sage" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Sudha Murty wrote 'A Bottle of Dew'. While Rama Natha tended the banana rows for dew, practical Madhumati harvested and sold the bananas steadily for six years.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the correct words to complete the sentence: 'Their six years of diligent farming ______ great ______.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "one; poverty" },
            { id: "b", text: "won; prosperity" },
            { id: "c", text: "won; poverty" },
            { id: "d", text: "one; prosperity" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Won' (past tense of win) is the homophone of 'one', and 'prosperity' (wealth and well-being) is the antonym of 'poverty'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Sage Mahipati drop the collected dew onto a copper vessel that failed to turn into gold?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because the dew had expired after five years" },
            { id: "b", text: "To shock Rama Natha out of believing in magic shortcuts before revealing that honest farming created the gold" },
            { id: "c", text: "Because Madhumati used the wrong type of copper" },
            { id: "d", text: "Because the sage forgot the magic chant" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The sage knew no potion turns copper into gold; showing the empty copper vessel helped Rama Natha realise his own hard work had produced the chests of gold coins.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the story's vocabulary, 'diligent' is the antonym of hardworking, and 'potion' means a stretch of land.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. 'Diligent' means hardworking (antonym: lazy), whereas 'tract' means a stretch of land and 'potion' means a magical liquid.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true homophone pairs practised in 'A Bottle of Dew':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "dew / due" },
            { id: "b", text: "won / one" },
            { id: "c", text: "son / sun" },
            { id: "d", text: "potion / poison" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "dew/due, won/one, and son/sun sound identical with different spellings and meanings; potion and poison sound different.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Raven and the Fox",
      description:
        "Unit 1 – Fables and Folk Tales. Classic verse fable by Jean de La Fontaine warning against flattery and false pride.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p>Retold in sparkling verse from <strong>Jean de La Fontaine's</strong> classic fable, <strong>"The Raven and the Fox"</strong> shows a proud Raven perched high on a tree limb holding a tasty morsel in his beak while cunning Reynard the Fox gazes up—flattering his glossy feathers and begging to hear him sing, solely to make him open his beak!</p>
        <ul>
          <li>Identify the moral warning against <strong>false praise (flattery) and foolish vanity</strong>.</li>
          <li>Recognise poetic devices: <strong>personification, alliteration, rhyme scheme, and irony</strong>.</li>
          <li>Distinguish between sincere appreciation and manipulative flattery.</li>
        </ul>

        <h2>2. Fable Analysis & Poetic Devices</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Moral</span>
          <p><strong>Beware of sweet flattery!</strong> Pride can blind us to another person's true motive. A flatterer often praises us extravagantly just to trick us into giving up something valuable.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Poetic / Fable Element</th>
              <th>Meaning</th>
              <th>Example in the Poem</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Personification</strong></td>
              <td>Giving human traits (speech, vanity, titles) to animals</td>
              <td>Fox flattering "Sir Raven" and Raven feeling proud</td>
            </tr>
            <tr>
              <td><strong>Alliteration</strong></td>
              <td>Repeating starting consonant sounds in nearby words</td>
              <td><em>"Sir Raven sat...", "foolish pride"</em></td>
            </tr>
            <tr>
              <td><strong>Irony</strong></td>
              <td>Outcome opposite to what is said or expected</td>
              <td>Fox calls the croaking bird "King" of the woods, then laughs when the food drops</td>
            </tr>
            <tr>
              <td><strong>Rhyme Scheme</strong></td>
              <td>Pattern of end rhymes in stanzas</td>
              <td>AABB (<span class="note-formula">beak/speak</span>, <span class="note-formula">bird/word</span>, <span class="note-formula">sing/King</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How the Fox Tricked the Raven</span>
          <p><strong>Question:</strong> Why did Reynard the Fox call the Raven handsome and ask him to sing?</p>
          <p><strong>Answer:</strong> Because the Raven's beak was clamped shut on a tasty morsel; exaggerated flattery made the Raven puff up with pride and open his beak to "sing" (croak!), dropping the morsel straight into the Fox's waiting paws!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Sincere Praise vs Flattery</span>
          <p><strong>Comparison:</strong> A real friend praises honest effort to encourage you; a flatterer exaggerates ("you are a King among birds!") right before asking for or taking something from you.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Vocabulary &amp; Character Adjectives</span>
          <p><strong>Fox:</strong> cunning, sly, smooth-talking | <strong>Raven:</strong> vain, gullible, boastful (at that moment). Antonym of <em>pride</em> = <strong>humility</strong>; <em>sweet</em> = <strong>bitter</strong>; <em>admire</em> = <strong>despise</strong>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Poet &amp; Moral Quote</span>
          <p>Always remember La Fontaine's concluding warning: <em>"Ignore sweet words that make you glow, and pride, my friend, is rather unwise!"</em> Also note that ravens/crows naturally croak rather than sing melodically—making the Fox's praise clearly dishonest!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Raven and the Fox — Poetic Devices & Moral Sheet",
          description: "Quick guide to personification, alliteration, irony, rhyme pairs, and moral.",
          htmlContent: `
            <h2>The Raven &amp; the Fox Quick Sheet</h2>
            <ul>
              <li><strong>Original Fabulist:</strong> Jean de La Fontaine | <strong>Characters:</strong> Sir Raven &amp; Reynard the Fox.</li>
              <li><strong>Devices:</strong> Personification (talking animals), Alliteration (<em>Sir Raven sat</em>), Irony (calling a crow a singing "King").</li>
              <li><strong>Moral:</strong> Never let vanity blind you to sweet-sounding flattery.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What did the Fox want from the Raven perched on the tree branch?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A singing lesson" },
            { id: "b", text: "The morsel of food held in the Raven's beak" },
            { id: "c", text: "A shiny black feather" },
            { id: "d", text: "Directions out of the forest" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Reynard the Fox flattered the Raven so he would open his beak and drop the food.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Fox honestly believed the Raven had the sweetest singing voice in the woods.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Fox used fake praise (flattery) solely as a trick to steal the Raven's food.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Giving human qualities like speaking and vanity to animals in a story is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Personification" },
            { id: "b", text: "Punctuation" },
            { id: "c", text: "Preposition" },
            { id: "d", text: "Pluralisation" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Fables use personification by giving animals human speech, pride, and cleverness.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL lessons taught by 'The Raven and the Fox':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Do not trust insincere flattery blindly" },
            { id: "b", text: "Foolish pride can lead to sudden loss" },
            { id: "c", text: "Think calmly before reacting to exaggerated praise" },
            { id: "d", text: "Always boast about your appearance" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The fable warns against vanity, blind trust in flatterers, and acting rashly out of pride.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who originally wrote the classic fable retold in 'The Raven and the Fox', and what rhyme scheme do its stanzas follow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jean de La Fontaine; AABB (e.g., beak/speak, bird/word)" },
            { id: "b", text: "Sudha Murty; ABCB" },
            { id: "c", text: "Georgia Heard; unrhymed free verse" },
            { id: "d", text: "Jill Wolf; AAAA" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The poem retells Jean de La Fontaine's classic verse fable in AABB rhyming pairs (beak/speak, bird/word, sing/King).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which poetic device is shown in 'Sir Raven sat...' and 'foolish pride', and what is the antonym of 'pride'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alliteration; humility" },
            { id: "b", text: "Simile; arrogance" },
            { id: "c", text: "Metaphor; vanity" },
            { id: "d", text: "Rhyme; jealousy" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Repeating initial consonant sounds ('Sir... sat') is alliteration, and the opposite of pride is humility.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is Reynard the Fox praising the Raven as 'King' of the woods and asking him to sing an example of IRONY?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because ravens croak harshly rather than sing melodically, and the Fox mocks him right after stealing his food" },
            { id: "b", text: "Because the Raven really won a royal singing trophy" },
            { id: "c", text: "Because the Fox forgot how birds sound" },
            { id: "d", text: "Because irony means repeating vowel sounds" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Irony contrasts what is said ('King' with a sweet voice) against reality (a croaking bird tricked into dropping his food).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Unlike sincere appreciation from a true friend, flattery exaggerates your qualities in order to trick or gain something from you.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Sincere praise encourages honest effort, while manipulative flattery feeds vanity for selfish gain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about 'The Raven and the Fox':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Reynard the Fox is sly, cunning, and smooth-talking" },
            { id: "b", text: "The Raven acts vain and gullible when puffed up by praise" },
            { id: "c", text: "'despise' is an antonym of 'admire'" },
            { id: "d", text: "The poem ends by advising readers to seek out sweet flatterers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are true; the poem warns readers to ignore sweet words that make you glow with foolish pride.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Rama to the Rescue",
      description:
        "Unit 1 – Fables and Folk Tales. Comic-style tale of a clever couple who alert kotwal Rama using quick wit when a thief breaks in.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><strong>"Rama to the Rescue"</strong> is a witty Indian folk tale presented in lively comic-strip dialogue. When a thief sneaks into a peaceful home at night, the husband and wife do not panic—instead, they whisper a clever plan and pretend to argue aloud about what name to give their future baby: <strong>"Rama!"</strong> Their escalating cries of <em>"Rama! Rama!"</em> reach the village watchman (<em>kotwal</em>) named Rama, who rushes in and catches the thief red-handed!</p>
        <ul>
          <li>Appreciate how <strong>presence of mind, calm teamwork, and quick wit</strong> overcome danger.</li>
          <li>Read graphic-story features: <strong>speech bubbles, thought bubbles, and sound-effect captions</strong>.</li>
          <li>Use punctuation marks (exclamation marks, question marks, quotation marks) expressively.</li>
        </ul>

        <h2>2. Story Elements & Comic Conventions</h2>
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>How It Appears in the Chapter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Presence of Mind</strong></td>
              <td>Whispering a secret plan and shouting the kotwal's name without alerting the thief directly</td>
            </tr>
            <tr>
              <td><strong>Speech Bubbles</strong></td>
              <td>Smooth rounded bubbles with tails pointing to the speaker—show spoken dialogue</td>
            </tr>
            <tr>
              <td><strong>Thought Bubbles</strong></td>
              <td>Cloud-shaped bubbles with small trailing dots—show silent unspoken thoughts or plans</td>
            </tr>
            <tr>
              <td><strong>Escalation Trick</strong></td>
              <td>Calling "Rama" softly ("if he's in the house"), medium ("in the yard"), then loudly ("in the street!")</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Character Qualities</span>
          <p><strong>The Wife &amp; Husband:</strong> Alert, calm under pressure, cooperative, quick-witted. <strong>Kotwal Rama:</strong> Duty-conscious, vigilant, prompt to protect villagers. <strong>The Thief:</strong> Overconfident and easily fooled by the couple's fake argument!</p>
        </div>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why the Trick Worked</span>
          <p><strong>Question:</strong> Why did the husband shout "Rama" loudly instead of shouting "Thief! Thief!"?</p>
          <p><strong>Answer:</strong> Shouting "Thief!" might have startled the intruder into attacking or fleeing with stolen valuables; pretending to argue innocently over naming a future baby kept the thief waiting calmly until Kotwal Rama arrived at the door!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Exclamation &amp; Question Marks in Dialogue</span>
          <p><strong>Problem:</strong> Identify why exclamation marks appear so often: <em>"Rama! Rama, come quickly!"</em> vs <em>"What shall we name our son?"</em></p>
          <p><strong>Solution:</strong> Exclamation marks show urgency, volume, and strong emotion; question marks indicate direct inquiry.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Vocabulary: "Kotwal", "Alert" &amp; "Rescue"</span>
          <p><strong>Kotwal:</strong> A village/town police officer or night watchman | <strong>Alert:</strong> Watchful and quick to respond | <strong>Rescue:</strong> Save someone from danger or harm.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Quick Recap: Speech vs Thought Bubble</span>
          <p>Do not confuse a <strong>speech bubble</strong> (spoken words heard by everyone) with a <strong>thought bubble</strong> (cloud shape showing private thoughts inside a character's head)!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Rama to the Rescue — Graphic Story & Grammar Sheet",
          description: "Quick review of comic bubble types, kotwal trick escalation, and punctuation.",
          htmlContent: `
            <h2>Rama to the Rescue Quick Sheet</h2>
            <ul>
              <li><strong>Plot Trick:</strong> Husband &amp; wife pretend to choose a baby name ("Rama") at rising volumes to alert village <em>kotwal</em> Rama.</li>
              <li><strong>Comic Bubbles:</strong> Solid tail = <strong>Speech</strong> | Cloud + dots = <strong>Thought</strong>.</li>
              <li><strong>Theme:</strong> Calmness + quick wit beats panic in an emergency.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Who was Rama in the story 'Rama to the Rescue'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The thief hiding in the house" },
            { id: "b", text: "The village kotwal (watchman)" },
            { id: "c", text: "A travelling merchant" },
            { id: "d", text: "The couple's eldest son" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Rama was the village kotwal (watchman) whose name the clever couple shouted aloud under the pretext of naming a child.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The husband and wife panicked and ran outside as soon as they heard the thief.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "They stayed calm and devised a clever conversation calling out 'Rama' loudly to summon the kotwal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a comic story, what do cloud-shaped thought bubbles represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Silent thoughts inside a character's mind" },
            { id: "b", text: "Weather forecasts" },
            { id: "c", text: "Songs sung aloud" },
            { id: "d", text: "Page numbers" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Thought bubbles show what a character is thinking privately without speaking aloud.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL traits shown by the clever couple:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Presence of mind" },
            { id: "b", text: "Teamwork between husband and wife" },
            { id: "c", text: "Staying calm under danger" },
            { id: "d", text: "Helping the thief escape" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Their calm teamwork and quick wit caught the thief red-handed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did the husband and wife cleverly escalate their cries of 'Rama' to summon the watchman?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They pretended to debate naming their future baby 'Rama'—softly if in the house, medium in the yard, and loudly if in the street" },
            { id: "b", text: "They rang a temple bell 100 times" },
            { id: "c", text: "They asked the thief to go fetch the kotwal" },
            { id: "d", text: "They wrote a letter and posted it the next morning" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "By turning their calls into a playful family argument over where 'baby Rama' might be playing, they raised their voices step by step until Kotwal Rama heard them.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why are exclamation marks used in 'Rama! Rama, come quickly!' while a question mark is used in 'What shall we name our son?'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Exclamation marks express urgency, loudness, and strong emotion; the question mark marks a direct inquiry" },
            { id: "b", text: "Exclamation marks indicate silent thoughts inside a bubble" },
            { id: "c", text: "Question marks make a sentence louder than exclamation marks" },
            { id: "d", text: "Both punctuation marks have the exact same meaning" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Punctuation clarifies tone in dialogue: '!' shows excitement/urgency and '?' asks a direct question.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the couple avoid shouting 'Thief! Thief!' the instant they noticed the intruder?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shouting 'Thief!' could have startled the intruder into attacking or fleeing with stolen goods; the fake argument kept him waiting calmly" },
            { id: "b", text: "They had forgotten the word 'thief'" },
            { id: "c", text: "They wanted to give the thief all their jewels" },
            { id: "d", text: "Kotwal Rama refused to catch thieves at night" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Their presence of mind kept the thief unalarmed and off-guard until Kotwal Rama arrived at the door.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a comic story, a rounded speech bubble with a pointed tail shows silent, unspoken thoughts inside a character's head.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Rounded bubbles with tails show spoken dialogue heard aloud, whereas cloud-shaped bubbles with trailing dots show silent thoughts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true details from 'Rama to the Rescue':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'Kotwal' refers to a village or town police officer / night watchman" },
            { id: "b", text: "'Alert' means watchful and quick to respond" },
            { id: "c", text: "Kotwal Rama was duty-conscious and prompt to protect villagers" },
            { id: "d", text: "The couple panicked and ran out of the village immediately" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are true; the couple stayed calm and outwitted the thief.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Unlikely Best Friends",
      description:
        "Unit 2 – Friendship. Subba Rao's heartwarming story of Gajaraj the royal elephant and Buntee the stray dog.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p>Can a mighty royal elephant and a tiny stray dog become inseparable companions? <strong>"The Unlikely Best Friends"</strong> by Subba Rao tells the touching story of <strong>Gajaraj</strong>, a lonely elephant in a king's stable, and <strong>Buntee</strong>, a friendly stray dog who wanders in—proving that genuine friendship looks past size, status, or differences.</p>
        <ul>
          <li>Trace how companionship transforms loneliness into joy for both Gajaraj and Buntee.</li>
          <li>Identify <strong>abstract nouns</strong> (<span class="note-formula">friendship, loneliness, affection</span>) and negative prefixes (<span class="note-formula">un-, dis-, in-</span>).</li>
          <li>Understand empathy towards animals and how caretakers read animal emotions.</li>
        </ul>

        <h2>2. Story Arc & Friendship Analysis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Gajaraj & Buntee's Bond</span>
          <p>Gajaraj had royal food and a grand shelter, yet no real friend until Buntee arrived. Gajaraj shared his food with the hungry dog, and Buntee playfully rode on Gajaraj's back and splashed with him at bath time. When Buntee's original owner (a farmer) took Buntee back home, both animals refused to eat out of deep sorrow—until the compassionate farmer and mahout realised their bond and reunited them forever!</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Role</th>
              <th>Action Showing Care</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gajaraj</strong></td>
              <td>Gentle royal elephant</td>
              <td>Shares food with Buntee and playfully sprays water; misses him deeply when parted</td>
            </tr>
            <tr>
              <td><strong>Buntee</strong></td>
              <td>Playful stray dog</td>
              <td>Keeps Gajaraj company; refuses food when separated from his elephant friend</td>
            </tr>
            <tr>
              <td><strong>Mahout &amp; Farmer</strong></td>
              <td>Caretakers</td>
              <td>Notice the animals' grief and kindly reunite them so neither suffers</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Was Gajaraj Sad at First?</span>
          <p><strong>Question:</strong> Why did Gajaraj feel lonely despite living in a royal stable?</p>
          <p><strong>Answer:</strong> Even though the mahout fed and bathed him well, Gajaraj had no playmate or companion of his own until Buntee wandered in—showing that emotional connection matters as much as physical comfort!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Abstract vs Concrete Nouns</span>
          <p><strong>Abstract Nouns:</strong> <em>friendship, loneliness, joy, affection, hunger</em> (feelings/qualities we cannot see or touch). <strong>Concrete Nouns:</strong> <em>elephant, stable, pond, rope</em>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Opposite Words Using Prefixes</span>
          <p>likely &harr; <strong>unlikely</strong> | comfortable &harr; <strong>uncomfortable</strong> | happy &harr; <strong>unhappy</strong> | appear &harr; <strong>disappear</strong>.</p>
        </div>

        <h2>4. Common Misconceptions & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember Names &amp; Terms!</span>
          <p>Elephant = <strong>Gajaraj</strong>; Dog = <strong>Buntee</strong>; Elephant's caretaker = <strong>Mahout</strong>. Notice that Buntee was not unwanted—the farmer searched for him fondly, yet selflessly let him stay with Gajaraj when he saw how much they needed each other!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Unlikely Best Friends — Grammar & Character Sheet",
          description: "Quick review of Gajaraj & Buntee's bond, abstract nouns, and prefix antonyms.",
          htmlContent: `
            <h2>Unlikely Best Friends Quick Sheet</h2>
            <ul>
              <li><strong>Key Characters:</strong> Gajaraj (elephant), Buntee (dog), Mahout, Farmer.</li>
              <li><strong>Abstract Nouns:</strong> friendship, loneliness, affection, sorrow, joy.</li>
              <li><strong>Prefix Opposites:</strong> <span class="note-formula">un-</span> (unlikely, unhappy), <span class="note-formula">dis-</span> (disappear).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What was the name of the royal elephant in 'The Unlikely Best Friends'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Airavata" },
            { id: "b", text: "Gajaraj" },
            { id: "c", text: "Buntee" },
            { id: "d", text: "Rama" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Gajaraj was the elephant and Buntee was the dog who became his best friend.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When Buntee was taken away by the farmer, both Buntee and Gajaraj stopped eating because they missed each other.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Their mutual refusal to eat showed the farmer and mahout how deeply attached the two friends were.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What do we call a person who looks after and trains an elephant?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kotwal" },
            { id: "b", text: "Mahout" },
            { id: "c", text: "Jockey" },
            { id: "d", text: "Shepherd" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "An elephant's caretaker and trainer is called a mahout.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL abstract nouns related to the story:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "friendship" },
            { id: "b", text: "loneliness" },
            { id: "c", text: "affection" },
            { id: "d", text: "stable" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Friendship, loneliness, and affection name feelings/qualities (abstract nouns); 'stable' is a concrete physical place.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Gajaraj feel sad and lonely at the beginning of Subba Rao's story despite living in a royal stable?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He had comfortable shelter and royal food, yet no real playmate or companion" },
            { id: "b", text: "His mahout never fed him any food" },
            { id: "c", text: "He wanted to live in a busy city mall" },
            { id: "d", text: "He was afraid of water and ponds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Physical comfort alone could not replace emotional companionship until Buntee wandered into the stable.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which group lists ONLY valid negative-prefix opposites studied with this chapter?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "unlikely, uncomfortable, unhappy, disappear" },
            { id: "b", text: "unbig, dissmall, inhappy, unsad" },
            { id: "c", text: "dislikely, incomfy, unappear, disjoy" },
            { id: "d", text: "rehappy, prelikely, misappear, subfriend" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Prefixes 'un-' (unlikely, uncomfortable, unhappy) and 'dis-' (disappear) form standard antonyms.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What did the farmer's final decision reveal about his character in 'The Unlikely Best Friends'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Though he had searched fondly for Buntee, he selflessly reunited Buntee with Gajaraj upon seeing their grief" },
            { id: "b", text: "He never cared about Buntee and threw him out" },
            { id: "c", text: "He sold Gajaraj to a circus" },
            { id: "d", text: "He locked Buntee in a dark barn forever" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Seeing both animals refuse food in sorrow, the compassionate farmer put their friendship above his own desire to keep Buntee at home.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Words such as 'elephant', 'stable', 'pond', and 'rope' are abstract nouns because they name feelings.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Elephant, stable, pond, and rope are concrete physical nouns; abstract nouns name intangible feelings or states like friendship, loneliness, and affection.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true facts about 'The Unlikely Best Friends':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The story was written by Subba Rao" },
            { id: "b", text: "Gajaraj shared his food with Buntee and playfully splashed him during bath time" },
            { id: "c", text: "Both the mahout and the farmer noticed the animals' sorrow and reunited them" },
            { id: "d", text: "Buntee refused to play near water and bit Gajaraj" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) accurately describe the story; Buntee loved splashing with Gajaraj at the pond.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "A Friend's Prayer",
      description:
        "Unit 2 – Friendship. Warm poem by Jill Wolf expressing selfless wishes, empathy, and appreciation for true friends.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><strong>"A Friend's Prayer"</strong> by <strong>Jill Wolf</strong> is a heartfelt lyric poem in which the speaker prays not for expensive gifts or personal fame, but for the strength and grace to be a loyal, understanding, and caring friend who sees the good in others and stands beside them in every season.</p>
        <ul>
          <li>Understand how true friendship centres on <strong>empathy, encouragement, and unconditional acceptance</strong>.</li>
          <li>Identify poetic structure, tone, rhyme pairs, and suffix word formation (<span class="note-formula">-ship</span>).</li>
          <li>Compose short sincere messages or prayers expressing gratitude for friends.</li>
        </ul>

        <h2>2. Poem Themes & Vocabulary</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Message</span>
          <p>True friendship is shown not by grand boasts, but by daily kindness—listening patiently, sharing hopes and plans, forgiving faults, and wishing wholeheartedly that our friends realise their brightest dreams.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Line / Idea</th>
              <th>Meaning &amp; Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>"Realise my friends' dreams"</td>
              <td>Encourage and support friends to achieve their goals</td>
            </tr>
            <tr>
              <td>"Share their hopes and plans"</td>
              <td>Listen empathetically and celebrate their efforts</td>
            </tr>
            <tr>
              <td>"Care for who they are"</td>
              <td>Accept friends sincerely without judging or demanding perfection</td>
            </tr>
            <tr>
              <td>"No greater blessing than a friend"</td>
              <td>Gratitude for companionship as life's richest treasure</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Selflessness in the Poem</span>
          <p><strong>Question:</strong> Why is this poem titled "A Friend's Prayer"? What does the speaker ask for?</p>
          <p><strong>Answer:</strong> It reads like a sincere wish spoken from the heart. Instead of asking for material possessions for oneself, the speaker asks to be blessed with the sensitivity to appreciate, uplift, and genuinely care for friends.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Rhyming Pairs &amp; Tone</span>
          <p><strong>Rhymes:</strong> <span class="note-formula">be / see</span>, <span class="note-formula">do / you</span>, <span class="note-formula">heart / part</span>, <span class="note-formula">share / care</span>. Tone: gentle, sincere, warm, and hopeful.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Building '-ship' Abstract Nouns</span>
          <p>friend + ship = <strong>friendship</strong> | partner + ship = <strong>partnership</strong> | scholar + ship = <strong>scholarship</strong> | leader + ship = <strong>leadership</strong>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Quote-Ready Idea</span>
          <p>Remember: A good friend rejoices in their friend's success without jealousy and accepts them unconditionally for who they truly are.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "A Friend's Prayer — Theme, Rhyme & Suffixes Sheet",
          description: "Quick summary of Jill Wolf's poem, rhymes, and -ship noun formation.",
          htmlContent: `
            <h2>A Friend's Prayer Quick Sheet</h2>
            <ul>
              <li><strong>Poet:</strong> Jill Wolf | <strong>Theme:</strong> Selfless gratitude, empathy, and helping friends achieve dreams.</li>
              <li><strong>Suffix '-ship':</strong> friendship, partnership, scholarship, companionship.</li>
              <li><strong>Tone:</strong> Sincere, warm, reflective.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the speaker's main wish in 'A Friend's Prayer'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To become the richest person in town" },
            { id: "b", text: "To be a caring, supportive friend who helps friends achieve their dreams" },
            { id: "c", text: "To travel to another planet alone" },
            { id: "d", text: "To win every argument" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The speaker prays for the grace to appreciate, support, and bring joy to their friends.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The poem 'A Friend's Prayer' teaches us to accept and value friends for who they truly are.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Unconditional care, empathy, and acceptance lie at the heart of the poem.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word is formed by adding the suffix '-ship' to show a bond between friends?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "friendless" },
            { id: "b", text: "friendly" },
            { id: "c", text: "friendship" },
            { id: "d", text: "befriend" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Adding '-ship' forms the noun 'friendship'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL qualities of a true friend highlighted by the poem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Encouraging friends' hopes and dreams" },
            { id: "b", text: "Sharing both joys and worries" },
            { id: "c", text: "Showing sincere kindness and respect" },
            { id: "d", text: "Making fun of friends behind their back" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Encouragement, empathy, and sincerity define true friendship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who wrote the poem 'A Friend's Prayer', and what does the speaker mean by wishing to 'realise my friends' dreams'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jill Wolf; encouraging and helping friends achieve their goals without jealousy" },
            { id: "b", text: "Daphne Lister; telling friends to give up their hobbies" },
            { id: "c", text: "Georgia Heard; competing fiercely against every friend" },
            { id: "d", text: "Sudha Murty; buying expensive gifts for strangers" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Poet Jill Wolf expresses a selfless wish to support, uplift, and help friends fulfil their brightest hopes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which option contains ONLY valid abstract nouns formed with the suffix '-ship'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "friendship, partnership, scholarship, leadership" },
            { id: "b", text: "friendless, friendly, befriend, friendship" },
            { id: "c", text: "kindship, fastship, runship, joyship" },
            { id: "d", text: "spaceship, steamship, warship, friendship" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Friendship, partnership, scholarship, and leadership all use '-ship' to form abstract nouns denoting roles, bonds, or states.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is Jill Wolf's poem titled 'A Friend's Prayer' rather than 'A Friend's Demand'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It is a humble, heartfelt wish asking for grace to love and support friends rather than demanding personal gain" },
            { id: "b", text: "Because the speaker wants to win a prize from a friend" },
            { id: "c", text: "Because the speaker is angry at everyone" },
            { id: "d", text: "Because it lists strict classroom rules" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The title reflects selfless gratitude and a gentle wish to become a more caring, understanding friend.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The overall tone of 'A Friend's Prayer' is bitter, boastful, and impatient.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The poem's tone is gentle, sincere, warm, and deeply hopeful.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL genuine rhyming pairs found in 'A Friend's Prayer':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "be / see" },
            { id: "b", text: "do / you" },
            { id: "c", text: "share / care" },
            { id: "d", text: "dreams / blessing" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "be/see, do/you, and share/care (as well as heart/part) are rhyming pairs in the poem; dreams/blessing do not rhyme.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Chair",
      description:
        "Unit 2 – Friendship. Story of Mario and his grandfather's invisible magic chair that reveals true friends versus fair-weather friends.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p>Mario boasted to his grandfather that he had dozens of friends at school. To help Mario test who truly cared for him, his grandfather gave him a special <strong>invisible chair</strong>! Only true friends would catch Mario or support him when he tried to sit on thin air—while false friends would laugh when he tumbled! After three attempts, Mario learns a priceless lesson about loyal friendship.</p>
        <ul>
          <li>Distinguish <strong>dependable true friends</strong> from <strong>fair-weather acquaintances</strong>.</li>
          <li>Use the <strong>Past Continuous Tense</strong> (<span class="note-formula">was/were + verb-ing</span>) accurately in narratives.</li>
          <li>Explain idioms and character motivations with textual evidence.</li>
        </ul>

        <h2>2. Story Analysis & Moral</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">True Friends vs Fair-Weather Friends</span>
          <p>When Mario tried to sit on the invisible chair at school, he fell flat on the ground and almost everyone burst out laughing—except <strong>Gopi, Asif, and Maya</strong>, who rushed forward and held him up firmly so he wouldn't fall! They formed a "human chair" of real friendship, proving that <strong>a handful of loyal friends is worth far more than a crowd of acquaintances</strong>.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Group at School</th>
              <th>Reaction When Mario Fell</th>
              <th>What It Proved</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Most classmates</td>
              <td>Laughed and mocked him</td>
              <td>Not true friends when support was needed</td>
            </tr>
            <tr>
              <td><strong>Gopi, Asif, and Maya</strong></td>
              <td>Caught him firmly and didn't let him fall</td>
              <td>True, dependable friends who stood by him!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining Grandfather's Test</span>
          <p><strong>Question:</strong> Was Grandfather's chair actually magical?</p>
          <p><strong>Answer:</strong> No—it was invisible (imaginary), designed as a clever test! Its "magic" was revealing which classmates genuinely cared enough to support Mario instead of laughing at him.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Idiom: "Fair-Weather Friend"</span>
          <p><strong>Meaning:</strong> Someone who is friendly only when times are easy or fun, but disappears when you face trouble or embarrassment.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Past Continuous Tense</span>
          <p><strong>Example:</strong> <em>"While the others <u>were laughing</u>, Gopi, Asif, and Maya <u>were holding</u> Mario up."</em> (<span class="note-formula">was/were + verb-ing</span> for ongoing past actions).</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Detail &amp; Lesson</span>
          <p>Remember the three true friends who caught Mario: <strong>Gopi, Asif, and Maya</strong>. Having 100 casual followers means little compared to three real friends who catch you when you fall!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Chair — Character Test & Past Continuous Sheet",
          description: "Quick summary of Grandfather's test, Gopi/Asif/Maya, and Past Continuous rules.",
          htmlContent: `
            <h2>The Chair Quick Reference</h2>
            <ul>
              <li><strong>True Friends:</strong> Gopi, Asif, and Maya (formed a "human chair" to hold Mario up).</li>
              <li><strong>Idiom:</strong> <em>Fair-weather friend</em> = friend only in easy times.</li>
              <li><strong>Grammar:</strong> Past Continuous = <span class="note-formula">was / were + present participle (-ing)</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What was special about the chair Mario's grandfather gave him?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It was made of solid gold" },
            { id: "b", text: "It was invisible, testing who his true friends were" },
            { id: "c", text: "It could fly across the playground" },
            { id: "d", text: "It had six wheels" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Grandfather gave Mario an invisible chair to help him discover who truly stood by him instead of mocking him.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When Mario finally succeeded in sitting on the invisible chair, it was because his true friends held him up.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Gopi, Asif, and Maya supported Mario from falling, acting as the real 'magic' of true friendship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is a 'fair-weather friend'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Someone who checks the weather forecast daily" },
            { id: "b", text: "Someone who stays with you only in good times and leaves during trouble" },
            { id: "c", text: "A lifelong loyal companion" },
            { id: "d", text: "A friend who lives in another city" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A fair-weather friend enjoys good times with you but vanishes when you need genuine support.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sentences written in the Past Continuous Tense:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mario was trying to sit on the invisible chair." },
            { id: "b", text: "The classmates were laughing loudly." },
            { id: "c", text: "Gopi helped Mario up." },
            { id: "d", text: "Grandfather was smiling wisely." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'was trying', 'were laughing', and 'was smiling' use was/were + verb-ing (Past Continuous); 'helped' is Simple Past.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which three loyal classmates caught Mario and formed a 'human chair' so he would not fall?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gopi, Asif, and Maya" },
            { id: "b", text: "Rama, Surya, and Prabhat" },
            { id: "c", text: "Vikram, Vaibhavi, and Amber" },
            { id: "d", text: "Gajaraj, Buntee, and Madhumati" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "While most classmates laughed, Gopi, Asif, and Maya rushed forward and held Mario firmly upright.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the sentence 'While the others were laughing, Gopi, Asif, and Maya were holding Mario up', what tense is used by 'were laughing' and 'were holding'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simple Future Tense" },
            { id: "b", text: "Past Continuous Tense" },
            { id: "c", text: "Present Perfect Tense" },
            { id: "d", text: "Simple Present Tense" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Past Continuous Tense uses 'was/were + verb-ing' to describe actions that were ongoing at a moment in the past.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Was Grandfather's invisible chair truly enchanted with magic, or what was its real purpose?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It was an imaginary/invisible test designed to reveal which classmates genuinely cared enough to support Mario" },
            { id: "b", text: "It was made of transparent glass bought from a magician" },
            { id: "c", text: "It floated magnetically over the desks" },
            { id: "d", text: "It was meant to punish Mario for doing homework" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "There was no physical chair at all—the 'magic' was how the test revealed loyal friends versus fair-weather acquaintances.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "On Mario's first attempt to sit on the invisible chair at school, all of his classmates immediately caught him.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Most classmates burst out laughing when Mario tumbled; only his three true friends (Gopi, Asif, and Maya) stepped up to support him.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about 'The Chair':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mario had boasted to his grandfather that he had dozens of friends at school" },
            { id: "b", text: "A few dependable friends are worth far more than a crowd of fair-weather acquaintances" },
            { id: "c", text: "Grandfather designed the invisible chair challenge to test real friendship" },
            { id: "d", text: "Gopi, Asif, and Maya mocked Mario and walked away" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) accurately reflect the story; Gopi, Asif, and Maya were Mario's true friends who held him up.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Neem Baba",
      description:
        "Unit 3 – Nurturing Nature. Informative dialogue between Amber and an ancient Neem tree about its healing and eco-friendly gifts.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>In <strong>"Neem Baba"</strong>, young Amber sits in the cool shade of an ancient courtyard neem tree and chats with him—discovering why scientists, farmers, and Ayurveda alike honour the neem tree (<em>Azadirachta indica</em>) as "the village pharmacy," "magic tree," and "<em>Sarva Roga Nivarini</em>" for its remarkable medicinal and agricultural gifts.</p>
        <ul>
          <li>List traditional and modern uses of neem <strong>twigs, leaves, bark, flowers, and seeds</strong>.</li>
          <li>Explain how neem protects stored grains and crops naturally without chemical harm.</li>
          <li>Form and split <strong>compound words</strong> (<span class="note-formula">courtyard, toothbrush, sunlight</span>).</li>
        </ul>

        <h2>2. Every Part of Neem Has a Purpose!</h2>
        <table>
          <thead>
            <tr>
              <th>Part of Neem Tree</th>
              <th>Traditional / Modern Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Twigs (Datun)</strong></td>
              <td>Used traditionally as natural toothbrushes to keep gums and teeth healthy</td>
            </tr>
            <tr>
              <td><strong>Leaves</strong></td>
              <td>Protects stored grains/woollen clothes from pests; relieves skin itching &amp; measles discomfort; purifies air</td>
            </tr>
            <tr>
              <td><strong>Bark</strong></td>
              <td>Boiled in traditional remedies for mild fevers and skin care</td>
            </tr>
            <tr>
              <td><strong>Seed Oil &amp; Cake</strong></td>
              <td>Natural eco-friendly pesticide (protects crops without harming soil), soap ingredient, and mosquito repellent</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Neem Is Eco-Friendly</span>
          <p>Unlike harsh synthetic sprays that poison earthworms, bees, and groundwater, <strong>neem seed powder and neem-coated urea</strong> repel crop pests naturally while keeping soil organisms safe!</p>
        </div>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Eco-Friendly Farming &amp; Storage</span>
          <p><strong>Question:</strong> Why do farmers mix neem seed powder in fields, and why do households keep dried neem leaves in rice tins?</p>
          <p><strong>Answer:</strong> Neem keeps harmful insects (like locusts, termites, and grain weevils) away naturally without adding toxic chemicals to food or soil!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Compound Words</span>
          <p><strong>Examples:</strong> <span class="note-formula">courtyard</span> (court + yard), <span class="note-formula">grandfather</span> (grand + father), <span class="note-formula">toothbrush</span> (tooth + brush), <span class="note-formula">sunlight</span> (sun + light).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Why Shade Trees Matter in Towns</span>
          <p>Neem trees cast dense cool shade in hot Indian summers, shelter birds and squirrels, and improve local air quality.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember "Sarva Roga Nivarini"</span>
          <p>Neem is revered in India as the "curer of all ailments" because leaves, bark, twigs, flowers, and seeds are all useful—and it is native to India/South Asia!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Neem Baba — Tree Parts, Uses & Compound Words Sheet",
          description: "Quick match of neem tree parts to uses plus compound word examples.",
          htmlContent: `
            <h2>Neem Baba Quick Reference</h2>
            <ul>
              <li><strong>Twigs:</strong> <em>Datun</em> (teeth/gums) | <strong>Leaves:</strong> grain/clothes pest protection, skin care | <strong>Seeds:</strong> neem oil (pesticide, soap, repellent).</li>
              <li><strong>Title:</strong> <em>Sarva Roga Nivarini</em> (curer of all ailments).</li>
              <li><strong>Compound Words:</strong> courtyard, toothbrush, sunlight, grandfather.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Why are dried neem leaves often placed inside containers of stored rice or wheat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To add sweetness to the rice" },
            { id: "b", text: "To keep insects and pests away naturally" },
            { id: "c", text: "To turn the grain green" },
            { id: "d", text: "To absorb water from the room" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Neem leaves act as a safe, natural insect repellent protecting stored food grains and woollen clothes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Neem twigs have been used traditionally across India to clean teeth and keep gums healthy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Chewing soft neem twigs (datun) has antibacterial properties that help protect teeth and gums.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of the neem tree is pressed to make eco-friendly mosquito repellent and crop spray?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Neem seeds (neem oil)" },
            { id: "b", text: "Dry roots only" },
            { id: "c", text: "Dead thorns" },
            { id: "d", text: "Fallen bark ash" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Neem oil extracted from neem seeds is widely used in soaps, organic pesticides, and mosquito repellents.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL compound words made by joining two smaller words:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "courtyard" },
            { id: "b", text: "toothbrush" },
            { id: "c", text: "sunlight" },
            { id: "d", text: "medicine" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "courtyard (court+yard), toothbrush (tooth+brush), and sunlight (sun+light) are compound words.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who converses with the ancient courtyard neem tree in 'Neem Baba', and what is the neem tree's scientific name?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Young Amber; Azadirachta indica" },
            { id: "b", text: "Mario; Mangifera indica" },
            { id: "c", text: "Prabhat; Mimosa pudica" },
            { id: "d", text: "Rama Natha; Musa paradisiaca" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Amber chats with Neem Baba under the courtyard shade and learns about Azadirachta indica's many healing gifts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is the neem tree revered in India as 'Sarva Roga Nivarini'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It means 'curer of all ailments' because its twigs, leaves, bark, flowers, and seeds all have medicinal and protective uses" },
            { id: "b", text: "It grows only on snow-capped mountains" },
            { id: "c", text: "It produces sweet mangoes all year round" },
            { id: "d", text: "It repels sunlight completely" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "From datun twigs to soothing leaves, bark remedies, and seed oil, every part of neem supports health and hygiene.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do farmers prefer mixing neem seed powder into fields or using neem-coated urea instead of harsh synthetic sprays?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Neem repels pests like locusts, termites, and weevils naturally without poisoning beneficial earthworms, bees, or groundwater" },
            { id: "b", text: "Neem turns soil into solid concrete" },
            { id: "c", text: "Synthetic sprays are illegal everywhere on Earth" },
            { id: "d", text: "Neem attracts more locusts to eat the crop" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Neem offers eco-friendly pest protection that preserves soil biodiversity and keeps food free of toxic chemical residues.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Neem bark is completely useless and poisonous, so it has never been used in traditional remedies.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Neem bark is boiled in traditional remedies to help ease mild fevers and skin ailments.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL genuine benefits of neem trees described in 'Neem Baba':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Neem leaves relieve skin itching and help purify air" },
            { id: "b", text: "Neem seed oil is used in soaps, organic pesticides, and mosquito repellents" },
            { id: "c", text: "Courtyard neem trees cast cool summer shade and shelter birds and squirrels" },
            { id: "d", text: "Neem trees are native only to the South Pole" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are true; neem is native to India and South Asia, not Antarctica.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "What a Bird Thought",
      description:
        "Unit 3 – Nurturing Nature. Charming poem tracing a little bird's changing view of the world from eggshell to open sky.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p>How big does the world seem when you have never left your room? In <strong>"What a Bird Thought"</strong>, a young bird describes its four stages of growth—each time believing its current home is the whole wide world, until it finally spreads its wings above the trees and realises how vast and wonderful the world truly is!</p>
        <ul>
          <li>Trace the bird's four expanding perspectives from <strong>eggshell &rarr; nest &rarr; leaves &rarr; open sky</strong>.</li>
          <li>Analyse poetic imagery, stanza structure, and <strong>AABB rhyme scheme</strong>.</li>
          <li>Reflect on how curiosity and learning expand our own worldview.</li>
        </ul>

        <h2>2. Four Stages of Discovery</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Bird's Home</th>
              <th>What the Bird Thought the World Was Made Of</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Little house (eggshell)</td>
              <td>Small, round, and made of <strong>pale blue shell</strong></td>
            </tr>
            <tr>
              <td>2</td>
              <td>Little nest</td>
              <td>Made of <strong>straw</strong>, nestled snugly by its mother</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Fluttering out on branches</td>
              <td>Made entirely of <strong>green leaves</strong></td>
            </tr>
            <tr>
              <td>4</td>
              <td>Flying high above trees</td>
              <td>Realises the world is vast and boundless—nobody can tell how far it goes!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">The Metaphor of Growing Up</span>
          <p>Just like the baby bird, humans first see only their home, then their school and neighbourhood, and later discover cities, continents, and space—learning humility because there is always more to explore!</p>
        </div>

        <h2>3. Solved Exercises & Poetic Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Symbolism of Expanding Horizons</span>
          <p><strong>Question:</strong> What deeper lesson does the bird's journey teach young learners?</p>
          <p><strong>Answer:</strong> As we grow, read, travel, and ask questions, our "world" expands! Never assume that what we currently see is all there is to know.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Rhyme Scheme</span>
          <p><strong>Pattern:</strong> Each 4-line stanza uses <strong>AABB</strong> rhyme (<span class="note-formula">well / shell</span>, <span class="note-formula">all / small</span>; <span class="note-formula">nest / rest</span>, <span class="note-formula">straw / saw</span>; <span class="note-formula">leaves / trees? &rarr; find / blind</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Sensory Imagery</span>
          <p>Notice sensory details: <em>pale blue shell</em> (sight/colour), <em>covered by my mother</em> (warm touch), <em>fluttered from the nest</em> (movement).</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Sequence Question Alert!</span>
          <p>Remember the exact order of the bird's worldviews: <strong>1. Pale blue shell &rarr; 2. Straw nest &rarr; 3. Green leaves &rarr; 4. Vast open world</strong> (do not swap shell and nest!).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "What a Bird Thought — 4 Stages & Rhyme Sheet",
          description: "Exact 4-stage progression, symbolism, and AABB rhyme scheme.",
          htmlContent: `
            <h2>What a Bird Thought Quick Sheet</h2>
            <ol>
              <li><strong>Shell</strong> (small, round, pale blue) &rarr; <strong>Nest</strong> (straw) &rarr; <strong>Branches</strong> (green leaves) &rarr; <strong>Sky</strong> (vast, boundless world).</li>
              <li><strong>Rhyme Scheme:</strong> AABB (<span class="note-formula">well/shell, all/small</span>).</li>
            </ol>
          `,
        },
      ],
      questions: [
        {
          text: "What did the little bird first think the entire world was made of?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Clouds and stars" },
            { id: "b", text: "Pale blue shell" },
            { id: "c", text: "Soft green grass" },
            { id: "d", text: "Bricks and mortar" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Inside its egg, the baby bird thought the whole world was small, round, and made of pale blue shell.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "After leaving the nest and hopping onto branches, the bird thought the world was made of leaves.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Surrounded by tree canopy leaves, the fledgling assumed the world was made of leaves until it flew above the trees.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the bird finally realise when it flies beyond the trees into the open sky?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The world is tiny and fits in a nest" },
            { id: "b", text: "The world is huge and far beyond what it earlier imagined" },
            { id: "c", text: "Trees have no roots" },
            { id: "d", text: "Only straw exists outside" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Flying into the wide sky teaches the bird how vast and wondrous the real world is.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Arrange the bird's homes/observations in the poem—which THREE appeared BEFORE flying into the open sky?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pale blue eggshell" },
            { id: "b", text: "Nest made of straw" },
            { id: "c", text: "Tree branches filled with leaves" },
            { id: "d", text: "Ocean ships" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The bird progressed from its pale blue shell to its straw nest and then to leafy branches before flying beyond the trees.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Stage 2 of 'What a Bird Thought', nestled snugly by its mother, what did the bird think the world was made of?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Straw" },
            { id: "b", text: "Pale blue shell" },
            { id: "c", text: "Green leaves" },
            { id: "d", text: "White clouds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "After hatching from its pale blue shell into its little nest, the bird believed the world was made of straw.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What rhyme scheme does each four-line stanza of 'What a Bird Thought' follow (e.g., well/shell, all/small)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ABAB" },
            { id: "b", text: "AABB" },
            { id: "c", text: "ABBA" },
            { id: "d", text: "No rhyme at all" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Lines 1 & 2 rhyme (well/shell) and lines 3 & 4 rhyme (all/small), giving an AABB pattern.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does the baby bird's journey in 'What a Bird Thought' act as a metaphor for human learning and growing up?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "As we grow, read, and explore beyond our familiar home, our view of the world expands and teaches us humility" },
            { id: "b", text: "It shows that birds should never leave their eggshells" },
            { id: "c", text: "It proves learning stops completely after childhood" },
            { id: "d", text: "It teaches that the sky is smaller than a nest" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Each new stage widens the bird's horizon—just as curiosity and education broaden human understanding.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'What a Bird Thought', the bird thought the world was made of green leaves first and discovered its pale blue eggshell last.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The exact sequence of homes/worldviews is: 1. Pale blue shell -> 2. Straw nest -> 3. Green leaves -> 4. Boundless open world.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sensory details and stage facts found in 'What a Bird Thought':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Visual colour imagery of a 'pale blue shell'" },
            { id: "b", text: "Warm touch imagery of being 'covered by my mother'" },
            { id: "c", text: "Movement imagery of having 'fluttered from the nest'" },
            { id: "d", text: "Loud siren sounds from city fire engines" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The poem paints gentle sight, warmth, and fluttering-movement imagery from nature, with no city sirens.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Spices that Heal Us",
      description:
        "Unit 3 – Nurturing Nature. Letter from Grandmother introducing India's healing kitchen spices—turmeric, ginger, clove, cumin, cardamom, and fenugreek.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Indian kitchens are treasure chests of natural wellness! Written as a warm <strong>informal letter from Daadi (Grandmother)</strong> to Vikram and Vaibhavi, <strong>"Spices that Heal Us"</strong> introduces everyday spices used for centuries in home remedies and Ayurveda—and models how to write a clear, affectionate personal letter.</p>
        <ul>
          <li>Match common Indian spices (<em>haldi, adrak, laung, jeera, saunf, methi, dalchini, kali mirch</em>) to their traditional health benefits.</li>
          <li>Master the <strong>5-part format of an informal letter</strong>.</li>
          <li>Use imperative verbs cleanly when writing simple home-remedy recipes or instructions.</li>
        </ul>

        <h2>2. Daadi's Healing Spices Table</h2>
        <table>
          <thead>
            <tr>
              <th>Spice (English / Hindi)</th>
              <th>Traditional Health Benefit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Turmeric (Haldi)</strong></td>
              <td>Improves energy, relieves body pain &amp; wounds (natural antiseptic), boosts immunity</td>
            </tr>
            <tr>
              <td><strong>Ginger (Adrak)</strong></td>
              <td>Soothes cough, cold, sore throat, and aids digestion</td>
            </tr>
            <tr>
              <td><strong>Clove (Laung)</strong></td>
              <td>Relieves toothache and freshens breath</td>
            </tr>
            <tr>
              <td><strong>Cumin (Jeera) &amp; Fennel (Saunf)</strong></td>
              <td>Improves digestion and settles upset stomachs</td>
            </tr>
            <tr>
              <td><strong>Fenugreek (Methi)</strong></td>
              <td>Helps regulate blood sugar and body weight</td>
            </tr>
            <tr>
              <td><strong>Black Pepper (Kali Mirch) &amp; Cinnamon (Dalchini)</strong></td>
              <td>Eases cold/cough and relieves body aches</td>
            </tr>
            <tr>
              <td><strong>Cardamom (Elaichi) &amp; Asafoetida (Hing)</strong></td>
              <td>Refreshes breath, eases gas/indigestion, and calms coughs</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Letter Writing Format</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Informal Letter Structure</span>
          <p><strong>Parts of a Letter to Grandparents:</strong> (1) Sender's address &amp; date &rarr; (2) Salutation (<em>Dear Daadi,</em>) &rarr; (3) Body paragraphs (greeting + main message) &rarr; (4) Closing (<em>With love, / Yours affectionately,</em>) &rarr; (5) Sender's name.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Matching Ailment to Spice</span>
          <p><strong>Problem:</strong> Which spice from Daadi's letter helps with (a) toothache, (b) sore throat/cough, and (c) indigestion?</p>
          <p><strong>Solution:</strong> (a) <strong>Clove (laung)</strong>; (b) <strong>Ginger (adrak) / Black pepper</strong>; (c) <strong>Cumin (jeera) / Fennel (saunf) / Hing</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Safety Note on Home Remedies</span>
          <p>Spices support everyday wellness in moderate cooking quantities, though persistent or high fevers, severe tooth infections, or allergies always require a qualified doctor's examination!</p>
        </div>

        <h2>4. Common Misconceptions & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">India: Land of Spices</span>
          <p>Remember <strong>Haldi = Turmeric</strong>, <strong>Laung = Clove</strong>, <strong>Methi = Fenugreek</strong>, <strong>Saunf = Fennel</strong>, <strong>Dalchini = Cinnamon</strong>, <strong>Jeera = Cumin</strong>. Never confuse <em>informal letters</em> (to family/friends, warm closing) with <em>formal letters</em> (to Principal/Editor, subject line + "Yours sincerely")!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Spices that Heal Us — Spice Benefits & Letter Format Sheet",
          description: "English-Hindi spice glossary, health uses, and 5-part informal letter template.",
          htmlContent: `
            <h2>Spices &amp; Letter Writing Quick Sheet</h2>
            <ul>
              <li><strong>Glossary:</strong> Haldi (Turmeric), Laung (Clove), Adrak (Ginger), Jeera (Cumin), Saunf (Fennel), Methi (Fenugreek).</li>
              <li><strong>Informal Letter 5 Parts:</strong> Address &amp; Date &rarr; Salutation &rarr; Body &rarr; Loving Closing &rarr; Name.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which spice is traditionally placed near an aching tooth to ease toothache?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Clove (Laung)" },
            { id: "b", text: "Cardamom (Elaichi)" },
            { id: "c", text: "Mustard seed (Rai)" },
            { id: "d", text: "Fennel (Saunf)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Clove (laung) contains natural soothing oil traditionally used for toothache relief.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Turmeric (Haldi) and Ginger (Adrak) are both known for helping soothe coughs, body pain, and supporting immunity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Haldi and adrak are two of the most common healing spices in Indian households.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which spice is commonly chewed after meals or soaked in water to aid digestion?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fennel (Saunf) or Cumin (Jeera)" },
            { id: "b", text: "Chalk powder" },
            { id: "c", text: "Saffron dye" },
            { id: "d", text: "Rock salt only" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Fennel seeds (saunf) and cumin (jeera) aid smooth digestion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL essential parts of an informal letter:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Date and Sender's Address" },
            { id: "b", text: "Salutation (e.g., Dear Daadi,)" },
            { id: "c", text: "Body and Warm Closing" },
            { id: "d", text: "Invoice Tax Number" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Informal letters contain address, date, friendly salutation, body paragraphs, and a warm sign-off.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who wrote the affectionate letter in 'Spices that Heal Us', and who were its recipients?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Daadi (Grandmother) wrote it to Vikram and Vaibhavi" },
            { id: "b", text: "Amber wrote it to Neem Baba" },
            { id: "c", text: "Prabhat wrote it to Surya" },
            { id: "d", text: "Kotwal Rama wrote it to Mario" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Grandmother (Daadi) shares traditional kitchen-spice wisdom in a warm personal letter to Vikram and Vaibhavi.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Match the Hindi spice names 'Methi', 'Dalchini', and 'Hing' to their correct English names:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fenugreek, Cinnamon, and Asafoetida" },
            { id: "b", text: "Turmeric, Clove, and Cumin" },
            { id: "c", text: "Ginger, Black Pepper, and Cardamom" },
            { id: "d", text: "Fennel, Saffron, and Mustard" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Methi = Fenugreek, Dalchini = Cinnamon, and Hing = Asafoetida.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to Daadi's letter, which spice helps regulate blood sugar and body weight, and when should you see a doctor instead of relying only on spices?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fenugreek (Methi); see a qualified doctor for persistent/high fevers, severe tooth infections, or allergies" },
            { id: "b", text: "Clove (Laung); never visit a doctor for any illness" },
            { id: "c", text: "Cardamom (Elaichi); only visit a doctor for mild sneezing" },
            { id: "d", text: "Sugar; replace all medical care with pepper" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Methi helps keep blood sugar and weight in check, while persistent fevers, severe infections, or allergies always require professional medical care.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "An informal letter to grandparents must include a formal Subject line and end with 'Yours faithfully' just like an official application.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Informal letters to family use warm greetings ('Dear Daadi,') and loving closings ('With love,' / 'Yours affectionately,') with no formal subject line.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate spice-to-benefit pairs from 'Spices that Heal Us':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Turmeric (Haldi) acts as a natural antiseptic and relieves body pain" },
            { id: "b", text: "Black pepper (Kali Mirch) and Cinnamon (Dalchini) ease cold, cough, and body aches" },
            { id: "c", text: "Cardamom (Elaichi) refreshes breath and calms coughs" },
            { id: "d", text: "Fennel (Saunf) is never used for digestion" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are true; fennel (saunf) is widely used after meals to aid digestion.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Change of Heart",
      description:
        "Unit 4 – Sports and Wellness. Prabhat learns from cheerful new student Surya that enjoying sports matters far more than fearing defeat.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><strong>Prabhat</strong> hated losing so badly that he refused to play any game unless he was sure of winning—and even bent the rules to win! Then <strong>Surya</strong> joined his school, playing badminton joyfully whether ahead or behind. Watching Surya play with carefree enthusiasm taught Prabhat a life-changing lesson about integrity and true sportsmanship.</p>
        <ul>
          <li>Contrast win-at-all-costs anxiety (Prabhat) with joyful sportsmanship (Surya).</li>
          <li>Explain the idiom <strong>"a change of heart"</strong> and sports vocabulary in context.</li>
          <li>Reflect on honesty, resilience, and learning from defeat.</li>
        </ul>

        <h2>2. Contrasting Attitudes in Sports</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Prabhat (Before)</th>
              <th>Surya</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>View of Winning/Losing</td>
              <td>Couldn't bear defeat; avoided tough opponents; felt miserable</td>
              <td>Played for fun, fitness, and friendship; smiled every game</td>
            </tr>
            <tr>
              <td>Honesty in Play</td>
              <td>Secretly cheated on the badminton scoreboard while Surya wasn't looking</td>
              <td>Didn't fret over points; congratulated Prabhat warmly</td>
            </tr>
            <tr>
              <td>Emotional Result</td>
              <td>Felt guilty and sleepless even after "winning"</td>
              <td>Loved by everyone; always cheerful on the court</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Prabhat Couldn't Sleep After Winning</span>
          <p><strong>Question:</strong> Why did Prabhat feel uneasy even though he beat Surya by changing the score?</p>
          <p><strong>Answer:</strong> Deep down Prabhat knew his victory was fake, while Surya hadn't cared about the scoreboard at all and still praised his game. Watching Surya enjoy basketball the very next day just as happily made Prabhat ashamed of cheating—triggering his "change of heart."</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Idiom: "A Change of Heart"</span>
          <p><strong>Meaning:</strong> A complete shift in a person's attitude, feelings, or decision towards something kinder or fairer (e.g., Prabhat deciding to play honestly for fun).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Sports Vocabulary &amp; Past Tense Verbs</span>
          <p><strong>shuttlecock</strong>, <strong>rally</strong>, <strong>scoreboard</strong>, <strong>sportsmanship</strong>, <strong>fair play</strong>. Irregular verbs: <em>win &rarr; won</em>, <em>lose &rarr; lost</em>, <em>keep &rarr; kept</em>, <em>feel &rarr; felt</em>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Core Takeaway</span>
          <p>True champions value <strong>honest effort</strong> over fake points: winning fairly feels sweet, and losing fairly teaches us where to practise next!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Change of Heart — Character Contrast & Sportsmanship Sheet",
          description: "Quick comparison of Prabhat vs Surya, idiom meaning, and irregular verbs.",
          htmlContent: `
            <h2>Change of Heart Quick Sheet</h2>
            <ul>
              <li><strong>Prabhat's Lesson:</strong> Enjoying the game &amp; playing fairly matter far more than cheating to win.</li>
              <li><strong>Idiom:</strong> <em>Change of heart</em> = shift in mindset/feelings for the better.</li>
              <li><strong>Irregular Verbs:</strong> win/won, lose/lost, sleep/slept, keep/kept.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Why did Prabhat feel unhappy even after 'winning' the badminton match against Surya?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "His racket broke" },
            { id: "b", text: "He had cheated on the score while Surya played joyfully without worrying about winning" },
            { id: "c", text: "The coach cancelled recess" },
            { id: "d", text: "It rained heavily" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Prabhat realised he had cheated to protect his ego, whereas Surya genuinely enjoyed playing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Surya believed that enjoying the game and playing fairly was more important than keeping score anxiously.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Surya played badminton, basketball, and every activity with equal cheer whether ahead or behind.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the idiom 'a change of heart' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Changing one's school uniform" },
            { id: "b", text: "A shift in attitude or feeling towards a fairer, kinder view" },
            { id: "c", text: "Running faster around a track" },
            { id: "d", text: "Forgetting all rules of a sport" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A change of heart means changing your mindset or feelings for the better.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that show true sportsmanship:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Playing honestly without changing scores" },
            { id: "b", text: "Enjoying the effort whether you win or lose" },
            { id: "c", text: "Shaking hands and encouraging teammates" },
            { id: "d", text: "Refusing to play whenever you might lose" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Honesty, joy in effort, and mutual respect define genuine sportsmanship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What dishonest action did Prabhat take during the badminton match against Surya, and how did he feel afterwards?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He secretly altered the scoreboard while Surya wasn't looking, and then felt guilty and sleepless" },
            { id: "b", text: "He hid Surya's shoes and celebrated happily all night" },
            { id: "c", text: "He asked the referee to cancel the match" },
            { id: "d", text: "He gave Surya extra points on purpose" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Prabhat quietly changed the score to 'win', yet felt miserable and sleepless because he knew the victory was unfair.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which option lists the correct Simple Past irregular verb forms for 'win, lose, keep, feel'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "winned, losed, keeped, feeled" },
            { id: "b", text: "won, lost, kept, felt" },
            { id: "c", text: "won, lose, kept, fell" },
            { id: "d", text: "win, lost, keep, felt" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The correct Simple Past irregular forms are won, lost, kept, and felt.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What specific observation the very next day triggered Prabhat's real 'change of heart'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Seeing Surya play basketball just as cheerfully without fussing over points made Prabhat ashamed of cheating" },
            { id: "b", text: "Surya got angry and accused Prabhat in front of the principal" },
            { id: "c", text: "Prabhat won a shiny gold trophy" },
            { id: "d", text: "The school banned badminton forever" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Watching Surya enjoy basketball with pure joy regardless of the scoreboard showed Prabhat that happiness in sports comes from effort and spirit, not fake wins.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Before meeting Surya, Prabhat eagerly played against the strongest opponents even when he expected to lose.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Prabhat feared losing so strongly that he avoided any game unless he was certain of winning.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate contrasts between Prabhat (before his change) and Surya:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Prabhat played anxiously to protect his pride, while Surya played for fun, fitness, and friendship" },
            { id: "b", text: "Surya warmly praised Prabhat's game instead of obsessing over the scoreboard" },
            { id: "c", text: "Prabhat felt guilty even after 'winning', while Surya stayed cheerful on every court" },
            { id: "d", text: "Surya cheated on the basketball scoreboard the next day" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) accurately contrast their attitudes; Surya never cheated and always played fairly and cheerfully.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Winner",
      description:
        "Unit 4 – Sports and Wellness. Short energetic poem by Georgia Heard celebrating evening outdoor play until night wins.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><strong>"The Winner"</strong> by <strong>Georgia Heard</strong> captures the breathless excitement of children playing ball in the cool evening breeze near a creek. They run so fast across cooling grass they can hardly catch their breath—until deep twilight turns to black, shadowy trees step closer, and <em>"Night wins!"</em></p>
        <ul>
          <li>Identify <strong>personification</strong> (<span class="note-formula">trees creep close</span>, <span class="note-formula">Night wins!</span>) and sensory imagery.</li>
          <li>Explain how short line lengths mirror fast movement and breathlessness.</li>
          <li>Appreciate outdoor evening play and nature's transition from dusk to night.</li>
        </ul>

        <h2>2. Poetic Imagery & Personification</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Who Is "The Winner" in the Poem?</span>
          <p>Interestingly, neither team of children is crowned the winner—<strong>Night</strong> is! Through <strong>personification</strong>, darkness creeps over the field like an unbeatable player, gently ending the evening game when players can no longer see the ball.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Line / Phrase</th>
              <th>Sensory Image / Device</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>"Evenings, we play ball"</td>
              <td>Setting: dusk / twilight outdoor play beside a neighbour's creek</td>
            </tr>
            <tr>
              <td>"We run so fast I can't even catch my breath"</td>
              <td>High energy, excitement, fast kinesthetic motion</td>
            </tr>
            <tr>
              <td>"Cold grass makes feet ache"</td>
              <td>Tactile/temperature imagery of evening dew cooling bare or tired feet</td>
            </tr>
            <tr>
              <td>"Blue dark turns to black, trees creep close"</td>
              <td>Visual colour shift &amp; personification of gathering dusk</td>
            </tr>
            <tr>
              <td>"Night wins!"</td>
              <td>Short punchy ending; Night personified as victor</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining "Trees Creep Close"</span>
          <p><strong>Question:</strong> Why does the poet say the trees "creep close" at dusk?</p>
          <p><strong>Answer:</strong> As evening fades from deep blue into black shadow, trees along the edge of the field seem to merge into darkness and silently close in around the players like a giant playing tag!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Sound, Pace &amp; Free Verse</span>
          <p>Notice the short, fast-paced lines with no rigid end-rhyme—this <strong>free-verse rhythm</strong> mirrors children sprinting breathless across cool grass right before bedtime.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Vocabulary: "Creek" &amp; "Ache"</span>
          <p><strong>Creek:</strong> a small stream or brook | <strong>Ache:</strong> a dull, continuous pain (from cold evening grass touching tired feet).</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <p>In Georgia Heard's <em>"The Winner"</em>, <strong>Night</strong> wins the game because darkness—not a referee's whistle—ends playtime!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Winner — Imagery & Personification Sheet",
          description: "Quick notes on Georgia Heard's poem, personification, and key vocabulary.",
          htmlContent: `
            <h2>The Winner Quick Reference</h2>
            <ul>
              <li><strong>Poet:</strong> Georgia Heard | <strong>Winner:</strong> Night (darkness ends the evening game).</li>
              <li><strong>Devices:</strong> Personification (<em>trees creep close</em>, <em>Night wins</em>), Sensory Imagery (cold grass, blue dark to black).</li>
              <li><strong>Word Meanings:</strong> <em>creek</em> = small stream; <em>ache</em> = dull pain.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "At the end of Georgia Heard's poem 'The Winner', who is declared the winner?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The tallest runner" },
            { id: "b", text: "Night (darkness)" },
            { id: "c", text: "The creek" },
            { id: "d", text: "The coach" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "As blue dusk turns to black and playtime must stop, the poem ends with 'Night wins!'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The poem describes children playing outdoors in the evening near a creek until darkness falls.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The opening lines set the scene: 'Evenings, we play ball next to the creek in our neighbour's field.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the word 'creek' mean in the poem?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A high mountain peak" },
            { id: "b", text: "A small stream of water" },
            { id: "c", text: "A wooden fence" },
            { id: "d", text: "A cricket bat" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A creek is a narrow, small stream or brook.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL images that show evening turning into night in the poem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Blue dark turns to black" },
            { id: "b", text: "Cold grass makes feet ache" },
            { id: "c", text: "Trees seem to creep close" },
            { id: "d", text: "Noon sunlight burns overhead" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Darkening sky, cool grass, and shadowy trees capture twilight turning into night.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who wrote the poem 'The Winner', and what does the word 'ache' mean in 'Cold grass makes feet ache'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Georgia Heard; a dull, continuous pain" },
            { id: "b", text: "Jill Wolf; a cheerful laugh" },
            { id: "c", text: "Daphne Lister; a bright light" },
            { id: "d", text: "Subba Rao; a fast jump" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Georgia Heard wrote 'The Winner', where 'ache' means a dull, continuous soreness in tired feet on cool evening grass.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which poetic device is used in 'trees creep close' and 'Night wins!' when nature and darkness act like living players?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Personification" },
            { id: "b", text: "Homophone" },
            { id: "c", text: "Acronym" },
            { id: "d", text: "Pun" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Giving human actions (creeping close, winning a game) to trees and night is personification.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does Georgia Heard use short, fast-paced free-verse lines instead of long slow rhyming stanzas in 'The Winner'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The clipped, breathless rhythm mirrors children sprinting rapidly across the field before night falls" },
            { id: "b", text: "Because she wanted the poem to sound like a sleepy lullaby" },
            { id: "c", text: "Because free verse forbids any imagery" },
            { id: "d", text: "Because the players were sitting quietly indoors" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Short breathless lines create kinesthetic energy—matching 'We run so fast I can't even catch my breath.'",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'The Winner', a strict sports referee blows a whistle to declare one team of children the champion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. No referee appears—falling darkness ('Night wins!') naturally ends the evening ball game.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sensory details present in 'The Winner':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tactile/temperature imagery of cold evening grass on tired feet" },
            { id: "b", text: "Visual colour shift from 'blue dark' to 'black'" },
            { id: "c", text: "Kinesthetic motion of running so fast they cannot catch their breath" },
            { id: "d", text: "Loud factory whistles and morning sunlight" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Cool grass, darkening dusk sky, and breathless sprinting convey rich sensory imagery of evening play.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Yoga—A Way of Life",
      description:
        "Unit 4 – Sports and Wellness. Introduction to Yoga, Patanjali, asanas, pranayama, mindfulness, and International Day of Yoga (21 June).",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>The word <strong>Yoga</strong> comes from the Sanskrit root <strong>'Yuj'</strong>, meaning <em>"to join" or "to unite"</em>—uniting body, breath, and mind in harmony! <strong>"Yoga—A Way of Life"</strong> introduces Sage Patanjali's ancient tradition, simple physical postures (<em>asanas</em>), breathing practices (<em>pranayama</em>), WHO's global recognition of yoga for holistic health, and the <strong>International Day of Yoga (21 June)</strong>.</p>
        <ul>
          <li>Explain the meaning of Yoga (<strong>'Yuj'</strong>) and Maharishi Patanjali's contribution.</li>
          <li>Distinguish between <strong>asanas (postures), pranayama (breath control), and dhyana (meditation)</strong>.</li>
          <li>Apply safe, mindful daily habits for focus, posture, and emotional balance.</li>
        </ul>

        <h2>2. Pillars & Benefits of Yoga</h2>
        <table>
          <thead>
            <tr>
              <th>Practice</th>
              <th>Meaning / Technique</th>
              <th>Key Benefit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Asanas</strong></td>
              <td>Steady, comfortable physical postures (e.g., <em>Tadasana</em>, <em>Vrikshasana</em>, <em>Bhujangasana</em>)</td>
              <td>Improves flexibility, posture, balance, and muscular strength</td>
            </tr>
            <tr>
              <td><strong>Pranayama</strong></td>
              <td>Mindful control and rhythm of breathing</td>
              <td>Calms anxiety, sharpens focus, boosts lung capacity</td>
            </tr>
            <tr>
              <td><strong>Dhyana (Meditation)</strong></td>
              <td>Quiet, focused awareness on breath or stillness</td>
              <td>Reduces stress, builds emotional balance and memory</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">WHO &amp; Global Recognition</span>
          <p>The World Health Organisation (WHO) promotes yoga as a safe, accessible physical activity that supports both mental well-being and healthy heart/lung fitness for learners of every age—and even launched the <em>mYoga</em> app for guided practice!</p>
        </div>

        <h2>3. Solved Exercises & Inquiry</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Root Word &amp; Meaning</span>
          <p><strong>Question:</strong> What does the Sanskrit root 'Yuj' mean, and why is it fitting for Yoga?</p>
          <p><strong>Answer:</strong> 'Yuj' means <em>to unite or join</em>. Yoga unites physical movement, calm breathing, and focused thoughts so we feel balanced inside and out.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — International Day of Yoga (21 June)</span>
          <p><strong>Fact:</strong> The United Nations declared <strong>21 June</strong> (the longest day of the year / summer solstice in the Northern Hemisphere) as the <strong>International Day of Yoga</strong>, celebrated worldwide every year since 2015.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Safe Yoga Rules</span>
          <p>Practise on a flat mat in fresh air, wear loose comfortable clothes, breathe smoothly without holding breath unnecessarily, never force a stretch past pain, and practise ideally on a light or empty stomach.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Yoga Is More Than Gymnastics!</span>
          <p>Yoga is NOT about forcing extreme acrobatics—it is calm awareness of body and breath! Remember: <strong>Maharishi Patanjali</strong> systematised yoga philosophy in the classic <em>Yoga Sutras</em>, and <strong>21 June</strong> is International Day of Yoga.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Yoga—A Way of Life — Key Terms & Dates Sheet",
          description: "Quick review of Sanskrit root Yuj, Patanjali, 21 June, and Asanas/Pranayama/Dhyana.",
          htmlContent: `
            <h2>Yoga Quick Sheet</h2>
            <ul>
              <li><strong>Root Word:</strong> Sanskrit <em>'Yuj'</em> = to unite/join (mind, body, breath).</li>
              <li><strong>Sage:</strong> Maharishi Patanjali (<em>Yoga Sutras</em>) | <strong>Global Day:</strong> <strong>21 June</strong>.</li>
              <li><strong>3 Practices:</strong> Asanas (postures), Pranayama (breathing), Dhyana (meditation).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "From which Sanskrit root is the word 'Yoga' derived, and what does it mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'Yuj', meaning to unite or join" },
            { id: "b", text: "'Kri', meaning to run fast" },
            { id: "c", text: "'Gam', meaning to sleep" },
            { id: "d", text: "'Pat', meaning to jump" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Yoga' comes from the Sanskrit root 'Yuj', meaning to join or unite mind, body, and breath.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "International Day of Yoga is celebrated globally every year on 21 June.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The UN proclaimed 21 June as the International Day of Yoga.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which branch of yoga focuses on mindful control of breathing to calm the mind?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pranayama" },
            { id: "b", text: "Sprinting" },
            { id: "c", text: "Weightlifting" },
            { id: "d", text: "Sketching" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Pranayama consists of regulated breathing techniques that calm stress and improve focus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL proven benefits of regular yoga practice:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Improves posture, balance, and flexibility" },
            { id: "b", text: "Reduces stress and improves concentration" },
            { id: "c", text: "Strengthens breathing and mindfulness" },
            { id: "d", text: "Encourages forcing painful joints recklessly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Gentle, steady yoga builds flexibility, focus, and calm breathing without forcing the body.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which ancient Indian sage systematised yoga philosophy in the classic 'Yoga Sutras', and why was 21 June chosen for International Day of Yoga?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Maharishi Patanjali; 21 June is the longest day of the year (summer solstice) in the Northern Hemisphere" },
            { id: "b", text: "Jean de La Fontaine; 21 June is the coldest winter night" },
            { id: "c", text: "Kautilya; 21 June marks the end of December" },
            { id: "d", text: "Aryabhata; 21 June has zero sunlight" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Maharishi Patanjali compiled the Yoga Sutras, and the UN chose 21 June (summer solstice, longest day in the Northern Hemisphere) for International Day of Yoga.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Match 'Asanas', 'Pranayama', and 'Dhyana' to their accurate meanings:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Steady physical postures, mindful breathing control, and quiet focused meditation" },
            { id: "b", text: "Heavy weightlifting, fast sprinting, and loud singing" },
            { id: "c", text: "Cooking spices, drawing Aipan, and kite flying" },
            { id: "d", text: "Only sleeping, eating, and watching television" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Asanas train posture/balance, Pranayama regulates breath, and Dhyana develops quiet mental awareness.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which habit reflects safe, authentic yoga practice recommended in the chapter?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Practising on a flat mat in fresh air on a light/empty stomach, breathing smoothly, and never forcing painful stretches" },
            { id: "b", text: "Practising intense backbends immediately after a heavy dinner" },
            { id: "c", text: "Holding your breath until dizzy during every posture" },
            { id: "d", text: "Forcing stiff joints hard to imitate circus acrobats" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Safe yoga prioritises steady breath, comfortable clothing, a flat mat, light stomach, and respecting body limits.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Yoga is mainly about performing extreme, painful gymnastic stunts while holding your breath.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Yoga is calm awareness uniting body, breath, and mind—never forcing extreme or painful stunts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements from 'Yoga—A Way of Life':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tadasana, Vrikshasana, and Bhujangasana are classic yoga asanas" },
            { id: "b", text: "The World Health Organisation (WHO) supports yoga and launched the mYoga app" },
            { id: "c", text: "The UN has celebrated International Day of Yoga every 21 June since 2015" },
            { id: "d", text: "Yoga comes from a Latin word meaning 'fast racing'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are true; Yoga comes from the Sanskrit root 'Yuj', meaning to join or unite.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Hamara Bharat—Incredible India!",
      description:
        "Unit 5 – Culture and Tradition. Celebrating 'Ek Bharat, Shreshtha Bharat' through regional folk arts: Aipan, Dhokra, Coconut shell craft, and Kondapalli toys.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>In <strong>"Hamara Bharat—Incredible India!"</strong>, students from across India present exquisite traditional crafts under the national spirit of <strong>"Ek Bharat, Shreshtha Bharat"</strong>—discovering how each state's geography, trees, soil, and cultural heritage shine through eco-friendly handmade art!</p>
        <ul>
          <li>Match four iconic regional arts—<strong>Aipan, Dhokra, Coconut Shell Craft, and Kondapalli Toys</strong>—to their states and materials.</li>
          <li>Explain how traditional Indian handicrafts rely on <strong>sustainable, biodegradable local resources</strong>.</li>
          <li>Appreciate the vision of cultural exchange behind <strong>Ek Bharat, Shreshtha Bharat</strong>.</li>
        </ul>

        <h2>2. Regional Crafts Featured in the Chapter</h2>
        <table>
          <thead>
            <tr>
              <th>Traditional Craft</th>
              <th>State / Region</th>
              <th>Key Material &amp; Features</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Aipan</strong></td>
              <td>Uttarakhand</td>
              <td>Sacred geometric/floral folk patterns drawn with white rice paste (<em>bisvar</em>) on red clay/geru background</td>
            </tr>
            <tr>
              <td><strong>Dhokra Metal Craft</strong></td>
              <td>Odisha / Chhattisgarh / Eastern India</td>
              <td>4,000-year-old lost-wax brass/bronze casting creating tribal figurines, bells, and lamps</td>
            </tr>
            <tr>
              <td><strong>Coconut Shell Craft</strong></td>
              <td>Kerala</td>
              <td>Eco-friendly bowls, ladles, lamps, and ornaments carved from discarded coconut shells</td>
            </tr>
            <tr>
              <td><strong>Kondapalli Toys</strong></td>
              <td>Andhra Pradesh</td>
              <td>Lightweight painted wooden toys carved from soft <em>Tella Poniki</em> wood using natural vegetable dyes</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Cultural Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Eco-Friendly Nature of Traditional Crafts</span>
          <p><strong>Question:</strong> Why are crafts like Aipan, Kondapalli toys, and Coconut shell carvings considered environmentally sustainable?</p>
          <p><strong>Answer:</strong> They use biodegradable, locally sourced natural materials—rice flour, red earth, soft local wood, vegetable dyes, and upcycled coconut shells—instead of polluting plastics or toxic chemical paints.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Meaning of "Ek Bharat, Shreshtha Bharat"</span>
          <p><strong>Meaning:</strong> "One India, Great India"—celebrating cultural exchange among Indian states so students appreciate regional diversity alongside national unity.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Linking Geography to Art</span>
          <p>Coconut groves thrive along Kerala's coast (inspiring coconut-shell craft), while forests of Andhra yield soft <em>Tella Poniki</em> wood (inspiring Kondapalli toys), and mineral-rich eastern India nurtured Dhokra metal casting!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">State-to-Craft Match</span>
          <p><strong>Aipan</strong> &rarr; Uttarakhand | <strong>Kondapalli</strong> &rarr; Andhra Pradesh | <strong>Coconut Shell Craft</strong> &rarr; Kerala | <strong>Dhokra</strong> &rarr; Odisha/Chhattisgarh (4,000-year-old lost-wax metal casting, NOT plastic!). Supporting local artisans keeps living heritage alive.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Hamara Bharat — State-to-Craft & Materials Sheet",
          description: "Quick state, material, and technique reference for Aipan, Dhokra, Coconut Craft, and Kondapalli.",
          htmlContent: `
            <h2>Hamara Bharat Quick Sheet</h2>
            <ul>
              <li><strong>Aipan (Uttarakhand):</strong> White rice paste on red clay/geru.</li>
              <li><strong>Dhokra (Odisha/Chhattisgarh):</strong> 4,000-year-old lost-wax brass/bronze casting.</li>
              <li><strong>Coconut Shell Craft (Kerala):</strong> Upcycled bowls, lamps, ladles.</li>
              <li><strong>Kondapalli Toys (Andhra Pradesh):</strong> Soft <em>Tella Poniki</em> wood + vegetable dyes.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Aipan is a traditional white-rice-paste folk art form from which Indian state?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Uttarakhand" },
            { id: "b", text: "Kerala" },
            { id: "c", text: "Punjab" },
            { id: "d", text: "Goa" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Aipan is Uttarakhand's traditional auspicious folk art drawn with rice paste on terracotta-red backgrounds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Kondapalli wooden toys from Andhra Pradesh are carved from lightweight soft Tella Poniki wood.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Artisans in Kondapalli, Andhra Pradesh carve vibrant toys out of light Tella Poniki wood and paint them with natural dyes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which ancient 4,000-year-old craft uses the lost-wax metal casting technique?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dhokra craft" },
            { id: "b", text: "Aipan" },
            { id: "c", text: "Plastic moulding" },
            { id: "d", text: "Paper origami" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Dhokra is a traditional non-ferrous metal casting craft using the ancient lost-wax method.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct craft-to-state matches:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Aipan -> Uttarakhand" },
            { id: "b", text: "Coconut shell craft -> Kerala" },
            { id: "c", text: "Kondapalli toys -> Andhra Pradesh" },
            { id: "d", text: "Dhokra -> Jammu & Kashmir" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Aipan (Uttarakhand), Coconut shell craft (Kerala), and Kondapalli toys (Andhra Pradesh) are accurately paired; Dhokra belongs to eastern/central India (Odisha/Chhattisgarh/WB).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Uttarakhand's traditional Aipan folk art, which two natural materials are used to draw geometric and floral patterns?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "White rice paste (bisvar) on a terracotta-red clay (geru) background" },
            { id: "b", text: "Melted plastic on aluminium foil" },
            { id: "c", text: "Oil paint on glass sheets" },
            { id: "d", text: "Charcoal on white marble" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Aipan uses white rice flour paste (bisvar) on a rich red earth/clay (geru) surface.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the national spirit of 'Ek Bharat, Shreshtha Bharat' celebrate in 'Hamara Bharat—Incredible India!'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cultural exchange among Indian states so learners appreciate regional arts alongside national unity" },
            { id: "b", text: "Replacing all regional crafts with identical plastic toys" },
            { id: "c", text: "Stopping travel between different Indian states" },
            { id: "d", text: "Allowing only one state to showcase its culture" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Ek Bharat, Shreshtha Bharat' (One India, Great India) promotes sharing and celebrating each state's unique cultural heritage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are Coconut shell craft (Kerala), Kondapalli toys (Andhra Pradesh), and Aipan (Uttarakhand) considered both geographically rooted and eco-friendly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Artisans use abundant local natural materials (coconut shells, soft Tella Poniki wood with vegetable dyes, rice flour) rather than polluting plastics" },
            { id: "b", text: "All three are manufactured from imported petroleum plastics" },
            { id: "c", text: "They can only be made in automated space factories" },
            { id: "d", text: "They use synthetic chemical dyes mined in Antarctica" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Each craft reflects local trees, soil, and natural resources while remaining biodegradable and sustainable.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Kondapalli toys in Andhra Pradesh are painted with toxic synthetic chemical sprays instead of natural vegetable dyes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Kondapalli artisans carve soft Tella Poniki wood and colour the toys using natural vegetable dyes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true facts about the regional handicrafts featured in 'Hamara Bharat—Incredible India!':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Dhokra uses a 4,000-year-old lost-wax brass/bronze metal casting technique" },
            { id: "b", text: "Kerala's coconut shell craft upcycles discarded shells into bowls, ladles, and lamps" },
            { id: "c", text: "Supporting local artisans helps keep India's living heritage alive" },
            { id: "d", text: "Bisvar is a synthetic plastic glue used in Dhokra casting" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are true; bisvar is white rice paste used in Uttarakhand's Aipan art.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Kites",
      description:
        "Unit 5 – Culture and Tradition. Daphne Lister's imaginative poem comparing colourful kites to paper birds soaring on the wind.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><strong>"The Kites"</strong> by <strong>Daphne Lister</strong> captures the pure wonder of watching colourful kites climb high into the wind-whipped sky. The speaker wishes she were small and light as air so she could climb onto the paper wings of a kite, ride the breeze, and look down over parks and rooftops like a soaring bird!</p>
        <ul>
          <li>Identify poetic devices: <strong>simile, metaphor, alliteration, and visual imagery</strong>.</li>
          <li>Practise safe, bird-friendly kite flying habits (open grounds, cotton thread, away from power lines).</li>
          <li>Connect kite flying to joyful Indian cultural festivals like <strong>Makar Sankranti / Uttarayan</strong>.</li>
        </ul>

        <h2>2. Poetic Devices & Imagery</h2>
        <table>
          <thead>
            <tr>
              <th>Device / Image</th>
              <th>Example / Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Simile</strong></td>
              <td><em>"Like coloured birds in the wind-whipped sky"</em> — explicit comparison using <em>like</em></td>
            </tr>
            <tr>
              <td><strong>Metaphor / Personification</strong></td>
              <td>Kites have <em>"paper wings"</em> and <em>"drift upon the air"</em> like living birds</td>
            </tr>
            <tr>
              <td><strong>Alliteration</strong></td>
              <td><em>"wind-whipped", "high... high", "small... sky"</em></td>
            </tr>
            <tr>
              <td><strong>Sensory Imagery</strong></td>
              <td>Sight (bright colours in blue sky), sound (wind rushing), height (rooftops &amp; parks far below)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Child's Imagination</span>
          <p><strong>Question:</strong> Why does the poet wish to be small and light as air?</p>
          <p><strong>Answer:</strong> So she could climb onto the wings of a kite, drift high on the breeze above rooftops and parks, and experience the freedom of a soaring bird!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Kite-Flying Safety &amp; Protecting Birds</span>
          <p>Always fly kites on open grounds (never near overhead electric lines, rooftops without railings, or busy roads), and use plain cotton thread instead of sharp glass-coated <em>manjha</em> that cuts birds' wings and hurts passers-by!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Rhyme &amp; Vocabulary</span>
          <p><strong>Rhymes:</strong> <span class="note-formula">sky / fly</span>, <span class="note-formula">air / there</span>, <span class="note-formula">blow / below</span>. <em>Wind-whipped</em> = swept strongly by gusts of wind; <em>drift</em> = float gently on air currents.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Simile vs Metaphor &amp; Indian Kite Festivals</span>
          <p>Notice <em>"like coloured birds"</em> is a <strong>Simile</strong> (uses <em>like</em>), while <em>"paper wings"</em> is a <strong>Metaphor</strong>! Across Gujarat and North India, colourful kites fill the sky during <strong>Makar Sankranti / Uttarayan</strong> (14 January).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Kites — Poetic Devices & Safety Sheet",
          description: "Quick review of Daphne Lister's poem, simile vs metaphor, rhymes, and bird-safe flying.",
          htmlContent: `
            <h2>The Kites Quick Reference</h2>
            <ul>
              <li><strong>Poet:</strong> Daphne Lister | <strong>Simile:</strong> <em>like coloured birds</em> | <strong>Metaphor:</strong> <em>paper wings</em>.</li>
              <li><strong>Safety:</strong> Open grounds, plain cotton thread (NO glass <em>manjha</em>), far from power lines.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What does the poet compare the colourful kites to in 'The Kites'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Heavy rocks" },
            { id: "b", text: "Coloured birds in the wind-whipped sky" },
            { id: "c", text: "Submarines" },
            { id: "d", text: "Trains" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The poet uses a simile comparing bright kites soaring overhead to 'coloured birds'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 'The Kites', the speaker wishes to climb onto a kite's paper wings and look down over parks and rooftops.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The poet imagines being light enough to drift upon a kite and view the town below.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should kite flyers avoid sharp glass-coated thread (manjha)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It injures flying birds and can hurt people" },
            { id: "b", text: "It makes kites invisible" },
            { id: "c", text: "It smells like flowers" },
            { id: "d", text: "It weighs 10 kilograms" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Glass-coated thread injures birds' wings and poses safety hazards; safe cotton thread protects wildlife.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL safe practices for flying kites:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Flying in open parks or grounds away from traffic" },
            { id: "b", text: "Staying far away from overhead electric lines" },
            { id: "c", text: "Using plain cotton thread safe for birds" },
            { id: "d", text: "Running across busy highways while looking up at the sky" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Open grounds, staying clear of power lines, and plain cotton thread keep kite flying joyful and safe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Daphne Lister's poem 'The Kites', which phrase is a Simile and which phrase is a Metaphor respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'Like coloured birds' is a Simile; 'paper wings' is a Metaphor" },
            { id: "b", text: "'Paper wings' is a Simile; 'like coloured birds' is a Metaphor" },
            { id: "c", text: "Both are examples of alliteration only" },
            { id: "d", text: "Neither contains any comparison" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A simile compares explicitly using 'like' or 'as' ('like coloured birds'), whereas a metaphor compares directly ('paper wings').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Identify the rhyming pairs and alliteration found in 'The Kites':",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rhymes: sky/fly, air/there, blow/below; Alliteration: 'wind-whipped'" },
            { id: "b", text: "Rhymes: kite/bird, sky/parks; Alliteration: 'coloured sky'" },
            { id: "c", text: "Rhymes: wind/rooftops, high/below; Alliteration: 'paper air'" },
            { id: "d", text: "The poem contains zero rhymes or sound devices" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The poem pairs sky/fly, air/there, and blow/below, and repeats the 'w' sound in 'wind-whipped'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does 'wind-whipped' mean in the poem, and during which joyful January festival do skies across Gujarat and North India fill with kites?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Swept strongly by gusts of wind; Makar Sankranti / Uttarayan (14 January)" },
            { id: "b", text: "Completely calm with zero breeze; Diwali" },
            { id: "c", text: "Frozen in ice; Van Mahotsav" },
            { id: "d", text: "Tied to indoor ceiling fans; World Oceans Day" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'Wind-whipped' describes skies swept by strong gusts of wind, and Makar Sankranti / Uttarayan on 14 January is India's iconic kite-flying festival.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'The Kites', the verb 'drift' means to sink rapidly straight down like a heavy stone.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. 'Drift' means to float gently along air currents ('drift upon the air').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL poetic elements and imagery present in Daphne Lister's 'The Kites':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Visual imagery of bright colours soaring against a blue sky" },
            { id: "b", text: "Height imagery of looking down over parks and rooftops" },
            { id: "c", text: "Sound/motion imagery of rushing wind whipping the sky" },
            { id: "d", text: "Dark underwater submarine battles" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The poem evokes bright colours, sky-high perspective over rooftops and parks, and rushing wind.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Ila Sachani: Embroidering Dreams with her Feet",
      description:
        "Unit 5 – Culture and Tradition. Inspiring real-life story of Kathiawar embroidery artist Ila Sachani who overcame physical limitation with courage.",
      htmlContent: `
        <h2>1. Learning Objectives & Biography Overview</h2>
        <p><strong>"Ila Sachani: Embroidering Dreams with her Feet"</strong> tells the extraordinary true biography of <strong>Ila Sachani</strong> from Amreli/Bhavnagar district in Gujarat. Born with hands that could not hang straight or hold tools easily, Ila refused to accept helplessness—with her mother's and grandmother's patient encouragement, she trained her <strong>feet</strong> to thread needles and create breathtaking <strong>Kathiawar embroidery</strong>!</p>
        <ul>
          <li>Trace how determination, family belief, and patient practice helped Ila achieve national recognition.</li>
          <li>Learn key biographical and craft vocabulary: <strong>perseverance, resilience, Kathiawar embroidery, abhla (mirror work)</strong>.</li>
          <li>Reflect on inclusion, respect for differently-abled artists, and financial independence.</li>
        </ul>

        <h2>2. Challenges, Support & Triumph</h2>
        <table>
          <thead>
            <tr>
              <th>Stage of Ila's Life</th>
              <th>Challenge / Turning Point</th>
              <th>Lesson for Students</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Early Childhood</td>
              <td>Born unable to use her hands; couldn't play or draw like other children at first</td>
              <td>Obstacles do not define what a determined mind can achieve</td>
            </tr>
            <tr>
              <td>Learning with Feet</td>
              <td>Mother and grandmother patiently taught her to hold a needle and draw thread with her toes</td>
              <td>Family belief and daily practice unlock hidden abilities</td>
            </tr>
            <tr>
              <td>Recognition &amp; Honour</td>
              <td>Exhibited exquisite Kachchhi/Kathiawar embroidery at state and national craft fairs; honoured with President's Award</td>
              <td>Artistic excellence shines regardless of physical disability</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Beyond Kathiawar: Learning Multiple Styles!</span>
          <p>Ila did not stop at one stitch—she went on to master <em>Kachchhi, Kashmiri, Lucknawi</em>, and many other regional Indian embroidery traditions, earning admiration and steady financial independence!</p>
        </div>

        <h2>3. Solved Exercises & Vocabulary</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How Ila Overcame Self-Doubt</span>
          <p><strong>Question:</strong> Why was threading a needle especially difficult for Ila, and what kept her going?</p>
          <p><strong>Answer:</strong> Threading a tiny needle eye using only toes requires tremendous balance and patience, yet Ila practised day after day because she loved vibrant embroidery patterns and wanted to stand on her own feet—literally and figuratively!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Kathiawar Embroidery Heritage</span>
          <p>Kathiawar (Saurashtra, Gujarat) embroidery features bright geometrical stitches, mirror work (<em>abhla</em>), and floral motifs on festive garments and wall hangings.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Key Qualities</span>
          <p><strong>Perseverance</strong> (continuing despite difficulty), <strong>Resilience</strong> (bouncing back), <strong>Craftsmanship</strong> (fine skill).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <p>Ila Sachani hails from <strong>Gujarat</strong> and mastered <strong>Kathiawar embroidery</strong> using her <strong>feet</strong>, earning national recognition.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Poorvi Class 6 — Complete Literary Terms & Idioms Sheet",
          description: "Quick exam reference for similes, personification, homophones, and unit morals.",
          htmlContent: `
            <h2>Poorvi Class 6 Revision Sheet</h2>
            <ul>
              <li><strong>Simile:</strong> Comparing with <em>like</em> or <em>as</em> ("like coloured birds").</li>
              <li><strong>Personification:</strong> Giving human traits to non-human things ("Night wins!", "Neem Baba speaks").</li>
              <li><strong>Idioms:</strong> <em>Change of heart</em> (shift in attitude); <em>Fair-weather friend</em> (friend only in easy times).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which traditional art form did Ila Sachani master using her feet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Stone sculpting" },
            { id: "b", text: "Kathiawar embroidery" },
            { id: "c", text: "Glass blowing" },
            { id: "d", text: "Pottery wheel throwing" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ila Sachani from Gujarat trained her feet to stitch intricate Kathiawar embroidery with mirrors and vibrant threads.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Ila's mother and grandmother discouraged her from trying embroidery because it was too hard.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Her mother and grandmother warmly encouraged her and patiently taught her how to thread a needle and stitch with her feet.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which word best describes continuing with determination despite repeated difficulty?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Perseverance" },
            { id: "b", text: "Carelessness" },
            { id: "c", text: "Impatience" },
            { id: "d", text: "Vanity" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Perseverance means steady persistence in achieving a goal despite challenges.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true lessons from Ila Sachani's inspiring life:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Physical challenges cannot stop a determined spirit" },
            { id: "b", text: "Family encouragement and patient practice build mastery" },
            { id: "c", text: "Traditional crafts bring both dignity and livelihood" },
            { id: "d", text: "People with disabilities cannot become national artists" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Ila's triumph proved how determination, family support, and skill turn apparent limitations into national excellence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which district/state in India is Ila Sachani from, and what features distinguish Kathiawar embroidery?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Amreli/Bhavnagar district in Gujarat; bright geometric stitches, mirror work (abhla), and floral motifs" },
            { id: "b", text: "Shimla in Himachal Pradesh; stone carving" },
            { id: "c", text: "Kochi in Kerala; coconut shell bowls" },
            { id: "d", text: "Jhabua in Madhya Pradesh; brass metal casting" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Ila Sachani comes from Amreli/Bhavnagar in Gujarat (Saurashtra/Kathiawar), famous for vibrant geometric embroidery and abhla mirror work.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Besides Kathiawar embroidery, which other regional Indian embroidery styles did Ila Sachani go on to master?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kachchhi, Kashmiri, and Lucknawi embroidery" },
            { id: "b", text: "Only plain grey darning" },
            { id: "c", text: "Plastic 3D printing" },
            { id: "d", text: "None—she stopped after one stitch" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ila expanded her mastery to Kachchhi, Kashmiri, Lucknawi, and several other regional embroidery traditions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why was threading a tiny needle especially challenging for Ila, and what national honour did her artistic mastery earn?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Threading a tiny needle eye using only her toes required immense balance and daily practice; she won national acclaim and the President's Award" },
            { id: "b", text: "She used giant wooden beams instead of needles; she never exhibited her work" },
            { id: "c", text: "Her neighbours stitched everything for her" },
            { id: "d", text: "She only painted landscapes with her elbows" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Mastering fine needle-threading with her toes took tremendous patience and daily effort, eventually earning exhibitions across India and the President's Award.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Because Ila Sachani could not use her hands, she remained financially dependent and could never exhibit her embroidery outside her village.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Ila's intricate embroidery gained exhibition acclaim at state and national craft fairs and gave her steady financial independence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate terms and qualities associated with Ila Sachani's story:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Resilience: bouncing back strongly from difficult setbacks" },
            { id: "b", text: "Abhla: traditional decorative mirror work in Kathiawar embroidery" },
            { id: "c", text: "Craftsmanship: fine, careful artistic skill" },
            { id: "d", text: "Kathiawar is a region located in northern Kashmir" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Resilience, abhla mirror work, and craftsmanship accurately describe Ila's art; Kathiawar (Saurashtra) is in Gujarat.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
