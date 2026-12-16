"use client";

import { Suspense } from "react";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { NavigationProgressBar } from "@/components/common/navigation-progress";
import { LocaleProvider } from "@/components/common/locale-provider";
import { AnalyticsScripts } from "@/components/common/analytics-scripts";
import { PwaManager } from "@/components/common/pwa-manager";
import { CookieConsentBanner } from "@/components/public/cookie-consent-banner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <LocaleProvider>
          <TooltipProvider>
            <Suspense fallback={null}>
              <NavigationProgressBar />
            </Suspense>
            {children}
            <CookieConsentBanner />
            <PwaManager />
            <AnalyticsScripts />
            <Toaster richColors position="top-right" closeButton />
          </TooltipProvider>
        </LocaleProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
