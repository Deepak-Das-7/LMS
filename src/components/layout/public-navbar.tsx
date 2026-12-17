"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BookOpen,
  Building2,
  GraduationCap,
  Home,
  Info,
  LayoutDashboard,
  LogIn,
  Mail,
  Menu,
  Newspaper,
  UserPlus,
  X,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { LocaleToggle, useUiLocale } from "@/components/common/locale-provider";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { triggerNavigationLoader } from "@/components/common/navigation-progress";
import { siteConfig } from "@/config/site";
import { ORG_SLUG_COOKIE, ROLES, STAFF_ROLES } from "@/constants/roles";
import { cn } from "@/lib/utils/cn";

interface PublicOrgDirectoryItem {
  _id: string;
  name: string;
  slug: string;
  logo?: string;
  primaryColor?: string;
}

export function PublicNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const { t, tp } = useUiLocale();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t.home, icon: Home, iconClass: "text-blue-500" },
    { href: "/courses", label: t.courses, icon: BookOpen, iconClass: "text-emerald-500" },
    { href: "/blog", label: t.blog, icon: Newspaper, iconClass: "text-violet-500" },
    { href: "/about", label: t.about, icon: Info, iconClass: "text-sky-500" },
    { href: "/contact", label: t.contact, icon: Mail, iconClass: "text-amber-500" },
  ];
  const [orgs, setOrgs] = useState<PublicOrgDirectoryItem[]>([]);
  const [selectedSlug, setSelectedSlug] = useState("");
  const [switching, setSwitching] = useState(false);

  const canSwitchOrg = !session?.user || session.user.role === ROLES.SUPER_ADMIN;

  useEffect(() => {
    let active = true;
    const pathMatch = pathname.match(/^\/org\/([^/]+)/);
    const cookieMatch = document.cookie
      .split(";")
      .map((p) => p.trim())
      .find((p) => p.startsWith(`${ORG_SLUG_COOKIE}=`));
    const cookieSlug = cookieMatch
      ? decodeURIComponent(cookieMatch.slice(ORG_SLUG_COOKIE.length + 1))
      : "";

    async function loadOrgs() {
      try {
        const res = await fetch("/api/organizations");
        const payload = await res.json();
        if (!active || !res.ok || !payload.success || !Array.isArray(payload.data)) {
          return;
        }
        setOrgs(payload.data);
        const preferred =
          pathMatch?.[1] || cookieSlug || payload.data[0]?.slug || "";
        setSelectedSlug(preferred);
      } catch {
        // Ignore directory fetch error on public shell
      }
    }
    void loadOrgs();
    return () => {
      active = false;
    };
  }, [pathname]);

  async function handlePublicOrgChange(slug: string) {
    if (!slug || !canSwitchOrg) return;
    setSwitching(true);
    setSelectedSlug(slug);
    try {
      const res = await fetch("/api/organizations/switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organizationSlug: slug }),
      });
      if (res.ok) {
        if (pathname.startsWith("/org/")) {
          triggerNavigationLoader();
          router.push(`/org/${encodeURIComponent(slug)}`);
        }
        router.refresh();
      }
    } finally {
      setSwitching(false);
    }
  }

  const activeOrg = orgs.find((o) => o.slug === selectedSlug) || orgs[0];
  const dashboardHref =
    session?.user?.role && STAFF_ROLES.includes(session.user.role)
      ? "/teacher/dashboard"
      : "/student/dashboard";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/85 backdrop-blur-md">
      <div className="mx-auto flex h-12 md:h-16 max-w-7xl items-center justify-between gap-2 px-3 md:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link href="/" className="flex items-center gap-2 md:gap-2.5 font-bold text-base md:text-lg min-w-0">
            {activeOrg?.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activeOrg.logo}
                alt={activeOrg.name}
                className="h-8 w-8 md:h-9 md:w-9 rounded-lg object-cover border border-border shrink-0"
              />
            ) : (
              <span
                className="flex h-8 w-8 md:h-9 md:w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
                style={
                  activeOrg?.primaryColor
                    ? { backgroundColor: activeOrg.primaryColor }
                    : undefined
                }
              >
                <GraduationCap className="h-4 w-4 md:h-5 md:w-5" />
              </span>
            )}
            <span className="truncate">{siteConfig.name}</span>
          </Link>

          {canSwitchOrg && orgs.length > 1 ? (
            <div className="hidden lg:flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2 py-1">
              <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
              <select
                aria-label="Select organization portal"
                disabled={switching}
                value={selectedSlug}
                onChange={(e) => void handlePublicOrgChange(e.target.value)}
                className="bg-transparent text-xs font-medium focus:outline-none max-w-[160px] truncate cursor-pointer"
              >
                {orgs.map((org) => (
                  <option key={org._id} value={org.slug}>
                    {org.name}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>

        <nav className="hidden md:flex items-center gap-5 lg:gap-6">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5 shrink-0", item.iconClass)} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <LocaleToggle />
          <ThemeToggle />
          {session?.user ? (
            <Button asChild>
              <Link href={dashboardHref}>
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                {t.dashboard}
              </Link>
            </Button>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href={selectedSlug ? `/login?org=${encodeURIComponent(selectedSlug)}` : "/login"}>
                  <LogIn className="h-4 w-4 text-sky-500" aria-hidden="true" />
                  {t.login}
                </Link>
              </Button>
              <Button asChild>
                <Link href={selectedSlug ? `/register?org=${encodeURIComponent(selectedSlug)}` : "/register"}>
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  {t.register}
                </Link>
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden shrink-0">
          <LocaleToggle />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-card px-3 py-2.5 md:hidden space-y-2">
          {canSwitchOrg && orgs.length > 1 ? (
            <div className="space-y-1 pb-1.5 border-b border-border">
              <label className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <Building2 className="h-3.5 w-3.5 text-primary" />
                {tp("pubActiveOrg")}
              </label>
              <select
                disabled={switching}
                value={selectedSlug}
                onChange={(e) => {
                  setOpen(false);
                  void handlePublicOrgChange(e.target.value);
                }}
                className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-xs font-medium"
              >
                {orgs.map((org) => (
                  <option key={org._id} value={org.slug}>
                    {org.name} (@{org.slug})
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <nav className="grid grid-cols-2 gap-1.5">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg min-h-10 px-3 py-2 text-xs font-medium",
                    pathname === item.href
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-secondary"
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5 shrink-0", item.iconClass)} aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border">
            {session?.user ? (
              <Button asChild className="col-span-2" onClick={() => setOpen(false)}>
                <Link href={dashboardHref}>
                  <LayoutDashboard className="h-4 w-4" />
                  {t.dashboard}
                </Link>
              </Button>
            ) : (
              <>
                <Button variant="outline" asChild onClick={() => setOpen(false)}>
                  <Link href={selectedSlug ? `/login?org=${encodeURIComponent(selectedSlug)}` : "/login"}>
                    <LogIn className="h-4 w-4" />
                    {t.login}
                  </Link>
                </Button>
                <Button asChild onClick={() => setOpen(false)}>
                  <Link href={selectedSlug ? `/register?org=${encodeURIComponent(selectedSlug)}` : "/register"}>
                    <UserPlus className="h-4 w-4" />
                    {t.register}
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
