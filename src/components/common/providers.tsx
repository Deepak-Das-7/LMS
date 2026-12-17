"use client";

import { Suspense } from "react";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider, useTheme } from "next-themes";
import {
  CircleAlert,
  CircleCheck,
  CircleX,
  Info,
  LoaderCircle,
  X,
} from "lucide-react";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { NavigationProgressBar } from "@/components/common/navigation-progress";
import { LocaleProvider } from "@/components/common/locale-provider";
import { AnalyticsScripts } from "@/components/common/analytics-scripts";
import { PwaManager } from "@/components/common/pwa-manager";
import { CookieConsentBanner } from "@/components/public/cookie-consent-banner";

function AppToaster() {
  const { resolvedTheme } = useTheme();
  const theme =
    resolvedTheme === "dark" || resolvedTheme === "light"
      ? resolvedTheme
      : "system";

  return (
    <Toaster
      theme={theme}
      position="top-right"
      richColors
      closeButton
      visibleToasts={4}
      duration={4500}
      gap={10}
      className="lms-toaster"
      icons={{
        success: <CircleCheck className="h-5 w-5 text-emerald-500" />,
        error: <CircleX className="h-5 w-5 text-rose-500" />,
        info: <Info className="h-5 w-5 text-sky-500" />,
        warning: <CircleAlert className="h-5 w-5 text-amber-500" />,
        loading: <LoaderCircle className="h-5 w-5 animate-spin text-primary" />,
        close: <X className="h-4 w-4" />,
      }}
      toastOptions={{
        closeButton: true,
        classNames: {
          toast: "lms-toast",
          title: "lms-toast-title",
          description: "lms-toast-description",
          content: "lms-toast-content",
          icon: "lms-toast-icon",
          closeButton: "lms-toast-close",
          actionButton: "lms-toast-action",
          cancelButton: "lms-toast-cancel",
        },
      }}
    />
  );
}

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
            <AppToaster />
          </TooltipProvider>
        </LocaleProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
