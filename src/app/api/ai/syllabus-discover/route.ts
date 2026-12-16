import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { syllabusDiscoverSchema } from "@/lib/validations/nextgen";
import { discoverOfficialSyllabusChapters } from "@/services/ai-syllabus-discover";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = syllabusDiscoverSchema.parse(body);

    if (!isValidObjectId(parsed.classId) || !isValidObjectId(parsed.subjectId)) {
      return fail("Invalid class or subject ID", 400);
    }

    const result = await discoverOfficialSyllabusChapters({
      organizationId: staff.organizationId,
      actorId: staff.id,
      actorRole: staff.role,
      classId: parsed.classId,
      subjectId: parsed.subjectId,
      board: parsed.board,
      language: parsed.language,
      maxChapters: parsed.maxChapters,
      useAiRefresh: parsed.useAiRefresh,
    });

    return ok(
      result,
      `Found ${result.chapters.length} official chapters for ${result.board}`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
