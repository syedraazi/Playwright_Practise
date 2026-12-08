import {test, expect} from '@playwright/test'

test ('Test Katalon Navigation using Xpath', async({page})=>{

    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    await page.locator("//a[@id='btn-make-appointment']").click();
    
    let userName= await page.locator("//input[@id='txt-username']");
    await userName.fill("John Doe");

    let password= await page.locator("//input[@id='txt-password']");
    await password.fill("ThisIsNotAPassword");

    await page.locator("//button[@id='btn-login']").click();
    await page.waitForTimeout(2000);

    await expect(page.locator("//h2[text()='Make Appointment']")).toHaveText('Make Appointment');

});
