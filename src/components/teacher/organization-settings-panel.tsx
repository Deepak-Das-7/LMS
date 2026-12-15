"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Building2,
  ExternalLink,
  Loader2,
  Palette,
  Plus,
  Save,
  ShieldAlert,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FileUploadField,
  type UploadedFileValue,
} from "@/components/common/file-upload-field";

export interface OrganizationPanelData {
  _id: string;
  name: string;
  slug: string;
  customDomain?: string;
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
  plan: "FREE" | "PRO" | "ENTERPRISE";
  status: "ACTIVE" | "SUSPENDED" | "PENDING";
  settings: {
    allowSelfRegistration: boolean;
    defaultEnrollmentStatus: "ACTIVE" | "SUSPENDED";
    maxStudents: number;
    maxTeachers: number;
  };
  usage: {
    studentCount: number;
    teacherCount: number;
    classCount: number;
  };
}

export function OrganizationSettingsPanel({
  organization,
  allOrganizations = [],
  userRole,
}: {
  organization: OrganizationPanelData;
  allOrganizations?: OrganizationPanelData[];
  userRole: string;
}) {
  const router = useRouter();
  const { update } = useSession();

  const canEditOrg = userRole === "ADMIN" || userRole === "SUPER_ADMIN";
  const isSuperAdmin = userRole === "SUPER_ADMIN";

  const [name, setName] = useState(organization.name);
  const [slug, setSlug] = useState(organization.slug);
  const [contactEmail, setContactEmail] = useState(organization.contactEmail || "");
  const [phone, setPhone] = useState(organization.phone || "");
  const [address, setAddress] = useState(organization.address || "");
  const [primaryColor, setPrimaryColor] = useState(
    organization.primaryColor || "#2563eb"
  );
  const [secondaryColor, setSecondaryColor] = useState(
    organization.secondaryColor || "#1e40af"
  );
  const [logoFile, setLogoFile] = useState<UploadedFileValue | null>(
    organization.logo
      ? {
          fileKey: organization.logo,
          fileName: "org-logo",
          fileSize: 0,
          mimeType: "image/png",
        }
      : null
  );
  const [allowSelfRegistration, setAllowSelfRegistration] = useState(
    organization.settings.allowSelfRegistration
  );
  const [defaultEnrollmentStatus, setDefaultEnrollmentStatus] = useState<
    "ACTIVE" | "SUSPENDED"
  >(organization.settings.defaultEnrollmentStatus);
  const [saving, setSaving] = useState(false);

  // Super Admin Create Organization modal
  const [createOpen, setCreateOpen] = useState(false);
  const [newOrgName, setNewOrgName] = useState("");
  const [newOrgSlug, setNewOrgSlug] = useState("");
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [newPlan, setNewPlan] = useState<"FREE" | "PRO" | "ENTERPRISE">("FREE");
  const [creating, setCreating] = useState(false);

  async function handleSaveOrg(e: React.FormEvent) {
    e.preventDefault();
    if (!canEditOrg) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/organizations/${organization._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          slug: slug.trim().toLowerCase(),
          contactEmail: contactEmail.trim(),
          phone: phone.trim(),
          address: address.trim(),
          primaryColor,
          secondaryColor,
          logo: logoFile?.fileKey || "",
          settings: {
            allowSelfRegistration,
            defaultEnrollmentStatus,
          },
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save organization settings");
        return;
      }

      await update({
        organizationName: payload.data.name,
        organizationSlug: payload.data.slug,
        organizationLogo: payload.data.logo || null,
        organizationPrimaryColor: payload.data.primaryColor,
      });
      toast.success("Organization settings updated");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handlePlatformOrgPatch(
    orgId: string,
    patch: { plan?: string; status?: string }
  ) {
    const res = await fetch(`/api/organizations/${orgId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success("Organization updated");
      router.refresh();
    } else {
      toast.error(payload.message || "Update failed");
    }
  }

  async function handleCreateOrg(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch("/api/organizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newOrgName,
          slug: newOrgSlug,
          plan: newPlan,
          adminName: newAdminName,
          adminEmail: newAdminEmail,
          adminPassword: newAdminPassword,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not provision organization");
        return;
      }
      toast.success("New organization provisioned");
      setCreateOpen(false);
      setNewOrgName("");
      setNewOrgSlug("");
      setNewAdminName("");
      setNewAdminEmail("");
      setNewAdminPassword("");
      router.refresh();
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-2 md:gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" />
              Organization Workspace &amp; Branding
            </CardTitle>
            <CardDescription className="mt-1 line-clamp-1 md:line-clamp-none">
              Active tenant: <span className="font-mono font-medium">@{organization.slug}</span>{" "}
              · Public portal:{" "}
              <a
                href={`/org/${organization.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                /org/{organization.slug}
                <ExternalLink className="h-3 w-3" />
              </a>
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
            <Badge variant="outline">{organization.plan} Plan</Badge>
            <Badge
              variant={organization.status === "ACTIVE" ? "success" : "destructive"}
            >
              {organization.status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 md:space-y-6">
          <div className="grid grid-cols-3 gap-2 md:gap-4 text-xs md:text-sm">
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-4">
              <p className="text-[10px] md:text-xs text-muted-foreground flex items-center gap-1 truncate">
                <Users className="h-3 w-3 md:h-3.5 md:w-3.5 text-primary shrink-0" />
                Students
              </p>
              <p className="text-sm md:text-lg font-bold mt-0.5 md:mt-1">
                {organization.usage.studentCount}
                <span className="text-[10px] md:text-xs font-normal text-muted-foreground">
                  /{organization.settings.maxStudents}
                </span>
              </p>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-4">
              <p className="text-[10px] md:text-xs text-muted-foreground truncate">Staff</p>
              <p className="text-sm md:text-lg font-bold mt-0.5 md:mt-1">
                {organization.usage.teacherCount}
                <span className="text-[10px] md:text-xs font-normal text-muted-foreground">
                  /{organization.settings.maxTeachers}
                </span>
              </p>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-4">
              <p className="text-[10px] md:text-xs text-muted-foreground truncate">Classes</p>
              <p className="text-sm md:text-lg font-bold mt-0.5 md:mt-1">{organization.usage.classCount}</p>
            </div>
          </div>

          {canEditOrg ? (
            <form onSubmit={handleSaveOrg} className="space-y-3 md:space-y-5">
              <div className="grid gap-2.5 md:gap-4 md:grid-cols-2">
                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="org-edit-name" className="text-xs md:text-sm">Organization Name</Label>
                  <Input
                    id="org-edit-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="org-edit-slug" className="text-xs md:text-sm">Organization Slug / Code</Label>
                  <Input
                    id="org-edit-slug"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-2.5 md:gap-4 md:grid-cols-3">
                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="org-edit-email" className="text-xs md:text-sm">Contact Email</Label>
                  <Input
                    id="org-edit-email"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="org-edit-phone" className="text-xs md:text-sm">Phone</Label>
                  <Input
                    id="org-edit-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="org-edit-address" className="text-xs md:text-sm">Address</Label>
                  <Input
                    id="org-edit-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 md:gap-4">
                <div className="space-y-1 md:space-y-2">
                  <Label className="flex items-center gap-1.5 text-xs md:text-sm">
                    <Palette className="h-3.5 w-3.5 text-primary" />
                    <span className="md:hidden">Primary Color</span>
                    <span className="hidden md:inline">Primary Brand Color</span>
                  </Label>
                  <div className="flex items-center gap-1.5 md:gap-2">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="h-10 w-10 md:w-14 shrink-0 rounded-lg border border-input bg-background p-1 cursor-pointer"
                    />
                    <Input
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1 md:space-y-2">
                  <Label className="text-xs md:text-sm">
                    <span className="md:hidden">Secondary</span>
                    <span className="hidden md:inline">Secondary Brand Color</span>
                  </Label>
                  <div className="flex items-center gap-1.5 md:gap-2">
                    <input
                      type="color"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="h-10 w-10 md:w-14 shrink-0 rounded-lg border border-input bg-background p-1 cursor-pointer"
                    />
                    <Input
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <FileUploadField
                label="Organization Logo (optional)"
                category="thumbnails"
                accept="image/jpeg,image/png,image/webp"
                value={logoFile}
                onUploaded={setLogoFile}
              />

              <div className="grid gap-3 md:gap-4 md:grid-cols-2 rounded-xl md:rounded-2xl border border-border p-3 md:p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs md:text-sm font-medium">Allow Student Self-Registration</p>
                    <p className="text-[11px] md:text-xs text-muted-foreground line-clamp-1 md:line-clamp-none">
                      Students can join @{organization.slug} from /register
                    </p>
                  </div>
                  <Switch
                    checked={allowSelfRegistration}
                    onCheckedChange={setAllowSelfRegistration}
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="org-def-enr" className="text-xs md:text-sm">Default Self-Enrollment Status</Label>
                  <select
                    id="org-def-enr"
                    value={defaultEnrollmentStatus}
                    onChange={(e) =>
                      setDefaultEnrollmentStatus(
                        e.target.value as "ACTIVE" | "SUSPENDED"
                      )
                    }
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-sm"
                  >
                    <option value="ACTIVE">ACTIVE (Instant access)</option>
                    <option value="SUSPENDED">SUSPENDED (Requires approval)</option>
                  </select>
                </div>
              </div>

              <Button type="submit" disabled={saving} className="max-md:w-full">
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save Organization Settings
              </Button>
            </form>
          ) : (
            <p className="text-xs text-muted-foreground">
              Only Organization Administrators can modify tenant branding and registration rules.
            </p>
          )}
        </CardContent>
      </Card>

      {isSuperAdmin ? (
        <Card>
          <CardHeader className="flex flex-col gap-2 md:gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-primary" />
                Platform Organizations ({allOrganizations.length})
              </CardTitle>
              <CardDescription className="line-clamp-1 md:line-clamp-none">
                Super Admin overview: provision new tenant organizations and manage plans or status.
              </CardDescription>
            </div>
            <Button onClick={() => setCreateOpen(true)} size="sm" className="max-md:w-full">
              <Plus className="h-4 w-4" />
              New Organization
            </Button>
          </CardHeader>
          <CardContent className="space-y-2 md:space-y-3">
            {allOrganizations.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-2 md:gap-3 md:flex-row md:items-center md:justify-between rounded-xl border border-border p-2.5 md:p-4"
              >
                <div className="min-w-0 space-y-0.5 md:space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                    <p className="font-semibold text-sm md:text-base">{item.name}</p>
                    <Badge variant="outline" className="font-mono text-[11px] md:text-xs">
                      @{item.slug}
                    </Badge>
                    {item._id === organization._id ? (
                      <Badge variant="secondary">Active View</Badge>
                    ) : null}
                  </div>
                  <p className="text-[11px] md:text-xs text-muted-foreground">
                    {item.usage.studentCount} students · {item.usage.teacherCount} staff ·{" "}
                    {item.usage.classCount} classes
                  </p>
                </div>

                <div className="grid grid-cols-2 md:flex items-center gap-2">
                  <select
                    value={item.plan}
                    onChange={(e) =>
                      void handlePlatformOrgPatch(item._id, { plan: e.target.value })
                    }
                    className="h-10 rounded-lg border border-input bg-background px-2.5 text-xs font-medium"
                  >
                    <option value="FREE">FREE</option>
                    <option value="PRO">PRO</option>
                    <option value="ENTERPRISE">ENTERPRISE</option>
                  </select>
                  <select
                    value={item.status}
                    onChange={(e) =>
                      void handlePlatformOrgPatch(item._id, { status: e.target.value })
                    }
                    className="h-10 rounded-lg border border-input bg-background px-2.5 text-xs font-medium"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="PENDING">PENDING</option>
                    <option value="SUSPENDED">SUSPENDED</option>
                  </select>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Provision New Organization</DialogTitle>
            <DialogDescription>
              Create an isolated organization workspace with its own Organization Admin.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateOrg} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1 md:space-y-2">
              <Label className="text-xs md:text-sm">Organization Name</Label>
              <Input
                value={newOrgName}
                onChange={(e) => setNewOrgName(e.target.value)}
                placeholder="e.g. Zenith Coaching"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2 md:gap-4">
              <div className="space-y-1 md:space-y-2">
                <Label className="text-xs md:text-sm">Slug (optional)</Label>
                <Input
                  value={newOrgSlug}
                  onChange={(e) => setNewOrgSlug(e.target.value)}
                  placeholder="zenith-coaching"
                />
              </div>
              <div className="space-y-1 md:space-y-2">
                <Label className="text-xs md:text-sm">Plan</Label>
                <select
                  value={newPlan}
                  onChange={(e) =>
                    setNewPlan(e.target.value as "FREE" | "PRO" | "ENTERPRISE")
                  }
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-sm"
                >
                  <option value="FREE">FREE</option>
                  <option value="PRO">PRO</option>
                  <option value="ENTERPRISE">ENTERPRISE</option>
                </select>
              </div>
            </div>
            <div className="space-y-1 md:space-y-2">
              <Label className="text-xs md:text-sm">Admin Name</Label>
              <Input
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Admin Email</Label>
              <Input
                type="email"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Admin Password</Label>
              <Input
                type="password"
                minLength={6}
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                required
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={creating}>
                {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Create Workspace
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
