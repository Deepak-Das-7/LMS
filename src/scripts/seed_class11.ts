// seed/class11_seed.ts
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
    { slug: "ncert-class-11" },
    {
      name: "NCERT Class 11",
      slug: "ncert-class-11",
      description: "Complete NCERT curriculum for Class 11 (2026-27).",
      status: ENTITY_STATUS.ACTIVE,
    },
    { upsert: true, new: true }
  );

  const admin = await User.findOneAndUpdate(
    { email: "admin@class11.ncrt" },
    {
      name: "Class 11 Admin",
      email: "admin@class11.ncrt",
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
// SECTION 2 — CLASS 11
// ============================================================================

async function seedClass11(orgId: mongoose.Types.ObjectId) {
  const cls = await ClassModel.findOneAndUpdate(
    { slug: "class-11" },
    {
      name: "Class 11",
      slug: "class-11",
      description: "NCERT Class 11 – Science & Humanities",
      organizationId: orgId,
      status: ENTITY_STATUS.ACTIVE,
    },
    { upsert: true, new: true }
  );
  return cls;
}

// ============================================================================
// SECTION 3 — SUBJECTS, CHAPTERS & TOPICS (NCERT CLASS 11)
// ============================================================================

async function seedSubjects(orgId: mongoose.Types.ObjectId, classId: mongoose.Types.ObjectId) {
  const subjectsData = [
    // ------------------------------------------------------------------------
    // PHYSICS (14 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Physics",
      code: "PHY11",
      description: "NCERT Physics Textbook for Class XI (Part I & II)",
      chapters: [
        {
          name: "Units and Measurements",
          topics: [
            "The International System of Units",
            "Significant Figures",
            "Dimensions of Physical Quantities",
            "Dimensional Analysis and Its Applications",
            "Errors in Measurement",
          ],
        },
        {
          name: "Motion in a Straight Line",
          topics: [
            "Instantaneous Velocity and Speed",
            "Acceleration",
            "Kinematic Equations for Uniformly Accelerated Motion",
            "Relative Velocity",
          ],
        },
        {
          name: "Motion in a Plane",
          topics: [
            "Scalars and Vectors",
            "Resolution of Vectors",
            "Projectile Motion",
            "Uniform Circular Motion",
          ],
        },
        {
          name: "Laws of Motion",
          topics: [
            "Newton’s First Law",
            "Newton’s Second Law",
            "Newton’s Third Law",
            "Conservation of Momentum",
            "Friction",
            "Circular Motion Dynamics",
          ],
        },
        {
          name: "Work, Energy and Power",
          topics: [
            "Work-Energy Theorem",
            "Kinetic Energy",
            "Potential Energy",
            "Conservation of Mechanical Energy",
            "Power",
            "Collisions",
          ],
        },
        {
          name: "System of Particles and Rotational Motion",
          topics: [
            "Centre of Mass",
            "Torque and Angular Momentum",
            "Equilibrium of Rigid Bodies",
            "Moment of Inertia",
            "Rolling Motion",
          ],
        },
        {
          name: "Gravitation",
          topics: [
            "Kepler’s Laws",
            "Universal Law of Gravitation",
            "Acceleration due to Gravity",
            "Escape Speed",
            "Orbital Velocity",
          ],
        },
        {
          name: "Mechanical Properties of Solids",
          topics: [
            "Stress and Strain",
            "Hooke’s Law",
            "Elastic Moduli",
            "Applications of Elastic Behaviour",
          ],
        },
        {
          name: "Mechanical Properties of Fluids",
          topics: [
            "Pressure in a Fluid",
            "Bernoulli’s Principle",
            "Viscosity",
            "Surface Tension",
            "Capillary Rise",
          ],
        },
        {
          name: "Thermal Properties of Matter",
          topics: [
            "Temperature and Heat",
            "Thermal Expansion",
            "Specific Heat Capacity",
            "Calorimetry",
            "Heat Transfer (Conduction, Convection, Radiation)",
          ],
        },
        {
          name: "Thermodynamics",
          topics: [
            "Thermal Equilibrium",
            "Zeroth Law of Thermodynamics",
            "First Law of Thermodynamics",
            "Second Law of Thermodynamics",
            "Thermodynamic Processes",
          ],
        },
        {
          name: "Kinetic Theory",
          topics: [
            "Molecular Nature of Matter",
            "Behaviour of Gases",
            "Kinetic Theory of an Ideal Gas",
            "Law of Equipartition of Energy",
            "Mean Free Path",
          ],
        },
        {
          name: "Oscillations",
          topics: [
            "Periodic and Oscillatory Motions",
            "Simple Harmonic Motion (SHM)",
            "Energy in SHM",
            "Simple Pendulum",
            "Damped and Forced Oscillations",
          ],
        },
        {
          name: "Waves",
          topics: [
            "Transverse and Longitudinal Waves",
            "Progressive Wave",
            "Principle of Superposition",
            "Standing Waves",
            "Beats",
            "Doppler Effect",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // CHEMISTRY (9 Chapters after rationalisation)
    // ------------------------------------------------------------------------
    {
      name: "Chemistry",
      code: "CHE11",
      description: "NCERT Chemistry Textbook for Class XI (Part I & II)",
      chapters: [
        {
          name: "Some Basic Concepts of Chemistry",
          topics: [
            "Nature of Matter",
            "Laws of Chemical Combination",
            "Dalton’s Atomic Theory",
            "Atomic and Molecular Masses",
            "Mole Concept and Molar Masses",
            "Stoichiometry",
          ],
        },
        {
          name: "Structure of Atom",
          topics: [
            "Discovery of Sub-atomic Particles",
            "Bohr’s Model for Hydrogen Atom",
            "Quantum Mechanical Model of Atom",
            "Quantum Numbers",
            "Electronic Configuration",
          ],
        },
        {
          name: "Classification of Elements and Periodicity in Properties",
          topics: [
            "Genesis of Periodic Classification",
            "Modern Periodic Law and Present Form of Periodic Table",
            "Electronic Configuration and Types of Elements",
            "Periodic Trends (Atomic Radius, Ionisation Enthalpy, Electron Gain Enthalpy, Electronegativity)",
          ],
        },
        {
          name: "Chemical Bonding and Molecular Structure",
          topics: [
            "Kossel-Lewis Approach",
            "Ionic Bond",
            "Bond Parameters",
            "VSEPR Theory",
            "Valence Bond Theory",
            "Hybridisation",
            "Molecular Orbital Theory",
            "Hydrogen Bonding",
          ],
        },
        {
          name: "Chemical Thermodynamics",
          topics: [
            "Thermodynamic Terms",
            "First Law of Thermodynamics",
            "Enthalpy Change",
            "Hess’s Law",
            "Spontaneity and Gibbs Energy",
          ],
        },
        {
          name: "Equilibrium",
          topics: [
            "Equilibrium in Physical and Chemical Processes",
            "Law of Chemical Equilibrium",
            "Homogeneous and Heterogeneous Equilibria",
            "Acids, Bases and Salts (Ionic Equilibrium)",
            "Buffer Solutions",
          ],
        },
        {
          name: "Redox Reactions",
          topics: [
            "Classical Ideas of Redox",
            "Redox Reactions in Terms of Electron Transfer",
            "Oxidation Number",
            "Balancing Redox Reactions",
          ],
        },
        {
          name: "Organic Chemistry: Some Basic Principles and Techniques",
          topics: [
            "Tetravalence of Carbon",
            "Structural Representations",
            "Classification and Nomenclature",
            "Isomerism",
            "Fundamental Concepts in Reaction Mechanism",
            "Purification and Analysis of Organic Compounds",
          ],
        },
        {
          name: "Hydrocarbons",
          topics: [
            "Alkanes",
            "Alkenes",
            "Alkynes",
            "Aromatic Hydrocarbons",
            "Conformations",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // BIOLOGY (19 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Biology",
      code: "BIO11",
      description: "NCERT Biology Textbook for Class XI",
      chapters: [
        {
          name: "The Living World",
          topics: [
            "Characteristics of Living Organisms",
            "Taxonomic Categories",
            "Taxonomical Aids",
            "Biodiversity",
          ],
        },
        {
          name: "Biological Classification",
          topics: [
            "Five Kingdom Classification",
            "Monera",
            "Protista",
            "Fungi",
            "Plantae",
            "Animalia",
            "Viruses, Viroids, Prions and Lichens",
          ],
        },
        {
          name: "Plant Kingdom",
          topics: [
            "Algae",
            "Bryophytes",
            "Pteridophytes",
            "Gymnosperms",
            "Angiosperms",
            "Plant Life Cycles",
          ],
        },
        {
          name: "Animal Kingdom",
          topics: [
            "Basis of Classification",
            "Phyla Porifera to Chordata",
            "Salient Features of Major Phyla",
          ],
        },
        {
          name: "Morphology of Flowering Plants",
          topics: [
            "Root, Stem, Leaf",
            "Inflorescence",
            "Flower, Fruit, Seed",
            "Families (Fabaceae, Solanaceae, Liliaceae)",
          ],
        },
        {
          name: "Anatomy of Flowering Plants",
          topics: [
            "Tissues (Meristematic and Permanent)",
            "Dicot and Monocot Root, Stem, Leaf",
            "Secondary Growth",
          ],
        },
        {
          name: "Structural Organisation in Animals",
          topics: [
            "Animal Tissues (Epithelial, Connective, Muscular, Neural)",
            "Organ Systems (Earthworm, Cockroach, Frog)",
          ],
        },
        {
          name: "Cell: The Unit of Life",
          topics: [
            "Cell Theory",
            "Prokaryotic and Eukaryotic Cells",
            "Cell Organelles (ER, Golgi, Lysosomes, Mitochondria, Plastids)",
            "Cell Membrane",
            "Cell Wall",
          ],
        },
        {
          name: "Biomolecules",
          topics: [
            "Carbohydrates",
            "Proteins",
            "Lipids",
            "Nucleic Acids",
            "Enzymes",
          ],
        },
        {
          name: "Cell Cycle and Cell Division",
          topics: [
            "Phases of Cell Cycle",
            "Mitosis",
            "Meiosis",
            "Significance of Meiosis",
          ],
        },
        {
          name: "Photosynthesis in Higher Plants",
          topics: [
            "Light Reaction",
            "Calvin Cycle (Dark Reaction)",
            "C4 Pathway",
            "Photorespiration",
            "Factors Affecting Photosynthesis",
          ],
        },
        {
          name: "Respiration in Plants",
          topics: [
            "Glycolysis",
            "Fermentation",
            "Aerobic Respiration (Krebs Cycle, ETS)",
            "Respiratory Quotient",
          ],
        },
        {
          name: "Plant Growth and Development",
          topics: [
            "Growth Phases",
            "Plant Growth Regulators (Auxins, Gibberellins, Cytokinins, ABA, Ethylene)",
            "Photoperiodism and Vernalisation",
          ],
        },
        {
          name: "Breathing and Exchange of Gases",
          topics: [
            "Human Respiratory System",
            "Mechanism of Breathing",
            "Exchange of Gases",
            "Transport of Gases",
            "Respiratory Disorders",
          ],
        },
        {
          name: "Body Fluids and Circulation",
          topics: [
            "Blood (Plasma, Formed Elements)",
            "Lymph",
            "Human Circulatory System",
            "Cardiac Cycle",
            "ECG",
            "Blood Groups",
          ],
        },
        {
          name: "Excretory Products and their Elimination",
          topics: [
            "Human Excretory System",
            "Urine Formation",
            "Counter-Current Mechanism",
            "Regulation of Kidney Function",
            "Disorders of Excretory System",
          ],
        },
        {
          name: "Locomotion and Movement",
          topics: [
            "Types of Movement",
            "Muscle Contraction",
            "Skeletal System (Bones, Joints)",
            "Disorders of Muscular and Skeletal System",
          ],
        },
        {
          name: "Neural Control and Coordination",
          topics: [
            "Neuron Structure",
            "Nerve Impulse Conduction",
            "Central Nervous System (Brain, Spinal Cord)",
            "Peripheral Nervous System",
            "Reflex Action",
          ],
        },
        {
          name: "Chemical Coordination and Integration",
          topics: [
            "Endocrine Glands and Hormones",
            "Pituitary, Thyroid, Parathyroid, Adrenal, Pancreas",
            "Gonads",
            "Mechanism of Hormone Action",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // MATHEMATICS (14 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Mathematics",
      code: "MATH11",
      description: "NCERT Mathematics Textbook for Class XI",
      chapters: [
        {
          name: "Sets",
          topics: [
            "Sets and Their Representations",
            "Empty Set, Finite and Infinite Sets",
            "Subsets, Power Set, Universal Set",
            "Venn Diagrams",
            "Operations on Sets",
          ],
        },
        {
          name: "Relations and Functions",
          topics: [
            "Cartesian Product of Sets",
            "Relations",
            "Functions",
            "Domain, Co-domain and Range",
          ],
        },
        {
          name: "Trigonometric Functions",
          topics: [
            "Angles and Their Measurement",
            "Trigonometric Functions",
            "Trigonometric Identities",
            "Trigonometric Equations",
          ],
        },
        {
          name: "Complex Numbers and Quadratic Equations",
          topics: [
            "Complex Numbers",
            "Algebra of Complex Numbers",
            "Modulus and Conjugate",
            "Quadratic Equations (with complex roots)",
          ],
        },
        {
          name: "Linear Inequalities",
          topics: [
            "Linear Inequalities in One Variable",
            "Linear Inequalities in Two Variables (Graphical Method)",
            "System of Linear Inequalities",
          ],
        },
        {
          name: "Permutations and Combinations",
          topics: [
            "Fundamental Principle of Counting",
            "Permutations (nPr)",
            "Combinations (nCr)",
            "Applications",
          ],
        },
        {
          name: "Binomial Theorem",
          topics: [
            "Binomial Theorem for Positive Integral Indices",
            "General and Middle Terms",
            "Applications",
          ],
        },
        {
          name: "Sequences and Series",
          topics: [
            "Sequences",
            "Arithmetic Progression (AP)",
            "Geometric Progression (GP)",
            "Relationship between AM and GM",
            "Sum of Special Series",
          ],
        },
        {
          name: "Straight Lines",
          topics: [
            "Slope of a Line",
            "Various Forms of Equation of a Line",
            "Distance of a Point from a Line",
            "Family of Lines",
          ],
        },
        {
          name: "Conic Sections",
          topics: [
            "Circle",
            "Parabola",
            "Ellipse",
            "Hyperbola",
            "Standard Equations",
          ],
        },
        {
          name: "Introduction to Three Dimensional Geometry",
          topics: [
            "Coordinate Axes and Planes",
            "Coordinates of a Point in Space",
            "Distance between Two Points",
            "Section Formula",
          ],
        },
        {
          name: "Limits and Derivatives",
          topics: [
            "Intuitive Idea of Limits",
            "Algebra of Limits",
            "Standard Limits",
            "Derivatives (First Principle)",
          ],
        },
        {
          name: "Statistics",
          topics: [
            "Measures of Dispersion (Range, Quartile Deviation, Mean Deviation, Standard Deviation)",
            "Variance",
            "Analysis of Frequency Distributions",
          ],
        },
        {
          name: "Probability",
          topics: [
            "Random Experiments",
            "Event (Algebra of Events)",
            "Axiomatic Approach to Probability",
            "Conditional Probability (Introductory)",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // ENGLISH — HORNBILL
    // ------------------------------------------------------------------------
    {
      name: "English – Hornbill",
      code: "ENG-HOR11",
      description: "NCERT English Core Textbook (Prose & Poetry)",
      chapters: [
        {
          name: "The Portrait of a Lady",
          topics: ["Grandmother", "Generational Gap", "Love and Loss"],
        },
        {
          name: "A Photograph",
          topics: ["Nostalgia", "Mortality", "Memory"],
        },
        {
          name: "We’re Not Afraid to Die... if We Can All Be Together",
          topics: ["Courage", "Teamwork", "Survival"],
        },
        {
          name: "Discovering Tut: The Saga Continues",
          topics: ["Archaeology", "History", "Mystery"],
        },
        {
          name: "The Laburnum Top",
          topics: ["Nature", "Symbolism", "Motion"],
        },
        {
          name: "The Voice of the Rain",
          topics: ["Nature", "Cycle of Life", "Poetic Voice"],
        },
        {
          name: "The Ailing Planet: The Green Movement’s Role",
          topics: ["Environment", "Sustainability", "Activism"],
        },
        {
          name: "Childhood",
          topics: ["Loss of Innocence", "Growing Up", "Reflection"],
        },
        {
          name: "The Adventure",
          topics: ["History", "Science Fiction", "Parallel Worlds"],
        },
        {
          name: "Silk Road",
          topics: ["Travel", "Culture", "Adventure"],
        },
        {
          name: "Father to Son",
          topics: ["Generation Gap", "Parenting", "Communication"],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // ENGLISH — SNAPSHOTS
    // ------------------------------------------------------------------------
    {
      name: "English – Snapshots",
      code: "ENG-SNA11",
      description: "NCERT English Core Supplementary Reader",
      chapters: [
        {
          name: "The Summer of the Beautiful White Horse",
          topics: ["Innocence", "Family Honour", "Childhood"],
        },
        {
          name: "The Address",
          topics: ["Memory", "War", "Identity"],
        },
        {
          name: "Mother’s Day",
          topics: ["Family", "Role Reversal", "Humour"],
        },
        {
          name: "Birth",
          topics: ["Medical Ethics", "Life and Death", "Compassion"],
        },
        {
          name: "The Tale of Melon City",
          topics: ["Justice", "Absurdity", "Satire"],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // HINDI — AROH
    // ------------------------------------------------------------------------
    {
      name: "Hindi – Aroh",
      code: "HIN-ARO11",
      description: "NCERT Hindi Core Textbook (Prose & Poetry)",
      chapters: [
        { name: "मियाँ नसीरुद्दीन", topics: ["व्यंग्य", "सामाजिक चेतना"] },
        { name: "अपू के साथ ढाई साल", topics: ["संस्मरण", "मानवीय संबंध"] },
        { name: "गलता लोहा", topics: ["जाति", "शिक्षा", "संघर्ष"] },
        { name: "स्पीति में बारिश", topics: ["यात्रा वृत्तांत", "प्रकृति"] },
        { name: "जामुन का पेड़", topics: ["संस्मरण", "बचपन"] },
        { name: "आत्मा का ताप", topics: ["आत्मकथा", "संघर्ष"] },
        { name: "भारत माता", topics: ["देशभक्ति", "राष्ट्रीय चेतना"] },
        { name: "कबीर", topics: ["नीति", "भक्ति", "समरसता"] },
        { name: "मीरा", topics: ["कृष्ण भक्ति", "विरह"] },
        { name: "बिहारी", topics: ["रीतिकाल", "श्रृंगार"] },
        { name: "आक्का महादेवी", topics: ["भक्ति", "विरह"] },
        { name: "घर की याद", topics: ["मातृभूमि", "विरह"] },
        { name: "चंपा काले काले अक्षर नहीं चीन्हती", topics: ["शिक्षा", "सामाजिक असमानता"] },
        { name: "गजल", topics: ["ग़ज़ल", "जीवन दर्शन"] },
        { name: "हे भूख! मत मचल", topics: ["भूख", "संघर्ष"] },
        { name: "सबसे खतरनाक", topics: ["व्यंग्य", "सामाजिक विडंबना"] },
      ],
    },

    // ------------------------------------------------------------------------
    // HINDI — VITAN
    // ------------------------------------------------------------------------
    {
      name: "Hindi – Vitan",
      code: "HIN-VIT11",
      description: "NCERT Hindi Core Supplementary Reader",
      chapters: [
        { name: "भारत माता", topics: ["देशभक्ति", "राष्ट्रीय एकता"] },
        { name: "राजस्थान की रजत बूँदें", topics: ["जल संरक्षण", "पर्यावरण"] },
        { name: "आलो आँधारि", topics: ["संघर्ष", "महिला सशक्तिकरण"] },
        { name: "अपना मालवा – खोए कहाँ", topics: ["स्मृति", "संस्कृति"] },
      ],
    },

    // ------------------------------------------------------------------------
    // SANSKRIT — BHASWATI
    // ------------------------------------------------------------------------
    {
      name: "Sanskrit – Bhaswati",
      code: "SAN-BHA11",
      description: "NCERT Sanskrit Textbook for Class XI",
      chapters: [
        { name: "ईशावास्योपनिषद्", topics: ["उपनिषद्", "आत्मज्ञान", "कर्म"] },
        { name: "सूक्तिमौक्तिकम्", topics: ["सूक्ति", "नीति", "जीवन शिक्षा"] },
        { name: "शिशुलालनम्", topics: ["वात्सल्य", "मातृत्व"] },
        { name: "प्रजानुरञ्जको नृपः", topics: ["राजधर्म", "प्रजापालन"] },
        { name: "दौवारिकस्य निष्ठा", topics: ["निष्ठा", "कर्तव्य"] },
        { name: "प्रतीक्षा", topics: ["प्रतीक्षा", "धैर्य"] },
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
    { email: "student11@example.com" },
    {
      name: "Class 11 Student",
      email: "student11@example.com",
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
    // PHYSICS — one note per chapter
    // ================================================================
    {
      subjectCode: "PHY11",
      chapterIndex: 0,
      title: "Units and Measurements – SI Units and Dimensional Analysis",
      content:
        "The International System of Units (SI) has seven base units: metre (length), kilogram (mass), second (time), ampere (current), kelvin (temperature), mole (amount), and candela (luminous intensity). Dimensional analysis checks equation consistency and derives relations. Significant figures indicate measurement precision.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 1,
      title: "Motion in a Straight Line – Kinematic Equations",
      content:
        "For uniformly accelerated motion: v = u + at, s = ut + ½at², v² = u² + 2as. Displacement is the area under the velocity-time graph. Relative velocity: v_AB = v_A – v_B.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 2,
      title: "Motion in a Plane – Projectile and Circular Motion",
      content:
        "Projectile: Range R = u² sin 2θ / g, Maximum height H = u² sin²θ / 2g, Time of flight T = 2u sinθ / g. Uniform circular motion: centripetal acceleration a_c = v²/r = ω²r.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 3,
      title: "Laws of Motion – Newton’s Laws and Friction",
      content:
        "First law (inertia), second law (F = ma), third law (action-reaction). Conservation of momentum: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂. Friction: f_s ≤ μ_s N, f_k = μ_k N.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 4,
      title: "Work, Energy and Power – Work-Energy Theorem",
      content:
        "Work W = F · d cosθ. Work-energy theorem: W_net = ΔK. Power P = W/t. For elastic collisions, kinetic energy is conserved; for inelastic collisions, it is not.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 5,
      title: "Rotational Motion – Torque and Moment of Inertia",
      content:
        "Torque τ = r × F. Angular momentum L = Iω. Moment of inertia I = Σm_i r_i². For a rigid body, τ = Iα. Rolling without slipping: v = ωR.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 6,
      title: "Gravitation – Kepler’s Laws and Escape Speed",
      content:
        "Newton’s law: F = G m₁m₂ / r². Kepler’s laws describe planetary motion. Escape speed v_e = √(2GM/R) ≈ 11.2 km/s for Earth. Orbital velocity v_o = √(GM/r).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 7,
      title: "Mechanical Properties of Solids – Stress and Strain",
      content:
        "Stress = force/area. Strain = change in dimension/original dimension. Hooke’s law: stress ∝ strain (within elastic limit). Young’s modulus Y = (F/A)/(ΔL/L).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 8,
      title: "Mechanical Properties of Fluids – Bernoulli and Viscosity",
      content:
        "Bernoulli’s equation: P + ½ρv² + ρgh = constant. Viscous force F = ηA(dv/dx). Surface tension: force per unit length. Capillary rise h = 2T cosθ / (ρgr).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 9,
      title: "Thermal Properties – Specific Heat and Heat Transfer",
      content:
        "Q = mcΔT. Latent heat L: Q = mL. Conduction: Q/t = kA(ΔT)/L. Stefan’s law: E = σT⁴. Wien’s displacement law: λ_max T = constant.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 10,
      title: "Thermodynamics – First and Second Laws",
      content:
        "First law: ΔU = Q – W. Second law: heat flows spontaneously from hot to cold; entropy of an isolated system never decreases. Isothermal: ΔT = 0. Adiabatic: Q = 0, PV^γ = constant.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 11,
      title: "Kinetic Theory – Ideal Gas Equation",
      content:
        "PV = nRT. Kinetic interpretation of temperature: ½m v_rms² = (3/2) kT. Degrees of freedom: monatomic 3, diatomic 5, polyatomic 6. Law of equipartition: energy per degree of freedom = ½kT.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 12,
      title: "Oscillations – Simple Harmonic Motion",
      content:
        "SHM: x = A sin(ωt + φ), v = Aω cos(ωt + φ), a = –ω²x. Time period of spring: T = 2π√(m/k). Simple pendulum: T = 2π√(L/g). Energy: E = ½kA².",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 13,
      title: "Waves – Wave Equation and Doppler Effect",
      content:
        "Wave speed v = fλ. Progressive wave: y = A sin(kx – ωt). Standing waves on a string: f = (n/2L)√(T/μ). Beats: f_beat = |f₁ – f₂|. Doppler effect: f’ = f (v ± v_o)/(v ∓ v_s).",
      type: NOTE_TYPES.FORMULA,
    },

    // ================================================================
    // CHEMISTRY — one note per chapter
    // ================================================================
    {
      subjectCode: "CHE11",
      chapterIndex: 0,
      title: "Some Basic Concepts – Mole Concept and Stoichiometry",
      content:
        "1 mole = 6.022 × 10²³ particles. Molar mass = mass of 1 mole. Empirical formula = simplest whole-number ratio. Stoichiometric calculations use balanced equations.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 1,
      title: "Structure of Atom – Quantum Numbers",
      content:
        "Principal (n), azimuthal (l), magnetic (m_l), spin (m_s). Pauli exclusion principle: no two electrons can have the same four quantum numbers. Aufbau principle, Hund’s rule, and orbital diagrams.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 2,
      title: "Periodicity – Periodic Trends",
      content:
        "Atomic radius decreases across a period and increases down a group. Ionisation enthalpy increases across a period and decreases down a group. Electron gain enthalpy becomes more negative across a period. Electronegativity increases across a period and decreases down a group.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 3,
      title: "Chemical Bonding – VSEPR and Hybridisation",
      content:
        "VSEPR theory predicts molecular geometry based on electron-pair repulsion. Hybridisation: sp (linear), sp² (trigonal planar), sp³ (tetrahedral), sp³d (trigonal bipyramidal), sp³d² (octahedral). Molecular orbital theory explains paramagnetism of O₂.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 4,
      title: "Thermodynamics – Enthalpy and Gibbs Energy",
      content:
        "ΔH = ΔU + ΔnRT. Hess’s law: enthalpy change is independent of path. Spontaneity: ΔG = ΔH – TΔS. ΔG < 0 spontaneous; ΔG > 0 non-spontaneous; ΔG = 0 equilibrium.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 5,
      title: "Equilibrium – Le Chatelier’s Principle",
      content:
        "K_p = K_c (RT)^Δn. Le Chatelier’s principle: a system at equilibrium shifts to counteract a change in concentration, pressure, or temperature. pH = –log[H⁺]. Buffer: Henderson-Hasselbalch equation.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 6,
      title: "Redox Reactions – Oxidation Number Rules",
      content:
        "Oxidation number rules: free element = 0; monatomic ion = charge; oxygen usually –2; hydrogen usually +1. Balancing redox reactions by half-reaction method (acidic/basic medium).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 7,
      title: "Organic Chemistry – Nomenclature and Isomerism",
      content:
        "IUPAC nomenclature: identify longest chain, functional group, substituents. Isomerism: chain, position, functional, geometrical, optical. Inductive, electromeric, resonance, and hyperconjugation effects.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 8,
      title: "Hydrocarbons – Alkanes, Alkenes, Alkynes",
      content:
        "Alkanes: substitution reactions (halogenation). Alkenes: addition reactions (Markovnikov’s rule, peroxide effect). Alkynes: addition, hydration. Aromatic hydrocarbons: electrophilic substitution (nitration, sulphonation, Friedel-Crafts).",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // BIOLOGY — one note per chapter
    // ================================================================
    {
      subjectCode: "BIO11",
      chapterIndex: 0,
      title: "The Living World – Taxonomy and Systematics",
      content:
        "Taxonomic hierarchy: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species. Binomial nomenclature: genus + species epithet. Taxonomical aids: herbarium, botanical garden, museum, zoological park, key.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 1,
      title: "Biological Classification – Five Kingdoms",
      content:
        "Monera (bacteria, cyanobacteria), Protista (protozoa, algae), Fungi (moulds, mushrooms), Plantae, Animalia. Viruses are non-cellular, infect host cells. Viroids: free RNA without protein coat. Lichens: symbiotic association of algae and fungi.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 2,
      title: "Plant Kingdom – Algae to Angiosperms",
      content:
        "Algae: chlorophyll-bearing, aquatic. Bryophytes: amphibians of plant kingdom. Pteridophytes: first vascular plants. Gymnosperms: naked seeds. Angiosperms: flowering plants with enclosed seeds. Alternation of generations in plants.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 3,
      title: "Animal Kingdom – Phyla Characteristics",
      content:
        "Key phyla: Porifera (sponges), Coelenterata, Ctenophora, Platyhelminthes, Aschelminthes, Annelida, Arthropoda (largest phylum), Mollusca, Echinodermata, Hemichordata, Chordata. Basis: symmetry, coelom, segmentation, notochord.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 4,
      title: "Morphology of Flowering Plants – Root, Stem, Leaf",
      content:
        "Root: tap root, fibrous root. Stem: modifications (rhizome, tuber, bulb). Leaf: venation, phyllotaxy. Inflorescence: racemose, cymose. Flower: parts (calyx, corolla, androecium, gynoecium). Fruit and seed types.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 5,
      title: "Anatomy of Flowering Plants – Tissues and Secondary Growth",
      content:
        "Meristematic tissues (apical, lateral, intercalary). Permanent tissues (parenchyma, collenchyma, sclerenchyma). Vascular bundles: xylem and phloem. Dicot vs monocot anatomy. Secondary growth by vascular cambium and cork cambium.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 6,
      title: "Structural Organisation in Animals – Tissues and Organs",
      content:
        "Epithelial (squamous, cuboidal, columnar), connective (areolar, adipose, bone, cartilage, blood), muscular (skeletal, smooth, cardiac), neural tissue. Study of earthworm, cockroach, and frog: morphology and anatomy.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 7,
      title: "Cell: The Unit of Life – Organelles",
      content:
        "Cell theory. Prokaryotic vs eukaryotic cells. Plasma membrane: fluid mosaic model. Organelles: ER (rough and smooth), Golgi apparatus, lysosomes, mitochondria, plastids, ribosomes. Nucleus: nuclear envelope, chromatin, nucleolus.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 8,
      title: "Biomolecules – Carbohydrates, Proteins, Enzymes",
      content:
        "Carbohydrates: monosaccharides, disaccharides, polysaccharides. Proteins: amino acids, peptide bonds, primary/secondary/tertiary/quaternary structure. Lipids: fats, phospholipids, steroids. Nucleic acids: DNA, RNA. Enzymes: classification, mechanism, factors affecting activity.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 9,
      title: "Cell Cycle and Cell Division – Mitosis and Meiosis",
      content:
        "Cell cycle phases: G₁, S, G₂, M. Mitosis: prophase, metaphase, anaphase, telophase; produces identical cells. Meiosis: two divisions; produces haploid gametes; crossing over and independent assortment create variation.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 10,
      title: "Photosynthesis – Light and Dark Reactions",
      content:
        "Light reaction: photosystems I and II, photolysis of water, ATP and NADPH production. Calvin cycle (C₃): carbon fixation by RuBisCO. C₄ pathway: PEP carboxylase, bundle sheath cells. Photorespiration.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 11,
      title: "Respiration in Plants – Glycolysis and Krebs Cycle",
      content:
        "Glycolysis: glucose → pyruvate, net 2 ATP, 2 NADH. Fermentation: anaerobic, produces ethanol/lactate. Aerobic respiration: Krebs cycle (mitochondrial matrix), electron transport chain (inner membrane), oxidative phosphorylation. Respiratory quotient (RQ).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 12,
      title: "Plant Growth – Regulators and Photoperiodism",
      content:
        "Growth phases: lag, log, stationary. Plant growth regulators: auxins (cell elongation), gibberellins (stem elongation), cytokinins (cell division), abscisic acid (stress hormone), ethylene (ripening). Photoperiodism: short-day, long-day, day-neutral plants. Vernalisation: cold treatment for flowering.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 13,
      title: "Breathing and Exchange of Gases – Human Respiratory System",
      content:
        "Respiratory tract: nostrils → pharynx → larynx → trachea → bronchi → bronchioles → alveoli. Mechanism: inspiration (diaphragm and intercostals contract), expiration (relaxation). Gas exchange by diffusion. Transport of O₂ by haemoglobin, CO₂ as bicarbonate. Disorders: asthma, emphysema, bronchitis.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 14,
      title: "Body Fluids and Circulation – Blood and Heart",
      content:
        "Blood: plasma, RBCs, WBCs, platelets. Blood groups: ABO and Rh. Lymph. Human heart: four chambers, valves. Cardiac cycle: systole and diastole. ECG: P, QRS, T waves. Double circulation.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 15,
      title: "Excretory Products – Urine Formation",
      content:
        "Nephron: glomerular filtration, tubular reabsorption, tubular secretion. Counter-current mechanism (loop of Henle) concentrates urine. Regulation by ADH and aldosterone. Disorders: uraemia, renal calculi, nephritis.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 16,
      title: "Locomotion and Movement – Muscles and Skeleton",
      content:
        "Types of movement: amoeboid, ciliary, muscular. Skeletal muscle: sarcomere, sliding filament theory. Skeleton: axial (skull, vertebral column, ribs, sternum) and appendicular (limbs, girdles). Joints: fibrous, cartilaginous, synovial. Disorders: myasthenia gravis, muscular dystrophy, arthritis, osteoporosis.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 17,
      title: "Neural Control – Neuron and Brain",
      content:
        "Neuron: dendrites, cell body, axon. Resting potential and action potential. Synapse: electrical and chemical. Brain: forebrain (cerebrum, thalamus, hypothalamus), midbrain, hindbrain (cerebellum, medulla, pons). Reflex arc.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 18,
      title: "Chemical Coordination – Endocrine Glands",
      content:
        "Hypothalamus, pituitary (anterior and posterior), thyroid, parathyroid, adrenal (cortex and medulla), pancreas (islets of Langerhans), gonads (testes, ovaries). Hormone action: protein hormones (second messenger), steroid hormones (gene expression).",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // MATHEMATICS — one note per chapter
    // ================================================================
    {
      subjectCode: "MATH11",
      chapterIndex: 0,
      title: "Sets – Operations and Venn Diagrams",
      content:
        "Union (A ∪ B), intersection (A ∩ B), difference (A – B), complement (A’). De Morgan’s laws: (A ∪ B)’ = A’ ∩ B’; (A ∩ B)’ = A’ ∪ B’. n(A ∪ B) = n(A) + n(B) – n(A ∩ B).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 1,
      title: "Relations and Functions – Domain and Range",
      content:
        "Cartesian product A × B = {(a, b) : a ∈ A, b ∈ B}. Relation: subset of A × B. Function: special relation where each input has exactly one output. Domain, co-domain, range.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 2,
      title: "Trigonometric Functions – Identities and Equations",
      content:
        "sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ. Sum and difference formulas. Solution of trigonometric equations: general solution of sinθ = sinα is θ = nπ + (–1)ⁿα.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 3,
      title: "Complex Numbers – Modulus and Conjugate",
      content:
        "z = a + ib. Modulus |z| = √(a² + b²). Conjugate z̄ = a – ib. z z̄ = |z|². Quadratic equation with complex coefficients: roots may be complex.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 4,
      title: "Linear Inequalities – Graphical Solution",
      content:
        "For ax + by ≤ c, plot the line ax + by = c and shade the appropriate half-plane. System of inequalities: common feasible region. Corner-point method for optimisation (introductory).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 5,
      title: "Permutations and Combinations – nPr and nCr",
      content:
        "nPr = n! / (n – r)!. nCr = n! / [r! (n – r)!]. nCr = nC(n–r). nPr = r! × nCr. Applications in arrangement and selection problems.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 6,
      title: "Binomial Theorem – General Term",
      content:
        "(a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ. General term: T_(r+1) = nCr aⁿ⁻ʳ bʳ. Middle term: if n is even, (n/2 + 1)th term; if n is odd, two middle terms.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 7,
      title: "Sequences and Series – AP and GP",
      content:
        "AP: aₙ = a + (n – 1)d, Sₙ = n/2 [2a + (n – 1)d]. GP: aₙ = arⁿ⁻¹, Sₙ = a(1 – rⁿ)/(1 – r) if r ≠ 1. Infinite GP sum = a/(1 – r) if |r| < 1. AM ≥ GM.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 8,
      title: "Straight Lines – Slope and Equations",
      content:
        "Slope m = (y₂ – y₁)/(x₂ – x₁). Point-slope form: y – y₁ = m(x – x₁). Two-point form, slope-intercept form, intercept form, normal form. Distance of point from line: |Ax₀ + By₀ + C| / √(A² + B²).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 9,
      title: "Conic Sections – Standard Equations",
      content:
        "Circle: (x – h)² + (y – k)² = r². Parabola: y² = 4ax. Ellipse: x²/a² + y²/b² = 1 (a > b). Hyperbola: x²/a² – y²/b² = 1. Eccentricity: e < 1 ellipse, e > 1 hyperbola.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 10,
      title: "Three Dimensional Geometry – Coordinates",
      content:
        "Distance between (x₁, y₁, z₁) and (x₂, y₂, z₂): √[(x₂–x₁)² + (y₂–y₁)² + (z₂–z₁)²]. Section formula: [(mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n), (mz₂ + nz₁)/(m+n)].",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 11,
      title: "Limits and Derivatives – Standard Limits",
      content:
        "lim_(x→a) (xⁿ – aⁿ)/(x – a) = n aⁿ⁻¹. lim_(x→0) (sin x)/x = 1. lim_(x→0) (1 – cos x)/x² = ½. Derivative: f’(x) = lim_(h→0) [f(x+h) – f(x)]/h.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 12,
      title: "Statistics – Measures of Dispersion",
      content:
        "Range = max – min. Quartile deviation QD = (Q₃ – Q₁)/2. Mean deviation about mean = Σ|xᵢ – x̄|/n. Variance σ² = Σ(xᵢ – x̄)²/n. Standard deviation σ = √variance.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 13,
      title: "Probability – Axiomatic Approach",
      content:
        "P(S) = 1, P(∅) = 0. For mutually exclusive events A and B: P(A ∪ B) = P(A) + P(B). For any two events: P(A ∪ B) = P(A) + P(B) – P(A ∩ B). Conditional probability: P(A|B) = P(A ∩ B)/P(B).",
      type: NOTE_TYPES.FORMULA,
    },

    // ================================================================
    // ENGLISH — HORNBILL
    // ================================================================
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 0,
      title: "The Portrait of a Lady – Theme and Character",
      content:
        "Khushwant Singh’s grandmother is portrayed as a strong, spiritual, and loving figure. The story explores the generational gap, changing times, and the bond between grandson and grandmother.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 1,
      title: "A Photograph – Nostalgia and Mortality",
      content:
        "Shirley Toulson’s poem reflects on a photograph of her mother at the beach. The poem explores nostalgia, the passage of time, and the inevitability of mortality.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 2,
      title: "We’re Not Afraid to Die... – Courage and Teamwork",
      content:
        "Gordon Cook’s account of a family’s survival at sea. The story highlights courage, teamwork, determination, and the will to live.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 3,
      title: "Discovering Tut – Archaeology and Mystery",
      content:
        "A.R. Williams’ account of the discovery and investigation of Tutankhamun’s tomb. The chapter explores archaeology, history, and the mystery surrounding the pharaoh’s death.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 4,
      title: "The Laburnum Top – Nature and Symbolism",
      content:
        "Ted Hughes’ poem describes a laburnum tree and a goldfinch. The poem uses vivid imagery to celebrate nature’s vitality and the symbiotic relationship between tree and bird.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 5,
      title: "The Voice of the Rain – Nature’s Cycle",
      content:
        "Walt Whitman personifies rain, which explains its origin and purpose. The poem celebrates the cyclical nature of water and its role in sustaining life.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 6,
      title: "The Ailing Planet – Environmental Concerns",
      content:
        "Nani Palkhivala discusses the deteriorating health of the planet and the role of the Green Movement. The chapter urges sustainable development and environmental responsibility.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 7,
      title: "Childhood – Loss of Innocence",
      content:
        "Markus Natten’s poem reflects on the transition from childhood to adulthood. The poet wonders when innocence is replaced by hypocrisy and self-consciousness.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 8,
      title: "The Adventure – History and Parallel Worlds",
      content:
        "Jayant Narlikar’s science fiction story explores the idea of parallel universes and historical alternatives. The protagonist experiences a different version of history.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 9,
      title: "Silk Road – Travel and Culture",
      content:
        "Nick Middleton’s travelogue describes his journey along the Silk Road. The chapter highlights cultural diversity, hospitality, and the challenges of travel.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 10,
      title: "Father to Son – Generation Gap",
      content:
        "Elizabeth Jennings’ poem explores the emotional distance between a father and his son. The poem depicts the pain of miscommunication and the desire for reconciliation.",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // ENGLISH — SNAPSHOTS
    // ================================================================
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 0,
      title: "The Summer of the Beautiful White Horse – Innocence",
      content:
        "William Saroyan’s story about two Armenian boys who borrow a horse. The story explores innocence, family honour, and the lessons of childhood.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 1,
      title: "The Address – Memory and Identity",
      content:
        "Marga Minco’s story about a woman searching for her past. The address symbolises lost identity and the haunting effects of war.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 2,
      title: "Mother’s Day – Family and Humour",
      content:
        "J.B. Priestley’s play satirises the neglect of mothers. The humorous role reversal highlights the importance of recognising a mother’s contributions.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 3,
      title: "Birth – Life and Death",
      content:
        "A.J. Cronin’s story about a doctor’s struggle to save a newborn and its mother. The chapter explores medical ethics, compassion, and the miracle of life.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 4,
      title: "The Tale of Melon City – Justice and Absurdity",
      content:
        "Vikram Seth’s poem satirises the justice system through an absurd tale of a king who is hanged for a trivial offence. The poem highlights the irrationality of blind justice.",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // HINDI — AROH
    // ================================================================
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 0,
      title: "मियाँ नसीरुद्दीन – व्यंग्य और सामाजिक चेतना",
      content:
        "कृष्णा सोबती की कहानी ‘मियाँ नसीरुद्दीन’ सामाजिक विडंबनाओं और मानवीय संवेदनाओं पर व्यंग्य करती है। यह पितृसत्तात्मक समाज में एक स्त्री की स्थिति को उजागर करती है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 1,
      title: "अपू के साथ ढाई साल – संस्मरण",
      content:
        "सत्यजित राय का संस्मरण ‘अपू के साथ ढाई साल’ फिल्म निर्माण के अनुभवों का वर्णन करता है। यह सृजनात्मक प्रक्रिया और मानवीय संबंधों को दर्शाता है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 2,
      title: "गलता लोहा – जाति और शिक्षा",
      content:
        "शेखर जोशी की कहानी ‘गलता लोहा’ जातिगत भेदभाव और शिक्षा के माध्यम से सामाजिक परिवर्तन की संभावनाओं को दर्शाती है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 3,
      title: "स्पीति में बारिश – यात्रा वृत्तांत",
      content:
        "कृष्णनाथ का यात्रा-वृत्तांत ‘स्पीति में बारिश’ हिमालय के दुर्गम क्षेत्र स्पीति की भौगोलिक और सांस्कृतिक विशेषताओं का चित्रण करता है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 8,
      title: "कबीर – नीति और भक्ति",
      content:
        "कबीर की रचनाओं में नीति, भक्ति और सामाजिक समरसता का संदेश है। वे आडंबर, जाति-भेद और पाखंड का विरोध करते हैं।",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // HINDI — VITAN
    // ================================================================
    {
      subjectCode: "HIN-VIT11",
      chapterIndex: 0,
      title: "भारत माता – देशभक्ति",
      content:
        "जवाहरलाल नेहरू का निबंध ‘भारत माता’ राष्ट्रीय एकता और विविधता में एकता का संदेश देता है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-VIT11",
      chapterIndex: 1,
      title: "राजस्थान की रजत बूँदें – जल संरक्षण",
      content:
        "यह पाठ राजस्थान की पारंपरिक जल संरक्षण प्रणालियों और तकनीकों का वर्णन करता है।",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // SANSKRIT — BHASWATI
    // ================================================================
    {
      subjectCode: "SAN-BHA11",
      chapterIndex: 0,
      title: "ईशावास्योपनिषद् – आत्मज्ञान",
      content:
        "ईशावास्योपनिषद् में आत्मज्ञान, कर्म और ईश्वर-चिंतन का उपदेश दिया गया है। यह जीवन और मृत्यु के रहस्य को उजागर करता है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "SAN-BHA11",
      chapterIndex: 1,
      title: "सूक्तिमौक्तिकम् – नीति और जीवन शिक्षा",
      content:
        "सूक्तियाँ जीवन में नीति, सदाचार और विवेक का महत्व बताती हैं।",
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
// SECTION 6 — QUESTIONS (MCQ, Short Answer, Long Answer)
// ============================================================================

async function seedQuestions(
  orgId: mongoose.Types.ObjectId,
  subjects: { subject: ISubject; chapters: IChapter[] }[]
) {
  const questionSamples = [
    // ================================================================
    // PHYSICS — 3 questions per chapter
    // ================================================================
    // Chapter 1 — Units and Measurements
    {
      subjectCode: "PHY11",
      chapterIndex: 0,
      text: "The SI unit of luminous intensity is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Candela", "Lumen", "Lux", "Watt"],
      correctAnswer: "Candela",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 0,
      text: "Write the dimensions of force.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "[MLT⁻²]",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 0,
      text: "Explain the principle of dimensional analysis and its limitations.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Dimensional analysis checks the consistency of physical equations and derives relations between quantities. Limitations: cannot determine dimensionless constants, cannot be used for trigonometric, exponential, or logarithmic functions, and fails when quantities depend on more than three fundamental dimensions.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 2 — Motion in a Straight Line
    {
      subjectCode: "PHY11",
      chapterIndex: 1,
      text: "The area under a velocity-time graph gives:",
      type: QUESTION_TYPES.MCQ,
      options: ["Acceleration", "Displacement", "Force", "Momentum"],
      correctAnswer: "Displacement",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 1,
      text: "A car accelerates uniformly from 18 km/h to 36 km/h in 5 s. Find its acceleration.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "u = 5 m/s, v = 10 m/s, t = 5 s. a = (v – u)/t = (10 – 5)/5 = 1 m/s².",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 1,
      text: "Derive the equation v² = u² + 2as for uniformly accelerated motion using the velocity-time graph.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Area under v-t graph = displacement s = ½(u + v)t. From v = u + at, t = (v – u)/a. Substituting, s = ½(u + v)(v – u)/a = (v² – u²)/2a. Therefore, v² = u² + 2as.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 3 — Motion in a Plane
    {
      subjectCode: "PHY11",
      chapterIndex: 2,
      text: "The maximum range of a projectile is achieved when the angle of projection is:",
      type: QUESTION_TYPES.MCQ,
      options: ["30°", "45°", "60°", "90°"],
      correctAnswer: "45°",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 2,
      text: "A ball is thrown horizontally with a speed of 10 m/s from a height of 20 m. Find the time of flight (g = 10 m/s²).",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "h = ½gt² → 20 = ½ × 10 × t² → t = 2 s.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 2,
      text: "Derive expressions for the time of flight, maximum height, and range of a projectile.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "For projectile with initial speed u at angle θ: Time of flight T = 2u sinθ/g. Maximum height H = u² sin²θ / 2g. Range R = u² sin 2θ / g.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 4 — Laws of Motion
    {
      subjectCode: "PHY11",
      chapterIndex: 3,
      text: "Newton’s second law of motion gives the measure of:",
      type: QUESTION_TYPES.MCQ,
      options: ["Force", "Momentum", "Energy", "Power"],
      correctAnswer: "Force",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 3,
      text: "State the law of conservation of momentum.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "In the absence of an external force, the total momentum of an isolated system remains constant.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 3,
      text: "Explain the concept of friction and derive the expression for the maximum static friction.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Friction is the opposing force between surfaces in contact. Maximum static friction f_s(max) = μ_s N, where μ_s is the coefficient of static friction and N is the normal reaction.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 5 — Work, Energy and Power
    {
      subjectCode: "PHY11",
      chapterIndex: 4,
      text: "The work done by a force is zero when the angle between force and displacement is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0°", "45°", "90°", "180°"],
      correctAnswer: "90°",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 4,
      text: "State the work-energy theorem.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The net work done on a body equals the change in its kinetic energy.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 4,
      text: "Distinguish between elastic and inelastic collisions.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "In elastic collisions, both momentum and kinetic energy are conserved. In inelastic collisions, momentum is conserved but kinetic energy is not; some energy is lost as heat, sound, or deformation.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 6 — Rotational Motion
    {
      subjectCode: "PHY11",
      chapterIndex: 5,
      text: "The moment of inertia of a uniform disc of mass M and radius R about its central axis is:",
      type: QUESTION_TYPES.MCQ,
      options: ["½MR²", "MR²", "⅔MR²", "⅕MR²"],
      correctAnswer: "½MR²",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 5,
      text: "Define torque and write its expression.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Torque τ = r × F = rF sinθ, where θ is the angle between r and F.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 5,
      text: "Derive the relation between torque and angular acceleration for a rigid body.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "For a rigid body rotating about a fixed axis, τ = Iα, where I is the moment of inertia and α is the angular acceleration. Derivation from Newton’s second law for each particle and summing over all particles.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 7 — Gravitation
    {
      subjectCode: "PHY11",
      chapterIndex: 6,
      text: "The value of acceleration due to gravity on Earth’s surface is approximately:",
      type: QUESTION_TYPES.MCQ,
      options: ["9.8 m/s²", "8.9 m/s²", "10.8 m/s²", "9.0 m/s²"],
      correctAnswer: "9.8 m/s²",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 6,
      text: "Define escape velocity.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Escape velocity is the minimum speed required for a body to escape Earth’s gravitational field without further propulsion: v_e = √(2GM/R) ≈ 11.2 km/s.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 6,
      text: "State and explain Kepler’s laws of planetary motion.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "1) Law of orbits: planets move in elliptical orbits with the Sun at one focus. 2) Law of areas: the line joining the planet to the Sun sweeps equal areas in equal times. 3) Law of periods: T² ∝ a³, where T is the period and a is the semi-major axis.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 8 — Mechanical Properties of Solids
    {
      subjectCode: "PHY11",
      chapterIndex: 7,
      text: "Hooke’s law is valid up to the:",
      type: QUESTION_TYPES.MCQ,
      options: ["Yield point", "Elastic limit", "Breaking point", "Proportional limit"],
      correctAnswer: "Proportional limit",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 7,
      text: "Define Young’s modulus.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Young’s modulus Y = (F/A)/(ΔL/L), where F is the force, A is the cross-sectional area, ΔL is the change in length, and L is the original length.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 7,
      text: "Explain stress-strain curve for a metallic wire.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "The curve shows: proportional limit (Hooke’s law), elastic limit (yield point), plastic region, and breaking point. The slope of the initial linear portion gives Young’s modulus.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Mechanical Properties of Fluids
    {
      subjectCode: "PHY11",
      chapterIndex: 8,
      text: "Bernoulli’s principle is based on the conservation of:",
      type: QUESTION_TYPES.MCQ,
      options: ["Mass", "Momentum", "Energy", "Charge"],
      correctAnswer: "Energy",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 8,
      text: "State Bernoulli’s equation.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "P + ½ρv² + ρgh = constant.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 8,
      text: "Explain the concept of surface tension and its applications.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Surface tension is the force per unit length acting along the surface of a liquid. Applications: capillary rise, formation of drops, insect walking on water, detergents reducing surface tension.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 10 — Thermal Properties of Matter
    {
      subjectCode: "PHY11",
      chapterIndex: 9,
      text: "The SI unit of specific heat capacity is:",
      type: QUESTION_TYPES.MCQ,
      options: ["J/kg·K", "J/K", "cal/g·°C", "W/m·K"],
      correctAnswer: "J/kg·K",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 9,
      text: "Define latent heat of fusion.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Latent heat of fusion is the amount of heat required to change 1 kg of a solid into liquid at its melting point without change in temperature.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 9,
      text: "Explain the three modes of heat transfer.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Conduction: heat transfer through direct contact (solids). Convection: heat transfer by bulk movement of fluid. Radiation: heat transfer via electromagnetic waves (no medium required).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 11 — Thermodynamics
    {
      subjectCode: "PHY11",
      chapterIndex: 10,
      text: "The first law of thermodynamics is based on the conservation of:",
      type: QUESTION_TYPES.MCQ,
      options: ["Mass", "Energy", "Momentum", "Entropy"],
      correctAnswer: "Energy",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 10,
      text: "State the first law of thermodynamics.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "ΔU = Q – W, where ΔU is the change in internal energy, Q is heat added, and W is work done by the system.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 10,
      text: "Distinguish between isothermal and adiabatic processes.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Isothermal: temperature constant (ΔT = 0), heat exchange occurs, work done = nRT ln(V₂/V₁). Adiabatic: no heat exchange (Q = 0), temperature changes, work done = (P₁V₁ – P₂V₂)/(γ – 1).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 12 — Kinetic Theory
    {
      subjectCode: "PHY11",
      chapterIndex: 11,
      text: "The average kinetic energy of a gas molecule is proportional to:",
      type: QUESTION_TYPES.MCQ,
      options: ["Pressure", "Volume", "Absolute temperature", "Number of moles"],
      correctAnswer: "Absolute temperature",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 11,
      text: "State the law of equipartition of energy.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "In thermal equilibrium, each degree of freedom contributes ½kT to the average energy of a molecule.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 11,
      text: "Derive the expression for the pressure exerted by an ideal gas using kinetic theory.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "P = (1/3) ρ v_rms² = (1/3) (mN/V) v_rms². Derivation from momentum transfer of molecules colliding with walls.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 13 — Oscillations
    {
      subjectCode: "PHY11",
      chapterIndex: 12,
      text: "In simple harmonic motion, the acceleration is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Constant", "Proportional to displacement", "Inversely proportional to displacement", "Zero"],
      correctAnswer: "Proportional to displacement",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 12,
      text: "Write the expression for the time period of a simple pendulum.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "T = 2π√(L/g).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 12,
      text: "Derive the expression for the total energy of a particle in SHM.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Potential energy U = ½kx², kinetic energy K = ½mv² = ½k(A² – x²). Total energy E = K + U = ½kA² = ½mω²A², constant.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 14 — Waves
    {
      subjectCode: "PHY11",
      chapterIndex: 13,
      text: "The speed of a wave is given by:",
      type: QUESTION_TYPES.MCQ,
      options: ["v = fλ", "v = f/λ", "v = λ/f", "v = f²λ"],
      correctAnswer: "v = fλ",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 13,
      text: "What are beats?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Beats are the periodic variations in the intensity of sound heard when two sound waves of slightly different frequencies interfere. Beat frequency = |f₁ – f₂|.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY11",
      chapterIndex: 13,
      text: "Explain the Doppler effect and derive the expression for apparent frequency.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Doppler effect: the apparent change in frequency due to relative motion between source and observer. f’ = f (v ± v_o)/(v ∓ v_s), where v_o is observer speed and v_s is source speed.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // ================================================================
    // CHEMISTRY — 2–3 questions per chapter
    // ================================================================
    // Chapter 1 — Some Basic Concepts
    {
      subjectCode: "CHE11",
      chapterIndex: 0,
      text: "The number of moles in 22 g of CO₂ is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0.5", "1", "2", "4"],
      correctAnswer: "0.5",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 0,
      text: "Define mole concept.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "A mole is the amount of substance that contains as many elementary entities as there are atoms in 12 g of carbon-12 (Avogadro’s number, 6.022 × 10²³).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 0,
      text: "Explain the laws of chemical combination.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Law of conservation of mass, law of definite proportions, law of multiple proportions, Gay-Lussac’s law of gaseous volumes, and Avogadro’s law.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 2 — Structure of Atom
    {
      subjectCode: "CHE11",
      chapterIndex: 1,
      text: "The maximum number of electrons in a subshell with l = 2 is:",
      type: QUESTION_TYPES.MCQ,
      options: ["2", "6", "10", "14"],
      correctAnswer: "10",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 1,
      text: "State Pauli’s exclusion principle.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "No two electrons in an atom can have the same set of all four quantum numbers.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 1,
      text: "Explain Bohr’s model of the hydrogen atom and its limitations.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Bohr proposed that electrons revolve in quantised orbits without radiating energy. Energy of nth orbit: E_n = –13.6/n² eV. Limitations: fails for multi-electron atoms, does not explain fine structure, contradicts Heisenberg’s uncertainty principle.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 3 — Classification of Elements
    {
      subjectCode: "CHE11",
      chapterIndex: 2,
      text: "The modern periodic law states that properties of elements are periodic functions of their:",
      type: QUESTION_TYPES.MCQ,
      options: ["Atomic mass", "Atomic number", "Valence electrons", "Electronegativity"],
      correctAnswer: "Atomic number",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 2,
      text: "Define ionisation enthalpy.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Ionisation enthalpy is the minimum energy required to remove an electron from an isolated gaseous atom in its ground state.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 2,
      text: "Discuss the periodic trends in atomic radius, ionisation enthalpy, and electronegativity.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Atomic radius decreases across a period and increases down a group. Ionisation enthalpy increases across a period and decreases down a group. Electronegativity increases across a period and decreases down a group.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 4 — Chemical Bonding
    {
      subjectCode: "CHE11",
      chapterIndex: 3,
      text: "The shape of a molecule with sp³ hybridisation is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Linear", "Trigonal planar", "Tetrahedral", "Octahedral"],
      correctAnswer: "Tetrahedral",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 3,
      text: "State VSEPR theory.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "VSEPR theory states that the shape of a molecule is determined by the repulsion between electron pairs (bonding and lone pairs) around the central atom.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 3,
      text: "Explain the formation of a hydrogen bond with examples.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Hydrogen bond forms between a hydrogen atom covalently bonded to a highly electronegative atom (F, O, N) and another electronegative atom. Examples: HF, H₂O, NH₃. Types: intermolecular and intramolecular.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 5 — Thermodynamics (Chemistry)
    {
      subjectCode: "CHE11",
      chapterIndex: 4,
      text: "The first law of thermodynamics is a statement of:",
      type: QUESTION_TYPES.MCQ,
      options: ["Conservation of mass", "Conservation of energy", "Entropy", "Free energy"],
      correctAnswer: "Conservation of energy",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 4,
      text: "Define enthalpy.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Enthalpy H = U + PV, where U is internal energy, P is pressure, and V is volume.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 4,
      text: "State Hess’s law of constant heat summation.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The enthalpy change of a reaction is the same whether it occurs in one step or multiple steps.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 6 — Equilibrium (Chemistry)
    {
      subjectCode: "CHE11",
      chapterIndex: 5,
      text: "Le Chatelier’s principle is related to:",
      type: QUESTION_TYPES.MCQ,
      options: ["Reaction rate", "Equilibrium shift", "Enthalpy", "Entropy"],
      correctAnswer: "Equilibrium shift",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 5,
      text: "Define pH.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "pH = –log[H⁺].",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 5,
      text: "Explain the common ion effect with an example.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "The common ion effect is the suppression of ionisation of a weak electrolyte by adding a strong electrolyte that shares a common ion. Example: adding HCl to acetic acid decreases the ionisation of acetic acid.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 7 — Redox Reactions
    {
      subjectCode: "CHE11",
      chapterIndex: 6,
      text: "The oxidation number of Mn in KMnO₄ is:",
      type: QUESTION_TYPES.MCQ,
      options: ["+2", "+4", "+7", "+6"],
      correctAnswer: "+7",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 6,
      text: "Define oxidation and reduction in terms of electron transfer.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Oxidation: loss of electrons. Reduction: gain of electrons.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 8 — Organic Chemistry
    {
      subjectCode: "CHE11",
      chapterIndex: 7,
      text: "The IUPAC name of CH₃CH₂CH₂OH is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Propan-1-ol", "Propan-2-ol", "Butan-1-ol", "Ethanol"],
      correctAnswer: "Propan-1-ol",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 7,
      text: "Define isomerism.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Isomerism is the phenomenon in which compounds have the same molecular formula but different structures or spatial arrangements.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 7,
      text: "Explain the inductive effect with an example.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "The inductive effect is the permanent polarisation of a covalent bond due to the electronegativity difference between atoms. Example: in CH₃CH₂Cl, the C–Cl bond is polarised, and the effect is transmitted through the chain.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Hydrocarbons
    {
      subjectCode: "CHE11",
      chapterIndex: 8,
      text: "Markovnikov’s rule is applicable to:",
      type: QUESTION_TYPES.MCQ,
      options: ["Alkanes", "Alkenes", "Alkynes", "Aromatic compounds"],
      correctAnswer: "Alkenes",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 8,
      text: "State Markovnikov’s rule.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "In the addition of HX to an unsymmetrical alkene, the hydrogen atom adds to the carbon atom with more hydrogen atoms, and the halogen adds to the carbon with fewer hydrogen atoms.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "CHE11",
      chapterIndex: 8,
      text: "Explain the mechanism of electrophilic substitution in benzene.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Electrophile attacks the benzene ring to form a carbocation intermediate (arenium ion), which then loses a proton to restore aromaticity. Examples: nitration, sulphonation, Friedel-Crafts alkylation/acylation.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // ================================================================
    // BIOLOGY — 2 questions per chapter
    // ================================================================
    // Chapter 1 — The Living World
    {
      subjectCode: "BIO11",
      chapterIndex: 0,
      text: "The correct sequence of taxonomic hierarchy is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Kingdom → Phylum → Class → Order → Family → Genus → Species", "Kingdom → Class → Phylum → Order → Family → Genus → Species", "Species → Genus → Family → Order → Class → Phylum → Kingdom", "Phylum → Kingdom → Class → Order → Family → Genus → Species"],
      correctAnswer: "Kingdom → Phylum → Class → Order → Family → Genus → Species",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 0,
      text: "Define binomial nomenclature.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Binomial nomenclature is the system of naming organisms with two words: genus and species epithet (e.g., Homo sapiens).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 2 — Biological Classification
    {
      subjectCode: "BIO11",
      chapterIndex: 1,
      text: "Which kingdom includes unicellular eukaryotes?",
      type: QUESTION_TYPES.MCQ,
      options: ["Monera", "Protista", "Fungi", "Plantae"],
      correctAnswer: "Protista",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 1,
      text: "What are viroids?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Viroids are infectious agents composed of free RNA without a protein coat.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 3 — Plant Kingdom
    {
      subjectCode: "BIO11",
      chapterIndex: 2,
      text: "Bryophytes are called amphibians of the plant kingdom because:",
      type: QUESTION_TYPES.MCQ,
      options: ["They live in water", "They need water for reproduction", "They are aquatic", "They have vascular tissue"],
      correctAnswer: "They need water for reproduction",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 2,
      text: "Differentiate between gymnosperms and angiosperms.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Gymnosperms have naked seeds (no ovary wall), while angiosperms have seeds enclosed within fruits (ovary wall).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 4 — Animal Kingdom
    {
      subjectCode: "BIO11",
      chapterIndex: 3,
      text: "Which phylum is the largest in the animal kingdom?",
      type: QUESTION_TYPES.MCQ,
      options: ["Mollusca", "Arthropoda", "Chordata", "Annelida"],
      correctAnswer: "Arthropoda",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 3,
      text: "What is the basis of classification of animals?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Symmetry, coelom, segmentation, notochord, germ layers, and body plan.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 5 — Morphology of Flowering Plants
    {
      subjectCode: "BIO11",
      chapterIndex: 4,
      text: "The arrangement of leaves on a stem is called:",
      type: QUESTION_TYPES.MCQ,
      options: ["Venation", "Phyllotaxy", "Inflorescence", "Aestivation"],
      correctAnswer: "Phyllotaxy",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 4,
      text: "Describe the parts of a flower.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Calyx (sepals), corolla (petals), androecium (stamens), gynoecium (carpels).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 6 — Anatomy of Flowering Plants
    {
      subjectCode: "BIO11",
      chapterIndex: 5,
      text: "Vascular bundles are absent in:",
      type: QUESTION_TYPES.MCQ,
      options: ["Dicots", "Monocots", "Bryophytes", "Pteridophytes"],
      correctAnswer: "Bryophytes",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 5,
      text: "What is secondary growth?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Secondary growth is the increase in girth of the plant due to the activity of vascular cambium and cork cambium.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 7 — Structural Organisation in Animals
    {
      subjectCode: "BIO11",
      chapterIndex: 6,
      text: "Which tissue connects muscle to bone?",
      type: QUESTION_TYPES.MCQ,
      options: ["Ligament", "Tendon", "Cartilage", "Areolar tissue"],
      correctAnswer: "Tendon",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 6,
      text: "Describe the structure of a neuron.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Neuron has dendrites (receive signals), cell body (metabolic centre), and axon (transmits signals).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 8 — Cell: The Unit of Life
    {
      subjectCode: "BIO11",
      chapterIndex: 7,
      text: "The powerhouse of the cell is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
      correctAnswer: "Mitochondria",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 7,
      text: "Explain the fluid mosaic model of the plasma membrane.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "The plasma membrane is a lipid bilayer with embedded proteins. Lipids are arranged with hydrophilic heads outward and hydrophobic tails inward. Proteins are either peripheral or integral, giving the membrane a mosaic appearance.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Biomolecules
    {
      subjectCode: "BIO11",
      chapterIndex: 8,
      text: "Enzymes are chemically:",
      type: QUESTION_TYPES.MCQ,
      options: ["Carbohydrates", "Proteins", "Lipids", "Nucleic acids"],
      correctAnswer: "Proteins",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 8,
      text: "What are the factors affecting enzyme activity?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Temperature, pH, substrate concentration, and enzyme concentration.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 10 — Cell Cycle and Cell Division
    {
      subjectCode: "BIO11",
      chapterIndex: 9,
      text: "Meiosis produces:",
      type: QUESTION_TYPES.MCQ,
      options: ["Diploid cells", "Haploid cells", "Identical cells", "Tetraploid cells"],
      correctAnswer: "Haploid cells",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 9,
      text: "Differentiate between mitosis and meiosis.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Mitosis: one division, produces two identical diploid cells, for growth and repair. Meiosis: two divisions, produces four genetically diverse haploid cells, for gamete formation.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 11 — Photosynthesis
    {
      subjectCode: "BIO11",
      chapterIndex: 10,
      text: "The site of light reaction in chloroplast is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Stroma", "Thylakoid membrane", "Outer membrane", "Intermembrane space"],
      correctAnswer: "Thylakoid membrane",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 10,
      text: "Explain the Calvin cycle.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Calvin cycle occurs in the stroma: carbon fixation (CO₂ + RuBP → 3-PGA by RuBisCO), reduction (3-PGA → G3P using ATP and NADPH), and regeneration of RuBP. One glucose requires six turns.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 12 — Respiration in Plants
    {
      subjectCode: "BIO11",
      chapterIndex: 11,
      text: "Glycolysis occurs in the:",
      type: QUESTION_TYPES.MCQ,
      options: ["Mitochondria", "Cytoplasm", "Nucleus", "Chloroplast"],
      correctAnswer: "Cytoplasm",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 11,
      text: "What is the respiratory quotient (RQ)?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "RQ = volume of CO₂ evolved / volume of O₂ consumed.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 13 — Plant Growth and Development
    {
      subjectCode: "BIO11",
      chapterIndex: 12,
      text: "The hormone responsible for cell elongation is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Cytokinin", "Auxin", "Gibberellin", "Abscisic acid"],
      correctAnswer: "Auxin",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 12,
      text: "Define photoperiodism.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Photoperiodism is the response of plants to the duration of light and dark periods, affecting flowering.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 14 — Breathing and Exchange of Gases
    {
      subjectCode: "BIO11",
      chapterIndex: 13,
      text: "The exchange of gases in the lungs occurs in the:",
      type: QUESTION_TYPES.MCQ,
      options: ["Bronchi", "Bronchioles", "Alveoli", "Trachea"],
      correctAnswer: "Alveoli",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 13,
      text: "Explain the mechanism of breathing.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Inspiration: diaphragm contracts and flattens, intercostal muscles contract, rib cage moves up and out, increasing thoracic volume and decreasing pressure, air rushes in. Expiration: diaphragm relaxes, intercostals relax, thoracic volume decreases, pressure increases, air is pushed out.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 15 — Body Fluids and Circulation
    {
      subjectCode: "BIO11",
      chapterIndex: 14,
      text: "The blood group with no antigens on RBCs is:",
      type: QUESTION_TYPES.MCQ,
      options: ["A", "B", "AB", "O"],
      correctAnswer: "O",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 14,
      text: "Draw a labelled diagram of the human heart.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Diagram showing four chambers: right atrium, right ventricle, left atrium, left ventricle, valves (tricuspid, bicuspid, semilunar), aorta, pulmonary artery, pulmonary vein, vena cava.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 16 — Excretory Products
    {
      subjectCode: "BIO11",
      chapterIndex: 15,
      text: "The functional unit of the kidney is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Neuron", "Nephron", "Alveolus", "Villus"],
      correctAnswer: "Nephron",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 15,
      text: "Explain the process of urine formation.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "1) Glomerular filtration: blood pressure forces water and small solutes into Bowman’s capsule. 2) Tubular reabsorption: useful substances (glucose, amino acids, water, ions) reabsorbed into blood. 3) Tubular secretion: waste products (H⁺, K⁺, ammonia) secreted into filtrate. 4) Concentration of urine by counter-current mechanism.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 17 — Locomotion and Movement
    {
      subjectCode: "BIO11",
      chapterIndex: 16,
      text: "The sliding filament theory explains:",
      type: QUESTION_TYPES.MCQ,
      options: ["Bone growth", "Muscle contraction", "Nerve impulse", "Digestion"],
      correctAnswer: "Muscle contraction",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 16,
      text: "Name the types of joints with examples.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Fibrous (skull sutures), cartilaginous (between vertebrae), synovial (knee, elbow).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 18 — Neural Control and Coordination
    {
      subjectCode: "BIO11",
      chapterIndex: 17,
      text: "The part of the brain that controls balance and coordination is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
      correctAnswer: "Cerebellum",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 17,
      text: "Explain the reflex arc.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Reflex arc: receptor → sensory neuron → spinal cord (integration centre) → motor neuron → effector muscle/gland.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 19 — Chemical Coordination
    {
      subjectCode: "BIO11",
      chapterIndex: 18,
      text: "Insulin is secreted by:",
      type: QUESTION_TYPES.MCQ,
      options: ["Alpha cells of pancreas", "Beta cells of pancreas", "Thyroid", "Adrenal cortex"],
      correctAnswer: "Beta cells of pancreas",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO11",
      chapterIndex: 18,
      text: "List the hormones secreted by the pituitary gland.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Anterior pituitary: GH, TSH, ACTH, FSH, LH, prolactin. Posterior pituitary: oxytocin, vasopressin (ADH).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // MATHEMATICS — 2–3 questions per chapter
    // ================================================================
    // Chapter 1 — Sets
    {
      subjectCode: "MATH11",
      chapterIndex: 0,
      text: "If A = {1, 2, 3} and B = {3, 4}, then A ∪ B is:",
      type: QUESTION_TYPES.MCQ,
      options: ["{1, 2, 3, 4}", "{3}", "{1, 2}", "{4}"],
      correctAnswer: "{1, 2, 3, 4}",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 0,
      text: "State De Morgan’s laws.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "(A ∪ B)’ = A’ ∩ B’ and (A ∩ B)’ = A’ ∪ B’.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 2 — Relations and Functions
    {
      subjectCode: "MATH11",
      chapterIndex: 1,
      text: "The domain of the function f(x) = 1/(x – 2) is:",
      type: QUESTION_TYPES.MCQ,
      options: ["R", "R – {2}", "R – {0}", "R – {1}"],
      correctAnswer: "R – {2}",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 1,
      text: "Define a function.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "A function is a relation from a set A to a set B in which each element of A is related to exactly one element of B.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 3 — Trigonometric Functions
    {
      subjectCode: "MATH11",
      chapterIndex: 2,
      text: "The value of sin 30° + cos 60° is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0", "1", "1/2", "2"],
      correctAnswer: "1",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 2,
      text: "Prove that sin²θ + cos²θ = 1.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "In a right triangle with hypotenuse r and legs x, y: sinθ = y/r, cosθ = x/r. sin²θ + cos²θ = (y² + x²)/r² = r²/r² = 1 (by Pythagoras theorem).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 4 — Complex Numbers
    {
      subjectCode: "MATH11",
      chapterIndex: 3,
      text: "The modulus of z = 3 + 4i is:",
      type: QUESTION_TYPES.MCQ,
      options: ["3", "4", "5", "7"],
      correctAnswer: "5",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 3,
      text: "Find the roots of x² + 4 = 0.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "x = ±2i.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 5 — Linear Inequalities
    {
      subjectCode: "MATH11",
      chapterIndex: 4,
      text: "Solve: 3x – 5 < 7.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "3x < 12 → x < 4.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 4,
      text: "The graph of a linear inequality in two variables is a:",
      type: QUESTION_TYPES.MCQ,
      options: ["Line", "Half-plane", "Circle", "Parabola"],
      correctAnswer: "Half-plane",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 6 — Permutations and Combinations
    {
      subjectCode: "MATH11",
      chapterIndex: 5,
      text: "The value of 5P3 is:",
      type: QUESTION_TYPES.MCQ,
      options: ["60", "20", "120", "10"],
      correctAnswer: "60",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 5,
      text: "In how many ways can 4 letters be selected from 7 letters?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "7C4 = 35.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 7 — Binomial Theorem
    {
      subjectCode: "MATH11",
      chapterIndex: 6,
      text: "The middle term in the expansion of (a + b)⁴ is:",
      type: QUESTION_TYPES.MCQ,
      options: ["T₂", "T₃", "T₄", "T₅"],
      correctAnswer: "T₃",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 6,
      text: "Find the coefficient of x³ in (x + 2)⁵.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "5C3 × 2² = 10 × 4 = 40.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 8 — Sequences and Series
    {
      subjectCode: "MATH11",
      chapterIndex: 7,
      text: "The sum of the first n natural numbers is:",
      type: QUESTION_TYPES.MCQ,
      options: ["n(n+1)/2", "n²", "n(n–1)/2", "n(n+1)(2n+1)/6"],
      correctAnswer: "n(n+1)/2",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 7,
      text: "Find the sum of the GP: 2 + 6 + 18 + … to 5 terms.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "a = 2, r = 3, n = 5. S₅ = 2(3⁵ – 1)/(3 – 1) = 2(243 – 1)/2 = 242.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Straight Lines
    {
      subjectCode: "MATH11",
      chapterIndex: 8,
      text: "The slope of the line passing through (1, 2) and (3, 4) is:",
      type: QUESTION_TYPES.MCQ,
      options: ["1", "2", "0.5", "–1"],
      correctAnswer: "1",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 8,
      text: "Find the distance of the point (3, 4) from the line 3x + 4y = 12.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "|3(3) + 4(4) – 12| / 5 = |9 + 16 – 12| / 5 = 13/5 units.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 10 — Conic Sections
    {
      subjectCode: "MATH11",
      chapterIndex: 9,
      text: "The eccentricity of a parabola is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0", "1", ">1", "<1"],
      correctAnswer: "1",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 9,
      text: "Find the equation of the circle with centre (2, –3) and radius 4.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "(x – 2)² + (y + 3)² = 16.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 11 — Three Dimensional Geometry
    {
      subjectCode: "MATH11",
      chapterIndex: 10,
      text: "The distance between (1, 2, 3) and (4, 5, 6) is:",
      type: QUESTION_TYPES.MCQ,
      options: ["√27", "√9", "√18", "√36"],
      correctAnswer: "√27",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 10,
      text: "Find the midpoint of the line segment joining (1, –2, 3) and (3, 4, –1).",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "((1+3)/2, (–2+4)/2, (3–1)/2) = (2, 1, 1).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 12 — Limits and Derivatives
    {
      subjectCode: "MATH11",
      chapterIndex: 11,
      text: "lim_(x→0) (sin x)/x =",
      type: QUESTION_TYPES.MCQ,
      options: ["0", "1", "∞", "–1"],
      correctAnswer: "1",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 11,
      text: "Find the derivative of f(x) = x² from first principles.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "f’(x) = lim_(h→0) [(x+h)² – x²]/h = lim_(h→0) (x² + 2xh + h² – x²)/h = lim_(h→0) (2x + h) = 2x.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 13 — Statistics
    {
      subjectCode: "MATH11",
      chapterIndex: 12,
      text: "The standard deviation is the square root of:",
      type: QUESTION_TYPES.MCQ,
      options: ["Mean", "Variance", "Range", "Median"],
      correctAnswer: "Variance",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 12,
      text: "Find the variance of the data: 2, 4, 6, 8, 10.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Mean = 6. Deviations: –4, –2, 0, 2, 4. Squares: 16, 4, 0, 4, 16. Sum = 40. Variance = 40/5 = 8.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 14 — Probability
    {
      subjectCode: "MATH11",
      chapterIndex: 13,
      text: "For mutually exclusive events A and B, P(A ∪ B) =",
      type: QUESTION_TYPES.MCQ,
      options: ["P(A) + P(B)", "P(A) × P(B)", "P(A) – P(B)", "P(A)/P(B)"],
      correctAnswer: "P(A) + P(B)",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH11",
      chapterIndex: 13,
      text: "A die is thrown. Find the probability of getting an even number.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Favourable outcomes: 2, 4, 6. Probability = 3/6 = 1/2.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // ================================================================
    // ENGLISH — HORNBILL (1 question per chapter)
    // ================================================================
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 0,
      text: "Describe the grandmother’s character in ‘The Portrait of a Lady’.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The grandmother was deeply religious, kind, and strong. She accepted the changes in her life with grace and remained devoted to her family.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 1,
      text: "What does the photograph symbolise in Shirley Toulson’s poem?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The photograph symbolises memory, the passage of time, and the poet’s nostalgia for her mother’s lost youth.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 2,
      text: "What qualities helped the family survive the storm in ‘We’re Not Afraid to Die’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Courage, teamwork, determination, and the will to live helped the family survive.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 3,
      text: "Why was Tut’s tomb significant?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Tut’s tomb was significant because it was found nearly intact, providing valuable insights into ancient Egyptian civilisation and burial practices.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 4,
      text: "What is the central idea of ‘The Laburnum Top’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The poem celebrates the symbiotic relationship between the laburnum tree and the goldfinch, symbolising life, energy, and nature’s vitality.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 5,
      text: "How does the rain explain its origin in ‘The Voice of the Rain’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The rain says it rises from the land and the sea as vapour, returns to Earth to wash drought and dust, and helps seeds grow.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 6,
      text: "What is the ‘ailing planet’ referred to in the essay?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The ‘ailing planet’ refers to Earth, which is suffering from environmental degradation, deforestation, and pollution.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 7,
      text: "What does the poet ask in ‘Childhood’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The poet asks when childhood ends and when innocence is replaced by hypocrisy and self-consciousness.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 8,
      text: "What is the central theme of ‘The Adventure’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The story explores the idea of parallel universes and alternate histories, blending science fiction with historical speculation.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 9,
      text: "What did Nick Middleton learn from his journey along the Silk Road?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "He learned about the cultural diversity, hospitality, and historical significance of the regions along the Silk Road.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-HOR11",
      chapterIndex: 10,
      text: "What is the father’s feeling in ‘Father to Son’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The father feels a deep emotional distance from his son and longs for reconciliation and understanding.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // ENGLISH — SNAPSHOTS (1 question per chapter)
    // ================================================================
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 0,
      text: "Why did Aram and Mourad return the horse?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "They returned the horse because Mourad realised it was wrong to keep someone else’s horse, and they valued their family’s honour.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 1,
      text: "What does the address symbolise in the story?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The address symbolises lost identity, the haunting memory of war, and the narrator’s search for her past.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 2,
      text: "How does Mrs Pearson change in ‘Mother’s Day’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Mrs Pearson transforms from a submissive, overworked housewife to a confident woman who asserts her needs and demands respect.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 3,
      text: "What is the central conflict in ‘Birth’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The central conflict is the doctor’s struggle to save both the newborn and the mother, highlighting medical ethics and the value of life.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-SNA11",
      chapterIndex: 4,
      text: "What is the message of ‘The Tale of Melon City’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The poem satirises the absurdity of blind justice and the irrationality of those in power.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // HINDI — AROH (1 question per chapter)
    // ================================================================
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 0,
      text: "‘मियाँ नसीरुद्दीन’ कहानी का मुख्य विषय क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "यह कहानी सामाजिक विडंबनाओं और पितृसत्तात्मक समाज में स्त्री की स्थिति पर व्यंग्य करती है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 1,
      text: "‘अपू के साथ ढाई साल’ में लेखक ने किन अनुभवों का वर्णन किया है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "लेखक ने फिल्म निर्माण की सृजनात्मक प्रक्रिया और कलाकारों के साथ अपने अनुभवों का वर्णन किया है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 2,
      text: "‘गलता लोहा’ कहानी का उद्देश्य क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "यह कहानी जातिगत भेदभाव को उजागर करती है और शिक्षा के माध्यम से सामाजिक परिवर्तन की संभावना दिखाती है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 3,
      text: "‘स्पीति में बारिश’ पाठ में स्पीति की किन विशेषताओं का वर्णन है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "स्पीति की भौगोलिक कठिनाइयाँ, सांस्कृतिक विविधता और वहाँ के लोगों की जीवनशैली का वर्णन है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "HIN-ARO11",
      chapterIndex: 8,
      text: "कबीर की साखियों का मुख्य संदेश क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "कबीर की साखियाँ नीति, भक्ति और सामाजिक समरसता का संदेश देती हैं तथा आडंबर का विरोध करती हैं।",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // ================================================================
    // HINDI — VITAN (1 question per chapter)
    // ================================================================
    {
      subjectCode: "HIN-VIT11",
      chapterIndex: 0,
      text: "‘भारत माता’ निबंध का मुख्य संदेश क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "यह निबंध राष्ट्रीय एकता और विविधता में एकता का संदेश देता है।",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "HIN-VIT11",
      chapterIndex: 1,
      text: "राजस्थान में जल संरक्षण की पारंपरिक विधियाँ कौन-सी हैं?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "टाँका, नाड़ी, खड़ीन, जोहड़, बावड़ी आदि पारंपरिक जल संरक्षण विधियाँ हैं।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // SANSKRIT — BHASWATI (1 question per chapter)
    // ================================================================
    {
      subjectCode: "SAN-BHA11",
      chapterIndex: 0,
      text: "ईशावास्योपनिषद् का मुख्य विषय क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "ईशावास्योपनिषद् में आत्मज्ञान, कर्म और ईश्वर-चिंतन का उपदेश दिया गया है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "SAN-BHA11",
      chapterIndex: 1,
      text: "सूक्तिमौक्तिकम् पाठ का उद्देश्य क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "सूक्तियों के माध्यम से जीवन में नीति, सदाचार और विवेक का महत्व बताया गया है।",
      difficulty: DIFFICULTY_LEVELS.EASY,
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
// SECTION 7 — TESTS (Chapter-wise quizzes)
// ============================================================================

async function seedTests(
  orgId: mongoose.Types.ObjectId,
  subjects: { subject: ISubject; chapters: IChapter[] }[]
) {
  const testSamples = [
    // Physics — 14 tests
    ...Array.from({ length: 14 }, (_, i) => ({
      subjectCode: "PHY11",
      title: `Class 11 Physics – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 25,
      totalMarks: 25,
    })),

    // Chemistry — 9 tests
    ...Array.from({ length: 9 }, (_, i) => ({
      subjectCode: "CHE11",
      title: `Class 11 Chemistry – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 25,
      totalMarks: 25,
    })),

    // Biology — 19 tests
    ...Array.from({ length: 19 }, (_, i) => ({
      subjectCode: "BIO11",
      title: `Class 11 Biology – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 25,
      totalMarks: 25,
    })),

    // Mathematics — 14 tests
    ...Array.from({ length: 14 }, (_, i) => ({
      subjectCode: "MATH11",
      title: `Class 11 Maths – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 25,
      totalMarks: 25,
    })),

    // English Hornbill — 11 tests
    ...Array.from({ length: 11 }, (_, i) => ({
      subjectCode: "ENG-HOR11",
      title: `English Hornbill – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),

    // English Snapshots — 5 tests
    ...Array.from({ length: 5 }, (_, i) => ({
      subjectCode: "ENG-SNA11",
      title: `English Snapshots – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),

    // Hindi Aroh — 16 tests
    ...Array.from({ length: 16 }, (_, i) => ({
      subjectCode: "HIN-ARO11",
      title: `हिंदी आरोह – पाठ ${i + 1} प्रश्नोत्तरी`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),

    // Hindi Vitan — 4 tests
    ...Array.from({ length: 4 }, (_, i) => ({
      subjectCode: "HIN-VIT11",
      title: `हिंदी वितान – पाठ ${i + 1} प्रश्नोत्तरी`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),

    // Sanskrit Bhaswati — 6 tests
    ...Array.from({ length: 6 }, (_, i) => ({
      subjectCode: "SAN-BHA11",
      title: `संस्कृत भास्वती – पाठ ${i + 1} प्रश्नोत्तरी`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),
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

export async function seedClass11Content() {
  try {
    console.log("🌱 Seeding Class 11 NCERT content...");

    const { org } = await seedOrganizationAndAdmin();
    const cls = await seedClass11(org._id);
    const subjects = await seedSubjects(org._id, cls._id);

    await seedEnrollments(org._id, cls._id, subjects);
    await seedNotes(org._id, subjects);
    await seedQuestions(org._id, subjects);
    await seedTests(org._id, subjects);

    console.log("✅ Class 11 NCERT seed completed successfully.");
    console.log(`   – Subjects seeded: ${subjects.length}`);
    console.log(
      `   – Total chapters: ${subjects.reduce((acc, s) => acc + s.chapters.length, 0)}`
    );
  } catch (error) {
    console.error("❌ Error seeding Class 11 content:", error);
    throw error;
  }
}

// Execute if run directly
if (require.main === module) {
  mongoose
    .connect(process.env.MONGODB_URI!)
    .then(() => seedClass11Content())
    .then(() => mongoose.disconnect())
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}