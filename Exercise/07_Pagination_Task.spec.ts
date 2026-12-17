import { test, expect, Locator } from '@playwright/test';

test('Role and Email of Luca Greco', async ({ page }) => {
   await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");

   page.getByTestId("page-2").click();
   const name= page.locator("#employees-tbody tr").filter({hasText:"Luca Greco"});
   const role= await name.locator('td').nth(2).innerText();
   const email= await name.locator('td').nth(3).innerText();

   console.log(`Luca Greco Role is ${role}`);
   console.log(`Luca Greco Email is ${email}`);

});

