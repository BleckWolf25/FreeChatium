/**
 * @file playwright.config.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @license MIT
 *
 * @summary Playwright configuration for end-to-end testing.
 *
 * @description
 * Sets up Playwright for E2E testing of the FreeChatium Next.js app.
 * Defines test directory, parallel execution, retry logic, browser
 * configurations, and the Next.js dev server for local runs.
 *
 * @since 24/07/2026
 * @updated 01/08/2026
 */
// ---------- IMPORTS
import { defineConfig, devices } from "@playwright/test"

// ---------- CONFIGURATION
const config = defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  ...(process.env.CI ? { workers: 1 } : {}),
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
  webServer: {
    command: "pnpm dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
})

// ---------- EXPORTS
export default config
