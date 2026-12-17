"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Bookmark,
  Bot,
  Brain,
  Building2,
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Library,
  Loader2,
  LogOut,
  Menu,
  Newspaper,
  PlayCircle,
  Radio,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  User,
  Users,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LocaleToggle, useUiLocale } from "@/components/common/locale-provider";
import { triggerNavigationLoader } from "@/components/common/navigation-progress";
import { LaptopStudyTools } from "@/components/layout/laptop-study-tools";
import { siteConfig, type NavItem } from "@/config/site";
import { cn } from "@/lib/utils/cn";
import type { SessionUser } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Activity,
  LayoutDashboard,
  Bell,
  Bookmark,
  Bot,
  Brain,
  CalendarDays,
  Sparkles,
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  FileText,
  PlayCircle,
  Library,
  HelpCircle,
  ClipboardCheck,
  Radio,
  BarChart3,
  Settings,
  Newspaper,
  TrendingUp,
  User,
  Wand2,
};

const iconToneMap: Record<string, string> = {
  LayoutDashboard: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  Bell: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Newspaper: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
  Users: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
  GraduationCap: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
  BookOpen: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  Layers: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  FileText: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  PlayCircle: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
  Library: "bg-teal-500/15 text-teal-600 dark:text-teal-400",
  Bookmark: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Bot: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400",
  Brain: "bg-pink-500/15 text-pink-600 dark:text-pink-400",
  CalendarDays: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
  Sparkles: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  HelpCircle: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
  ClipboardCheck: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  Radio: "bg-red-500/15 text-red-600 dark:text-red-400",
  BarChart3: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Activity: "bg-teal-500/15 text-teal-600 dark:text-teal-400",
  TrendingUp: "bg-green-500/15 text-green-600 dark:text-green-400",
  Wand2: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
  Settings: "bg-slate-500/15 text-slate-600 dark:text-slate-400",
  User: "bg-slate-500/15 text-slate-600 dark:text-slate-400",
};

function resolveRouteMeta(
  pathname: string,
  navItems: NavItem[],
  portalLabel: string
): { title: string; parentLabel?: string; parentHref?: string } {
  const navMatch = navItems.find(
    (item) =>
      pathname === item.href ||
      (item.href !== "/teacher/dashboard" &&
        item.href !== "/student/dashboard" &&
        pathname.startsWith(`${item.href}/`))
  );

  if (/^\/student\/classes\/[^/]+$/.test(pathname)) {
    return { title: "Class Subjects", parentLabel: "My Classes", parentHref: "/student/classes" };
  }
  if (/^\/student\/subjects\/[^/]+$/.test(pathname)) {
    return { title: "Subject Chapters", parentLabel: "My Subjects", parentHref: "/student/subjects" };
  }
  if (/^\/student\/chapters\/[^/]+$/.test(pathname)) {
    return { title: "Chapter Study Hub", parentLabel: "My Subjects", parentHref: "/student/subjects" };
  }
  if (/^\/student\/notes\/[^/]+$/.test(pathname)) {
    return { title: "Study Note Reader", parentLabel: "Notes", parentHref: "/student/notes" };
  }
  if (/^\/student\/tests\/[^/]+\/attempt$/.test(pathname)) {
    return { title: "Live Assessment", parentLabel: "Test Series", parentHref: "/student/tests" };
  }
  if (/^\/student\/tests\/[^/]+$/.test(pathname)) {
    return { title: "Test Overview", parentLabel: "Test Series", parentHref: "/student/tests" };
  }
  if (/^\/student\/results\/[^/]+$/.test(pathname)) {
    return { title: "Scorecard & Review", parentLabel: "My Results", parentHref: "/student/results" };
  }
  if (/^\/teacher\/students\/[^/]+$/.test(pathname)) {
    return { title: "Student Profile & Progress", parentLabel: "Students", parentHref: "/teacher/students" };
  }
  if (pathname === "/student/bookmarks") {
    return { title: "Saved Bookmarks", parentLabel: "Overview", parentHref: "/student/dashboard" };
  }
  if (pathname === "/student/practice") {
    return { title: "Practice Quiz Lab", parentLabel: "Overview", parentHref: "/student/dashboard" };
  }
  if (pathname === "/student/ai-tutor") {
    return { title: "AI Study Tutor", parentLabel: "Overview", parentHref: "/student/dashboard" };
  }
  if (pathname === "/student/flashcards") {
    return { title: "Spaced Repetition Deck", parentLabel: "Overview", parentHref: "/student/dashboard" };
  }
  if (pathname === "/student/study-planner") {
    return { title: "AI Study Planner", parentLabel: "Overview", parentHref: "/student/dashboard" };
  }
  if (pathname === "/student/live-quiz") {
    return { title: "Live Quiz Arena", parentLabel: "Test Series", parentHref: "/student/tests" };
  }
  if (pathname === "/teacher/live-quiz") {
    return { title: "Live Quiz Host", parentLabel: "Test Series", parentHref: "/teacher/tests" };
  }
  if (pathname === "/teacher/ai-studio") {
    return { title: "AI Content Studio", parentLabel: "Overview", parentHref: "/teacher/dashboard" };
  }
  if (pathname === "/teacher/ai-tutor") {
    return { title: "AI Teacher Assistant", parentLabel: "Overview", parentHref: "/teacher/dashboard" };
  }
  if (pathname === "/teacher/analytics") {
    return { title: "Analytics 2.0", parentLabel: "Results & Analytics", parentHref: "/teacher/results" };
  }

  return { title: navMatch?.title || portalLabel };
}

