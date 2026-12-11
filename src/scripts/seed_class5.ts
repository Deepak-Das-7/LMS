// seed/class5_seed.ts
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
// 2. Curriculum spec for Class 5
// -------------------------------------------------------------
interface Class5SubjectSpec {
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

const CLASS5_CURRICULUM: Class5SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Marigold (10 Units, 20 Chapters)
  // Source: Infinity Learn Class 5 English page
  // ===========================================================
  {
    name: "English",
    description: "Marigold – poems and stories building reading, writing, and grammar.",
    chapters: [
      {
        title: "Ice-Cream Man",
        description: "Unit 1 – Poem about an ice-cream vendor.",
        htmlContent: `
          <h2>Ice-Cream Man</h2>
          <p>This poem describes an ice-cream man who sells delicious ice-creams on a hot day.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Words</span>
            <p>Ice-cream, vendor, cart, flavours, delicious.</p>
          </div>
          <p><strong>Activity:</strong> Name your favourite ice-cream flavour.</p>
        `,
        questions: [
          {
            text: "What does the ice-cream man sell?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Ice-creams" },
              { id: "b", text: "Sweets" },
              { id: "c", text: "Fruits" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem is about an ice-cream man.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Wonderful Waste!",
        description: "Unit 1 – Story about turning waste into something useful.",
        htmlContent: `
          <h2>Wonderful Waste!</h2>
          <p>This story teaches that waste can be converted into useful things like compost.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Moral</span>
            <p>Waste is not always useless; it can be recycled.</p>
          </div>
        `,
        questions: [
          {
            text: "What can waste be turned into?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Compost" },
              { id: "b", text: "Plastic" },
              { id: "c", text: "Glass" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Waste can be converted into compost.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Teamwork",
        description: "Unit 2 – Poem about working together.",
        htmlContent: `
          <h2>Teamwork</h2>
          <p>This poem highlights the value of teamwork and cooperation.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Lines</span>
            <p>Teamwork, teamwork,<br/>Together we can do it!</p>
          </div>
        `,
        questions: [
          {
            text: "What is the main theme of the poem 'Teamwork'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Working together" },
              { id: "b", text: "Playing alone" },
              { id: "c", text: "Fighting" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Teamwork means working together.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Flying Together",
        description: "Unit 2 – Story about birds flying together.",
        htmlContent: `
          <h2>Flying Together</h2>
          <p>This story is about birds that fly together and help each other.</p>
        `,
        questions: [
          {
            text: "What do the birds do together?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Fly" },
              { id: "b", text: "Swim" },
              { id: "c", text: "Run" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The birds fly together.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "My Shadow",
        description: "Unit 3 – Poem about a shadow.",
        htmlContent: `
          <h2>My Shadow</h2>
          <p>This poem describes a child’s shadow that follows them everywhere.</p>
        `,
        questions: [
          {
            text: "What follows the child everywhere?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Shadow" },
              { id: "b", text: "Dog" },
              { id: "c", text: "Friend" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem is about a shadow.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Robinson Crusoe Discovers a Footprint",
        description: "Unit 3 – Story about discovery and adventure.",
        htmlContent: `
          <h2>Robinson Crusoe Discovers a Footprint</h2>
          <p>Robinson Crusoe finds a footprint on the sand and wonders who made it.</p>
        `,
        questions: [
          {
            text: "What did Robinson Crusoe discover?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A footprint" },
              { id: "b", text: "A treasure" },
              { id: "c", text: "A boat" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "He discovers a footprint.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Crying",
        description: "Unit 4 – Poem about crying and emotions.",
        htmlContent: `
          <h2>Crying</h2>
          <p>This poem talks about crying and how it can make us feel better.</p>
        `,
        questions: [
          {
            text: "What is the poem 'Crying' about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Emotions and crying" },
              { id: "b", text: "Laughing" },
              { id: "c", text: "Sleeping" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem deals with crying and emotions.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "My Elder Brother",
        description: "Unit 4 – Story about sibling relationships.",
        htmlContent: `
          <h2>My Elder Brother</h2>
          <p>This story describes the bond between a younger sibling and an elder brother.</p>
        `,
        questions: [
          {
            text: "Who is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "An elder brother" },
              { id: "b", text: "A friend" },
              { id: "c", text: "A teacher" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title says 'My Elder Brother'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Lazy Frog",
        description: "Unit 5 – Poem about a lazy frog.",
        htmlContent: `
          <h2>The Lazy Frog</h2>
          <p>A humorous poem about a frog that does not want to work.</p>
        `,
        questions: [
          {
            text: "What is the frog described as?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Lazy" },
              { id: "b", text: "Active" },
              { id: "c", text: "Hardworking" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'The Lazy Frog'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Rip Van Winkle",
        description: "Unit 5 – Story about a man who slept for years.",
        htmlContent: `
          <h2>Rip Van Winkle</h2>
          <p>Rip Van Winkle falls asleep and wakes up many years later to find the world changed.</p>
        `,
        questions: [
          {
            text: "What happens to Rip Van Winkle?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "He sleeps for years" },
              { id: "b", text: "He goes on a trip" },
              { id: "c", text: "He builds a house" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "He sleeps for many years.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Class Discussion",
        description: "Unit 6 – Poem about classroom discussion.",
        htmlContent: `
          <h2>Class Discussion</h2>
          <p>This poem encourages children to participate in class discussions.</p>
        `,
        questions: [
          {
            text: "What does the poem encourage?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Class discussion" },
              { id: "b", text: "Silence" },
              { id: "c", text: "Sleeping" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Class Discussion'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Talkative Barber",
        description: "Unit 6 – Story about a barber who talks too much.",
        htmlContent: `
          <h2>The Talkative Barber</h2>
          <p>A funny story about a barber who cannot stop talking while cutting hair.</p>
        `,
        questions: [
          {
            text: "What is the barber's problem?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "He talks too much" },
              { id: "b", text: "He cuts hair badly" },
              { id: "c", text: "He is lazy" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The barber is talkative.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Topsy-turvy Land",
        description: "Unit 7 – Poem about a strange, upside-down world.",
        htmlContent: `
          <h2>Topsy-turvy Land</h2>
          <p>This poem imagines a world where everything is upside down.</p>
        `,
        questions: [
          {
            text: "What kind of land does the poem describe?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Topsy-turvy" },
              { id: "b", text: "Normal" },
              { id: "c", text: "Magical" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Topsy-turvy Land'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Gulliver’s Travels",
        description: "Unit 7 – Story about Gulliver’s adventures.",
        htmlContent: `
          <h2>Gulliver’s Travels</h2>
          <p>An adaptation of Jonathan Swift’s classic about Gulliver’s voyages.</p>
        `,
        questions: [
          {
            text: "Who is the main character?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Gulliver" },
              { id: "b", text: "Robinson" },
              { id: "c", text: "Rip" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story is about Gulliver.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Nobility",
        description: "Unit 8 – Poem about noble qualities.",
        htmlContent: `
          <h2>Nobility</h2>
          <p>This poem talks about noble qualities like kindness and honesty.</p>
        `,
        questions: [
          {
            text: "What does the poem 'Nobility' discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Noble qualities" },
              { id: "b", text: "Wealth" },
              { id: "c", text: "Power" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Nobility refers to noble qualities.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Little Bully",
        description: "Unit 8 – Story about bullying and kindness.",
        htmlContent: `
          <h2>The Little Bully</h2>
          <p>This story teaches that bullying is wrong and kindness is better.</p>
        `,
        questions: [
          {
            text: "What does the story teach?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Bullying is wrong" },
              { id: "b", text: "Bullying is good" },
              { id: "c", text: "Fighting is fun" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story discourages bullying.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Sing a Song of People",
        description: "Unit 9 – Poem about people around us.",
        htmlContent: `
          <h2>Sing a Song of People</h2>
          <p>This poem describes the diversity of people we see in everyday life.</p>
        `,
        questions: [
          {
            text: "What does the poem celebrate?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "People" },
              { id: "b", text: "Animals" },
              { id: "c", text: "Buildings" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem is about people.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Around the World",
        description: "Unit 9 – Story about travelling around the world.",
        htmlContent: `
          <h2>Around the World</h2>
          <p>This story takes readers on a journey around the world.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Travelling around the world" },
              { id: "b", text: "Staying at home" },
              { id: "c", text: "Going to school" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Around the World'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Malu Bhalu",
        description: "Unit 10 – Poem about a bear cub.",
        htmlContent: `
          <h2>Malu Bhalu</h2>
          <p>A poem about a playful bear cub named Malu Bhalu.</p>
        `,
        questions: [
          {
            text: "Who is Malu Bhalu?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A bear cub" },
              { id: "b", text: "A bird" },
              { id: "c", text: "A fish" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Malu Bhalu is a bear cub.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Who Will Be Ningthou?",
        description: "Unit 10 – Story about choosing a leader.",
        htmlContent: `
          <h2>Who Will Be Ningthou?</h2>
          <p>This story is about selecting a new king (Ningthou) in Manipur.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Choosing a king" },
              { id: "b", text: "Building a house" },
              { id: "c", text: "Flying a kite" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story is about choosing a Ningthou (king).",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Rimjhim (18 Chapters)
  // Source: Infinity Learn Class 5 Hindi page
  // ===========================================================
  {
    name: "Hindi",
    description: "Rimjhim – poems, stories, and grammar for Class 5.",
    chapters: [
      {
        title: "राख की रस्सी",
        description: "Chapter 1 – Story about a rope of ash.",
        htmlContent: `
          <h2>राख की रस्सी</h2>
          <p>यह कहानी एक चतुर व्यक्ति के बारे में है जो राख से रस्सी बनाने की चुनौती पूरी करता है।</p>
        `,
        questions: [
          {
            text: "रस्सी किस चीज़ से बनाई गई थी?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "राख" },
              { id: "b", text: "रेशम" },
              { id: "c", text: "कपास" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "पाठ का शीर्षक 'राख की रस्सी' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "फसलों के त्योहार",
        description: "Chapter 2 – Festivals of harvest.",
        htmlContent: `
          <h2>फसलों के त्योहार</h2>
          <p>यह पाठ विभिन्न फसल त्योहारों जैसे लोहड़ी, बैसाखी, पोंगल आदि के बारे में बताता है।</p>
        `,
        questions: [
          {
            text: "फसलों के त्योहार किससे जुड़े हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "फसल" },
              { id: "b", text: "बारिश" },
              { id: "c", text: "त्योहार" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "ये त्योहार फसल से जुड़े हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "खिलौनेवाला",
        description: "Chapter 3 – Poem about a toy seller.",
        htmlContent: `
          <h2>खिलौनेवाला</h2>
          <p>यह कविता खिलौने बेचने वाले की है जो बच्चों को खिलौने बेचता है।</p>
        `,
        questions: [
          {
            text: "खिलौनेवाला क्या बेचता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "खिलौने" },
              { id: "b", text: "मिठाई" },
              { id: "c", text: "किताबें" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "वह खिलौने बेचता है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "नन्हा फनकार",
        description: "Chapter 4 – Story about a young artist.",
        htmlContent: `
          <h2>नन्हा फनकार</h2>
          <p>यह कहानी एक छोटे कलाकार की है जो अपनी कला से सबका मन जीत लेता है।</p>
        `,
        questions: [
          {
            text: "पाठ किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एक नन्हे कलाकार" },
              { id: "b", text: "एक खिलाड़ी" },
              { id: "c", text: "एक शिक्षक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "पाठ 'नन्हा फनकार' एक कलाकार की कहानी है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "जहाँ चाह वहाँ राह",
        description: "Chapter 5 – Story about determination.",
        htmlContent: `
          <h2>जहाँ चाह वहाँ राह</h2>
          <p>यह कहानी दिखाती है कि अगर इच्छा शक्ति मजबूत हो तो रास्ता खुद बन जाता है।</p>
        `,
        questions: [
          {
            text: "कहानी का मुख्य संदेश क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "इच्छा शक्ति से रास्ता मिलता है" },
              { id: "b", text: "हार मान लेनी चाहिए" },
              { id: "c", text: "कुछ नहीं करना चाहिए" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक का अर्थ है जहाँ चाह है वहाँ रास्ता है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "चिट्ठी का सफर",
        description: "Chapter 6 – The journey of a letter.",
        htmlContent: `
          <h2>चिट्ठी का सफर</h2>
          <p>यह पाठ एक चिट्ठी के यात्रा के बारे में बताता है – कैसे वह एक स्थान से दूसरे स्थान तक पहुँचती है।</p>
        `,
        questions: [
          {
            text: "चिट्ठी कहाँ तक जाती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एक स्थान से दूसरे स्थान तक" },
              { id: "b", text: "कहीं नहीं" },
              { id: "c", text: "सिर्फ स्कूल तक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "चिट्ठी यात्रा करती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "डाकिए की कहानी, कंवरसिंह की जुबानी",
        description: "Chapter 7 – Story of a postman told by Kanwar Singh.",
        htmlContent: `
          <h2>डाकिए की कहानी, कंवरसिंह की जुबानी</h2>
          <p>यह पाठ एक डाकिए की कहानी है जो कंवरसिंह बता रहे हैं।</p>
        `,
        questions: [
          {
            text: "कहानी किसकी है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "डाकिए की" },
              { id: "b", text: "शिक्षक की" },
              { id: "c", text: "किसान की" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "यह डाकिए की कहानी है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "वे दिन भी क्या दिन थे",
        description: "Chapter 8 – Poem about old memories.",
        htmlContent: `
          <h2>वे दिन भी क्या दिन थे</h2>
          <p>यह कविता पुरानी यादों और बचपन के दिनों को याद करती है।</p>
        `,
        questions: [
          {
            text: "कविता किन दिनों की बात कर रही है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "पुराने दिनों की" },
              { id: "b", text: "आने वाले दिनों की" },
              { id: "c", text: "आज के दिनों की" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कविता पुरानी यादों के बारे में है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "एक माँ की बेबसी",
        description: "Chapter 9 – Story about a mother’s helplessness.",
        htmlContent: `
          <h2>एक माँ की बेबसी</h2>
          <p>यह कहानी एक माँ की मजबूरी और भावनाओं को दर्शाती है।</p>
        `,
        questions: [
          {
            text: "पाठ किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एक माँ की बेबसी" },
              { id: "b", text: "एक पिता की खुशी" },
              { id: "c", text: "एक बच्चे की शरारत" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'एक माँ की बेबसी' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "एक दिन की बादशाहत",
        description: "Chapter 10 – Story about a one-day kingdom.",
        htmlContent: `
          <h2>एक दिन की बादशाहत</h2>
          <p>यह कहानी एक दिन के राजा बनने के अनुभव के बारे में है।</p>
        `,
        questions: [
          {
            text: "बादशाहत कितने दिन की है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एक दिन" },
              { id: "b", text: "दो दिन" },
              { id: "c", text: "एक हफ्ते" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'एक दिन की बादशाहत' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "चावल की रोटियाँ",
        description: "Chapter 11 – Story about rice rotis.",
        htmlContent: `
          <h2>चावल की रोटियाँ</h2>
          <p>यह कहानी चावल से बनी रोटियों और उनसे जुड़ी घटनाओं के बारे में है।</p>
        `,
        questions: [
          {
            text: "रोटियाँ किस चीज़ की हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "चावल" },
              { id: "b", text: "गेहूँ" },
              { id: "c", text: "बाजरा" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "रोटियाँ चावल की हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "गुरु और चेला",
        description: "Chapter 12 – Story about a teacher and disciple.",
        htmlContent: `
          <h2>गुरु और चेला</h2>
          <p>यह कहानी गुरु-शिष्य के रिश्ते और सीख पर आधारित है।</p>
        `,
        questions: [
          {
            text: "पाठ किस रिश्ते के बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "गुरु और चेला" },
              { id: "b", text: "माँ और बच्चा" },
              { id: "c", text: "दो दोस्त" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'गुरु और चेला' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "स्वामी की दादी",
        description: "Chapter 13 – Story about Swami’s grandmother.",
        htmlContent: `
          <h2>स्वामी की दादी</h2>
          <p>यह कहानी स्वामी और उसकी दादी के बीच के प्यारे रिश्ते को दर्शाती है।</p>
        `,
        questions: [
          {
            text: "कहानी किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "स्वामी की दादी" },
              { id: "b", text: "स्वामी के दोस्त" },
              { id: "c", text: "स्वामी के शिक्षक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'स्वामी की दादी' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "बाघ आया उस रात",
        description: "Chapter 14 – Story about a tiger’s visit.",
        htmlContent: `
          <h2>बाघ आया उस रात</h2>
          <p>यह कहानी एक रात बाघ के आने की घटना पर आधारित है।</p>
        `,
        questions: [
          {
            text: "रात को कौन आया?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "बाघ" },
              { id: "b", text: "हाथी" },
              { id: "c", text: "शेर" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक में बाघ का उल्लेख है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "बिशन की दिलेरी",
        description: "Chapter 15 – Story about Bishan’s bravery.",
        htmlContent: `
          <h2>बिशन की दिलेरी</h2>
          <p>यह कहानी बिशन नामक व्यक्ति की बहादुरी की है।</p>
        `,
        questions: [
          {
            text: "बिशन कैसा था?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "बहादुर" },
              { id: "b", text: "डरपोक" },
              { id: "c", text: "आलसी" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "दिलेरी का अर्थ बहादुरी है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "पानी रे पानी",
        description: "Chapter 16 – Chapter about water.",
        htmlContent: `
          <h2>पानी रे पानी</h2>
          <p>यह पाठ पानी के महत्व और जल संरक्षण के बारे में बताता है।</p>
        `,
        questions: [
          {
            text: "पाठ किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "पानी" },
              { id: "b", text: "हवा" },
              { id: "c", text: "मिट्टी" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'पानी रे पानी' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "छोटी सी हमारी नदी",
        description: "Chapter 17 – About a small river.",
        htmlContent: `
          <h2>छोटी सी हमारी नदी</h2>
          <p>यह पाठ एक छोटी नदी और उसके आसपास के जीवन के बारे में है।</p>
        `,
        questions: [
          {
            text: "पाठ किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एक छोटी नदी" },
              { id: "b", text: "एक बड़ा पहाड़" },
              { id: "c", text: "एक जंगल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'छोटी सी हमारी नदी' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "चुनौती हिमालय की",
        description: "Chapter 18 – About the challenges of the Himalayas.",
        htmlContent: `
          <h2>चुनौती हिमालय की</h2>
          <p>यह पाठ हिमालय की चुनौतियों और वहाँ के जीवन के बारे में बताता है।</p>
        `,
        questions: [
          {
            text: "पाठ किस पर्वत के बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "हिमालय" },
              { id: "b", text: "अरावली" },
              { id: "c", text: "विंध्य" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक में हिमालय का उल्लेख है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Math-Magic (14 Chapters)
  // Source: Infinity Learn Class 5 Maths page
  // ===========================================================
  {
    name: "Mathematics",
    description: "Math-Magic – large numbers, shapes, fractions, decimals, measurement, and data.",
    chapters: [
      {
        title: "The Fish Tale",
        description: "Large numbers – reading, writing, and place value.",
        htmlContent: `
          <h2>The Fish Tale</h2>
          <p>This chapter introduces large numbers through the story of fish and fishing.</p>
          <ul>
            <li>Reading and writing numbers up to lakhs.</li>
            <li>Place value of digits.</li>
            <li>Comparing large numbers.</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Example</span>
            <p>48,562 is read as “forty-eight thousand five hundred sixty-two”.</p>
          </div>
        `,
        questions: [
          {
            text: "What is the place value of 7 in 72,356?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "7" },
              { id: "b", text: "700" },
              { id: "c", text: "70,000" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "7 is in the ten-thousands place, so its value is 70,000.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Shapes and Angles",
        description: "Angles – right, acute, obtuse.",
        htmlContent: `
          <h2>Shapes and Angles</h2>
          <p>An angle is formed when two lines meet at a point.</p>
          <ul>
            <li><strong>Right angle</strong> – exactly 90°.</li>
            <li><strong>Acute angle</strong> – less than 90°.</li>
            <li><strong>Obtuse angle</strong> – more than 90° but less than 180°.</li>
          </ul>
        `,
        questions: [
          {
            text: "What is the measure of a right angle?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "45°" },
              { id: "b", text: "90°" },
              { id: "c", text: "180°" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A right angle measures exactly 90°.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "How Many Squares?",
        description: "Area and perimeter through counting squares.",
        htmlContent: `
          <h2>How Many Squares?</h2>
          <p>We can find the area of shapes by counting the number of squares they cover.</p>
          <p><strong>Activity:</strong> Count the squares in a grid to find the area.</p>
        `,
        questions: [
          {
            text: "How do we measure area in this chapter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "By counting squares" },
              { id: "b", text: "By weighing" },
              { id: "c", text: "By measuring length only" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Area is found by counting the squares a shape covers.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Parts and Wholes",
        description: "Fractions – halves, quarters, and equal parts.",
        htmlContent: `
          <h2>Parts and Wholes</h2>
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
        title: "Does It Look the Same?",
        description: "Symmetry and reflections.",
        htmlContent: `
          <h2>Does It Look the Same?</h2>
          <p>Some shapes look the same after folding or mirroring – this is symmetry.</p>
          <p><strong>Example:</strong> A square has 4 lines of symmetry.</p>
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
        title: "Be My Multiple, I’ll Be Your Factor",
        description: "Multiples and factors.",
        htmlContent: `
          <h2>Be My Multiple, I’ll Be Your Factor</h2>
          <p>Multiples are numbers we get by multiplying. Factors divide a number exactly.</p>
          <p><strong>Example:</strong> Multiples of 3: 3, 6, 9, 12… Factors of 12: 1, 2, 3, 4, 6, 12.</p>
        `,
        questions: [
          {
            text: "Which of these is a multiple of 5?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "12" },
              { id: "b", text: "15" },
              { id: "c", text: "22" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "15 is 5 × 3, so it is a multiple of 5.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Can You See the Pattern?",
        description: "Patterns in numbers and shapes.",
        htmlContent: `
          <h2>Can You See the Pattern?</h2>
          <p>Patterns repeat in a sequence. We can find patterns in numbers, shapes, and colours.</p>
          <p><strong>Example:</strong> 2, 4, 6, 8… (even numbers).</p>
        `,
        questions: [
          {
            text: "What comes next in the pattern: 2, 4, 6, 8, ___?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "9" },
              { id: "b", text: "10" },
              { id: "c", text: "12" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The pattern adds 2 each time, so next is 10.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Mapping Your Way",
        description: "Maps, directions, and scale.",
        htmlContent: `
          <h2>Mapping Your Way</h2>
          <p>Maps help us find places and understand directions.</p>
          <ul>
            <li>North, South, East, West.</li>
            <li>Scale shows how distances on the map relate to real distances.</li>
          </ul>
        `,
        questions: [
          {
            text: "In which direction does the sun rise?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "West" },
              { id: "b", text: "East" },
              { id: "c", text: "North" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The sun rises in the east.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Boxes and Sketches",
        description: "3D shapes and their nets.",
        htmlContent: `
          <h2>Boxes and Sketches</h2>
          <p>We learn about 3D shapes and how they can be unfolded into 2D nets.</p>
          <p><strong>Example:</strong> A cube unfolds into 6 squares.</p>
        `,
        questions: [
          {
            text: "How many squares make the net of a cube?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "4" },
              { id: "b", text: "6" },
              { id: "c", text: "8" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A cube has 6 square faces.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Tenths and Hundredths",
        description: "Decimals and place value.",
        htmlContent: `
          <h2>Tenths and Hundredths</h2>
          <p>Decimals are used to represent fractions with denominators 10, 100, etc.</p>
          <p><strong>Example:</strong> 0.5 = 5/10; 0.25 = 25/100.</p>
        `,
        questions: [
          {
            text: "What is 0.5 as a fraction?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "1/2" },
              { id: "b", text: "1/4" },
              { id: "c", text: "3/4" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "0.5 equals 5/10, which simplifies to 1/2.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Area and Its Boundary",
        description: "Area and perimeter of shapes.",
        htmlContent: `
          <h2>Area and Its Boundary</h2>
          <p>Area is the space inside a shape; perimeter is the distance around it.</p>
          <p><strong>Example:</strong> Area of a rectangle = length × breadth.</p>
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
        title: "Smart Charts",
        description: "Data handling – tables, pictographs, bar graphs.",
        htmlContent: `
          <h2>Smart Charts</h2>
          <p>We collect data and represent it using tables, pictographs, and bar graphs.</p>
          <table>
            <tr><th>Fruit</th><th>Number of children</th></tr>
            <tr><td>Apple</td><td>10</td></tr>
            <tr><td>Banana</td><td>7</td></tr>
            <tr><td>Mango</td><td>8</td></tr>
          </table>
          <p>Which fruit is liked by the most children? Apple (10).</p>
        `,
        questions: [
          {
            text: "If 10 children like apples and 7 like bananas, which fruit is more popular?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Apples" },
              { id: "b", text: "Bananas" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "10 is greater than 7, so apples are more popular.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Ways to Multiply and Divide",
        description: "Multiplication and division strategies.",
        htmlContent: `
          <h2>Ways to Multiply and Divide</h2>
          <p>We learn different methods to multiply and divide larger numbers.</p>
          <p><strong>Example:</strong> 24 × 3 = 72; 72 ÷ 3 = 24.</p>
        `,
        questions: [
          {
            text: "What is 24 × 3?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "62" },
              { id: "b", text: "72" },
              { id: "c", text: "82" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "24 × 3 = 72.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "How Big? How Heavy?",
        description: "Measurement of weight and capacity.",
        htmlContent: `
          <h2>How Big? How Heavy?</h2>
          <p>We measure weight in grams (g) and kilograms (kg), and capacity in millilitres (ml) and litres (l).</p>
          <p><strong>Example:</strong> A bag of rice may weigh 5 kg; a bottle may hold 1 litre.</p>
        `,
        questions: [
          {
            text: "Which unit measures the weight of a bag of rice?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Litres" },
              { id: "b", text: "Kilograms" },
              { id: "c", text: "Centimetres" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Kilograms measure weight.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // EVS – Looking Around / Our Wondrous World (22 Chapters)
  // Source: Infinity Learn Class 5 EVS page
  // ===========================================================
  {
    name: "EVS",
    description: "Looking Around – senses, animals, food, water, travel, shelter, and environment.",
    chapters: [
      {
        title: "Super Senses",
        description: "Animal senses – smell, hearing, and unique abilities.",
        htmlContent: `
          <h2>Super Senses</h2>
          <p>Animals have special senses that help them survive.</p>
          <ul>
            <li>Dogs have a strong sense of smell.</li>
            <li>Bats use echolocation to find their way.</li>
            <li>Eagles have sharp eyesight.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which animal has a strong sense of smell?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Dog" },
              { id: "b", text: "Fish" },
              { id: "c", text: "Snake" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Dogs are known for their strong sense of smell.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Snake Charmer’s Story",
        description: "Snakes, snake charmers, and wildlife.",
        htmlContent: `
          <h2>A Snake Charmer’s Story</h2>
          <p>This chapter explores the life of snake charmers and the importance of snakes in nature.</p>
        `,
        questions: [
          {
            text: "What is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Snake charmers" },
              { id: "b", text: "Birds" },
              { id: "c", text: "Fish" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions a snake charmer.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "From Tasting to Digesting",
        description: "Taste buds and the digestive system.",
        htmlContent: `
          <h2>From Tasting to Digesting</h2>
          <p>We taste food with our tongue and digest it in our body.</p>
          <ul>
            <li>Taste buds detect sweet, sour, salty, and bitter.</li>
            <li>Digestion breaks food into nutrients.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which organ helps us taste food?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Nose" },
              { id: "b", text: "Tongue" },
              { id: "c", text: "Ears" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The tongue has taste buds.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Mangoes Round the Year",
        description: "Mango varieties and preservation.",
        htmlContent: `
          <h2>Mangoes Round the Year</h2>
          <p>Mangoes are seasonal fruits. They can be preserved as pickles, juices, and dried products.</p>
        `,
        questions: [
          {
            text: "How can mangoes be preserved?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "As pickles" },
              { id: "b", text: "As stones" },
              { id: "c", text: "As leaves" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Mangoes are often preserved as pickles.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Seeds and Seeds",
        description: "Seeds, germination, and plant growth.",
        htmlContent: `
          <h2>Seeds and Seeds</h2>
          <p>Seeds grow into new plants when they get water, air, and sunlight.</p>
        `,
        questions: [
          {
            text: "What do seeds need to grow?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Water, air, sunlight" },
              { id: "b", text: "Only soil" },
              { id: "c", text: "Only darkness" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Seeds need water, air, and sunlight to germinate.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Every Drop Counts",
        description: "Water conservation and management.",
        htmlContent: `
          <h2>Every Drop Counts</h2>
          <p>Water is precious. We must save every drop.</p>
          <ul>
            <li>Turn off taps.</li>
            <li>Harvest rainwater.</li>
          </ul>
        `,
        questions: [
          {
            text: "Why should we save water?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Because it is precious" },
              { id: "b", text: "Because it is useless" },
              { id: "c", text: "Because it is dirty" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Water is a precious resource.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Experiments with Water",
        description: "Properties of water – floating, dissolving, etc.",
        htmlContent: `
          <h2>Experiments with Water</h2>
          <p>Water has many properties: things float or sink, and some substances dissolve in it.</p>
        `,
        questions: [
          {
            text: "What happens to salt when mixed with water?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "It dissolves" },
              { id: "b", text: "It floats" },
              { id: "c", text: "It sinks" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Salt dissolves in water.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Treat for Mosquitoes",
        description: "Mosquitoes and disease prevention.",
        htmlContent: `
          <h2>A Treat for Mosquitoes</h2>
          <p>Mosquitoes breed in stagnant water and can spread diseases like malaria and dengue.</p>
        `,
        questions: [
          {
            text: "Where do mosquitoes breed?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Stagnant water" },
              { id: "b", text: "Dry sand" },
              { id: "c", text: "Trees" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Mosquitoes breed in stagnant water.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Up You Go!",
        description: "Mountaineering and adventure.",
        htmlContent: `
          <h2>Up You Go!</h2>
          <p>This chapter describes the challenges and excitement of climbing mountains.</p>
        `,
        questions: [
          {
            text: "What activity does the chapter describe?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Mountaineering" },
              { id: "b", text: "Swimming" },
              { id: "c", text: "Cycling" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title suggests climbing up.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Walls Tell Stories",
        description: "Historical walls, forts, and heritage.",
        htmlContent: `
          <h2>Walls Tell Stories</h2>
          <p>Old walls and forts tell us about history and heritage.</p>
        `,
        questions: [
          {
            text: "What do old walls tell us?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Stories of the past" },
              { id: "b", text: "Weather forecasts" },
              { id: "c", text: "Maths problems" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Walls can reveal historical stories.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Sunita in Space",
        description: "Life in space and astronaut Sunita Williams.",
        htmlContent: `
          <h2>Sunita in Space</h2>
          <p>This chapter discusses astronaut Sunita Williams’ experiences in space.</p>
        `,
        questions: [
          {
            text: "Who is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sunita Williams" },
              { id: "b", text: "Kalpana Chawla" },
              { id: "c", text: "Rakesh Sharma" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions Sunita.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "What if it Finishes?",
        description: "Fuel and energy conservation.",
        htmlContent: `
          <h2>What if it Finishes?</h2>
          <p>We must use fuels wisely as they are limited.</p>
        `,
        questions: [
          {
            text: "Why should we save fuel?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "It is limited" },
              { id: "b", text: "It is unlimited" },
              { id: "c", text: "It is useless" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Fuels are limited resources.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Shelter so High!",
        description: "Houses in different regions.",
        htmlContent: `
          <h2>A Shelter so High!</h2>
          <p>People build different types of houses depending on the region and climate.</p>
        `,
        questions: [
          {
            text: "Why do houses differ in different regions?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Due to climate and materials" },
              { id: "b", text: "Due to fashion" },
              { id: "c", text: "Due to cost only" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Climate and available materials influence house design.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "When the Earth Shook!",
        description: "Earthquakes and safety.",
        htmlContent: `
          <h2>When the Earth Shook!</h2>
          <p>This chapter teaches about earthquakes and what to do during one.</p>
        `,
        questions: [
          {
            text: "What natural disaster is discussed?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Earthquake" },
              { id: "b", text: "Flood" },
              { id: "c", text: "Cyclone" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title refers to the earth shaking.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Blow Hot, Blow Cold",
        description: "Air, wind, and temperature.",
        htmlContent: `
          <h2>Blow Hot, Blow Cold</h2>
          <p>Air can be hot or cold, and it moves as wind.</p>
        `,
        questions: [
          {
            text: "What moves as wind?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Air" },
              { id: "b", text: "Water" },
              { id: "c", text: "Soil" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Wind is moving air.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Who will do this Work?",
        description: "Dignity of labour and community workers.",
        htmlContent: `
          <h2>Who will do this Work?</h2>
          <p>All work is important, and we should respect every worker.</p>
        `,
        questions: [
          {
            text: "What does the chapter teach?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Respect for all work" },
              { id: "b", text: "Only some work is important" },
              { id: "c", text: "Work is not needed" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The chapter emphasises the dignity of labour.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Across the Wall",
        description: "Gender equality and breaking stereotypes.",
        htmlContent: `
          <h2>Across the Wall</h2>
          <p>This chapter talks about gender equality and how both boys and girls can do any work.</p>
        `,
        questions: [
          {
            text: "What does the chapter promote?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Gender equality" },
              { id: "b", text: "Inequality" },
              { id: "c", text: "Only boys can work" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The chapter promotes equality across genders.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "No Place for Us",
        description: "Displacement and homelessness.",
        htmlContent: `
          <h2>No Place for Us</h2>
          <p>This chapter discusses the challenges faced by people who lose their homes.</p>
        `,
        questions: [
          {
            text: "What problem does the chapter discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Homelessness" },
              { id: "b", text: "Wealth" },
              { id: "c", text: "Education" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title suggests a lack of place to live.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Seed Tells a Farmer’s Story",
        description: "Seeds, farming, and farmers’ lives.",
        htmlContent: `
          <h2>A Seed Tells a Farmer’s Story</h2>
          <p>This chapter connects seeds, farming, and the life of farmers.</p>
        `,
        questions: [
          {
            text: "What is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A farmer’s story" },
              { id: "b", text: "A city story" },
              { id: "c", text: "A space story" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions a farmer.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Whose Forests?",
        description: "Forests, wildlife, and conservation.",
        htmlContent: `
          <h2>Whose Forests?</h2>
          <p>Forests are home to many animals and plants. We must protect them.</p>
        `,
        questions: [
          {
            text: "Why are forests important?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "They are homes for wildlife" },
              { id: "b", text: "They are useless" },
              { id: "c", text: "They cause pollution" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Forests support wildlife.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Like Father, Like Daughter",
        description: "Inheritance and family traits.",
        htmlContent: `
          <h2>Like Father, Like Daughter</h2>
          <p>Children inherit many traits from their parents.</p>
        `,
        questions: [
          {
            text: "What does the chapter discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Inheritance" },
              { id: "b", text: "Travel" },
              { id: "c", text: "Food" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title suggests similarities between parent and child.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "On the Move Again",
        description: "Migration and movement of people.",
        htmlContent: `
          <h2>On the Move Again</h2>
          <p>People move from one place to another for various reasons.</p>
        `,
        questions: [
          {
            text: "What does the chapter discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Migration" },
              { id: "b", text: "Staying in one place" },
              { id: "c", text: "Building houses" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title suggests movement.",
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
async function seedClass5() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 5 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 5 (never deletes anything)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-5" },
    {
      organizationId: org._id,
      name: "Class 5",
      slug: "class-5",
      description:
        "Preparatory stage – English (Marigold), Mathematics (Math-Magic), Hindi (Rimjhim), EVS (Looking Around), and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 5,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 5 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 5 (if the student exists)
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
  for (const subSpec of CLASS5_CURRICULUM) {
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
        order: CLASS5_CURRICULUM.indexOf(subSpec) + 1,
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
            title: `Class 5 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 5 ${subSpec.name} — ${chSpec.title} Quiz`,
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
      text: "How many colours are there in the Indian flag?",
      options: [
        { id: "a", text: "Two" },
        { id: "b", text: "Three" },
        { id: "c", text: "Four" },
      ],
      correctAnswers: ["b"],
      explanation: "The Indian flag has three colours: saffron, white, and green.",
    },
    {
      text: "Which festival is called the festival of colours?",
      options: [
        { id: "a", text: "Diwali" },
        { id: "b", text: "Holi" },
        { id: "c", text: "Eid" },
      ],
      correctAnswers: ["b"],
      explanation: "Holi is the festival of colours.",
    },
    {
      text: "Which is the largest land animal?",
      options: [
        { id: "a", text: "Elephant" },
        { id: "b", text: "Lion" },
        { id: "c", text: "Giraffe" },
      ],
      correctAnswers: ["a"],
      explanation: "The elephant is the largest land animal.",
    },
    {
      text: "What do we call a person who flies an aeroplane?",
      options: [
        { id: "a", text: "Driver" },
        { id: "b", text: "Pilot" },
        { id: "c", text: "Captain" },
      ],
      correctAnswers: ["b"],
      explanation: "A person who flies an aeroplane is called a pilot.",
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
      title: "Class 5 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 5 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 5.",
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

  console.log("✅ Class 5 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass5().catch((err) => {
  console.error("Class 5 seed failed:", err);
  process.exit(1);
});