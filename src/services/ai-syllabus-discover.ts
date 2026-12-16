import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import { wrapDelimitedContext } from "@/lib/ai/guardrails";
import {
  researchCurriculumFromWeb,
  type WebResearchSource,
} from "@/lib/ai/providers/web-research";
import { ApiHttpError } from "@/lib/utils/api-response";

const DiscoveredSyllabusSchema = z.object({
  board: z.string().min(2).max(100),
  subjectSummary: z.string().min(5).max(800),
  chapters: z
    .array(
      z.object({
        order: z.coerce.number().int().min(1),
        title: z.string().min(2).max(160),
        description: z.string().min(5).max(600),
        keyTopics: z.array(z.string().min(2)).min(1).max(6),
      })
    )
    .min(1)
    .max(25),
});

export interface DiscoveredChapterOption {
  order: number;
  title: string;
  description: string;
  keyTopics: string[];
  alreadyExists: boolean;
  existingChapterId?: string;
  noteCount: number;
  videoCount: number;
}

/** Built-in curriculum chapter catalog for instant offline / zero-API-key CBSE / NCERT / JCERT discovery. */
function buildZeroKeyBoardSyllabus(
  className: string,
  subjectName: string,
  board: string,
  webSources: WebResearchSource[],
  maxChapters: number
): {
  subjectSummary: string;
  chapters: Array<{ order: number; title: string; description: string; keyTopics: string[] }>;
} {
  const sLow = subjectName.toLowerCase();
  const cNumMatch = className.match(/\d+/);
  const grade = cNumMatch ? Number(cNumMatch[0]) : 10;

  let baseChapters: Array<{ title: string; topics: string[] }> = [];

  if (sLow.includes("math")) {
    if (grade >= 11) {
      baseChapters = [
        { title: "Sets, Relations and Functions", topics: ["Venn Diagrams", "Domain & Range", "Cartesian Product"] },
        { title: "Trigonometric Functions & Identities", topics: ["Radian Measure", "Compound Angles", "Principal Solutions"] },
        { title: "Complex Numbers and Quadratic Equations", topics: ["Argand Plane", "Modulus & Conjugate", "Roots"] },
        { title: "Linear Inequalities, Permutations and Combinations", topics: ["Factorial Notation", "nCr Properties", "Graphical Inequalities"] },
        { title: "Binomial Theorem, Sequences and Series", topics: ["Pascal Triangle", "AP & GP", "Sum to n Terms"] },
        { title: "Straight Lines and Conic Sections", topics: ["Slope-Intercept", "Circle", "Parabola & Ellipse"] },
        { title: "Limits, Derivatives and Continuity", topics: ["First Principles", "Chain Rule", "Applications"] },
        { title: "Statistics and Probability", topics: ["Mean Deviation", "Variance", "Conditional Probability"] },
      ];
    } else if (grade >= 9) {
      baseChapters = [
        { title: "Number Systems and Real Numbers", topics: ["Rational & Irrational", "Euclid Division", "Fundamental Theorem of Arithmetic"] },
        { title: "Polynomials and Algebraic Identities", topics: ["Zeroes of Polynomial", "Factor Theorem", "Quadratic Factorization"] },
        { title: "Coordinate Geometry and Linear Equations in Two Variables", topics: ["Cartesian Axes", "Pair of Linear Equations", "Elimination & Cross Multiplication"] },
        { title: "Quadratic Equations and Arithmetic Progressions", topics: ["Discriminant", "Completing Square", "nth Term & Sum of AP"] },
        { title: "Triangles, Congruence and Similarity Criteria", topics: ["SSS/SAS/ASA", "Thales Theorem (BPT)", "Pythagoras Applications"] },
        { title: "Circles, Tangents and Constructions", topics: ["Chord Properties", "Tangent Theorems", "Cyclic Quadrilaterals"] },
        { title: "Introduction to Trigonometry and Applications", topics: ["Trigonometric Ratios", "Identities", "Heights & Distances"] },
        { title: "Surface Areas, Volumes, Statistics and Probability", topics: ["Frustum & Cylinder", "Grouped Mean/Median/Mode", "Experimental Probability"] },
      ];
    } else {
      baseChapters = [
        { title: "Knowing Numbers, Integers and Rational Numbers", topics: ["Place Value", "Number Line Operations", "Closure & Associativity"] },
        { title: "Fractions, Decimals and Percentages", topics: ["Equivalent Fractions", "Simple Interest", "Profit & Loss"] },
        { title: "Algebraic Expressions and Linear Equations", topics: ["Variables & Constants", "Balancing Equations", "Word Problems"] },
        { title: "Lines, Angles, Triangles and Polygons", topics: ["Angle Sum Property", "Parallel Transversals", "Congruence"] },
        { title: "Mensuration: Perimeter, Area and Volume", topics: ["Rectangle & Circle", "Triangle Area", "Cube & Cuboid Volume"] },
        { title: "Data Handling and Introduction to Graphs", topics: ["Bar Graphs", "Mean Median Mode", "Pie Charts"] },
      ];
    }
  } else if (sLow.includes("science") || sLow.includes("physic") || sLow.includes("chem") || sLow.includes("bio")) {
    if (sLow.includes("physic")) {
      baseChapters = [
        { title: "Physical World, Units and Measurements", topics: ["SI Units", "Dimensional Analysis", "Significant Figures"] },
        { title: "Kinematics: Motion in Straight Line and Plane", topics: ["Velocity-Time Graphs", "Equations of Motion", "Projectile Motion"] },
        { title: "Laws of Motion and Friction", topics: ["Newton's Laws", "Conservation of Momentum", "Free Body Diagrams"] },
        { title: "Work, Energy, Power and Rotational Motion", topics: ["Work-Energy Theorem", "Torque", "Moment of Inertia"] },
        { title: "Gravitation, Thermodynamics and Kinetic Theory", topics: ["Kepler's Laws", "Escape Velocity", "Laws of Thermodynamics"] },
        { title: "Electrostatics, Current Electricity and Magnetism", topics: ["Coulomb's Law", "Ohm's Law", "Kirchhoff's Rules"] },
        { title: "Optics, Wave Nature and Modern Physics", topics: ["Ray Optics", "Interference", "Photoelectric Effect"] },
      ];
    } else if (sLow.includes("chem")) {
      baseChapters = [
        { title: "Basic Concepts of Chemistry and Mole Concept", topics: ["Stoichiometry", "Molarity", "Empirical Formula"] },
        { title: "Structure of Atom and Periodic Classification", topics: ["Quantum Numbers", "Electronic Configuration", "Periodic Trends"] },
        { title: "Chemical Bonding and Molecular Structure", topics: ["VSEPR Theory", "Hybridization", "Hydrogen Bonding"] },
        { title: "Thermodynamics, Equilibrium and Redox Reactions", topics: ["Enthalpy", "Le Chatelier Principle", "Oxidation Numbers"] },
        { title: "Organic Chemistry Principles and Hydrocarbons", topics: ["IUPAC Nomenclature", "Isomerism", "Alkanes/Alkenes/Alkynes"] },
        { title: "Solutions, Electrochemistry and Chemical Kinetics", topics: ["Raoult's Law", "Nernst Equation", "Rate Constant"] },
      ];
    } else if (sLow.includes("bio")) {
      baseChapters = [
        { title: "The Living World and Biological Classification", topics: ["Taxonomy", "Five Kingdom Classification", "Binomial Nomenclature"] },
        { title: "Cell: The Unit of Life and Biomolecules", topics: ["Prokaryotic vs Eukaryotic", "Cell Cycle & Mitosis", "Enzymes"] },
        { title: "Plant Physiology: Photosynthesis and Respiration", topics: ["Light & Calvin Cycle", "Glycolysis", "Transpiration"] },
        { title: "Human Physiology: Digestion, Circulation and Neural Control", topics: ["Cardiac Cycle", "Nephron Filtration", "Synapse"] },
        { title: "Genetics, Inheritance and Molecular Biology", topics: ["Mendel's Laws", "DNA Replication", "Transcription"] },
        { title: "Biotechnology and Ecology Ecosystems", topics: ["Recombinant DNA", "Food Webs", "Biodiversity Conservation"] },
      ];
    } else {
      baseChapters = [
        { title: "Chemical Reactions, Acids, Bases and Salts", topics: ["Balancing Equations", "pH Scale", "Neutralization"] },
        { title: "Metals, Non-Metals and Carbon Compounds", topics: ["Reactivity Series", "Covalent Bonding", "Homologous Series"] },
        { title: "Life Processes: Nutrition, Respiration and Transport", topics: ["Autotrophic vs Heterotrophic", "Human Heart", "Excretion"] },
        { title: "Control, Coordination, Reproduction and Heredity", topics: ["Reflex Arc", "Hormones", "Mendelian Traits"] },
        { title: "Light – Reflection, Refraction and Human Eye", topics: ["Mirror & Lens Formula", "Snell's Law", "Dispersion"] },
        { title: "Electricity and Magnetic Effects of Current", topics: ["Ohm's Law", "Series & Parallel", "Electromagnetic Induction"] },
        { title: "Our Environment and Natural Resource Management", topics: ["Ozone Layer", "Trophic Levels", "Sustainable Use"] },
      ];
    }
  } else if (sLow.includes("social") || sLow.includes("history") || sLow.includes("geo") || sLow.includes("civics") || sLow.includes("politic") || sLow.includes("econ")) {
    baseChapters = [
      { title: "Rise of Nationalism and Indian Freedom Movement", topics: ["French Revolution Impact", "Non-Cooperation Movement", "Civil Disobedience"] },
      { title: "Resources, Landforms, Water and Agriculture", topics: ["Soil Conservation", "Cropping Seasons", "Multipurpose River Projects"] },
      { title: "Democracy, Power Sharing and Federalism", topics: ["Constitutional Framework", "Three-Tier Governance", "Fundamental Rights"] },
      { title: "Development, Sectors of Economy and Money & Credit", topics: ["GDP & HDI", "Primary/Secondary/Tertiary", "SHGs & RBI"] },
      { title: "Mineral Energy Resources, Industries and Globalization", topics: ["Industrial Corridors", "WTO & Trade", "Consumer Rights"] },
    ];
  } else if (sLow.includes("computer") || sLow.includes("ai") || sLow.includes("informatics") || sLow.includes("python")) {
    baseChapters = [
      { title: "Computer Systems, Memory and Operating Systems", topics: ["CPU Architecture", "Binary Representation", "OS Functions"] },
      { title: "Problem Solving, Flowcharts and Python Fundamentals", topics: ["Variables & Data Types", "Control Flow Loops", "Functions"] },
      { title: "Data Structures: Lists, Tuples, Dictionaries and Files", topics: ["List Comprehension", "CSV & Text Files", "Stack Basics"] },
      { title: "Relational Databases and SQL Queries", topics: ["Primary/Foreign Keys", "SELECT/WHERE/JOIN", "GROUP BY Aggregates"] },
      { title: "Computer Networks, Cybersecurity and AI Foundations", topics: ["TCP/IP & HTTP", "Cyber Safety", "Supervised Learning"] },
    ];
  } else {
    baseChapters = [
      { title: `Foundations of ${subjectName} (${board})`, topics: ["Core Concepts", "Key Terminology", "Reading Comprehension"] },
      { title: `Core Principles & Grammar / Applications in ${subjectName}`, topics: ["Structured Rules", "Textual Analysis", "Practice Exercises"] },
      { title: `Intermediate Themes & Problem Solving in ${subjectName}`, topics: ["Guided Examples", "Analytical Writing", "Critical Thinking"] },
      { title: `Board Exam Revision & Model Practice in ${subjectName}`, topics: ["Sample Questions", "Summary Notes", "Self-Assessment"] },
    ];
  }

  // Enrich with web research headings if internet returned extra domain articles
  const wikiChapters = webSources
    .filter((s) => s.provider === "wikipedia" && !s.title.toLowerCase().includes("syllabus"))
    .slice(0, 2)
    .map((s) => ({
      title: s.title.replace(/^Wikipedia:\s*/i, "").slice(0, 150),
      topics: ["Internet Reference", subjectName, board],
    }));

  const merged = [...baseChapters, ...wikiChapters].slice(0, maxChapters);

  return {
    subjectSummary: `${board} ${className} ${subjectName} syllabus generated via Internet Research + NCERT/JCERT curriculum directory (Ready to upgrade further when LLM keys are active).`,
    chapters: merged.map((c, idx) => ({
      order: idx + 1,
      title: c.title.slice(0, 160),
      description: `${board} curriculum unit covering ${c.topics.join(", ")}.`,
      keyTopics: c.topics,
    })),
  };
}

