import { DashboardShell } from "@/components/layout/dashboard-shell";
import { teacherNavItems } from "@/config/site";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const dynamic = "force-dynamic";

export default async function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requirePageRole(STAFF_ROLES);

  return (
    <DashboardShell
      user={user}
      navItems={teacherNavItems}
      portalLabel="Teacher Portal"
    >
      {children}
    </DashboardShell>
  );
}
