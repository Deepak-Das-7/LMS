import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Organization } from "@/models/Organization";
import { User, type IUser } from "@/models/User";
import { ClassModel, type IClass } from "@/models/Class";
import { Subject, type ISubject } from "@/models/Subject";
import { Chapter, type IChapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { Video } from "@/models/Video";
import { Note } from "@/models/Note";
import { Book } from "@/models/Book";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { Notification } from "@/models/Notification";
import { pdfFileExists, saveUploadedFile } from "@/lib/storage";
import { slugify } from "@/lib/utils/slug";
import {
  ATTEMPT_STATUS,
  DIFFICULTY_LEVELS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTE_TYPES,
  NOTIFICATION_TYPES,
  ORG_PLANS,
  ORG_STATUSES,
  QUESTION_TYPES,
  ROLES,
  TEST_STATUS,
  USER_STATUS,
} from "@/constants/roles";

/** Generates a spec-compliant single-page PDF buffer with readable text. */
function buildSamplePdf(title: string, lines: string[]): Buffer {
  const esc = (s: string) =>
    s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

  const streamLines = [
    "BT",
    "/F1 18 Tf",
    "50 750 Td",
    `(${esc(title)}) Tj`,
    "/F1 11 Tf",
    "0 -28 Td",
    ...lines.flatMap((line) => [`(${esc(line)}) Tj`, "0 -18 Td"]),
    "ET",
  ];
  const streamContent = streamLines.join("\n");

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, "utf8");
}

async function ensurePdfFile(
  category: "notes" | "books",
  fileName: string,
  title: string,
  lines: string[],
  organizationSlug?: string
) {
  const buffer = buildSamplePdf(title, lines);
  try {
    const meta = await saveUploadedFile(buffer, {
      category,
      originalName: fileName,
      mimeType: "application/pdf",
      organizationSlug,
    });
    return { ...meta, uploaded: true };
  } catch (error) {
    console.warn(
      `[seed] Could not upload ${fileName} to Filebase (check FILEBASE_* env vars); recording fallback metadata.`,
      error instanceof Error ? error.message : error
    );
    return {
      fileKey: `${category}/${fileName}`,
      fileName,
      mimeType: "application/pdf",
      fileSize: buffer.length,
      uploaded: false,
    };
  }
}

interface CurriculumSeedSpec {
  name: string;
  description: string;
  order: number;
  subjects: Array<{
    name: string;
    description: string;
    chapters: Array<{
      title: string;
      description: string;
      isPublished?: boolean;
    }>;
  }>;
}

