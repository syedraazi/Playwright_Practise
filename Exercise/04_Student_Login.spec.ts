import {test, expect} from '@playwright/test'

test('Verify Student Login Page', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    const email= page.locator("//input[@id='email']");
    await email.fill("srs@gmail.com");

    const password= page.locator("//input[@id='password']");
    await password.fill("srs");

    const loginButton= page.locator("//button[@class='login-btn']");
    await loginButton.click();

}); 

