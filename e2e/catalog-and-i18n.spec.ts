import { expect, test } from "@playwright/test";

test.describe("Catalog filters, sample preview drawer & bilingual i18n toggle", () => {
  test("bilingual EN / हिं toggle updates PublicNavbar & persists across reload", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const toggleBtn = page
      .locator("header button[aria-label*='Switch interface language']:visible")
      .first();
    await expect(toggleBtn).toBeVisible();
    await expect(toggleBtn).toContainText("EN");
    await expect(page.locator("header nav a", { hasText: "Courses" }).first()).toBeVisible();

    await toggleBtn.click();
    await expect(toggleBtn).toContainText("हिं");
    await expect(page.locator("header nav a", { hasText: "कोर्स" }).first()).toBeVisible();
    await expect(page.locator("header").getByRole("link", { name: "लॉग इन" }).first()).toBeVisible();
    await expect(page.getByText("व्यवस्थित सामग्री").first()).toBeVisible();
    await expect(page.getByRole("link", { name: /छात्र के रूप में शुरू करें/i }).first()).toBeVisible();
    await expect(page.locator("footer").getByText("प्लेटफ़ॉर्म").first()).toBeVisible();

    // Verify localStorage persistence across full reload and client navigation to /courses
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(
      page
        .locator("header button[aria-label*='Switch interface language']:visible")
        .first()
    ).toContainText("हिं");
    await expect(page.locator("header nav a", { hasText: "कोर्स" }).first()).toBeVisible();
    await expect(page.getByText("व्यवस्थित सामग्री").first()).toBeVisible();

    await page.goto("/courses", { waitUntil: "domcontentloaded" });
    await expect(
      page.getByRole("heading", { name: /कोर्स व पाठ्यक्रम सूची/i })
    ).toBeVisible();

    // Reset cleanly back to EN
    await page
      .locator("header button[aria-label*='Switch interface language']:visible")
      .first()
      .click();
    await expect(
      page
        .locator("header button[aria-label*='Switch interface language']:visible")
        .first()
    ).toContainText("EN");
    await expect(
      page.getByRole("heading", { name: /Courses & Curriculum Catalog/i })
    ).toBeVisible();
  });

  test("courses catalog supports grade filters, search reset & sample preview drawer", async ({
    page,
  }) => {
    await page.goto("/courses", { waitUntil: "domcontentloaded" });

    // Dismiss delayed (250ms) cookie banner so cards/buttons stay unobstructed
    const dismissBanner = page.locator(
      'aside[aria-label="Cookie Consent Preferences"] button[aria-label="Dismiss cookie banner"]'
    );
    await dismissBanner
      .waitFor({ state: "visible", timeout: 1000 })
      .then(() => dismissBanner.click())
      .catch(() => undefined);

    const emptyCatalog = page.getByText(/No active classes published yet/i);
    if (await emptyCatalog.isVisible().catch(() => false)) {
      await expect(page.getByRole("link", { name: /Teacher Login/i })).toBeVisible();
      return;
    }

    const gradeGroup = page.getByRole("group", {
      name: /Filter courses by grade level/i,
    });
    await expect(gradeGroup).toBeVisible();

    // Verify grade-band buttons update aria-pressed cleanly
    const band910 = gradeGroup.getByRole("button", { name: "Class 9–10" });
    await band910.click();
    await expect(band910).toHaveAttribute("aria-pressed", "true");

    const bandAll = gradeGroup.getByRole("button", { name: "All Classes" });
    await bandAll.click();
    await expect(bandAll).toHaveAttribute("aria-pressed", "true");

    // Verify search filter no-match state + Reset Filters
    const searchInput = page.getByPlaceholder(/Search classes, grades, or subjects/i);
    await searchInput.fill("__nonexistent_course_xyz__");
    await expect(page.getByText(/No matching classes/i)).toBeVisible();
    await page.getByRole("button", { name: /Reset Filters/i }).click();
    await expect(searchInput).toHaveValue("");

    // Open Preview Sample drawer on first visible course card (read-only)
    const previewButtons = page.locator("button:visible", {
      hasText: "Preview Sample",
    });
    await expect(previewButtons.first()).toBeVisible();
    await previewButtons.first().click();

    const drawer = page.getByRole("dialog");
    await expect(drawer.getByText("Free Sample Preview")).toBeVisible();
    await drawer.getByRole("button", { name: /Close/i }).click();
    await expect(drawer).toBeHidden();
  });

  test("mobile viewport (390x844) renders public and auth routes without horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const route of ["/", "/courses", "/login"]) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("body")).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });
});