const CURRICULUM: CurriculumSeedSpec[] = [
  {
    name: "Class 8",
    description:
      "Middle school foundation in Mathematics, Science, and English communication skills.",
    order: 1,
    subjects: [
      {
        name: "Mathematics",
        description: "Rational numbers, linear equations, and basic geometry.",
        chapters: [
          {
            title: "Rational Numbers",
            description: "Properties of rational numbers and number line representation.",
          },
          {
            title: "Linear Equations in One Variable",
            description: "Solving linear equations and word problems.",
          },
          {
            title: "Understanding Quadrilaterals",
            description: "Polygons, angle sum property, and parallelograms.",
          },
        ],
      },
      {
        name: "Science",
        description: "Core middle school Physics, Chemistry, and Biology.",
        chapters: [
          {
            title: "Crop Production and Management",
            description: "Agricultural practices, irrigation, and harvesting.",
          },
          {
            title: "Microorganisms: Friend and Foe",
            description: "Useful and harmful microbes, food preservation.",
          },
          {
            title: "Force and Pressure",
            description: "Contact and non-contact forces, atmospheric pressure.",
          },
        ],
      },
      {
        name: "English",
        description: "Grammar, reading comprehension, and structured writing.",
        chapters: [
          {
            title: "Tenses and Active-Passive Voice",
            description: "Sentence transformation and tense consistency.",
          },
          {
            title: "Comprehension & Paragraph Writing",
            description: "Inference skills and formal paragraph structure.",
          },
        ],
      },
    ],
  },
  {
    name: "Class 9",
    description:
      "High school foundational concepts building readiness for Class 10 boards.",
    order: 2,
    subjects: [
      {
        name: "Mathematics",
        description: "Number systems, polynomials, coordinate geometry, and triangles.",
        chapters: [
          {
            title: "Number Systems",
            description: "Irrational numbers, real numbers, and laws of exponents.",
          },
          {
            title: "Polynomials",
            description: "Factor theorem, remainder theorem, and algebraic identities.",
          },
          {
            title: "Coordinate Geometry",
            description: "Cartesian plane, quadrants, and plotting points.",
          },
          {
            title: "Triangles",
            description: "Congruence rules (SAS, ASA, SSS, RHS) and inequalities.",
          },
        ],
      },
      {
        name: "Science",
        description: "Matter, cellular biology, and laws of motion.",
        chapters: [
          {
            title: "Matter in Our Surroundings",
            description: "States of matter, evaporation, and latent heat.",
          },
          {
            title: "The Fundamental Unit of Life",
            description: "Cell organelles, osmosis, and mitosis.",
          },
          {
            title: "Motion and Laws of Motion",
            description: "Velocity, acceleration, Newton's three laws, and momentum.",
          },
        ],
      },
      {
        name: "Social Science",
        description: "Modern history, Indian geography, and democratic politics.",
        chapters: [
          {
            title: "The French Revolution",
            description: "Causes, storming of the Bastille, and legacy of rights.",
          },
          {
            title: "India — Size and Location",
            description: "Latitudes, longitudes, standard meridian, and neighbors.",
          },
        ],
      },
    ],
  },
  {
    name: "Class 10",
    description:
      "Complete Class 10 board exam curriculum covering Mathematics, Science, English, Hindi, and Social Science.",
    order: 3,
    subjects: [
      {
        name: "Mathematics",
        description: "Algebra, Geometry, Trigonometry, and Coordinate Geometry.",
        chapters: [
          {
            title: "Real Numbers",
            description:
              "Euclid's division lemma, Fundamental Theorem of Arithmetic, and irrational numbers.",
          },
          {
            title: "Polynomials",
            description:
              "Zeroes of a polynomial and relationship between zeroes and coefficients.",
          },
          {
            title: "Quadratic Equations",
            description:
              "Factorization, quadratic formula, and nature of roots.",
          },
          {
            title: "Arithmetic Progressions",
            description: "nth term and sum of first n terms of an AP.",
          },
        ],
      },
      {
        name: "Science",
        description: "Physics, Chemistry, and Biology board exam modules.",
        chapters: [
          {
            title: "Chemical Reactions and Equations",
            description:
              "Types of chemical reactions, balancing equations, and redox.",
          },
          {
            title: "Life Processes",
            description: "Nutrition, respiration, transportation, and excretion.",
          },
          {
            title: "Light — Reflection and Refraction",
            description: "Spherical mirrors, lenses, magnification, and power.",
          },
          {
            title: "Electricity",
            description: "Ohm's law, series/parallel resistors, and Joule heating.",
          },
        ],
      },
      {
        name: "English",
        description: "Literature reader, analytical paragraphs, and grammar.",
        chapters: [
          {
            title: "A Letter to God & Nelson Mandela",
            description: "Theme analysis, character sketches, and key extracts.",
          },
          {
            title: "Modals, Determiners & Reported Speech",
            description: "Board exam grammar rules with solved exercises.",
          },
        ],
      },
      {
        name: "Hindi",
        description: "Hindi literature, grammar, and creative writing.",
        chapters: [
          {
            title: "Padya Khand — Surdas ke Pad",
            description: "Bhasha shaili, bhavarth, and important board questions.",
          },
          {
            title: "Vyakaran — Samas aur Vachya",
            description: "Types of Samas and Vachya parivartan rules.",
          },
        ],
      },
      {
        name: "Social Science",
        description: "History, Geography, Civics, and Economics.",
        chapters: [
          {
            title: "The Rise of Nationalism in Europe",
            description: "Treaty of Vienna, unification of Germany and Italy.",
          },
          {
            title: "Resources and Development",
            description: "Resource planning, land degradation, and soil types.",
          },
        ],
      },
    ],
  },
  {
    name: "Class 11",
    description:
      "Senior secondary Science & Mathematics foundation for boards and entrance exams.",
    order: 4,
    subjects: [
      {
        name: "Physics",
        description: "Kinematics, vectors, and Newtonian mechanics.",
        chapters: [
          {
            title: "Units and Measurements",
            description: "SI units, dimensional analysis, and error propagation.",
          },
          {
            title: "Motion in a Straight Line",
            description: "Instantaneous velocity, calculus kinematics, and graphs.",
          },
          {
            title: "Laws of Motion",
            description: "Free body diagrams, friction, and circular dynamics.",
          },
        ],
      },
      {
        name: "Chemistry",
        description: "Stoichiometry, atomic structure, and chemical bonding.",
        chapters: [
          {
            title: "Some Basic Concepts of Chemistry",
            description: "Mole concept, molarity, and limiting reagent.",
          },
          {
            title: "Structure of Atom",
            description: "Bohr model, quantum numbers, and electronic configuration.",
          },
        ],
      },
      {
        name: "Mathematics",
        description: "Sets, trigonometry, and complex algebra.",
        chapters: [
          {
            title: "Sets, Relations and Functions",
            description: "Venn diagrams, domain/range, and standard functions.",
          },
          {
            title: "Trigonometric Functions",
            description: "Radian measure, compound angles, and identities.",
          },
        ],
      },
    ],
  },
  {
    name: "Class 12",
    description:
      "Senior secondary board & competitive mastery in Physics, Chemistry, Mathematics, and Biology.",
    order: 5,
    subjects: [
      {
        name: "Physics",
        description: "Electrostatics, Current Electricity, Optics, and Modern Physics.",
        chapters: [
          {
            title: "Electric Charges and Fields",
            description: "Coulomb's law, electric flux, and Gauss's theorem.",
          },
          {
            title: "Current Electricity",
            description: "Drift velocity, Kirchhoff's rules, and Wheatstone bridge.",
          },
          {
            title: "Ray Optics and Optical Instruments",
            description: "Total internal reflection, prisms, and telescopes.",
          },
        ],
      },
      {
        name: "Chemistry",
        description: "Physical, inorganic, and organic chemistry.",
        chapters: [
          {
            title: "Solutions",
            description: "Raoult's law, colligative properties, and van't Hoff factor.",
          },
          {
            title: "Electrochemistry",
            description: "Nernst equation, conductance, and batteries.",
          },
        ],
      },
      {
        name: "Mathematics",
        description: "Matrices, calculus, vectors, and probability.",
        chapters: [
          {
            title: "Matrices and Determinants",
            description: "Matrix inverse, adjoint, and system of linear equations.",
          },
          {
            title: "Integrals",
            description: "Indefinite and definite integration by substitution and parts.",
          },
        ],
      },
      {
        name: "Biology",
        description: "Genetics, biotechnology, and reproduction.",
        chapters: [
          {
            title: "Molecular Basis of Inheritance",
            description: "DNA replication, transcription, translation, and lac operon.",
          },
        ],
      },
    ],
  },
  {
    name: "Competitive Exam Preparation",
    description:
      "Aptitude, logical reasoning, and general awareness test series for national competitive exams.",
    order: 6,
    subjects: [
      {
        name: "Quantitative Aptitude",
        description: "Speed arithmetic, percentages, ratios, and combinatorics.",
        chapters: [
          {
            title: "Percentages, Profit & Loss",
            description: "Successive percentage changes, markup, and discounts.",
          },
          {
            title: "Time, Speed & Distance",
            description: "Relative speed, trains, boats, and streams.",
          },
          {
            title: "Permutation & Combination",
            description: "Fundamental counting principle, nPr, and nCr.",
          },
        ],
      },
      {
        name: "Logical Reasoning",
        description: "Deductive logic, seating puzzles, and series.",
        chapters: [
          {
            title: "Syllogisms & Deductions",
            description: "Venn diagram method and either-or cases.",
          },
          {
            title: "Seating Arrangement & Puzzles",
            description: "Linear and circular arrangement strategies.",
          },
        ],
      },
      {
        name: "General Awareness",
        description: "Polity, economy, and science current affairs.",
        chapters: [
          {
            title: "Constitution & Fundamental Rights",
            description: "Articles 12-35, directive principles, and amendments.",
          },
          {
            title: "Space & Science Milestones (Draft)",
            description: "Upcoming draft chapter ready to be published.",
            isPublished: false,
          },
        ],
      },
    ],
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB:", uri);

  const teacherPasswordHash = await bcrypt.hash("Teacher@123", 12);
  const adminPasswordHash = await bcrypt.hash("Admin@123", 12);
  const studentPasswordHash = await bcrypt.hash("Student@123", 12);
  const superAdminPasswordHash = await bcrypt.hash("SuperAdmin@123", 12);

  // Drop legacy single-tenant unique indexes before creating multi-tenant compound indexes
  const legacyDrops: Array<{ collection: mongoose.Collection; indexName: string }> = [
    { collection: User.collection, indexName: "email_1" },
    { collection: User.collection, indexName: "enrollmentNumber_1" },
    { collection: ClassModel.collection, indexName: "slug_1" },
    { collection: Subject.collection, indexName: "classId_1_slug_1" },
    { collection: Enrollment.collection, indexName: "studentId_1_classId_1" },
    {
      collection: TestAttempt.collection,
      indexName: "testId_1_studentId_1_attemptNumber_1",
    },
  ];
  for (const { collection, indexName } of legacyDrops) {
    try {
      await collection.dropIndex(indexName);
      console.log(`Dropped legacy unique index: ${collection.collectionName}.${indexName}`);
    } catch {
      // Index does not exist or was already dropped
    }
  }

  // Upsert Platform Super Admin (unscoped)
  const superAdmin = await User.findOneAndUpdate(
    { email: "superadmin@edupulse.local", role: ROLES.SUPER_ADMIN },
    {
      name: "Platform Super Admin",
      email: "superadmin@edupulse.local",
      passwordHash: superAdminPasswordHash,
      role: ROLES.SUPER_ADMIN,
      status: USER_STATUS.ACTIVE,
      $unset: { organizationId: "" },
    },
    { upsert: true, returnDocument: "after" }
  );

  // Upsert Primary Tenant: Apex Academy
  const apexOrg = await Organization.findOneAndUpdate(
    { slug: "apex-academy" },
    {
      name: "Apex Academy",
      slug: "apex-academy",
      primaryColor: "#2563eb",
      secondaryColor: "#0f172a",
      contactEmail: "das.rn.apps@gmail.com",
      phone: "+91 9128753899",
      address: "Sector 62, Noida, India",
      plan: ORG_PLANS.PRO,
      status: ORG_STATUSES.ACTIVE,
      settings: {
        allowSelfRegistration: true,
        defaultEnrollmentStatus: ENROLLMENT_STATUS.ACTIVE,
        maxStudents: 500,
        maxTeachers: 25,
      },
      createdBy: superAdmin._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  // Backfill any pre-existing single-tenant documents missing organizationId -> apexOrg
  const missingOrgFilter = {
    $or: [{ organizationId: { $exists: false } }, { organizationId: null }],
  };
  await Promise.all([
    User.updateMany(
      { ...missingOrgFilter, role: { $ne: ROLES.SUPER_ADMIN } },
      { $set: { organizationId: apexOrg._id } }
    ),
    ClassModel.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Subject.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Chapter.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Enrollment.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Note.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Video.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Book.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Question.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Test.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    TestAttempt.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
    Notification.updateMany(missingOrgFilter, { $set: { organizationId: apexOrg._id } }),
  ]);

  // Synchronize compound tenant indexes across all collections
  await Promise.all([
    Organization.syncIndexes(),
    User.syncIndexes(),
    ClassModel.syncIndexes(),
    Subject.syncIndexes(),
    Chapter.syncIndexes(),
    Enrollment.syncIndexes(),
    Note.syncIndexes(),
    Video.syncIndexes(),
    Book.syncIndexes(),
    Question.syncIndexes(),
    Test.syncIndexes(),
    TestAttempt.syncIndexes(),
    Notification.syncIndexes(),
  ]);

  const apexAdmin = await User.findOneAndUpdate(
    { organizationId: apexOrg._id, email: "admin@edupulse.local" },
    {
      organizationId: apexOrg._id,
      name: "Apex Portal Admin",
      email: "admin@edupulse.local",
      passwordHash: adminPasswordHash,
      role: ROLES.ADMIN,
      status: USER_STATUS.ACTIVE,
    },
    { upsert: true, returnDocument: "after" }
  );

  if (!apexOrg.ownerId) {
    apexOrg.ownerId = apexAdmin._id;
    await apexOrg.save();
  }

  const teacher = await User.findOneAndUpdate(
    { organizationId: apexOrg._id, email: "teacher@edupulse.local" },
    {
      organizationId: apexOrg._id,
      name: "Dr. Meera Nair",
      email: "teacher@edupulse.local",
      passwordHash: teacherPasswordHash,
      role: ROLES.TEACHER,
      status: USER_STATUS.ACTIVE,
      phone: "+91 9811122233",
    },
    { upsert: true, returnDocument: "after" }
  );

  const studentSpecs = [
    {
      name: "Aarav Verma",
      email: "student@edupulse.local",
      enrollmentNumber: "STU260001",
      phone: "+91 9876543210",
      status: USER_STATUS.ACTIVE,
    },
    {
      name: "Ananya Iyer",
      email: "ananya@edupulse.local",
      enrollmentNumber: "STU260002",
      phone: "+91 9876543211",
      status: USER_STATUS.ACTIVE,
    },
    {
      name: "Rohan Kulkarni",
      email: "rohan@edupulse.local",
      enrollmentNumber: "STU260003",
      phone: "+91 9876543212",
      status: USER_STATUS.ACTIVE,
    },
    {
      name: "Priya Sharma",
      email: "priya@edupulse.local",
      enrollmentNumber: "STU260004",
      phone: "+91 9876543213",
      status: USER_STATUS.ACTIVE,
    },
    {
      name: "Kabir Malhotra",
      email: "kabir@edupulse.local",
      enrollmentNumber: "STU260005",
      phone: "+91 9876543214",
      status: USER_STATUS.ACTIVE,
    },
    {
      name: "Sneha Reddy",
      email: "sneha@edupulse.local",
      enrollmentNumber: "STU260006",
      phone: "+91 9876543215",
      status: USER_STATUS.INACTIVE,
    },
    {
      name: "Devansh Joshi (Apex)",
      email: "shared@demo.local",
      enrollmentNumber: "STU260099",
      phone: "+91 9876543299",
      status: USER_STATUS.ACTIVE,
    },
  ];

  const studentsByEmail = new Map<string, IUser>();
  for (const spec of studentSpecs) {
    const doc = await User.findOneAndUpdate(
      { organizationId: apexOrg._id, email: spec.email },
      {
        ...spec,
        organizationId: apexOrg._id,
        passwordHash: studentPasswordHash,
        role: ROLES.STUDENT,
      },
      { upsert: true, returnDocument: "after" }
    );
    studentsByEmail.set(spec.email, doc);
  }

  const primaryStudent = studentsByEmail.get("student@edupulse.local")!;

  // Create Classes, Subjects, Chapters
  const classMap = new Map<string, IClass>();
  const subjectMap = new Map<string, ISubject>();
  const chapterMap = new Map<string, IChapter>();

  for (const clsSpec of CURRICULUM) {
    const clsSlug = slugify(clsSpec.name);
    const clsDoc = await ClassModel.findOneAndUpdate(
      { organizationId: apexOrg._id, slug: clsSlug },
      {
        organizationId: apexOrg._id,
        name: clsSpec.name,
        slug: clsSlug,
        description: clsSpec.description,
        status: ENTITY_STATUS.ACTIVE,
        order: clsSpec.order,
        createdBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
    classMap.set(clsSpec.name, clsDoc);

    for (let sIdx = 0; sIdx < clsSpec.subjects.length; sIdx++) {
      const subSpec = clsSpec.subjects[sIdx];
      const subSlug = slugify(subSpec.name);
      const subDoc = await Subject.findOneAndUpdate(
        { organizationId: apexOrg._id, classId: clsDoc._id, slug: subSlug },
        {
          organizationId: apexOrg._id,
          name: subSpec.name,
          slug: subSlug,
          description: subSpec.description,
          classId: clsDoc._id,
          status: ENTITY_STATUS.ACTIVE,
          order: sIdx + 1,
          createdBy: teacher._id,
        },
        { upsert: true, returnDocument: "after" }
      );
      subjectMap.set(`${clsSpec.name}::${subSpec.name}`, subDoc);

      for (let cIdx = 0; cIdx < subSpec.chapters.length; cIdx++) {
        const chSpec = subSpec.chapters[cIdx];
        const chDoc = await Chapter.findOneAndUpdate(
          { organizationId: apexOrg._id, subjectId: subDoc._id, title: chSpec.title },
          {
            organizationId: apexOrg._id,
            title: chSpec.title,
            description: chSpec.description,
            order: cIdx + 1,
            classId: clsDoc._id,
            subjectId: subDoc._id,
            isPublished: chSpec.isPublished !== false,
            createdBy: teacher._id,
          },
          { upsert: true, returnDocument: "after" }
        );
        chapterMap.set(
          `${clsSpec.name}::${subSpec.name}::${chSpec.title}`,
          chDoc
        );
      }
    }
  }

  // Enrollments across classes
  const enrollmentPlan: Array<{ email: string; className: string }> = [
    { email: "student@edupulse.local", className: "Class 10" },
    { email: "student@edupulse.local", className: "Competitive Exam Preparation" },
    { email: "ananya@edupulse.local", className: "Class 10" },
    { email: "rohan@edupulse.local", className: "Class 12" },
    { email: "priya@edupulse.local", className: "Class 9" },
    { email: "kabir@edupulse.local", className: "Class 8" },
    { email: "kabir@edupulse.local", className: "Class 11" },
    { email: "shared@demo.local", className: "Class 10" },
  ];

  for (const item of enrollmentPlan) {
    const stu = studentsByEmail.get(item.email);
    const cls = classMap.get(item.className);
    if (!stu || !cls) continue;
    await Enrollment.findOneAndUpdate(
      { organizationId: apexOrg._id, studentId: stu._id, classId: cls._id },
      {
        organizationId: apexOrg._id,
        studentId: stu._id,
        classId: cls._id,
        status: ENROLLMENT_STATUS.ACTIVE,
        enrolledBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
  }

  // Helper to get IDs quickly
  const getCh = (c: string, s: string, ch: string) =>
    chapterMap.get(`${c}::${s}::${ch}`)!;

  // Seed rich, structured HTML & PDF Notes across classes
  const htmlNotes = [
    {
      key: ["Class 10", "Mathematics", "Real Numbers"],
      title: "Real Numbers — Quick Revision Notes",
      description:
        "Fundamental Theorem of Arithmetic, HCF/LCM relationships, irrationality proofs, and board exam tips.",
      htmlContent: `
        <h2>1. The Fundamental Theorem of Arithmetic</h2>
        <p>Every composite number can be factorized as a product of primes, and this prime factorization is <strong>unique</strong> apart from the order in which the prime factors occur.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Theorem</span>
          <p>For any composite integer <span class="note-formula">N</span>, we can write <span class="note-formula">N = p₁^a₁ × p₂^a₂ × ... × pₖ^aₖ</span> where <span class="note-formula">p₁ &lt; p₂ &lt; ... &lt; pₖ</span> are distinct primes.</p>
        </div>

        <h3>1.1 Finding HCF and LCM Using Prime Factors</h3>
        <ul>
          <li><span class="note-tag note-tag-blue">HCF</span> Product of the <strong>smallest power</strong> of each <strong>common</strong> prime factor in the numbers.</li>
          <li><span class="note-tag note-tag-emerald">LCM</span> Product of the <strong>greatest power</strong> of <strong>each</strong> prime factor involved in the numbers.</li>
        </ul>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Must-Memorize Relationship</span>
          <p>For any two positive integers <strong>a</strong> and <strong>b</strong>: <span class="note-formula">HCF(a, b) × LCM(a, b) = a × b</span></p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>The product rule <span class="note-formula">HCF × LCM = a × b</span> holds true <strong>only for two numbers</strong>. For three numbers a, b, c, <span class="note-formula">HCF(a,b,c) × LCM(a,b,c) ≠ a × b × c</span> in general!</p>
        </div>

        <h2>2. Revisiting Irrational Numbers</h2>
        <p>A number is irrational if it cannot be written in the form <span class="note-formula">p / q</span> where p and q are integers and <span class="note-formula">q ≠ 0</span>. Its decimal expansion is <strong>non-terminating and non-repeating</strong>.</p>
        <h3>2.1 Key Lemma for Proofs by Contradiction</h3>
        <ol>
          <li>Let <em>p</em> be a prime number. If <em>p</em> divides <span class="note-formula">a²</span>, then <em>p</em> divides <span class="note-formula">a</span> (where <em>a</em> is a positive integer).</li>
          <li>To prove <span class="note-formula">√2</span> or <span class="note-formula">√3</span> is irrational, assume <span class="note-formula">√p = a / b</span> with <span class="note-formula">HCF(a, b) = 1</span>, square both sides, and show both <em>a</em> and <em>b</em> share factor <em>p</em>—a contradiction.</li>
        </ol>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example</span>
          <p><strong>Problem:</strong> Given <span class="note-formula">HCF(306, 657) = 9</span>, find <span class="note-formula">LCM(306, 657)</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">LCM = (306 × 657) / 9 = 34 × 657 = 22,338</span>.</p>
        </div>
      `,
    },
    {
      key: ["Class 10", "Mathematics", "Quadratic Equations"],
      title: "Quadratic Equations — Discriminant & Roots Guide",
      description:
        "Standard form, factorization, quadratic formula, and nature of roots with comparison table.",
      htmlContent: `
        <h2>1. Standard Form &amp; Roots</h2>
        <p>A quadratic equation in variable <em>x</em> is an equation of the form <span class="note-formula">ax² + bx + c = 0</span>, where a, b, c are real numbers and <span class="note-formula">a ≠ 0</span>.</p>

        <h2>2. The Quadratic Formula</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Formula Box</span>
          <p>If <span class="note-formula">b² - 4ac ≥ 0</span>, the roots of <span class="note-formula">ax² + bx + c = 0</span> are given by:</p>
          <p><span class="note-formula">x = [ -b ± √(b² - 4ac) ] / 2a</span></p>
        </div>

        <h2>3. Nature of Roots (Discriminant D = b² - 4ac)</h2>
        <table>
          <thead>
            <tr>
              <th>Condition on Discriminant (D)</th>
              <th>Nature of Roots</th>
              <th>Graphical Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">D &gt; 0</span></td>
              <td><span class="note-tag note-tag-emerald">Two Distinct Real Roots</span></td>
              <td>Parabola cuts x-axis at 2 points</td>
            </tr>
            <tr>
              <td><span class="note-formula">D = 0</span></td>
              <td><span class="note-tag note-tag-blue">Two Equal Real Roots</span></td>
              <td>Parabola touches x-axis at 1 point</td>
            </tr>
            <tr>
              <td><span class="note-formula">D &lt; 0</span></td>
              <td><span class="note-tag note-tag-amber">No Real Roots</span></td>
              <td>Parabola does not intersect x-axis</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Board Exam Tip</span>
          <p>Always check <span class="note-formula">a ≠ 0</span> when solving "find k" problems—if a value of k makes the leading coefficient zero, discard that value!</p>
        </div>
      `,
    },
    {
      key: ["Class 10", "Science", "Chemical Reactions and Equations"],
      title: "Balancing Equations & Types of Reactions",
      description:
        "Complete visual guide to combination, decomposition, displacement, double displacement, and redox reactions.",
      htmlContent: `
        <h2>1. Indicators of a Chemical Reaction</h2>
        <p>A chemical change has occurred when we observe one or more of the following:</p>
        <ul>
          <li>Change in physical state (e.g., solid to gas)</li>
          <li>Change in color (e.g., iron nail turning copper-coated in <span class="note-formula">CuSO₄</span>)</li>
          <li>Evolution of a gas (e.g., <span class="note-formula">H₂</span> bubbles when Zn reacts with dilute <span class="note-formula">H₂SO₄</span>)</li>
          <li>Change in temperature (exothermic vs. endothermic)</li>
        </ul>

        <h2>2. Five Major Types of Chemical Reactions</h2>
        <table>
          <thead>
            <tr>
              <th>Reaction Type</th>
              <th>General Pattern</th>
              <th>Classic Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Combination</strong></td>
              <td><span class="note-formula">A + B → AB</span></td>
              <td><span class="note-formula">CaO + H₂O → Ca(OH)₂</span> (slaked lime)</td>
            </tr>
            <tr>
              <td><strong>Decomposition</strong></td>
              <td><span class="note-formula">AB → A + B</span></td>
              <td><span class="note-formula">2FeSO₄ → Fe₂O₃ + SO₂ + SO₃</span></td>
            </tr>
            <tr>
              <td><strong>Displacement</strong></td>
              <td><span class="note-formula">A + BC → AC + B</span></td>
              <td><span class="note-formula">Fe + CuSO₄ → FeSO₄ + Cu</span></td>
            </tr>
            <tr>
              <td><strong>Double Displacement</strong></td>
              <td><span class="note-formula">AB + CD → AD + CB</span></td>
              <td><span class="note-formula">Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl</span></td>
            </tr>
          </tbody>
        </table>

        <h3>2.1 Oxidation &amp; Reduction (Redox)</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Quick Memory Aid</span>
          <ul>
            <li><span class="note-tag note-tag-blue">Oxidation</span> Gain of Oxygen OR Loss of Hydrogen / Electrons</li>
            <li><span class="note-tag note-tag-emerald">Reduction</span> Loss of Oxygen OR Gain of Hydrogen / Electrons</li>
          </ul>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Daily Life Applications</span>
          <p><strong>Corrosion:</strong> Slow oxidation of metals (rusting of iron: <span class="note-formula">Fe₂O₃·xH₂O</span>).<br/>
          <strong>Rancidity:</strong> Oxidation of fats/oils in food; prevented by flushing snack packets with <strong>Nitrogen (N₂)</strong> gas.</p>
        </div>
      `,
    },
    {
      key: ["Class 10", "Science", "Electricity"],
      title: "Ohm's Law & Circuit Formulas",
      description:
        "Electric current, potential difference, series vs parallel circuits, power, and Joule heating.",
      htmlContent: `
        <h2>1. Electric Current &amp; Potential Difference</h2>
        <ul>
          <li><strong>Electric Current (I):</strong> Rate of flow of charge: <span class="note-formula">I = Q / t</span> (SI unit: <strong>Ampere, A</strong>).</li>
          <li><strong>Potential Difference (V):</strong> Work done per unit charge: <span class="note-formula">V = W / Q</span> (SI unit: <strong>Volt, V</strong>).</li>
        </ul>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Ohm's Law</span>
          <p>At constant temperature, current flowing through a conductor is directly proportional to potential difference across its ends: <span class="note-formula">V = I × R</span>.</p>
        </div>

        <h2>2. Resistors in Series vs. Parallel</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Series Combination</th>
              <th>Parallel Combination</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Equivalent Resistance</td>
              <td><span class="note-formula">R = R₁ + R₂ + R₃</span></td>
              <td><span class="note-formula">1/R = 1/R₁ + 1/R₂ + 1/R₃</span></td>
            </tr>
            <tr>
              <td>Current (I)</td>
              <td>Same across every resistor</td>
              <td>Divides inversely with resistance</td>
            </tr>
            <tr>
              <td>Voltage (V)</td>
              <td>Divides across resistors</td>
              <td>Same across every branch</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Heating Effect &amp; Electric Power</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Joule's Law &amp; Power</span>
          <ul>
            <li>Heat produced: <span class="note-formula">H = I²Rt = VIt</span> (Joules)</li>
            <li>Electric Power: <span class="note-formula">P = VI = I²R = V²/R</span> (Watts)</li>
            <li>Commercial Unit: <span class="note-formula">1 kWh = 3.6 × 10⁶ Joules</span></li>
          </ul>
        </div>
      `,
    },
    {
      key: ["Class 10", "Science", "Life Processes"],
      title: "Life Processes — Nutrition, Respiration & Circulation",
      description:
        "Human digestive enzymes, aerobic vs anaerobic respiration, and double circulation.",
      htmlContent: `
        <h2>1. Modes of Nutrition</h2>
        <ul>
          <li><span class="note-tag note-tag-emerald">Autotrophic</span> Organisms synthesize food from <span class="note-formula">CO₂ + H₂O</span> using sunlight &amp; chlorophyll.</li>
          <li><span class="note-tag note-tag-blue">Heterotrophic</span> Holozoic (humans, amoeba), Saprophytic (fungi), and Parasitic (cuscuta, tapeworm).</li>
        </ul>

        <h3>1.1 Key Human Digestive Enzymes</h3>
        <table>
          <thead>
            <tr>
              <th>Organ / Secretion</th>
              <th>Enzyme</th>
              <th>Substrate → Product</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Saliva (Mouth)</td>
              <td>Salivary Amylase</td>
              <td>Starch → Maltose (simple sugar)</td>
            </tr>
            <tr>
              <td>Gastric Juice (Stomach)</td>
              <td>Pepsin (in HCl medium)</td>
              <td>Proteins → Peptones</td>
            </tr>
            <tr>
              <td>Pancreatic Juice</td>
              <td>Trypsin &amp; Lipase</td>
              <td>Proteins → Peptides; Emulsified Fats → Fatty acids</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Respiration Pathways</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Glucose Breakdown Summary</span>
          <ol>
            <li><strong>Glycolysis (Cytoplasm):</strong> Glucose (6C) → Pyruvate (3C) + Energy.</li>
            <li><strong>Aerobic (Mitochondria, +O₂):</strong> <span class="note-formula">CO₂ + H₂O + 38 ATP</span>.</li>
            <li><strong>Anaerobic in Muscle (Lack of O₂):</strong> Lactic acid + 2 ATP (causes muscle cramps).</li>
            <li><strong>Fermentation in Yeast (No O₂):</strong> Ethanol + <span class="note-formula">CO₂</span> + 2 ATP.</li>
          </ol>
        </div>
      `,
    },
    {
      key: ["Class 12", "Physics", "Electric Charges and Fields"],
      title: "Coulomb's Law & Gauss's Theorem Summary",
      description:
        "Electrostatic force, electric field intensity, dipole torque, and Gauss's law applications.",
      htmlContent: `
        <h2>1. Coulomb's Law &amp; Electric Field</h2>
        <p>The electrostatic force between two point charges <span class="note-formula">q₁</span> and <span class="note-formula">q₂</span> separated by distance <em>r</em> in vacuum is:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Electrostatic Force</span>
          <p><span class="note-formula">F = (1 / 4πε₀) · (|q₁ q₂| / r²)</span>, where <span class="note-formula">1 / 4πε₀ ≈ 9 × 10⁹ N·m²/C²</span>.</p>
        </div>

        <h2>2. Electric Dipole in Uniform Field</h2>
        <ul>
          <li><strong>Dipole Moment:</strong> <span class="note-formula">p = q × 2a</span> (directed from <span class="note-formula">-q</span> to <span class="note-formula">+q</span>).</li>
          <li><strong>Torque:</strong> <span class="note-formula">τ = p × E = pE sinθ</span>.</li>
          <li><strong>Axial Field:</strong> <span class="note-formula">E = 2kp / r³</span> · <strong>Equatorial Field:</strong> <span class="note-formula">E = kp / r³</span>.</li>
        </ul>

        <h2>3. Gauss's Law &amp; Applications</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Gauss's Theorem</span>
          <p>Total electric flux through any closed Gaussian surface equals <span class="note-formula">Φ = ∮ E·dA = q_enclosed / ε₀</span>.</p>
        </div>
        <ul>
          <li>Infinite line charge (linear density λ): <span class="note-formula">E = λ / (2πε₀r)</span></li>
          <li>Infinite plane sheet (surface density σ): <span class="note-formula">E = σ / (2ε₀)</span> (independent of distance!)</li>
        </ul>
      `,
    },
    {
      key: ["Competitive Exam Preparation", "Quantitative Aptitude", "Percentages, Profit & Loss"],
      title: "Percentage Fraction Shortcuts & Profit-Loss",
      description:
        "High-speed fraction equivalents, successive percentage change, and markup/discount formulas.",
      htmlContent: `
        <h2>1. Must-Know Fraction to Percentage Table</h2>
        <table>
          <thead>
            <tr>
              <th>Fraction</th>
              <th>Percentage</th>
              <th>Fraction</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">1/2</span></td>
              <td>50%</td>
              <td><span class="note-formula">1/6</span></td>
              <td>16.67%</td>
            </tr>
            <tr>
              <td><span class="note-formula">1/3</span></td>
              <td>33.33%</td>
              <td><span class="note-formula">1/7</span></td>
              <td>14.28%</td>
            </tr>
            <tr>
              <td><span class="note-formula">1/4</span></td>
              <td>25%</td>
              <td><span class="note-formula">1/8</span></td>
              <td>12.5%</td>
            </tr>
            <tr>
              <td><span class="note-formula">1/5</span></td>
              <td>20%</td>
              <td><span class="note-formula">1/9</span></td>
              <td>11.11%</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Successive Percentage &amp; Profit-Loss Tricks</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Speed Formulas</span>
          <ul>
            <li><strong>Successive Change (a% then b%):</strong> <span class="note-formula">Net % = a + b + (ab)/100</span></li>
            <li><strong>Profit %:</strong> <span class="note-formula">[ (SP - CP) / CP ] × 100</span></li>
            <li><strong>Discount %:</strong> <span class="note-formula">[ (MP - SP) / MP ] × 100</span></li>
          </ul>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Classic Exam Trap</span>
          <p>If two items are sold at the <strong>same Selling Price</strong>, one at x% profit and the other at x% loss, there is <strong>always an overall loss</strong> of <span class="note-formula">(x² / 100)%</span>!</p>
        </div>
      `,
    },
    {
      key: ["Class 8", "Mathematics", "Rational Numbers"],
      title: "Closure, Commutative & Distributive Properties",
      description:
        "Illustrated summary of arithmetic laws and identities for Class 8 Rational Numbers.",
      htmlContent: `
        <h2>1. What is a Rational Number?</h2>
        <p>Any number that can be expressed in the form <span class="note-formula">p / q</span> where <em>p</em> and <em>q</em> are integers and <span class="note-formula">q ≠ 0</span>.</p>

        <h2>2. Fundamental Properties</h2>
        <ul>
          <li><span class="note-tag note-tag-blue">Closure</span> Rational numbers are closed under addition, subtraction, and multiplication.</li>
          <li><span class="note-tag note-tag-emerald">Commutativity</span> <span class="note-formula">a + b = b + a</span> and <span class="note-formula">a × b = b × a</span>.</li>
          <li><span class="note-tag note-tag-amber">Distributivity</span> <span class="note-formula">a(b + c) = ab + ac</span>.</li>
        </ul>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Identities &amp; Inverses</span>
          <p><strong>Additive Identity:</strong> 0 · <strong>Multiplicative Identity:</strong> 1<br/>
          <strong>Additive Inverse of a/b:</strong> <span class="note-formula">-a/b</span> · <strong>Reciprocal of a/b:</strong> <span class="note-formula">b/a</span></p>
        </div>
      `,
    },
    {
      key: ["Class 9", "Mathematics", "Number Systems"],
      title: "Laws of Exponents & Rationalization",
      description:
        "Simplifying surds, rationalizing denominators, and fractional exponent identities.",
      htmlContent: `
        <h2>1. Laws of Exponents for Real Numbers</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Exponent Identities</span>
          <ul>
            <li><span class="note-formula">a^m · a^n = a^(m+n)</span></li>
            <li><span class="note-formula">(a^m)^n = a^(mn)</span></li>
            <li><span class="note-formula">a^m / a^n = a^(m-n)</span></li>
            <li><span class="note-formula">a^(-n) = 1 / a^n</span></li>
          </ul>
        </div>

        <h2>2. Rationalizing the Denominator</h2>
        <p>To eliminate a surd from the denominator like <span class="note-formula">1 / (a + √b)</span>, multiply both numerator and denominator by its <strong>conjugate</strong> <span class="note-formula">(a - √b)</span>.</p>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example</span>
          <p>Rationalize <span class="note-formula">1 / (2 + √3)</span> → Multiply by <span class="note-formula">(2 - √3)/(2 - √3)</span> = <span class="note-formula">(2 - √3) / (4 - 3) = 2 - √3</span>.</p>
        </div>
      `,
    },
  ];

  // Remove legacy short-titled demo notes superseded by rich versions
  await Note.deleteMany({
    organizationId: apexOrg._id,
    title: {
      $in: [
        "Percentage Fraction Shortcuts",
        "Closure & Distributive Properties",
      ],
    },
  });

  const createdNoteIds: mongoose.Types.ObjectId[] = [];
  for (const n of htmlNotes) {
    const ch = getCh(n.key[0], n.key[1], n.key[2]);
    if (!ch) continue;
    const doc = await Note.findOneAndUpdate(
      { organizationId: apexOrg._id, chapterId: ch._id, title: n.title },
      {
        organizationId: apexOrg._id,
        title: n.title,
        description: n.description,
        type: NOTE_TYPES.HTML,
        htmlContent: n.htmlContent,
        classId: ch.classId,
        subjectId: ch.subjectId,
        chapterId: ch._id,
        isPublished: true,
        allowDownload: true,
        createdBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
    createdNoteIds.push(doc._id);
  }

  // Real PDF Notes
  const pdfNotesSpec = [
    {
      key: ["Class 10", "Mathematics", "Polynomials"],
      title: "Class 10 Polynomials — Formula & Worksheet PDF",
      description: "Downloadable PDF covering quadratic zeroes, graphs, and practice sums.",
      fileName: "class10-polynomials-notes.pdf",
      lines: [
        "Chapter: Polynomials (Class 10 Mathematics)",
        "1. Degree of a non-zero constant polynomial is 0.",
        "2. For p(x) = ax^2 + bx + c: sum of zeroes = -b/a, product = c/a.",
        "3. Practice: Find zeroes of x^2 - 2x - 8 and verify coefficients.",
      ],
    },
    {
      key: ["Class 10", "Science", "Light — Reflection and Refraction"],
      title: "Ray Diagrams & Mirror Formula PDF",
      description: "Concave/convex mirror sign convention and lens power notes.",
      fileName: "class10-light-ray-diagrams.pdf",
      lines: [
        "Chapter: Light - Reflection and Refraction (Class 10 Science)",
        "Mirror Formula: 1/f = 1/v + 1/u",
        "Lens Formula: 1/f = 1/v - 1/u",
        "Power of a lens (in Dioptres): P = 1 / f(in meters)",
      ],
    },
    {
      key: ["Competitive Exam Preparation", "Logical Reasoning", "Syllogisms & Deductions"],
      title: "Syllogism Rules & Practice Sheet PDF",
      description: "Complete guide to All, Some, No, and Some-Not statements.",
      fileName: "competitive-syllogisms-guide.pdf",
      lines: [
        "Module: Logical Reasoning - Syllogisms",
        "Rule 1: Always draw minimal overlapping Venn diagrams first.",
        "Rule 2: Complementary pair (Some + No / All + Some Not) forms Either-Or.",
      ],
    },
  ];

  for (const pn of pdfNotesSpec) {
    const ch = getCh(pn.key[0], pn.key[1], pn.key[2]);
    if (!ch) continue;
    const existing = await Note.findOne({
      organizationId: apexOrg._id,
      chapterId: ch._id,
      title: pn.title,
    });
    if (!existing) {
      const { uploaded: _uploaded, ...stored } = await ensurePdfFile(
        "notes",
        pn.fileName,
        pn.title,
        pn.lines,
        apexOrg.slug
      );
      void _uploaded;
      const doc = await Note.create({
        organizationId: apexOrg._id,
        title: pn.title,
        description: pn.description,
        type: NOTE_TYPES.PDF,
        ...stored,
        classId: ch.classId,
        subjectId: ch.subjectId,
        chapterId: ch._id,
        isPublished: true,
        allowDownload: true,
        createdBy: teacher._id,
      });
      createdNoteIds.push(doc._id);
    } else {
      if (!existing.fileKey || !(await pdfFileExists(existing.fileKey))) {
        const { uploaded, ...stored } = await ensurePdfFile(
          "notes",
          pn.fileName,
          pn.title,
          pn.lines,
          apexOrg.slug
        );
        if (uploaded) {
          existing.set(stored);
          await existing.save();
        }
      }
      createdNoteIds.push(existing._id);
    }
  }

  // Video Lectures across classes
  const videosSpec = [
    {
      key: ["Class 10", "Mathematics", "Real Numbers"],
      title: "Introduction to Real Numbers",
      description: "Conceptual overview of rational and irrational numbers with examples.",
      youtubeUrl: "https://www.youtube.com/watch?v=3v9w79N6cSM",
      youtubeVideoId: "3v9w79N6cSM",
      sequence: 1,
      duration: "12:30",
    },
    {
      key: ["Class 10", "Mathematics", "Real Numbers"],
      title: "Fundamental Theorem of Arithmetic & HCF-LCM",
      description: "Prime factorization method and board exam problem solving.",
      youtubeUrl: "https://www.youtube.com/watch?v=XBnUWJO3X6Q",
      youtubeVideoId: "XBnUWJO3X6Q",
      sequence: 2,
      duration: "15:10",
    },
    {
      key: ["Class 10", "Mathematics", "Quadratic Equations"],
      title: "Quadratic Formula & Discriminant",
      description: "Solving quadratic equations and analyzing real vs complex roots.",
      youtubeUrl: "https://www.youtube.com/watch?v=IlNAJl36-10",
      youtubeVideoId: "IlNAJl36-10",
      sequence: 1,
      duration: "14:20",
    },
    {
      key: ["Class 10", "Science", "Electricity"],
      title: "Ohm's Law and Series-Parallel Circuits",
      description: "Visualizing voltage, current, and equivalent resistance.",
      youtubeUrl: "https://www.youtube.com/watch?v=HsLLq6Rm5tU",
      youtubeVideoId: "HsLLq6Rm5tU",
      sequence: 1,
      duration: "11:45",
    },
    {
      key: ["Class 10", "Science", "Life Processes"],
      title: "Human Circulatory & Respiratory System",
      description: "How oxygen and nutrients travel through the human body.",
      youtubeUrl: "https://www.youtube.com/watch?v=CWFyxn0qDEU",
      youtubeVideoId: "CWFyxn0qDEU",
      sequence: 1,
      duration: "13:15",
    },
    {
      key: ["Class 12", "Physics", "Electric Charges and Fields"],
      title: "Coulomb's Law & Electric Field Intuition",
      description: "Electrostatic force vectors and field superposition.",
      youtubeUrl: "https://www.youtube.com/watch?v=mdulzEfQXDE",
      youtubeVideoId: "mdulzEfQXDE",
      sequence: 1,
      duration: "16:05",
    },
    {
      key: ["Class 11", "Mathematics", "Trigonometric Functions"],
      title: "Unit Circle & Trigonometric Identities",
      description: "Radians, quadrants, and core trigonometric identities.",
      youtubeUrl: "https://www.youtube.com/watch?v=PUB0TaZ7bhA",
      youtubeVideoId: "PUB0TaZ7bhA",
      sequence: 1,
      duration: "14:50",
    },
    {
      key: ["Competitive Exam Preparation", "Quantitative Aptitude", "Time, Speed & Distance"],
      title: "Relative Speed & Train Problems",
      description: "Fast ratio shortcuts for time, speed, and distance questions.",
      youtubeUrl: "https://www.youtube.com/watch?v=7J3r3k5mZ9Q",
      youtubeVideoId: "7J3r3k5mZ9Q",
      sequence: 1,
      duration: "10:40",
    },
  ];

  const createdVideoIds: mongoose.Types.ObjectId[] = [];
  for (const v of videosSpec) {
    const ch = getCh(v.key[0], v.key[1], v.key[2]);
    if (!ch) continue;
    const doc = await Video.findOneAndUpdate(
      { organizationId: apexOrg._id, chapterId: ch._id, title: v.title },
      {
        organizationId: apexOrg._id,
        title: v.title,
        description: v.description,
        youtubeUrl: v.youtubeUrl,
        youtubeVideoId: v.youtubeVideoId,
        thumbnail: `https://img.youtube.com/vi/${v.youtubeVideoId}/hqdefault.jpg`,
        sequence: v.sequence,
        duration: v.duration,
        classId: ch.classId,
        subjectId: ch.subjectId,
        chapterId: ch._id,
        isPublished: true,
        createdBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
    createdVideoIds.push(doc._id);
  }

  // Mark 2 Class 10 notes & 1 video completed for primary student
  const class10Doc = classMap.get("Class 10")!;
  await Enrollment.findOneAndUpdate(
    { organizationId: apexOrg._id, studentId: primaryStudent._id, classId: class10Doc._id },
    {
      $addToSet: {
        completedNotes: { $each: createdNoteIds.slice(0, 2) },
        completedVideos: { $each: createdVideoIds.slice(0, 2) },
      },
    }
  );

  // Seed Books (downloadable + restricted read-only)
  const booksSpec = [
    {
      className: "Class 10",
      subjectName: "Mathematics",
      title: "Class 10 Mathematics — Complete Concept Handbook",
      author: "Dr. Meera Nair",
      publisher: "EduPulse Academic Press",
      language: "English",
      description: "Comprehensive reference handbook with solved examples and theorem proofs.",
      fileName: "class10-math-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      lines: [
        "EduPulse Academic Press - Class 10 Mathematics Handbook",
        "Chapter 1: Real Numbers - Euclid's Division & Prime Factorization",
        "Chapter 2: Polynomials - Zeroes and Coefficients",
        "Chapter 3: Quadratic Equations - Discriminant Method",
      ],
    },
    {
      className: "Class 10",
      subjectName: "Science",
      title: "Class 10 Science — Board Exam Question & Formula Compendium",
      author: "Prof. Arvind Menon",
      publisher: "Saraswati Science Publications",
      language: "English",
      description: "Copyrighted read-only edition for online portal study.",
      fileName: "class10-science-compendium.pdf",
      allowDownload: false,
      isRestricted: true,
      lines: [
        "Read-Only Copyrighted Edition - Class 10 Science Compendium",
        "Unit 1: Chemical Reactions and Balancing Equations",
        "Unit 2: Life Processes and Physiological Systems",
        "Unit 3: Optics and Current Electricity",
      ],
    },
    {
      className: "Competitive Exam Preparation",
      subjectName: "Quantitative Aptitude",
      title: "Quantitative Aptitude — 500 Solved Shortcuts",
      author: "R. Venkatesh",
      publisher: "Apex Test Prep",
      language: "English",
      description: "Rapid calculation methods, percentage tables, and combinatorics tricks.",
      fileName: "competitive-quant-shortcuts.pdf",
      allowDownload: true,
      isRestricted: false,
      lines: [
        "Apex Test Prep - Quantitative Aptitude Shortcuts",
        "Section A: Percentages, Profit & Loss",
        "Section B: Time, Speed, Distance & Trains",
        "Section C: Permutations, Combinations & Probability",
      ],
    },
    {
      className: "Class 12",
      subjectName: "Physics",
      title: "Class 12 Physics — Electrostatics & Optics Reference",
      author: "Dr. H.C. Deshmukh",
      publisher: "EduPulse Academic Press",
      language: "English",
      description: "Derivations, Gauss law applications, and optical derivations.",
      fileName: "class12-physics-reference.pdf",
      allowDownload: true,
      isRestricted: false,
      lines: [
        "Class 12 Physics Reference Book",
        "1. Gauss's Law Applications for Sphere, Cylinder, and Plane Sheet",
        "2. Kirchhoff's Loop Rule and Wheatstone Bridge",
      ],
    },
    {
      className: "Class 9",
      subjectName: "Mathematics",
      title: "Class 9 Mathematics — Geometry & Algebra Workbook",
      author: "Dr. Meera Nair",
      publisher: "EduPulse Academic Press",
      language: "English",
      description: "Step-by-step exercises on Polynomials, Coordinate Geometry, and Triangles.",
      fileName: "class9-math-workbook.pdf",
      allowDownload: true,
      isRestricted: false,
      lines: [
        "Class 9 Mathematics Workbook",
        "Practice sets for Number Systems, Polynomials, and Congruence of Triangles.",
      ],
    },
  ];

  for (const b of booksSpec) {
    const sub = subjectMap.get(`${b.className}::${b.subjectName}`);
    if (!sub) continue;
    const exists = await Book.findOne({
      organizationId: apexOrg._id,
      classId: sub.classId,
      title: b.title,
    });
    if (!exists) {
      const { uploaded: _uploaded, ...stored } = await ensurePdfFile(
        "books",
        b.fileName,
        b.title,
        b.lines,
        apexOrg.slug
      );
      void _uploaded;
      await Book.create({
        organizationId: apexOrg._id,
        title: b.title,
        author: b.author,
        publisher: b.publisher,
        language: b.language,
        description: b.description,
        ...stored,
        classId: sub.classId,
        subjectId: sub._id,
        allowDownload: b.allowDownload,
        isRestricted: b.isRestricted,
        isPublished: true,
        createdBy: teacher._id,
      });
    } else if (!exists.fileKey || !(await pdfFileExists(exists.fileKey))) {
      const { uploaded, ...stored } = await ensurePdfFile(
        "books",
        b.fileName,
        b.title,
        b.lines,
        apexOrg.slug
      );
      if (uploaded) {
        exists.set(stored);
        await exists.save();
      }
    }
  }

  // Question Bank & Tests across multiple subjects
  const math10 = subjectMap.get("Class 10::Mathematics")!;
  const sci10 = subjectMap.get("Class 10::Science")!;
  const quant = subjectMap.get("Competitive Exam Preparation::Quantitative Aptitude")!;
  const phys12 = subjectMap.get("Class 12::Physics")!;
  const math9 = subjectMap.get("Class 9::Mathematics")!;

  const now = new Date();
  const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  // 1. Class 10 Math Test
  if (
    (await Test.countDocuments({
      organizationId: apexOrg._id,
      title: "Class 10 Mathematics — Unit Test 1",
    })) === 0
  ) {
    const chReal = getCh("Class 10", "Mathematics", "Real Numbers");
    const chPoly = getCh("Class 10", "Mathematics", "Polynomials");
    const q1 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "What is the HCF of 26 and 91?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "7" },
        { id: "b", text: "13" },
        { id: "c", text: "26" },
        { id: "d", text: "182" },
      ],
      correctAnswers: ["b"],
      marks: 2,
      negativeMarks: 0.5,
      explanation: "26 = 2 × 13 and 91 = 7 × 13, so HCF = 13.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: math10.classId,
      subjectId: math10._id,
      chapterId: chReal._id,
      createdBy: teacher._id,
    });
    const q2 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "Every rational number is a real number.",
      type: QUESTION_TYPES.TRUE_FALSE,
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswers: ["true"],
      marks: 2,
      negativeMarks: 0,
      explanation: "Real numbers include both rational and irrational numbers.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: math10.classId,
      subjectId: math10._id,
      chapterId: chReal._id,
      createdBy: teacher._id,
    });
    const q3 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "What is the maximum number of zeroes a quadratic polynomial can have?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "1" },
        { id: "b", text: "2" },
        { id: "c", text: "3" },
        { id: "d", text: "Infinite" },
      ],
      correctAnswers: ["b"],
      marks: 2,
      negativeMarks: 0.5,
      explanation: "A degree-2 polynomial has at most 2 zeroes.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
      classId: math10.classId,
      subjectId: math10._id,
      chapterId: chPoly._id,
      createdBy: teacher._id,
    });

    await Test.create({
      organizationId: apexOrg._id,
      title: "Class 10 Mathematics — Unit Test 1",
      description: "Covers Real Numbers and Polynomials fundamentals.",
      instructions:
        "Answer all 3 questions within 15 minutes. Negative marking applies to MCQs.",
      classId: math10.classId,
      subjectId: math10._id,
      chapterIds: [chReal._id, chPoly._id],
      questionIds: [q1._id, q2._id, q3._id],
      totalMarks: 6,
      passingMarks: 3,
      durationMinutes: 15,
      startDate: new Date(now.getTime() - 24 * 60 * 60 * 1000),
      endDate: nextMonth,
      maxAttempts: 2,
      enableNegativeMarking: true,
      shuffleQuestions: false,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: teacher._id,
    });
  }

  // 2. Class 10 Science Practice Test + Seeded Completed Attempts for Analytics
  if (
    (await Test.countDocuments({
      organizationId: apexOrg._id,
      title: "Class 10 Science — Physics & Chemistry Practice Test",
    })) === 0
  ) {
    const chChem = getCh("Class 10", "Science", "Chemical Reactions and Equations");
    const chElec = getCh("Class 10", "Science", "Electricity");

    const sq1 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "What is the SI unit of electric resistance?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Volt" },
        { id: "b", text: "Ampere" },
        { id: "c", text: "Ohm" },
        { id: "d", text: "Watt" },
      ],
      correctAnswers: ["c"],
      marks: 2,
      negativeMarks: 0.5,
      explanation: "Resistance R = V/I is measured in Ohms (Ω).",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: sci10.classId,
      subjectId: sci10._id,
      chapterId: chElec._id,
      createdBy: teacher._id,
    });
    const sq2 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "Which of the following are true about balanced chemical equations?",
      type: QUESTION_TYPES.MULTI_SELECT,
      options: [
        { id: "a", text: "Total mass of reactants equals products" },
        { id: "b", text: "Number of atoms of each element is conserved" },
        { id: "c", text: "Temperature must remain constant" },
        { id: "d", text: "Only gases can react" },
      ],
      correctAnswers: ["a", "b"],
      marks: 4,
      negativeMarks: 1,
      explanation: "Law of conservation of mass requires atom and mass balance.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
      classId: sci10.classId,
      subjectId: sci10._id,
      chapterId: chChem._id,
      createdBy: teacher._id,
    });
    const sq3 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "In a series circuit, the current through each resistor is the same.",
      type: QUESTION_TYPES.TRUE_FALSE,
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswers: ["true"],
      marks: 2,
      negativeMarks: 0,
      explanation: "Series components share a single current path.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: sci10.classId,
      subjectId: sci10._id,
      chapterId: chElec._id,
      createdBy: teacher._id,
    });

    const sciTest = await Test.create({
      organizationId: apexOrg._id,
      title: "Class 10 Science — Physics & Chemistry Practice Test",
      description: "Covers Chemical Reactions and Electricity with multi-select.",
      instructions: "Attempt all questions carefully. Multiple attempts allowed.",
      classId: sci10.classId,
      subjectId: sci10._id,
      chapterIds: [chChem._id, chElec._id],
      questionIds: [sq1._id, sq2._id, sq3._id],
      totalMarks: 8,
      passingMarks: 4,
      durationMinutes: 20,
      startDate: new Date(now.getTime() - 48 * 60 * 60 * 1000),
      endDate: nextMonth,
      maxAttempts: 3,
      enableNegativeMarking: true,
      shuffleQuestions: true,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: teacher._id,
    });

    // Seed attempts for Aarav & Ananya
    const ananya = studentsByEmail.get("ananya@edupulse.local")!;
    await TestAttempt.create([
      {
        organizationId: apexOrg._id,
        testId: sciTest._id,
        studentId: primaryStudent._id,
        attemptNumber: 1,
        questionOrder: [sq1._id, sq2._id, sq3._id],
        answers: [
          { questionId: sq1._id, selectedOptions: ["c"], markedForReview: false },
          { questionId: sq2._id, selectedOptions: ["a", "b"], markedForReview: false },
          { questionId: sq3._id, selectedOptions: ["true"], markedForReview: false },
        ],
        status: ATTEMPT_STATUS.SUBMITTED,
        startedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
        expiresAt: new Date(now.getTime() - 100 * 60 * 1000),
        submittedAt: new Date(now.getTime() - 110 * 60 * 1000),
        timeTakenSeconds: 420,
        totalQuestions: 3,
        attemptedCount: 3,
        correctCount: 3,
        incorrectCount: 0,
        unansweredCount: 0,
        totalMarks: 8,
        obtainedMarks: 8,
        percentage: 100,
        isPassed: true,
      },
      {
        organizationId: apexOrg._id,
        testId: sciTest._id,
        studentId: ananya._id,
        attemptNumber: 1,
        questionOrder: [sq1._id, sq2._id, sq3._id],
        answers: [
          { questionId: sq1._id, selectedOptions: ["c"], markedForReview: false },
          { questionId: sq2._id, selectedOptions: ["a"], markedForReview: false },
          { questionId: sq3._id, selectedOptions: ["true"], markedForReview: false },
        ],
        status: ATTEMPT_STATUS.SUBMITTED,
        startedAt: new Date(now.getTime() - 3 * 60 * 60 * 1000),
        expiresAt: new Date(now.getTime() - 160 * 60 * 1000),
        submittedAt: new Date(now.getTime() - 165 * 60 * 1000),
        timeTakenSeconds: 510,
        totalQuestions: 3,
        attemptedCount: 3,
        correctCount: 2,
        incorrectCount: 1,
        unansweredCount: 0,
        totalMarks: 8,
        obtainedMarks: 3,
        percentage: 37.5,
        isPassed: false,
      },
    ]);
  }

  // 3. Competitive Aptitude Test + Attempt
  if (
    (await Test.countDocuments({
      organizationId: apexOrg._id,
      title: "Competitive Aptitude — Speed & Accuracy Drill",
    })) === 0
  ) {
    const chPct = getCh(
      "Competitive Exam Preparation",
      "Quantitative Aptitude",
      "Percentages, Profit & Loss"
    );
    const chSpd = getCh(
      "Competitive Exam Preparation",
      "Quantitative Aptitude",
      "Time, Speed & Distance"
    );

    const cq1 = await Question.create({
      organizationId: apexOrg._id,
      questionText:
        "If an item priced at Rs. 500 is sold at a 20% discount, what is the selling price?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Rs. 380" },
        { id: "b", text: "Rs. 400" },
        { id: "c", text: "Rs. 420" },
        { id: "d", text: "Rs. 450" },
      ],
      correctAnswers: ["b"],
      marks: 4,
      negativeMarks: 1,
      explanation: "20% of 500 = 100, so SP = 500 - 100 = 400.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: quant.classId,
      subjectId: quant._id,
      chapterId: chPct._id,
      createdBy: teacher._id,
    });
    const cq2 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "A train running at 72 km/h has a speed in m/s equal to:",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "15 m/s" },
        { id: "b", text: "18 m/s" },
        { id: "c", text: "20 m/s" },
        { id: "d", text: "25 m/s" },
      ],
      correctAnswers: ["c"],
      marks: 4,
      negativeMarks: 1,
      explanation: "72 × (5/18) = 20 m/s.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: quant.classId,
      subjectId: quant._id,
      chapterId: chSpd._id,
      createdBy: teacher._id,
    });
    const cq3 = await Question.create({
      organizationId: apexOrg._id,
      questionText:
        "Successive discounts of 10% and 20% are equivalent to a single discount of 30%.",
      type: QUESTION_TYPES.TRUE_FALSE,
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswers: ["false"],
      marks: 2,
      negativeMarks: 0.5,
      explanation: "Equivalent discount = 10 + 20 - (10×20)/100 = 28%.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
      classId: quant.classId,
      subjectId: quant._id,
      chapterId: chPct._id,
      createdBy: teacher._id,
    });

    const quantTest = await Test.create({
      organizationId: apexOrg._id,
      title: "Competitive Aptitude — Speed & Accuracy Drill",
      description: "Timed speed drill on percentages and relative speed.",
      instructions: "Use mental math shortcuts. +4/-1 for MCQs.",
      classId: quant.classId,
      subjectId: quant._id,
      chapterIds: [chPct._id, chSpd._id],
      questionIds: [cq1._id, cq2._id, cq3._id],
      totalMarks: 10,
      passingMarks: 5,
      durationMinutes: 10,
      startDate: new Date(now.getTime() - 24 * 60 * 60 * 1000),
      endDate: nextMonth,
      maxAttempts: 3,
      enableNegativeMarking: true,
      shuffleQuestions: false,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: teacher._id,
    });

    await TestAttempt.create({
      organizationId: apexOrg._id,
      testId: quantTest._id,
      studentId: primaryStudent._id,
      attemptNumber: 1,
      questionOrder: [cq1._id, cq2._id, cq3._id],
      answers: [
        { questionId: cq1._id, selectedOptions: ["b"], markedForReview: false },
        { questionId: cq2._id, selectedOptions: ["c"], markedForReview: false },
        { questionId: cq3._id, selectedOptions: ["true"], markedForReview: false },
      ],
      status: ATTEMPT_STATUS.SUBMITTED,
      startedAt: new Date(now.getTime() - 24 * 60 * 60 * 1000),
      expiresAt: new Date(now.getTime() - 23 * 60 * 60 * 1000),
      submittedAt: new Date(now.getTime() - 23.8 * 60 * 60 * 1000),
      timeTakenSeconds: 310,
      totalQuestions: 3,
      attemptedCount: 3,
      correctCount: 2,
      incorrectCount: 1,
      unansweredCount: 0,
      totalMarks: 10,
      obtainedMarks: 7.5,
      percentage: 75,
      isPassed: true,
    });
  }

  // 4. Upcoming Class 10 Math Test + 5. Class 12 Physics Test + 6. Class 9 Draft Test
  if (
    (await Test.countDocuments({
      organizationId: apexOrg._id,
      title: "Class 10 Mathematics — Quadratic & AP Challenge",
    })) === 0
  ) {
    const chQuad = getCh("Class 10", "Mathematics", "Quadratic Equations");
    const chAp = getCh("Class 10", "Mathematics", "Arithmetic Progressions");
    const uq1 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "If the discriminant b^2 - 4ac > 0, the quadratic equation has:",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Two distinct real roots" },
        { id: "b", text: "Two equal real roots" },
        { id: "c", text: "No real roots" },
        { id: "d", text: "Infinite roots" },
      ],
      correctAnswers: ["a"],
      marks: 4,
      negativeMarks: 1,
      explanation: "Positive discriminant yields two distinct real roots.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: math10.classId,
      subjectId: math10._id,
      chapterId: chQuad._id,
      createdBy: teacher._id,
    });
    const uq2 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "Find the 10th term of the AP: 2, 7, 12, ...",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "45" },
        { id: "b", text: "47" },
        { id: "c", text: "50" },
        { id: "d", text: "52" },
      ],
      correctAnswers: ["b"],
      marks: 4,
      negativeMarks: 1,
      explanation: "a = 2, d = 5, a10 = 2 + 9×5 = 47.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
      classId: math10.classId,
      subjectId: math10._id,
      chapterId: chAp._id,
      createdBy: teacher._id,
    });

    await Test.create({
      organizationId: apexOrg._id,
      title: "Class 10 Mathematics — Quadratic & AP Challenge",
      description: "Upcoming scheduled test for Quadratic Equations and AP.",
      instructions: "Test opens next week. Review chapter notes before attempting.",
      classId: math10.classId,
      subjectId: math10._id,
      chapterIds: [chQuad._id, chAp._id],
      questionIds: [uq1._id, uq2._id],
      totalMarks: 8,
      passingMarks: 4,
      durationMinutes: 20,
      startDate: nextWeek,
      endDate: nextMonth,
      maxAttempts: 1,
      enableNegativeMarking: true,
      shuffleQuestions: true,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: teacher._id,
    });
  }

  if (
    (await Test.countDocuments({
      organizationId: apexOrg._id,
      title: "Class 12 Physics — Electrostatics Mock Exam",
    })) === 0
  ) {
    const chElec12 = getCh("Class 12", "Physics", "Electric Charges and Fields");
    const pq1 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "The SI unit of electric flux is:",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "N·m²/C" },
        { id: "b", text: "N/C" },
        { id: "c", text: "J/C" },
        { id: "d", text: "C/m²" },
      ],
      correctAnswers: ["a"],
      marks: 4,
      negativeMarks: 1,
      explanation: "Electric flux Φ = E·A has units (N/C)·m².",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
      classId: phys12.classId,
      subjectId: phys12._id,
      chapterId: chElec12._id,
      createdBy: teacher._id,
    });

    const pTest = await Test.create({
      organizationId: apexOrg._id,
      title: "Class 12 Physics — Electrostatics Mock Exam",
      description: "Quick conceptual check for Class 12 Electrostatics.",
      classId: phys12.classId,
      subjectId: phys12._id,
      chapterIds: [chElec12._id],
      questionIds: [pq1._id],
      totalMarks: 4,
      passingMarks: 2,
      durationMinutes: 10,
      startDate: new Date(now.getTime() - 60 * 60 * 1000),
      endDate: nextMonth,
      maxAttempts: 2,
      enableNegativeMarking: false,
      shuffleQuestions: false,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: teacher._id,
    });

    const rohan = studentsByEmail.get("rohan@edupulse.local")!;
    await TestAttempt.create({
      organizationId: apexOrg._id,
      testId: pTest._id,
      studentId: rohan._id,
      attemptNumber: 1,
      questionOrder: [pq1._id],
      answers: [
        { questionId: pq1._id, selectedOptions: ["a"], markedForReview: false },
      ],
      status: ATTEMPT_STATUS.SUBMITTED,
      startedAt: new Date(now.getTime() - 50 * 60 * 1000),
      expiresAt: new Date(now.getTime() - 40 * 60 * 1000),
      submittedAt: new Date(now.getTime() - 45 * 60 * 1000),
      timeTakenSeconds: 180,
      totalQuestions: 1,
      attemptedCount: 1,
      correctCount: 1,
      incorrectCount: 0,
      unansweredCount: 0,
      totalMarks: 4,
      obtainedMarks: 4,
      percentage: 100,
      isPassed: true,
    });
  }

  if (
    (await Test.countDocuments({
      organizationId: apexOrg._id,
      title: "Class 9 Mathematics — Foundation Draft Quiz",
    })) === 0
  ) {
    const chNum9 = getCh("Class 9", "Mathematics", "Number Systems");
    const mq1 = await Question.create({
      organizationId: apexOrg._id,
      questionText: "Which of the following is an irrational number?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "√4" },
        { id: "b", text: "√9" },
        { id: "c", text: "√2" },
        { id: "d", text: "3/4" },
      ],
      correctAnswers: ["c"],
      marks: 2,
      negativeMarks: 0,
      explanation: "√2 has a non-terminating, non-repeating decimal expansion.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: math9.classId,
      subjectId: math9._id,
      chapterId: chNum9._id,
      createdBy: teacher._id,
    });

    await Test.create({
      organizationId: apexOrg._id,
      title: "Class 9 Mathematics — Foundation Draft Quiz",
      description: "Draft quiz ready for teacher review and publishing.",
      classId: math9.classId,
      subjectId: math9._id,
      chapterIds: [chNum9._id],
      questionIds: [mq1._id],
      totalMarks: 2,
      passingMarks: 1,
      durationMinutes: 10,
      startDate: now,
      endDate: nextMonth,
      maxAttempts: 2,
      enableNegativeMarking: false,
      shuffleQuestions: false,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.DRAFT,
      createdBy: teacher._id,
    });
  }

  // Notifications for Apex Academy
  if ((await Notification.countDocuments({ organizationId: apexOrg._id })) < 4) {
    await Notification.create([
      {
        organizationId: apexOrg._id,
        classId: class10Doc._id,
        type: NOTIFICATION_TYPES.NOTE,
        title: "New PDF Note: Class 10 Polynomials Worksheet",
        message: "Download or read the Polynomials formula sheet in Mathematics.",
        link: "/student/notes",
        createdBy: teacher._id,
      },
      {
        organizationId: apexOrg._id,
        classId: class10Doc._id,
        type: NOTIFICATION_TYPES.VIDEO,
        title: "New Lecture: Ohm's Law and Series-Parallel Circuits",
        message: "Watch the new Class 10 Science video lecture.",
        link: "/student/videos",
        createdBy: teacher._id,
      },
      {
        organizationId: apexOrg._id,
        classId: class10Doc._id,
        type: NOTIFICATION_TYPES.BOOK,
        title: "New Book Added: Class 10 Mathematics Handbook",
        message: "Available now in your Books Library.",
        link: "/student/books",
        createdBy: teacher._id,
      },
      {
        organizationId: apexOrg._id,
        classId: class10Doc._id,
        type: NOTIFICATION_TYPES.TEST,
        title: "New Test Published: Class 10 Mathematics — Unit Test 1",
        message: "You have 2 attempts available. Total marks: 6.",
        link: "/student/tests",
        createdBy: teacher._id,
      },
    ]);
  }

  // =========================================================================
  // Organization 2: Summit Institute (strictly isolated second tenant)
  // =========================================================================
  const summitOrg = await Organization.findOneAndUpdate(
    { slug: "summit-institute" },
    {
      name: "Summit Institute",
      slug: "summit-institute",
      primaryColor: "#059669",
      secondaryColor: "#064e3b",
      contactEmail: "admin@summit.local",
      phone: "+91 9822233344",
      address: "Indiranagar, Bengaluru, India",
      plan: ORG_PLANS.ENTERPRISE,
      status: ORG_STATUSES.ACTIVE,
      settings: {
        allowSelfRegistration: true,
        defaultEnrollmentStatus: ENROLLMENT_STATUS.ACTIVE,
        maxStudents: 2000,
        maxTeachers: 100,
      },
      createdBy: superAdmin._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitAdmin = await User.findOneAndUpdate(
    { organizationId: summitOrg._id, email: "admin@summit.local" },
    {
      organizationId: summitOrg._id,
      name: "Summit Portal Admin",
      email: "admin@summit.local",
      passwordHash: adminPasswordHash,
      role: ROLES.ADMIN,
      status: USER_STATUS.ACTIVE,
    },
    { upsert: true, returnDocument: "after" }
  );

  if (!summitOrg.ownerId) {
    summitOrg.ownerId = summitAdmin._id;
    await summitOrg.save();
  }

  const summitTeacher = await User.findOneAndUpdate(
    { organizationId: summitOrg._id, email: "teacher@summit.local" },
    {
      organizationId: summitOrg._id,
      name: "Prof. Vikram Rao",
      email: "teacher@summit.local",
      passwordHash: teacherPasswordHash,
      role: ROLES.TEACHER,
      status: USER_STATUS.ACTIVE,
      phone: "+91 9822233355",
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitStudent = await User.findOneAndUpdate(
    { organizationId: summitOrg._id, email: "student@summit.local" },
    {
      organizationId: summitOrg._id,
      name: "Neha Kapoor",
      email: "student@summit.local",
      enrollmentNumber: "SUM260001",
      phone: "+91 9822233366",
      passwordHash: studentPasswordHash,
      role: ROLES.STUDENT,
      status: USER_STATUS.ACTIVE,
    },
    { upsert: true, returnDocument: "after" }
  );

  // Same email `shared@demo.local` in Summit Institute (verifies per-org email uniqueness)
  const summitSharedStudent = await User.findOneAndUpdate(
    { organizationId: summitOrg._id, email: "shared@demo.local" },
    {
      organizationId: summitOrg._id,
      name: "Devansh Joshi (Summit)",
      email: "shared@demo.local",
      enrollmentNumber: "SUM260099",
      phone: "+91 9822233399",
      passwordHash: studentPasswordHash,
      role: ROLES.STUDENT,
      status: USER_STATUS.ACTIVE,
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitSciClass = await ClassModel.findOneAndUpdate(
    { organizationId: summitOrg._id, slug: "grade-11-science" },
    {
      organizationId: summitOrg._id,
      name: "Grade 11 Science",
      slug: "grade-11-science",
      description: "JEE & Senior Secondary Science Foundation.",
      status: ENTITY_STATUS.ACTIVE,
      order: 1,
      createdBy: summitTeacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitComClass = await ClassModel.findOneAndUpdate(
    { organizationId: summitOrg._id, slug: "grade-12-commerce" },
    {
      organizationId: summitOrg._id,
      name: "Grade 12 Commerce",
      slug: "grade-12-commerce",
      description: "Accountancy, Economics & Business Studies.",
      status: ENTITY_STATUS.ACTIVE,
      order: 2,
      createdBy: summitTeacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitPhysicsSub = await Subject.findOneAndUpdate(
    { organizationId: summitOrg._id, classId: summitSciClass._id, slug: "physics" },
    {
      organizationId: summitOrg._id,
      name: "Physics",
      slug: "physics",
      description: "Mechanics, Kinematics & Laws of Motion.",
      classId: summitSciClass._id,
      status: ENTITY_STATUS.ACTIVE,
      order: 1,
      createdBy: summitTeacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitAccSub = await Subject.findOneAndUpdate(
    { organizationId: summitOrg._id, classId: summitComClass._id, slug: "accountancy" },
    {
      organizationId: summitOrg._id,
      name: "Accountancy",
      slug: "accountancy",
      description: "Financial Statements & Partnership Accounts.",
      classId: summitComClass._id,
      status: ENTITY_STATUS.ACTIVE,
      order: 1,
      createdBy: summitTeacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitKinematicsCh = await Chapter.findOneAndUpdate(
    {
      organizationId: summitOrg._id,
      subjectId: summitPhysicsSub._id,
      title: "Motion in a Straight Line",
    },
    {
      organizationId: summitOrg._id,
      title: "Motion in a Straight Line",
      description: "Displacement, velocity, acceleration & kinematic equations.",
      order: 1,
      classId: summitSciClass._id,
      subjectId: summitPhysicsSub._id,
      isPublished: true,
      createdBy: summitTeacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  await Chapter.findOneAndUpdate(
    {
      organizationId: summitOrg._id,
      subjectId: summitAccSub._id,
      title: "Accounting Ratios",
    },
    {
      organizationId: summitOrg._id,
      title: "Accounting Ratios",
      description: "Liquidity, solvency, activity, and profitability ratios.",
      order: 1,
      classId: summitComClass._id,
      subjectId: summitAccSub._id,
      isPublished: true,
      createdBy: summitTeacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  for (const stu of [summitStudent, summitSharedStudent]) {
    await Enrollment.findOneAndUpdate(
      {
        organizationId: summitOrg._id,
        studentId: stu._id,
        classId: summitSciClass._id,
      },
      {
        organizationId: summitOrg._id,
        studentId: stu._id,
        classId: summitSciClass._id,
        status: ENROLLMENT_STATUS.ACTIVE,
        enrolledBy: summitTeacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
  }

  await Note.findOneAndUpdate(
    {
      organizationId: summitOrg._id,
      chapterId: summitKinematicsCh._id,
      title: "Equations of Uniformly Accelerated Motion",
    },
    {
      organizationId: summitOrg._id,
      title: "Equations of Uniformly Accelerated Motion",
      description: "Core kinematics equations and graphical derivations.",
      type: NOTE_TYPES.HTML,
      htmlContent:
        "<h2>Kinematics Equations</h2><ul><li>v = u + at</li><li>s = ut + 1/2 at²</li><li>v² = u² + 2as</li></ul>",
      classId: summitSciClass._id,
      subjectId: summitPhysicsSub._id,
      chapterId: summitKinematicsCh._id,
      isPublished: true,
      allowDownload: true,
      createdBy: summitTeacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitPdfExists = await Note.findOne({
    organizationId: summitOrg._id,
    chapterId: summitKinematicsCh._id,
    title: "Summit Physics — Kinematics Formula Sheet PDF",
  });
  if (!summitPdfExists) {
    const { uploaded: _u, ...stored } = await ensurePdfFile(
      "notes",
      "summit-kinematics-notes.pdf",
      "Summit Physics — Kinematics Formula Sheet PDF",
      [
        "Summit Institute — Grade 11 Physics",
        "1. Instantaneous velocity v = dx/dt",
        "2. Instantaneous acceleration a = dv/dt = v dv/dx",
      ],
      summitOrg.slug
    );
    void _u;
    await Note.create({
      organizationId: summitOrg._id,
      title: "Summit Physics — Kinematics Formula Sheet PDF",
      description: "Downloadable calculus-based kinematics summary.",
      type: NOTE_TYPES.PDF,
      ...stored,
      classId: summitSciClass._id,
      subjectId: summitPhysicsSub._id,
      chapterId: summitKinematicsCh._id,
      isPublished: true,
      allowDownload: true,
      createdBy: summitTeacher._id,
    });
  }

  await Video.findOneAndUpdate(
    {
      organizationId: summitOrg._id,
      chapterId: summitKinematicsCh._id,
      title: "Motion in a Straight Line — Graphs & Area Under Curve",
    },
    {
      organizationId: summitOrg._id,
      title: "Motion in a Straight Line — Graphs & Area Under Curve",
      description: "Interpreting x-t, v-t, and a-t graphs in physics.",
      youtubeUrl: "https://www.youtube.com/watch?v=ZM8ECpBuQYE",
      youtubeVideoId: "ZM8ECpBuQYE",
      thumbnail: "https://img.youtube.com/vi/ZM8ECpBuQYE/hqdefault.jpg",
      sequence: 1,
      duration: "14:20",
      classId: summitSciClass._id,
      subjectId: summitPhysicsSub._id,
      chapterId: summitKinematicsCh._id,
      isPublished: true,
      createdBy: summitTeacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const summitBookExists = await Book.findOne({
    organizationId: summitOrg._id,
    classId: summitSciClass._id,
    title: "Summit Grade 11 Physics — Mechanics Primer",
  });
  if (!summitBookExists) {
    const { uploaded: _u, ...stored } = await ensurePdfFile(
      "books",
      "summit-physics-guide.pdf",
      "Summit Grade 11 Physics — Mechanics Primer",
      [
        "Summit Institute Press — Mechanics Primer",
        "Chapter 1: Vectors & Relative Velocity",
      ],
      summitOrg.slug
    );
    void _u;
    await Book.create({
      organizationId: summitOrg._id,
      title: "Summit Grade 11 Physics — Mechanics Primer",
      author: "Prof. Vikram Rao",
      publisher: "Summit Academic Press",
      language: "English",
      description: "Foundational mechanics workbook for Grade 11 Science.",
      ...stored,
      classId: summitSciClass._id,
      subjectId: summitPhysicsSub._id,
      allowDownload: true,
      isRestricted: false,
      isPublished: true,
      createdBy: summitTeacher._id,
    });
  }

  if (
    (await Test.countDocuments({
      organizationId: summitOrg._id,
      title: "Grade 11 Physics — Kinematics Unit Quiz",
    })) === 0
  ) {
    const kq1 = await Question.create({
      organizationId: summitOrg._id,
      questionText: "The slope of a velocity-time graph gives:",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Displacement" },
        { id: "b", text: "Acceleration" },
        { id: "c", text: "Jerk" },
        { id: "d", text: "Speed" },
      ],
      correctAnswers: ["b"],
      marks: 4,
      negativeMarks: 1,
      explanation: "a = dv/dt, which is the slope of the v-t graph.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: summitSciClass._id,
      subjectId: summitPhysicsSub._id,
      chapterId: summitKinematicsCh._id,
      createdBy: summitTeacher._id,
    });

    const kTest = await Test.create({
      organizationId: summitOrg._id,
      title: "Grade 11 Physics — Kinematics Unit Quiz",
      description: "Kinematics conceptual assessment for Summit Grade 11.",
      classId: summitSciClass._id,
      subjectId: summitPhysicsSub._id,
      chapterIds: [summitKinematicsCh._id],
      questionIds: [kq1._id],
      totalMarks: 4,
      passingMarks: 2,
      durationMinutes: 10,
      startDate: new Date(now.getTime() - 2 * 60 * 60 * 1000),
      endDate: nextMonth,
      maxAttempts: 2,
      enableNegativeMarking: false,
      shuffleQuestions: false,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: summitTeacher._id,
    });

    await TestAttempt.create({
      organizationId: summitOrg._id,
      testId: kTest._id,
      studentId: summitStudent._id,
      attemptNumber: 1,
      questionOrder: [kq1._id],
      answers: [
        { questionId: kq1._id, selectedOptions: ["b"], markedForReview: false },
      ],
      status: ATTEMPT_STATUS.SUBMITTED,
      startedAt: new Date(now.getTime() - 40 * 60 * 1000),
      expiresAt: new Date(now.getTime() - 30 * 60 * 1000),
      submittedAt: new Date(now.getTime() - 35 * 60 * 1000),
      timeTakenSeconds: 150,
      totalQuestions: 1,
      attemptedCount: 1,
      correctCount: 1,
      incorrectCount: 0,
      unansweredCount: 0,
      totalMarks: 4,
      obtainedMarks: 4,
      percentage: 100,
      isPassed: true,
    });
  }

  if ((await Notification.countDocuments({ organizationId: summitOrg._id })) < 1) {
    await Notification.create({
      organizationId: summitOrg._id,
      classId: summitSciClass._id,
      type: NOTIFICATION_TYPES.TEST,
      title: "Welcome to Summit Institute — Kinematics Quiz Open",
      message: "Your Grade 11 Physics Kinematics Unit Quiz is live.",
      link: "/student/tests",
      createdBy: summitTeacher._id,
    });
  }

  console.log("Multi-organization demo seed completed successfully!");
  console.log(`  Apex Academy (${apexOrg.slug}): ${classMap.size} classes, ${subjectMap.size} subjects, ${chapterMap.size} chapters`);
  console.log(`  Summit Institute (${summitOrg.slug}): 2 classes, 2 subjects, 2 chapters`);
  console.log("Demo login accounts:");
  console.log("  Super Admin: superadmin@edupulse.local / SuperAdmin@123 (platform-wide)");
  console.log("  Apex Admin:   admin@edupulse.local    / Admin@123      (org: apex-academy)");
  console.log("  Apex Teacher: teacher@edupulse.local  / Teacher@123    (org: apex-academy)");
  console.log("  Apex Student: student@edupulse.local  / Student@123    (org: apex-academy)");
  console.log("  Summit Admin: admin@summit.local      / Admin@123      (org: summit-institute)");
  console.log("  Summit Teach: teacher@summit.local    / Teacher@123    (org: summit-institute)");
  console.log("  Summit Stud:  student@summit.local    / Student@123    (org: summit-institute)");
  console.log("  Shared Email: shared@demo.local       / Student@123    (exists in BOTH orgs!)");

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
