import { NotesManager } from "@/components/teacher/notes-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Notes Management",
};

export default async function TeacherNotesPage() {
  await requirePageRole(STAFF_ROLES);
  return <NotesManager />;
}
