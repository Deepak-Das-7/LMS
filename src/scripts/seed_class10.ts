// seed/class10_seed.ts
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

// ============================================================================
// SECTION 1 — ORGANIZATION & ADMIN
// ============================================================================

async function seedOrganizationAndAdmin() {
  const org = await Organization.findOneAndUpdate(
    { slug: "ncert-class-10" },
    {
      name: "NCERT Class 10",
      slug: "ncert-class-10",
      description: "Complete NCERT curriculum for Class 10 (2026-27).",
      status: ENTITY_STATUS.ACTIVE,
    },
    { upsert: true, new: true }
  );

  const admin = await User.findOneAndUpdate(
    { email: "admin@class10.ncrt" },
    {
      name: "Class 10 Admin",
      email: "admin@class10.ncrt",
      password: "hashed_password_here",
      role: ROLES.ADMIN,
      organizationId: org._id,
      status: ENTITY_STATUS.ACTIVE,
    },
    { upsert: true, new: true }
  );

  return { org, admin };
}

// ============================================================================
// SECTION 2 — CLASS 10
// ============================================================================

async function seedClass10(orgId: mongoose.Types.ObjectId) {
  const cls = await ClassModel.findOneAndUpdate(
    { slug: "class-10" },
    {
      name: "Class 10",
      slug: "class-10",
      description: "NCERT Class 10 – All Subjects",
      organizationId: orgId,
      status: ENTITY_STATUS.ACTIVE,
    },
    { upsert: true, new: true }
  );
  return cls;
}

// ============================================================================
// SECTION 3 — SUBJECTS, CHAPTERS & TOPICS (NCERT CLASS 10)
// ============================================================================

