"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, GraduationCap, Loader2, LogIn, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

interface OrgOption {
  _id: string;
  name: string;
  slug: string;
}

export function LoginForm({
  callbackUrl = "",
  organizations = [],
  initialOrgSlug = "",
}: {
  callbackUrl?: string;
  organizations?: OrgOption[];
  initialOrgSlug?: string;
}) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      organizationSlug: initialOrgSlug,
    },
  });

  const currentOrgSlug =
    useWatch({ control, name: "organizationSlug" }) || "";

  function fillDemo(email: string, password: string, orgSlug: string) {
    setValue("email", email, { shouldValidate: true });
    setValue("password", password, { shouldValidate: true });
    setValue("organizationSlug", orgSlug, { shouldValidate: true });
    setServerError(null);
  }

  async function onSubmit(values: LoginInput) {
    setServerError(null);
    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      organizationSlug: values.organizationSlug || "",
      redirect: false,
    });

    if (!result || result.error) {
      setServerError(
        "Invalid credentials, wrong organization code, or inactive account/organization."
      );
      return;
    }

    toast.success("Signed in successfully");

    if (callbackUrl && callbackUrl.startsWith("/")) {
      router.push(callbackUrl);
      router.refresh();
      return;
    }

    try {
      const res = await fetch("/api/auth/session");
      const session = await res.json();
      const role = session?.user?.role;
      const target =
        role === "SUPER_ADMIN" || role === "ADMIN" || role === "TEACHER"
          ? "/teacher/dashboard"
          : "/student/dashboard";
      router.push(target);
      router.refresh();
    } catch {
      router.push("/student/dashboard");
      router.refresh();
    }
  }

  return (
    <div className="w-full max-w-md space-y-4">
      <Card className="shadow-lg border-border/80">
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GraduationCap className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl">Sign in to EduPulse</CardTitle>
          <CardDescription>
            Access your Organization&apos;s Student or Teacher portal
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent className="space-y-4">
            {serverError ? (
              <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {serverError}
              </div>
            ) : null}

            <div className="space-y-2">
              <Label htmlFor="organizationSlug" className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-primary" />
                Organization Workspace
              </Label>
              {organizations.length > 0 ? (
                <select
                  id="organizationSlug"
                  value={currentOrgSlug}
                  onChange={(e) =>
                    setValue("organizationSlug", e.target.value, {
                      shouldValidate: true,
                    })
                  }
                  className="flex h-11 sm:h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Auto-detect (by email / Super Admin)</option>
                  {organizations.map((org) => (
                    <option key={org._id} value={org.slug}>
                      {org.name} (@{org.slug})
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  id="organizationSlug"
                  placeholder="e.g. apex-academy (optional)"
                  {...register("organizationSlug")}
                />
              )}
              {errors.organizationSlug ? (
                <p className="text-xs text-destructive">
                  {errors.organizationSlug.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                {...register("email")}
              />
              {errors.email ? (
                <p className="text-xs text-destructive">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                {...register("password")}
              />
              {errors.password ? (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              ) : null}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button
              type="submit"
              className="w-full min-h-11 sm:min-h-0"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              New student or organization?{" "}
              <Link
                href={
                  currentOrgSlug
                    ? `/register?org=${encodeURIComponent(currentOrgSlug)}`
                    : "/register"
                }
                className="font-medium text-primary hover:underline"
              >
                Register or create workspace
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>

      <Card className="bg-muted/40 border-dashed">
        <CardContent className="p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Seeded Demo Accounts (click to pre-fill)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-11 sm:min-h-10 w-full flex-col items-start justify-center gap-0.5 px-3 py-2 text-left"
              onClick={() =>
                fillDemo("teacher@edupulse.local", "Teacher@123", "apex-academy")
              }
            >
              <span className="text-xs font-semibold">Apex Teacher</span>
              <span className="w-full truncate text-[11px] font-normal text-muted-foreground">
                apex-academy · teacher@edupulse.local
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-11 sm:min-h-10 w-full flex-col items-start justify-center gap-0.5 px-3 py-2 text-left"
              onClick={() =>
                fillDemo("student@edupulse.local", "Student@123", "apex-academy")
              }
            >
              <span className="text-xs font-semibold">Apex Student</span>
              <span className="w-full truncate text-[11px] font-normal text-muted-foreground">
                apex-academy · student@edupulse.local
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-11 sm:min-h-10 w-full flex-col items-start justify-center gap-0.5 px-3 py-2 text-left"
              onClick={() =>
                fillDemo("student@summit.local", "Student@123", "summit-institute")
              }
            >
              <span className="text-xs font-semibold">Summit Student</span>
              <span className="w-full truncate text-[11px] font-normal text-muted-foreground">
                summit-institute · student@summit.local
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-11 sm:min-h-10 w-full flex-col items-start justify-center gap-0.5 px-3 py-2 text-left"
              onClick={() =>
                fillDemo("superadmin@edupulse.local", "SuperAdmin@123", "")
              }
            >
              <span className="text-xs font-semibold">Super Admin</span>
              <span className="w-full truncate text-[11px] font-normal text-muted-foreground">
                All orgs · superadmin@edupulse.local
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
