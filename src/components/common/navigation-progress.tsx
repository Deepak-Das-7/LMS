"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

const NAV_START_EVENT = "edupulse:navigation-start";

/** Allows programmatic router.push callers (Cmd+K, switchers, forms) to show instant feedback. */
export function triggerNavigationLoader() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(NAV_START_EVENT));
  }
}

export function NavigationProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchKey = searchParams?.toString() || "";
  const routeKey = `${pathname}?${searchKey}`;

  const [visible, setVisible] = useState(false);
  const [showPill, setShowPill] = useState(false);
  const [progress, setProgress] = useState(0);

  const activeRef = useRef(false);
  const lastRouteRef = useRef(routeKey);
  const trickleRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pillTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearTimers() {
    if (trickleRef.current) {
      clearInterval(trickleRef.current);
      trickleRef.current = null;
    }
    if (pillTimerRef.current) {
      clearTimeout(pillTimerRef.current);
      pillTimerRef.current = null;
    }
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }

  function finishNavigation() {
    if (!activeRef.current) return;
    activeRef.current = false;
    clearTimers();
    setProgress(100);
    setShowPill(false);
    hideTimerRef.current = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 220);
  }

  function startNavigation() {
    clearTimers();
    activeRef.current = true;
    setVisible(true);
    setShowPill(false);
    setProgress(18);

    pillTimerRef.current = setTimeout(() => {
      if (activeRef.current) setShowPill(true);
    }, 240);

    trickleRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 88) return prev;
        const step = prev < 50 ? 12 : prev < 75 ? 6 : 2;
        return Math.min(88, prev + step);
      });
    }, 180);

    // Fail-safe reset in case navigation gets cancelled client-side
    safetyTimerRef.current = setTimeout(() => {
      finishNavigation();
    }, 12000);
  }

  useEffect(() => {
    if (lastRouteRef.current !== routeKey) {
      lastRouteRef.current = routeKey;
      const doneTimer = setTimeout(() => {
        finishNavigation();
      }, 0);
      return () => clearTimeout(doneTimer);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  useEffect(() => {
    const onNavStart = () => startNavigation();

    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.getAttribute("rel")?.includes("external")
      ) {
        return;
      }

      const rawHref = anchor.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        const currentFull = `${window.location.pathname}${window.location.search}`;
        const destFull = `${dest.pathname}${dest.search}`;
        if (destFull === currentFull) return;
        startNavigation();
      } catch {
        // Ignore malformed URLs safely
      }
    };

    window.addEventListener(NAV_START_EVENT, onNavStart);
    document.addEventListener("click", onDocumentClick, true);
    return () => {
      window.removeEventListener(NAV_START_EVENT, onNavStart);
      document.removeEventListener("click", onDocumentClick, true);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-primary via-sky-400 to-primary shadow-[0_0_8px_hsl(var(--primary)/0.6)] transition-all duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {showPill && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-4 right-4 z-[100] inline-flex items-center gap-2 rounded-full border border-border bg-card/95 px-3 py-1.5 text-xs font-medium text-foreground shadow-lg backdrop-blur-md animate-in fade-in duration-150"
        >
          <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
          <span>Loading page...</span>
        </div>
      )}
    </>
  );
}
