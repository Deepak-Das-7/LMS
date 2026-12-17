"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, GraduationCap, KeyRound, Loader2, Mail, Phone, User, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrustBadgesStrip } from "@/components/public/trust-badges-strip";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { createOrgSchema, type CreateOrgInput } from "@/lib/validations/organization";
import { useUiLocale } from "@/components/common/locale-provider";

interface OrgOption {
  _id: string;
  name: string;
  slug: string;
  allowSelfRegistration: boolean;
}

interface ClassOption {
  _id: string;
  name: string;
}

export function RegisterForm({
  organizations,
  initialOrgSlug = "",
  initialClasses,
  initialClassId = "",
  initialTab = "student",
}: {
  organizations: OrgOption[];
  initialOrgSlug?: string;
  initialClasses: ClassOption[];
  initialClassId?: string;
  initialTab?: "student" | "org";
}) {
  const router = useRouter();
  const { tp } = useUiLocale();
  const [tab, setTab] = useState<"student" | "org">(initialTab);
  const [studentServerError, setStudentServerError] = useState<string | null>(null);
  const [orgServerError, setOrgServerError] = useState<string | null>(null);
  const [classesByOrg, setClassesByOrg] = useState<Record<string, ClassOption[]>>(
    () => (initialOrgSlug ? { [initialOrgSlug]: initialClasses } : {})
  );
  const [loadingClasses, setLoadingClasses] = useState(false);

  const studentForm = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      classId: initialClassId,
      organizationSlug: initialOrgSlug,
    },
  });

  const selectedOrgSlug =
    useWatch({
      control: studentForm.control,
      name: "organizationSlug",
    }) || "";

  const classes =
    selectedOrgSlug === initialOrgSlug
      ? initialClasses
      : classesByOrg[selectedOrgSlug] ?? [];

  async function loadClassesForOrg(slug: string) {
    if (!slug || slug === initialOrgSlug || classesByOrg[slug]) {
      return;
    }
    setLoadingClasses(true);
    try {
      const res = await fetch(
        `/api/classes?orgSlug=${encodeURIComponent(slug)}&limit=50`
      );
      const payload = await res.json();
      if (res.ok && payload.success && Array.isArray(payload.data)) {
        const list = payload.data.map((c: { _id: string; name: string }) => ({
          _id: c._id,
          name: c.name,
        }));
        setClassesByOrg((prev) => ({ ...prev, [slug]: list }));
      }
    } finally {
      setLoadingClasses(false);
    }
  }

  const orgForm = useForm<CreateOrgInput>({
    resolver: zodResolver(createOrgSchema),
    defaultValues: {
      name: "",
      slug: "",
      contactEmail: "",
      adminName: "",
      adminEmail: "",
      adminPassword: "",
      adminConfirmPassword: "",
    },
  });

  async function onSubmitStudent(values: RegisterInput) {
    setStudentServerError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const payload = await res.json();
    if (!res.ok || !payload.success) {
      setStudentServerError(payload.message || "Registration failed");
      return;
    }

    toast.success("Account created! Signing you in...");
    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      organizationSlug: payload.data?.organizationSlug || values.organizationSlug || "",
      redirect: false,
    });

    if (result && !result.error) {
      router.push("/student/dashboard");
      router.refresh();
    } else {
      router.push("/login");
    }
  }

  async function onSubmitOrg(values: CreateOrgInput) {
    setOrgServerError(null);
    const res = await fetch("/api/organizations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const payload = await res.json();
    if (!res.ok || !payload.success) {
      setOrgServerError(payload.message || "Could not create organization");
      return;
    }

    const createdSlug = payload.data?.organization?.slug || "";
    toast.success("Organization workspace created! Signing in...");

    const result = await signIn("credentials", {
      email: values.adminEmail,
      password: values.adminPassword,
      organizationSlug: createdSlug,
      redirect: false,
    });

    if (result && !result.error) {
      router.push("/teacher/dashboard");
      router.refresh();
    } else {
      router.push(
        createdSlug
          ? `/login?org=${encodeURIComponent(createdSlug)}`
          : "/login"
      );
    }
  }

  const selectedOrgMeta = organizations.find((o) => o.slug === selectedOrgSlug);

  return (
    <Card className="w-full max-w-md shadow-lg border-border/80">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-lg md:text-2xl flex items-center justify-center gap-2">
          <GraduationCap className="h-5 w-5 text-primary md:hidden" />
          <GraduationCap className="hidden md:inline-block h-5 w-5 text-violet-500" aria-hidden="true" />
          {tp("authRegTitle")}
        </CardTitle>
        <CardDescription className="line-clamp-1 md:line-clamp-none">
          {tp("authRegSubtitle")}
        </CardDescription>
      </CardHeader>

      <div className="px-3 md:px-6">
        <Tabs value={tab} onValueChange={(v) => setTab(v as "student" | "org")}>
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="student" className="gap-1.5">
              <UserPlus className="h-3.5 w-3.5" />
              {tp("authJoinStudentTab")}
            </TabsTrigger>
            <TabsTrigger value="org" className="gap-1.5">
              <Building2 className="h-3.5 w-3.5" />
              {tp("authNewOrgTab")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="student" className="mt-2.5 md:mt-4">
            <form
              onSubmit={studentForm.handleSubmit(onSubmitStudent)}
              noValidate
            >
              <CardContent className="space-y-2.5 md:space-y-4 px-0">
                {studentServerError ? (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-2.5 py-1.5 md:px-3 md:py-2 text-xs md:text-sm text-destructive">
                    {studentServerError}
                  </div>
                ) : null}

                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="organizationSlug" className="flex items-center gap-1.5 text-xs md:text-sm">
                    <Building2 className="h-3.5 w-3.5 text-primary" />
                    Organization
                  </Label>
                  {organizations.length > 0 ? (
                    <select
                      id="organizationSlug"
                      value={selectedOrgSlug}
                      onChange={(e) => {
                        const slug = e.target.value;
                        studentForm.setValue("organizationSlug", slug);
                        studentForm.setValue("classId", "");
                        void loadClassesForOrg(slug);
                      }}
                      className="flex h-10 w-full rounded-xl border border-input bg-background px-2.5 md:px-3 py-1.5 md:py-2 text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    >
                      <option value="">{tp("authSelectOrg")}</option>
                      {organizations.map((org) => (
                        <option key={org._id} value={org.slug}>
                          {org.name} (@{org.slug})
                          {!org.allowSelfRegistration ? " — Invite only" : ""}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      id="organizationSlug"
                      placeholder="e.g. apex-academy"
                      className="max-md:text-base"
                      {...studentForm.register("organizationSlug")}
                    />
                  )}
                  {selectedOrgMeta && !selectedOrgMeta.allowSelfRegistration ? (
                    <p className="text-xs text-amber-600">
                      Self-registration is currently disabled for this organization.
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-1.5 text-xs md:text-sm">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    {tp("profileFullName")}
                  </Label>
                  <Input
                    id="name"
                    placeholder="Aarav Sharma"
                    autoComplete="name"
                    className="max-md:text-base"
                    {...studentForm.register("name")}
                  />
                  {studentForm.formState.errors.name ? (
                    <p className="text-xs text-destructive">
                      {studentForm.formState.errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1 md:space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-1.5 text-xs md:text-sm">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                    {tp("authEmailAddress")}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="aarav@example.com"
                    autoComplete="email"
                    className="max-md:text-base"
                    {...studentForm.register("email")}
                  />
                  {studentForm.formState.errors.email ? (
                    <p className="text-xs text-destructive">
                      {studentForm.formState.errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div className="grid gap-2.5 md:gap-4 md:grid-cols-2">
                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-1.5 text-xs md:text-sm">
                      <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                      Phone (optional)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="max-md:text-base"
                      {...studentForm.register("phone")}
                    />
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="classId" className="flex items-center gap-1.5 text-xs md:text-sm">
                      <GraduationCap className="h-3.5 w-3.5 text-muted-foreground" />
                      Class {loadingClasses ? "(...)" : "(optional)"}
                    </Label>
                    <select
                      id="classId"
                      className="flex h-10 w-full rounded-xl border border-input bg-background px-2.5 md:px-3 py-1.5 md:py-2 text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      {...studentForm.register("classId")}
                    >
                      <option value="">Select class</option>
                      {classes.map((cls) => (
                        <option key={cls._id} value={cls._id}>
                          {cls.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 md:gap-4">
                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="password" className="flex items-center gap-1 text-xs md:text-sm">
                      <KeyRound className="h-3 w-3 text-muted-foreground" />
                      Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Min. 6 chars"
                      autoComplete="new-password"
                      className="max-md:text-base"
                      {...studentForm.register("password")}
                    />
                    {studentForm.formState.errors.password ? (
                      <p className="text-xs text-destructive">
                        {studentForm.formState.errors.password.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="confirmPassword" className="text-xs md:text-sm">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Repeat"
                      autoComplete="new-password"
                      className="max-md:text-base"
                      {...studentForm.register("confirmPassword")}
                    />
                    {studentForm.formState.errors.confirmPassword ? (
                      <p className="text-xs text-destructive">
                        {studentForm.formState.errors.confirmPassword.message}
                      </p>
                    ) : null}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-2 md:gap-3 px-0 pt-2">
                <Button
                  type="submit"
                  className="w-full min-h-11 md:min-h-0"
                  disabled={studentForm.formState.isSubmitting}
                >
                  {studentForm.formState.isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <UserPlus className="h-4 w-4" />
                  )}
                  {studentForm.formState.isSubmitting
                    ? "Creating account..."
                    : "Create Student Account"}
                </Button>
                <p className="text-center text-[11px] text-muted-foreground">
                  By registering, you agree to our{" "}
                  <Link href="/terms" className="underline hover:text-foreground">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="underline hover:text-foreground">
                    Privacy Policy
                  </Link>
                  .
                </p>
                <p className="text-center text-xs md:text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link
                    href={
                      selectedOrgSlug
                        ? `/login?org=${encodeURIComponent(selectedOrgSlug)}`
                        : "/login"
                    }
                    className="font-medium text-primary hover:underline"
                  >
                    Sign in
                  </Link>
                </p>
              </CardFooter>
            </form>
          </TabsContent>

          <TabsContent value="org" className="mt-2.5 md:mt-4">
            <form onSubmit={orgForm.handleSubmit(onSubmitOrg)} noValidate>
              <CardContent className="space-y-2.5 md:space-y-4 px-0">
                {orgServerError ? (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-2.5 py-1.5 md:px-3 md:py-2 text-xs md:text-sm text-destructive">
                    {orgServerError}
                  </div>
                ) : null}

                <div className="grid gap-2.5 md:gap-4 md:grid-cols-2">
                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="org-name" className="text-xs md:text-sm">Organization Name</Label>
                    <Input
                      id="org-name"
                      placeholder="Horizon Science Academy"
                      className="max-md:text-base"
                      {...orgForm.register("name")}
                    />
                    {orgForm.formState.errors.name ? (
                      <p className="text-xs text-destructive">
                        {orgForm.formState.errors.name.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="org-slug" className="text-xs md:text-sm">Org Code (optional)</Label>
                    <Input
                      id="org-slug"
                      placeholder="horizon-academy"
                      className="max-md:text-base"
                      {...orgForm.register("slug")}
                    />
                    {orgForm.formState.errors.slug ? (
                      <p className="text-xs text-destructive">
                        {orgForm.formState.errors.slug.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-2.5 md:gap-4 md:grid-cols-2">
                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="admin-name" className="text-xs md:text-sm">Administrator Name</Label>
                    <Input
                      id="admin-name"
                      placeholder="Dr. Meera Nair"
                      className="max-md:text-base"
                      {...orgForm.register("adminName")}
                    />
                    {orgForm.formState.errors.adminName ? (
                      <p className="text-xs text-destructive">
                        {orgForm.formState.errors.adminName.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="admin-email" className="text-xs md:text-sm">Administrator Email</Label>
                    <Input
                      id="admin-email"
                      type="email"
                      placeholder="admin@horizon.edu"
                      className="max-md:text-base"
                      {...orgForm.register("adminEmail")}
                    />
                    {orgForm.formState.errors.adminEmail ? (
                      <p className="text-xs text-destructive">
                        {orgForm.formState.errors.adminEmail.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 md:gap-4">
                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="admin-pass" className="text-xs md:text-sm">Password</Label>
                    <Input
                      id="admin-pass"
                      type="password"
                      placeholder="Min. 6 chars"
                      className="max-md:text-base"
                      {...orgForm.register("adminPassword")}
                    />
                    {orgForm.formState.errors.adminPassword ? (
                      <p className="text-xs text-destructive">
                        {orgForm.formState.errors.adminPassword.message}
                      </p>
                    ) : null}
                  </div>
                  <div className="space-y-1 md:space-y-2">
                    <Label htmlFor="admin-pass2" className="text-xs md:text-sm">Confirm</Label>
                    <Input
                      id="admin-pass2"
                      type="password"
                      placeholder="Repeat"
                      className="max-md:text-base"
                      {...orgForm.register("adminConfirmPassword")}
                    />
                    {orgForm.formState.errors.adminConfirmPassword ? (
                      <p className="text-xs text-destructive">
                        {orgForm.formState.errors.adminConfirmPassword.message}
                      </p>
                    ) : null}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-2 md:gap-3 px-0 pt-2">
                <Button
                  type="submit"
                  className="w-full min-h-11 md:min-h-0"
                  disabled={orgForm.formState.isSubmitting}
                >
                  {orgForm.formState.isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Building2 className="h-4 w-4" />
                  )}
                  {orgForm.formState.isSubmitting
                    ? "Provisioning workspace..."
                    : "Create Organization Workspace"}
                </Button>
                <p className="text-center text-[11px] text-muted-foreground">
                  By creating a workspace, you agree to our{" "}
                  <Link href="/terms" className="underline hover:text-foreground">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="underline hover:text-foreground">
                    Privacy Policy
                  </Link>
                  .
                </p>
                <TrustBadgesStrip compact className="justify-center pt-1" />
              </CardFooter>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  );
}
