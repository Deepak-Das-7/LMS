import { connectDB } from "@/lib/db/connect";
import { TestAttempt } from "@/models/TestAttempt";
import { Test } from "@/models/Test";
import { Enrollment } from "@/models/Enrollment";
import { ClassModel } from "@/models/Class";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { User } from "@/models/User";
import { requireOrgContext } from "@/lib/auth/rbac";
import { ATTEMPT_STATUS, ENROLLMENT_STATUS, STAFF_ROLES } from "@/constants/roles";
import { buildCertificatePdf } from "@/lib/certificates/pdf-generator";
import { fail, handleApiError } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function GET(request: Request) {
  try {
    const user = await requireOrgContext();
    const { searchParams } = new URL(request.url);
    const attemptId = searchParams.get("attemptId")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const isStaff = STAFF_ROLES.includes(user.role);

    if (!attemptId && !classId) {
      return fail("Provide attemptId or classId to generate certificate", 400);
    }

    await connectDB();

    if (attemptId) {
      if (!isValidObjectId(attemptId)) {
        return fail("Invalid attempt ID", 400);
      }

      const attempt = await TestAttempt.findOne({
        _id: attemptId,
        organizationId: user.organizationId,
        status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
      }).lean();

      if (!attempt) {
        return fail("Submitted test attempt not found", 404);
      }
      if (!isStaff && attempt.studentId.toString() !== user.id) {
        return fail("Forbidden", 403);
      }
      if (!attempt.isPassed) {
        return fail("Certificates are awarded only for passed test attempts", 400);
      }

      const [test, student] = await Promise.all([
        Test.findOne({
          _id: attempt.testId,
          organizationId: user.organizationId,
        })
          .select("title showResultsImmediately")
          .lean(),
        User.findOne({
          _id: attempt.studentId,
          organizationId: user.organizationId,
        })
          .select("name enrollmentNumber")
          .lean(),
      ]);

      if (!test || (!isStaff && test.showResultsImmediately === false)) {
        return fail("Test results are not released yet", 403);
      }

      const pdf = buildCertificatePdf({
        organizationName: user.organizationName,
        studentName: student?.name || user.name,
        enrollmentNumber: student?.enrollmentNumber,
        achievementTitle: `Passed Assessment: ${test.title}`,
        subtitle: "Verified performance in the organization online test series.",
        scoreSummary: `Score: ${attempt.obtainedMarks}/${attempt.totalMarks} (${attempt.percentage.toFixed(1)}%) - Attempt #${attempt.attemptNumber}`,
        issuedDate: new Date(
          attempt.submittedAt || attempt.updatedAt
        ).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        verificationCode: `ATT-${attempt._id.toString().slice(-8).toUpperCase()}`,
      });

      return new Response(new Uint8Array(pdf), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="certificate-${attempt._id.toString().slice(-6)}.pdf"`,
          "Cache-Control": "private, no-store",
        },
      });
    }

    if (!isValidObjectId(classId)) {
      return fail("Invalid class ID", 400);
    }

    const targetStudentId =
      isStaff && searchParams.get("studentId")
        ? searchParams.get("studentId")!.trim()
        : user.id;

    if (!isValidObjectId(targetStudentId)) {
      return fail("Invalid student ID", 400);
    }

    const [enrollment, cls, student, notes, videos] = await Promise.all([
      Enrollment.findOne({
        organizationId: user.organizationId,
        studentId: targetStudentId,
        classId,
        status: { $in: [ENROLLMENT_STATUS.ACTIVE, ENROLLMENT_STATUS.COMPLETED] },
      }).lean(),
      ClassModel.findOne({
        _id: classId,
        organizationId: user.organizationId,
      })
        .select("name")
        .lean(),
      User.findOne({
        _id: targetStudentId,
        organizationId: user.organizationId,
      })
        .select("name enrollmentNumber")
        .lean(),
      Note.find({
        organizationId: user.organizationId,
        classId,
        isPublished: true,
      })
        .select("_id")
        .lean(),
      Video.find({
        organizationId: user.organizationId,
        classId,
        isPublished: true,
      })
        .select("_id")
        .lean(),
    ]);

    if (!enrollment || !cls) {
      return fail("Active class enrollment not found", 404);
    }

    const doneNotesSet = new Set(
      (enrollment.completedNotes || []).map((id) => id.toString())
    );
    const doneVideosSet = new Set(
      (enrollment.completedVideos || []).map((id) => id.toString())
    );
    const doneNotes = notes.filter((n) => doneNotesSet.has(n._id.toString())).length;
    const doneVideos = videos.filter((v) =>
      doneVideosSet.has(v._id.toString())
    ).length;

    const totalItems = notes.length + videos.length;
    const doneItems = doneNotes + doneVideos;
    if (totalItems === 0 || doneItems < totalItems) {
      return fail(
        `Complete all published notes and videos (${doneItems}/${totalItems} done) to unlock the class completion certificate.`,
        400
      );
    }

    const pdf = buildCertificatePdf({
      organizationName: user.organizationName,
      studentName: student?.name || user.name,
      enrollmentNumber: student?.enrollmentNumber,
      achievementTitle: `Completed Course: ${cls.name}`,
      subtitle: "Completed 100% of all published chapter study notes and video lectures.",
      scoreSummary: `Completed ${doneNotes} Study Notes & ${doneVideos} Video Lectures (100%)`,
      issuedDate: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      verificationCode: `CLS-${classId.slice(-4).toUpperCase()}-${targetStudentId.slice(-4).toUpperCase()}`,
    });

    return new Response(new Uint8Array(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="completion-${cls.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
