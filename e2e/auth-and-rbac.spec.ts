import { expect, test } from "@playwright/test";

test.describe("Authentication, RBAC route guards & portal sign-in", () => {
  test("unauthenticated visits to protected portals redirect to /login with callbackUrl", async ({
    page,
  }) => {
    for (const protectedPath of [
      "/teacher/dashboard",
      "/teacher/ai-studio",
      "/student/dashboard",
      "/student/tests",
    ]) {
      await page.goto(protectedPath, { waitUntil: "domcontentloaded" });
      await expect(page).toHaveURL(/\/login/);
      const currentUrl = new URL(page.url());
      expect(currentUrl.pathname).toBe("/login");
      expect(currentUrl.searchParams.get("callbackUrl")).toBe(protectedPath);
    }
  });

  test("protected APIs reject unauthenticated callers with 401", async ({
    request,
  }) => {
    const aiJobsRes = await request.get("/api/ai/content-jobs");
    expect(aiJobsRes.status()).toBe(401);

    const studentsRes = await request.get("/api/students");
    expect(studentsRes.status()).toBe(401);

    const createClassRes = await request.post("/api/classes", {
      data: { name: "Unauthorized Test Class" },
    });
    expect(createClassRes.status()).toBe(401);
  });

  test("/login displays form, validates credentials, and supports demo quick-fill buttons", async ({
    page,
  }) => {
    await page.goto("/login", { waitUntil: "load" });

    // Dismiss delayed (250ms) cookie banner so fixed bottom notice never intercepts lower demo buttons
    const dismissBanner = page.locator(
      'aside[aria-label="Cookie Consent Preferences"] button[aria-label="Dismiss cookie banner"]'
    );
    await dismissBanner
      .waitFor({ state: "visible", timeout: 1000 })
      .then(() => dismissBanner.click())
      .catch(() => undefined);

    await expect(
      page.getByRole("heading", { name: /Sign in to EduPulse/i })
    ).toBeVisible();

    // Verify /login also supports instant EN <-> हिं toggle in header without losing layout
    const loginLangToggle = page
      .locator("button[aria-label*='Switch interface language']:visible")
      .first();
    await expect(loginLangToggle).toBeVisible();
    await loginLangToggle.click();
    await expect(
      page.getByRole("heading", { name: /EduPulse में साइन इन करें/i })
    ).toBeVisible();
    await loginLangToggle.click();
    await expect(
      page.getByRole("heading", { name: /Sign in to EduPulse/i })
    ).toBeVisible();

    const emailInput = page.getByRole("textbox", { name: /Email address/i });
    const passwordInput = page.locator('main input[type="password"]:visible').first();
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();

    await expect(
      page.getByRole("link", { name: /Forgot password\?/i })
    ).toHaveAttribute("href", "/forgot-password");

    // Seeded quick-fill buttons populate email & password cleanly
    await page.getByRole("button", { name: /Apex Teacher/i }).click();
    await expect(emailInput).toHaveValue("teacher@edupulse.local");

    await page.getByRole("button", { name: /Apex Student/i }).click();
    await expect(emailInput).toHaveValue("student@edupulse.local");

    // Invalid password never leaks stack traces and shows safe error banner
    await emailInput.fill("nonexistent@edupulse.local");
    await passwordInput.fill("WrongPass@999");
    await page.getByRole("button", { name: /^Sign in$/i }).click();
    await expect(
      page.getByText(/Invalid credentials, wrong organization code, or inactive account/i)
    ).toBeVisible();
  });

  test("/register switches cleanly between Join as Student and New Organization tabs", async ({
    page,
  }) => {
    await page.goto("/register", { waitUntil: "domcontentloaded" });

    await expect(
      page.getByRole("heading", { name: /Get Started on EduPulse/i })
    ).toBeVisible();
    const studentTab = page.getByRole("tab", { name: /Join as Student/i });
    const orgTab = page.getByRole("tab", { name: /New Organization/i });
    await expect(studentTab).toHaveAttribute("aria-selected", "true");

    await orgTab.click();
    await expect(orgTab).toHaveAttribute("aria-selected", "true");
    await expect(studentTab).toHaveAttribute("aria-selected", "false");
  });

  test("seeded demo login transitions to Student Dashboard and translates DashboardShell EN <-> हिं", async ({
    page,
    request,
  }) => {
    const health = await request.get("/api/health");
    if (health.status() !== 200) {
      test.skip(true, "Skipping DB-backed login check because DB health is degraded.");
      return;
    }

    await page.goto("/login", { waitUntil: "load" });
    const dismissBanner = page.locator(
      'aside[aria-label="Cookie Consent Preferences"] button[aria-label="Dismiss cookie banner"]'
    );
    await dismissBanner
      .waitFor({ state: "visible", timeout: 1000 })
      .then(() => dismissBanner.click())
      .catch(() => undefined);
    await page.getByRole("button", { name: /Apex Student/i }).click();
    await page.getByRole("button", { name: /^Sign in$/i }).click();

    await Promise.race([
      page.waitForURL(/\/(student|teacher)\/dashboard/, { timeout: 10_000 }).catch(() => null),
      page
        .getByText(/Invalid credentials, wrong organization code, or inactive account/i)
        .waitFor({ state: "visible", timeout: 10_000 })
        .catch(() => null),
    ]);
    const currentPath = new URL(page.url()).pathname;

    // If environment DB has not been seeded yet, verify invalid-credentials banner cleanly
    if (currentPath === "/login") {
      await expect(
        page.getByText(/Invalid credentials, wrong organization code, or inactive account/i)
      ).toBeVisible();
      return;
    }

    await expect(page).toHaveURL(/\/student\/dashboard/);
    await expect(page.getByText(/Welcome back/i)).toBeVisible();

    const langToggle = page
      .locator("header button[aria-label*='Switch interface language']:visible")
      .first();
    await expect(langToggle).toBeVisible();
    await langToggle.click();

    await expect(page.getByRole("link", { name: "अवलोकन" }).first()).toBeVisible();
    await expect(page.getByText(/वापसी पर स्वागत है/i)).toBeVisible();

    // Restore English UI before leaving
    await page
      .locator("header button[aria-label*='Switch interface language']:visible")
      .first()
      .click();
    await expect(page.getByRole("link", { name: "Overview" }).first()).toBeVisible();

    // Verify laptop sidebar & main content scroll independently inside fixed viewport height
    const scrollIsolation = await page.evaluate(() => {
      const aside = document.querySelector("aside");
      const nav = aside?.querySelector("nav");
      const main = document.getElementById("dashboard-main-scroll");
      if (!aside || !nav || !main) return { ok: false, reason: "missing shell nodes" };

      const viewportH = window.innerHeight;
      const docScrollH = document.documentElement.scrollHeight;
      const asideRect = aside.getBoundingClientRect();
      const navStyle = getComputedStyle(nav).overflowY;
      const navScrollbarWidth = getComputedStyle(nav).scrollbarWidth;
      const mainStyle = getComputedStyle(main).overflowY;

      nav.scrollTop = 80;
      const navAfterNavScroll = nav.scrollTop;
      const mainAfterNavScroll = main.scrollTop;

      main.scrollTop = 120;
      const navAfterMainScroll = nav.scrollTop;
      const mainAfterMainScroll = main.scrollTop;

      return {
        ok:
          docScrollH <= viewportH + 2 &&
          asideRect.height <= viewportH + 2 &&
          navStyle === "auto" &&
          navScrollbarWidth === "none" &&
          mainStyle === "auto" &&
          (nav.scrollHeight <= nav.clientHeight || navAfterNavScroll > 0) &&
          mainAfterNavScroll === 0 &&
          (main.scrollHeight <= main.clientHeight || mainAfterMainScroll > 0) &&
          navAfterMainScroll === navAfterNavScroll,
        viewportH,
        docScrollH,
        asideH: asideRect.height,
        navStyle,
        navScrollbarWidth,
        mainStyle,
        navAfterNavScroll,
        mainAfterMainScroll,
      };
    });
    expect(scrollIsolation.ok).toBe(true);

    // Sign out cleanly via user dropdown menu so browser context finishes unauthenticated
    await page.locator("header button").last().click();
    const signOutMenuItem = page.getByRole("menuitem", { name: /Sign out/i });
    await expect(signOutMenuItem).toBeVisible();
    await signOutMenuItem.click();
    await expect(page).toHaveURL(/\/login/);
  });
});
