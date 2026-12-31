import { test, expect } from "@playwright/test";
import { projects, projectPath } from "../src/data/projects.js";
import { studies } from "../src/data/studies.js";

const faults = new WeakMap();
test.beforeEach(async ({ page }) => {
  const errors = [];
  faults.set(page, errors);
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  page.on("response", response => {
    if (response.status() >= 400) errors.push(response.status() + " " + response.url());
  });
});
test.afterEach(async ({ page }) => expect(faults.get(page)).toEqual([]));

test("skip link, navigation, theme persistence and reduced motion", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".site-shell")).toHaveClass(/paused/);
  await expect(page.locator(".flight-trail")).toBeHidden();
  await expect(page.getByRole("group", { name: "Engineering principles" })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await page.locator(".nav-work").click();
  await expect(page.locator("#work-title")).toBeInViewport();
  await expect(page.locator(".nav-work")).toHaveAttribute("aria-current", "location");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass("dark");
  await page.locator(".nav-toolkit").click();
  await expect(page.locator("#toolkit-title")).toBeInViewport();
  await page.locator(".nav-contact").click();
  await expect(page.locator("#contact-title")).toBeInViewport();
  await expect(page.locator(".contact-email")).toHaveAttribute("href", /^mailto:/);
  await page.locator(".back-to-top").click();
  await expect(page.locator("h1")).toBeInViewport();
});

test("keyboard carousel, focus restoration, examples and browser history", async ({ page }) => {
  await page.goto("/#work");
  const next = page.getByRole("button", { name: "Next project" });
  await next.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".project h3")).toHaveText(projects.at(-1).name);
  await page.keyboard.press("ArrowRight");
  await page.getByRole("button", { name: "Scope", exact: true }).click();
  await expect(page.locator("#flow-description")).toContainText("Supabase");
  for (const project of projects) {
    await page.locator(".deck-tabs").getByRole("button", { name: project.name, exact: true }).click();
    await expect(page.locator(".project h3")).toHaveText(project.name);
    await expect(page.locator(".map-layer:not([inert])")).toHaveCount(1);
    const trigger = page.locator(".case-trigger");
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.locator("#case-title")).toHaveText(studies[project.id].title);
    await expect(page).toHaveURL(new RegExp(projectPath(project.id) + "$"));
    const choices = page.locator(".options button");
    await choices.last().click();
    await expect(page.locator(".example strong")).toHaveText(studies[project.id].choices.at(-1)[1]);
    await page.getByRole("button", { name: "Reset example" }).click();
    await expect(choices.first()).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }
  await page.goForward();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.goBack();
  await expect(page.locator("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(/\/#work$/);
});

test("a direct link can be refreshed and closed to the right slide", async ({ page }) => {
  await page.goto("/work/incident-commander");
  await expect(page.locator("dialog")).toBeVisible();
  await page.reload();
  await expect(page).toHaveTitle(/Incident Commander/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /work\/incident-commander$/);
  await page.getByRole("button", { name: "Close project" }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator(".project h3")).toHaveText("Incident Commander");
  await expect(page.locator(".case-trigger")).toBeFocused();
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "website");
});

test("motion teardown, user preference changes, rotation and resizing", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#bio");
  const shell = page.locator(".site-shell");
  const canvas = page.locator("canvas");
  await expect(shell).toHaveClass(/motion-ready/);
  await canvas.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Pause sculpture" }).click();
  await canvas.focus();
  const snapshot = () => canvas.evaluate(el => el.toDataURL().slice(-5000));
  await page.waitForFunction(() => document.querySelector("canvas").width !== 420);
  await page.waitForTimeout(150);
  const before = await snapshot();
  await page.keyboard.press("ArrowLeft");
  await expect.poll(async () => (await snapshot()) !== before).toBe(true);
  await page.getByRole("button", { name: "Next sculpture" }).click();
  await expect(page.locator(".shape")).toHaveText("Infinity");
  for (let i = 0; i < 3; i++) {
    await page.locator(".motion").click();
    await expect(shell).toHaveClass(/paused/);
    await expect(page.locator(".plane")).toHaveCSS("transform", "none");
    await expect(page.locator("[data-scene][style*='--p']")).toHaveCount(0);
    await page.locator(".motion").click();
    await expect(shell).toHaveClass(/motion-ready/);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(shell).toHaveClass(/paused/);
  await expect(page.locator(".motion")).toBeHidden();
  await expect(page.locator(".journey li")).toHaveCount(3);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(shell).toHaveClass(/motion-ready/);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator(".flight-trail")).toBeHidden();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".flight-trail")).toBeVisible();
  await page.locator(".nav-process").click();
  await expect(page.locator(".stops")).toBeInViewport();
  await page.locator(".stops button").last().click();
  await expect(page.locator(".stops [aria-current]")).toHaveText("Verify");
});

test("drag a map and activate a project on a small screen", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#work");
  const cards = page.locator(".cards");
  await cards.scrollIntoViewIfNeeded();
  const box = await cards.boundingBox();
  await page.mouse.move(box.x + 190, box.y + 28);
  await page.mouse.down();
  await page.mouse.move(box.x + 65, box.y + 25, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator(".project h3")).toHaveText("VGAM-Net");
  const action = page.locator(".case-trigger");
  if (test.info().project.use.hasTouch) await action.tap();
  else await action.click();
  await expect(page.locator("dialog")).toBeVisible();
});
