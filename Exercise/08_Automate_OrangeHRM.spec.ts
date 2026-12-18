import { test, expect, Locator } from '@playwright/test';

test('Automate_OrangeHRM', async ({ page }) => {
   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

   await page.locator("//input[@name='username']").fill("admin");
   await page.getByPlaceholder("Password").fill("admin123");
   await page.getByRole('button',{name: " Login "}).click();

   //Click PIM
   await page.getByRole("presentation").nth(2).click();
   await page.getByRole('button',{name: "Add"}).click();

   // Add an employee 
   await page.locator("//input[@name='firstName']").fill("SRSRaaz");
   //await page.getByPlaceholder("Middle Name").fill("abc");
   await page.getByPlaceholder("Last Name").fill("SRSABC");
   await page.getByRole('button',{name:"Save"}).click();
   
   //Click PIM to view all employees again.
   await page.getByRole("presentation").nth(2).click();
   const tbody = page.locator(".oxd-table-body");
   await expect(tbody).toBeVisible();
   
/* Search the same employee which is added by navigating to different pages and 
    click delete.   
   */

   let firstName= 'SRSRaaz';
   const lastName = 'SRSABC';
   const empRow= tbody.locator(".oxd-table-row")
      .filter({hasText: firstName})
      .filter({hasText: lastName});
   const nextButton = page.locator('button:has(i.bi-chevron-right)');
   
    while (await empRow.count() ==0){
      if (await nextButton.count()==0 || !(await nextButton.isEnabled()))
      {
         throw new Error("Emp not Found");
      }
      const currentPageRows = await tbody.innerText();
      await nextButton.click();
      await expect(tbody).not.toHaveText(currentPageRows);
    }

    console.log(`First Name ${firstName} and Last Name ${lastName}`);
    await empRow.first().getByRole('button').last().click();
    await page.getByRole('button', { name: 'Yes, Delete' }).click();
    
    await expect(empRow).toHaveCount(0); // check if the record is deleted

});   