import { defineConfig, devices } from "@playwright/test";

// E2E_PORT lets a second run use its own preview next to a running one.
const PORT = Number(process.env.E2E_PORT || 5190);
const DIST = process.env.E2E_PORT ? `scratch/e2e-dist-${PORT}` : "scratch/e2e-dist";
const URL = `http://localhost:${PORT}/third-chair/`;

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: URL,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "site", use: { ...devices["Desktop Chrome"] } },
    { name: "site-firefox", use: { ...devices["Desktop Firefox"] } },
    // Playwright WebKit, not Apple Safari.
    { name: "site-webkit", use: { ...devices["Desktop Safari"] } },
    // Viewport and touch emulation on Chromium, not a physical phone.
    { name: "site-mobile", use: { ...devices["Pixel 7"] } },
  ],
  // A production build served by vite preview, at the same base path as GitHub Pages.
  webServer: {
    command: `npx vite build --base /third-chair/ --outDir ${DIST} --emptyOutDir --logLevel warn && npx vite preview --base /third-chair/ --outDir ${DIST} --port ${PORT} --strictPort`,
    url: URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
