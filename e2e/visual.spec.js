import { test, expect } from "@playwright/test";

for (const [width, height, colorScheme] of [[390,844,"light"], [1280,800,"dark"]]) {
  test("visual reference " + width, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const compare = { animations: "disabled", maxDiffPixelRatio: .012, threshold: .22 };
    await expect(page).toHaveScreenshot("home-" + width + ".png", compare);
    await page.locator(".nav-work").click();
    await expect(page.locator(".map-layer[data-offset='0'] .system-map"))
      .toHaveScreenshot("map-" + width + ".png", compare);
    await page.locator(".case-trigger").click();
    await expect(page.locator("dialog")).toHaveScreenshot("study-" + width + ".png", compare);
  });
}
