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
        <p><strong>"A Bottle of Dew"</strong> by Sudha Murty opens <em>Poorvi</em> Unit 1 with a memorable lesson. Rama Natha, the son of a rich landlord, wastes years looking for a magic potion to turn objects into gold until wise sage Mahipati gives him an unusual task—collecting five litres of morning dew from banana plants he tends himself!</p>
        <ul>
          <li>Understand the theme that <strong>hard work is the real magic</strong> behind prosperity.</li>
          <li>Master <strong>homophones</strong> (<span class="note-formula">dew / due</span>, <span class="note-formula">won / one</span>, <span class="note-formula">son / sun</span>).</li>
          <li>Use sequencing and compound sentences effectively.</li>
        </ul>

        <h2>2. Story Analysis & Character Journey</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How the Sage's "Trick" Worked</span>
          <p>Sage Mahipati knew no potion could turn copper to gold. By asking Rama Natha to plant and water banana trees himself to gather five litres of morning dew, the sage turned Rama Natha and his wife Madhumati into hardworking farmers! Over six years, they grew lush banana plantations and sold baskets of fruit in the market—earning chests of real gold coins through their own labour.</p>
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
              <td>Lazy daydreamer hunting magic potions</td>
              <td>Becomes a diligent, proud farmer</td>
            </tr>
            <tr>
              <td><strong>Madhumati</strong></td>
              <td>Practical, supportive wife</td>
              <td>Sells the bananas wisely at the market</td>
            </tr>
            <tr>
              <td><strong>Sage Mahipati</strong></td>
              <td>Wise, patient mentor</td>
              <td>Teaches the dignity of labour without scolding</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining the Turning Point</span>
          <p><strong>Question:</strong> Why did Sage Mahipati drop a few drops of dew onto a copper vessel that did NOT turn to gold?</p>
          <p><strong>Answer:</strong> To shock Rama Natha out of believing in shortcuts, then reveal that the gold coins Madhumati held were already created by their six years of honest farming!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Homophones Practice</span>
          <p><strong>Problem:</strong> Choose the right word: (a) Morning (dew / due) glistened on the leaves. (b) Their hard work (won / one) great rewards.</p>
          <p><strong>Solution:</strong> (a) <strong>dew</strong> (tiny water drops); (b) <strong>won</strong> (past of win).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Vocabulary & Antonyms</span>
          <p><strong>potion</strong> (magical liquid) | <strong>diligent</strong> (hardworking &harr; lazy) | <strong>wisely</strong> (sensibly &harr; foolishly).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Moral</span>
          <p>There is <strong>no shortcut to success</strong>; patience, planning, and honest labour turn ordinary effort into "gold."</p>
        </div>
      `,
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
      ],
    },
    {
      title: "The Raven and the Fox",
      description:
        "Unit 1 – Fables and Folk Tales. Classic verse fable by Jean de La Fontaine warning against flattery and false pride.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p>Retold in verse from <strong>Jean de La Fontaine's</strong> classic fable, <strong>"The Raven and the Fox"</strong> shows a proud Raven holding a morsel of food in his beak while a cunning Fox praises his shiny feathers and begs to hear him sing—just to make him open his beak!</p>

        <h2>2. Fable Analysis & Poetic Devices</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Moral</span>
          <p><strong>Beware of sweet flattery!</strong> Pride can blind us to another person's true motive. A flatterer often praises us just to take something valuable away.</p>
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
              <td>Giving human traits (speech, vanity) to animals</td>
              <td>Fox flattering "Sir Raven" and Raven feeling proud</td>
            </tr>
            <tr>
              <td><strong>Alliteration</strong></td>
              <td>Repeating starting consonant sounds</td>
              <td><em>"Sir Raven sat...", "foolish pride"</em></td>
            </tr>
            <tr>
              <td><strong>Irony</strong></td>
              <td>Outcome opposite to what was expected</td>
              <td>Fox calls the croaking crow a "King" of birds, then laughs when the food drops</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How the Fox Tricked the Raven</span>
          <p><strong>Question:</strong> Why did Reynard the Fox call the Raven handsome and ask him to sing?</p>
          <p><strong>Answer:</strong> Because the Raven's beak was clamped shut on a tasty morsel; flattery made the Raven puff up with pride and open his beak to "sing," dropping the morsel right into the Fox's paws!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Rhyme Scheme & Rhyming Words</span>
          <p><strong>Examples:</strong> <span class="note-formula">beak / speak</span>, <span class="note-formula">bird / word</span>, <span class="note-formula">sing / King</span>, <span class="note-formula">glow / know</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Antonyms & Character Adjectives</span>
          <p><strong>Fox:</strong> cunning, sly, smooth-talking | <strong>Raven:</strong> vain, gullible, foolish (at that moment). Antonym of <em>pride</em> = <strong>humility</strong>; <em>sweet</em> = <strong>bitter</strong>.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Poet & Moral</span>
          <p>Always remember the concluding warning: <em>"Ignore sweet words that make you glow, and pride, my friend, is rather unwise!"</em></p>
        </div>
      `,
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
      ],
    },
    {
      title: "Rama to the Rescue",
      description:
        "Unit 1 – Fables and Folk Tales. Comic-style tale of a clever couple who alert kotwal Rama using quick wit when a thief breaks in.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><strong>"Rama to the Rescue"</strong> is a witty folk tale presented in comic-strip dialogue. When a thief sneaks into a peaceful home at night, the husband and wife do not panic—instead, they pretend to argue aloud about what name to give their future baby: <strong>"Rama!"</strong> Their loud cries of <em>"Rama! Rama!"</em> reach the village watchman (<em>kotwal</em>) named Rama, who rushes in and catches the thief!</p>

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
              <td>Used in graphic stories to show spoken dialogue</td>
            </tr>
            <tr>
              <td><strong>Thought Bubbles</strong></td>
              <td>Cloud-shaped bubbles showing unspoken plans or feelings</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why the Trick Worked</span>
          <p><strong>Question:</strong> Why did the husband shout "Rama" loudly instead of shouting "Thief! Thief!"?</p>
          <p><strong>Answer:</strong> Shouting "Thief!" might have startled the intruder into attacking or fleeing with stolen goods; pretending to argue over naming a baby kept the thief calm until Kotwal Rama arrived at the door!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Exclamation & Question Marks in Dialogue</span>
          <p><strong>Problem:</strong> Identify why exclamation marks appear so often: <em>"Rama! Rama, come quickly!"</em></p>
          <p><strong>Solution:</strong> Exclamation marks show urgency, volume, and strong emotion in speech.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Vocabulary: "Kotwal" & "Alert"</span>
          <p><strong>Kotwal:</strong> A village/town police officer or night watchman | <strong>Alert:</strong> Watchful and quick to respond.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Quick Recap</span>
          <p>The couple called out <em>"Rama"</em> softly first, then louder and louder ("if he is in the yard... if he is in the street...") so the thief stayed fooled while help was summoned!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "The Unlikely Best Friends",
      description:
        "Unit 2 – Friendship. Subba Rao's heartwarming story of Gajaraj the royal elephant and Buntee the stray dog.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p>Can a mighty royal elephant and a tiny stray dog become inseparable companions? <strong>"The Unlikely Best Friends"</strong> tells the touching story of <strong>Gajaraj</strong>, a lonely elephant in a king's stable, and <strong>Buntee</strong>, a friendly stray dog who wanders in—proving that true friendship looks past size, status, or differences.</p>

        <h2>2. Story Arc & Friendship Analysis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Gajaraj & Buntee's Bond</span>
          <p>Gajaraj had royal food and a grand shelter, yet no real friend until Buntee arrived. They shared meals, splashed together at bath time, and played joyfully. When Buntee's original owner (a farmer) took Buntee back home, both animals refused to eat out of sadness—until the compassionate farmer and mahout reunited them so they could stay best friends forever!</p>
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
              <td>Understand the animals' deep emotional bond and reunite them</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Was Gajaraj Sad at First?</span>
          <p><strong>Question:</strong> Why did Gajaraj feel lonely despite living in a royal stable?</p>
          <p><strong>Answer:</strong> Even though the mahout fed him well, Gajaraj had no playmate or companion of his own until Buntee walked in.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Collective & Abstract Nouns</span>
          <p><strong>Abstract Nouns:</strong> <em>friendship, loneliness, joy, affection, hunger</em> (feelings/qualities we cannot touch physically).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Opposite Words (Prefixes)</span>
          <p>likely &harr; <strong>unlikely</strong> | comfortable &harr; <strong>uncomfortable</strong> | happy &harr; <strong>unhappy</strong>.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember Names!</span>
          <p>Elephant = <strong>Gajaraj</strong>; Dog = <strong>Buntee</strong>; Elephant's caretaker = <strong>Mahout</strong>.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "A Friend's Prayer",
      description:
        "Unit 2 – Friendship. Warm poem by Jill Wolf expressing selfless wishes, empathy, and appreciation for true friends.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Overview</h2>
        <p><strong>"A Friend's Prayer"</strong> by <strong>Jill Wolf</strong> is a heartfelt poem in which the speaker prays not for expensive gifts, but for the strength to be a loyal, understanding, and caring friend who sees the good in others and stands beside them in every season.</p>

        <h2>2. Poem Themes & Vocabulary</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Message</span>
          <p>True friendship is shown not by grand promises, but by daily kindness—listening patiently, forgiving faults, sharing joy, and wishing that our friends achieve their brightest hopes.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Line / Idea</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>"Realise my friends' dreams"</td>
              <td>Help and encourage friends to achieve their goals</td>
            </tr>
            <tr>
              <td>"Share their hopes and plans"</td>
              <td>Listen empathetically and celebrate their efforts</td>
            </tr>
            <tr>
              <td>"Care for who they are"</td>
              <td>Accept friends without judging or demanding perfection</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Selflessness in the Poem</span>
          <p><strong>Question:</strong> Why is this poem titled "A Friend's Prayer"? What does the speaker ask for?</p>
          <p><strong>Answer:</strong> It reads like a sincere wish from the heart. Instead of asking for things for oneself, the speaker asks to be blessed with the ability to appreciate, uplift, and care for friends.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Rhyming Pairs & Tone</span>
          <p><strong>Rhymes:</strong> <span class="note-formula">be / see</span>, <span class="note-formula">do / you</span>, <span class="note-formula">heart / part</span>. Tone: gentle, sincere, hopeful.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Building '-ship' Abstract Nouns</span>
          <p>friend + ship = <strong>friendship</strong> | partner + ship = <strong>partnership</strong> | scholar + ship = <strong>scholarship</strong>.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Quote-Ready Idea</span>
          <p>Remember: A good friend wishes for their friend's happiness and accepts them unconditionally.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "The Chair",
      description:
        "Unit 2 – Friendship. Story of Mario and his grandfather's invisible magic chair that reveals true friends versus fair-weather friends.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p>Mario boasted to his grandfather that he had dozens of friends at school. To help Mario test who truly cared for him, his grandfather gave him a special <strong>invisible chair</strong>! Only true friends would catch Mario or support him when he tried to sit on thin air—while false friends would laugh when he tumbled!</p>

        <h2>2. Story Analysis & Moral</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">True Friends vs Fair-Weather Friends</span>
          <p>When Mario tried to sit on the invisible chair at school, he fell flat on the ground and almost everyone burst out laughing—except <strong>Gopi, Asif, and Maya</strong>, who rushed forward and held him up so he wouldn't fall! They formed a "human chair" of real friendship, proving that <strong>a handful of loyal friends is worth far more than a crowd of acquaintances</strong>.</p>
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
              <td>Not true friends when help was needed</td>
            </tr>
            <tr>
              <td><strong>Gopi, Asif, and Maya</strong></td>
              <td>Caught him firmly and didn't let him fall</td>
              <td>True, dependable friends!</td>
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
          <p><strong>Meaning:</strong> Someone who is friendly only when times are easy or fun, but disappears when you face trouble.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Past Continuous Tense</span>
          <p><strong>Example:</strong> <em>"While the others <u>were laughing</u>, Gopi and Maya <u>were holding</u> Mario up."</em> (<span class="note-formula">was/were + verb-ing</span>).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Detail</span>
          <p>Remember the three true friends who caught Mario: <strong>Gopi, Asif, and Maya</strong>.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Neem Baba",
      description:
        "Unit 3 – Nurturing Nature. Informative dialogue between Amber and an ancient Neem tree about its healing and eco-friendly gifts.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>In <strong>"Neem Baba"</strong>, young Amber chats with a wise old neem tree in her courtyard and learns why scientists and Ayurveda alike honour the neem tree (<em>Azadirachta indica</em>) as "the village pharmacy" and "magic tree" for its remarkable medicinal and agricultural uses.</p>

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
              <td>Protects stored grains/clothes from pests; relieves skin itching &amp; measles discomfort; purifies air</td>
            </tr>
            <tr>
              <td><strong>Bark</strong></td>
              <td>Boiled in traditional remedies for mild fevers</td>
            </tr>
            <tr>
              <td><strong>Seed Oil &amp; Cake</strong></td>
              <td>Natural eco-friendly pesticide (protects crops without harming soil) and mosquito repellent</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Eco-Friendly Farming</span>
          <p><strong>Question:</strong> Why do farmers mix neem seed powder or neem-coated urea in crop fields?</p>
          <p><strong>Answer:</strong> Neem keeps harmful crop-eating insects (like locusts and termites) away naturally without poisoning soil earthworms or groundwater.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Compound Words</span>
          <p><strong>Examples:</strong> <span class="note-formula">courtyard</span> (court + yard), <span class="note-formula">grandfather</span>, <span class="note-formula">mosquito-repellent</span>, <span class="note-formula">toothbrush</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Why Shade Trees Matter</span>
          <p>Neem trees cast dense cool shade in hot Indian summers and shelter birds and squirrels.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember "Sarva Roga Nivarini"</span>
          <p>Neem is revered in India as the "curer of all ailments" because leaves, bark, twigs, flowers, and seeds are all useful!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "What a Bird Thought",
      description:
        "Unit 3 – Nurturing Nature. Charming poem tracing a little bird's changing view of the world from eggshell to open sky.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p>How big does the world seem when you have never left your room? In <strong>"What a Bird Thought"</strong>, a young bird describes its four stages of growth—each time believing its current home is the whole wide world, until it finally spreads its wings and discovers the vast sky!</p>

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

        <h2>3. Solved Exercises & Poetic Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Symbolism of Growing Up</span>
          <p><strong>Question:</strong> What deeper lesson does the bird's journey teach young learners?</p>
          <p><strong>Answer:</strong> As we grow, read, travel, and ask questions, our "world" expands! Never assume what we see right now is all there is to learn.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Rhyme Scheme</span>
          <p><strong>Pattern:</strong> Each stanza uses <strong>AABB</strong> rhyme (<span class="note-formula">well / shell</span>, <span class="note-formula">all / small</span>; <span class="note-formula">next / nest</span>, <span class="note-formula">straw / mother?</span> &rarr; <span class="note-formula">nest / rest</span>, <span class="note-formula">straw / saw</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Imagery</span>
          <p>Notice sensory details: <em>pale blue shell</em> (sight/colour), <em>covered by my mother</em> (warm touch), <em>fluttered from the nest</em> (movement).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Sequence Question Alert!</span>
          <p>Remember the exact order of the bird's worldviews: <strong>1. Pale blue shell &rarr; 2. Straw nest &rarr; 3. Green leaves &rarr; 4. Vast open world</strong>.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Spices that Heal Us",
      description:
        "Unit 3 – Nurturing Nature. Letter from Grandmother introducing India's healing kitchen spices—turmeric, ginger, clove, cumin, cardamom, and fenugreek.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Indian kitchens are treasure chests of natural wellness! Written as a warm <strong>informal letter from Daadi (Grandmother)</strong> to Vikram and Vaibhavi, <strong>"Spices that Heal Us"</strong> introduces everyday spices used for centuries in home remedies and Ayurveda.</p>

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
              <td>Improves energy, relieves body pain &amp; wounds (antiseptic), boosts immunity</td>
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
          </tbody>
        </table>

        <h2>3. Solved Exercises & Letter Writing Format</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Informal Letter Structure</span>
          <p><strong>Parts of a Letter to Grandparents:</strong> (1) Sender's address &amp; date &rarr; (2) Salutation (<em>Dear Daadi,</em>) &rarr; (3) Body paragraphs &rarr; (4) Closing (<em>With love,</em>) &rarr; (5) Name.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Matching Ailment to Spice</span>
          <p><strong>Problem:</strong> Which spice from Daadi's letter helps with (a) toothache, (b) sore throat/cough, and (c) indigestion?</p>
          <p><strong>Solution:</strong> (a) <strong>Clove</strong>; (b) <strong>Ginger / Black pepper</strong>; (c) <strong>Cumin (jeera) / Fennel (saunf)</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Safety Note on Home Remedies</span>
          <p>Spices support everyday wellness in moderate cooking quantities, though persistent or high fevers always need a qualified doctor's care.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">India: Land of Spices</span>
          <p>Remember <strong>Haldi = Turmeric</strong>, <strong>Laung = Clove</strong>, <strong>Methi = Fenugreek</strong>, <strong>Saunf = Fennel</strong>, <strong>Dalchini = Cinnamon</strong>.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Change of Heart",
      description:
        "Unit 4 – Sports and Wellness. Prabhat learns from cheerful new student Surya that enjoying sports matters far more than fearing defeat.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Overview</h2>
        <p><strong>Prabhat</strong> hated losing so badly that he refused to play any game unless he was sure of winning—and even bent the rules to win! Then <strong>Surya</strong> joined his school, playing badminton joyfully whether winning or losing. Watching Surya play taught Prabhat a life-changing lesson about true sportsmanship.</p>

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
              <td>Couldn't bear defeat; felt miserable</td>
              <td>Played for fun, fitness, and friendship</td>
            </tr>
            <tr>
              <td>Honesty in Play</td>
              <td>Cheated on the badminton scoreboard</td>
              <td>Didn't fret over points; smiled through every rally</td>
            </tr>
            <tr>
              <td>Result</td>
              <td>Felt guilty even after "winning"</td>
              <td>Loved by everyone; always cheerful</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Grammar</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Prabhat Couldn't Sleep After Winning</span>
          <p><strong>Question:</strong> Why did Prabhat feel uneasy even though he beat Surya by changing the score?</p>
          <p><strong>Answer:</strong> Deep down Prabhat knew he had cheated, while Surya hadn't cared about the score at all and congratulated him warmly. Guilt robbed Prabhat of joy—triggering his "change of heart."</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Idiom: "A Change of Heart"</span>
          <p><strong>Meaning:</strong> A complete shift in a person's attitude, feelings, or decision towards something better.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Sports Vocabulary</span>
          <p><strong>shuttlecock</strong>, <strong>rally</strong>, <strong>scoreboard</strong>, <strong>sportsmanship</strong>, <strong>fair play</strong>.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Core Takeaway</span>
          <p>Every game teaches us resilience—winning fairly feels sweet, and losing fairly teaches us how to improve!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "The Winner",
      description:
        "Unit 4 – Sports and Wellness. Short energetic poem by Georgia Heard celebrating evening outdoor play until night wins.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><strong>"The Winner"</strong> by <strong>Georgia Heard</strong> captures the breathless excitement of children playing ball in the cool evening breeze near a creek. They run so fast they can hardly catch their breath—until darkness slowly creeps across the grass and <em>"Night wins!"</em></p>

        <h2>2. Poetic Imagery & Personification</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Who Is "The Winner" in the Poem?</span>
          <p>Interestingly, neither team of children is crowned the winner—<strong>Night</strong> is! Through <strong>personification</strong>, darkness creeps over the field like an unbeatable player, ending the evening game when it gets too dark to see the ball.</p>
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
              <td>Setting: dusk / twilight outdoor play</td>
            </tr>
            <tr>
              <td>"We run so fast I can't even catch my breath"</td>
              <td>High energy, excitement, motion</td>
            </tr>
            <tr>
              <td>"Blue dark turns to black, trees creep close"</td>
              <td>Visual imagery &amp; personification of gathering dusk</td>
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
          <p><strong>Answer:</strong> As evening fades from deep blue into black shadow, trees along the edge of the field seem to merge into darkness and step closer around the players.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Sound & Pace</span>
          <p>Notice the short, fast-paced lines—they mirror children running breathless across cool grass before bedtime.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Vocabulary: "Creek" & "Ache"</span>
          <p><strong>Creek:</strong> a small stream | <strong>Ache:</strong> a dull pain (from cold evening grass touching bare feet).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <p>In Georgia Heard's <em>"The Winner"</em>, <strong>Night</strong> wins the game because darkness ends playtime!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Yoga—A Way of Life",
      description:
        "Unit 4 – Sports and Wellness. Introduction to Yoga, Patanjali, asanas, pranayama, mindfulness, and International Day of Yoga (21 June).",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>The word <strong>Yoga</strong> comes from the Sanskrit root <strong>'Yuj'</strong>, meaning <em>"to join" or "to unite"</em>—uniting body, breath, and mind in harmony! <strong>"Yoga—A Way of Life"</strong> introduces Sage Patanjali's tradition, simple postures (<em>asanas</em>), breathing exercises (<em>pranayama</em>), and global recognition on <strong>21 June (International Day of Yoga)</strong>.</p>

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
              <td>Steady, comfortable physical postures (e.g., Tadasana, Vrikshasana, Bhujangasana)</td>
              <td>Improves flexibility, posture, balance, and strength</td>
            </tr>
            <tr>
              <td><strong>Pranayama</strong></td>
              <td>Mindful control and rhythm of breathing</td>
              <td>Calms anxiety, sharpens focus, boosts lung capacity</td>
            </tr>
            <tr>
              <td><strong>Dhyana (Meditation)</strong></td>
              <td>Quiet, focused awareness</td>
              <td>Reduces stress, builds emotional balance and memory</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Inquiry</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Root Word & Meaning</span>
          <p><strong>Question:</strong> What does the Sanskrit root 'Yuj' mean, and why is it fitting for Yoga?</p>
          <p><strong>Answer:</strong> 'Yuj' means <em>to unite or join</em>. Yoga unites physical movement, calm breathing, and focused thoughts so we feel balanced inside and out.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — International Day of Yoga</span>
          <p><strong>Fact:</strong> The United Nations declared <strong>21 June</strong> (the longest day of the year in the Northern Hemisphere) as the <strong>International Day of Yoga</strong>, celebrated worldwide every year since 2015.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Safe Yoga Rules</span>
          <p>Practise on a flat mat in fresh air, wear comfortable clothes, never force a stretch past pain, and practise ideally on an empty or light stomach.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Sage Patanjali</span>
          <p>Remember: <strong>Maharishi Patanjali</strong> systematised yoga philosophy in the classic <em>Yoga Sutras</em>, and <strong>21 June</strong> is International Day of Yoga.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Hamara Bharat—Incredible India!",
      description:
        "Unit 5 – Culture and Tradition. Celebrating 'Ek Bharat, Shreshtha Bharat' through regional folk arts: Aipan, Dhokra, Coconut shell craft, and Kondapalli toys.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>In <strong>"Hamara Bharat—Incredible India!"</strong>, students from across India share exquisite traditional crafts under the spirit of <strong>"Ek Bharat, Shreshtha Bharat"</strong>—discovering how each region's geography and heritage shine through handmade art!</p>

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
              <td>4,000-year-old lost-wax brass/bronze casting creating tribal figurines and lamps</td>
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
          <p><strong>Answer:</strong> They use biodegradable natural materials—rice flour, red earth, soft local wood, vegetable dyes, and recycled coconut shells—instead of toxic plastics.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Meaning of "Ek Bharat, Shreshtha Bharat"</span>
          <p><strong>Meaning:</strong> "One India, Great India"—celebrating cultural exchange among states so we appreciate our shared diversity and unity.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Linking Geography to Art</span>
          <p>Coconut groves thrive along Kerala's coast (inspiring coconut-shell craft), while forests of Andhra yield soft Poniki wood (inspiring Kondapalli toys).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">State-to-Craft Match</span>
          <p><strong>Aipan</strong> &rarr; Uttarakhand | <strong>Kondapalli</strong> &rarr; Andhra Pradesh | <strong>Coconut Shell Craft</strong> &rarr; Kerala | <strong>Dhokra</strong> &rarr; Odisha/Chhattisgarh.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "The Kites",
      description:
        "Unit 5 – Culture and Tradition. Daphne Lister's imaginative poem comparing colourful kites to paper birds soaring on the wind.",
      htmlContent: `
        <h2>1. Learning Objectives & Poem Introduction</h2>
        <p><strong>"The Kites"</strong> by <strong>Daphne Lister</strong> captures the pure joy of watching colourful kites climb high into the wind-filled sky. The poet wishes she were small and light enough to ride upon the wings of a paper kite and look down over parks and rooftops like a bird!</p>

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
              <td><em>"Like coloured birds in the wind-whipped sky"</em> — comparing kites to bright birds</td>
            </tr>
            <tr>
              <td><strong>Personification / Metaphor</strong></td>
              <td>Kites have <em>"paper wings"</em> and ride the breeze</td>
            </tr>
            <tr>
              <td><strong>Alliteration</strong></td>
              <td><em>"wind-whipped", "high... high"</em></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Exercises & Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Child's Imagination</span>
          <p><strong>Question:</strong> Why does the poet wish to be small and light as air?</p>
          <p><strong>Answer:</strong> So she could climb onto the wings of a kite, ride the breeze high above rooftops and parks, and feel the freedom of a soaring bird!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Kite-Flying Safety</span>
          <p>Always fly kites on open grounds (never near overhead electric wires or busy roads), and use safe cotton thread instead of sharp glass-coated <em>manjha</em> that harms birds.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Rhyme & Vocabulary</span>
          <p><strong>sky / fly</strong>, <strong>air / there</strong>, <strong>blow / below</strong>. <em>Wind-whipped</em> = swept strongly by wind.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Indian Kite Festivals</span>
          <p>Across Gujarat and North India, colourful kites fill the sky during <strong>Makar Sankranti / Uttarayan</strong> (14 January)!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Ila Sachani: Embroidering Dreams with her Feet",
      description:
        "Unit 5 – Culture and Tradition. Inspiring real-life story of Kathiawar embroidery artist Ila Sachani who overcame physical limitation with courage.",
      htmlContent: `
        <h2>1. Learning Objectives & Biography Overview</h2>
        <p><strong>"Ila Sachani: Embroidering Dreams with her Feet"</strong> tells the extraordinary true story of <strong>Ila Sachani</strong> from Bhavnagar/Amreli district in Gujarat. Born with hands that could not hang straight or hold tools easily, Ila refused to give up—with her mother's and grandmother's encouragement, she trained her <strong>feet</strong> to thread needles and create breathtaking <strong>Kathiawar embroidery</strong>!</p>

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
      ],
    },
  ],
};
