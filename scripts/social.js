// Run after building, with the Playwright Chromium browser installed.
import { chromium } from "@playwright/test";
import { env } from "node:process";
import { preview } from "vite";

const server = await preview({ preview: { host: "127.0.0.1", port: 4178, strictPort: true } });
let browser;
try {
  browser = await chromium.launch({ executablePath: env.PW_CHROMIUM });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:4178/");
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    const el = query => document.querySelector(query);
    const place = (selector, styles) => Object.assign(el(selector).style, styles);
    for (const item of document.querySelectorAll(".site-header,.hero-actions,.measure,.hero-side,.go-down,.high-clouds,.mascot-note")) item.remove();
    el(".hero-copy .eyebrow span").textContent = "Mohammed Masood   /   Bengaluru";
    el("h1").innerHTML = "<span>Software,</span><em>applied AI</em><span>&amp; data.</span>";
    place("h1", { fontSize: "114px" });
    place(".hero", { padding: "0" });
    place(".hero-grid", { paddingLeft: "88px", transform: "translateY(-48px)" });
    place(".hero-mark", { width: "278px", marginRight: "80px" });
    place(".hero .clouds", { transform: "translateY(-18px)" });
    el(".hero").append(el(".plane"));
    place(".hero .plane", { position: "absolute", right: "38%", bottom: "23%", width: "58px" });
  });
  await page.screenshot({ path: "public/portfolio-preview.png" });
} finally {
  await browser?.close();
  server.httpServer.close();
}
