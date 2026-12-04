"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "next-auth/react";
import {
  BarChart3,
  Bell,
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  PlayCircle,
  Settings,
  TrendingUp,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
import { siteConfig, type NavItem } from "@/config/site";
import { cn } from "@/lib/utils/cn";
import type { SessionUser } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  FileText,
  PlayCircle,
  Library,
  HelpCircle,
  ClipboardCheck,
  BarChart3,
  Settings,
  TrendingUp,
  User,
};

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
}: {
  navItems: NavItem[];
  pathname: string;
  onNavigate?: () => void;
}) {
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
    <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
      {groups.map((group) => (
        <div key={group.name} className="space-y-1">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
            {group.name}
          </p>
          {group.items.map((item) => {
            const Icon = iconMap[item.icon] || LayoutDashboard;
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
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.title}</span>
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
  const [mobileOpen, setMobileOpen] = useState(false);

  const profileHref =
    user.role === "STUDENT" ? "/student/profile" : "/teacher/settings";

  const activeTitle =
    navItems.find(
      (item) =>
        pathname === item.href ||
        (item.href !== "/teacher/dashboard" &&
          item.href !== "/student/dashboard" &&
          pathname.startsWith(`${item.href}/`))
    )?.title || portalLabel;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-border lg:bg-card/80">
        <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-700 text-primary-foreground shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight">
                {siteConfig.shortName}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {portalLabel}
              </p>
            </div>
          </Link>
        </div>

        <SidebarNav navItems={navItems} pathname={pathname} />

        <div className="border-t border-border p-3 space-y-2">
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
            Sign out
          </Button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open navigation"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0">
                <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <SheetTitle>{siteConfig.shortName}</SheetTitle>
                </div>
                <SidebarNav
                  navItems={navItems}
                  pathname={pathname}
                  onNavigate={() => setMobileOpen(false)}
                />
                <div className="border-t border-border p-3">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-muted-foreground hover:text-destructive"
                    onClick={() => signOut({ callbackUrl: "/login" })}
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex items-center gap-2.5 min-w-0">
              <Badge variant="outline" className="hidden sm:inline-flex">
                {portalLabel}
              </Badge>
              <span className="hidden md:inline text-muted-foreground">/</span>
              <span className="truncate text-sm font-semibold">
                {activeTitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {notificationsHref ? (
              <Button variant="ghost" size="icon" asChild className="relative">
                <Link href={notificationsHref} aria-label="Notifications">
                  <Bell className="h-4 w-4" />
                  {unreadNotifications > 0 ? (
                    <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-destructive" />
                  ) : null}
                </Link>
              </Button>
            ) : null}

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
                    Profile &amp; Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/">
                    <GraduationCap className="h-4 w-4" />
                    Public Website
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  onClick={() => signOut({ callbackUrl: "/login" })}
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 mx-auto w-full max-w-7xl">
          {children}
        </main>
      </div>
    </div>
  );
}
