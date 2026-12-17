import { test, expect, Locator } from '@playwright/test';

test('Verify the Webtable Example 1', async ({ page }) => {
   await page.goto("https://awesomeqa.com/webtable.html");

   //in this table filter the halen bennett
   const name=page.locator("#customers tr").filter({hasText: "Helen Bennett"}); 
   
   // in the helen row(we found this through name) find the next coumn thats why we are using nth(2) 
   // i.e the 2nd column from that row where helen is present
   const country= await name.locator('td').nth(2).innerText(); 

   console.log(`Helen Bennett is In - ${country}`);
  // await expect(name.locator('td').nth(2)).toHaveText('UK');

});

/*  
#customers tr -> will give whole table
nth() -> it will give the coumn from the matched row and nth starts from 0,1,2,......
innerText() -> get the column text
*/