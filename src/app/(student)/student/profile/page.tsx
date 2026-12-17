import { GraduationCap, User as UserIcon } from "lucide-react";
import { LocalizedStatus, LocalizedText } from "@/components/common/localized-text";
import { ProfileSettingsPanel } from "@/components/common/profile-settings-panel";
import { GuardianAccessCard } from "@/components/student/guardian-access-card";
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
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <UserIcon className="h-4 w-4 md:h-5 md:w-5 text-primary md:hidden" />
          <UserIcon className="hidden md:inline-block h-5 w-5 text-cyan-500" aria-hidden="true" />
          <LocalizedText id="navProfileSettings" />
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          <LocalizedText id="studentProfileSubheading" />
        </p>
      </div>

      <ProfileSettingsPanel
        initialUser={{
          name: dbUser.name,
          email: dbUser.email,
          phone: dbUser.phone,
          avatar: dbUser.avatar,
          role: dbUser.role,
          status: dbUser.status,
          enrollmentNumber: dbUser.enrollmentNumber,
          emailVerified: Boolean(dbUser.emailVerified),
        }}
      />

      <GuardianAccessCard />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-primary" />
            <LocalizedText
              id="profileMyEnrollmentsTitle"
              vars={{ count: enrollments.length }}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          {enrollments.length === 0 ? (
            <p className="text-xs md:text-sm text-muted-foreground">
              <LocalizedText id="profileNoEnrollments" />
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {enrollments.map((e) => {
                const cls = e.classId as unknown as { name?: string } | null;
                return (
                  <Badge key={e._id.toString()} variant="secondary">
                    {cls?.name || "Class"} · <LocalizedStatus status={e.status} />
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
