import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Enrollment } from "@/models/Enrollment";
import { TestAttempt } from "@/models/TestAttempt";
import { requireRole } from "@/lib/auth/rbac";
import { studentUpdateSchema } from "@/lib/validations/academic";
import { ATTEMPT_STATUS, ROLES, STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid student ID", 400);
    }

    await connectDB();

    const student = await User.findOne({
      _id: id,
      organizationId: user.organizationId,
      role: ROLES.STUDENT,
    })
      .select("-passwordHash")
      .lean();
    if (!student) {
      return fail("Student not found", 404);
    }

    const [enrollments, attempts] = await Promise.all([
      Enrollment.find({ studentId: id, organizationId: user.organizationId })
        .populate("classId", "name status")
        .sort({ createdAt: -1 })
        .lean(),
      TestAttempt.find({
        studentId: id,
        organizationId: user.organizationId,
        status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
      })
        .populate("testId", "title totalMarks passingMarks")
        .sort({ submittedAt: -1 })
        .limit(20)
        .lean(),
    ]);

    return ok(
      {
        student,
        enrollments,
        attempts,
      },
      "Student profile fetched successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid student ID", 400);
    }

    const body = await request.json();
    const parsed = studentUpdateSchema.parse(body);

    await connectDB();

    const updated = await User.findOneAndUpdate(
      { _id: id, organizationId: user.organizationId, role: ROLES.STUDENT },
      parsed,
      { returnDocument: "after", runValidators: true }
    )
      .select("-passwordHash")
      .lean();

    if (!updated) {
      return fail("Student not found", 404);
    }

    return ok(updated, "Student updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
