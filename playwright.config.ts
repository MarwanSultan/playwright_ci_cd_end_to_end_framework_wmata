import { defineConfig, devices } from "@playwright/test";

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 20 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: "html",

  /* Shared settings for all tests */
  use: {
    trace: "on-first-retry",
  },

  projects: [
    /* 👇 This project ensures pop-ups are BLOCKED */
    {
      name: "pop-up blocker",
      use: {
        permissions: [], // Deny all permissions
        launchOptions: {
          args: [
            "--disable-notifications",
            "--disable-geolocation",         // Disable geolocation usage
            "--deny-permission-prompts"      // Suppress ALL browser prompts
          ]
        }
      },
    },

    /* 👇 Normal Chromium tests, still blocking popups */
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        permissions: [],
        launchOptions: {
          args: [
            "--disable-notifications",
            "--disable-geolocation",
            "--deny-permission-prompts"
          ]
        }
      },
    },

    /* 👇 Other browsers — remain default */
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] }
    },

    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] }
    },
  ],
});