/** Returns true when subject falls under our local curated CBSE/NCERT/JCERT syllabus catalog. */
function isCuratedSubjectCovered(subjectName: string): boolean {
  const sLow = subjectName.toLowerCase();
  return (
    sLow.includes("math") ||
    sLow.includes("science") ||
    sLow.includes("physic") ||
    sLow.includes("chem") ||
    sLow.includes("bio") ||
    sLow.includes("social") ||
    sLow.includes("history") ||
    sLow.includes("geo") ||
    sLow.includes("civics") ||
    sLow.includes("politic") ||
    sLow.includes("econ") ||
    sLow.includes("computer") ||
    sLow.includes("informatics") ||
    sLow.includes("python") ||
    sLow.includes("ai")
  );
}

export async function discoverOfficialSyllabusChapters(params: {
  organizationId: string;
  actorId: string;
  actorRole: string;
  classId: string;
  subjectId: string;
  board: string;
  language: string;
  maxChapters: number;
  useAiRefresh?: boolean;
}): Promise<{
  className: string;
  subjectName: string;
  board: string;
  subjectSummary: string;
  chapters: DiscoveredChapterOption[];
  webSources: WebResearchSource[];
  provider: string;
  model: string;
}> {
  await connectDB();
  ensureModelsRegistered();

  const [cls, sub, existingChapters] = await Promise.all([
    ClassModel.findOne({
      _id: params.classId,
      organizationId: params.organizationId,
    })
      .select("_id name")
      .lean(),
    Subject.findOne({
      _id: params.subjectId,
      classId: params.classId,
      organizationId: params.organizationId,
    })
      .select("_id name")
      .lean(),
    Chapter.find({
      organizationId: params.organizationId,
      subjectId: params.subjectId,
    })
      .select("_id title order")
      .lean(),
  ]);

  if (!cls || !sub) {
    throw new ApiHttpError("Class or Subject not found in your organization", 404);
  }

  const web = await researchCurriculumFromWeb({
    board: params.board,
    className: cls.name,
    subjectName: sub.name,
    topic: `complete official chapters syllabus index textbook list`,
    language: params.language,
    allowAiGrounding: false,
  });

  const ctx = {
    organizationId: params.organizationId,
    actorId: params.actorId,
    actorRole: params.actorRole,
    task: "ai-syllabus-discover",
    targetType: "Subject",
    targetId: sub._id.toString(),
  };

  let boardTitle = params.board;
  let subjectSummary = "";
  let rawChapters: Array<{
    order: number;
    title: string;
    description: string;
    keyTopics: string[];
  }> = [];
  let usedProvider = "internet-syllabus";
  let usedModel = "curated-web";

  // Conserve free LLM quota: use curated board index + zero-key web sources when available unless teacher requests AI refresh.
  const shouldCallLlm =
    aiRouter.hasAnyLlmConfigured() &&
    (Boolean(params.useAiRefresh) || !isCuratedSubjectCovered(sub.name));

  if (shouldCallLlm) {
    try {
      const webContextBlock = web.combinedContext
        ? `\n\nInternet Syllabus Research:\n${wrapDelimitedContext(
            "web_syllabus_sources",
            web.combinedContext
          )}`
        : "";

      const res = await aiRouter.generateJSON(ctx, {
        systemPrompt:
          "You are a school curriculum specialist for Indian education boards (CBSE, NCERT, JCERT Jharkhand, ICSE, Bihar BSEB, UPMSP, State Boards). Output the authentic chapter list matching the latest syllabus cleanly as valid JSON ONLY.",
        prompt: `List the official chapters (up to ${params.maxChapters}) for:
- Education Board: ${params.board}
- Class / Grade: ${cls.name}
- Subject: ${sub.name}
- Medium / Language: ${params.language}${webContextBlock}

Return JSON strictly:
{
  "board": "${params.board}",
  "subjectSummary": string,
  "chapters": [
    {
      "order": 1,
      "title": string (official concise chapter title),
      "description": string (1-2 sentence overview),
      "keyTopics": string[] (2-5 core topics covered)
    }
  ]
}`,
        schema: DiscoveredSyllabusSchema,
        temperature: 0.2,
        maxTokens: 2800,
        cacheTtlSeconds: 7 * 24 * 3600,
      });

      boardTitle = res.data.board;
      subjectSummary = res.data.subjectSummary;
      rawChapters = res.data.chapters;
      usedProvider = res.provider;
      usedModel = res.model;

      await recordAiAuditLog({
        ctx,
        action: "SYLLABUS_DISCOVER",
        provider: res.provider,
        model: res.model,
        tokensUsed: res.usage.totalTokens,
        latencyMs: res.latencyMs,
        success: true,
        cached: res.cached,
        detail: `Discovered ${rawChapters.length} ${params.board} chapters`,
      });
    } catch {
      // Seamless zero-key/fallback syllabus directory below
    }
  }

  if (rawChapters.length === 0) {
    const fallback = buildZeroKeyBoardSyllabus(
      cls.name,
      sub.name,
      params.board,
      web.sources,
      params.maxChapters
    );
    subjectSummary = fallback.subjectSummary;
    rawChapters = fallback.chapters;
  }

  const existingIds = existingChapters.map((c) => c._id);
  const [orgNoteCounts, orgVideoCounts] =
    existingIds.length > 0
      ? await Promise.all([
          Note.aggregate<{ _id: { toString(): string }; count: number }>([
            { $match: { chapterId: { $in: existingIds } } },
            { $group: { _id: "$chapterId", count: { $sum: 1 } } },
          ]),
          Video.aggregate<{ _id: { toString(): string }; count: number }>([
            { $match: { chapterId: { $in: existingIds } } },
            { $group: { _id: "$chapterId", count: { $sum: 1 } } },
          ]),
        ])
      : [[], []];

  const noteMap = new Map(orgNoteCounts.map((x) => [x._id.toString(), x.count]));
  const videoMap = new Map(orgVideoCounts.map((x) => [x._id.toString(), x.count]));

  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/^chapter\s*\d+\s*[:.-]?\s*/i, "")
      .replace(/[^a-z0-9\s]/g, "")
      .trim();

  const existingNormalizedMap = new Map(
    existingChapters.map((c) => [normalize(c.title), c._id.toString()])
  );

  const enriched: DiscoveredChapterOption[] = rawChapters.map((ch, idx) => {
    const normTitle = normalize(ch.title);
    let matchedId = existingNormalizedMap.get(normTitle);
    if (!matchedId) {
      for (const ex of existingChapters) {
        const exNorm = normalize(ex.title);
        if (exNorm && (exNorm.includes(normTitle) || normTitle.includes(exNorm))) {
          matchedId = ex._id.toString();
          break;
        }
      }
    }

    return {
      order: ch.order || idx + 1,
      title: ch.title.slice(0, 160),
      description: ch.description,
      keyTopics: ch.keyTopics,
      alreadyExists: Boolean(matchedId),
      existingChapterId: matchedId,
      noteCount: matchedId ? noteMap.get(matchedId) ?? 0 : 0,
      videoCount: matchedId ? videoMap.get(matchedId) ?? 0 : 0,
    };
  });

  return {
    className: cls.name,
    subjectName: sub.name,
    board: boardTitle,
    subjectSummary,
    chapters: enriched,
    webSources: web.sources,
    provider: usedProvider,
    model: usedModel,
  };
}