interface DashboardShellProps {
  user: SessionUser;
  navItems: NavItem[];
  portalLabel: string;
  unreadNotifications?: number;
  notificationsHref?: string;
  children: React.ReactNode;
}

function SidebarNav({
  navItems,
  pathname,
  onNavigate,
  className,
}: {
  navItems: NavItem[];
  pathname: string;
  onNavigate?: () => void;
  className?: string;
}) {
  const { tGroup, tNav } = useUiLocale();
  const groups: Array<{ name: string; items: NavItem[] }> = [];
  for (const item of navItems) {
    const groupName = item.group || "Menu";
    let group = groups.find((g) => g.name === groupName);
    if (!group) {
      group = { name: groupName, items: [] };
      groups.push(group);
    }
    group.items.push(item);
  }

  return (
    <nav
      className={cn(
        "flex-initial min-h-0 space-y-5 lg:space-y-3 max-md:space-y-3 overflow-y-auto overscroll-contain no-scrollbar px-3 max-md:px-2 py-4 lg:py-2.5 max-md:py-2.5",
        className
      )}
    >
      {groups.map((group) => (
        <div key={group.name} className="space-y-1 lg:space-y-0.5 max-md:space-y-0.5">
          <p className="px-3 max-md:px-2 text-[11px] max-md:text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80">
            {tGroup(group.name)}
          </p>
          {group.items.map((item) => {
            const Icon = iconMap[item.icon] || LayoutDashboard;
            const toneClass =
              iconToneMap[item.icon] || "bg-primary/12 text-primary";
            const active =
              pathname === item.href ||
              (item.href !== "/teacher/dashboard" &&
                item.href !== "/student/dashboard" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 lg:gap-2.5 max-md:gap-2.5 rounded-lg px-2.5 max-md:px-2.5 py-2 lg:py-1.5 max-md:min-h-10 max-md:py-1.5 text-sm max-md:text-[13px] font-medium transition-all",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors",
                    active ? "bg-white/15 text-primary-foreground" : toneClass
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate">{tNav(item.title)}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

export function DashboardShell({
  user,
  navItems,
  portalLabel,
  unreadNotifications = 0,
  notificationsHref,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { update } = useSession();
  const { tp, tNav, tGroup } = useUiLocale();
  const mainRef = useRef<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");
  const [searchType, setSearchType] = useState("ALL");
  const [searchBoard, setSearchBoard] = useState("");
  const [searchDifficulty, setSearchDifficulty] = useState("");
  const [searchResults, setSearchResults] = useState<
    Array<{
      id: string;
      type: string;
      title: string;
      subtitle: string;
      href: string;
      badge: string;
    }>
  >([]);
  const [searching, setSearching] = useState(false);
  const [selectedSearchIdx, setSelectedSearchIdx] = useState(0);
  const [orgOptions, setOrgOptions] = useState<
    Array<{ _id: string; name: string; slug: string }>
  >([]);
  const [switchingOrg, setSwitchingOrg] = useState(false);

  const isSuperAdmin = user.role === "SUPER_ADMIN";

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSelectedSearchIdx(0);
        setQuickOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!quickOpen) return;
    const trimmed = quickQuery.trim();
    if (trimmed.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const params = new URLSearchParams({
          q: trimmed,
          limit: "15",
          type: searchType,
        });
        if (searchBoard) params.set("board", searchBoard);
        if (searchDifficulty) params.set("difficulty", searchDifficulty);
        const res = await fetch(
          `/api/search?${params.toString()}`,
          { signal: controller.signal }
        );
        const payload = await res.json();
        if (res.ok && payload.success && Array.isArray(payload.data?.items)) {
          setSearchResults(payload.data.items);
          setSelectedSearchIdx(0);
        }
      } catch {
        // Ignore aborted requests
      } finally {
        setSearching(false);
      }
    }, 220);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [quickOpen, quickQuery, searchType, searchBoard, searchDifficulty]);

  useEffect(() => {
    if (!isSuperAdmin) return;
    let cancelled = false;
    async function loadOrgs() {
      const res = await fetch("/api/organizations");
      const payload = await res.json();
      if (!cancelled && res.ok && payload.success && Array.isArray(payload.data)) {
        setOrgOptions(payload.data);
      }
    }
    void loadOrgs();
    return () => {
      cancelled = true;
    };
  }, [isSuperAdmin]);

  async function handleOrgSwitch(orgSlug: string) {
    if (!orgSlug || orgSlug === user.organizationSlug) return;
    setSwitchingOrg(true);
    try {
      const res = await fetch("/api/organizations/switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organizationSlug: orgSlug }),
      });
      const payload = await res.json();
      if (res.ok && payload.success) {
        await update(payload.data);
        setMobileOpen(false);
        router.refresh();
      }
    } finally {
      setSwitchingOrg(false);
    }
  }

  const profileHref =
    user.role === "STUDENT" ? "/student/profile" : "/teacher/settings";

  const orgDisplayName = user.organizationName || siteConfig.shortName;
  const brandColor = user.organizationPrimaryColor || "#2563eb";
  const localizedPortalLabel = tNav(portalLabel);
  const routeMeta = resolveRouteMeta(pathname, navItems, portalLabel);

  const quickFilteredItems = navItems.filter((item) => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return true;
    const translatedTitle = tNav(item.title).toLowerCase();
    const translatedGroup = tGroup(item.group || "").toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      translatedTitle.includes(q) ||
      (item.group || "").toLowerCase().includes(q) ||
      translatedGroup.includes(q)
    );
  });

  const combinedPaletteItems: Array<{
    key: string;
    title: string;
    subtitle: string;
    href: string;
    badge: string;
    iconName?: string;
  }> = [
      ...quickFilteredItems.slice(0, 6).map((item) => ({
        key: `nav-${item.href}`,
        title: tNav(item.title),
        subtitle: item.group ? tGroup(item.group) : tp("portalModule"),
        href: item.href,
        badge: tp("badgePage"),
        iconName: item.icon,
      })),
      ...(quickQuery.trim().length >= 2
        ? searchResults.map((hit) => ({
          key: `hit-${hit.type}-${hit.id}`,
          title: hit.title,
          subtitle: hit.subtitle,
          href: hit.href,
          badge: hit.badge,
        }))
        : []),
    ];

  const clampedSearchIdx =
    combinedPaletteItems.length > 0
      ? Math.min(selectedSearchIdx, combinedPaletteItems.length - 1)
      : 0;

  return (
    <div className="flex min-h-screen lg:h-dvh lg:overflow-hidden print:h-auto print:overflow-visible bg-background">
      {/* Desktop Fixed Sidebar */}
      <aside className="print:hidden hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:h-dvh lg:overflow-hidden lg:w-60 xl:w-64 lg:flex-col lg:border-r lg:border-border lg:bg-card/80">
        <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-border px-5">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            {user.organizationLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.organizationLogo}
                alt={orgDisplayName}
                className="h-9 w-9 shrink-0 rounded-xl object-cover border border-border"
              />
            ) : (
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-primary-foreground shadow-sm"
                style={{
                  background: `linear-gradient(135deg, ${brandColor}, #1e40af)`,
                }}
              >
                <GraduationCap className="h-5 w-5" />
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight">
                {orgDisplayName}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {localizedPortalLabel}
                {user.organizationPlan ? ` · ${user.organizationPlan}` : ""}
              </p>
            </div>
          </Link>
        </div>

        {isSuperAdmin && orgOptions.length > 0 ? (
          <div className="shrink-0 border-b border-border px-3 py-2.5">
            <label className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              <Building2 className="h-3 w-3 text-primary" />
              {tp("activeWorkspace")}
            </label>
            <select
              value={user.organizationSlug}
              disabled={switchingOrg}
              onChange={(e) => void handleOrgSwitch(e.target.value)}
              className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-xs font-medium"
            >
              {orgOptions.map((o) => (
                <option key={o._id} value={o.slug}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <SidebarNav navItems={navItems} pathname={pathname} />

        <div className="shrink-0 border-t border-border p-3 space-y-2">
          <div className="flex items-center gap-2.5 rounded-lg bg-muted/50 px-2.5 py-2">
            <Avatar src={user.image} name={user.name} className="h-8 w-8" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{user.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">
                {user.email}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-muted-foreground hover:text-destructive"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogOut className="h-4 w-4" />
            {tp("signOut")}
          </Button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex flex-1 flex-col min-w-0 lg:pl-60 xl:pl-64 lg:h-dvh lg:min-h-0 lg:overflow-hidden print:pl-0 print:h-auto print:overflow-visible">
        <header className="print:hidden shrink-0 sticky top-0 z-30 flex h-12 md:h-16 items-center justify-between gap-2 border-b border-border bg-card/90 px-2.5 backdrop-blur-md md:px-6">
          <div className="flex items-center gap-1.5 md:gap-3 min-w-0">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden shrink-0 h-10 w-10"
                  aria-label={tp("openNavMenu")}
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[82vw] max-w-72 p-0">
                <div className="flex h-12 md:h-16 items-center gap-2.5 border-b border-border px-3 md:px-5 pr-12">
                  {user.organizationLogo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.organizationLogo}
                      alt={orgDisplayName}
                      className="h-8 w-8 shrink-0 rounded-lg object-cover border border-border"
                    />
                  ) : (
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-primary-foreground"
                      style={{ backgroundColor: brandColor }}
                    >
                      <GraduationCap className="h-4 w-4" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <SheetTitle className="truncate">{orgDisplayName}</SheetTitle>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {localizedPortalLabel}
                    </p>
                  </div>
                </div>
                {isSuperAdmin && orgOptions.length > 0 ? (
                  <div className="border-b border-border px-3 py-2.5">
                    <label className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      <Building2 className="h-3 w-3 text-primary" />
                      {tp("activeWorkspace")}
                    </label>
                    <select
                      value={user.organizationSlug}
                      disabled={switchingOrg}
                      onChange={(e) => void handleOrgSwitch(e.target.value)}
                      className="h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm font-medium"
                    >
                      {orgOptions.map((o) => (
                        <option key={o._id} value={o.slug}>
                          {o.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
                <SidebarNav
                  navItems={navItems}
                  pathname={pathname}
                  onNavigate={() => setMobileOpen(false)}
                  className="flex-1"
                />
                <div className="border-t border-border p-3 space-y-2">
                  <div className="flex items-center gap-2.5 rounded-lg bg-muted/50 px-2.5 py-2">
                    <Avatar src={user.image} name={user.name} className="h-8 w-8 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">{user.name}</p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full justify-start min-h-11 text-muted-foreground hover:text-destructive"
                    onClick={() => {
                      setMobileOpen(false);
                      void signOut({ callbackUrl: "/login" });
                    }}
                  >
                    <LogOut className="h-4 w-4" />
                    {tp("signOut")}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex items-center gap-1.5 md:gap-2 min-w-0">
              <Badge variant="outline" className="hidden sm:inline-flex shrink-0">
                {user.organizationName || localizedPortalLabel}
              </Badge>
              <span className="hidden md:inline text-muted-foreground">/</span>
              {routeMeta.parentHref && routeMeta.parentLabel ? (
                <>
                  <Link
                    href={routeMeta.parentHref}
                    className="hidden sm:inline-flex items-center gap-1 text-xs md:text-sm text-muted-foreground hover:text-foreground truncate max-w-[140px]"
                  >
                    {tNav(routeMeta.parentLabel)}
                  </Link>
                  <ChevronRight className="hidden sm:inline h-3.5 w-3.5 text-muted-foreground shrink-0" />
                </>
              ) : null}
              <span className="truncate text-[13px] md:text-sm font-semibold">
                {tNav(routeMeta.title)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <LaptopStudyTools role={user.role} />

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setQuickQuery("");
                setQuickOpen(true);
              }}
              aria-label={tp("globalSearchTitle")}
              className="max-md:h-9 max-md:w-9 max-md:p-0 max-md:border-0 max-md:bg-transparent md:h-9 md:gap-2 md:px-3 md:text-xs md:text-muted-foreground"
            >
              <Search className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span className="hidden md:inline">{tp("quickJumpPlaceholder")}</span>
              <kbd className="hidden lg:inline-flex items-center rounded border border-border bg-muted px-1.5 text-[10px] font-mono">
                ⌘K
              </kbd>
            </Button>

            {notificationsHref ? (
              <Button variant="ghost" size="icon" asChild className="relative">
                <Link href={notificationsHref} aria-label={tp("notificationsAria")}>
                  <Bell className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  {unreadNotifications > 0 ? (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                      {unreadNotifications > 9 ? "9+" : unreadNotifications}
                    </span>
                  ) : null}
                </Link>
              </Button>
            ) : null}

            <LocaleToggle className="inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-border bg-card px-2 md:px-2.5 text-[11px] md:text-xs font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer shrink-0" />

            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2.5 rounded-lg p-1.5 hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer">
                  <Avatar src={user.image} name={user.name} className="h-8 w-8" />
                  <div className="hidden text-left sm:block">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {user.role}
                    </p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <p className="text-sm font-medium text-foreground">{user.name}</p>
                  <p className="text-xs font-normal text-muted-foreground truncate">
                    {user.email}
                  </p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={profileHref}>
                    <User className="h-4 w-4" />
                    {tp("navProfileSettings")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/">
                    <GraduationCap className="h-4 w-4" />
                    {tp("publicWebsite")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  onClick={() => signOut({ callbackUrl: "/login" })}
                >
                  <LogOut className="h-4 w-4" />
                  {tp("signOut")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main
          ref={mainRef}
          id="dashboard-main-scroll"
          className="flex-1 min-w-0 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain subtle-scrollbar print:overflow-visible print:h-auto"
        >
          <div className="mx-auto w-full max-w-[1480px] p-2.5 md:p-6 xl:p-7">
            {children}
          </div>
        </main>
      </div>

      <Dialog
        open={quickOpen}
        onOpenChange={(open) => {
          setQuickOpen(open);
          if (!open) {
            setQuickQuery("");
            setSearchResults([]);
            setSelectedSearchIdx(0);
          }
        }}
      >
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <Search className="h-4 w-4 text-primary" />
                {tp("globalSearchTitle")}
              </span>
              {searching && (
                <span className="flex items-center gap-1 text-xs font-normal text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  {tp("searchingLabel")}
                </span>
              )}
            </DialogTitle>
            <DialogDescription>
              {tp("globalSearchDesc", { org: orgDisplayName })}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2.5">
            <Input
              autoFocus
              placeholder={tp("globalSearchInput")}
              value={quickQuery}
              onChange={(e) => {
                const next = e.target.value;
                setQuickQuery(next);
                setSelectedSearchIdx(0);
                if (next.trim().length < 2) {
                  setSearchResults([]);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  if (combinedPaletteItems.length > 0) {
                    setSelectedSearchIdx(
                      (prev) => (prev + 1) % combinedPaletteItems.length
                    );
                  }
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  if (combinedPaletteItems.length > 0) {
                    setSelectedSearchIdx(
                      (prev) =>
                        (prev - 1 + combinedPaletteItems.length) %
                        combinedPaletteItems.length
                    );
                  }
                } else if (e.key === "Enter" && combinedPaletteItems.length > 0) {
                  e.preventDefault();
                  const chosen = combinedPaletteItems[clampedSearchIdx];
                  if (chosen) {
                    setQuickOpen(false);
                    if (chosen.href !== pathname) {
                      triggerNavigationLoader();
                    }
                    router.push(chosen.href);
                  }
                }
              }}
            />

            <div className="flex flex-wrap items-center gap-1.5">
              <div className="flex items-center gap-1 overflow-x-auto flex-1">
                {["ALL", "CHAPTER", "NOTE", "VIDEO", "BOOK", "TEST"].map((t) => {
                  const chipLabels: Record<string, string> = {
                    ALL: tp("filterTypeAll"),
                    CHAPTER: tp("filterTypeChapter"),
                    NOTE: tp("filterTypeNote"),
                    VIDEO: tp("filterTypeVideo"),
                    BOOK: tp("filterTypeBook"),
                    TEST: tp("filterTypeTest"),
                  };
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSearchType(t)}
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[11px] font-medium shrink-0 cursor-pointer",
                        searchType === t
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {chipLabels[t] ?? t}
                    </button>
                  );
                })}
              </div>
              <select
                aria-label="Filter search by board"
                value={searchBoard}
                onChange={(e) => setSearchBoard(e.target.value)}
                className="h-7 rounded-lg border border-input bg-background px-2 text-[11px]"
              >
                <option value="">{tp("filterAnyBoard")}</option>
                <option value="NCERT">NCERT</option>
                <option value="CBSE">CBSE</option>
                <option value="JCERT">JCERT</option>
                <option value="ICSE">ICSE</option>
              </select>
              {user.role !== "STUDENT" ? (
                <select
                  aria-label="Filter question difficulty"
                  value={searchDifficulty}
                  onChange={(e) => setSearchDifficulty(e.target.value)}
                  className="h-7 rounded-lg border border-input bg-background px-2 text-[11px]"
                >
                  <option value="">{tp("filterAnyDifficulty")}</option>
                  <option value="EASY">{tp("difficultyEasy")}</option>
                  <option value="MEDIUM">{tp("difficultyMedium")}</option>
                  <option value="HARD">{tp("difficultyHard")}</option>
                </select>
              ) : null}
            </div>
            <div className="max-h-80 overflow-y-auto space-y-1 pr-1">
              {combinedPaletteItems.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground">
                  {quickQuery.trim().length < 2
                    ? tp("searchMinChars")
                    : searching
                      ? tp("searchIndexLoading")
                      : tp("searchNoResults")}
                </p>
              ) : (
                combinedPaletteItems.map((item, idx) => {
                  const Icon =
                    (item.iconName && iconMap[item.iconName]) || Search;
                  const toneClass =
                    (item.iconName && iconToneMap[item.iconName]) ||
                    "bg-primary/12 text-primary";
                  const highlighted = idx === clampedSearchIdx;
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onMouseEnter={() => setSelectedSearchIdx(idx)}
                      onClick={() => setQuickOpen(false)}
                      className={cn(
                        "flex items-center justify-between gap-2.5 rounded-lg border px-3 py-2 text-sm transition",
                        highlighted || pathname === item.href
                          ? "border-primary/40 bg-accent/50 font-medium"
                          : "border-transparent hover:border-primary/30 hover:bg-accent/30"
                      )}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-md",
                            toneClass
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate">{item.title}</span>
                          <span className="block truncate text-[11px] font-normal text-muted-foreground">
                            {item.subtitle}
                          </span>
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        <Badge variant="outline" className="text-[10px]">
                          {item.badge}
                        </Badge>
                        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                      </span>
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
