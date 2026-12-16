import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { LocaleToggle } from "@/components/common/locale-provider";
import { ThemeToggle } from "@/components/common/theme-toggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="flex h-12 md:h-16 items-center justify-between border-b border-border bg-card px-3 md:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-base md:text-lg">
          <span className="flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span>{siteConfig.name}</span>
        </Link>
        <div className="flex items-center gap-2">
          <LocaleToggle />
          <ThemeToggle />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center p-2.5 md:p-6">
        {children}
      </main>
    </div>
  );
}
