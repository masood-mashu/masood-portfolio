import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects, projectPath } from "../src/data/projects.js";
import { pageMeta } from "../src/data/metadata.js";

test("security headers, structured data and case paths work without JS", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const project of [undefined, ...projects]) {
    const response = await request.get(project ? projectPath(project.id) : "/");
    expect(response.status()).toBe(200);
    const headers = response.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).toContain("script-src 'self'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["strict-transport-security"]).toMatch(/max-age=/);
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    const html = await response.text();
    const meta = pageMeta(project);
    expect(html).toContain('<link rel="canonical" href="' + meta.url + '"');
    expect(sitemap).toContain("<loc>" + meta.url + "</loc>");
    expect(html).toContain('type="application/ld+json"');
    if (project) expect(html).toContain("<h1>" + project.name + "</h1>");
  }
  expect((await request.get("/work/unknown")).status()).toBe(404);
  expect((await request.get("/Mohammed-Masood-Resume.pdf")).headers()["content-type"]).toContain("application/pdf");
});

for (const theme of ["light", "dark"]) {
  test("axe WCAG checks in " + theme + " mode", async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    async function check(state) {
      const { violations, incomplete } = await new AxeBuilder({ page })
        .withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
      const summary = violations.map(v => ({ id: v.id, impact: v.impact,
        nodes: v.nodes.map(n => [n.target, n.failureSummary]) }));
      await testInfo.attach(state, { body: JSON.stringify({ summary, incomplete: incomplete.map(v => v.id) }), contentType: "application/json" });
      expect.soft(summary, state).toEqual([]);
      expect.soft(incomplete.filter(rule => rule.id === "aria-prohibited-attr"), state).toEqual([]);
    }
    await check("page");
    await page.locator(".nav-work").click();
    await page.locator(".case-trigger").click();
    await expect(page.locator("dialog")).toBeVisible();
    await check("dialog");
  });
}

test("headlines, actions and project maps at portrait and landscape sizes", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [width,height] of [[320,640],[375,812],[390,844],[430,932],[768,1024],[1024,768],[1440,900],[1920,1080],[844,390]]) {
    await page.setViewportSize({ width, height });
    const issues = await page.evaluate(() => {
      const failures = [];
      const selector = "h1 > *, .hero-actions a, .deck-tabs button, .toolkit-row, .principles-row strong, .honours li, .history h3, .contact-details a, .nav-tools button, .nav-link, .footer-mark, .controls button, .flow-buttons button, .contact-title, .project h3";
      for (const el of document.querySelectorAll(selector)) {
        const rect = el.getBoundingClientRect();
        if (!rect.width) continue;
        if (rect.left < -1 || rect.right > innerWidth+1 || el.scrollWidth > el.clientWidth + 2)
          failures.push(el.className + " " + el.textContent.trim().slice(0,28) + " overflow");
        if (el.matches("button,a") && Math.min(rect.width,rect.height) < 24)
          failures.push(el.className + " small");
      }
      return failures;
    });
    expect.soft(issues, width + "x" + height).toEqual([]);
  }
});
