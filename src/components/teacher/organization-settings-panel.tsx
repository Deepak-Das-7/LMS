"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Award,
  Building2,
  ExternalLink,
  Globe,
  Loader2,
  Palette,
  Plus,
  Save,
  ShieldAlert,
  Trash2,
  UserCheck,
  UserPlus,
  UserX,
  Users,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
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
  favicon?: string;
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
  testimonials?: Array<{
    name: string;
    subtitle: string;
    achievement?: string;
    quote: string;
    rating?: number;
  }>;
  trustMetrics?: {
    ratingValue?: number;
    reviewCount?: number;
    ratingSource?: string;
    reviewUrl?: string;
    accreditationText?: string;
    verifiedBadgeLabel?: string;
  };
  usage: {
    studentCount: number;
    teacherCount: number;
    classCount: number;
  };
}

interface StaffMemberRow {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: "ADMIN" | "TEACHER";
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}

export function OrganizationSettingsPanel({
  organization,
  allOrganizations = [],
  userRole,
  currentUserId,
}: {
  organization: OrganizationPanelData;
  allOrganizations?: OrganizationPanelData[];
  userRole: string;
  currentUserId?: string;
}) {
  const router = useRouter();
  const { update } = useSession();

  const canEditOrg = userRole === "ADMIN" || userRole === "SUPER_ADMIN";
  const isSuperAdmin = userRole === "SUPER_ADMIN";

  const [name, setName] = useState(organization.name);
  const [slug, setSlug] = useState(organization.slug);
  const [customDomain, setCustomDomain] = useState(
    organization.customDomain || ""
  );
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
  const [faviconFile, setFaviconFile] = useState<UploadedFileValue | null>(
    organization.favicon
      ? {
          fileKey: organization.favicon,
          fileName: "org-favicon",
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
  const [maxStudents, setMaxStudents] = useState(
    String(organization.settings.maxStudents ?? 500)
  );
  const [maxTeachers, setMaxTeachers] = useState(
    String(organization.settings.maxTeachers ?? 25)
  );
  const [testimonials, setTestimonials] = useState<
    Array<{
      name: string;
      subtitle: string;
      achievement: string;
      quote: string;
      rating: number;
    }>
  >(() =>
    (organization.testimonials ?? []).map((t) => ({
      name: t.name,
      subtitle: t.subtitle,
      achievement: t.achievement || "",
      quote: t.quote,
      rating: t.rating ?? 5,
    }))
  );
  const [ratingValue, setRatingValue] = useState(
    organization.trustMetrics?.ratingValue
      ? String(organization.trustMetrics.ratingValue)
      : ""
  );
  const [reviewCount, setReviewCount] = useState(
    typeof organization.trustMetrics?.reviewCount === "number"
      ? String(organization.trustMetrics.reviewCount)
      : ""
  );
  const [ratingSource, setRatingSource] = useState(
    organization.trustMetrics?.ratingSource || ""
  );
  const [reviewUrl, setReviewUrl] = useState(
    organization.trustMetrics?.reviewUrl || ""
  );
  const [verifiedBadgeLabel, setVerifiedBadgeLabel] = useState(
    organization.trustMetrics?.verifiedBadgeLabel || ""
  );
  const [accreditationText, setAccreditationText] = useState(
    organization.trustMetrics?.accreditationText || ""
  );
  const [saving, setSaving] = useState(false);

  // Staff roster state (Org Admin & Super Admin)
  const [staff, setStaff] = useState<StaffMemberRow[]>([]);
  const [loadingStaff, setLoadingStaff] = useState(false);
  const [staffDialogOpen, setStaffDialogOpen] = useState(false);
  const [staffName, setStaffName] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffPhone, setStaffPhone] = useState("");
  const [staffPassword, setStaffPassword] = useState("");
  const [staffRole, setStaffRole] = useState<"TEACHER" | "ADMIN">("TEACHER");
  const [addingStaff, setAddingStaff] = useState(false);
  const [updatingStaffId, setUpdatingStaffId] = useState<string | null>(null);

  // Super Admin Create Organization modal
  const [createOpen, setCreateOpen] = useState(false);
  const [newOrgName, setNewOrgName] = useState("");
  const [newOrgSlug, setNewOrgSlug] = useState("");
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [newPlan, setNewPlan] = useState<"FREE" | "PRO" | "ENTERPRISE">("FREE");
  const [creating, setCreating] = useState(false);

  const fetchStaff = useCallback(async () => {
    if (!canEditOrg) return;
    setLoadingStaff(true);
    try {
      const res = await fetch("/api/staff");
      const payload = await res.json();
      if (res.ok && payload.success) {
        setStaff(payload.data || []);
      }
    } finally {
      setLoadingStaff(false);
    }
  }, [canEditOrg]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchStaff();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchStaff]);

  async function handleSaveOrg(e: React.FormEvent) {
    e.preventDefault();
    if (!canEditOrg) return;
    setSaving(true);
    try {
      const parsedMaxStudents = Number(maxStudents) || organization.settings.maxStudents;
      const parsedMaxTeachers = Number(maxTeachers) || organization.settings.maxTeachers;
      const res = await fetch(`/api/organizations/${organization._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          slug: slug.trim().toLowerCase(),
          customDomain: customDomain.trim().toLowerCase(),
          contactEmail: contactEmail.trim(),
          phone: phone.trim(),
          address: address.trim(),
          primaryColor,
          secondaryColor,
          logo: logoFile?.fileKey || "",
          favicon: faviconFile?.fileKey || "",
          settings: {
            allowSelfRegistration,
            defaultEnrollmentStatus,
            ...(isSuperAdmin
              ? {
                  maxStudents: parsedMaxStudents,
                  maxTeachers: parsedMaxTeachers,
                }
              : {}),
          },
          testimonials: testimonials
            .map((t) => ({
              name: t.name.trim(),
              subtitle: t.subtitle.trim(),
              achievement: t.achievement.trim(),
              quote: t.quote.trim(),
              rating: t.rating,
            }))
            .filter((t) => t.name && t.subtitle && t.quote),
          trustMetrics: {
            ...(ratingValue ? { ratingValue: Number(ratingValue) } : {}),
            ...(reviewCount ? { reviewCount: Number(reviewCount) } : {}),
            ratingSource: ratingSource.trim(),
            reviewUrl: reviewUrl.trim(),
            verifiedBadgeLabel: verifiedBadgeLabel.trim(),
            accreditationText: accreditationText.trim(),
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

  async function handleAddStaff(e: React.FormEvent) {
    e.preventDefault();
    setAddingStaff(true);
    try {
      const res = await fetch("/api/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: staffName.trim(),
          email: staffEmail.trim(),
          phone: staffPhone.trim(),
          password: staffPassword,
          role: staffRole,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not add staff member");
        return;
      }
      toast.success(`${staffRole === "ADMIN" ? "Admin" : "Teacher"} added`);
      setStaffDialogOpen(false);
      setStaffName("");
      setStaffEmail("");
      setStaffPhone("");
      setStaffPassword("");
      setStaffRole("TEACHER");
      void fetchStaff();
      router.refresh();
    } finally {
      setAddingStaff(false);
    }
  }

  async function handleUpdateStaff(
    member: StaffMemberRow,
    patch: { status?: "ACTIVE" | "INACTIVE"; role?: "TEACHER" | "ADMIN" }
  ) {
    setUpdatingStaffId(member._id);
    try {
      const res = await fetch(`/api/staff/${member._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not update staff account");
        return;
      }
      toast.success("Staff account updated");
      void fetchStaff();
      router.refresh();
    } finally {
      setUpdatingStaffId(null);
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
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-4 space-y-1.5">
              <p className="text-[10px] md:text-xs text-muted-foreground flex items-center gap-1 truncate">
                <Users className="h-3 w-3 md:h-3.5 md:w-3.5 text-primary shrink-0" />
                Students
              </p>
              <p className="text-sm md:text-lg font-bold">
                {organization.usage.studentCount}
                <span className="text-[10px] md:text-xs font-normal text-muted-foreground">
                  /{organization.settings.maxStudents}
                </span>
              </p>
              <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        (organization.usage.studentCount /
                          Math.max(1, organization.settings.maxStudents)) *
                          100
                      )
                    )}%`,
                  }}
                />
              </div>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-4 space-y-1.5">
              <p className="text-[10px] md:text-xs text-muted-foreground truncate">Staff</p>
              <p className="text-sm md:text-lg font-bold">
                {organization.usage.teacherCount}
                <span className="text-[10px] md:text-xs font-normal text-muted-foreground">
                  /{organization.settings.maxTeachers}
                </span>
              </p>
              <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        (organization.usage.teacherCount /
                          Math.max(1, organization.settings.maxTeachers)) *
                          100
                      )
                    )}%`,
                  }}
                />
              </div>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-4 space-y-1.5">
              <p className="text-[10px] md:text-xs text-muted-foreground truncate">Classes</p>
              <p className="text-sm md:text-lg font-bold">{organization.usage.classCount}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground">Active cohorts</p>
            </div>
          </div>

          {canEditOrg ? (
            <form onSubmit={handleSaveOrg} className="space-y-3 md:space-y-5">
              <div className="grid gap-2.5 md:gap-4 md:grid-cols-3">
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
                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="org-edit-domain" className="text-xs md:text-sm flex items-center gap-1">
                    <Globe className="h-3.5 w-3.5 text-primary" />
                    Custom Domain (optional)
                  </Label>
                  <Input
                    id="org-edit-domain"
                    value={customDomain}
                    onChange={(e) => setCustomDomain(e.target.value)}
                    placeholder="learn.institute.org"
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

              <div className="grid gap-3 md:gap-4 md:grid-cols-2">
                <FileUploadField
                  label="Organization Logo (optional)"
                  category="thumbnails"
                  accept="image/jpeg,image/png,image/webp"
                  value={logoFile}
                  onUploaded={setLogoFile}
                />
                <FileUploadField
                  label="Favicon / Icon (optional)"
                  category="thumbnails"
                  accept="image/jpeg,image/png,image/webp"
                  value={faviconFile}
                  onUploaded={setFaviconFile}
                />
              </div>

              {isSuperAdmin ? (
                <div className="grid grid-cols-2 gap-2.5 md:gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="org-max-stu" className="text-xs md:text-sm">
                      Max Students Quota
                    </Label>
                    <Input
                      id="org-max-stu"
                      type="number"
                      min={1}
                      max={100000}
                      value={maxStudents}
                      onChange={(e) => setMaxStudents(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="org-max-staff" className="text-xs md:text-sm">
                      Max Staff Quota
                    </Label>
                    <Input
                      id="org-max-staff"
                      type="number"
                      min={1}
                      max={10000}
                      value={maxTeachers}
                      onChange={(e) => setMaxTeachers(e.target.value)}
                    />
                  </div>
                </div>
              ) : null}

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

              <div className="space-y-3 rounded-xl md:rounded-2xl border border-border p-3 md:p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs md:text-sm font-medium flex items-center gap-1.5">
                      <Award className="h-4 w-4 text-amber-500 shrink-0" />
                      Student Toppers &amp; Testimonials ({testimonials.length}/12)
                    </p>
                    <p className="text-[11px] md:text-xs text-muted-foreground">
                      Highlight verified toppers or student reviews on your public portal (/org/{organization.slug}). Leave empty to display default showcase highlights.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={testimonials.length >= 12}
                    onClick={() =>
                      setTestimonials((prev) => [
                        ...prev,
                        {
                          name: "",
                          subtitle: "",
                          achievement: "",
                          quote: "",
                          rating: 5,
                        },
                      ])
                    }
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Topper / Review
                  </Button>
                </div>

                {testimonials.length > 0 ? (
                  <div className="space-y-3">
                    {testimonials.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border bg-muted/20 p-3 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-muted-foreground">
                            Entry #{idx + 1}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setTestimonials((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="h-8 px-2 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5 mr-1" />
                            Remove
                          </Button>
                        </div>

                        <div className="grid gap-2 md:grid-cols-4">
                          <Input
                            placeholder="Student Name (e.g. Aarav Mehta)"
                            value={item.name}
                            onChange={(e) =>
                              setTestimonials((prev) =>
                                prev.map((row, i) =>
                                  i === idx ? { ...row, name: e.target.value } : row
                                )
                              )
                            }
                            required
                            minLength={2}
                          />
                          <Input
                            placeholder="Class / Exam (e.g. Class 10 CBSE)"
                            value={item.subtitle}
                            onChange={(e) =>
                              setTestimonials((prev) =>
                                prev.map((row, i) =>
                                  i === idx
                                    ? { ...row, subtitle: e.target.value }
                                    : row
                                )
                              )
                            }
                            required
                            minLength={2}
                          />
                          <Input
                            placeholder="Score Badge (e.g. 98.4% Aggregate)"
                            value={item.achievement}
                            onChange={(e) =>
                              setTestimonials((prev) =>
                                prev.map((row, i) =>
                                  i === idx
                                    ? { ...row, achievement: e.target.value }
                                    : row
                                )
                              )
                            }
                          />
                          <select
                            aria-label={`Star rating for entry ${idx + 1}`}
                            value={item.rating}
                            onChange={(e) =>
                              setTestimonials((prev) =>
                                prev.map((row, i) =>
                                  i === idx
                                    ? { ...row, rating: Number(e.target.value) }
                                    : row
                                )
                              )
                            }
                            className="flex h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm"
                          >
                            <option value={5}>5 Stars</option>
                            <option value={4}>4 Stars</option>
                            <option value={3}>3 Stars</option>
                          </select>
                        </div>

                        <Textarea
                          placeholder="Student or parent feedback quote (min 10 characters)..."
                          rows={2}
                          value={item.quote}
                          onChange={(e) =>
                            setTestimonials((prev) =>
                              prev.map((row, i) =>
                                i === idx ? { ...row, quote: e.target.value } : row
                              )
                            )
                          }
                          required
                          minLength={10}
                          maxLength={600}
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="space-y-3 rounded-xl md:rounded-2xl border border-border p-3 md:p-4">
                <div>
                  <p className="text-xs md:text-sm font-medium">
                    Verified Institute Trust &amp; External Review Embed (optional)
                  </p>
                  <p className="text-[11px] md:text-xs text-muted-foreground">
                    Display real Google Reviews / Justdial / verified institute rating &amp; accreditation badges on your public portal. Leave blank if unused.
                  </p>
                </div>
                <div className="grid gap-2.5 md:grid-cols-3">
                  <Input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    placeholder="Rating (e.g. 4.8)"
                    value={ratingValue}
                    onChange={(e) => setRatingValue(e.target.value)}
                  />
                  <Input
                    type="number"
                    min="0"
                    placeholder="Verified Review Count (e.g. 140)"
                    value={reviewCount}
                    onChange={(e) => setReviewCount(e.target.value)}
                  />
                  <Input
                    placeholder="Source (e.g. Google Reviews)"
                    value={ratingSource}
                    onChange={(e) => setRatingSource(e.target.value)}
                  />
                </div>
                <div className="grid gap-2.5 md:grid-cols-3">
                  <Input
                    type="url"
                    placeholder="Verification Link (https://...)"
                    value={reviewUrl}
                    onChange={(e) => setReviewUrl(e.target.value)}
                  />
                  <Input
                    placeholder="Verified Badge (e.g. ISO 9001 Certified)"
                    value={verifiedBadgeLabel}
                    onChange={(e) => setVerifiedBadgeLabel(e.target.value)}
                  />
                  <Input
                    placeholder="Board / Trust Label (e.g. CBSE Affiliated #1234)"
                    value={accreditationText}
                    onChange={(e) => setAccreditationText(e.target.value)}
                  />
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

      {canEditOrg ? (
        <Card>
          <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Staff &amp; Teachers Roster
              </CardTitle>
              <CardDescription className="line-clamp-1 md:line-clamp-none">
                Manage instructors and administrators for @{organization.slug} ({staff.length}/
                {organization.settings.maxTeachers} seats used).
              </CardDescription>
            </div>
            <Button
              type="button"
              size="sm"
              className="max-md:w-full"
              disabled={staff.length >= organization.settings.maxTeachers}
              onClick={() => setStaffDialogOpen(true)}
            >
              <UserPlus className="h-4 w-4 mr-1.5" />
              Add Staff Member
            </Button>
          </CardHeader>
          <CardContent>
            {loadingStaff ? (
              <p className="text-xs md:text-sm text-muted-foreground py-3">
                Loading staff roster...
              </p>
            ) : staff.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-3">
                No teachers or admins found in this workspace yet.
              </p>
            ) : (
              <div className="space-y-2 md:space-y-2.5">
                {staff.map((member) => {
                  const isSelf = Boolean(currentUserId && member._id === currentUserId);
                  return (
                    <div
                      key={member._id}
                      className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between rounded-xl border border-border p-2.5 md:p-3.5"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="font-semibold text-sm truncate">
                            {member.name}
                          </p>
                          <Badge variant={member.role === "ADMIN" ? "default" : "outline"}>
                            {member.role}
                          </Badge>
                          <Badge
                            variant={
                              member.status === "ACTIVE" ? "success" : "secondary"
                            }
                          >
                            {member.status}
                          </Badge>
                          {isSelf ? (
                            <Badge variant="secondary">You</Badge>
                          ) : null}
                        </div>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                          {member.email}
                          {member.phone ? ` · ${member.phone}` : ""} · Added{" "}
                          {format(new Date(member.createdAt), "MMM d, yyyy")}
                        </p>
                      </div>

                      {!isSelf ? (
                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={member.role}
                            disabled={updatingStaffId === member._id}
                            onChange={(e) =>
                              void handleUpdateStaff(member, {
                                role: e.target.value as "TEACHER" | "ADMIN",
                              })
                            }
                            aria-label={`Role for ${member.name}`}
                            className="h-8 rounded-lg border border-input bg-background px-2 text-xs font-medium"
                          >
                            <option value="TEACHER">Teacher</option>
                            <option value="ADMIN">Admin</option>
                          </select>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="h-8 px-2.5 text-xs"
                            disabled={updatingStaffId === member._id}
                            onClick={() =>
                              void handleUpdateStaff(member, {
                                status:
                                  member.status === "ACTIVE"
                                    ? "INACTIVE"
                                    : "ACTIVE",
                              })
                            }
                          >
                            {member.status === "ACTIVE" ? (
                              <>
                                <UserX className="h-3.5 w-3.5 mr-1 text-amber-600" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <UserCheck className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                                Activate
                              </>
                            )}
                          </Button>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      ) : null}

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

      <Dialog open={staffDialogOpen} onOpenChange={setStaffDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Staff Member</DialogTitle>
            <DialogDescription>
              Create a new Teacher or Organization Admin account inside @{organization.slug}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddStaff} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1">
              <Label htmlFor="staff-name">Full Name</Label>
              <Input
                id="staff-name"
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                placeholder="e.g. Prof. Ananya Sharma"
                required
                minLength={2}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <Label htmlFor="staff-email">Email</Label>
                <Input
                  id="staff-email"
                  type="email"
                  value={staffEmail}
                  onChange={(e) => setStaffEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="staff-phone">Phone (optional)</Label>
                <Input
                  id="staff-phone"
                  value={staffPhone}
                  onChange={(e) => setStaffPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <Label htmlFor="staff-role">Role</Label>
                <select
                  id="staff-role"
                  value={staffRole}
                  onChange={(e) =>
                    setStaffRole(e.target.value as "TEACHER" | "ADMIN")
                  }
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="TEACHER">Teacher</option>
                  <option value="ADMIN">Org Admin</option>
                </select>
              </div>
              <div className="space-y-1">
                <Label htmlFor="staff-pass">Initial Password</Label>
                <Input
                  id="staff-pass"
                  type="password"
                  minLength={6}
                  value={staffPassword}
                  onChange={(e) => setStaffPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <DialogFooter className="max-md:flex-row max-md:justify-end max-md:gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStaffDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={addingStaff}>
                {addingStaff ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Add Staff
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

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
