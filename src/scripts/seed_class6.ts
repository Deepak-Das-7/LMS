// seed/class6_seed.ts
import mongoose from "mongoose";
import { Organization } from "@/models/Organization";
import { User, type IUser } from "@/models/User";
import { ClassModel, type IClass } from "@/models/Class";
import { Subject, type ISubject } from "@/models/Subject";
import { Chapter, type IChapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { Note } from "@/models/Note";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { slugify } from "@/lib/utils/slug";
import {
  DIFFICULTY_LEVELS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTE_TYPES,
  QUESTION_TYPES,
  ROLES,
  TEST_STATUS,
} from "@/constants/roles";

// -------------------------------------------------------------
// 1. Helper – find the Apex Academy organisation and teacher
// -------------------------------------------------------------
async function getApexContext() {
  const org = await Organization.findOne({ slug: "apex-academy" });
  if (!org) throw new Error("Apex Academy organisation not found. Run the base seed first.");
  const teacher = await User.findOne({
    organizationId: org._id,
    role: ROLES.TEACHER,
    email: "teacher@edupulse.local",
  });
  if (!teacher) throw new Error("Apex teacher not found. Run the base seed first.");
  return { org, teacher };
}

// -------------------------------------------------------------
// 2. Curriculum spec for Class 6
// -------------------------------------------------------------
interface Class6SubjectSpec {
  name: string;
  description: string;
  chapters: Array<{
    title: string;
    description: string;
    htmlContent: string;
    questions: Array<{
      text: string;
      type: QUESTION_TYPES.MCQ | QUESTION_TYPES.TRUE_FALSE;
      options: Array<{ id: string; text: string }>;
      correctAnswers: string[];
      marks: number;
      negativeMarks: number;
      explanation: string;
      difficulty: DIFFICULTY_LEVELS;
    }>;
  }>;
}

const CLASS6_CURRICULUM: Class6SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Poorvi (5 Units, 15 Chapters)
  // Source: Vedantu Class 6 English syllabus, CIET Grade 6
  // ===========================================================
  {
    name: "English",
    description: "Poorvi – fables, friendship, nature, sports, and culture.",
    chapters: [
      {
        title: "A Bottle of Dew",
        description: "Unit 1 – Fables and Folk Tales. A story about wisdom and foolishness.",
        htmlContent: `
          <h2>A Bottle of Dew</h2>
          <p>This is a folktale about a wise man and a foolish man. The wise man teaches that hard work, not magic, brings success.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Moral</span>
            <p>Wisdom and effort are more valuable than quick fixes.</p>
          </div>
          <p><strong>New words:</strong> dew, wisdom, foolishness, effort, magic.</p>
        `,
        questions: [
          {
            text: "What is the main lesson of 'A Bottle of Dew'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Magic solves all problems" },
              { id: "b", text: "Hard work is better than shortcuts" },
              { id: "c", text: "Dew is magical" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story teaches that wisdom and effort matter more than foolish shortcuts.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Raven and the Fox",
        description: "Unit 1 – Fables and Folk Tales. A classic fable about flattery.",
        htmlContent: `
          <h2>The Raven and the Fox</h2>
          <p>A fox flatters a raven to get its food. The raven learns not to trust flattery.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Moral</span>
            <p>Do not trust people who flatter you for their own benefit.</p>
          </div>
        `,
        questions: [
          {
            text: "What did the fox use to trick the raven?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Flattery" },
              { id: "b", text: "Force" },
              { id: "c", text: "Magic" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The fox flattered the raven.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Rama to the Rescue",
        description: "Unit 1 – Fables and Folk Tales. A story of courage and helping others.",
        htmlContent: `
          <h2>Rama to the Rescue</h2>
          <p>Rama helps someone in trouble, showing courage and kindness.</p>
        `,
        questions: [
          {
            text: "What quality does Rama show in the story?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Courage" },
              { id: "b", text: "Fear" },
              { id: "c", text: "Laziness" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Rama shows courage by helping others.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Unlikely Best Friends",
        description: "Unit 2 – Friendship. A story about an unusual friendship.",
        htmlContent: `
          <h2>The Unlikely Best Friends</h2>
          <p>Two very different characters become best friends, showing that friendship can form between anyone.</p>
        `,
        questions: [
          {
            text: "What is the central theme of 'The Unlikely Best Friends'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Friendship between unlikely characters" },
              { id: "b", text: "Competition" },
              { id: "c", text: "Travel" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story is about an unusual but strong friendship.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Friend's Prayer",
        description: "Unit 2 – Friendship. A poem about wishing well for a friend.",
        htmlContent: `
          <h2>A Friend's Prayer</h2>
          <p>A poem expressing good wishes and care for a friend.</p>
        `,
        questions: [
          {
            text: "What does the poem express?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Good wishes for a friend" },
              { id: "b", text: "Anger at a friend" },
              { id: "c", text: "Fear of a friend" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem is a prayer for a friend’s well-being.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Chair",
        description: "Unit 2 – Friendship. A story about sharing and kindness.",
        htmlContent: `
          <h2>The Chair</h2>
          <p>A story about a chair that teaches sharing and kindness.</p>
        `,
        questions: [
          {
            text: "What value does 'The Chair' teach?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sharing" },
              { id: "b", text: "Fighting" },
              { id: "c", text: "Greed" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story emphasises sharing and kindness.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Neem Baba",
        description: "Unit 3 – Nurturing Nature. About the neem tree and its benefits.",
        htmlContent: `
          <h2>Neem Baba</h2>
          <p>The neem tree is called 'Neem Baba' for its many medicinal uses.</p>
          <ul>
            <li>Neem leaves are used for skin care.</li>
            <li>Neem twigs are used for cleaning teeth.</li>
          </ul>
        `,
        questions: [
          {
            text: "Why is the neem tree called 'Neem Baba'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "For its medicinal uses" },
              { id: "b", text: "Because it is old" },
              { id: "c", text: "Because it is tall" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Neem is valued for its many medicinal properties.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "What a Bird Thought",
        description: "Unit 3 – Nurturing Nature. A poem about a bird’s perspective.",
        htmlContent: `
          <h2>What a Bird Thought</h2>
          <p>A poem that imagines what a bird might think about the world.</p>
        `,
        questions: [
          {
            text: "Whose thoughts are imagined in the poem?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A bird's" },
              { id: "b", text: "A cat's" },
              { id: "c", text: "A fish's" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem is about a bird’s thoughts.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Spices that Heal Us",
        description: "Unit 3 – Nurturing Nature. Medicinal spices and their uses.",
        htmlContent: `
          <h2>Spices that Heal Us</h2>
          <p>Many common spices have healing properties:</p>
          <ul>
            <li>Turmeric – antiseptic.</li>
            <li>Ginger – good for digestion.</li>
            <li>Tulsi – boosts immunity.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which spice is known for its antiseptic properties?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Turmeric" },
              { id: "b", text: "Salt" },
              { id: "c", text: "Sugar" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Turmeric has antiseptic properties.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Change of Heart",
        description: "Unit 4 – Sports and Wellness. A story about a change in attitude.",
        htmlContent: `
          <h2>Change of Heart</h2>
          <p>A story about someone who changes their attitude towards sports or life.</p>
        `,
        questions: [
          {
            text: "What is the theme of 'Change of Heart'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A change in attitude" },
              { id: "b", text: "A change in clothes" },
              { id: "c", text: "A change in weather" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title suggests a change in attitude or feelings.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Winner",
        description: "Unit 4 – Sports and Wellness. A story about true sportsmanship.",
        htmlContent: `
          <h2>The Winner</h2>
          <p>This story shows that being a true winner is about fair play and spirit, not just winning.</p>
        `,
        questions: [
          {
            text: "What defines a true winner in the story?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Fair play" },
              { id: "b", text: "Cheating" },
              { id: "c", text: "Winning at any cost" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "True sportsmanship is about fair play.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Yoga—A Way of Life",
        description: "Unit 4 – Sports and Wellness. The importance of yoga.",
        htmlContent: `
          <h2>Yoga—A Way of Life</h2>
          <p>Yoga is not just exercise; it is a way of living that balances body and mind.</p>
        `,
        questions: [
          {
            text: "What is yoga described as?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A way of life" },
              { id: "b", text: "Only exercise" },
              { id: "c", text: "A game" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Yoga is a holistic way of life.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Hamara Bharat—Incredible India!",
        description: "Unit 5 – Culture and Tradition. India’s diversity and heritage.",
        htmlContent: `
          <h2>Hamara Bharat—Incredible India!</h2>
          <p>India is incredible because of its unity in diversity – languages, festivals, food, and traditions.</p>
        `,
        questions: [
          {
            text: "What makes India 'incredible'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Its diversity" },
              { id: "b", text: "Its size only" },
              { id: "c", text: "Its population only" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "India’s incredible diversity is its strength.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Kites",
        description: "Unit 5 – Culture and Tradition. A poem about kites.",
        htmlContent: `
          <h2>The Kites</h2>
          <p>A poem describing kites flying in the sky.</p>
        `,
        questions: [
          {
            text: "What does the poem describe?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Kites" },
              { id: "b", text: "Birds" },
              { id: "c", text: "Aeroplanes" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'The Kites'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Ila Sachani: Embroidering Dreams with her Feet",
        description: "Unit 5 – Culture and Tradition. A story of determination.",
        htmlContent: `
          <h2>Ila Sachani: Embroidering Dreams with her Feet</h2>
          <p>Ila Sachani is an artist who embroiders with her feet, showing that disability is no barrier to achievement.</p>
        `,
        questions: [
          {
            text: "What is special about Ila Sachani?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "She embroiders with her feet" },
              { id: "b", text: "She paints with her hands" },
              { id: "c", text: "She sings" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Ila Sachani embroiders using her feet.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Malhar (13 Chapters)
  // Source: NCERT Class 6 Malhar book 2025-26
  // ===========================================================
  {
    name: "Hindi",
    description: "Malhar – poems, stories, memoirs, and travelogues.",
    chapters: [
      {
        title: "मातृभूमि (कविता)",
        description: "Chapter 1 – Poem about the motherland.",
        htmlContent: `
          <h2>मातृभूमि</h2>
          <p>यह कविता मातृभूमि के प्रति प्रेम और सम्मान को दर्शाती है।</p>
        `,
        questions: [
          {
            text: "कविता किसके प्रति प्रेम दर्शाती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "मातृभूमि" },
              { id: "b", text: "दोस्त" },
              { id: "c", text: "परिवार" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'मातृभूमि' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "गोल (संस्मरण)",
        description: "Chapter 2 – A memoir about a circle.",
        htmlContent: `
          <h2>गोल</h2>
          <p>यह संस्मरण एक गोल वस्तु या घटना से जुड़ी यादों पर आधारित है।</p>
        `,
        questions: [
          {
            text: "पाठ का विषय क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "गोल" },
              { id: "b", text: "चौकोर" },
              { id: "c", text: "त्रिभुज" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'गोल' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "पहली बूँद (कविता)",
        description: "Chapter 3 – Poem about the first raindrop.",
        htmlContent: `
          <h2>पहली बूँद</h2>
          <p>यह कविता बारिश की पहली बूँद और प्रकृति के सौंदर्य का वर्णन करती है।</p>
        `,
        questions: [
          {
            text: "कविता किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "पहली बूँद" },
              { id: "b", text: "आखिरी बूँद" },
              { id: "c", text: "बादल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'पहली बूँद' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "हार की जीत (कहानी)",
        description: "Chapter 4 – Story about victory in defeat.",
        htmlContent: `
          <h2>हार की जीत</h2>
          <p>यह कहानी दिखाती है कि हार में भी जीत छिपी हो सकती है।</p>
        `,
        questions: [
          {
            text: "कहानी का मुख्य संदेश क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "हार में भी जीत हो सकती है" },
              { id: "b", text: "हार ही सब कुछ है" },
              { id: "c", text: "जीत ही सब कुछ है" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'हार की जीत' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "रहीम के दोहे (दोहा)",
        description: "Chapter 5 – Couplets of Rahim.",
        htmlContent: `
          <h2>रहीम के दोहे</h2>
          <p>रहीम के दोहे जीवन के मूल्यों और नैतिक शिक्षा पर आधारित हैं।</p>
        `,
        questions: [
          {
            text: "रहीम के दोहे किस पर आधारित हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "नैतिक शिक्षा" },
              { id: "b", text: "विज्ञान" },
              { id: "c", text: "खेल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "दोहे नैतिक शिक्षा देते हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मेरी माँ (आत्मकथा)",
        description: "Chapter 6 – Autobiography about the author’s mother.",
        htmlContent: `
          <h2>मेरी माँ</h2>
          <p>यह आत्मकथा लेखक की माँ के बारे में है।</p>
        `,
        questions: [
          {
            text: "पाठ किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "माँ" },
              { id: "b", text: "पिता" },
              { id: "c", text: "दादी" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'मेरी माँ' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "जलाते चलो (कविता)",
        description: "Chapter 7 – Poem about lighting lamps.",
        htmlContent: `
          <h2>जलाते चलो</h2>
          <p>यह कविता प्रकाश और आशा के बारे में है।</p>
        `,
        questions: [
          {
            text: "कविता किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "दीये जलाने के बारे में" },
              { id: "b", text: "बुझाने के बारे में" },
              { id: "c", text: "सोने के बारे में" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'जलाते चलो' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "सत्रिया और बिहू नृत्य (निबंध)",
        description: "Chapter 8 – Essay on Satriya and Bihu dances.",
        htmlContent: `
          <h2>सत्रिया और बिहू नृत्य</h2>
          <p>यह निबंध असम के सत्रिया और बिहू नृत्यों के बारे में है।</p>
        `,
        questions: [
          {
            text: "ये नृत्य किस राज्य के हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "असम" },
              { id: "b", text: "बिहार" },
              { id: "c", text: "उड़ीसा" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "सत्रिया और बिहू असम के नृत्य हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मैया मैं नहिं माखन खायो (पद)",
        description: "Chapter 9 – A devotional verse about Krishna.",
        htmlContent: `
          <h2>मैया मैं नहिं माखन खायो</h2>
          <p>यह पद कृष्ण और माँ यशोदा के बीच के संवाद पर आधारित है।</p>
        `,
        questions: [
          {
            text: "पद में कौन बात कर रहे हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "कृष्ण और माँ यशोदा" },
              { id: "b", text: "राम और सीता" },
              { id: "c", text: "शिव और पार्वती" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "यह कृष्ण और यशोदा का संवाद है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "परीक्षा (कहानी)",
        description: "Chapter 10 – Story about an examination.",
        htmlContent: `
          <h2>परीक्षा</h2>
          <p>यह कहानी परीक्षा और उससे जुड़े अनुभवों पर आधारित है।</p>
        `,
        questions: [
          {
            text: "कहानी का विषय क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "परीक्षा" },
              { id: "b", text: "खेल" },
              { id: "c", text: "यात्रा" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'परीक्षा' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "चेतक की वीरता (कविता)",
        description: "Chapter 11 – Poem about the bravery of Chetak.",
        htmlContent: `
          <h2>चेतक की वीरता</h2>
          <p>यह कविता महाराणा प्रताप के घोड़े चेतक की वीरता का वर्णन करती है।</p>
        `,
        questions: [
          {
            text: "चेतक कौन था?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "घोड़ा" },
              { id: "b", text: "हाथी" },
              { id: "c", text: "शेर" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "चेतक एक घोड़ा था।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "हिंद महासागर में छोटा-सा हिंदुस्तान (यात्रा वृतांत)",
        description: "Chapter 12 – Travelogue about a small India in the Indian Ocean.",
        htmlContent: `
          <h2>हिंद महासागर में छोटा-सा हिंदुस्तान</h2>
          <p>यह यात्रा वृतांत हिंद महासागर में स्थित किसी स्थान की यात्रा का वर्णन है।</p>
        `,
        questions: [
          {
            text: "यह किस प्रकार का पाठ है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "यात्रा वृतांत" },
              { id: "b", text: "कहानी" },
              { id: "c", text: "कविता" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "यह एक यात्रा वृतांत है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "पेड़ की बात",
        description: "Chapter 13 – About trees.",
        htmlContent: `
          <h2>पेड़ की बात</h2>
          <p>यह पाठ पेड़ों के महत्व और उनसे जुड़ी बातों पर आधारित है।</p>
        `,
        questions: [
          {
            text: "पाठ किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "पेड़" },
              { id: "b", text: "फूल" },
              { id: "c", text: "पत्ते" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'पेड़ की बात' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Ganita Prakash (10 Chapters)
  // Source: MTG Ganita Prakash workbook, Allen NCERT textbooks
  // ===========================================================
  {
    name: "Mathematics",
    description: "Ganita Prakash – patterns, geometry, number play, data, fractions, symmetry, and integers.",
    chapters: [
      {
        title: "Patterns in Mathematics",
        description: "Number sequences, visual patterns, and relationships.",
        htmlContent: `
          <h2>Patterns in Mathematics</h2>
          <p>Patterns are everywhere – in numbers, shapes, and nature.</p>
          <ul>
            <li>Triangular numbers: 1, 3, 6, 10…</li>
            <li>Square numbers: 1, 4, 9, 16…</li>
            <li>Patterns in shapes: repeating tiles.</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Example</span>
            <p>The next triangular number after 10 is 15.</p>
          </div>
        `,
        questions: [
          {
            text: "What comes next in the pattern of triangular numbers: 1, 3, 6, 10, ___?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "12" },
              { id: "b", text: "15" },
              { id: "c", text: "20" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Triangular numbers add consecutive integers: 10 + 5 = 15.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Lines and Angles",
        description: "Points, lines, rays, angles, and measurement.",
        htmlContent: `
          <h2>Lines and Angles</h2>
          <p>Geometry begins with points, lines, and angles.</p>
          <ul>
            <li><strong>Point</strong> – a location.</li>
            <li><strong>Line</strong> – extends infinitely in both directions.</li>
            <li><strong>Ray</strong> – starts at one point and extends infinitely.</li>
            <li><strong>Angle</strong> – formed by two rays meeting at a point.</li>
          </ul>
          <p><strong>Types of angles:</strong> acute (&lt;90°), right (=90°), obtuse (&gt;90°).</p>
        `,
        questions: [
          {
            text: "What is an angle less than 90° called?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Acute angle" },
              { id: "b", text: "Right angle" },
              { id: "c", text: "Obtuse angle" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "An acute angle is less than 90°.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Number Play",
        description: "Fun with numbers – games, puzzles, and exploration.",
        htmlContent: `
          <h2>Number Play</h2>
          <p>Numbers can be fun through games and puzzles.</p>
          <ul>
            <li>Magic squares.</li>
            <li>Number riddles.</li>
            <li>Divisibility rules.</li>
          </ul>
        `,
        questions: [
          {
            text: "What is a magic square?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A square where rows, columns, and diagonals sum to the same number" },
              { id: "b", text: "A square with only even numbers" },
              { id: "c", text: "A square with no numbers" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A magic square has equal sums in all directions.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Data Handling and Presentation",
        description: "Collecting, organising, and presenting data.",
        htmlContent: `
          <h2>Data Handling and Presentation</h2>
          <p>Data can be shown using tables, pictographs, and bar graphs.</p>
          <table>
            <tr><th>Fruit</th><th>Number of children</th></tr>
            <tr><td>Apple</td><td>12</td></tr>
            <tr><td>Banana</td><td>8</td></tr>
            <tr><td>Mango</td><td>10</td></tr>
          </table>
          <p>Which fruit is liked by the most children? Apple (12).</p>
        `,
        questions: [
          {
            text: "If 12 children like apples and 8 like bananas, which fruit is more popular?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Apples" },
              { id: "b", text: "Bananas" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "12 is greater than 8, so apples are more popular.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Prime Time",
        description: "Prime numbers, composite numbers, and factors.",
        htmlContent: `
          <h2>Prime Time</h2>
          <p>A prime number has exactly two factors: 1 and itself.</p>
          <ul>
            <li>Primes: 2, 3, 5, 7, 11, 13…</li>
            <li>Composite numbers have more than two factors.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which of these is a prime number?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "4" },
              { id: "b", text: "7" },
              { id: "c", text: "9" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "7 has only two factors: 1 and 7.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Perimeter and Area",
        description: "Measuring the boundary and space inside shapes.",
        htmlContent: `
          <h2>Perimeter and Area</h2>
          <p><strong>Perimeter</strong> is the distance around a shape.</p>
          <p><strong>Area</strong> is the space inside a shape.</p>
          <p><strong>Example:</strong> For a rectangle of length 5 cm and breadth 3 cm:<br/>Perimeter = 2 × (5 + 3) = 16 cm; Area = 5 × 3 = 15 cm².</p>
        `,
        questions: [
          {
            text: "What is the area of a rectangle with length 5 cm and breadth 3 cm?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "8 cm²" },
              { id: "b", text: "15 cm²" },
              { id: "c", text: "16 cm²" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Area = 5 × 3 = 15 cm².",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fractions",
        description: "Parts of a whole, equivalent fractions, and operations.",
        htmlContent: `
          <h2>Fractions</h2>
          <p>A fraction represents a part of a whole.</p>
          <ul>
            <li><strong>1/2</strong> – one of two equal parts.</li>
            <li><strong>1/4</strong> – one of four equal parts.</li>
            <li><strong>3/4</strong> – three of four equal parts.</li>
          </ul>
        `,
        questions: [
          {
            text: "What fraction is one part of a roti cut into four equal pieces?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "1/2" },
              { id: "b", text: "1/4" },
              { id: "c", text: "3/4" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "One out of four equal parts is 1/4.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Playing with Constructions",
        description: "Using compass and ruler to construct shapes.",
        htmlContent: `
          <h2>Playing with Constructions</h2>
          <p>We can construct geometric shapes using a compass and ruler.</p>
          <ul>
            <li>Drawing a circle with a compass.</li>
            <li>Constructing perpendicular bisectors.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which tool is used to draw a circle?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Compass" },
              { id: "b", text: "Ruler" },
              { id: "c", text: "Protractor" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A compass is used to draw circles.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Symmetry",
        description: "Lines of symmetry and symmetrical shapes.",
        htmlContent: `
          <h2>Symmetry</h2>
          <p>A shape has symmetry if it can be folded into two identical halves.</p>
          <ul>
            <li>A square has 4 lines of symmetry.</li>
            <li>A circle has infinite lines of symmetry.</li>
          </ul>
        `,
        questions: [
          {
            text: "How many lines of symmetry does a square have?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "1" },
              { id: "b", text: "2" },
              { id: "c", text: "4" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A square has 4 lines of symmetry.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Other Side of Zero (Integers)",
        description: "Negative numbers and integers.",
        htmlContent: `
          <h2>The Other Side of Zero (Integers)</h2>
          <p>Integers include positive numbers, negative numbers, and zero.</p>
          <ul>
            <li>Positive integers: 1, 2, 3…</li>
            <li>Negative integers: -1, -2, -3…</li>
            <li>Zero is neither positive nor negative.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which of these is a negative integer?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "3" },
              { id: "b", text: "-2" },
              { id: "c", text: "0" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "-2 is a negative integer.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SCIENCE – Curiosity (12 Chapters)
  // Source: ePathshala Curiosity book, MTG workbook
  // ===========================================================
  {
    name: "Science",
    description: "Curiosity – living world, magnets, measurement, materials, water, and space.",
    chapters: [
      {
        title: "The Wonderful World of Science",
        description: "Introduction to science and scientific thinking.",
        htmlContent: `
          <h2>The Wonderful World of Science</h2>
          <p>Science helps us understand the world through observation and experiments.</p>
          <ul>
            <li>Science is everywhere – in nature, food, and daily life.</li>
            <li>Scientific method: observe, question, experiment, conclude.</li>
          </ul>
        `,
        questions: [
          {
            text: "What does science help us do?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Understand the world" },
              { id: "b", text: "Ignore the world" },
              { id: "c", text: "Only memorize facts" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Science helps us understand the natural world.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Diversity in the Living World",
        description: "Variety of plants and animals.",
        htmlContent: `
          <h2>Diversity in the Living World</h2>
          <p>There are millions of living organisms on Earth, each adapted to its environment.</p>
          <ul>
            <li>Plants – trees, herbs, shrubs.</li>
            <li>Animals – mammals, birds, reptiles, fish, insects.</li>
          </ul>
        `,
        questions: [
          {
            text: "What is biodiversity?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Variety of living organisms" },
              { id: "b", text: "Only plants" },
              { id: "c", text: "Only animals" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Biodiversity refers to the variety of life.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Mindful Eating: A Path to a Healthy Body",
        description: "Nutrition, balanced diet, and healthy eating habits.",
        htmlContent: `
          <h2>Mindful Eating: A Path to a Healthy Body</h2>
          <p>Eating a balanced diet and being mindful of what we eat keeps us healthy.</p>
          <ul>
            <li>Carbohydrates – energy.</li>
            <li>Proteins – growth and repair.</li>
            <li>Vitamins and minerals – protection.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which nutrient is mainly for energy?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Carbohydrates" },
              { id: "b", text: "Proteins" },
              { id: "c", text: "Vitamins" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Carbohydrates provide energy.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Exploring Magnets",
        description: "Magnetic materials, poles, and attraction/repulsion.",
        htmlContent: `
          <h2>Exploring Magnets</h2>
          <p>Magnets attract certain materials like iron, nickel, and cobalt.</p>
          <ul>
            <li>Like poles repel, unlike poles attract.</li>
            <li>A freely suspended magnet points north-south.</li>
          </ul>
        `,
        questions: [
          {
            text: "What happens when two north poles are brought together?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "They attract" },
              { id: "b", text: "They repel" },
              { id: "c", text: "Nothing happens" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Like poles repel each other.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Measurement of Length and Motion",
        description: "Units of length and types of motion.",
        htmlContent: `
          <h2>Measurement of Length and Motion</h2>
          <p>We measure length in metres and centimetres.</p>
          <ul>
            <li>1 m = 100 cm.</li>
            <li>Types of motion: linear, circular, periodic.</li>
          </ul>
        `,
        questions: [
          {
            text: "How many centimetres are there in 1 metre?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "10" },
              { id: "b", text: "100" },
              { id: "c", text: "1000" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "1 metre = 100 centimetres.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Materials Around Us",
        description: "Properties and grouping of materials.",
        htmlContent: `
          <h2>Materials Around Us</h2>
          <p>Materials have different properties: hardness, solubility, transparency, etc.</p>
          <ul>
            <li>Hard – iron, stone.</li>
            <li>Soft – cotton, sponge.</li>
            <li>Transparent – glass.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which of these is transparent?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Wood" },
              { id: "b", text: "Glass" },
              { id: "c", text: "Iron" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Glass allows light to pass through.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Temperature and its Measurement",
        description: "Heat, temperature, and thermometers.",
        htmlContent: `
          <h2>Temperature and its Measurement</h2>
          <p>Temperature measures how hot or cold an object is.</p>
          <ul>
            <li>Measured with a thermometer.</li>
            <li>Units: Celsius (°C) and Fahrenheit (°F).</li>
          </ul>
        `,
        questions: [
          {
            text: "What instrument measures temperature?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Thermometer" },
              { id: "b", text: "Barometer" },
              { id: "c", text: "Speedometer" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A thermometer measures temperature.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Journey through States of Water",
        description: "Solid, liquid, and gas states of water.",
        htmlContent: `
          <h2>A Journey through States of Water</h2>
          <p>Water exists in three states:</p>
          <ul>
            <li><strong>Solid</strong> – ice.</li>
            <li><strong>Liquid</strong> – water.</li>
            <li><strong>Gas</strong> – water vapour.</li>
          </ul>
        `,
        questions: [
          {
            text: "What is the gaseous state of water called?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Ice" },
              { id: "b", text: "Water vapour" },
              { id: "c", text: "Steam only" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Water in gas form is water vapour.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Methods of Separation in Everyday Life",
        description: "Separation techniques like filtration, evaporation.",
        htmlContent: `
          <h2>Methods of Separation in Everyday Life</h2>
          <p>We separate substances using different methods:</p>
          <ul>
            <li>Handpicking.</li>
            <li>Filtration.</li>
            <li>Evaporation.</li>
            <li>Sedimentation and decantation.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which method separates insoluble solids from liquids?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Filtration" },
              { id: "b", text: "Evaporation" },
              { id: "c", text: "Handpicking" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Filtration separates insoluble solids from liquids.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Living Creatures: Exploring their Characteristics",
        description: "Features of living beings.",
        htmlContent: `
          <h2>Living Creatures: Exploring their Characteristics</h2>
          <p>Living things share common characteristics:</p>
          <ul>
            <li>Growth.</li>
            <li>Respiration.</li>
            <li>Reproduction.</li>
            <li>Response to stimuli.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which of these is a characteristic of living things?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Growth" },
              { id: "b", text: "Being made of stone" },
              { id: "c", text: "Not responding to anything" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Growth is a key feature of living organisms.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Nature’s Treasures",
        description: "Natural resources and conservation.",
        htmlContent: `
          <h2>Nature’s Treasures</h2>
          <p>Natural resources like water, air, soil, and forests are precious.</p>
          <p>We must conserve them for future generations.</p>
        `,
        questions: [
          {
            text: "Why should we conserve natural resources?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "For future generations" },
              { id: "b", text: "To waste them" },
              { id: "c", text: "To destroy them" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Conservation ensures resources are available for the future.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Beyond Earth",
        description: "Solar system, stars, and space.",
        htmlContent: `
          <h2>Beyond Earth</h2>
          <p>Our solar system has eight planets, the Sun, and many other celestial bodies.</p>
          <ul>
            <li>Inner planets: Mercury, Venus, Earth, Mars.</li>
            <li>Outer planets: Jupiter, Saturn, Uranus, Neptune.</li>
          </ul>
        `,
        questions: [
          {
            text: "How many planets are there in our solar system?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "7" },
              { id: "b", text: "8" },
              { id: "c", text: "9" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "There are 8 planets in the solar system.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SOCIAL SCIENCE – Exploring Society: India and Beyond (14 Chapters)
  // Source: SCERT Mizoram, Arihant study guide, ePathshala
  // ===========================================================
  {
    name: "Social Science",
    description: "Exploring Society – geography, history, culture, governance, and economy.",
    chapters: [
      {
        title: "Locating Places on the Earth",
        description: "Maps, globes, latitude, and longitude.",
        htmlContent: `
          <h2>Locating Places on the Earth</h2>
          <p>We use latitude and longitude to locate places on Earth.</p>
          <ul>
            <li><strong>Latitude</strong> – horizontal lines (parallels).</li>
            <li><strong>Longitude</strong> – vertical lines (meridians).</li>
          </ul>
        `,
        questions: [
          {
            text: "What do we use to locate places on Earth?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Latitude and longitude" },
              { id: "b", text: "Only latitude" },
              { id: "c", text: "Only longitude" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Latitude and longitude together pinpoint locations.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Oceans and Continents",
        description: "Major oceans and continents of the world.",
        htmlContent: `
          <h2>Oceans and Continents</h2>
          <p>Earth has 7 continents and 5 oceans.</p>
          <ul>
            <li>Continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia.</li>
            <li>Oceans: Pacific, Atlantic, Indian, Southern, Arctic.</li>
          </ul>
        `,
        questions: [
          {
            text: "How many continents are there on Earth?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "5" },
              { id: "b", text: "7" },
              { id: "c", text: "9" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "There are 7 continents.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Landforms and Life",
        description: "Mountains, plains, plateaus, and deserts.",
        htmlContent: `
          <h2>Landforms and Life</h2>
          <p>Different landforms support different ways of life.</p>
          <ul>
            <li>Mountains – hard life, tourism.</li>
            <li>Plains – agriculture.</li>
            <li>Deserts – nomadic life.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which landform is best for agriculture?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Plains" },
              { id: "b", text: "Mountains" },
              { id: "c", text: "Deserts" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Plains are fertile and suitable for farming.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Timeline and Sources of History",
        description: "How we study history and its sources.",
        htmlContent: `
          <h2>Timeline and Sources of History</h2>
          <p>History is studied through sources like manuscripts, inscriptions, and artefacts.</p>
          <p>A timeline arranges events in chronological order.</p>
        `,
        questions: [
          {
            text: "What are sources of history?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Manuscripts, inscriptions, artefacts" },
              { id: "b", text: "Only books" },
              { id: "c", text: "Only monuments" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "These are all sources historians use.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "India, That Is Bharat",
        description: "India’s names, unity, and diversity.",
        htmlContent: `
          <h2>India, That Is Bharat</h2>
          <p>India is known by many names and is united in its diversity.</p>
        `,
        questions: [
          {
            text: "What does 'Bharat' refer to?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "India" },
              { id: "b", text: "A state" },
              { id: "c", text: "A river" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Bharat is another name for India.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Beginnings of Indian Civilisation",
        description: "Indus Valley Civilisation and early settlements.",
        htmlContent: `
          <h2>The Beginnings of Indian Civilisation</h2>
          <p>The Indus Valley Civilisation was one of the world’s earliest civilisations.</p>
          <ul>
            <li>Planned cities like Harappa and Mohenjo-daro.</li>
            <li>Advanced drainage systems.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which was a major city of the Indus Valley Civilisation?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Harappa" },
              { id: "b", text: "Delhi" },
              { id: "c", text: "Mumbai" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Harappa was a major Indus Valley city.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "India’s Cultural Roots",
        description: "Vedas, epics, and early philosophical traditions.",
        htmlContent: `
          <h2>India’s Cultural Roots</h2>
          <p>India’s culture has deep roots in the Vedas, Upanishads, and epics like the Ramayana and Mahabharata.</p>
        `,
        questions: [
          {
            text: "Which of these is an ancient Indian epic?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Ramayana" },
              { id: "b", text: "Harry Potter" },
              { id: "c", text: "Oliver Twist" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The Ramayana is an ancient Indian epic.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Unity in Diversity, or ‘Many in the Others’",
        description: "India’s diversity and shared heritage.",
        htmlContent: `
          <h2>Unity in Diversity</h2>
          <p>India is diverse in languages, religions, and customs, yet united as one nation.</p>
        `,
        questions: [
          {
            text: "What does 'unity in diversity' mean?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Oneness despite differences" },
              { id: "b", text: "Only one culture" },
              { id: "c", text: "No differences" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Unity in diversity celebrates differences while staying united.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Family and Community",
        description: "Family structures and community life.",
        htmlContent: `
          <h2>Family and Community</h2>
          <p>Families and communities shape our identity and values.</p>
        `,
        questions: [
          {
            text: "What is a community?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A group of people living together" },
              { id: "b", text: "A single person" },
              { id: "c", text: "A building" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A community is a group of people living together.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Governance",
        description: "Basics of government and rule-making.",
        htmlContent: `
          <h2>Governance</h2>
          <p>Governance is the system by which a country or state is ruled and regulated.</p>
        `,
        questions: [
          {
            text: "What is governance?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "The system of ruling" },
              { id: "b", text: "A game" },
              { id: "c", text: "A festival" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Governance refers to the system of rule.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Local Government in Rural Areas",
        description: "Panchayati Raj system.",
        htmlContent: `
          <h2>Local Government in Rural Areas</h2>
          <p>Villages have Panchayats to manage local affairs.</p>
        `,
        questions: [
          {
            text: "What is the local government body in villages called?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Panchayat" },
              { id: "b", text: "Municipality" },
              { id: "c", text: "Corporation" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Panchayats govern rural areas.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Local Government in Urban Areas",
        description: "Municipalities and corporations.",
        htmlContent: `
          <h2>Local Government in Urban Areas</h2>
          <p>Cities and towns have municipalities and municipal corporations.</p>
        `,
        questions: [
          {
            text: "What governs urban areas?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Municipalities" },
              { id: "b", text: "Panchayats" },
              { id: "c", text: "Village councils" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Urban areas are governed by municipalities.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Value of Work",
        description: "Dignity of labour and different types of work.",
        htmlContent: `
          <h2>The Value of Work</h2>
          <p>All work is valuable and deserves respect.</p>
        `,
        questions: [
          {
            text: "What does 'value of work' teach?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Respect all work" },
              { id: "b", text: "Only some work is important" },
              { id: "c", text: "Work is not needed" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "All work has dignity and value.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Economic Activities Around Us",
        description: "Primary, secondary, and tertiary activities.",
        htmlContent: `
          <h2>Economic Activities Around Us</h2>
          <p>Economic activities are classified into primary (farming), secondary (manufacturing), and tertiary (services).</p>
        `,
        questions: [
          {
            text: "Farming is an example of which activity?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Primary" },
              { id: "b", text: "Secondary" },
              { id: "c", text: "Tertiary" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Farming is a primary economic activity.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SANSKRIT – Deepakam (Selected 8 Chapters from 16)
  // Source: EduRev Deepakam chapter list
  // ===========================================================
  {
    name: "Sanskrit",
    description: "Deepakam – alphabet, conjunct consonants, pronouns, verbs, and simple sentences.",
    chapters: [
      {
        title: "वयं वर्णमालां पठामः",
        description: "Chapter 1 – The Sanskrit alphabet.",
        htmlContent: `
          <h2>वयं वर्णमालां पठामः</h2>
          <p>This chapter introduces the complete Sanskrit alphabet (वर्णमाला) – vowels (स्वर) and consonants (व्यञ्जन).</p>
        `,
        questions: [
          {
            text: "What does the chapter introduce?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "The Sanskrit alphabet" },
              { id: "b", text: "Numbers" },
              { id: "c", text: "Verbs" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "वर्णमाला means alphabet.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "संयुक्त-व्यञ्जनानि",
        description: "Chapter 2 – Conjunct consonants.",
        htmlContent: `
          <h2>संयुक्त-व्यञ्जनानि</h2>
          <p>This chapter focuses on conjunct consonants – letters formed by combining two consonants (e.g., क् + ष = क्ष).</p>
        `,
        questions: [
          {
            text: "What is क्ष an example of?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A conjunct consonant" },
              { id: "b", text: "A vowel" },
              { id: "c", text: "A number" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "क्ष is a conjunct consonant.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "एष: क: ? एषा का ? एतत् किम् ?",
        description: "Chapter 3 – Demonstrative pronouns.",
        htmlContent: `
          <h2>एष: क: ? एषा का ? एतत् किम् ?</h2>
          <p>This chapter introduces demonstrative pronouns: एष: (this, masculine), एषा (this, feminine), एतत् (this, neuter).</p>
        `,
        questions: [
          {
            text: "Which pronoun is masculine?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एष:" },
              { id: "b", text: "एषा" },
              { id: "c", text: "एतत्" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "एष: is the masculine form.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "अहं च त्वं च",
        description: "Chapter 4 – First and second person pronouns.",
        htmlContent: `
          <h2>अहं च त्वं च</h2>
          <p>This chapter introduces first-person (अहम्) and second-person (त्वम्) pronouns and simple present-tense verbs.</p>
        `,
        questions: [
          {
            text: "What does 'अहम्' mean?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "I" },
              { id: "b", text: "You" },
              { id: "c", text: "He" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "अहम् means 'I'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः",
        description: "Chapter 5 – Laziness as the greatest enemy.",
        htmlContent: `
          <h2>आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः</h2>
          <p>This chapter teaches that laziness is the greatest enemy residing within the human body.</p>
        `,
        questions: [
          {
            text: "What is the greatest enemy according to the chapter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Laziness" },
              { id: "b", text: "Fear" },
              { id: "c", text: "Anger" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "आलस्यम् means laziness.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "माधवस्य प्रियम् अङ्गम्",
        description: "Chapter 15 – A story about Madhava’s favourite limb.",
        htmlContent: `
          <h2>माधवस्य प्रियम् अङ्गम्</h2>
          <p>A simple Sanskrit story about Madhava and his favourite body part.</p>
        `,
        questions: [
          {
            text: "The title refers to whose favourite limb?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Madhava's" },
              { id: "b", text: "Rama's" },
              { id: "c", text: "Krishna's" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "माधवस्य means 'of Madhava'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "संज्ञा, सर्वनाम व शब्द-रूपाणि",
        description: "Chapter 7 – Nouns, pronouns, and word forms.",
        htmlContent: `
          <h2>संज्ञा, सर्वनाम व शब्द-रूपाणि</h2>
          <p>This chapter covers nouns (संज्ञा), pronouns (सर्वनाम), and their declensions (शब्द-रूपाणि).</p>
        `,
        questions: [
          {
            text: "What does 'संज्ञा' mean?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Noun" },
              { id: "b", text: "Verb" },
              { id: "c", text: "Adjective" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "संज्ञा means noun.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "लिङ्गम्, वचनम्, पुरुषः च",
        description: "Chapter 6 – Gender, number, and person.",
        htmlContent: `
          <h2>लिङ्गम्, वचनम्, पुरुषः च</h2>
          <p>This chapter explains grammatical gender (लिङ्गम्), number (वचनम्), and person (पुरुषः).</p>
        `,
        questions: [
          {
            text: "What does 'लिङ्गम्' refer to?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Gender" },
              { id: "b", text: "Number" },
              { id: "c", text: "Tense" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "लिङ्गम् means gender.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },
];

// -------------------------------------------------------------
// 3. Seed function
// -------------------------------------------------------------
async function seedClass6() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 6 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 6 (never deletes anything)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-6" },
    {
      organizationId: org._id,
      name: "Class 6",
      slug: "class-6",
      description:
        "Middle stage – English (Poorvi), Hindi (Malhar), Mathematics (Ganita Prakash), Science (Curiosity), Social Science (Exploring Society), Sanskrit (Deepakam), and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 6,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 6 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 6 (if the student exists)
  const student = await User.findOne({
    organizationId: org._id,
    email: "student@edupulse.local",
  });
  if (student) {
    await Enrollment.findOneAndUpdate(
      { organizationId: org._id, studentId: student._id, classId: clsDoc._id },
      {
        organizationId: org._id,
        studentId: student._id,
        classId: clsDoc._id,
        status: ENROLLMENT_STATUS.ACTIVE,
        enrolledBy: teacher._id,
      },
      { upsert: true }
    );
  }

  // Loop over subjects and chapters
  for (const subSpec of CLASS6_CURRICULUM) {
    const subSlug = slugify(subSpec.name);
    const subDoc = await Subject.findOneAndUpdate(
      { organizationId: org._id, classId: clsDoc._id, slug: subSlug },
      {
        organizationId: org._id,
        name: subSpec.name,
        slug: subSlug,
        description: subSpec.description,
        classId: clsDoc._id,
        status: ENTITY_STATUS.ACTIVE,
        order: CLASS6_CURRICULUM.indexOf(subSpec) + 1,
        createdBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
    console.log(`  📚 Subject: ${subDoc.name}`);

    for (let chIdx = 0; chIdx < subSpec.chapters.length; chIdx++) {
      const chSpec = subSpec.chapters[chIdx];
      const chDoc = await Chapter.findOneAndUpdate(
        {
          organizationId: org._id,
          subjectId: subDoc._id,
          title: chSpec.title,
        },
        {
          organizationId: org._id,
          title: chSpec.title,
          description: chSpec.description,
          order: chIdx + 1,
          classId: clsDoc._id,
          subjectId: subDoc._id,
          isPublished: true,
          createdBy: teacher._id,
        },
        { upsert: true, returnDocument: "after" }
      );

      // HTML Note (upsert)
      await Note.findOneAndUpdate(
        {
          organizationId: org._id,
          chapterId: chDoc._id,
          title: `${chSpec.title} — Notes`,
        },
        {
          organizationId: org._id,
          title: `${chSpec.title} — Notes`,
          description: chSpec.description,
          type: NOTE_TYPES.HTML,
          htmlContent: chSpec.htmlContent,
          classId: clsDoc._id,
          subjectId: subDoc._id,
          chapterId: chDoc._id,
          isPublished: true,
          allowDownload: true,
          createdBy: teacher._id,
        },
        { upsert: true }
      );

      // Questions (upsert by chapter + text)
      const questionIds: mongoose.Types.ObjectId[] = [];
      for (const q of chSpec.questions) {
        const qDoc = await Question.findOneAndUpdate(
          {
            organizationId: org._id,
            chapterId: chDoc._id,
            questionText: q.text,
          },
          {
            organizationId: org._id,
            questionText: q.text,
            type: q.type,
            options: q.options,
            correctAnswers: q.correctAnswers,
            marks: q.marks,
            negativeMarks: q.negativeMarks,
            explanation: q.explanation,
            difficulty: q.difficulty,
            classId: clsDoc._id,
            subjectId: subDoc._id,
            chapterId: chDoc._id,
            createdBy: teacher._id,
          },
          { upsert: true, returnDocument: "after" }
        );
        questionIds.push(qDoc._id);
      }

      // One quiz test per chapter (upsert by title)
      if (questionIds.length > 0) {
        await Test.findOneAndUpdate(
          {
            organizationId: org._id,
            title: `Class 6 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 6 ${subSpec.name} — ${chSpec.title} Quiz`,
            description: `Quick check on ${chSpec.title} (${subSpec.name}).`,
            instructions: "Answer all questions. No negative marking.",
            classId: clsDoc._id,
            subjectId: subDoc._id,
            chapterIds: [chDoc._id],
            questionIds,
            totalMarks: questionIds.length,
            passingMarks: Math.max(1, Math.ceil(questionIds.length / 2)),
            durationMinutes: 10,
            startDate: new Date(),
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            maxAttempts: 3,
            enableNegativeMarking: false,
            shuffleQuestions: false,
            showResultsImmediately: true,
            allowAnswerReview: true,
            status: TEST_STATUS.PUBLISHED,
            createdBy: teacher._id,
          },
          { upsert: true }
        );
      }
    }
  }

  // -----------------------------------------------------------
  // GK test series (no separate chapters – just tests)
  // -----------------------------------------------------------
  const gkSubject = await Subject.findOneAndUpdate(
    { organizationId: org._id, classId: clsDoc._id, slug: "general-knowledge" },
    {
      organizationId: org._id,
      name: "General Knowledge",
      slug: "general-knowledge",
      description: "GK – India, the world, and everyday awareness.",
      classId: clsDoc._id,
      status: ENTITY_STATUS.ACTIVE,
      order: 10,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const gkQs = [
    {
      text: "What is the national animal of India?",
      options: [
        { id: "a", text: "Lion" },
        { id: "b", text: "Tiger" },
        { id: "c", text: "Elephant" },
      ],
      correctAnswers: ["b"],
      explanation: "The tiger is the national animal of India.",
    },
    {
      text: "Which is the largest planet in our solar system?",
      options: [
        { id: "a", text: "Earth" },
        { id: "b", text: "Jupiter" },
        { id: "c", text: "Saturn" },
      ],
      correctAnswers: ["b"],
      explanation: "Jupiter is the largest planet.",
    },
    {
      text: "Who wrote the Indian national anthem?",
      options: [
        { id: "a", text: "Rabindranath Tagore" },
        { id: "b", text: "Bankim Chandra Chatterjee" },
        { id: "c", text: "Mahatma Gandhi" },
      ],
      correctAnswers: ["a"],
      explanation: "Rabindranath Tagore wrote 'Jana Gana Mana'.",
    },
    {
      text: "How many continents are there?",
      options: [
        { id: "a", text: "5" },
        { id: "b", text: "7" },
        { id: "c", text: "9" },
      ],
      correctAnswers: ["b"],
      explanation: "There are 7 continents.",
    },
    {
      text: "What is the chemical symbol for water?",
      options: [
        { id: "a", text: "H2O" },
        { id: "b", text: "CO2" },
        { id: "c", text: "O2" },
      ],
      correctAnswers: ["a"],
      explanation: "Water is H₂O.",
    },
  ];

  const gkQuestionIds: mongoose.Types.ObjectId[] = [];
  for (const gq of gkQs) {
    const qDoc = await Question.findOneAndUpdate(
      {
        organizationId: org._id,
        subjectId: gkSubject._id,
        questionText: gq.text,
      },
      {
        organizationId: org._id,
        questionText: gq.text,
        type: QUESTION_TYPES.MCQ,
        options: gq.options,
        correctAnswers: gq.correctAnswers,
        marks: 1,
        negativeMarks: 0,
        explanation: gq.explanation,
        difficulty: DIFFICULTY_LEVELS.EASY,
        classId: clsDoc._id,
        subjectId: gkSubject._id,
        createdBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
    gkQuestionIds.push(qDoc._id);
  }

  await Test.findOneAndUpdate(
    {
      organizationId: org._id,
      title: "Class 6 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 6 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 6.",
      instructions: "Answer all 5 questions. 1 mark each.",
      classId: clsDoc._id,
      subjectId: gkSubject._id,
      chapterIds: [],
      questionIds: gkQuestionIds,
      totalMarks: gkQuestionIds.length,
      passingMarks: 3,
      durationMinutes: 10,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      maxAttempts: 2,
      enableNegativeMarking: false,
      shuffleQuestions: false,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: teacher._id,
    },
    { upsert: true }
  );

  console.log("✅ Class 6 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass6().catch((err) => {
  console.error("Class 6 seed failed:", err);
  process.exit(1);
});