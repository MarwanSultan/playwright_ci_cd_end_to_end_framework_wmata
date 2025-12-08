import { test, expect } from '@playwright/test';
import './hooks/global.hooks';

test("has title", async ({ page }) => {
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/WMATA/);
});

test("get metro link", async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Metro Home ' })).toBeVisible();
});

test("test", async ({ page }) => {
  await page.goto("https://wmata.com/");
  await page.getByRole("textbox", { name: "FROM (has autocomplete)" }).click();
  await page
    .getByRole("textbox", { name: "FROM (has autocomplete)" })
    .fill("union Station");
  await page
    .getByRole("textbox", { name: "FROM (has autocomplete)" })
    .press("ArrowDown");
  await page
    .getByRole("textbox", { name: "FROM (has autocomplete)" })
    .press("ArrowDown");
  await page
    .getByRole("textbox", { name: "FROM (has autocomplete)" })
    .press("ArrowDown");
  await page
    .getByRole("textbox", { name: "FROM (has autocomplete)" })
    .press("Enter");
  await page
    .getByRole("textbox", { name: "FROM (has autocomplete)" })
    .press("Tab");
  await page
    .getByRole("textbox", { name: "TO (has autocomplete)" })
    .fill("Springfield");
  await page
    .getByRole("textbox", { name: "TO (has autocomplete)" })
    .press("ArrowDown");
  await page
    .getByRole("textbox", { name: "TO (has autocomplete)" })
    .press("ArrowDown");
  await page
    .getByRole("textbox", { name: "TO (has autocomplete)" })
    .press("Enter");
  await page.getByRole("button", { name: "PLAN MY TRIP" }).click();
  await expect(
    page.getByRole("heading", { name: "Trip Planner Results" }),
  ).toBeVisible();
});
