import { test, expect} from '@playwright/test'

test('Verify the TheTestingAcademy works',async ({ page }) => {
      await page.goto("https://sdet.live");
      await expect(page).toHaveTitle("Learn Software Testing &amp; Test Automation");
});