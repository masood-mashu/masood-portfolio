import { defineConfig, devices } from "@playwright/test";
import { env } from "node:process";

const baseURL = env.PORTFOLIO_URL || "http://127.0.0.1:4173";
const chrome = { ...devices["Desktop Chrome"], launchOptions: { executablePath: env.PW_CHROMIUM } };
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  workers: 2,
  timeout: 60000,
  retries: 0,
  reporter: env.CI ? "github" : "list",
  expect: { timeout: 7000 },
  use: {
    baseURL, colorScheme: "light", reducedMotion: "reduce",
    trace: "retain-on-failure", screenshot: "only-on-failure",
  },
  webServer: env.PORTFOLIO_URL ? undefined : {
    command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    url: baseURL, reuseExistingServer: false,
  },
  projects: [
    { name: "chromium", use: chrome },
    { name: "firefox", testIgnore: "visual.spec.js", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", testIgnore: "visual.spec.js", use: { ...devices["Desktop Safari"] } },
    { name: "android", testMatch: "journeys.spec.js", use: { ...devices["Pixel 7"], launchOptions: chrome.launchOptions } },
    { name: "iphone", testMatch: "journeys.spec.js", use: { ...devices["iPhone 14"] } },
    { name: "chrome", testIgnore: "visual.spec.js", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "edge", testIgnore: "visual.spec.js", use: { ...devices["Desktop Edge"], channel: "msedge" } },
  ],
});
