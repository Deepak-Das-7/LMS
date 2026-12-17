"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BookOpen,
  Building2,
  GraduationCap,
  KeyRound,
  Loader2,
  LogIn,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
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
import { useUiLocale } from "@/components/common/locale-provider";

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
  const { tp } = useUiLocale();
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
    <div className="w-full max-w-md space-y-2.5 md:space-y-4">
      <Card className="shadow-lg border-border/80">
        <CardHeader className="space-y-1 md:space-y-2 text-center">
          <div className="mx-auto flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GraduationCap className="h-5 w-5 md:h-6 md:w-6" />
          </div>
          <CardTitle className="text-lg md:text-2xl">
            <LogIn className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-blue-500" aria-hidden="true" />
            {tp("authSignInTitle")}
          </CardTitle>
          <CardDescription className="line-clamp-1 md:line-clamp-none">
            {tp("authSignInSubtitle")}
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent className="space-y-2.5 md:space-y-4">
            {serverError ? (
              <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-2.5 py-1.5 md:px-3 md:py-2 text-xs md:text-sm text-destructive">
                {serverError}
              </div>
            ) : null}

            <div className="space-y-1 md:space-y-2">
              <Label htmlFor="organizationSlug" className="flex items-center gap-1.5 text-xs md:text-sm">
                <Building2 className="h-3.5 w-3.5 text-primary" />
                {tp("authOrgWorkspace")}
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
                  className="flex h-10 w-full rounded-xl border border-input bg-background px-2.5 md:px-3 py-1.5 md:py-2 text-base md:text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">{tp("authOrgAutoDetect")}</option>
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
                  className="max-md:text-base"
                  {...register("organizationSlug")}
                />
              )}
              {errors.organizationSlug ? (
                <p className="text-xs text-destructive">
                  {errors.organizationSlug.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-1 md:space-y-2">
              <Label htmlFor="email" className="flex items-center gap-1.5 text-xs md:text-sm">
                <Mail className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                {tp("authEmailAddress")}
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                className="max-md:text-base"
                {...register("email")}
              />
              {errors.email ? (
                <p className="text-xs text-destructive">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-1 md:space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="password" className="flex items-center gap-1.5 text-xs md:text-sm">
                  <KeyRound className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  {tp("authPassword")}
                </Label>
                <Link
                  href="/forgot-password"
                  className="text-[11px] md:text-xs font-medium text-primary hover:underline"
                >
                  {tp("authForgotPassword")}
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                className="max-md:text-base"
                {...register("password")}
              />
              {errors.password ? (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              ) : null}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-2 md:gap-3">
            <Button
              type="submit"
              className="w-full min-h-11 md:min-h-0"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              {isSubmitting ? tp("authSigningIn") : tp("authSignInBtn")}
            </Button>
            <p className="text-center text-xs md:text-sm text-muted-foreground">
              {tp("authNewUserPrompt")}{" "}
              <Link
                href={
                  currentOrgSlug
                    ? `/register?org=${encodeURIComponent(currentOrgSlug)}`
                    : "/register"
                }
                className="font-medium text-primary hover:underline"
              >
                {tp("authRegisterLink")}
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>

      <Card className="bg-muted/40 border-dashed">
        <CardContent className="p-2.5 md:p-4 space-y-2 md:space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] md:text-xs font-semibold text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            {tp("authDemoTitle")}
          </div>
          <div className="grid grid-cols-2 gap-1.5 md:gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-10 w-full flex-col items-start justify-center gap-0.5 px-2.5 py-1.5 md:px-3 md:py-2 text-left"
              onClick={() =>
                fillDemo("teacher@edupulse.local", "Teacher@123", "apex-academy")
              }
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <GraduationCap className="h-3.5 w-3.5 text-indigo-500 shrink-0" aria-hidden="true" />
                Apex Teacher
              </span>
              <span className="w-full truncate text-[10px] md:text-[11px] font-normal text-muted-foreground">
                apex-academy · teacher@edupulse.local
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-10 w-full flex-col items-start justify-center gap-0.5 px-2.5 py-1.5 md:px-3 md:py-2 text-left"
              onClick={() =>
                fillDemo("student@edupulse.local", "Student@123", "apex-academy")
              }
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <BookOpen className="h-3.5 w-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                Apex Student
              </span>
              <span className="w-full truncate text-[10px] md:text-[11px] font-normal text-muted-foreground">
                apex-academy · student@edupulse.local
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-10 w-full flex-col items-start justify-center gap-0.5 px-2.5 py-1.5 md:px-3 md:py-2 text-left"
              onClick={() =>
                fillDemo("student@summit.local", "Student@123", "summit-institute")
              }
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                Summit Student
              </span>
              <span className="w-full truncate text-[10px] md:text-[11px] font-normal text-muted-foreground">
                summit-institute · student@summit.local
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-10 w-full flex-col items-start justify-center gap-0.5 px-2.5 py-1.5 md:px-3 md:py-2 text-left"
              onClick={() =>
                fillDemo("superadmin@edupulse.local", "SuperAdmin@123", "")
              }
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <ShieldCheck className="h-3.5 w-3.5 text-violet-500 shrink-0" aria-hidden="true" />
                Super Admin
              </span>
              <span className="w-full truncate text-[10px] md:text-[11px] font-normal text-muted-foreground">
                All orgs · superadmin@edupulse.local
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
