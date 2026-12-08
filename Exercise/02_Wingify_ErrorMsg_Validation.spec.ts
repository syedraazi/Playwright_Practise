import {test, expect} from '@playwright/test'

test('Wingify Error Message using Locators', async({page})=>{

    await page.goto("https://wingify.com/free-trial/");
    
    let email =page.locator("#free-trial-step1-email");  // using CSS selector
    await email.fill("abc");
    
    await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox").click();
    await page.waitForTimeout(1000);

    await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox").click();
    await page.waitForTimeout(2000);

    await page.getByRole("button", {name:"Create a Free Trial Account"}).click();
    //await page.waitForTimeout(2000);

    let errorMsg= await expect(page.getByText("The email address you entered is incorrect.")).toContainText("The email address you entered is incorrect.");
    await page.waitForTimeout(1000);
});