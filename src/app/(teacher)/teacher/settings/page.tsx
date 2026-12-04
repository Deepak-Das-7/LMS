import { ShieldCheck } from "lucide-react";
import { ProfileSettingsPanel } from "@/components/common/profile-settings-panel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { env } from "@/config/env";

export const metadata = {
  title: "Teacher Settings",
};

export default async function TeacherSettingsPage() {
  const sessionUser = await requirePageRole(STAFF_ROLES);
  await connectDB();

  const dbUser = await User.findById(sessionUser.id)
    .select("-passwordHash")
    .lean();

  if (!dbUser) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Profile &amp; Portal Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Update your account credentials and view portal storage/security settings.
        </p>
      </div>

      <ProfileSettingsPanel
        initialUser={{
          name: dbUser.name,
          email: dbUser.email,
          phone: dbUser.phone,
          role: dbUser.role,
          status: dbUser.status,
        }}
      />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            System &amp; Storage Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div className="rounded-2xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">Image Storage</p>
            <p className="font-semibold mt-0.5">Cloudinary</p>
          </div>
          <div className="rounded-2xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">PDF Storage</p>
            <p className="font-semibold mt-0.5">Filebase (S3)</p>
          </div>
          <div className="rounded-2xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">Max PDF Upload Size</p>
            <p className="font-semibold mt-0.5">
              {Math.round(env.MAX_PDF_SIZE_BYTES / (1024 * 1024))} MB
            </p>
          </div>
          <div className="rounded-2xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">Max Image Upload Size</p>
            <p className="font-semibold mt-0.5">
              {Math.round(env.MAX_IMAGE_SIZE_BYTES / (1024 * 1024))} MB
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
