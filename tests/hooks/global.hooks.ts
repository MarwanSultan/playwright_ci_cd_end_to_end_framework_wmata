// tests/hooks.spec.ts
import { test } from '@playwright/test';
import { chromium, Browser } from 'playwright';

let browser: Browser;


test.beforeEach(async ({ page }) => {
  console.log('HOOK RUNNING - about to goto');
  await page.goto('https://www.wmata.com/', { waitUntil: 'domcontentloaded', timeout: 300000 });
  
});

test.afterAll(async ({ page }) => {
  console.log('HOOK RUNNING - test finished');
  // You can add additional cleanup logic here if needed
  await page.close();
});




export {}; // keep Playwright happy as a module

