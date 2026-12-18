import { defineConfig } from "@playwright/test";

const port = Number(process.env.PREVIEW_PORT ?? 5186);
const baseURL = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  maxFailures: process.env.CI ? 1 : 0,
  timeout: 60000,
  expect: { timeout: 15000 },
  use: { baseURL },
  projects: [
    { name: "720p", use: { viewport: { width: 1280, height: 720 } } },
    { name: "1080p", use: { viewport: { width: 1920, height: 1080 } } },
  ],
  webServer: { command: `npm run dev -- --port ${port}`, url: baseURL, timeout: 180000 },
});
