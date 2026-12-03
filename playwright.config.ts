import { defineConfig, devices } from "@playwright/test";

const useLocalChrome = process.env.PLAYWRIGHT_CHANNEL === "chrome";
const chromiumExecutable = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const includeFirefox = process.env.PLAYWRIGHT_FIREFOX === "1";
const viewport = { width: 1440, height: 1000 };

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: 30_000,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://127.0.0.1:5173",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        ...(chromiumExecutable
          ? { launchOptions: { executablePath: chromiumExecutable } }
          : useLocalChrome
            ? { channel: "chrome" }
            : {}),
        viewport,
      },
    },
    ...(includeFirefox
      ? [
          {
            name: "firefox",
            // Keep the established review screenshot paths owned by desktop.
            grepInvert: /capture desktop and mobile evidence/,
            use: { ...devices["Desktop Firefox"], viewport },
          },
        ]
      : []),
  ],
  webServer: {
    command: "npm run dev -- --port 5173 --strictPort",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: !process.env.CI,
  },
});
