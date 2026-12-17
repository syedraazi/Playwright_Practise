import { test, expect, Locator } from '@playwright/test';

test('Check Kabir Khan CheckBox', async ({ page }) => {
   await page.goto("https://app.thetestingacademy.com/playwright/webtable");

   const name= page.locator("#employee-body tr").filter({hasText:"Kabir.Khan"});
   await name.locator('td').nth(0).click();
   // OR
   //await name.locator('//td[1]/input').click();
});
