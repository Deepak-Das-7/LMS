import { expect, test } from "@playwright/test";

test.describe("Public discovery, SEO & health diagnostics", () => {
  test("GET /api/health returns structured status without leaking secrets", async ({
    request,
  }) => {
    const res = await request.get("/api/health");
    expect([200, 503]).toContain(res.status());
    expect(res.headers()["cache-control"]).toContain("no-store");

    const body = (await res.json()) as {
      status?: string;
      timestamp?: string;
      uptimeSeconds?: number;
      db?: { status?: string; latencyMs?: number };
    };

    expect(typeof body.timestamp).toBe("string");
    expect(typeof body.uptimeSeconds).toBe("number");
    if (res.status() === 200) {
      expect(body.status).toBe("ok");
      expect(body.db?.status).toBe("connected");
      expect(typeof body.db?.latencyMs).toBe("number");
    } else {
      expect(body.status).toBe("degraded");
      expect(body.db?.status).toBe("unavailable");
    }

    const rawText = JSON.stringify(body);
    expect(rawText).not.toContain("mongodb+srv");
    expect(rawText).not.toContain("MONGODB_URI");
    expect(rawText).not.toContain("AUTH_SECRET");
  });

  test("robots.txt and sitemap.xml expose public routes and disallow portals", async ({
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Disallow: /teacher/");
    expect(robotsText).toContain("Disallow: /student/");
    expect(robotsText).toContain("Disallow: /api/");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("<urlset");
    expect(sitemapXml).toContain("/courses");
    expect(sitemapXml).toContain("/privacy");
    expect(sitemapXml).toContain("/terms");
    expect(sitemapXml).toContain("/accessibility");
  });

  for (const route of [
    "/",
    "/courses",
    "/blog",
    "/updates",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/accessibility",
  ]) {
    test(`public route ${route} renders cleanly without runtime page errors`, async ({
      page,
    }) => {
      const pageErrors: string[] = [];
      page.on("pageerror", (err) => pageErrors.push(err.message));

      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBeLessThan(400);

      await expect(page.locator("h1").first()).toBeVisible();
      await expect(page.locator("header").first()).toBeVisible();
      await expect(page.locator("footer").first()).toBeVisible();

      if (route === "/privacy") {
        await expect(
          page.getByRole("heading", { name: /Privacy Policy/i })
        ).toBeVisible();
      } else if (route === "/terms") {
        await expect(
          page.getByRole("heading", { name: /Terms of Service/i })
        ).toBeVisible();
      } else if (route === "/accessibility") {
        await expect(
          page.getByRole("heading", { name: /Accessibility Statement/i })
        ).toBeVisible();
      } else if (route === "/contact") {
        await expect(
          page.locator('a[href="mailto:das.rn.apps@gmail.com"]:visible').first()
        ).toBeVisible();
        await expect(
          page.locator('a[href="tel:+919128753899"]:visible').first()
        ).toBeVisible();
      }

      expect(pageErrors).toEqual([]);
    });
  }

  test("Home and Courses emit valid EducationalOrganization, FAQPage & BreadcrumbList JSON-LD", async ({
    request,
  }) => {
    function extractJsonLdTypes(html: string): string[] {
      const matches = [
        ...html.matchAll(
          /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi
        ),
      ];
      return matches
        .map((m) => {
          try {
            const parsed = JSON.parse(m[1]) as { "@type"?: string };
            return parsed["@type"] || "";
          } catch {
            return "";
          }
        })
        .filter(Boolean);
    }

    const homeRes = await request.get("/");
    expect(homeRes.status()).toBe(200);
    const homeTypes = extractJsonLdTypes(await homeRes.text());
    expect(homeTypes).toContain("EducationalOrganization");
    expect(homeTypes).toContain("FAQPage");

    const coursesRes = await request.get("/courses");
    expect(coursesRes.status()).toBe(200);
    const courseTypes = extractJsonLdTypes(await coursesRes.text());
    expect(courseTypes).toContain("EducationalOrganization");
    expect(courseTypes).toContain("BreadcrumbList");
    expect(courseTypes).toContain("FAQPage");
  });
});
