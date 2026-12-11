// seed/class12_seed.ts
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
    { slug: "ncert-class-12" },
    {
      name: "NCERT Class 12",
      slug: "ncert-class-12",
      description: "Complete NCERT curriculum for Class 12 (2026-27).",
      status: ENTITY_STATUS.ACTIVE,
    },
    { upsert: true, new: true }
  );

  const admin = await User.findOneAndUpdate(
    { email: "admin@class12.ncrt" },
    {
      name: "Class 12 Admin",
      email: "admin@class12.ncrt",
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
// SECTION 2 — CLASS 12
// ============================================================================

async function seedClass12(orgId: mongoose.Types.ObjectId) {
  const cls = await ClassModel.findOneAndUpdate(
    { slug: "class-12" },
    {
      name: "Class 12",
      slug: "class-12",
      description: "NCERT Class 12 – Science & Humanities",
      organizationId: orgId,
      status: ENTITY_STATUS.ACTIVE,
    },
    { upsert: true, new: true }
  );
  return cls;
}

// ============================================================================
// SECTION 3 — SUBJECTS, CHAPTERS & TOPICS (NCERT CLASS 12)
// ============================================================================

async function seedSubjects(orgId: mongoose.Types.ObjectId, classId: mongoose.Types.ObjectId) {
  const subjectsData = [
    // ------------------------------------------------------------------------
    // PHYSICS (14 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Physics",
      code: "PHY12",
      description: "NCERT Physics Textbook for Class XII (Part I & II)",
      chapters: [
        {
          name: "Electric Charges and Fields",
          topics: [
            "Electric Charge and Its Properties",
            "Coulomb’s Law",
            "Electric Field",
            "Electric Dipole",
            "Electric Flux",
            "Gauss’s Theorem and Its Applications",
          ],
        },
        {
          name: "Electrostatic Potential and Capacitance",
          topics: [
            "Electric Potential",
            "Potential Difference",
            "Equipotential Surfaces",
            "Electrical Potential Energy",
            "Capacitors and Capacitance",
            "Dielectrics",
          ],
        },
        {
          name: "Current Electricity",
          topics: [
            "Electric Current",
            "Drift Velocity",
            "Ohm’s Law",
            "Resistivity",
            "Series and Parallel Circuits",
            "Kirchhoff’s Laws",
            "Wheatstone Bridge",
            "Potentiometer",
          ],
        },
        {
          name: "Moving Charges and Magnetism",
          topics: [
            "Magnetic Force on a Moving Charge",
            "Motion of a Charged Particle in a Magnetic Field",
            "Magnetic Field due to a Current Element",
            "Biot-Savart Law",
            "Ampere’s Circuital Law",
            "Force between Two Parallel Currents",
          ],
        },
        {
          name: "Magnetism and Matter",
          topics: [
            "Bar Magnet",
            "Magnetic Field Lines",
            "Earth’s Magnetism",
            "Magnetisation",
            "Para-, Dia- and Ferromagnetic Substances",
          ],
        },
        {
          name: "Electromagnetic Induction",
          topics: [
            "Faraday’s Laws",
            "Lenz’s Law",
            "Motional EMF",
            "Eddy Currents",
            "Inductance",
          ],
        },
        {
          name: "Alternating Current",
          topics: [
            "AC Voltage and Current",
            "Reactance and Impedance",
            "LC Oscillations",
            "Power in AC Circuits",
            "Transformers",
          ],
        },
        {
          name: "Electromagnetic Waves",
          topics: [
            "Displacement Current",
            "Electromagnetic Waves and Their Characteristics",
            "Electromagnetic Spectrum",
          ],
        },
        {
          name: "Ray Optics and Optical Instruments",
          topics: [
            "Reflection",
            "Refraction",
            "Total Internal Reflection",
            "Lenses",
            "Prisms",
            "Optical Instruments (Microscope, Telescope)",
          ],
        },
        {
          name: "Wave Optics",
          topics: [
            "Huygens’ Principle",
            "Interference",
            "Young’s Double-Slit Experiment",
            "Diffraction",
            "Polarisation",
          ],
        },
        {
          name: "Dual Nature of Radiation and Matter",
          topics: [
            "Photoelectric Effect",
            "Einstein’s Photoelectric Equation",
            "Matter Waves (de Broglie)",
          ],
        },
        {
          name: "Atoms",
          topics: [
            "Rutherford’s Model",
            "Bohr’s Model",
            "Hydrogen Spectrum",
            "Energy Levels",
          ],
        },
        {
          name: "Nuclei",
          topics: [
            "Atomic Nucleus",
            "Mass Defect and Binding Energy",
            "Radioactivity",
            "Nuclear Fission and Fusion",
          ],
        },
        {
          name: "Semiconductor Electronics",
          topics: [
            "Intrinsic and Extrinsic Semiconductors",
            "p-n Junction",
            "Diode",
            "Rectifier",
            "Zener Diode",
            "Transistor",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // CHEMISTRY (10 Chapters – rationalised)
    // ------------------------------------------------------------------------
    {
      name: "Chemistry",
      code: "CHE12",
      description: "NCERT Chemistry Textbook for Class XII (Part I & II)",
      chapters: [
        {
          name: "Solutions",
          topics: [
            "Types of Solutions",
            "Raoult’s Law",
            "Colligative Properties",
            "Osmosis and Osmotic Pressure",
            "Abnormal Molar Masses",
          ],
        },
        {
          name: "Electrochemistry",
          topics: [
            "Electrochemical Cells",
            "Nernst Equation",
            "Conductance",
            "Kohlrausch’s Law",
            "Batteries and Fuel Cells",
            "Corrosion",
          ],
        },
        {
          name: "Chemical Kinetics",
          topics: [
            "Rate of Reaction",
            "Factors Affecting Rate",
            "Order and Molecularity",
            "Integrated Rate Equations",
            "Collision Theory",
          ],
        },
        {
          name: "The d- and f-Block Elements",
          topics: [
            "Transition Elements",
            "General Properties",
            "Lanthanoids and Actinoids",
            "Important Compounds",
          ],
        },
        {
          name: "Coordination Compounds",
          topics: [
            "Werner’s Theory",
            "Nomenclature",
            "Isomerism",
            "Valence Bond Theory",
            "Crystal Field Theory",
          ],
        },
        {
          name: "Haloalkanes and Haloarenes",
          topics: [
            "Nomenclature",
            "Preparation",
            "Chemical Reactions",
            "SN1 and SN2 Mechanisms",
          ],
        },
        {
          name: "Alcohols, Phenols and Ethers",
          topics: [
            "Nomenclature",
            "Preparation",
            "Properties",
            "Reactions",
          ],
        },
        {
          name: "Aldehydes, Ketones and Carboxylic Acids",
          topics: [
            "Nomenclature",
            "Preparation",
            "Nucleophilic Addition",
            "Oxidation and Reduction",
            "Acidity of Carboxylic Acids",
          ],
        },
        {
          name: "Amines",
          topics: [
            "Classification",
            "Nomenclature",
            "Preparation",
            "Basicity",
            "Diazonium Salts",
          ],
        },
        {
          name: "Biomolecules",
          topics: [
            "Carbohydrates",
            "Proteins",
            "Enzymes",
            "Vitamins",
            "Nucleic Acids (DNA & RNA)",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // BIOLOGY (13 Chapters – rationalised)
    // ------------------------------------------------------------------------
    {
      name: "Biology",
      code: "BIO12",
      description: "NCERT Biology Textbook for Class XII",
      chapters: [
        {
          name: "Sexual Reproduction in Flowering Plants",
          topics: [
            "Flower Structure",
            "Microsporogenesis and Megasporogenesis",
            "Pollination",
            "Double Fertilisation",
            "Seed and Fruit Development",
            "Apomixis and Polyembryony",
          ],
        },
        {
          name: "Human Reproduction",
          topics: [
            "Male and Female Reproductive Systems",
            "Gametogenesis",
            "Menstrual Cycle",
            "Fertilisation and Implantation",
            "Pregnancy and Lactation",
          ],
        },
        {
          name: "Reproductive Health",
          topics: [
            "Reproductive Health Problems",
            "Contraception",
            "Sexually Transmitted Diseases",
            "Infertility and Assisted Reproductive Technologies",
          ],
        },
        {
          name: "Principles of Inheritance and Variation",
          topics: [
            "Mendel’s Laws",
            "Inheritance Patterns",
            "Chromosomal Disorders",
            "Genetic Disorders",
          ],
        },
        {
          name: "Molecular Basis of Inheritance",
          topics: [
            "DNA Structure and Replication",
            "Transcription and Translation",
            "Gene Expression and Regulation",
            "Human Genome Project",
            "DNA Fingerprinting",
          ],
        },
        {
          name: "Evolution",
          topics: [
            "Origin of Life",
            "Evidence for Evolution",
            "Darwin’s Theory",
            "Hardy-Weinberg Principle",
            "Adaptive Radiation",
          ],
        },
        {
          name: "Human Health and Disease",
          topics: [
            "Pathogens and Diseases",
            "Immunity",
            "AIDS and Cancer",
            "Drug and Alcohol Abuse",
          ],
        },
        {
          name: "Microbes in Human Welfare",
          topics: [
            "Microbes in Household Products",
            "Industrial Applications",
            "Sewage Treatment",
            "Biogas Production",
            "Biocontrol Agents",
          ],
        },
        {
          name: "Biotechnology: Principles and Processes",
          topics: [
            "Recombinant DNA Technology",
            "Tools and Techniques",
            "Cloning Vectors",
            "PCR and Gel Electrophoresis",
          ],
        },
        {
          name: "Biotechnology and its Applications",
          topics: [
            "Applications in Medicine",
            "Applications in Agriculture",
            "Transgenic Animals",
            "Ethical Issues",
          ],
        },
        {
          name: "Organisms and Populations",
          topics: [
            "Organism and Environment",
            "Population Attributes",
            "Population Growth",
            "Population Interactions",
          ],
        },
        {
          name: "Ecosystem",
          topics: [
            "Ecosystem Structure and Function",
            "Productivity",
            "Decomposition",
            "Energy Flow",
            "Ecological Pyramids",
            "Nutrient Cycling",
          ],
        },
        {
          name: "Biodiversity and Conservation",
          topics: [
            "Biodiversity Levels",
            "Patterns of Biodiversity",
            "Loss of Biodiversity",
            "Conservation Strategies",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // MATHEMATICS (13 Chapters)
    // ------------------------------------------------------------------------
    {
      name: "Mathematics",
      code: "MATH12",
      description: "NCERT Mathematics Textbook for Class XII",
      chapters: [
        {
          name: "Relations and Functions",
          topics: [
            "Types of Relations",
            "Types of Functions",
            "Composition of Functions",
            "Invertible Functions",
          ],
        },
        {
          name: "Inverse Trigonometric Functions",
          topics: [
            "Principal Value Branches",
            "Properties of Inverse Trigonometric Functions",
          ],
        },
        {
          name: "Matrices",
          topics: [
            "Types of Matrices",
            "Operations on Matrices",
            "Transpose and Inverse",
            "Symmetric and Skew-Symmetric Matrices",
          ],
        },
        {
          name: "Determinants",
          topics: [
            "Properties of Determinants",
            "Minors and Cofactors",
            "Adjoint and Inverse",
            "Solving Linear Equations",
          ],
        },
        {
          name: "Continuity and Differentiability",
          topics: [
            "Continuity",
            "Differentiability",
            "Chain Rule",
            "Second-Order Derivatives",
            "Rolle’s and Lagrange’s Mean Value Theorems",
          ],
        },
        {
          name: "Application of Derivatives",
          topics: [
            "Rate of Change",
            "Increasing and Decreasing Functions",
            "Tangents and Normals",
            "Maxima and Minima",
          ],
        },
        {
          name: "Integrals",
          topics: [
            "Indefinite Integrals",
            "Definite Integrals",
            "Integration by Substitution",
            "Integration by Parts",
          ],
        },
        {
          name: "Application of Integrals",
          topics: [
            "Area under Simple Curves",
            "Area between Two Curves",
          ],
        },
        {
          name: "Differential Equations",
          topics: [
            "Order and Degree",
            "General and Particular Solutions",
            "Variable Separable Method",
            "Homogeneous Differential Equations",
          ],
        },
        {
          name: "Vector Algebra",
          topics: [
            "Vectors and Scalars",
            "Addition and Multiplication",
            "Dot and Cross Products",
            "Scalar Triple Product",
          ],
        },
        {
          name: "Three Dimensional Geometry",
          topics: [
            "Direction Cosines and Ratios",
            "Equation of a Line",
            "Equation of a Plane",
            "Angle between Line and Plane",
          ],
        },
        {
          name: "Linear Programming",
          topics: [
            "Graphical Method",
            "Feasible Region",
            "Optimal Solution",
            "Applications",
          ],
        },
        {
          name: "Probability",
          topics: [
            "Conditional Probability",
            "Bayes’ Theorem",
            "Random Variables and Probability Distributions",
            "Mean and Variance",
          ],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // ENGLISH — FLAMINGO (Prose & Poetry)
    // ------------------------------------------------------------------------
    {
      name: "English – Flamingo",
      code: "ENG-FLA12",
      description: "NCERT English Core Textbook (Prose & Poetry)",
      chapters: [
        {
          name: "The Last Lesson",
          topics: ["Linguistic Chauvinism", "Patriotism", "Loss of Identity"],
        },
        {
          name: "Lost Spring",
          topics: ["Child Labour", "Poverty", "Tradition"],
        },
        {
          name: "Deep Water",
          topics: ["Fear", "Overcoming Fear", "Determination"],
        },
        {
          name: "The Rattrap",
          topics: ["Redemption", "Human Kindness", "Materialism"],
        },
        {
          name: "Indigo",
          topics: ["Freedom Struggle", "Leadership", "Justice"],
        },
        {
          name: "Poets and Pancakes",
          topics: ["Humour", "Film Industry", "Creativity"],
        },
        {
          name: "The Interview",
          topics: ["Interview as a Form", "Celebrity Culture"],
        },
        {
          name: "Going Places",
          topics: ["Adolescent Fantasies", "Social Aspirations"],
        },
        {
          name: "My Mother at Sixty-six",
          topics: ["Ageing", "Love", "Fear of Loss"],
        },
        {
          name: "Keeping Quiet",
          topics: ["Introspection", "Peace", "Silence"],
        },
        {
          name: "A Thing of Beauty",
          topics: ["Beauty", "Joy", "Immortality of Art"],
        },
        {
          name: "A Roadside Stand",
          topics: ["Rural Poverty", "Urban Indifference"],
        },
        {
          name: "Aunt Jennifer’s Tigers",
          topics: ["Oppression", "Art as Escape", "Feminism"],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // ENGLISH — VISTAS (Supplementary)
    // ------------------------------------------------------------------------
    {
      name: "English – Vistas",
      code: "ENG-VIS12",
      description: "NCERT English Core Supplementary Reader",
      chapters: [
        {
          name: "The Third Level",
          topics: ["Reality vs Fantasy", "Escapism"],
        },
        {
          name: "The Tiger King",
          topics: ["Satire", "Fate", "Arrogance of Power"],
        },
        {
          name: "Journey to the End of the Earth",
          topics: ["Environment", "Antarctica", "Climate Change"],
        },
        {
          name: "The Enemy",
          topics: ["Humanity", "War", "Moral Dilemma"],
        },
        {
          name: "On the Face of It",
          topics: ["Self-Acceptance", "Disability", "Social Stigma"],
        },
        {
          name: "Memories of Childhood",
          topics: ["Discrimination", "Identity", "Social Injustice"],
        },
      ],
    },

    // ------------------------------------------------------------------------
    // HINDI — AROH (Part 2)
    // ------------------------------------------------------------------------
    {
      name: "Hindi – Aroh (Part 2)",
      code: "HIN-ARO12",
      description: "NCERT Hindi Core Textbook (Prose & Poetry)",
      chapters: [
        { name: "आत्मपरिचय", topics: ["आत्मकथात्मक", "जीवन दर्शन"] },
        { name: "एक गीत", topics: ["गीत", "प्रेम"] },
        { name: "पतंग", topics: ["प्रकृति", "स्वतंत्रता"] },
        { name: "कविता के बहाने", topics: ["कविता", "सृजन"] },
        { name: "कैमरे में बंद अपाहिज", topics: ["व्यंग्य", "सामाजिक चेतना"] },
        { name: "सहर्ष स्वीकारा है", topics: ["स्वीकृति", "जीवन"] },
        { name: "उषा", topics: ["प्रकृति", "भोर"] },
        { name: "बादल राग", topics: ["प्रकृति", "वर्षा"] },
        { name: "कवितावली (उत्तरकांड से)", topics: ["भक्ति", "राम"] },
        { name: "लक्ष्मण मूर्छा और राम का विलाप", topics: ["भक्ति", "विरह"] },
        { name: "कविता", topics: ["कविता", "सृजन"] },
        { name: "रुबाइयाँ", topics: ["रुबाई", "जीवन दर्शन"] },
        { name: "यह दीप अकेला", topics: ["अकेलापन", "संघर्ष"] },
        { name: "भक्तिन", topics: ["संस्मरण", "महिला सशक्तिकरण"] },
        { name: "बाजार दर्शन", topics: ["बाजार", "उपभोक्तावाद"] },
        { name: "काले मेघा पानी दे", topics: ["व्यंग्य", "राजनीति"] },
        { name: "पहलवान की ढोलक", topics: ["संस्कृति", "खेल"] },
        { name: "शिरीष के फूल", topics: ["प्रकृति", "सौंदर्य"] },
        { name: "जूझ", topics: ["संघर्ष", "ग्रामीण जीवन"] },
        { name: "अतीत में दबे पाँव", topics: ["इतिहास", "संस्कृति"] },
      ],
    },

    // ------------------------------------------------------------------------
    // HINDI — VITAN (Part 2)
    // ------------------------------------------------------------------------
    {
      name: "Hindi – Vitan (Part 2)",
      code: "HIN-VIT12",
      description: "NCERT Hindi Core Supplementary Reader",
      chapters: [
        { name: "सिल्वर वैडिंग", topics: ["संस्मरण", "बचपन"] },
        { name: "जॉर्ज पंचम की नाक", topics: ["व्यंग्य", "राजनीति"] },
        { name: "अपना मालवा – खोए कहाँ", topics: ["स्मृति", "संस्कृति"] },
      ],
    },

    // ------------------------------------------------------------------------
    // SANSKRIT — BHASWATI (Part 2)
    // ------------------------------------------------------------------------
    {
      name: "Sanskrit – Bhaswati (Part 2)",
      code: "SAN-BHA12",
      description: "NCERT Sanskrit Textbook for Class XII",
      chapters: [
        { name: "मङ्गलम्", topics: ["मङ्गल", "शुभारंभ"] },
        { name: "मातुराज्ञा गरीयसी", topics: ["मातृप्रेम", "आज्ञापालन"] },
        { name: "प्रजानुरञ्जको नृपः", topics: ["राजधर्म", "प्रजापालन"] },
        { name: "दौवारिकस्य निष्ठा", topics: ["निष्ठा", "कर्तव्य"] },
        { name: "सूक्ति-सौरभम्", topics: ["सूक्ति", "नीति"] },
        { name: "नैकेनापि समं गता वसुमती", topics: ["एकता", "परिश्रम"] },
        { name: "हल्दीघाटी", topics: ["इतिहास", "वीरता"] },
        { name: "विद्यास्थानानि", topics: ["विद्या", "ज्ञान"] },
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
    { email: "student12@example.com" },
    {
      name: "Class 12 Student",
      email: "student12@example.com",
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
      subjectCode: "PHY12",
      chapterIndex: 0,
      title: "Electric Charges and Fields – Gauss’s Law",
      content:
        "Gauss’s law states that the total electric flux through a closed surface is equal to 1/ε₀ times the net charge enclosed. Applications: field due to an infinite line charge (E = λ/2πε₀r), infinite plane sheet (E = σ/2ε₀), and uniformly charged spherical shell (E = 0 inside, E = kQ/r² outside).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 1,
      title: "Electrostatic Potential and Capacitance – Key Formulas",
      content:
        "Potential due to a point charge: V = kQ/r. Capacitance of a parallel-plate capacitor: C = ε₀A/d. With dielectric: C = Kε₀A/d. Energy stored: U = ½CV². Combination: series 1/C = 1/C₁ + 1/C₂, parallel C = C₁ + C₂.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 2,
      title: "Current Electricity – Ohm’s Law and Kirchhoff’s Laws",
      content:
        "Ohm’s law: V = IR. Resistivity: R = ρl/A. Kirchhoff’s junction rule: ΣI = 0. Kirchhoff’s loop rule: ΣV = 0. Wheatstone bridge balance condition: P/Q = R/S. Potentiometer: V ∝ l.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 3,
      title: "Moving Charges and Magnetism – Biot-Savart and Ampere",
      content:
        "Biot-Savart law: dB = (μ₀/4π) (I dl × r̂)/r². Ampere’s circuital law: ∮B·dl = μ₀I_enclosed. Force on a current-carrying conductor: F = I L × B. Force between parallel currents: F/L = μ₀I₁I₂/2πd.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 4,
      title: "Magnetism and Matter – Earth’s Magnetism",
      content:
        "Earth’s magnetic field has three components: declination, dip, and horizontal component. Magnetisation M = m/V. Susceptibility χ = M/H. Materials: diamagnetic (χ < 0), paramagnetic (χ > 0 small), ferromagnetic (χ >> 0).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 5,
      title: "Electromagnetic Induction – Faraday and Lenz",
      content:
        "Faraday’s law: ε = –dΦ/dt. Lenz’s law: induced current opposes the change in flux. Motional EMF: ε = Bvl. Self-inductance: ε = –L dI/dt. Mutual inductance: ε₂ = –M dI₁/dt. Energy stored in inductor: U = ½LI².",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 6,
      title: "Alternating Current – Impedance and Power",
      content:
        "Impedance Z = √(R² + (X_L – X_C)²). Resonant frequency: f₀ = 1/(2π√(LC)). Power factor: cos φ = R/Z. Transformer: V_s/V_p = N_s/N_p = I_p/I_s.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 7,
      title: "Electromagnetic Waves – Spectrum and Properties",
      content:
        "EM waves are transverse, travel at c = 1/√(μ₀ε₀) in vacuum. Spectrum (increasing frequency): radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays. Uses and hazards of each band.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 8,
      title: "Ray Optics – Mirror and Lens Formulas",
      content:
        "Mirror formula: 1/v + 1/u = 1/f. Lens formula: 1/v – 1/u = 1/f. Magnification m = v/u (mirror) or v/u (lens). Power of lens: P = 1/f (in metres). Total internal reflection: sin C = 1/n.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 9,
      title: "Wave Optics – Interference and Diffraction",
      content:
        "Young’s double-slit: fringe width β = λD/d. Diffraction: minima at a sinθ = nλ. Polarisation: Brewster’s law tan θ_p = n. Huygens’ principle explains reflection and refraction.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 10,
      title: "Dual Nature – Photoelectric Effect",
      content:
        "Einstein’s photoelectric equation: K_max = hν – φ. Threshold frequency: ν₀ = φ/h. de Broglie wavelength: λ = h/p = h/(mv).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 11,
      title: "Atoms – Bohr Model",
      content:
        "Bohr’s postulates: quantised angular momentum L = nh/2π. Radius of nth orbit: r_n = n²h²ε₀/πme². Energy: E_n = –13.6/n² eV. Hydrogen spectrum series: Lyman, Balmer, Paschen, Brackett, Pfund.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 12,
      title: "Nuclei – Binding Energy and Radioactivity",
      content:
        "Mass defect: Δm = Zm_p + (A–Z)m_n – M. Binding energy: BE = Δm c². Radioactive decay law: N = N₀e^(–λt). Half-life: T₁/₂ = 0.693/λ. Fission releases energy; fusion powers stars.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 13,
      title: "Semiconductor Electronics – p-n Junction",
      content:
        "Intrinsic semiconductors: Si, Ge. Doping creates n-type (pentavalent) and p-type (trivalent). p-n junction: depletion region, barrier potential. Diode: forward bias conducts, reverse bias blocks. Rectifier converts AC to DC. Zener diode as voltage regulator. Transistor: amplifier and switch.",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // CHEMISTRY — one note per chapter
    // ================================================================
    {
      subjectCode: "CHE12",
      chapterIndex: 0,
      title: "Solutions – Colligative Properties",
      content:
        "Colligative properties: relative lowering of vapour pressure, elevation of boiling point (ΔT_b = K_b m), depression of freezing point (ΔT_f = K_f m), osmotic pressure (π = CRT). Van’t Hoff factor i accounts for association/dissociation.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 1,
      title: "Electrochemistry – Nernst Equation",
      content:
        "Nernst equation: E = E° – (0.059/n) log Q. Conductance: G = 1/R. Molar conductivity: Λ_m = κ/c. Kohlrausch’s law: Λ°_m = ν₊λ°₊ + ν₋λ°₋. Batteries: primary (dry cell), secondary (lead-acid, Ni-Cd). Fuel cells: H₂-O₂.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 2,
      title: "Chemical Kinetics – Rate Laws",
      content:
        "Rate = k[A]^m[B]^n. Order = m + n. Zero order: [A] = [A]₀ – kt. First order: ln[A] = ln[A]₀ – kt, t₁/₂ = 0.693/k. Arrhenius equation: k = A e^(–Ea/RT).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 3,
      title: "d- and f-Block Elements – Trends",
      content:
        "Transition elements: variable oxidation states, coloured ions, catalytic activity, paramagnetism. Lanthanoid contraction. Important compounds: KMnO₄, K₂Cr₂O₇.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 4,
      title: "Coordination Compounds – Nomenclature and Bonding",
      content:
        "Ligands: monodentate, bidentate, polydentate. Coordination number. IUPAC nomenclature. Werner’s theory. VBT: hybridisation (sp³, dsp², d²sp³). CFT: splitting of d-orbitals in octahedral and tetrahedral fields.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 5,
      title: "Haloalkanes and Haloarenes – Reactions",
      content:
        "Nucleophilic substitution: SN1 (carbocation intermediate) and SN2 (concerted). Elimination: E1 and E2. Haloarenes: less reactive towards nucleophilic substitution due to partial double bond character.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 6,
      title: "Alcohols, Phenols and Ethers – Properties",
      content:
        "Alcohols: acidic nature, dehydration to alkenes, oxidation to aldehydes/ketones. Phenols: more acidic than alcohols, electrophilic substitution. Ethers: Williamson synthesis.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 7,
      title: "Aldehydes and Ketones – Nucleophilic Addition",
      content:
        "Aldehydes are more reactive than ketones towards nucleophilic addition. Tests: Tollens’, Fehling’s, iodoform. Carboxylic acids: acidity increases with electron-withdrawing groups.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 8,
      title: "Amines – Basicity and Diazonium Salts",
      content:
        "Basicity order in aqueous solution: secondary > primary > tertiary > ammonia (due to solvation and steric effects). Diazonium salts: coupling reactions, Sandmeyer reaction.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 9,
      title: "Biomolecules – Structure and Function",
      content:
        "Carbohydrates: monosaccharides (glucose, fructose), disaccharides (sucrose, lactose), polysaccharides (starch, cellulose, glycogen). Proteins: amino acids, peptide bond, primary/secondary/tertiary structure. Enzymes: biocatalysts. Nucleic acids: DNA (double helix) and RNA (mRNA, tRNA, rRNA).",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // BIOLOGY — one note per chapter
    // ================================================================
    {
      subjectCode: "BIO12",
      chapterIndex: 0,
      title: "Sexual Reproduction in Flowering Plants – Double Fertilisation",
      content:
        "Microsporogenesis produces pollen grains; megasporogenesis produces embryo sac. Pollination: self and cross. Double fertilisation: syngamy (egg + sperm → zygote) and triple fusion (central cell + sperm → endosperm). Post-fertilisation: seed and fruit development. Apomixis and polyembryony are special modes.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 1,
      title: "Human Reproduction – Gametogenesis and Cycle",
      content:
        "Spermatogenesis produces sperm; oogenesis produces ova. Menstrual cycle: follicular phase, ovulation, luteal phase. Fertilisation in fallopian tube, implantation in uterus. Pregnancy: placenta, hCG, gestation ~9 months. Lactation: colostrum rich in antibodies.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 2,
      title: "Reproductive Health – Contraception and ART",
      content:
        "Contraceptive methods: barrier, hormonal, IUDs, surgical. STDs: gonorrhoea, syphilis, AIDS. Infertility: IVF, ZIFT, GIFT, ICSI. Amniocentesis for foetal sex determination is illegal.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 3,
      title: "Principles of Inheritance – Mendel’s Laws",
      content:
        "Mendel’s laws: dominance, segregation, independent assortment. Monohybrid 3:1, dihybrid 9:3:3:1. Incomplete dominance: 1:2:1. Codominance: AB blood group. Chromosomal disorders: Down (trisomy 21), Turner (XO), Klinefelter (XXY).",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 4,
      title: "Molecular Basis of Inheritance – Central Dogma",
      content:
        "DNA structure: double helix, base pairing (A-T, G-C). Replication: semi-conservative. Transcription: DNA → mRNA. Translation: mRNA → protein. lac operon: gene regulation. Human Genome Project. DNA fingerprinting.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 5,
      title: "Evolution – Darwin and Hardy-Weinberg",
      content:
        "Darwin’s theory of natural selection. Evidence: fossils, homology, embryology. Hardy-Weinberg principle: p² + 2pq + q² = 1. Adaptive radiation: Darwin’s finches.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 6,
      title: "Human Health and Disease – Immunity",
      content:
        "Innate and acquired immunity. Active vs passive immunity. Vaccines. AIDS: HIV attacks helper T cells. Cancer: oncogenes, metastasis. Drug abuse: opioids, cannabinoids, cocaine.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 7,
      title: "Microbes in Human Welfare – Applications",
      content:
        "Household: curd (Lactobacillus), dough (yeast). Industrial: ethanol, antibiotics (penicillin). Sewage treatment: aerobic and anaerobic. Biogas: Methanogens. Biocontrol: Bacillus thuringiensis, Trichoderma.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 8,
      title: "Biotechnology – Principles and Processes",
      content:
        "Recombinant DNA technology: restriction enzymes (EcoRI), ligase, vectors (plasmid, bacteriophage). PCR: denaturation, annealing, extension. Gel electrophoresis: separation by size. Bioreactors.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 9,
      title: "Biotechnology and its Applications",
      content:
        "Medicine: insulin (Humulin), gene therapy, molecular diagnosis (PCR, ELISA). Agriculture: Bt cotton, golden rice, RNA interference. Transgenic animals. Ethical issues: biopiracy, biosafety.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 10,
      title: "Organisms and Populations – Population Growth",
      content:
        "Population attributes: birth rate, death rate, sex ratio. Exponential growth: dN/dt = rN. Logistic growth: dN/dt = rN(1 – N/K). Population interactions: mutualism, competition, predation, parasitism, commensalism.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 11,
      title: "Ecosystem – Energy Flow and Pyramids",
      content:
        "Productivity: gross primary productivity (GPP), net primary productivity (NPP). Decomposition. Energy flow: unidirectional, 10% law. Ecological pyramids: number, biomass, energy. Nutrient cycling: carbon, phosphorus.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 12,
      title: "Biodiversity and Conservation – Hotspots",
      content:
        "Biodiversity levels: genetic, species, ecosystem. Patterns: latitudinal gradients, species-area relationship. Loss: habitat destruction, overexploitation, invasive species. Conservation: in-situ (national parks, biosphere reserves) and ex-situ (zoos, seed banks). Hotspots: Western Ghats, Himalaya, Indo-Burma.",
      type: NOTE_TYPES.CONCEPT,
    },

    // ================================================================
    // MATHEMATICS — one note per chapter
    // ================================================================
    {
      subjectCode: "MATH12",
      chapterIndex: 0,
      title: "Relations and Functions – Types and Composition",
      content:
        "Types of relations: reflexive, symmetric, transitive, equivalence. Types of functions: one-one (injective), onto (surjective), bijective. Composition: (f∘g)(x) = f(g(x)). Inverse function exists only for bijections.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 1,
      title: "Inverse Trigonometric Functions – Principal Values",
      content:
        "sin⁻¹x: domain [–1, 1], range [–π/2, π/2]. cos⁻¹x: range [0, π]. tan⁻¹x: range (–π/2, π/2). Properties: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 2,
      title: "Matrices – Operations and Inverse",
      content:
        "Addition, scalar multiplication, matrix multiplication. Transpose properties: (AB)ᵀ = BᵀAᵀ. Symmetric: Aᵀ = A. Skew-symmetric: Aᵀ = –A. Inverse: A⁻¹ = adj(A)/|A|.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 3,
      title: "Determinants – Properties and Applications",
      content:
        "Properties: |Aᵀ| = |A|, |AB| = |A||B|, |adj A| = |A|ⁿ⁻¹. Cramer’s rule for solving linear equations. Area of triangle using determinants.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 4,
      title: "Continuity and Differentiability – Key Theorems",
      content:
        "Continuity at a point: lim f(x) = f(a). Differentiability implies continuity (converse not true). Rolle’s theorem: if f(a) = f(b), then f’(c) = 0 for some c in (a, b). Lagrange’s Mean Value Theorem: f’(c) = [f(b) – f(a)]/(b – a).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 5,
      title: "Application of Derivatives – Maxima and Minima",
      content:
        "First derivative test: sign change of f’. Second derivative test: f’’(c) < 0 local maximum, f’’(c) > 0 local minimum. Absolute extrema on a closed interval occur at critical points or endpoints.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 6,
      title: "Integrals – Standard Results",
      content:
        "∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ –1). ∫1/x dx = ln|x| + C. ∫eˣ dx = eˣ + C. ∫sin x dx = –cos x + C. Integration by parts: ∫u dv = uv – ∫v du.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 7,
      title: "Application of Integrals – Area under Curves",
      content:
        "Area bounded by y = f(x), x = a, x = b, and x-axis: ∫ₐᵇ |f(x)| dx. Area between two curves: ∫ₐᵇ [f(x) – g(x)] dx (where f ≥ g).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 8,
      title: "Differential Equations – Methods of Solution",
      content:
        "Variable separable: dy/dx = f(x)g(y) → ∫dy/g(y) = ∫f(x)dx. Homogeneous: substitute y = vx. Linear: dy/dx + Py = Q, integrating factor e^∫P dx.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 9,
      title: "Vector Algebra – Dot and Cross Products",
      content:
        "Dot product: a·b = |a||b| cosθ. Cross product: a×b = |a||b| sinθ n̂. Scalar triple product: [a b c] = a·(b×c). Applications: angle between vectors, area of parallelogram/triangle.",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 10,
      title: "Three Dimensional Geometry – Lines and Planes",
      content:
        "Equation of a line: r = a + λb. Equation of a plane: r·n = d. Angle between line and plane: sinθ = |b·n|/(|b||n|). Distance of a point from a plane: |ax₀ + by₀ + cz₀ + d|/√(a² + b² + c²).",
      type: NOTE_TYPES.FORMULA,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 11,
      title: "Linear Programming – Graphical Method",
      content:
        "Objective function Z = ax + by. Constraints form the feasible region. Corner-point method: evaluate Z at each vertex; the optimal value is the maximum or minimum. Unbounded feasible regions require special handling.",
      type: NOTE_TYPES.CONCEPT,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 12,
      title: "Probability – Bayes’ Theorem",
      content:
        "Conditional probability: P(A|B) = P(A∩B)/P(B). Multiplication theorem: P(A∩B) = P(A)P(B|A). Bayes’ theorem: P(A_i|B) = P(A_i)P(B|A_i) / ΣP(A_j)P(B|A_j). Random variable: mean μ = Σx_i p_i, variance σ² = Σ(x_i – μ)² p_i.",
      type: NOTE_TYPES.FORMULA,
    },

    // ================================================================
    // ENGLISH — FLAMINGO
    // ================================================================
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 0,
      title: "The Last Lesson – Theme of Linguistic Chauvinism",
      content:
        "Alphonse Daudet’s story is set in Alsace-Lorraine after the Franco-Prussian War. The Prussian order to teach only German makes the French lesson the last. The story explores linguistic pride, patriotism, and the pain of losing one’s mother tongue.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 1,
      title: "Lost Spring – Child Labour and Poverty",
      content:
        "Anees Jung exposes the harsh realities of child labour through Saheb (ragpicker) and Mukesh (bangle maker). The story highlights how poverty and tradition rob children of their childhood and dreams.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 2,
      title: "Deep Water – Overcoming Fear",
      content:
        "William Douglas recounts his near-drowning experience and his long struggle to overcome his fear of water. The chapter shows how determination and systematic effort can conquer even deep-seated fears.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 3,
      title: "The Rattrap – Redemption through Kindness",
      content:
        "Selma Lagerlöf’s story follows a peddler who believes the world is a rattrap. Through the kindness of Edla Willmansson, he undergoes a transformation and returns the stolen money, symbolising redemption.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 4,
      title: "Indigo – Gandhi’s Leadership",
      content:
        "Louis Fischer’s account of Gandhi’s Champaran movement. Gandhi’s leadership, negotiation, and non-violent resistance secured justice for indigo sharecroppers, demonstrating the power of grassroots mobilisation.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 5,
      title: "Poets and Pancakes – Humour and Film Industry",
      content:
        "Asokamitran’s humorous account of his time at Gemini Studios. The chapter offers a satirical yet affectionate portrait of the South Indian film industry, its eccentric personalities, and the creative process.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 6,
      title: "The Interview – Celebrity Culture",
      content:
        "Christopher Silvester’s piece explores the interview as a genre, with Umberto Eco’s views on celebrity culture and the interviewer’s role. It examines the power dynamics and ethics of interviews.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 7,
      title: "Going Places – Adolescent Fantasies",
      content:
        "A.R. Barton’s story about Sophie, a teenager who dreams of a glamorous life with Danny Casey. The story explores adolescent fantasies, social aspirations, and the gap between dreams and reality.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 8,
      title: "My Mother at Sixty-six – Ageing and Fear",
      content:
        "Kamala Das’s poem describes the poet’s realisation of her mother’s ageing and her own fear of losing her. The poem uses imagery of the mother’s pale face and the poet’s childhood fears.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 9,
      title: "Keeping Quiet – Introspection and Peace",
      content:
        "Pablo Neruda’s poem urges humanity to pause, introspect, and break the cycle of violence and exploitation. The poem celebrates silence, stillness, and universal brotherhood.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 10,
      title: "A Thing of Beauty – Beauty as a Source of Joy",
      content:
        "John Keats’s poem celebrates the eternal nature of beauty. Beautiful things provide joy, healing, and a reason to live, transcending sorrow and decay.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 11,
      title: "A Roadside Stand – Rural Poverty",
      content:
        "Robert Frost’s poem depicts the plight of rural people who set up roadside stands to sell produce. The poem critiques urban indifference and the exploitation of the poor.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 12,
      title: "Aunt Jennifer’s Tigers – Oppression and Art",
      content:
        "Adrienne Rich’s poem contrasts Aunt Jennifer’s oppressive married life with the fearless tigers she embroiders. Art becomes a space of freedom and resistance.",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // ENGLISH — VISTAS
    // ================================================================
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 0,
      title: "The Third Level – Reality vs Fantasy",
      content:
        "Jack Finney’s story about a man who finds a third level at Grand Central Station that leads to the past. The story explores escapism, nostalgia, and the human desire to escape modern anxieties.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 1,
      title: "The Tiger King – Satire on Power",
      content:
        "Kalki’s satirical story about a king who kills tigers to disprove a prophecy. The story critiques the arrogance of power, the futility of defying fate, and the vanity of rulers.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 2,
      title: "Journey to the End of the Earth – Environmental Awareness",
      content:
        "Tishani Doshi’s account of a journey to Antarctica. The chapter highlights the continent’s importance for understanding climate change and the need for global environmental responsibility.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 3,
      title: "The Enemy – Humanity and Moral Dilemma",
      content:
        "Pearl S. Buck’s story about a Japanese doctor who saves an American prisoner of war. The story explores the conflict between patriotism and humanity, and the triumph of compassion.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 4,
      title: "On the Face of It – Self-Acceptance",
      content:
        "Susan Hill’s play about two outcasts—a boy with a scarred face and an old man with one leg. The play explores self-acceptance, social stigma, and the healing power of connection.",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 5,
      title: "Memories of Childhood – Discrimination",
      content:
        "Two autobiographical accounts: Zitkala-Sa’s experience at a boarding school and Bama’s encounter with caste discrimination. The chapter highlights the pain of cultural erasure and social injustice.",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // HINDI — AROH
    // ================================================================
    {
      subjectCode: "HIN-ARO12",
      chapterIndex: 0,
      title: "आत्मपरिचय – आत्मकथात्मक कविता",
      content:
        "हरिवंश राय बच्चन की कविता ‘आत्मपरिचय’ में कवि अपने जीवन के संघर्षों, आकांक्षाओं और आत्मनिर्भरता का चित्रण करता है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-ARO12",
      chapterIndex: 13,
      title: "भक्तिन – महिला सशक्तिकरण",
      content:
        "महादेवी वर्मा का संस्मरण ‘भक्तिन’ एक साधारण महिला की असाधारण जीवन-शक्ति और स्वाभिमान का चित्रण करता है।",
      type: NOTE_TYPES.SUMMARY,
    },
    {
      subjectCode: "HIN-ARO12",
      chapterIndex: 14,
      title: "बाजार दर्शन – उपभोक्तावाद",
      content:
        "जैनेन्द्र कुमार का निबंध ‘बाजार दर्शन’ आधुनिक उपभोक्तावादी संस्कृति पर व्यंग्य करता है और बाजार के मनोविज्ञान को उजागर करता है।",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // HINDI — VITAN
    // ================================================================
    {
      subjectCode: "HIN-VIT12",
      chapterIndex: 0,
      title: "सिल्वर वैडिंग – बचपन की स्मृतियाँ",
      content:
        "मनोहर श्याम जोशी का संस्मरण ‘सिल्वर वैडिंग’ बचपन की मासूमियत और पारिवारिक संबंधों की मधुर स्मृतियों को प्रस्तुत करता है।",
      type: NOTE_TYPES.SUMMARY,
    },

    // ================================================================
    // SANSKRIT — BHASWATI
    // ================================================================
    {
      subjectCode: "SAN-BHA12",
      chapterIndex: 0,
      title: "मङ्गलम् – शुभारंभ",
      content:
        "यह पाठ मङ्गलाचरण और शुभारंभ के महत्व पर केंद्रित है। इसमें जीवन में सकारात्मकता और शुभ कार्यों की प्रेरणा दी गई है।",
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
    // PHYSICS — 2–3 questions per chapter
    // ================================================================
    // Chapter 1 — Electric Charges and Fields
    {
      subjectCode: "PHY12",
      chapterIndex: 0,
      text: "The SI unit of electric flux is:",
      type: QUESTION_TYPES.MCQ,
      options: ["N m²/C", "N/C", "C/m²", "V/m"],
      correctAnswer: "N m²/C",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 0,
      text: "State Gauss’s law.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The total electric flux through a closed surface is equal to 1/ε₀ times the net charge enclosed.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 0,
      text: "Derive the expression for the electric field due to an infinitely long straight charged wire using Gauss’s law.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Consider a cylindrical Gaussian surface of radius r and length l. Flux through curved surface = E(2πrl). Enclosed charge = λl. By Gauss’s law, E(2πrl) = λl/ε₀ → E = λ/(2πε₀r).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 2 — Electrostatic Potential and Capacitance
    {
      subjectCode: "PHY12",
      chapterIndex: 1,
      text: "The capacitance of a parallel-plate capacitor with a dielectric of constant K is:",
      type: QUESTION_TYPES.MCQ,
      options: ["ε₀A/d", "Kε₀A/d", "ε₀A/(Kd)", "K²ε₀A/d"],
      correctAnswer: "Kε₀A/d",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 1,
      text: "Define electric potential.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Electric potential at a point is the work done per unit positive charge in bringing it from infinity to that point.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 3 — Current Electricity
    {
      subjectCode: "PHY12",
      chapterIndex: 2,
      text: "Kirchhoff’s junction rule is based on the conservation of:",
      type: QUESTION_TYPES.MCQ,
      options: ["Energy", "Charge", "Momentum", "Mass"],
      correctAnswer: "Charge",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 2,
      text: "State Ohm’s law.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "At constant temperature, the current through a conductor is directly proportional to the potential difference across its ends: V = IR.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 2,
      text: "Explain the principle of a potentiometer.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "A potentiometer is used to measure potential difference. A steady current flows through a uniform wire, so the potential drop across any length is proportional to that length. By comparing the balancing lengths for two cells, their EMFs can be compared.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 4 — Moving Charges and Magnetism
    {
      subjectCode: "PHY12",
      chapterIndex: 3,
      text: "The force between two parallel current-carrying conductors is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Attractive if currents are in the same direction", "Repulsive if currents are in the same direction", "Always attractive", "Always repulsive"],
      correctAnswer: "Attractive if currents are in the same direction",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 3,
      text: "State Ampere’s circuital law.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The line integral of the magnetic field around any closed path is equal to μ₀ times the total current enclosed by the path.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 5 — Magnetism and Matter
    {
      subjectCode: "PHY12",
      chapterIndex: 4,
      text: "Which of the following is a ferromagnetic material?",
      type: QUESTION_TYPES.MCQ,
      options: ["Copper", "Aluminium", "Iron", "Bismuth"],
      correctAnswer: "Iron",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 4,
      text: "Define magnetic susceptibility.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Magnetic susceptibility χ = M/H, where M is magnetisation and H is the magnetic field intensity.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 6 — Electromagnetic Induction
    {
      subjectCode: "PHY12",
      chapterIndex: 5,
      text: "Lenz’s law is a consequence of the conservation of:",
      type: QUESTION_TYPES.MCQ,
      options: ["Charge", "Momentum", "Energy", "Mass"],
      correctAnswer: "Energy",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 5,
      text: "State Faraday’s law of electromagnetic induction.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The induced EMF is directly proportional to the rate of change of magnetic flux through the circuit: ε = –dΦ/dt.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 7 — Alternating Current
    {
      subjectCode: "PHY12",
      chapterIndex: 6,
      text: "The power factor of a purely resistive AC circuit is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0", "1", "0.5", "Infinity"],
      correctAnswer: "1",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 6,
      text: "Define impedance.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Impedance Z is the effective resistance of an AC circuit, given by Z = √(R² + (X_L – X_C)²).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 8 — Electromagnetic Waves
    {
      subjectCode: "PHY12",
      chapterIndex: 7,
      text: "Which of the following has the shortest wavelength?",
      type: QUESTION_TYPES.MCQ,
      options: ["Radio waves", "Microwaves", "X-rays", "Gamma rays"],
      correctAnswer: "Gamma rays",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 7,
      text: "Write two properties of electromagnetic waves.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "1) They are transverse. 2) They travel at the speed of light in vacuum (c = 3 × 10⁸ m/s).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 9 — Ray Optics
    {
      subjectCode: "PHY12",
      chapterIndex: 8,
      text: "The power of a lens of focal length 50 cm is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0.5 D", "2 D", "5 D", "50 D"],
      correctAnswer: "2 D",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 8,
      text: "State the lens formula.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "1/v – 1/u = 1/f.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 8,
      text: "Derive the expression for the fringe width in Young’s double-slit experiment.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Path difference at a point P on the screen: Δ = yd/D. For constructive interference, Δ = nλ. Fringe width β = λD/d.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 10 — Wave Optics
    {
      subjectCode: "PHY12",
      chapterIndex: 9,
      text: "The phenomenon of bending of light around obstacles is called:",
      type: QUESTION_TYPES.MCQ,
      options: ["Reflection", "Refraction", "Diffraction", "Dispersion"],
      correctAnswer: "Diffraction",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 9,
      text: "State Huygens’ principle.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Every point on a wavefront acts as a secondary source of spherical wavelets, and the common tangent to these wavelets gives the new wavefront.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 11 — Dual Nature
    {
      subjectCode: "PHY12",
      chapterIndex: 10,
      text: "The photoelectric effect demonstrates the:",
      type: QUESTION_TYPES.MCQ,
      options: ["Wave nature of light", "Particle nature of light", "Dual nature of light", "Interference of light"],
      correctAnswer: "Particle nature of light",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 10,
      text: "Write Einstein’s photoelectric equation.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "K_max = hν – φ, where φ is the work function.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 12 — Atoms
    {
      subjectCode: "PHY12",
      chapterIndex: 11,
      text: "The radius of the first Bohr orbit of hydrogen is:",
      type: QUESTION_TYPES.MCQ,
      options: ["0.53 Å", "1.06 Å", "2.12 Å", "0.26 Å"],
      correctAnswer: "0.53 Å",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 11,
      text: "State Bohr’s quantisation condition.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Angular momentum of an electron in a stationary orbit is an integral multiple of h/2π: L = nh/2π.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 13 — Nuclei
    {
      subjectCode: "PHY12",
      chapterIndex: 12,
      text: "The binding energy per nucleon is maximum for:",
      type: QUESTION_TYPES.MCQ,
      options: ["Hydrogen", "Helium", "Iron", "Uranium"],
      correctAnswer: "Iron",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 12,
      text: "Define half-life of a radioactive substance.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Half-life is the time in which half of the radioactive nuclei in a sample decay: T₁/₂ = 0.693/λ.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 14 — Semiconductor Electronics
    {
      subjectCode: "PHY12",
      chapterIndex: 13,
      text: "In a p-n junction diode under forward bias, the:",
      type: QUESTION_TYPES.MCQ,
      options: ["Depletion region widens", "Depletion region narrows", "Resistance increases", "Current is zero"],
      correctAnswer: "Depletion region narrows",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "PHY12",
      chapterIndex: 13,
      text: "What is a rectifier?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "A rectifier is a device that converts alternating current (AC) into direct current (DC) using diodes.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // ================================================================
    // CHEMISTRY — 2 questions per chapter
    // ================================================================
    // Chapter 1 — Solutions
    {
      subjectCode: "CHE12",
      chapterIndex: 0,
      text: "Raoult’s law is applicable to:",
      type: QUESTION_TYPES.MCQ,
      options: ["Ideal solutions", "Non-ideal solutions", "Colloids", "Suspensions"],
      correctAnswer: "Ideal solutions",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 0,
      text: "Define colligative properties.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Colligative properties are properties of solutions that depend only on the number of solute particles, not on their nature.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 2 — Electrochemistry
    {
      subjectCode: "CHE12",
      chapterIndex: 1,
      text: "The Nernst equation is used to calculate:",
      type: QUESTION_TYPES.MCQ,
      options: ["Cell potential", "Conductance", "Molar mass", "pH"],
      correctAnswer: "Cell potential",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 1,
      text: "State Kohlrausch’s law.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "At infinite dilution, the molar conductivity of an electrolyte is the sum of the ionic conductivities of its constituent ions.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 3 — Chemical Kinetics
    {
      subjectCode: "CHE12",
      chapterIndex: 2,
      text: "The rate constant of a first-order reaction has units:",
      type: QUESTION_TYPES.MCQ,
      options: ["mol L⁻¹ s⁻¹", "s⁻¹", "L mol⁻¹ s⁻¹", "mol² L⁻² s⁻¹"],
      correctAnswer: "s⁻¹",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 2,
      text: "Define order of a reaction.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The order of a reaction is the sum of the powers of the concentration terms in the rate law.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 4 — d- and f-Block Elements
    {
      subjectCode: "CHE12",
      chapterIndex: 3,
      text: "Which of the following is a transition element?",
      type: QUESTION_TYPES.MCQ,
      options: ["Zn", "Fe", "Ca", "Na"],
      correctAnswer: "Fe",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 3,
      text: "What is lanthanoid contraction?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The steady decrease in atomic and ionic radii of lanthanoids with increasing atomic number due to poor shielding of 4f electrons.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 5 — Coordination Compounds
    {
      subjectCode: "CHE12",
      chapterIndex: 4,
      text: "The coordination number of central metal ion in [Fe(CN)₆]³⁻ is:",
      type: QUESTION_TYPES.MCQ,
      options: ["3", "4", "6", "8"],
      correctAnswer: "6",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 4,
      text: "What are ligands?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Ligands are ions or molecules that donate electron pairs to the central metal ion to form coordinate bonds.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 6 — Haloalkanes and Haloarenes
    {
      subjectCode: "CHE12",
      chapterIndex: 5,
      text: "SN2 reactions are favoured by:",
      type: QUESTION_TYPES.MCQ,
      options: ["Primary halides", "Tertiary halides", "Aromatic halides", "Vinylic halides"],
      correctAnswer: "Primary halides",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 5,
      text: "Differentiate between SN1 and SN2 mechanisms.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "SN1 is a two-step process via carbocation intermediate, favoured by tertiary halides. SN2 is a one-step concerted process, favoured by primary halides.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 7 — Alcohols, Phenols and Ethers
    {
      subjectCode: "CHE12",
      chapterIndex: 6,
      text: "Phenol is more acidic than ethanol because:",
      type: QUESTION_TYPES.MCQ,
      options: ["Phenoxide ion is resonance-stabilised", "Ethanol is a weaker acid", "Phenol has a higher molecular mass", "Phenol is aromatic"],
      correctAnswer: "Phenoxide ion is resonance-stabilised",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 6,
      text: "Write the Williamson synthesis for ethers.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "R–X + R’–ONa → R–O–R’ + NaX. It is an SN2 reaction between an alkyl halide and a sodium alkoxide.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 8 — Aldehydes, Ketones and Carboxylic Acids
    {
      subjectCode: "CHE12",
      chapterIndex: 7,
      text: "Tollens’ reagent is used to detect:",
      type: QUESTION_TYPES.MCQ,
      options: ["Ketones", "Aldehydes", "Alcohols", "Carboxylic acids"],
      correctAnswer: "Aldehydes",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 7,
      text: "Why are carboxylic acids more acidic than alcohols?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The carboxylate ion is resonance-stabilised, which stabilises the conjugate base and increases acidity.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Amines
    {
      subjectCode: "CHE12",
      chapterIndex: 8,
      text: "The order of basicity of amines in aqueous solution is:",
      type: QUESTION_TYPES.MCQ,
      options: ["NH₃ > 1° > 2° > 3°", "2° > 1° > 3° > NH₃", "3° > 2° > 1° > NH₃", "1° > 2° > 3° > NH₃"],
      correctAnswer: "2° > 1° > 3° > NH₃",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 8,
      text: "What are diazonium salts? Give one reaction.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Diazonium salts contain the –N₂⁺ group (e.g., benzene diazonium chloride). They undergo coupling reactions with phenols to form azo dyes.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 10 — Biomolecules
    {
      subjectCode: "CHE12",
      chapterIndex: 9,
      text: "The linkage between two amino acids in a protein is called:",
      type: QUESTION_TYPES.MCQ,
      options: ["Glycosidic bond", "Peptide bond", "Phosphodiester bond", "Hydrogen bond"],
      correctAnswer: "Peptide bond",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "CHE12",
      chapterIndex: 9,
      text: "Differentiate between DNA and RNA.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "DNA contains deoxyribose sugar and bases A, T, G, C; it is double-stranded. RNA contains ribose sugar and bases A, U, G, C; it is usually single-stranded.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // BIOLOGY — 2 questions per chapter
    // ================================================================
    // Chapter 1 — Sexual Reproduction in Flowering Plants
    {
      subjectCode: "BIO12",
      chapterIndex: 0,
      text: "Double fertilisation involves:",
      type: QUESTION_TYPES.MCQ,
      options: ["Syngamy only", "Triple fusion only", "Syngamy and triple fusion", "Pollination and fertilisation"],
      correctAnswer: "Syngamy and triple fusion",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 0,
      text: "What is apomixis?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Apomixis is asexual reproduction in plants that mimics sexual reproduction, producing seeds without fertilisation.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 2 — Human Reproduction
    {
      subjectCode: "BIO12",
      chapterIndex: 1,
      text: "Fertilisation in humans normally occurs in the:",
      type: QUESTION_TYPES.MCQ,
      options: ["Uterus", "Ovary", "Fallopian tube", "Cervix"],
      correctAnswer: "Fallopian tube",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 1,
      text: "Explain the phases of the menstrual cycle.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Menstrual phase (days 1–5): shedding of endometrium. Follicular phase (days 6–13): follicle maturation, oestrogen rise. Ovulation (day 14): release of egg. Luteal phase (days 15–28): corpus luteum secretes progesterone; if no fertilisation, corpus luteum degenerates and menstruation begins.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 3 — Reproductive Health
    {
      subjectCode: "BIO12",
      chapterIndex: 2,
      text: "Which of the following is a surgical contraceptive method?",
      type: QUESTION_TYPES.MCQ,
      options: ["Condom", "Pill", "Vasectomy", "IUD"],
      correctAnswer: "Vasectomy",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 2,
      text: "What is amniocentesis? Why is it misused?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Amniocentesis is a prenatal diagnostic technique. It is misused for foetal sex determination, leading to female foeticide; hence it is legally banned for this purpose.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 4 — Principles of Inheritance
    {
      subjectCode: "BIO12",
      chapterIndex: 3,
      text: "The phenotypic ratio of a dihybrid cross in F₂ is:",
      type: QUESTION_TYPES.MCQ,
      options: ["3:1", "1:2:1", "9:3:3:1", "1:1"],
      correctAnswer: "9:3:3:1",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 3,
      text: "What is incomplete dominance? Give an example.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "In incomplete dominance, the F₁ hybrid shows an intermediate phenotype. Example: pink flowers in Snapdragon (Antirrhinum).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 5 — Molecular Basis of Inheritance
    {
      subjectCode: "BIO12",
      chapterIndex: 4,
      text: "DNA replication is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Conservative", "Semi-conservative", "Dispersive", "Non-conservative"],
      correctAnswer: "Semi-conservative",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 4,
      text: "Explain the process of transcription.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Transcription is the synthesis of mRNA from a DNA template. RNA polymerase binds to the promoter, unwinds DNA, and adds complementary RNA nucleotides (A→U, T→A, G→C, C→G). It terminates at the terminator sequence. In eukaryotes, the primary transcript is processed (capping, tailing, splicing).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 6 — Evolution
    {
      subjectCode: "BIO12",
      chapterIndex: 5,
      text: "Hardy-Weinberg principle states that allele frequencies in a population remain constant unless:",
      type: QUESTION_TYPES.MCQ,
      options: ["Mutation occurs", "Random mating occurs", "Population is large", "No gene flow occurs"],
      correctAnswer: "Mutation occurs",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 5,
      text: "What is adaptive radiation?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Adaptive radiation is the rapid diversification of a single ancestral lineage into many species occupying different ecological niches. Example: Darwin’s finches.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 7 — Human Health and Disease
    {
      subjectCode: "BIO12",
      chapterIndex: 6,
      text: "AIDS is caused by:",
      type: QUESTION_TYPES.MCQ,
      options: ["HIV", "HPV", "HBV", "HCV"],
      correctAnswer: "HIV",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 6,
      text: "Differentiate between active and passive immunity.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Active immunity is developed by the body’s own immune response after exposure to an antigen (e.g., vaccination). Passive immunity is acquired by transferring antibodies from another source (e.g., colostrum, antiserum).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 8 — Microbes in Human Welfare
    {
      subjectCode: "BIO12",
      chapterIndex: 7,
      text: "Which microbe is used in the production of curd?",
      type: QUESTION_TYPES.MCQ,
      options: ["Yeast", "Lactobacillus", "Aspergillus", "Penicillium"],
      correctAnswer: "Lactobacillus",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 7,
      text: "What is biogas? Name the microbes involved.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Biogas is a mixture of methane (CH₄) and CO₂ produced by anaerobic digestion of organic matter. Methanogens (e.g., Methanobacterium) produce methane.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Biotechnology: Principles and Processes
    {
      subjectCode: "BIO12",
      chapterIndex: 8,
      text: "Restriction enzymes are also called:",
      type: QUESTION_TYPES.MCQ,
      options: ["Molecular scissors", "Molecular glue", "Vectors", "Probes"],
      correctAnswer: "Molecular scissors",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 8,
      text: "Explain the steps of PCR.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "PCR has three steps: denaturation (94°C, DNA strands separate), annealing (50–60°C, primers bind), and extension (72°C, Taq polymerase synthesises new strands). Repeated cycles amplify DNA exponentially.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 10 — Biotechnology and its Applications
    {
      subjectCode: "BIO12",
      chapterIndex: 9,
      text: "Bt cotton is resistant to:",
      type: QUESTION_TYPES.MCQ,
      options: ["Bollworm", "Aphids", "Whitefly", "Root rot"],
      correctAnswer: "Bollworm",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 9,
      text: "What is gene therapy?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Gene therapy is a technique for correcting a defective gene by delivering a normal copy of the gene into a patient’s cells. Example: treatment of ADA deficiency.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 11 — Organisms and Populations
    {
      subjectCode: "BIO12",
      chapterIndex: 10,
      text: "The logistic growth equation is:",
      type: QUESTION_TYPES.MCQ,
      options: ["dN/dt = rN", "dN/dt = rN(1 – N/K)", "dN/dt = rN²", "dN/dt = rN + K"],
      correctAnswer: "dN/dt = rN(1 – N/K)",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 10,
      text: "Define mutualism with an example.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Mutualism is a symbiotic relationship in which both species benefit. Example: lichen (alga + fungus), mycorrhiza (fungus + plant roots).",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 12 — Ecosystem
    {
      subjectCode: "BIO12",
      chapterIndex: 11,
      text: "The 10% law in ecology refers to:",
      type: QUESTION_TYPES.MCQ,
      options: ["Energy transfer between trophic levels", "Productivity of plants", "Decomposition rate", "Nutrient cycling"],
      correctAnswer: "Energy transfer between trophic levels",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 11,
      text: "What is an ecological pyramid? Name its types.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "An ecological pyramid is a graphical representation of the relationship between organisms at different trophic levels. Types: pyramid of numbers, pyramid of biomass, pyramid of energy.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 13 — Biodiversity and Conservation
    {
      subjectCode: "BIO12",
      chapterIndex: 12,
      text: "Which of the following is a biodiversity hotspot in India?",
      type: QUESTION_TYPES.MCQ,
      options: ["Thar Desert", "Western Ghats", "Indo-Gangetic Plain", "Deccan Plateau"],
      correctAnswer: "Western Ghats",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "BIO12",
      chapterIndex: 12,
      text: "Differentiate between in-situ and ex-situ conservation.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "In-situ conservation protects species in their natural habitat (e.g., national parks, biosphere reserves). Ex-situ conservation protects species outside their natural habitat (e.g., zoos, botanical gardens, seed banks).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // MATHEMATICS — 2 questions per chapter
    // ================================================================
    // Chapter 1 — Relations and Functions
    {
      subjectCode: "MATH12",
      chapterIndex: 0,
      text: "A function f: A → B is one-one if:",
      type: QUESTION_TYPES.MCQ,
      options: ["f(a) = f(b) ⇒ a = b", "f(a) ≠ f(b) ⇒ a ≠ b", "Every element of B has a pre-image", "f is onto"],
      correctAnswer: "f(a) = f(b) ⇒ a = b",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 0,
      text: "Define an equivalence relation.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "A relation that is reflexive, symmetric, and transitive is called an equivalence relation.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // Chapter 2 — Inverse Trigonometric Functions
    {
      subjectCode: "MATH12",
      chapterIndex: 1,
      text: "The principal value of sin⁻¹(1/2) is:",
      type: QUESTION_TYPES.MCQ,
      options: ["π/6", "π/3", "π/4", "π/2"],
      correctAnswer: "π/6",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 1,
      text: "Prove that sin⁻¹x + cos⁻¹x = π/2.",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "Let sin⁻¹x = θ ⇒ sinθ = x. Then cos(π/2 – θ) = x ⇒ π/2 – θ = cos⁻¹x ⇒ θ + cos⁻¹x = π/2.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 3 — Matrices
    {
      subjectCode: "MATH12",
      chapterIndex: 2,
      text: "If A is a square matrix, then A + Aᵀ is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Symmetric", "Skew-symmetric", "Diagonal", "Identity"],
      correctAnswer: "Symmetric",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 2,
      text: "Find the inverse of matrix A = [[2, 1], [1, 1]].",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "A⁻¹ = [[1, –1], [–1, 2]].",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 4 — Determinants
    {
      subjectCode: "MATH12",
      chapterIndex: 3,
      text: "If |A| = 5, then |adj A| for a 3×3 matrix is:",
      type: QUESTION_TYPES.MCQ,
      options: ["5", "25", "125", "1/5"],
      correctAnswer: "25",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 3,
      text: "Solve the system using Cramer’s rule: x + y = 3, 2x – y = 0.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "D = –3, Dx = –3, Dy = –6. x = 1, y = 2.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 5 — Continuity and Differentiability
    {
      subjectCode: "MATH12",
      chapterIndex: 4,
      text: "If f(x) = |x|, then f is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Continuous but not differentiable at x = 0", "Differentiable at x = 0", "Discontinuous at x = 0", "Constant"],
      correctAnswer: "Continuous but not differentiable at x = 0",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 4,
      text: "State Rolle’s theorem.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "If f is continuous on [a, b], differentiable on (a, b), and f(a) = f(b), then there exists at least one c in (a, b) such that f’(c) = 0.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 6 — Application of Derivatives
    {
      subjectCode: "MATH12",
      chapterIndex: 5,
      text: "The function f(x) = x² is increasing on:",
      type: QUESTION_TYPES.MCQ,
      options: ["(–∞, 0)", "(0, ∞)", "(–∞, ∞)", "Nowhere"],
      correctAnswer: "(0, ∞)",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 5,
      text: "Find the maximum value of f(x) = 3x⁴ – 8x³ + 12x² – 48x + 25 on [0, 3].",
      type: QUESTION_TYPES.LONG_ANSWER,
      correctAnswer:
        "f’(x) = 12x³ – 24x² + 24x – 48 = 12(x³ – 2x² + 2x – 4) = 12(x – 2)(x² + 2). Critical point x = 2. f(0) = 25, f(2) = –39, f(3) = 16. Maximum = 25 at x = 0.",
      difficulty: DIFFICULTY_LEVELS.HARD,
    },

    // Chapter 7 — Integrals
    {
      subjectCode: "MATH12",
      chapterIndex: 6,
      text: "∫eˣ (sin x + cos x) dx =",
      type: QUESTION_TYPES.MCQ,
      options: ["eˣ sin x + C", "eˣ cos x + C", "eˣ (sin x – cos x) + C", "eˣ (sin x + cos x) + C"],
      correctAnswer: "eˣ sin x + C",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 6,
      text: "Evaluate ∫₀^(π/2) sin²x dx.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "∫₀^(π/2) (1 – cos 2x)/2 dx = [x/2 – sin 2x/4]₀^(π/2) = π/4.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 8 — Application of Integrals
    {
      subjectCode: "MATH12",
      chapterIndex: 7,
      text: "The area bounded by y = x², x = 0, x = 2, and x-axis is:",
      type: QUESTION_TYPES.MCQ,
      options: ["4/3", "8/3", "2", "4"],
      correctAnswer: "8/3",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 7,
      text: "Find the area between y = x² and y = x.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Intersection at x = 0 and x = 1. Area = ∫₀¹ (x – x²) dx = [x²/2 – x³/3]₀¹ = 1/6.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 9 — Differential Equations
    {
      subjectCode: "MATH12",
      chapterIndex: 8,
      text: "The order of the differential equation d²y/dx² + y = 0 is:",
      type: QUESTION_TYPES.MCQ,
      options: ["1", "2", "3", "0"],
      correctAnswer: "2",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 8,
      text: "Solve dy/dx = y/x.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "dy/y = dx/x → ln|y| = ln|x| + C → y = kx.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 10 — Vector Algebra
    {
      subjectCode: "MATH12",
      chapterIndex: 9,
      text: "If a·b = 0, then vectors a and b are:",
      type: QUESTION_TYPES.MCQ,
      options: ["Parallel", "Perpendicular", "Equal", "Opposite"],
      correctAnswer: "Perpendicular",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 9,
      text: "Find the area of the parallelogram with adjacent sides a = i + j and b = j + k.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "a × b = (1, 1, 0) × (0, 1, 1) = (1, –1, 1). Area = |a × b| = √3.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 11 — Three Dimensional Geometry
    {
      subjectCode: "MATH12",
      chapterIndex: 10,
      text: "The direction cosines of the x-axis are:",
      type: QUESTION_TYPES.MCQ,
      options: ["(1, 0, 0)", "(0, 1, 0)", "(0, 0, 1)", "(1, 1, 1)"],
      correctAnswer: "(1, 0, 0)",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 10,
      text: "Find the distance of the point (1, 2, 3) from the plane 2x – 3y + 6z = 14.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "|2(1) – 3(2) + 6(3) – 14| / √(4 + 9 + 36) = |2 – 6 + 18 – 14| / 7 = 0 / 7 = 0.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 12 — Linear Programming
    {
      subjectCode: "MATH12",
      chapterIndex: 11,
      text: "The feasible region of a linear programming problem is:",
      type: QUESTION_TYPES.MCQ,
      options: ["Always bounded", "Always unbounded", "May be bounded or unbounded", "Always a triangle"],
      correctAnswer: "May be bounded or unbounded",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 11,
      text: "Maximise Z = 3x + 4y subject to x + y ≤ 4, x ≥ 0, y ≥ 0.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "Vertices: (0,0), (4,0), (0,4). Z values: 0, 12, 16. Maximum Z = 16 at (0, 4).",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // Chapter 13 — Probability
    {
      subjectCode: "MATH12",
      chapterIndex: 12,
      text: "Bayes’ theorem is used to find:",
      type: QUESTION_TYPES.MCQ,
      options: ["Prior probability", "Posterior probability", "Marginal probability", "Joint probability"],
      correctAnswer: "Posterior probability",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "MATH12",
      chapterIndex: 12,
      text: "A bag contains 5 red and 3 blue balls. Two balls are drawn without replacement. Find the probability that both are red.",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer: "(5/8) × (4/7) = 20/56 = 5/14.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // ENGLISH — FLAMINGO (1 question per chapter)
    // ================================================================
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 0,
      text: "Why was Franz afraid of going to school in ‘The Last Lesson’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Franz was afraid because he had not learnt his French lesson on participles and feared M. Hamel’s scolding.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 1,
      text: "What are the two worlds of Saheb and Mukesh in ‘Lost Spring’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Saheb lives in the world of ragpicking, searching for ‘gold’ in garbage. Mukesh lives in the world of bangle-making, where poverty and tradition trap him.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 2,
      text: "How did William Douglas overcome his fear of water?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "He took swimming lessons from an instructor, practised diligently, and gradually conquered his fear through determination.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 3,
      text: "What is the significance of the rattrap in the story?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The rattrap symbolises the world, which traps people in materialism and negativity. The peddler’s redemption shows that kindness can break the trap.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 4,
      text: "How did Gandhi help the indigo sharecroppers of Champaran?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Gandhi investigated their grievances, negotiated with the British landlords, and secured a partial refund and abolition of the oppressive tinkathia system.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 5,
      text: "What is the tone of ‘Poets and Pancakes’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The tone is humorous and satirical, blending affection with gentle mockery of the film industry.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 6,
      text: "Why does Umberto Eco consider interviews intrusive?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Eco feels interviews invade privacy and often distort the interviewee’s views for sensationalism.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 7,
      text: "What is the gap between Sophie’s dreams and reality in ‘Going Places’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Sophie dreams of a glamorous life with Danny Casey, but reality offers her a mundane, working-class existence.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 8,
      text: "What is the poet’s fear in ‘My Mother at Sixty-six’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The poet fears losing her mother, whose ageing face reminds her of mortality and separation.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 9,
      text: "What does Pablo Neruda mean by ‘keeping quiet’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "He urges humanity to pause, introspect, and break the cycle of violence and exploitation through silence and self-reflection.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 10,
      text: "How does Keats describe the permanence of beauty in ‘A Thing of Beauty’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Keats says beauty is eternal and never fades; it provides joy and a reason to live despite sorrow.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 11,
      text: "What is the poet’s criticism in ‘A Roadside Stand’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The poet criticises urban indifference to rural poverty and the exploitation of poor farmers.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-FLA12",
      chapterIndex: 12,
      text: "What do Aunt Jennifer’s tigers symbolise?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The tigers symbolise Aunt Jennifer’s suppressed desires for freedom and power, contrasting with her oppressive married life.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // ENGLISH — VISTAS (1 question per chapter)
    // ================================================================
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 0,
      text: "What is the significance of the third level in the story?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The third level symbolises escapism—a fantasy world where Charley can escape the anxieties of modern life.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 1,
      text: "How does the Tiger King meet his end?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The Tiger King is killed by a wooden tiger toy with a sliver that infects him—ironically fulfilling the prophecy that his death would come from a tiger.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 2,
      text: "Why is Antarctica important for the study of climate change?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Antarctica’s ice cores contain records of past climate, helping scientists understand climate change and its global impact.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 3,
      text: "What is the moral dilemma faced by Dr Sadao in ‘The Enemy’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Dr Sadao must choose between his patriotic duty as a Japanese doctor and his humanitarian duty to save an American prisoner of war.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 4,
      text: "How does Mr Lamb help Derry in ‘On the Face of It’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "Mr Lamb helps Derry see beyond his scarred face, teaching him self-acceptance and the value of inner qualities.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "ENG-VIS12",
      chapterIndex: 5,
      text: "What forms of discrimination are depicted in ‘Memories of Childhood’?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "The chapter depicts racial discrimination (Zitkala-Sa) and caste discrimination (Bama), highlighting the pain of social exclusion.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // HINDI — AROH (1 question per selected chapter)
    // ================================================================
    {
      subjectCode: "HIN-ARO12",
      chapterIndex: 0,
      text: "‘आत्मपरिचय’ कविता में कवि अपने जीवन के किन पक्षों को उजागर करता है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "कवि अपने संघर्षों, आकांक्षाओं और आत्मनिर्भरता को उजागर करता है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "HIN-ARO12",
      chapterIndex: 13,
      text: "‘भक्तिन’ पाठ में भक्तिन के चरित्र की किन विशेषताओं का चित्रण है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "भक्तिन में असाधारण जीवन-शक्ति, स्वाभिमान और कर्तव्यनिष्ठा का चित्रण है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      subjectCode: "HIN-ARO12",
      chapterIndex: 14,
      text: "‘बाजार दर्शन’ निबंध का मुख्य उद्देश्य क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "यह निबंध उपभोक्तावादी संस्कृति पर व्यंग्य करता है और बाजार के मनोविज्ञान को उजागर करता है।",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },

    // ================================================================
    // HINDI — VITAN
    // ================================================================
    {
      subjectCode: "HIN-VIT12",
      chapterIndex: 0,
      text: "‘सिल्वर वैडिंग’ संस्मरण का मुख्य भाव क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "यह संस्मरण बचपन की मासूमियत और पारिवारिक संबंधों की मधुर स्मृतियों को प्रस्तुत करता है।",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },

    // ================================================================
    // SANSKRIT — BHASWATI
    // ================================================================
    {
      subjectCode: "SAN-BHA12",
      chapterIndex: 0,
      text: "मङ्गलम् पाठ का मुख्य संदेश क्या है?",
      type: QUESTION_TYPES.SHORT_ANSWER,
      correctAnswer:
        "यह पाठ जीवन में मङ्गलाचरण और शुभ कार्यों की प्रेरणा देता है।",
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
      subjectCode: "PHY12",
      title: `Class 12 Physics – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 25,
      totalMarks: 25,
    })),

    // Chemistry — 10 tests
    ...Array.from({ length: 10 }, (_, i) => ({
      subjectCode: "CHE12",
      title: `Class 12 Chemistry – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 25,
      totalMarks: 25,
    })),

    // Biology — 13 tests
    ...Array.from({ length: 13 }, (_, i) => ({
      subjectCode: "BIO12",
      title: `Class 12 Biology – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 25,
      totalMarks: 25,
    })),

    // Mathematics — 13 tests
    ...Array.from({ length: 13 }, (_, i) => ({
      subjectCode: "MATH12",
      title: `Class 12 Maths – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 25,
      totalMarks: 25,
    })),

    // English Flamingo — 13 tests
    ...Array.from({ length: 13 }, (_, i) => ({
      subjectCode: "ENG-FLA12",
      title: `English Flamingo – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),

    // English Vistas — 6 tests
    ...Array.from({ length: 6 }, (_, i) => ({
      subjectCode: "ENG-VIS12",
      title: `English Vistas – Chapter ${i + 1} Quiz`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),

    // Hindi Aroh — 20 tests
    ...Array.from({ length: 20 }, (_, i) => ({
      subjectCode: "HIN-ARO12",
      title: `हिंदी आरोह – पाठ ${i + 1} प्रश्नोत्तरी`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),

    // Hindi Vitan — 3 tests
    ...Array.from({ length: 3 }, (_, i) => ({
      subjectCode: "HIN-VIT12",
      title: `हिंदी वितान – पाठ ${i + 1} प्रश्नोत्तरी`,
      chapterIndex: i,
      duration: 20,
      totalMarks: 20,
    })),

    // Sanskrit Bhaswati — 8 tests
    ...Array.from({ length: 8 }, (_, i) => ({
      subjectCode: "SAN-BHA12",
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

export async function seedClass12Content() {
  try {
    console.log("🌱 Seeding Class 12 NCERT content...");

    const { org } = await seedOrganizationAndAdmin();
    const cls = await seedClass12(org._id);
    const subjects = await seedSubjects(org._id, cls._id);

    await seedEnrollments(org._id, cls._id, subjects);
    await seedNotes(org._id, subjects);
    await seedQuestions(org._id, subjects);
    await seedTests(org._id, subjects);

    console.log("✅ Class 12 NCERT seed completed successfully.");
    console.log(`   – Subjects seeded: ${subjects.length}`);
    console.log(
      `   – Total chapters: ${subjects.reduce((acc, s) => acc + s.chapters.length, 0)}`
    );
  } catch (error) {
    console.error("❌ Error seeding Class 12 content:", error);
    throw error;
  }
}

// Execute if run directly
if (require.main === module) {
  mongoose
    .connect(process.env.MONGODB_URI!)
    .then(() => seedClass12Content())
    .then(() => mongoose.disconnect())
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}