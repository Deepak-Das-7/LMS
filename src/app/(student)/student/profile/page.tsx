import { ProfileSettingsPanel } from "@/components/common/profile-settings-panel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Enrollment } from "@/models/Enrollment";
import { ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Profile & Settings",
};

export default async function StudentProfilePage() {
  const sessionUser = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const [dbUser, enrollments] = await Promise.all([
    User.findById(sessionUser.id).select("-passwordHash").lean(),
    Enrollment.find({
      organizationId: sessionUser.organizationId,
      studentId: sessionUser.id,
    })
      .populate("classId", "name")
      .lean(),
  ]);

  if (!dbUser) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Profile &amp; Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your student profile, account password, and class enrollments.
        </p>
      </div>

      <ProfileSettingsPanel
        initialUser={{
          name: dbUser.name,
          email: dbUser.email,
          phone: dbUser.phone,
          role: dbUser.role,
          status: dbUser.status,
          enrollmentNumber: dbUser.enrollmentNumber,
        }}
      />

      <Card>
        <CardHeader>
          <CardTitle>Enrolled Classes ({enrollments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {enrollments.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You are not enrolled in any classes yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {enrollments.map((e) => {
                const cls = e.classId as unknown as { name?: string } | null;
                return (
                  <Badge key={e._id.toString()} variant="secondary">
                    {cls?.name || "Class"} · {e.status}
                  </Badge>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
