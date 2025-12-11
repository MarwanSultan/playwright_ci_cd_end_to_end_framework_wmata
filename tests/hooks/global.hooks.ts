// tests/hooks.spec.ts
import { test } from "@playwright/test";
import { chromium, Browser } from "playwright";

let browser: Browser;

test.beforeEach(async ({ page }) => {
  console.log("HOOK RUNNING - about to goto");
  await page.goto("https://www.wmata.com/", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
});

export {}; // keep Playwright happy as a module