async function seedSubjects(orgId: mongoose.Types.ObjectId, classId: mongoose.Types.ObjectId) {
  const subjectsData = [
    // ------------------------------------------------------------------------
    // MATHEMATICS (14 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Mathematics",
      code: "MATH10",
      description: "NCERT Mathematics Textbook for Class X",
      chapters: [
        {
          name: "Real Numbers",
          topics: [
            "Euclid’s Division Lemma",
            "Fundamental Theorem of Arithmetic",
            "HCF and LCM",
            "Irrational Numbers",
            "Decimal Expansions",
          ],
        },
        {
          name: "Polynomials",
          topics: [
            "Zeroes of a Polynomial",
            "Relationship between Zeroes and Coefficients",
            "Division Algorithm for Polynomials",
          ],
        },
        {
          name: "Pair of Linear Equations in Two Variables",
          topics: [
            "Graphical Method",
            "Substitution Method",
            "Elimination Method",
            "Cross-Multiplication Method",
            "Equations Reducible to Linear Form",
          ],
        },
        {
          name: "Quadratic Equations",
          topics: [
            "Standard Form",
            "Solution by Factorisation",
            "Solution by Completing the Square",
            "Quadratic Formula",
            "Nature of Roots (Discriminant)",
          ],
        },
        {
          name: "Arithmetic Progressions",
          topics: [
            "nth Term of an AP",
            "Sum of First n Terms",
            "Applications of AP",
          ],
        },
        {
          name: "Triangles",
          topics: [
            "Similarity Criteria (AA, SSS, SAS)",
            "Basic Proportionality Theorem (Thales Theorem)",
            "Areas of Similar Triangles",
            "Pythagoras Theorem",
          ],
        },
        {
          name: "Coordinate Geometry",
          topics: [
            "Distance Formula",
            "Section Formula",
            "Area of a Triangle",
          ],
        },
        {
          name: "Introduction to Trigonometry",
          topics: [
            "Trigonometric Ratios",
            "Values for 0°, 30°, 45°, 60°, 90°",
            "Trigonometric Identities",
          ],
        },
        {
          name: "Some Applications of Trigonometry",
          topics: [
            "Heights and Distances",
            "Angle of Elevation",
            "Angle of Depression",
          ],
        },
        {
          name: "Circles",
          topics: [
            "Tangent to a Circle",
            "Number of Tangents from a Point",
            "Properties of Tangents",
          ],
        },
        {
          name: "Areas Related to Circles",
          topics: [
            "Area of a Sector",
            "Area of a Segment",
            "Length of an Arc",
          ],
        },
        {
          name: "Surface Areas and Volumes",
          topics: [
            "Combination of Solids",
            "Surface Area of Combined Solids",
            "Volume of Combined Solids",
            "Frustum of a Cone",
          ],
        },
        {
          name: "Statistics",
          topics: [
            "Mean of Grouped Data",
            "Mode of Grouped Data",
            "Median of Grouped Data",
            "Graphical Representation (Ogive)",
          ],
        },
        {
          name: "Probability",
          topics: [
            "Theoretical Probability",
            "Complementary Events",
            "Simple Problems on Probability",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // SCIENCE (13 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Science",
      code: "SCI10",
      description: "NCERT Science Textbook for Class X",
      chapters: [
        {
          name: "Chemical Reactions and Equations",
          topics: [
            "Chemical Equations",
            "Balancing Chemical Equations",
            "Combination Reactions",
            "Decomposition Reactions",
            "Displacement Reactions",
            "Double Displacement Reactions",
            "Oxidation and Reduction",
            "Corrosion and Rancidity",
          ],
        },
        {
          name: "Acids, Bases and Salts",
          topics: [
            "Properties of Acids and Bases",
            "pH Scale",
            "Importance of pH in Daily Life",
            "Preparation and Uses of Common Salts",
            "Chlor-Alkali Process",
            "Plaster of Paris",
            "Bleaching Powder",
          ],
        },
        {
          name: "Metals and Non-metals",
          topics: [
            "Physical Properties",
            "Chemical Properties",
            "Reactivity Series",
            "Extraction of Metals",
            "Corrosion",
            "Alloys",
          ],
        },
        {
          name: "Carbon and its Compounds",
          topics: [
            "Covalent Bonding in Carbon",
            "Allotropes of Carbon",
            "Homologous Series",
            "Functional Groups",
            "Nomenclature",
            "Chemical Properties of Carbon Compounds",
            "Ethanol and Ethanoic Acid",
            "Soaps and Detergents",
          ],
        },
        {
          name: "Life Processes",
          topics: [
            "Nutrition (Autotrophic and Heterotrophic)",
            "Respiration (Aerobic and Anaerobic)",
            "Transportation in Plants and Humans",
            "Excretion",
          ],
        },
        {
          name: "Control and Coordination",
          topics: [
            "Nervous System",
            "Reflex Action",
            "Human Brain",
            "Hormones in Animals",
            "Plant Hormones",
            "Movements in Plants",
          ],
        },
        {
          name: "How do Organisms Reproduce?",
          topics: [
            "Asexual Reproduction",
            "Sexual Reproduction in Flowering Plants",
            "Human Reproductive System",
            "Reproductive Health",
          ],
        },
        {
          name: "Heredity",
          topics: [
            "Mendel’s Laws",
            "Monohybrid and Dihybrid Cross",
            "Sex Determination",
            "Variations and Evolution",
          ],
        },
        {
          name: "Light – Reflection and Refraction",
          topics: [
            "Laws of Reflection",
            "Spherical Mirrors",
            "Mirror Formula",
            "Refraction of Light",
            "Laws of Refraction",
            "Lens Formula",
            "Power of a Lens",
          ],
        },
        {
          name: "The Human Eye and the Colourful World",
          topics: [
            "Structure of the Human Eye",
            "Defects of Vision",
            "Dispersion of Light",
            "Atmospheric Refraction",
            "Scattering of Light",
          ],
        },
        {
          name: "Electricity",
          topics: [
            "Electric Current and Circuit",
            "Ohm’s Law",
            "Resistance and Resistivity",
            "Series and Parallel Combinations",
            "Heating Effect of Electric Current",
            "Electric Power",
          ],
        },
        {
          name: "Magnetic Effects of Electric Current",
          topics: [
            "Magnetic Field and Field Lines",
            "Magnetic Field due to Current-Carrying Conductor",
            "Force on a Current-Carrying Conductor",
            "Electric Motor",
            "Electromagnetic Induction",
            "Electric Generator",
          ],
        },
        {
          name: "Sources of Energy",
          topics: [
            "Conventional Sources of Energy",
            "Non-Conventional Sources of Energy",
            "Environmental Consequences",
            "Renewable vs Non-Renewable",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // SOCIAL SCIENCE — HISTORY (5 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Social Science – History",
      code: "SST-HIS10",
      description: "India and the Contemporary World – II",
      chapters: [
        {
          name: "The Rise of Nationalism in Europe",
          topics: [
            "French Revolution and Nationalism",
            "Liberalism",
            "Unification of Germany",
            "Unification of Italy",
            "Balkan Nationalism",
          ],
        },
        {
          name: "Nationalism in India",
          topics: [
            "Non-Cooperation Movement",
            "Civil Disobedience Movement",
            "Quit India Movement",
            "Role of Gandhi",
            "Salt March",
          ],
        },
        {
          name: "The Making of a Global World",
          topics: [
            "Silk Routes",
            "Columbian Exchange",
            "Industrial Revolution and Global Trade",
            "Bretton Woods",
          ],
        },
        {
          name: "The Age of Industrialisation",
          topics: [
            "Proto-Industrialisation",
            "Factory System",
            "Industrialisation in India",
            "Textile Industry",
          ],
        },
        {
          name: "Print Culture and the Modern World",
          topics: [
            "Print Revolution",
            "Print in Europe",
            "Print in India",
            "Censorship",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // SOCIAL SCIENCE — GEOGRAPHY (7 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Social Science – Geography",
      code: "SST-GEO10",
      description: "Contemporary India – II",
      chapters: [
        {
          name: "Resources and Development",
          topics: [
            "Classification of Resources",
            "Resource Planning",
            "Soil Types and Conservation",
          ],
        },
        {
          name: "Forest and Wildlife Resources",
          topics: [
            "Biodiversity",
            "Deforestation",
            "Conservation Efforts",
            "Project Tiger",
          ],
        },
        {
          name: "Water Resources",
          topics: [
            "Water Scarcity",
            "Rainwater Harvesting",
            "Dams and Multipurpose Projects",
          ],
        },
        {
          name: "Agriculture",
          topics: [
            "Types of Farming",
            "Major Crops",
            "Cropping Patterns",
            "Green Revolution",
          ],
        },
        {
          name: "Minerals and Energy Resources",
          topics: [
            "Types of Minerals",
            "Distribution of Minerals",
            "Conventional and Non-Conventional Energy",
          ],
        },
        {
          name: "Manufacturing Industries",
          topics: [
            "Types of Industries",
            "Location Factors",
            "Industrial Pollution",
          ],
        },
        {
          name: "Lifelines of National Economy",
          topics: [
            "Transport",
            "Communication",
            "International Trade",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // SOCIAL SCIENCE — POLITICAL SCIENCE (5 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Social Science – Political Science",
      code: "SST-POL10",
      description: "Democratic Politics – II",
      chapters: [
        {
          name: "Power Sharing",
          topics: [
            "Belgium and Sri Lanka",
            "Forms of Power Sharing",
            "Why Power Sharing is Desirable",
          ],
        },
        {
          name: "Federalism",
          topics: [
            "Features of Federalism",
            "Coming Together and Holding Together Federations",
            "Decentralisation in India",
          ],
        },
        {
          name: "Democracy and Diversity",
          topics: [
            "Social Divisions",
            "Politics of Social Divisions",
            "Accommodation in Democracy",
          ],
        },
        {
          name: "Political Parties",
          topics: [
            "Functions of Political Parties",
            "Party Systems",
            "Challenges to Political Parties",
            "Party Reforms",
          ],
        },
        {
          name: "Outcomes of Democracy",
          topics: [
            "Accountable and Responsive Government",
            "Economic Growth and Development",
            "Reduction of Inequality",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // SOCIAL SCIENCE — ECONOMICS (5 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Social Science – Economics",
      code: "SST-ECO10",
      description: "Understanding Economic Development",
      chapters: [
        {
          name: "Development",
          topics: [
            "Per Capita Income",
            "Human Development Index",
            "Sustainability",
          ],
        },
        {
          name: "Sectors of the Indian Economy",
          topics: [
            "Primary, Secondary, Tertiary Sectors",
            "Organised and Unorganised Sectors",
            "Public and Private Sectors",
          ],
        },
        {
          name: "Money and Credit",
          topics: [
            "Money as a Medium of Exchange",
            "Formal and Informal Credit",
            "Self-Help Groups",
          ],
        },
        {
          name: "Globalisation and the Indian Economy",
          topics: [
            "Multinational Corporations",
            "Foreign Trade",
            "Liberalisation",
            "Fair Globalisation",
          ],
        },
        {
          name: "Consumer Rights",
          topics: [
            "Consumer Protection Act",
            "Consumer Courts",
            "Right to Information",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // ENGLISH — FIRST FLIGHT (Prose & Poetry)
    // ------------------------------------------------------------------------
    {
      name: "English – First Flight",
      code: "ENG-FF10",
      description: "Main Course Book (Prose & Poetry)",
      chapters: [
        {
          name: "A Letter to God",
          topics: ["Faith", "Irony", "Human Compassion"],
        },
        {
          name: "Nelson Mandela: Long Walk to Freedom",
          topics: ["Apartheid", "Freedom", "Resilience"],
        },
        {
          name: "Two Stories about Flying",
          topics: ["Courage", "Trust", "Overcoming Fear"],
        },
        {
          name: "From the Diary of Anne Frank",
          topics: ["Loneliness", "Hope", "War"],
        },
        {
          name: "Glimpses of India",
          topics: ["Cultural Diversity", "Travel", "Tradition"],
        },
        {
          name: "Mijbil the Otter",
          topics: ["Human-Animal Bond", "Responsibility"],
        },
        {
          name: "Madam Rides the Bus",
          topics: ["Curiosity", "Independence", "Empathy"],
        },
        {
          name: "The Sermon at Benares",
          topics: ["Grief", "Wisdom", "Acceptance"],
        },
        {
          name: "The Proposal",
          topics: ["Marriage", "Social Satire", "Humour"],
        },
        {
          name: "Dust of Snow",
          topics: ["Mood Change", "Nature", "Symbolism"],
        },
        {
          name: "Fire and Ice",
          topics: ["Desire", "Hatred", "Destruction"],
        },
        {
          name: "A Tiger in the Zoo",
          topics: ["Captivity", "Freedom", "Contrast"],
        },
        {
          name: "How to Tell Wild Animals",
          topics: ["Humour", "Wildlife", "Rhyme"],
        },
        {
          name: "The Ball Poem",
          topics: ["Loss", "Responsibility", "Maturity"],
        },
        {
          name: "Amanda!",
          topics: ["Freedom", "Parenting", "Identity"],
        },
        {
          name: "The Trees",
          topics: ["Nature", "Freedom", "Symbolism"],
        },
        {
          name: "Fog",
          topics: ["Nature", "Metaphor", "Observation"],
        },
        {
          name: "The Tale of Custard the Dragon",
          topics: ["Courage", "Humour", "Irony"],
        },
        {
          name: "For Anne Gregory",
          topics: ["Beauty", "Inner Qualities", "Love"],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // ENGLISH — FOOTPRINTS WITHOUT FEET (Supplementary)
    // ------------------------------------------------------------------------
    {
      name: "English – Footprints Without Feet",
      code: "ENG-FWF10",
      description: "Supplementary Reader",
      chapters: [
        {
          name: "A Triumph of Surgery",
          topics: ["Over-Indulgence", "Discipline", "Pet Care"],
        },
        {
          name: "The Thief’s Story",
          topics: ["Trust", "Redemption", "Honesty"],
        },
        {
          name: "The Midnight Visitor",
          topics: ["Intelligence", "Suspense", "Detection"],
        },
        {
          name: "A Question of Trust",
          topics: ["Deception", "Trust", "Cleverness"],
        },
        {
          name: "Footprints Without Feet",
          topics: ["Science", "Invisibility", "Misuse of Power"],
        },
        {
          name: "The Making of a Scientist",
          topics: ["Curiosity", "Hard Work", "Scientific Temper"],
        },
        {
          name: "The Necklace",
          topics: ["Vanity", "Honesty", "Consequences"],
        },
        {
          name: "Bholi",
          topics: ["Education", "Self-Respect", "Social Change"],
        },
        {
          name: "The Book That Saved the Earth",
          topics: ["Humour", "Misunderstanding", "Value of Books"],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // HINDI — KSHITIJ (Part 2)
    // ------------------------------------------------------------------------
    {
      name: "Hindi – Kshitij (Part 2)",
      code: "HIN-KSH10",
      description: "Hindi Course A – Main Textbook",
      chapters: [
        { name: "सूरदास", topics: ["भक्ति", "वात्सल्य", "ब्रजभाषा"] },
        { name: "तुलसीदास", topics: ["रामभक्ति", "नीति", "अवधी"] },
        { name: "जयशंकर प्रसाद", topics: ["छायावाद", "आत्मकथ्य", "दुख"] },
        { name: "सूर्यकांत त्रिपाठी ‘निराला’", topics: ["छायावाद", "प्रकृति", "विद्रोह"] },
        { name: "नागार्जुन", topics: ["प्रकृति", "जनजीवन", "आशावाद"] },
        { name: "मंगलेश डबराल", topics: ["सामाजिक यथार्थ", "संवेदना"] },
        { name: "स्वयं प्रकाश", topics: ["व्यंग्य", "राजनीति"] },
        { name: "रामवृक्ष बेनीपुरी", topics: ["बालगोबिन भगत", "ग्रामीण जीवन"] },
        { name: "यशपाल", topics: ["लखनवी अंदाज़", "व्यंग्य"] },
        { name: "सर्वेश्वर दयाल सक्सेना", topics: ["नौबतखाने में इबादत", "संगीत"] },
        { name: "लीलाधर मंडलोई", topics: ["संस्कृति", "लोकजीवन"] },
        { name: "प्रह्लाद अग्रवाल", topics: ["प्रेम", "प्रकृति"] },
        { name: "निदा फ़ाज़ली", topics: ["इबादत", "मानवता"] },
        { name: "रवीन्द्र केलेकर", topics: ["व्यंग्य", "समाज"] },
        { name: "सदानंद देशमुख", topics: ["संस्मरण", "साहित्य"] },
      ],
    },

    // ------------------------------------------------------------------------
    // HINDI — KRITIKA (Part 2)
    // ------------------------------------------------------------------------
    {
      name: "Hindi – Kritika (Part 2)",
      code: "HIN-KRI10",
      description: "Hindi Course A – Supplementary Reader",
      chapters: [
        { name: "माता का आँचल", topics: ["मातृत्व", "स्नेह", "ग्रामीण जीवन"] },
        { name: "साना-साना हाथ जोड़ि", topics: ["प्रकृति", "पर्यावरण"] },
        { name: "मैं क्यों लिखता हूँ?", topics: ["लेखन", "प्रेरणा"] },
      ],
    },

    // ------------------------------------------------------------------------
    // HINDI — SPARSH (Part 2) [Course B]
    // ------------------------------------------------------------------------
    {
      name: "Hindi – Sparsh (Part 2)",
      code: "HIN-SPA10",
      description: "Hindi Course B – Main Textbook",
      chapters: [
        { name: "कबीर – साखी", topics: ["नीति", "भक्ति", "समरसता"] },
        { name: "मीरा – पद", topics: ["कृष्ण भक्ति", "विरह"] },
        { name: "सुमित्रानंदन पंत – पर्वत प्रदेश में पावस", topics: ["प्रकृति", "वर्षा"] },
        { name: "वीरेन डंगवाल – तोप", topics: ["युद्ध", "विनाश"] },
        { name: "कैफ़ी आज़मी – कर चले हम फ़िदा", topics: ["देशभक्ति", "बलिदान"] },
        { name: "बड़े भाई साहब", topics: ["पारिवारिक मूल्य", "अनुशासन"] },
        { name: "डायरी का एक पन्ना", topics: ["स्वतंत्रता संग्राम", "साहस"] },
        { name: "तताँरा-वामीरो कथा", topics: ["प्रेम", "बलिदान"] },
        { name: "तीसरी कसम के शिल्पकार शैलेन्द्र", topics: ["सिनेमा", "कला"] },
        { name: "अब कहाँ दूसरे के दुख से दुखी होने वाले", topics: ["संवेदना", "मानवता"] },
        { name: "पतझर में टूटी पत्तियाँ", topics: ["प्रकृति", "जीवन"] },
      ],
    },

    // ------------------------------------------------------------------------
    // SANSKRIT — SHEMUSHI (Part 2)
    // ------------------------------------------------------------------------
    {
      name: "Sanskrit – Shemushi",
      code: "SAN-SHE10",
      description: "Sanskrit Textbook for Class X",
      chapters: [
        { name: "शुचिपर्यावरणम्", topics: ["पर्यावरण", "शुद्धता", "वृक्षारोपण"] },
        { name: "बुद्धिर्बलवती सदा", topics: ["बुद्धि", "बल", "विजय"] },
        { name: "व्यायामः सर्वदा पथ्यः", topics: ["व्यायाम", "स्वास्थ्य"] },
        { name: "शिशुलालनम्", topics: ["वात्सल्य", "मातृत्व"] },
        { name: "जननी तुल्यवत्सला", topics: ["मातृप्रेम", "समानता"] },
        { name: "सुभाषितानि", topics: ["नीति", "जीवन शिक्षा"] },
        { name: "सौहार्दं प्रकृतेः शोभा", topics: ["प्रकृति", "सौंदर्य"] },
        { name: "विचित्रः साक्षी", topics: ["सत्य", "न्याय"] },
        { name: "सूक्तयः", topics: ["सूक्ति", "प्रेरणा"] },
        { name: "भूकंपविभीषिका", topics: ["भूकंप", "आपदा प्रबंधन"] },
        { name: "प्राणेभ्योऽपि प्रियः सुहृद्", topics: ["मित्रता", "निष्ठा"] },
      ],
    },

    // ------------------------------------------------------------------------
    // URDU
    // ------------------------------------------------------------------------
    {
      name: "Urdu",
      code: "URD10",
      description: "NCERT Urdu Textbook for Class X",
      chapters: [
        {
          name: "نوائے اردو (Nawa-e-Urdu)",
          topics: ["اردو ادب", "نظم", "غزل", "نثر"],
        },
        {
          name: "گلزار اردو (Gulzar-e-Urdu)",
          topics: ["افسانہ", "ڈراما", "مضمون"],
        },
        {
          name: "سب رنگ اردو (Sab Rang Urdu)",
          topics: ["شاعری", "کہانی", "ثقافت"],
        },
        {
          name: "ہماری اردو کی کتاب (Hamari Urdu Ki Kitab)",
          topics: ["زبان", "قواعد", "ادب"],
        },
        {
          name: "اردو قواعد (Urdu Qawaid)",
          topics: ["صرف", "نحو", "املاء"],
        },
      ],
    },
  ];

  const subjects: { subject: ISubject; chapters: IChapter[] }[] = [];

  for (const s of subjectsData) {
    const subject = await Subject.findOneAndUpdate(
      { code: s.code },
      {
        name: s.name,
        code: s.code,
        description: s.description,
        organizationId: orgId,
        classId: classId,
        status: ENTITY_STATUS.ACTIVE,
      },
      { upsert: true, new: true }
    );

    const chapters: IChapter[] = [];
    for (let i = 0; i < s.chapters.length; i++) {
      const ch = await Chapter.findOneAndUpdate(
        { subjectId: subject._id, name: s.chapters[i].name },
        {
          name: s.chapters[i].name,
          slug: slugify(s.chapters[i].name),
          order: i + 1,
          topics: s.chapters[i].topics,
          subjectId: subject._id,
          classId: classId,
          organizationId: orgId,
          status: ENTITY_STATUS.ACTIVE,
        },
        { upsert: true, new: true }
      );
      chapters.push(ch);
    }
    subjects.push({ subject, chapters });
  }

  return subjects;
}

// ============================================================================
// SECTION 4 — ENROLLMENTS (Sample Student)
// ============================================================================

async function seedEnrollments(
  orgId: mongoose.Types.ObjectId,
  classId: mongoose.Types.ObjectId,
  subjects: { subject: ISubject }[]
) {
  const student = await User.findOneAndUpdate(
    { email: "student10@example.com" },
    {
      name: "Class 10 Student",
      email: "student10@example.com",
      password: "hashed_password_here",
      role: ROLES.STUDENT,
      organizationId: orgId,
      status: ENTITY_STATUS.ACTIVE,
    },
    { upsert: true, new: true }
  );

  for (const { subject } of subjects) {
    await Enrollment.findOneAndUpdate(
      { userId: student._id, subjectId: subject._id },
      {
        userId: student._id,
        subjectId: subject._id,
        classId: classId,
        organizationId: orgId,
        status: ENROLLMENT_STATUS.ACTIVE,
        enrolledAt: new Date(),
      },
      { upsert: true, new: true }
    );
  }
  return student;
}

// ============================================================================
// SECTION 5 — NOTES (Topic-wise summaries & concept notes for every chapter)
// ============================================================================

async function seedNotes(
  orgId: mongoose.Types.ObjectId,
  subjects: { subject: ISubject; chapters: IChapter[] }[]
) {
  const noteSamples = [
    // ================================================================
    // MATHEMATICS — one note per chapter
    // ================================================================
    {
      subjectCode: "MATH10",
      chapterIndex: 0,
      title: "Real Numbers – Euclid’s Division Lemma & Fundamental Theorem",
      content:
        "Euclid’s Division Lemma: For any two positive integers a and b, there exist unique integers q and r such that a = bq + r, 0 ≤ r < b. The Fundamental Theorem of Arithmetic states that every composite number can be expressed as a product of primes uniquely, apart from the order of factors. HCF × LCM = product of the two numbers.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 1,
      title: "Polynomials – Relationship between Zeroes and Coefficients",
      content:
        "For quadratic ax² + bx + c: sum of zeroes = –b/a, product = c/a. For cubic ax³ + bx² + cx + d: sum = –b/a, sum of product of zeroes taken two at a time = c/a, product = –d/a. The division algorithm for polynomials: Dividend = Divisor × Quotient + Remainder.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 2,
      title: "Pair of Linear Equations – Methods of Solution",
      content:
        "Graphical method: intersection of lines gives unique solution; parallel lines → no solution; coincident lines → infinitely many solutions. Algebraic methods: substitution, elimination, cross-multiplication. A pair of linear equations is consistent if it has at least one solution.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 3,
      title: "Quadratic Equations – Discriminant and Nature of Roots",
      content:
        "For ax² + bx + c = 0 (a ≠ 0), discriminant D = b² – 4ac. If D > 0, two distinct real roots; D = 0, two equal real roots; D < 0, no real roots. Roots are given by x = [–b ± √D] / 2a.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 4,
      title: "Arithmetic Progressions – nth Term and Sum",
      content:
        "nth term: an = a + (n – 1)d. Sum of first n terms: Sn = n/2 [2a + (n – 1)d]. If the last term l is known, Sn = n/2 (a + l).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 5,
      title: "Triangles – Similarity and Pythagoras Theorem",
      content:
        "Basic Proportionality Theorem (Thales): If a line is drawn parallel to one side of a triangle intersecting the other two sides, it divides them in the same ratio. Similarity criteria: AA, SSS, SAS. Pythagoras theorem: In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 6,
      title: "Coordinate Geometry – Distance and Section Formula",
      content:
        "Distance between (x₁, y₁) and (x₂, y₂): √[(x₂–x₁)² + (y₂–y₁)²]. Section formula: Point dividing the line segment joining (x₁, y₁) and (x₂, y₂) in ratio m:n is [(mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)]. Midpoint: [(x₁+x₂)/2, (y₁+y₂)/2].",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 7,
      title: "Trigonometry – Ratios and Identities",
      content:
        "sin A = opposite/hypotenuse, cos A = adjacent/hypotenuse, tan A = opposite/adjacent. Key identities: sin²A + cos²A = 1, 1 + tan²A = sec²A, 1 + cot²A = cosec²A. Values for 0°, 30°, 45°, 60°, 90° must be memorised.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 8,
      title: "Applications of Trigonometry – Heights and Distances",
      content:
        "Angle of elevation: angle between the line of sight and the horizontal when the object is above the horizontal level. Angle of depression: angle between the line of sight and the horizontal when the object is below the horizontal level. Problems are solved using trigonometric ratios in right triangles.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 9,
      title: "Circles – Tangents and Their Properties",
      content:
        "A tangent to a circle is a line that intersects the circle at exactly one point. The tangent at any point of a circle is perpendicular to the radius through the point of contact. The lengths of tangents drawn from an external point to a circle are equal.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 10,
      title: "Areas Related to Circles – Sector and Segment",
      content:
        "Area of a sector of angle θ: (θ/360) × πr². Length of an arc: (θ/360) × 2πr. Area of a segment = Area of sector – Area of triangle formed by the two radii and the chord.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 11,
      title: "Surface Areas and Volumes – Combination of Solids",
      content:
        "When two solids are combined, the total surface area is the sum of the curved/lateral surface areas of the individual solids, minus the areas of the overlapping faces. Volume is the sum of the volumes of the individual solids. Frustum of a cone: volume = (1/3)πh(r₁² + r₂² + r₁r₂), curved surface area = πl(r₁ + r₂).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 12,
      title: "Statistics – Mean, Median, Mode of Grouped Data",
      content:
        "Mean (direct method): Σfᵢxᵢ / Σfᵢ. Median: l + [(n/2 – cf)/f] × h. Mode: l + [(f₁ – f₀)/(2f₁ – f₀ – f₂)] × h. Ogive curves can be used to find the median graphically.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 13,
      title: "Probability – Theoretical Approach",
      content:
        "Probability of an event E: P(E) = number of favourable outcomes / total number of outcomes. P(E) + P(not E) = 1. The probability of an impossible event is 0, and of a sure event is 1.",
      type: NOTE_TYPES.FORMULA,
    },

    // ================================================================
    // SCIENCE — one note per chapter
    // ================================================================
    {
      subjectCode: "SCI10",
      chapterIndex: 0,
      title: "Chemical Reactions and Equations – Types and Balancing",
      content:
        "A balanced chemical equation obeys the law of conservation of mass. Types: combination, decomposition, displacement, double displacement, oxidation-reduction. Corrosion (e.g., rusting of iron) and rancidity (oxidation of fats/oils) are common everyday phenomena.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 1,
      title: "Acids, Bases and Salts – pH and Common Salts",
      content:
        "pH < 7 acidic, pH = 7 neutral, pH > 7 basic. Living organisms are pH-sensitive. Common salts: NaCl (chlor-alkali process), bleaching powder (CaOCl₂), baking soda (NaHCO₃), washing soda (Na₂CO₃·10H₂O), plaster of Paris (CaSO₄·½H₂O).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 2,
      title: "Metals and Non-metals – Reactivity Series and Extraction",
      content:
        "Metals are lustrous, malleable, ductile, and good conductors. Reactivity series arranges metals in order of decreasing reactivity. Extraction of metals depends on their position in the reactivity series (e.g., highly reactive metals by electrolysis, moderately reactive by reduction, less reactive by heating alone).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 3,
      title: "Carbon and its Compounds – Covalent Bonding and Functional Groups",
      content:
        "Carbon forms covalent bonds by sharing four electrons. Allotropes: diamond, graphite, fullerene. Functional groups: alcohol (–OH), aldehyde (–CHO), ketone (–CO–), carboxylic acid (–COOH), halo- (–X). Ethanol and ethanoic acid are important carbon compounds. Soaps are sodium/potassium salts of fatty acids; detergents are synthetic surfactants.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 4,
      title: "Life Processes – Nutrition, Respiration, Transport, Excretion",
      content:
        "Nutrition: autotrophic (photosynthesis) and heterotrophic (holozoic, saprophytic, parasitic). Respiration: aerobic (with oxygen, more energy) and anaerobic (without oxygen, less energy; e.g., fermentation). Transportation: xylem (water) and phloem (food) in plants; blood and lymph in humans. Excretion: removal of nitrogenous wastes (urea in humans).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 5,
      title: "Control and Coordination – Nervous System and Hormones",
      content:
        "Neuron is the structural and functional unit of the nervous system. Reflex action is a quick, involuntary response coordinated by the spinal cord. Human brain: cerebrum (thinking), cerebellum (balance), medulla (involuntary actions). Endocrine glands secrete hormones (e.g., thyroid → thyroxine, pancreas → insulin, adrenal → adrenaline). Plant hormones: auxin, gibberellin, cytokinin, abscisic acid.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 6,
      title: "Reproduction – Asexual and Sexual",
      content:
        "Asexual reproduction: fission, budding, fragmentation, regeneration, vegetative propagation, spore formation. Sexual reproduction in flowering plants: pollination → fertilisation → fruit and seed formation. Human reproductive system: male (testes, sperm) and female (ovaries, egg). Reproductive health: awareness, contraception, prevention of STDs.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 7,
      title: "Heredity – Mendel’s Laws and Sex Determination",
      content:
        "Mendel’s laws: dominance, segregation, independent assortment. Monohybrid cross F₂ phenotypic ratio 3:1; dihybrid cross F₂ ratio 9:3:3:1. Sex determination in humans: XX female, XY male; the father determines the sex of the child. Variations are the raw material for evolution.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 8,
      title: "Light – Reflection and Refraction",
      content:
        "Laws of reflection: angle of incidence = angle of reflection; incident ray, reflected ray, and normal lie in the same plane. Mirror formula: 1/v + 1/u = 1/f. Magnification m = –v/u. Refraction: bending of light when it passes from one medium to another. Snell’s law: sin i / sin r = constant. Lens formula: 1/v – 1/u = 1/f. Power of a lens P = 1/f (in metres).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 9,
      title: "Human Eye – Defects and Dispersion",
      content:
        "Parts of the eye: cornea, iris, pupil, lens, retina, optic nerve. Defects: myopia (near-sightedness, corrected by concave lens), hypermetropia (far-sightedness, corrected by convex lens), presbyopia (age-related), astigmatism. Dispersion: splitting of white light into seven colours by a prism. Atmospheric refraction causes twinkling of stars and advanced sunrise/delayed sunset. Scattering of light causes the blue colour of the sky and the reddish hue at sunrise/sunset.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 10,
      title: "Electricity – Ohm’s Law and Circuits",
      content:
        "Ohm’s law: V = IR (temperature constant). Resistance R = ρl/A. Series: R = R₁ + R₂ + R₃; Parallel: 1/R = 1/R₁ + 1/R₂ + 1/R₃. Heating effect: H = I²Rt. Electric power: P = VI = I²R = V²/R. Energy consumed = P × t (in kWh).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 11,
      title: "Magnetic Effects – Motor and Generator",
      content:
        "Magnetic field lines emerge from the north pole and merge at the south pole. Right-hand thumb rule gives the direction of the magnetic field around a current-carrying conductor. Force on a current-carrying conductor in a magnetic field: Fleming’s left-hand rule. Electric motor converts electrical energy to mechanical energy. Electromagnetic induction: changing magnetic field induces an EMF (Faraday’s law). Electric generator converts mechanical energy to electrical energy.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 12,
      title: "Sources of Energy – Conventional and Non-Conventional",
      content:
        "Conventional sources: fossil fuels (coal, petroleum, natural gas) and nuclear fuels. Non-conventional sources: solar, wind, hydro, biomass, geothermal, tidal, wave. Fossil fuels are non-renewable and polluting. Renewable sources are sustainable and eco-friendly. Energy conservation and efficiency are crucial for sustainable development.",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // SOCIAL SCIENCE — HISTORY
    // ================================================================
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 0,
      title: "Rise of Nationalism in Europe – Key Concepts",
      content:
        "Nationalism emerged with the French Revolution. Liberalism emphasised individual freedom and equality before law. The unification of Germany (1871) under Prussia and Italy (1861) under Victor Emmanuel II are classic examples of nationalist consolidation. Balkan nationalism became a flashpoint before World War I.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 1,
      title: "Nationalism in India – Gandhi’s Movements",
      content:
        "Non-Cooperation Movement (1920–22): boycott of British institutions, swadeshi, Hindu-Muslim unity; withdrawn after Chauri Chaura. Civil Disobedience Movement (1930): Dandi March, violation of salt law. Quit India Movement (1942): demand for immediate independence. Gandhi’s leadership transformed the freedom struggle into a mass movement.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 2,
      title: "Making of a Global World – Trade and Exchange",
      content:
        "Silk routes connected Asia and Europe. The Columbian Exchange transferred plants, animals, and diseases between the Old and New Worlds. The Industrial Revolution accelerated global trade. The Bretton Woods institutions (IMF, World Bank) were established to manage the post-war global economy.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 3,
      title: "Age of Industrialisation – Proto-industrialisation to Factories",
      content:
        "Proto-industrialisation: production for international markets before factories. The factory system concentrated production in mills. In India, the textile industry declined under British rule but later revived with Indian entrepreneurs. Industrialisation brought social changes and urbanisation.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 4,
      title: "Print Culture – From Manuscript to Print",
      content:
        "The printing press (Gutenberg) revolutionised the spread of ideas. Print culture contributed to the Reformation, the Enlightenment, and the French Revolution. In India, print played a key role in the nationalist movement and social reform. Censorship was imposed by colonial authorities.",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // SOCIAL SCIENCE — GEOGRAPHY
    // ================================================================
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 0,
      title: "Resources and Development – Classification and Planning",
      content:
        "Resources are classified by origin (biotic/abiotic), exhaustibility (renewable/non-renewable), ownership (individual/community/national/international), and development (potential/developed/stock/reserve). Resource planning involves identification, inventory, and judicious use. Soil types: alluvial, black (regur), red, laterite, arid, forest. Soil conservation methods: contour ploughing, terracing, strip cropping.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 1,
      title: "Forest and Wildlife – Biodiversity and Conservation",
      content:
        "India is rich in biodiversity. Deforestation causes habitat loss, soil erosion, and climate change. Conservation efforts: Project Tiger, Project Elephant, wildlife sanctuaries, national parks, biosphere reserves. Community participation (e.g., Joint Forest Management) is essential.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 2,
      title: "Water Resources – Scarcity and Harvesting",
      content:
        "Water scarcity arises from over-exploitation, pollution, and unequal access. Dams are multipurpose (irrigation, hydel power, flood control) but cause displacement and ecological damage. Rainwater harvesting (rooftop, khadins, johads, bawris) recharges groundwater and conserves water.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 3,
      title: "Agriculture – Types of Farming and Crops",
      content:
        "Farming types: primitive subsistence, intensive subsistence, commercial, plantation. Major crops: rice (kharif), wheat (rabi), cotton, jute, sugarcane, tea, coffee. Cropping patterns: monocropping, mixed cropping, intercropping. The Green Revolution increased food grain production through HYV seeds, fertilisers, and irrigation.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 4,
      title: "Minerals and Energy – Distribution and Conservation",
      content:
        "Minerals: metallic (ferrous and non-ferrous) and non-metallic. Distribution: iron ore in Odisha, Jharkhand; coal in Jharkhand, West Bengal; bauxite in Odisha. Conventional energy: coal, petroleum, natural gas. Non-conventional: solar, wind, tidal, geothermal, biogas. Conservation: reduce, reuse, recycle; use of renewables.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 5,
      title: "Manufacturing Industries – Location and Pollution",
      content:
        "Industries are located near raw materials, markets, power, transport, and labour. Agro-based industries: cotton, jute, sugar, textile. Mineral-based: iron and steel, cement, aluminium. Industrial pollution: air, water, land, noise; control measures include treatment plants, scrubbers, and cleaner technologies.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 6,
      title: "Lifelines of National Economy – Transport and Trade",
      content:
        "Transport: roads (Golden Quadrilateral, National Highways), railways (largest employer), waterways, airways, pipelines. Communication: postal, telecom, mass media. International trade: balance of trade, exports, imports. Tourism as a foreign exchange earner.",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // SOCIAL SCIENCE — POLITICAL SCIENCE
    // ================================================================
    {
      subjectCode: "SST-POL10",
      chapterIndex: 0,
      title: "Power Sharing – Belgium and Sri Lanka",
      content:
        "Belgium adopted a complex power-sharing arrangement among linguistic communities. Sri Lanka’s majoritarian system led to civil conflict. Power sharing is desirable because it reduces conflict, ensures stability, and upholds democratic values. Forms: horizontal (organs of government), vertical (levels of government), among social groups, and among political parties/pressure groups.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-POL10",
      chapterIndex: 1,
      title: "Federalism – Features and Indian Model",
      content:
        "Federalism divides power between a central authority and constituent units. Features: written constitution, division of powers, independent judiciary, bicameral legislature. India is a quasi-federal state with features of both federalism and unitary government. Decentralisation: Panchayati Raj and municipalities (73rd and 74th Amendments).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-POL10",
      chapterIndex: 2,
      title: "Democracy and Diversity – Social Divisions",
      content:
        "Social divisions exist in all societies. Democracy accommodates diversity by allowing peaceful expression of differences, ensuring representation, and promoting dialogue. The politics of social divisions can be positive if handled through democratic means.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-POL10",
      chapterIndex: 3,
      title: "Political Parties – Functions and Reforms",
      content:
        "Functions: contest elections, formulate policies, form governments, provide opposition, shape public opinion, link citizens to government. Party systems: one-party, two-party, multi-party. Challenges: lack of internal democracy, dynastic succession, money and muscle power, lack of meaningful choice. Reforms: anti-defection law, transparency, internal elections.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-POL10",
      chapterIndex: 4,
      title: "Outcomes of Democracy – Accountability and Development",
      content:
        "Democracy ensures accountable and responsive government. It promotes economic growth and development, though with variations. It helps reduce inequality and poverty. Democracy is better than other forms because it is legitimate, accountable, and promotes dignity and freedom.",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // SOCIAL SCIENCE — ECONOMICS
    // ================================================================
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 0,
      title: "Development – Indicators and Sustainability",
      content:
        "Per capita income is the average income but ignores distribution and non-monetary aspects. Human Development Index (HDI) combines income, education, and health. Sustainability requires balancing economic growth with environmental protection. Development goals vary among individuals and nations.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 1,
      title: "Sectors of Indian Economy – Primary, Secondary, Tertiary",
      content:
        "Primary sector: agriculture, mining. Secondary: manufacturing, construction. Tertiary: services (banking, transport, education). Organised sector: formal, regulated; unorganised sector: informal, insecure. Public sector: government-owned; private sector: privately owned. The tertiary sector has become the largest contributor to GDP in India.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 2,
      title: "Money and Credit – Formal and Informal Sources",
      content:
        "Money acts as a medium of exchange, store of value, and measure of value. Formal sources of credit: banks, cooperatives (regulated by RBI, lower interest). Informal sources: moneylenders, traders, relatives (unregulated, high interest). Self-Help Groups (SHGs) provide microfinance and empower women. Financial inclusion aims to expand formal credit access.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 3,
      title: "Globalisation – MNCs and Liberalisation",
      content:
        "Globalisation is the integration of economies through trade, investment, and technology. Multinational Corporations (MNCs) set up production across countries. Liberalisation removed trade barriers. Positive impacts: greater choice, technology transfer, employment. Negative impacts: unequal benefits, exploitation of labour, environmental concerns. Fair globalisation requires equitable rules and protection for vulnerable groups.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 4,
      title: "Consumer Rights – Protection and Redressal",
      content:
        "Consumers have rights: right to safety, information, choice, be heard, seek redressal, and consumer education. Consumer Protection Act provides for consumer courts (District, State, National). Right to Information (RTI) empowers citizens. Standardisation marks: ISI, AGMARK, Hallmark. Exploitation of consumers: adulteration, false claims, underweighing.",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // ENGLISH — FIRST FLIGHT
    // ================================================================
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 0,
      title: "A Letter to God – Theme and Irony",
      content:
        "The story explores faith, innocence, and irony. Lencho’s unwavering belief in God contrasts with the kindness of the post office employees. The story questions blind faith and highlights human compassion.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 1,
      title: "Nelson Mandela – Long Walk to Freedom",
      content:
        "Mandela recounts the struggle against apartheid and the triumph of democracy. The chapter celebrates courage, resilience, and the collective effort that ended racial segregation in South Africa. Key themes: freedom, equality, forgiveness.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 2,
      title: "Two Stories about Flying – Courage and Trust",
      content:
        "‘His First Flight’ by Liam O’Flaherty: a young seagull overcomes fear of flying. ‘Black Aeroplane’ by Frederick Forsyth: a pilot trusts a mysterious helper in a storm. Themes: courage, trust, and the triumph of the human spirit.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 3,
      title: "From the Diary of Anne Frank – Loneliness and Hope",
      content:
        "Anne Frank’s diary entries reveal her loneliness, her need for expression, and her hope for the future. The chapter highlights the impact of war on children and the resilience of the human spirit.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 4,
      title: "Glimpses of India – Cultural Diversity",
      content:
        "‘A Baker from Goa’ by Lucio Rodrigues: the traditional baker and his importance in Goan society. ‘Coorg’ by Lokesh Abrol: the beauty and martial traditions of Coorg. ‘Tea from Assam’ by Arup Kumar Datta: the tea plantations and the legend of Bodhidharma. Themes: cultural heritage, travel, and tradition.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 5,
      title: "Mijbil the Otter – Human-Animal Bond",
      content:
        "Gavin Maxwell’s account of his pet otter Mijbil. The story explores the bond between humans and animals, responsibility, and the challenges of keeping a wild animal as a pet.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 6,
      title: "Madam Rides the Bus – Curiosity and Empathy",
      content:
        "Valli, a young girl, fulfils her dream of riding a bus. The story explores curiosity, independence, and empathy, as Valli encounters the reality of death.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 7,
      title: "The Sermon at Benares – Grief and Wisdom",
      content:
        "Gautama Buddha’s sermon at Benares teaches that grief is universal and that wisdom lies in understanding the impermanence of life. Kisa Gotami’s story illustrates the lesson.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 8,
      title: "The Proposal – Social Satire",
      content:
        "Anton Chekhov’s play satirises marriage as a social and economic arrangement. The characters’ arguments over trivial matters highlight the absurdity of their concerns. Themes: marriage, social status, humour.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 9,
      title: "Dust of Snow – Symbolism",
      content:
        "Robert Frost’s poem describes how a simple natural moment (a crow shaking snow from a hemlock tree) changes the poet’s mood, saving a part of the day from regret. Symbolism: crow (sorrow), hemlock (poison), snow (change).",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 10,
      title: "Fire and Ice – Desire and Hatred",
      content:
        "Frost’s poem explores two destructive forces: desire (fire) and hatred (ice). The poem suggests that both can destroy the world. Themes: destruction, human emotions, symbolism.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 11,
      title: "A Tiger in the Zoo – Captivity vs Freedom",
      content:
        "Leslie Norris contrasts the captive tiger in a zoo with its natural habitat. The poem highlights the cruelty of captivity and the importance of freedom.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 12,
      title: "How to Tell Wild Animals – Humour",
      content:
        "Carolyn Wells’ humorous poem describes how to identify wild animals. The poem uses exaggeration and rhyme to create a light-hearted tone.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 13,
      title: "The Ball Poem – Loss and Maturity",
      content:
        "John Berryman’s poem describes a boy who loses his ball. The poem explores loss, responsibility, and the process of growing up.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 14,
      title: "Amanda! – Freedom and Parenting",
      content:
        "Robin Klein’s poem depicts a child who longs for freedom from constant nagging. Themes: childhood, freedom, parenting.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 15,
      title: "The Trees – Nature and Freedom",
      content:
        "Adrienne Rich’s poem describes trees moving out of a house into the forest. The poem can be read as an allegory of freedom and the natural world.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 16,
      title: "Fog – Metaphor",
      content:
        "Carl Sandburg’s poem compares fog to a cat. The poem uses imagery and metaphor to describe the movement of fog.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 17,
      title: "The Tale of Custard the Dragon – Courage and Irony",
      content:
        "Ogden Nash’s humorous poem describes a dragon who is initially afraid but later proves brave. Themes: courage, appearance vs reality, humour.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 18,
      title: "For Anne Gregory – Beauty and Inner Qualities",
      content:
        "W.B. Yeats’ poem explores the difference between external beauty and inner qualities. Themes: love, beauty, and the nature of attraction.",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // ENGLISH — FOOTPRINTS WITHOUT FEET
    // ================================================================
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 0,
      title: "A Triumph of Surgery – Over-Indulgence",
      content:
        "Mrs Pumphrey overfeeds her dog Tricki, leading to illness. The vet’s disciplined care restores Tricki’s health. The story satirises over-attachment and the importance of discipline in pet care.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 1,
      title: "The Thief’s Story – Trust and Redemption",
      content:
        "Hari Singh, a young thief, is trusted by Anil. Despite stealing Anil’s money, Hari returns it because of Anil’s kindness. Themes: trust, honesty, redemption.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 2,
      title: "The Midnight Visitor – Intelligence and Suspense",
      content:
        "Ausable, a secret agent, outwits the intruder Max through his intelligence and presence of mind. The story is a suspenseful detective narrative.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 3,
      title: "A Question of Trust – Deception",
      content:
        "Horace Danby, a thief, is tricked by a woman who pretends to be the owner of the house. The story explores deception, trust, and cleverness.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 4,
      title: "Footprints Without Feet – Invisibility",
      content:
        "Griffin, a scientist, discovers a drug that makes him invisible. He misuses his power, leading to his downfall. Themes: science, misuse of power, consequences.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 5,
      title: "The Making of a Scientist – Curiosity and Hard Work",
      content:
        "Richard Ebright’s journey from a curious child to a scientist. The story highlights the importance of curiosity, hard work, and supportive mentors.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 6,
      title: "The Necklace – Vanity and Consequences",
      content:
        "Matilda borrows a necklace to appear wealthy, loses it, and spends years repaying the debt, only to discover the necklace was fake. Themes: vanity, honesty, consequences.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 7,
      title: "Bholi – Education and Self-Respect",
      content:
        "Bholi, a neglected child, gains confidence through education and refuses to marry an old man. The story highlights the transformative power of education and self-respect.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 8,
      title: "The Book That Saved the Earth – Humour",
      content:
        "A humorous play about Martians who misinterpret a book of nursery rhymes. The story celebrates the value of books and the power of misunderstanding.",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // HINDI — KSHITIJ
    // ================================================================
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 0,
      title: "सूरदास – भक्ति और वात्सल्य",
      content:
        "सूरदास की रचनाओं में कृष्ण के प्रति अनन्य भक्ति, वात्सल्य भाव और भाषा की सरलता प्रमुख है। उन्होंने ब्रजभाषा में गोपियों के विरह और कृष्ण की बाल-लीलाओं का मार्मिक वर्णन किया है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 1,
      title: "तुलसीदास – रामभक्ति और नीति",
      content:
        "तुलसीदास की कविताओं में राम के प्रति भक्ति और सामाजिक नीति का समावेश है। उनकी भाषा अवधी है और शैली सरल तथा प्रभावशाली है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 2,
      title: "जयशंकर प्रसाद – आत्मकथ्य (छायावाद)",
      content:
        "‘आत्मकथ्य’ में कवि अपने जीवन के दुख को साझा नहीं करना चाहता। यह छायावादी कविता है जिसमें व्यक्तिवाद, प्रकृति-प्रेम और रहस्यवाद के तत्व मिलते हैं।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 3,
      title: "निराला – प्रकृति और विद्रोह",
      content:
        "निराला की कविताओं में प्रकृति के सौंदर्य और सामाजिक विद्रोह का चित्रण है। उनकी शैली मुक्त छंद और प्रयोगधर्मी है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 4,
      title: "नागार्जुन – जनजीवन और आशावाद",
      content:
        "नागार्जुन की कविताओं में जनजीवन, प्रकृति और आशावाद का समन्वय है। वे जनवादी चेतना के कवि हैं।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 8,
      title: "यशपाल – लखनवी अंदाज़ (व्यंग्य)",
      content:
        "यह कहानी सामाजिक दिखावे और ऊपरी तौर-तरीकों पर व्यंग्य करती है। लेखक ने सच्ची संवेदनशीलता और सरलता का महत्व बताया है।",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // HINDI — SPARSH
    // ================================================================
    {
      subjectCode: "HIN-SPA10",
      chapterIndex: 0,
      title: "कबीर – साखी (नीति और भक्ति)",
      content:
        "कबीर की साखियाँ नीति, भक्ति और सामाजिक समरसता का संदेश देती हैं। उन्होंने आडंबर, मूर्ति-पूजा और जाति-भेद का विरोध किया। भाषा सधुक्कड़ी है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-SPA10",
      chapterIndex: 5,
      title: "बड़े भाई साहब – पारिवारिक मूल्य",
      content:
        "बड़े भाई साहब अनुशासनप्रिय, परिश्रमी और जिम्मेदार हैं। वे छोटे भाई को पढ़ाई के लिए प्रेरित करते हैं। कहानी पारिवारिक मूल्यों और कर्तव्यनिष्ठा का प्रतीक है।",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // SANSKRIT — SHEMUSHI
    // ================================================================
    {
      subjectCode: "SAN-SHE10",
      chapterIndex: 0,
      title: "शुचिपर्यावरणम् – पर्यावरण संरक्षण",
      content:
        "यह पाठ पर्यावरण की शुद्धता और वृक्षारोपण के महत्व पर केंद्रित है। इसमें बताया गया है कि प्रकृति की रक्षा करना मानव का कर्तव्य है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "SAN-SHE10",
      chapterIndex: 1,
      title: "बुद्धिर्बलवती सदा – बुद्धि की श्रेष्ठता",
      content:
        "यह पाठ बताता है कि बुद्धि बल से श्रेष्ठ है। बुद्धिमान व्यक्ति कठिन परिस्थितियों से भी सफलतापूर्वक निकल आता है।",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // URDU
    // ================================================================
    {
      subjectCode: "URD10",
      chapterIndex: 0,
      title: "نوائے اردو – اردو زبان کی اہمیت",
      content:
        "اس کتاب میں اردو زبان کی خوبصورتی، ادب اور ثقافت کو اجاگر کیا گیا ہے۔ مختلف اصنافِ ادب جیسے نظم، غزل اور نثر شامل ہیں۔",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "URD10",
      chapterIndex: 1,
      title: "گلزار اردو – اصنافِ ادب",
      content:
        "گلزار اردو میں نظم، غزل، افسانہ، ڈراما اور مضمون جیسی اصناف شامل ہیں، جو اردو ادب کی روایت اور تخلیقی صلاحیت کو اجاگر کرتی ہیں۔",
      type: NOTE_TYPES.SUMMARY,
    },
  ];

  for (const sample of noteSamples) {
    const entry = subjects.find((s) => s.subject.code === sample.subjectCode);
    if (!entry) continue;
    const chapter = entry.chapters[sample.chapterIndex];
    if (!chapter) continue;

    await Note.findOneAndUpdate(
      { title: sample.title, chapterId: chapter._id },
      {
        title: sample.title,
        content: sample.content,
        type: sample.type,
        chapterId: chapter._id,
        subjectId: entry.subject._id,
        organizationId: orgId,
        status: ENTITY_STATUS.ACTIVE,
      },
      { upsert: true, new: true }
    );
  }
}

// ============================================================================
// SECTION 6 — QUESTIONS (MCQ, Short Answer, Long Answer, Case-Based)
// ============================================================================

async function seedQuestions(
  orgId: mongoose.Types.ObjectId,
  subjects: { subject: ISubject; chapters: IChapter[] }[]
) {
  const questionSamples = [
    // ================================================================
    // MATHEMATICS — 3 questions per chapter (42 questions)
    // ================================================================
    // Chapter 1 — Real Numbers
    {
      subjectCode: "MATH10",
      chapterIndex: 0,
      text: "The HCF of 96 and 404 is:",
      type: QUESTION_TYPES.MCQ,
      options: ["2", "4", "8", "12"],
      correctAnswer: "4",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 0,
      text: "Prove that √3 is irrational.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Assume √3 is rational, so √3 = p/q where p, q are coprime integers and q ≠ 0. Then 3q² = p², so p² is divisible by 3, hence p is divisible by 3. Let p = 3k. Then 3q² = 9k², so q² = 3k², meaning q is also divisible by 3. This contradicts the assumption that p and q are coprime. Therefore, √3 is irrational.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 0,
      text: "Find the LCM and HCF of 336 and 54 and verify that LCM × HCF = product of the two numbers.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "HCF = 6, LCM = 3024. 6 × 3024 = 18144, and 336 × 54 = 18144.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 2 — Polynomials
    {
      subjectCode: "MATH10",
      chapterIndex: 1,
      text: "If α and β are the zeroes of the polynomial 2x² + 5x + k, and α² + β² + αβ = 21/4, find the value of k.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "α + β = –5/2, αβ = k/2. α² + β² + αβ = (α + β)² – αβ = 25/4 – k/2 = 21/4. Solving, k = 2.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 1,
      text: "The zeroes of the polynomial x² – 7x + 12 are:",
      type: QUESTION_TYPES.MCQ,
      options: ["3 and 4", "–3 and –4", "2 and 6", "–2 and –6"],
      correctAnswer: "3 and 4",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 1,
      text: "Find a quadratic polynomial whose sum and product of zeroes are 3 and –10 respectively.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "x² – 3x – 10.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 3 — Pair of Linear Equations
    {
      subjectCode: "MATH10",
      chapterIndex: 2,
      text: "Five years ago, Nuri was thrice as old as Sonu. Ten years later, Nuri will be twice as old as Sonu. Find their present ages.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer: "Let Nuri’s age = x, Sonu’s age = y. x – 5 = 3(y – 5); x + 10 = 2(y + 10). Solving, x = 50, y = 20.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 2,
      text: "The pair of equations x + 2y = 5 and 3x + 6y = 15 has:",
      type: QUESTION_TYPES.MCQ,
      options: ["Unique solution", "No solution", "Infinitely many solutions", "Exactly two solutions"],
      correctAnswer: "Infinitely many solutions",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 2,
      text: "Solve: 2x + 3y = 11 and 2x – 4y = –24.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "x = –2, y = 5.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 4 — Quadratic Equations
    {
      subjectCode: "MATH10",
      chapterIndex: 3,
      text: "Find the roots of the quadratic equation 2x² – 7x + 3 = 0.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "x = 3 and x = 1/2.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 3,
      text: "The discriminant of the quadratic equation 3x² – 2x + 1/3 = 0 is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0", "1", "–1", "2"],
      correctAnswer: "0",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 3,
      text: "Find the value of k for which the quadratic equation 2x² + kx + 3 = 0 has two equal roots.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer: "For equal roots, D = 0 → k² – 24 = 0 → k = ±2√6.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 5 — Arithmetic Progressions
    {
      subjectCode: "MATH10",
      chapterIndex: 4,
      text: "Find the 20th term of the AP: 3, 7, 11, 15, …",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "a = 3, d = 4. a₂₀ = 3 + 19 × 4 = 79.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 4,
      text: "The sum of the first 15 terms of the AP 7, 11, 15, … is:",
      type: QUESTION_TYPES.MCQ,
      options: ["525", "555", "575", "595"],
      correctAnswer: "525",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 4,
      text: "How many two-digit numbers are divisible by 3?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer: "AP: 12, 15, …, 99. a = 12, d = 3, l = 99. n = (99 – 12)/3 + 1 = 30.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 6 — Triangles
    {
      subjectCode: "MATH10",
      chapterIndex: 5,
      text: "In ΔABC, DE || BC. If AD = 3 cm, DB = 5 cm, and AE = 4.5 cm, find EC.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "By Basic Proportionality Theorem, AD/DB = AE/EC → 3/5 = 4.5/EC → EC = 7.5 cm.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 5,
      text: "Two triangles are similar if their corresponding angles are equal.",
      type: QUESTION_TYPES.MCQ,
      options: ["True", "False", "Cannot be determined", "Only for right triangles"],
      correctAnswer: "True",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 5,
      text: "Prove that the ratio of areas of two similar triangles is equal to the ratio of the squares of their corresponding sides.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Let ΔABC ~ ΔPQR. Area(ΔABC)/Area(ΔPQR) = (AB/PQ)² = (BC/QR)² = (CA/RP)². Proof using corresponding altitudes and base ratios.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 7 — Coordinate Geometry
    {
      subjectCode: "MATH10",
      chapterIndex: 6,
      text: "Find the distance between the points (2, 3) and (4, 1).",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "√[(4–2)² + (1–3)²] = √(4 + 4) = √8 = 2√2 units.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 6,
      text: "The midpoint of the line segment joining (a, b) and (–a, –b) is:",
      type: QUESTION_TYPES.MCQ,
      options: ["(a, b)", "(0, 0)", "(–a, –b)", "(a/2, b/2)"],
      correctAnswer: "(0, 0)",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 6,
      text: "Find the coordinates of the point which divides the line segment joining (–1, 7) and (4, –3) in the ratio 2:3.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer: "Using section formula: [(2×4 + 3×(–1))/5, (2×(–3) + 3×7)/5] = (1, 3).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 8 — Introduction to Trigonometry
    {
      subjectCode: "MATH10",
      chapterIndex: 7,
      text: "If sin A = 3/5, find the value of cos A and tan A.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "cos A = 4/5, tan A = 3/4.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 7,
      text: "The value of (sin 30° + cos 60°) is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0", "1/2", "1", "2"],
      correctAnswer: "1",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 7,
      text: "Prove that (1 – cos²θ)(1 + cot²θ) = 1.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "(1 – cos²θ)(1 + cot²θ) = sin²θ × cosec²θ = sin²θ × (1/sin²θ) = 1.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Some Applications of Trigonometry
    {
      subjectCode: "MATH10",
      chapterIndex: 8,
      text: "A tower stands vertically on the ground. From a point 30 m away from the foot of the tower, the angle of elevation of the top is 60°. Find the height of the tower.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer: "tan 60° = h/30 → h = 30√3 m ≈ 51.96 m.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 8,
      text: "The angle of depression of a car from the top of a 60 m tall building is 30°. The distance of the car from the building is:",
      type: QUESTION_TYPES.MCQ,
      options: ["60√3 m", "30√3 m", "60 m", "30 m"],
      correctAnswer: "60√3 m",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 8,
      text: "A ladder 10 m long reaches a window 8 m above the ground. Find the distance of the foot of the ladder from the base of the wall.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Using Pythagoras: distance = √(10² – 8²) = 6 m.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 10 — Circles
    {
      subjectCode: "MATH10",
      chapterIndex: 9,
      text: "Prove that the tangent at any point of a circle is perpendicular to the radius through the point of contact.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Let O be the centre and P the point of contact. Take a point Q on the tangent other than P. OQ > OP because OP is the radius and OQ is the hypotenuse of right triangle OPQ. Hence OP ⟂ tangent.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 9,
      text: "Two tangents are drawn from an external point to a circle. They are:",
      type: QUESTION_TYPES.MCQ,
      options: ["Equal in length", "Unequal in length", "Parallel", "Perpendicular"],
      correctAnswer: "Equal in length",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 9,
      text: "A tangent PQ at a point P of a circle of radius 5 cm meets a line through the centre O at Q such that OQ = 12 cm. Find the length of PQ.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "PQ = √(OQ² – OP²) = √(144 – 25) = √119 cm.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 11 — Areas Related to Circles
    {
      subjectCode: "MATH10",
      chapterIndex: 10,
      text: "Find the area of a sector of a circle of radius 7 cm with central angle 90°.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Area = (90/360) × π × 7² = (1/4) × (22/7) × 49 = 38.5 cm².",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 10,
      text: "The circumference of a circle is 44 cm. Its area is:",
      type: QUESTION_TYPES.MCQ,
      options: ["154 cm²", "144 cm²", "132 cm²", "121 cm²"],
      correctAnswer: "154 cm²",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 10,
      text: "Find the area of the segment of a circle of radius 14 cm if the corresponding sector angle is 60°.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Area of sector = (60/360) × π × 14² = 102.67 cm². Area of triangle = (√3/4) × 14² = 84.87 cm². Area of segment ≈ 17.8 cm².",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 12 — Surface Areas and Volumes
    {
      subjectCode: "MATH10",
      chapterIndex: 11,
      text: "A cone of height 24 cm and radius 6 cm is made of clay. Find its volume.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "V = (1/3)πr²h = (1/3) × (22/7) × 36 × 24 = 905.14 cm³ (approx).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 11,
      text: "The curved surface area of a cylinder of radius 7 cm and height 10 cm is:",
      type: QUESTION_TYPES.MCQ,
      options: ["440 cm²", "220 cm²", "308 cm²", "154 cm²"],
      correctAnswer: "440 cm²",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 11,
      text: "A solid is in the shape of a cone mounted on a hemisphere. The radius of the hemisphere is 7 cm and the height of the cone is 10 cm. Find the total surface area of the solid.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Slant height of cone l = √(7² + 10²) = √149 cm. Curved surface area of cone = πrl = (22/7) × 7 × √149 ≈ 268.4 cm². Curved surface area of hemisphere = 2πr² = 2 × (22/7) × 49 = 308 cm². Total surface area ≈ 576.4 cm².",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 13 — Statistics
    {
      subjectCode: "MATH10",
      chapterIndex: 12,
      text: "Find the mean of the following data: 5, 8, 12, 15, 20.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Mean = (5 + 8 + 12 + 15 + 20)/5 = 60/5 = 12.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 12,
      text: "The mode of the data 2, 3, 3, 4, 5, 3, 6 is:",
      type: QUESTION_TYPES.MCQ,
      options: ["2", "3", "4", "6"],
      correctAnswer: "3",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 12,
      text: "Find the median of the data: 10, 12, 14, 16, 18, 20, 22.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "n = 7 (odd). Median = 4th term = 16.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 14 — Probability
    {
      subjectCode: "MATH10",
      chapterIndex: 13,
      text: "A die is thrown once. What is the probability of getting a prime number?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Prime numbers on a die: 2, 3, 5. Probability = 3/6 = 1/2.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 13,
      text: "The probability of an impossible event is:",
      type: QUESTION_TYPES.MCQ,
      options: ["1", "0", "1/2", "–1"],
      correctAnswer: "0",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH10",
      chapterIndex: 13,
      text: "A bag contains 5 red, 3 blue, and 2 green balls. A ball is drawn at random. Find the probability that it is not blue.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Total balls = 10. Blue balls = 3. P(not blue) = 1 – 3/10 = 7/10.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // SCIENCE — 3 questions per chapter (39 questions)
    // ================================================================
    // Chapter 1 — Chemical Reactions and Equations
    {
      subjectCode: "SCI10",
      chapterIndex: 0,
      text: "What is a balanced chemical equation? Why should chemical equations be balanced?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "A balanced chemical equation has equal numbers of atoms of each element on both sides. It must be balanced to satisfy the law of conservation of mass.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 0,
      text: "Which of the following is a decomposition reaction?",
      type: QUESTION_TYPES.MCQ,
      options: [
        "CaCO₃ → CaO + CO₂",
        "2H₂ + O₂ → 2H₂O",
        "Zn + CuSO₄ → ZnSO₄ + Cu",
        "NaOH + HCl → NaCl + H₂O",
      ],
      correctAnswer: "CaCO₃ → CaO + CO₂",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 0,
      text: "Write one equation each for decomposition reactions where energy is supplied in the form of heat, light, and electricity.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Heat: CaCO₃ → CaO + CO₂. Light: 2AgCl → 2Ag + Cl₂. Electricity: 2H₂O → 2H₂ + O₂.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 2 — Acids, Bases and Salts
    {
      subjectCode: "SCI10",
      chapterIndex: 1,
      text: "Why does an aqueous solution of an acid conduct electricity?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Acids dissociate in water to produce H⁺ ions, which carry electric current.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 1,
      text: "The pH of a solution is 4. It is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Acidic", "Basic", "Neutral", "Amphoteric"],
      correctAnswer: "Acidic",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 1,
      text: "What is the role of water in the reaction between an acid and a base?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Water allows the acid and base to dissociate into ions, enabling the neutralisation reaction.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 3 — Metals and Non-metals
    {
      subjectCode: "SCI10",
      chapterIndex: 2,
      text: "Why is sodium stored in kerosene?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Sodium is highly reactive and reacts vigorously with oxygen and moisture in air. Kerosene prevents contact with air.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 2,
      text: "Which metal is the best conductor of electricity?",
      type: QUESTION_TYPES.MCQ,
      options: ["Copper", "Silver", "Aluminium", "Gold"],
      correctAnswer: "Silver",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 2,
      text: "Explain the process of electrolytic refining of copper.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Impure copper is the anode, pure copper is the cathode, and copper sulphate solution is the electrolyte. On passing current, copper from the anode dissolves and deposits on the cathode. Impurities settle as anode mud.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 4 — Carbon and its Compounds
    {
      subjectCode: "SCI10",
      chapterIndex: 3,
      text: "Why is carbon tetravalent?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Carbon has 4 valence electrons and needs 4 more to complete its octet, hence it forms four covalent bonds.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 3,
      text: "The functional group –COOH is called:",
      type: QUESTION_TYPES.MCQ,
      options: ["Aldehyde", "Ketone", "Carboxylic acid", "Alcohol"],
      correctAnswer: "Carboxylic acid",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 3,
      text: "What is a homologous series? Give an example.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "A homologous series is a family of organic compounds with the same functional group and similar chemical properties, differing by –CH₂– units. Example: alkanes (CH₄, C₂H₆, C₃H₈).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 5 — Life Processes
    {
      subjectCode: "SCI10",
      chapterIndex: 4,
      text: "What is the role of stomata in plants?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Stomata allow gas exchange (CO₂ intake and O₂ release) and transpiration.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 4,
      text: "The process of breakdown of glucose in the presence of oxygen is called:",
      type: QUESTION_TYPES.MCQ,
      options: ["Fermentation", "Aerobic respiration", "Anaerobic respiration", "Photosynthesis"],
      correctAnswer: "Aerobic respiration",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 4,
      text: "Explain the process of nutrition in Amoeba.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Amoeba engulfs food particles using pseudopodia (phagocytosis). The food vacuole secretes digestive enzymes, nutrients are absorbed, and undigested matter is expelled by exocytosis.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 6 — Control and Coordination
    {
      subjectCode: "SCI10",
      chapterIndex: 5,
      text: "What is the role of the cerebellum?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "The cerebellum controls voluntary movements, balance, and posture.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 5,
      text: "Which hormone is secreted by the thyroid gland?",
      type: QUESTION_TYPES.MCQ,
      options: ["Insulin", "Thyroxine", "Adrenaline", "Estrogen"],
      correctAnswer: "Thyroxine",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 5,
      text: "Explain the reflex action with an example.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "A reflex action is an involuntary, rapid response to a stimulus. Example: withdrawing hand from a hot object. The spinal cord coordinates the reflex arc.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 7 — How do Organisms Reproduce?
    {
      subjectCode: "SCI10",
      chapterIndex: 6,
      text: "What is vegetative propagation? Give two examples.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Vegetative propagation is asexual reproduction in plants using vegetative parts. Examples: potato (tuber), sugarcane (stem).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 6,
      text: "The male reproductive part of a flower is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Carpel", "Stamen", "Ovary", "Style"],
      correctAnswer: "Stamen",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 6,
      text: "Describe the process of fertilisation in humans.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Sperm from the male fuses with the egg in the fallopian tube. The fusion forms a zygote, which implants in the uterus and develops into an embryo.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 8 — Heredity
    {
      subjectCode: "SCI10",
      chapterIndex: 7,
      text: "What is the law of segregation?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The law of segregation states that during gamete formation, the two alleles of a gene separate so that each gamete receives only one allele.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 7,
      text: "The phenotypic ratio of a monohybrid cross in F₂ generation is:",
      type: QUESTION_TYPES.MCQ,
      options: ["1:1", "3:1", "9:3:3:1", "1:2:1"],
      correctAnswer: "3:1",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 7,
      text: "Explain the significance of variations in evolution.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Variations provide the raw material for natural selection. Individuals with advantageous variations survive and reproduce, passing traits to offspring. Over generations, this leads to evolution.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Light: Reflection and Refraction
    {
      subjectCode: "SCI10",
      chapterIndex: 8,
      text: "State the laws of reflection.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "1) The angle of incidence equals the angle of reflection. 2) The incident ray, reflected ray, and normal lie in the same plane.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 8,
      text: "A concave mirror produces a real, inverted image of the same size as the object when the object is placed at:",
      type: QUESTION_TYPES.MCQ,
      options: ["Focus", "Centre of curvature", "Infinity", "Pole"],
      correctAnswer: "Centre of curvature",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 8,
      text: "An object is placed 20 cm from a convex lens of focal length 15 cm. Find the image distance and nature of the image.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "1/f = 1/v – 1/u → 1/15 = 1/v – 1/(–20) → 1/v = 1/15 – 1/20 = 1/60 → v = 60 cm. Image is real, inverted, and magnified.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 10 — The Human Eye and the Colourful World
    {
      subjectCode: "SCI10",
      chapterIndex: 9,
      text: "What is the function of the iris in the human eye?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "The iris controls the size of the pupil, regulating the amount of light entering the eye.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 9,
      text: "The defect of vision in which a person cannot see nearby objects clearly is called:",
      type: QUESTION_TYPES.MCQ,
      options: ["Myopia", "Hypermetropia", "Presbyopia", "Astigmatism"],
      correctAnswer: "Hypermetropia",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 9,
      text: "Explain the phenomenon of dispersion of light.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Dispersion is the splitting of white light into its constituent colours when it passes through a prism, due to different refractive indices for different wavelengths.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 11 — Electricity
    {
      subjectCode: "SCI10",
      chapterIndex: 10,
      text: "State Ohm’s law and express it mathematically.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Ohm’s law: V = IR, where V is potential difference, I is current, and R is resistance, provided temperature is constant.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 10,
      text: "Three resistors of 2 Ω, 3 Ω, and 6 Ω are connected in parallel. The equivalent resistance is:",
      type: QUESTION_TYPES.MCQ,
      options: ["1 Ω", "2 Ω", "3 Ω", "6 Ω"],
      correctAnswer: "1 Ω",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 10,
      text: "Calculate the electric energy consumed in kWh when a 1000 W appliance is used for 5 hours.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer: "Energy = Power × Time = 1 kW × 5 h = 5 kWh.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 12 — Magnetic Effects of Electric Current
    {
      subjectCode: "SCI10",
      chapterIndex: 11,
      text: "What is the direction of the magnetic field produced by a straight current-carrying conductor?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "The magnetic field lines form concentric circles around the conductor, direction given by the right-hand thumb rule.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 11,
      text: "The device that converts electrical energy into mechanical energy is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Generator", "Motor", "Transformer", "Battery"],
      correctAnswer: "Motor",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 11,
      text: "Explain the working of an electric motor.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "A current-carrying coil placed in a magnetic field experiences a force. The force on opposite arms is in opposite directions, creating a torque that rotates the coil. A commutator reverses current direction every half rotation to maintain continuous motion.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 13 — Sources of Energy
    {
      subjectCode: "SCI10",
      chapterIndex: 12,
      text: "Why are fossil fuels considered non-renewable?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Fossil fuels take millions of years to form and are being consumed faster than they are replenished.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 12,
      text: "Which of the following is a renewable source of energy?",
      type: QUESTION_TYPES.MCQ,
      options: ["Coal", "Petroleum", "Solar energy", "Natural gas"],
      correctAnswer: "Solar energy",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SCI10",
      chapterIndex: 12,
      text: "What are the advantages and limitations of solar cells?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Advantages: renewable, no pollution, suitable for remote areas. Limitations: high initial cost, low efficiency, dependent on sunlight, requires large area.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // SOCIAL SCIENCE — HISTORY (2 questions per chapter)
    // ================================================================
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 0,
      text: "Explain the role of liberalism in the rise of nationalism in Europe.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Liberalism emphasised individual freedom, equality before law, and representative government. It inspired nationalist movements that sought to overthrow autocratic regimes and create nation-states based on shared identity.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 0,
      text: "Who was proclaimed King of united Italy in 1861?",
      type: QUESTION_TYPES.MCQ,
      options: ["Victor Emmanuel II", "Giuseppe Garibaldi", "Count Camillo de Cavour", "Giuseppe Mazzini"],
      correctAnswer: "Victor Emmanuel II",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 1,
      text: "Why did Mahatma Gandhi withdraw the Non-Cooperation Movement?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Due to the Chauri Chaura incident in 1922, where a violent mob clashed with police, Gandhi withdrew the movement.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 1,
      text: "The Dandi March was launched by Gandhi in:",
      type: QUESTION_TYPES.MCQ,
      options: ["1920", "1930", "1942", "1919"],
      correctAnswer: "1930",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 2,
      text: "What is meant by the ‘global world’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The global world refers to the interconnectedness of economies, cultures, and societies through trade, migration, and communication across continents.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 3,
      text: "The term ‘proto-industrialisation’ refers to:",
      type: QUESTION_TYPES.MCQ,
      options: [
        "Large-scale factory production",
        "Production before factories for international markets",
        "Agricultural revolution",
        "Industrialisation in colonies",
      ],
      correctAnswer: "Production before factories for international markets",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-HIS10",
      chapterIndex: 4,
      text: "How did print culture contribute to the French Revolution?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Print culture spread Enlightenment ideas, criticisms of monarchy, and revolutionary pamphlets. It shaped public opinion, encouraged debate, and mobilised people against the old regime.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // SOCIAL SCIENCE — GEOGRAPHY (2 questions per chapter)
    // ================================================================
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 0,
      text: "What is resource planning? Why is it essential?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Resource planning is the judicious use of resources. It is essential to avoid depletion, reduce wastage, and ensure equitable distribution for future generations.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 0,
      text: "Black soil is also known as:",
      type: QUESTION_TYPES.MCQ,
      options: ["Regur soil", "Laterite soil", "Alluvial soil", "Red soil"],
      correctAnswer: "Regur soil",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 1,
      text: "What are the main causes of deforestation in India?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Agricultural expansion, industrial logging, infrastructure development, mining, and forest fires are major causes.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 2,
      text: "Explain the advantages of rainwater harvesting.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Rainwater harvesting recharges groundwater, reduces soil erosion, provides water during dry periods, lowers water bills, and reduces urban flooding.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 3,
      text: "Which crop is known as a ‘cash crop’?",
      type: QUESTION_TYPES.MCQ,
      options: ["Rice", "Wheat", "Cotton", "Millets"],
      correctAnswer: "Cotton",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 4,
      text: "Distinguish between conventional and non-conventional sources of energy.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Conventional sources (coal, petroleum) are exhaustible and polluting. Non-conventional sources (solar, wind, biogas) are renewable and eco-friendly.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 5,
      text: "Why are industries located near raw materials?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "To minimise transport costs and ensure regular supply of raw materials, especially for weight-losing industries.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-GEO10",
      chapterIndex: 6,
      text: "The Golden Quadrilateral highway connects:",
      type: QUESTION_TYPES.MCQ,
      options: [
        "Delhi–Kolkata–Chennai–Mumbai",
        "Delhi–Mumbai–Kolkata–Chennai",
        "Kolkata–Delhi–Mumbai–Chennai",
        "Mumbai–Delhi–Chennai–Kolkata",
      ],
      correctAnswer: "Delhi–Kolkata–Chennai–Mumbai",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // ================================================================
    // SOCIAL SCIENCE — POLITICAL SCIENCE (2 questions per chapter)
    // ================================================================
    {
      subjectCode: "SST-POL10",
      chapterIndex: 0,
      text: "What is power sharing? Why is it desirable?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Power sharing distributes authority among different organs and levels of government. It is desirable because it reduces conflict, ensures stability, upholds democratic values, and gives minorities a voice.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-POL10",
      chapterIndex: 1,
      text: "Which of the following countries is an example of ‘coming together’ federation?",
      type: QUESTION_TYPES.MCQ,
      options: ["India", "USA", "Spain", "Belgium"],
      correctAnswer: "USA",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SST-POL10",
      chapterIndex: 2,
      text: "How does social diversity contribute to democracy?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Social diversity enriches democracy by bringing multiple perspectives, fostering debate, and ensuring representation of different groups.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-POL10",
      chapterIndex: 3,
      text: "What are the functions of political parties?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Political parties contest elections, formulate policies, form governments, provide opposition, shape public opinion, and link citizens to the government.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-POL10",
      chapterIndex: 4,
      text: "Democracy is a better form of government because:",
      type: QUESTION_TYPES.MCQ,
      options: [
        "It guarantees economic equality",
        "It ensures accountability and legitimacy",
        "It eliminates all conflicts",
        "It is the fastest decision-making system",
      ],
      correctAnswer: "It ensures accountability and legitimacy",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // SOCIAL SCIENCE — ECONOMICS (2 questions per chapter)
    // ================================================================
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 0,
      text: "Why is per capita income not a sufficient indicator of development?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Per capita income ignores income distribution, non-monetary aspects (health, education), and environmental sustainability. It can hide disparities and does not reflect quality of life.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 1,
      text: "The primary sector includes activities like:",
      type: QUESTION_TYPES.MCQ,
      options: ["Manufacturing", "Agriculture", "Banking", "Transport"],
      correctAnswer: "Agriculture",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 2,
      text: "What are the differences between formal and informal sources of credit?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Formal sources (banks, cooperatives) are regulated by RBI, charge lower interest, and require collateral. Informal sources (moneylenders) are unregulated, charge high interest, and often exploit borrowers.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 3,
      text: "What is globalisation? State two positive impacts.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Globalisation is the integration of economies through trade and investment. Positive impacts: greater choice for consumers, technology transfer, and employment opportunities.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SST-ECO10",
      chapterIndex: 4,
      text: "Under the Consumer Protection Act, a consumer can file a complaint in:",
      type: QUESTION_TYPES.MCQ,
      options: [
        "District Consumer Court",
        "High Court",
        "Supreme Court",
        "Any police station",
      ],
      correctAnswer: "District Consumer Court",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // ================================================================
    // ENGLISH — FIRST FLIGHT (1–2 questions per chapter)
    // ================================================================
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 0,
      text: "Why did Lencho write a letter to God?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Lencho wrote to God asking for money because his crop was destroyed by hail and he believed God would help him.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 1,
      text: "What does Mandela mean by ‘the oppressor must be liberated just as surely as the oppressed’?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Mandela means that oppression dehumanises both the oppressor and the oppressed. True freedom requires the liberation of both from the cycle of hatred and discrimination.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 2,
      text: "The young seagull was afraid to fly because:",
      type: QUESTION_TYPES.MCQ,
      options: [
        "He had no wings",
        "He thought his wings would not support him",
        "He was injured",
        "He was too young",
      ],
      correctAnswer: "He thought his wings would not support him",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 3,
      text: "Why did Anne Frank feel that she had a lot to say?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Anne felt she had a lot to say because she was lonely and needed to express her thoughts and feelings, which she found difficult to share with others.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FF10",
      chapterIndex: 9,
      text: "What does the ‘dust of snow’ symbolise in Robert Frost’s poem?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The dust of snow symbolises a moment of joy and change that can lift one’s mood, saving a part of the day from regret.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // ENGLISH — FOOTPRINTS WITHOUT FEET (1 question per chapter)
    // ================================================================
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 0,
      text: "Why was Mrs Pumphrey worried about Tricki?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Mrs Pumphrey was worried because Tricki had become listless, obese, and refused to eat, showing signs of illness.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 1,
      text: "What was Anil’s reaction when he discovered the theft?",
      type: QUESTION_TYPES.MCQ,
      options: [
        "He called the police",
        "He beat Hari Singh",
        "He said nothing and continued to teach him",
        "He threw Hari Singh out",
      ],
      correctAnswer: "He said nothing and continued to teach him",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 4,
      text: "How did Griffin become invisible?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Griffin, a scientist, discovered a drug that made his body invisible by altering the refractive index of his body to match that of air.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FWF10",
      chapterIndex: 7,
      text: "How did Bholi’s life change after she went to school?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Bholi gained confidence, learned to read and write, and developed self-respect. She refused to marry an old man with a limp and chose to serve as a teacher, breaking social barriers.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // ================================================================
    // HINDI — KSHITIJ (1–2 questions per chapter)
    // ================================================================
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 0,
      text: "सूरदास के पदों में गोपियों की कृष्ण के प्रति भक्ति किस प्रकार व्यक्त हुई है?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "गोपियाँ कृष्ण को सर्वस्व मानती हैं। उनका प्रेम निरंतर, अनन्य और विरह-पूर्ण है। वे कृष्ण के बिना जीवन की कल्पना भी नहीं कर सकतीं।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 2,
      text: "‘आत्मकथ्य’ कविता में कवि अपनी जीवन-कथा क्यों नहीं सुनाना चाहता?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "कवि का मानना है कि उसकी जीवन-कथा दुखों से भरी है और उसे सुनकर दूसरों को कोई लाभ नहीं होगा, इसलिए वह अपनी व्यथा नहीं सुनाना चाहता।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "HIN-KSH10",
      chapterIndex: 8,
      text: "यशपाल की कहानी ‘लखनवी अंदाज़’ का मुख्य उद्देश्य क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "यह कहानी सामाजिक दिखावे और ऊपरी तौर-तरीकों पर व्यंग्य करती है, तथा सच्ची संवेदनशीलता और सरलता का महत्व बताती है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // HINDI — SPARSH (1 question per chapter)
    // ================================================================
    {
      subjectCode: "HIN-SPA10",
      chapterIndex: 0,
      text: "कबीर की साखियों का मुख्य संदेश क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "कबीर की साखियाँ नीति, सदाचार, भक्ति और सामाजिक समरसता का संदेश देती हैं। वे आडंबर और पाखंड का विरोध करती हैं।",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "HIN-SPA10",
      chapterIndex: 5,
      text: "‘बड़े भाई साहब’ कहानी में बड़े भाई साहब का चरित्र चित्रण कीजिए।",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "बड़े भाई साहब अनुशासनप्रिय, परिश्रमी और जिम्मेदार हैं। वे छोटे भाई को पढ़ाई के लिए प्रेरित करते हैं, किंतु उनका व्यवहार कठोर भी है। उनका चरित्र पारिवारिक मूल्यों और कर्तव्यनिष्ठा का प्रतीक है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // SANSKRIT — SHEMUSHI (1 question per chapter)
    // ================================================================
    {
      subjectCode: "SAN-SHE10",
      chapterIndex: 0,
      text: "शुचिपर्यावरणम् पाठ का मुख्य विषय क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "इस पाठ का मुख्य विषय पर्यावरण की शुद्धता, वृक्षारोपण और प्रकृति संरक्षण का महत्व है।",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "SAN-SHE10",
      chapterIndex: 1,
      text: "बुद्धिर्बलवती सदा इति पाठस्य सन्देशः कः?",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "बुद्धिः एव बलवती, शरीरबलं न। यस्मिन् कार्ये बुद्धेः प्रयोगः भवति, तत्र बलस्य आवश्यकता न भवति। अतः बुद्धिमत्ता एव सर्वश्रेष्ठा शक्तिः।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // URDU (1 question per chapter)
    // ================================================================
    {
      subjectCode: "URD10",
      chapterIndex: 0,
      text: "نوائے اردو کتاب کا مقصد کیا ہے؟",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "اس کتاب کا مقصد اردو زبان و ادب کی مختلف اصناف سے طلبہ کو روشناس کرانا اور زبان کی مہارت کو بہتر بنانا ہے۔",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "URD10",
      chapterIndex: 1,
      text: "گلزار اردو میں شامل اہم اصنافِ ادب کون سی ہیں؟",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "گلزار اردو میں نظم، غزل، افسانہ، ڈراما اور مضمون جیسی اصناف شامل ہیں، جو اردو ادب کی روایت اور تخلیقی صلاحیت کو اجاگر کرتی ہیں۔",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
  ];

  for (const q of questionSamples) {
    const entry = subjects.find((s) => s.subject.code === q.subjectCode);
    if (!entry) continue;
    const chapter = entry.chapters[q.chapterIndex];
    if (!chapter) continue;

    await Question.findOneAndUpdate(
      { text: q.text, chapterId: chapter._id },
      {
        text: q.text,
        type: q.type,
        options: q.options,
        correctAnswer: q.correctAnswer,
        difficulty: q.difficulty,
        chapterId: chapter._id,
        subjectId: entry.subject._id,
        organizationId: orgId,
        status: ENTITY_STATUS.ACTIVE,
      },
      { upsert: true, new: true }
    );
  }
}

// ============================================================================
// SECTION 7 — TESTS (Chapter-wise quizzes for major chapters)
// ============================================================================

async function seedTests(
  orgId: mongoose.Types.ObjectId,
  subjects: { subject: ISubject; chapters: IChapter[] }[]
) {
  const testSamples = [
    // Mathematics — 14 tests (one per chapter)
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Real Numbers Quiz",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Polynomials Quiz",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Pair of Linear Equations Quiz",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Quadratic Equations Quiz",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Arithmetic Progressions Quiz",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Triangles Quiz",
      chapterIndex: 5,
      duration: 25,
      totalMarks: 25,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Coordinate Geometry Quiz",
      chapterIndex: 6,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Trigonometry Quiz",
      chapterIndex: 7,
      duration: 25,
      totalMarks: 25,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Applications of Trigonometry Quiz",
      chapterIndex: 8,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Circles Quiz",
      chapterIndex: 9,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Areas Related to Circles Quiz",
      chapterIndex: 10,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Surface Areas and Volumes Quiz",
      chapterIndex: 11,
      duration: 25,
      totalMarks: 25,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Statistics Quiz",
      chapterIndex: 12,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "MATH10",
      title: "Class 10 Maths – Probability Quiz",
      chapterIndex: 13,
      duration: 20,
      totalMarks: 20,
    },

    // Science — 13 tests (one per chapter)
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Chemical Reactions Quiz",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Acids, Bases and Salts Quiz",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Metals and Non-metals Quiz",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Carbon and its Compounds Quiz",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Life Processes Quiz",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Control and Coordination Quiz",
      chapterIndex: 5,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – How do Organisms Reproduce Quiz",
      chapterIndex: 6,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Heredity Quiz",
      chapterIndex: 7,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Light: Reflection & Refraction Quiz",
      chapterIndex: 8,
      duration: 25,
      totalMarks: 25,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Human Eye & Colourful World Quiz",
      chapterIndex: 9,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Electricity Quiz",
      chapterIndex: 10,
      duration: 25,
      totalMarks: 25,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Magnetic Effects Quiz",
      chapterIndex: 11,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SCI10",
      title: "Class 10 Science – Sources of Energy Quiz",
      chapterIndex: 12,
      duration: 20,
      totalMarks: 20,
    },

    // Social Science — History (5 tests)
    {
      subjectCode: "SST-HIS10",
      title: "Class 10 History – Nationalism in Europe Quiz",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-HIS10",
      title: "Class 10 History – Nationalism in India Quiz",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-HIS10",
      title: "Class 10 History – Making of a Global World Quiz",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-HIS10",
      title: "Class 10 History – Age of Industrialisation Quiz",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-HIS10",
      title: "Class 10 History – Print Culture Quiz",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },

    // Social Science — Geography (7 tests)
    {
      subjectCode: "SST-GEO10",
      title: "Class 10 Geography – Resources and Development Quiz",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-GEO10",
      title: "Class 10 Geography – Forest and Wildlife Quiz",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-GEO10",
      title: "Class 10 Geography – Water Resources Quiz",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-GEO10",
      title: "Class 10 Geography – Agriculture Quiz",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-GEO10",
      title: "Class 10 Geography – Minerals and Energy Quiz",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-GEO10",
      title: "Class 10 Geography – Manufacturing Industries Quiz",
      chapterIndex: 5,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-GEO10",
      title: "Class 10 Geography – Lifelines of National Economy Quiz",
      chapterIndex: 6,
      duration: 20,
      totalMarks: 20,
    },

    // Social Science — Political Science (5 tests)
    {
      subjectCode: "SST-POL10",
      title: "Class 10 Political Science – Power Sharing Quiz",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-POL10",
      title: "Class 10 Political Science – Federalism Quiz",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-POL10",
      title: "Class 10 Political Science – Democracy and Diversity Quiz",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-POL10",
      title: "Class 10 Political Science – Political Parties Quiz",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-POL10",
      title: "Class 10 Political Science – Outcomes of Democracy Quiz",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },

    // Social Science — Economics (5 tests)
    {
      subjectCode: "SST-ECO10",
      title: "Class 10 Economics – Development Quiz",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-ECO10",
      title: "Class 10 Economics – Sectors of Indian Economy Quiz",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-ECO10",
      title: "Class 10 Economics – Money and Credit Quiz",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-ECO10",
      title: "Class 10 Economics – Globalisation Quiz",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SST-ECO10",
      title: "Class 10 Economics – Consumer Rights Quiz",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },

    // English — First Flight (9 tests for prose)
    {
      subjectCode: "ENG-FF10",
      title: "English – A Letter to God Quiz",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FF10",
      title: "English – Nelson Mandela Quiz",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FF10",
      title: "English – Two Stories about Flying Quiz",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FF10",
      title: "English – From the Diary of Anne Frank Quiz",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FF10",
      title: "English – Glimpses of India Quiz",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FF10",
      title: "English – Mijbil the Otter Quiz",
      chapterIndex: 5,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FF10",
      title: "English – Madam Rides the Bus Quiz",
      chapterIndex: 6,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FF10",
      title: "English – The Sermon at Benares Quiz",
      chapterIndex: 7,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FF10",
      title: "English – The Proposal Quiz",
      chapterIndex: 8,
      duration: 20,
      totalMarks: 20,
    },

    // English — Footprints Without Feet (9 tests)
    {
      subjectCode: "ENG-FWF10",
      title: "English – A Triumph of Surgery Quiz",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FWF10",
      title: "English – The Thief’s Story Quiz",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FWF10",
      title: "English – The Midnight Visitor Quiz",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FWF10",
      title: "English – A Question of Trust Quiz",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FWF10",
      title: "English – Footprints Without Feet Quiz",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FWF10",
      title: "English – The Making of a Scientist Quiz",
      chapterIndex: 5,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FWF10",
      title: "English – The Necklace Quiz",
      chapterIndex: 6,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FWF10",
      title: "English – Bholi Quiz",
      chapterIndex: 7,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "ENG-FWF10",
      title: "English – The Book That Saved the Earth Quiz",
      chapterIndex: 8,
      duration: 20,
      totalMarks: 20,
    },

    // Hindi — Kshitij (15 tests)
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – सूरदास प्रश्नोत्तरी",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – तुलसीदास प्रश्नोत्तरी",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – जयशंकर प्रसाद प्रश्नोत्तरी",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – निराला प्रश्नोत्तरी",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – नागार्जुन प्रश्नोत्तरी",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – मंगलेश डबराल प्रश्नोत्तरी",
      chapterIndex: 5,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – स्वयं प्रकाश प्रश्नोत्तरी",
      chapterIndex: 6,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – रामवृक्ष बेनीपुरी प्रश्नोत्तरी",
      chapterIndex: 7,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – यशपाल प्रश्नोत्तरी",
      chapterIndex: 8,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – सर्वेश्वर दयाल सक्सेना प्रश्नोत्तरी",
      chapterIndex: 9,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – लीलाधर मंडलोई प्रश्नोत्तरी",
      chapterIndex: 10,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – प्रह्लाद अग्रवाल प्रश्नोत्तरी",
      chapterIndex: 11,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – निदा फ़ाज़ली प्रश्नोत्तरी",
      chapterIndex: 12,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – रवीन्द्र केलेकर प्रश्नोत्तरी",
      chapterIndex: 13,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KSH10",
      title: "हिंदी – सदानंद देशमुख प्रश्नोत्तरी",
      chapterIndex: 14,
      duration: 20,
      totalMarks: 20,
    },

    // Hindi — Kritika (3 tests)
    {
      subjectCode: "HIN-KRI10",
      title: "हिंदी – माता का आँचल प्रश्नोत्तरी",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KRI10",
      title: "हिंदी – साना-साना हाथ जोड़ि प्रश्नोत्तरी",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-KRI10",
      title: "हिंदी – मैं क्यों लिखता हूँ? प्रश्नोत्तरी",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },

    // Hindi — Sparsh (11 tests)
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – कबीर साखी प्रश्नोत्तरी",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – मीरा पद प्रश्नोत्तरी",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – पर्वत प्रदेश में पावस प्रश्नोत्तरी",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – तोप प्रश्नोत्तरी",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – कर चले हम फ़िदा प्रश्नोत्तरी",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – बड़े भाई साहब प्रश्नोत्तरी",
      chapterIndex: 5,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – डायरी का एक पन्ना प्रश्नोत्तरी",
      chapterIndex: 6,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – तताँरा-वामीरो कथा प्रश्नोत्तरी",
      chapterIndex: 7,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – तीसरी कसम के शिल्पकार शैलेन्द्र प्रश्नोत्तरी",
      chapterIndex: 8,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – अब कहाँ दूसरे के दुख से दुखी होने वाले प्रश्नोत्तरी",
      chapterIndex: 9,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "HIN-SPA10",
      title: "हिंदी – पतझर में टूटी पत्तियाँ प्रश्नोत्तरी",
      chapterIndex: 10,
      duration: 20,
      totalMarks: 20,
    },

    // Sanskrit — Shemushi (11 tests)
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – शुचिपर्यावरणम् प्रश्नोत्तरी",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – बुद्धिर्बलवती सदा प्रश्नोत्तरी",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – व्यायामः सर्वदा पथ्यः प्रश्नोत्तरी",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – शिशुलालनम् प्रश्नोत्तरी",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – जननी तुल्यवत्सला प्रश्नोत्तरी",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – सुभाषितानि प्रश्नोत्तरी",
      chapterIndex: 5,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – सौहार्दं प्रकृतेः शोभा प्रश्नोत्तरी",
      chapterIndex: 6,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – विचित्रः साक्षी प्रश्नोत्तरी",
      chapterIndex: 7,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – सूक्तयः प्रश्नोत्तरी",
      chapterIndex: 8,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – भूकंपविभीषिका प्रश्नोत्तरी",
      chapterIndex: 9,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "SAN-SHE10",
      title: "संस्कृत – प्राणेभ्योऽपि प्रियः सुहृद् प्रश्नोत्तरी",
      chapterIndex: 10,
      duration: 20,
      totalMarks: 20,
    },

    // Urdu (5 tests)
    {
      subjectCode: "URD10",
      title: "اردو – نوائے اردو کوئز",
      chapterIndex: 0,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "URD10",
      title: "اردو – گلزار اردو کوئز",
      chapterIndex: 1,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "URD10",
      title: "اردو – سب رنگ اردو کوئز",
      chapterIndex: 2,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "URD10",
      title: "اردو – ہماری اردو کی کتاب کوئز",
      chapterIndex: 3,
      duration: 20,
      totalMarks: 20,
    },
    {
      subjectCode: "URD10",
      title: "اردو – اردو قواعد کوئز",
      chapterIndex: 4,
      duration: 20,
      totalMarks: 20,
    },
  ];

  for (const t of testSamples) {
    const entry = subjects.find((s) => s.subject.code === t.subjectCode);
    if (!entry) continue;
    const chapter = entry.chapters[t.chapterIndex];
    if (!chapter) continue;

    await Test.findOneAndUpdate(
      { title: t.title, chapterId: chapter._id },
      {
        title: t.title,
        description: `Quiz for ${t.title}`,
        duration: t.duration,
        totalMarks: t.totalMarks,
        chapterId: chapter._id,
        subjectId: entry.subject._id,
        organizationId: orgId,
        status: TEST_STATUS.PUBLISHED,
      },
      { upsert: true, new: true }
    );
  }
}

// ============================================================================
// SECTION 8 — MAIN SEED FUNCTION
// ============================================================================

export async function seedClass10Content() {
  try {
    console.log("🌱 Seeding Class 10 NCERT content...");

    const { org } = await seedOrganizationAndAdmin();
    const cls = await seedClass10(org._id);
    const subjects = await seedSubjects(org._id, cls._id);

    await seedEnrollments(org._id, cls._id, subjects);
    await seedNotes(org._id, subjects);
    await seedQuestions(org._id, subjects);
    await seedTests(org._id, subjects);

    console.log("✅ Class 10 NCERT seed completed successfully.");
    console.log(`   – Subjects seeded: ${subjects.length}`);
    console.log(
      `   – Total chapters: ${subjects.reduce((acc, s) => acc + s.chapters.length, 0)}`
    );
  } catch (error) {
    console.error("❌ Error seeding Class 10 content:", error);
    throw error;
  }
}

// Execute if run directly
if (require.main === module) {
  mongoose
    .connect(process.env.MONGODB_URI!)
    .then(() => seedClass10Content())
    .then(() => mongoose.disconnect())
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}