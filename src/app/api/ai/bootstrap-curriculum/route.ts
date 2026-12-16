import type mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { requireRole } from "@/lib/auth/rbac";
import { ENTITY_STATUS, STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";
import { slugify } from "@/lib/utils/slug";

const bootstrapSchema = z.object({
  bundle: z
    .enum(["ALL_1_12", "FOUNDATION_6_10", "BOARD_9_12", "SINGLE_CLASS"])
    .default("BOARD_9_12"),
  classId: z.string().optional(),
  className: z.string().trim().min(2).max(120).optional(),
  board: z.string().trim().min(2).max(100).optional().default("CBSE / NCERT"),
});

function getCoreSubjectsForGrade(grade: number): string[] {
  if (grade >= 1 && grade <= 5) {
    return [
      "Mathematics",
      "Environmental Studies (EVS)",
      "English",
      "Hindi",
      "Computer Fundamentals",
    ];
  }
  if (grade >= 6 && grade <= 8) {
    return [
      "Mathematics",
      "Science",
      "Social Science",
      "English",
      "Hindi",
      "Computer Science & AI",
    ];
  }
  if (grade >= 9 && grade <= 10) {
    return [
      "Mathematics",
      "Science",
      "Social Science",
      "English",
      "Hindi",
      "Information Technology & AI",
    ];
  }
  return [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Accountancy",
    "Business Studies",
    "Economics",
    "English",
    "Computer Science",
  ];
}

function getGradeListForBundle(
  bundle: "ALL_1_12" | "FOUNDATION_6_10" | "BOARD_9_12"
): number[] {
  if (bundle === "ALL_1_12") {
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  }
  if (bundle === "FOUNDATION_6_10") {
    return [6, 7, 8, 9, 10];
  }
  return [9, 10, 11, 12];
}

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = bootstrapSchema.parse(body);

    await connectDB();
    ensureModelsRegistered();

    let createdClassesCount = 0;
    let createdSubjectsCount = 0;
    let selectedClassId = "";

    const seedCoreSubjectsForClass = async (
      cls: { _id: mongoose.Types.ObjectId | string; name: string },
      gradeHint: number
    ) => {
      const subjectNames = getCoreSubjectsForGrade(gradeHint);
      for (let idx = 0; idx < subjectNames.length; idx += 1) {
        const subName = subjectNames[idx];
        const subSlug = slugify(subName) || `subject-${idx + 1}`;
        const existingSub = await Subject.findOne({
          organizationId: staff.organizationId,
          classId: cls._id,
          slug: subSlug,
        })
          .select("_id")
          .lean();

        if (!existingSub) {
          await Subject.create({
            organizationId: staff.organizationId,
            classId: cls._id,
            name: subName,
            slug: subSlug,
            description: `${subName} curriculum (${parsed.board}) for ${cls.name}.`,
            status: ENTITY_STATUS.ACTIVE,
            order: idx + 1,
            createdBy: staff.id,
          });
          createdSubjectsCount += 1;
        }
      }
    };

    const upsertClassAndSubjects = async (
      name: string,
      order: number,
      gradeHint: number
    ) => {
      const slug = slugify(name) || `class-${order}`;
      let cls = await ClassModel.findOne({
        organizationId: staff.organizationId,
        slug,
      });

      if (!cls) {
        cls = await ClassModel.create({
          organizationId: staff.organizationId,
          name,
          slug,
          description: `${parsed.board} curriculum workspace for ${name}.`,
          status: ENTITY_STATUS.ACTIVE,
          order,
          aiTutorEnabled: true,
          createdBy: staff.id,
        });
        createdClassesCount += 1;
      }

      if (!selectedClassId) {
        selectedClassId = cls._id.toString();
      }

      await seedCoreSubjectsForClass(cls, gradeHint);
    };

    if (parsed.bundle === "SINGLE_CLASS") {
      if (parsed.classId) {
        if (!isValidObjectId(parsed.classId)) {
          return fail("Invalid class ID", 400);
        }
        const cls = await ClassModel.findOne({
          _id: parsed.classId,
          organizationId: staff.organizationId,
        });
        if (!cls) {
          return fail("Class not found in your organization", 404);
        }
        selectedClassId = cls._id.toString();
        const match = cls.name.match(/\d+/);
        const gradeHint = match ? Number(match[0]) : 10;
        await seedCoreSubjectsForClass(cls, gradeHint);
      } else {
        const targetName = parsed.className || "Class 10";
        const match = targetName.match(/\d+/);
        const gradeHint = match ? Number(match[0]) : 10;
        await upsertClassAndSubjects(targetName, gradeHint, gradeHint);
      }
    } else {
      const grades = getGradeListForBundle(parsed.bundle);
      for (const grade of grades) {
        await upsertClassAndSubjects(`Class ${grade}`, grade, grade);
      }
    }

    const [classDocs, subjectDocs] = await Promise.all([
      ClassModel.find({ organizationId: staff.organizationId })
        .sort({ order: 1, name: 1 })
        .select("_id name status")
        .lean(),
      Subject.find({ organizationId: staff.organizationId })
        .sort({ order: 1, name: 1 })
        .select("_id name classId status")
        .lean(),
    ]);

    return ok(
      {
        createdClassesCount,
        createdSubjectsCount,
        selectedClassId: selectedClassId || classDocs[0]?._id.toString() || "",
        classes: classDocs.map((c) => ({
          _id: c._id.toString(),
          name: c.name,
          status: c.status,
        })),
        subjects: subjectDocs.map((s) => ({
          _id: s._id.toString(),
          name: s.name,
          classId: s.classId?.toString() || "",
          status: s.status,
        })),
      },
      `Ready! Added ${createdClassesCount} class(es) and ${createdSubjectsCount} subject(s).`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
