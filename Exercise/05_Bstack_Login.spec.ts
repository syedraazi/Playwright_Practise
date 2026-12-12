import {test, expect} from '@playwright/test'

test('Verify BrowserStack Add to Cart Checkout Page', async({page})=>{

    await page.goto("https://bstackdemo.com/signin");

    await page.getByText("Select Username").click();
    await page.getByText("demouser",{exact:true}).click();

    await page.getByText('Select Password').click();
    await page.getByText("testingisfun99",{exact:true}).click();

    await page.getByRole('button',{name:'Log In'}).click();
    await page.waitForTimeout(1000);

    await page.locator('[id="1"]').getByText('Add to cart').click(); 
    await page.waitForTimeout(1000);   
    await page.getByText('Checkout').click();
    await page.waitForTimeout(1000);

    const fname= page.getByText('First Name');
    await fname.fill("srs");
    await page.getByRole('textbox',{name:'Last Name'}).fill("abc");
    await page.getByRole('textbox',{name:'Address'}).fill("26 Octo Road");
    await page.getByRole('textbox',{name:'State/Province'}).fill("on");
    await page.getByRole('textbox',{name:'Postal Code'}).fill("k2s 2z9");
    await page.waitForTimeout(1000);

    await page.getByRole('button',{name:'Submit'}).click();

    await expect(page.getByText('Your Order has been successfully placed.')).toBeVisible();

    await page.waitForTimeout(1000);
    await expect(page.getByText('iPhone 12')).toBeVisible();
});