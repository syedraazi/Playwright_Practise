import { test, expect, Locator } from '@playwright/test';

test('Basic verify how to handle multiple elements ', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const pageLink= page.locator("a.list-group-item")
    const fg=pageLink.filter({ hasText: 'Register'});
    await fg.click();

    const href = await fg.getAttribute("href");
    console.log(href);

    //await page.pause();
});