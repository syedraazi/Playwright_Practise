import { test, expect } from '@playwright/test';

test('verify page title', async ({ page }) => {
  // TODO: Navigate to https://playwright.dev
  // TODO: Verify the page title contains "Playwright"
    await page.goto("https://playwright.dev");
    await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
});