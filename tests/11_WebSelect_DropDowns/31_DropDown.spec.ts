import {test,expect} from '@playwright/test';

test('Drop down',async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/dropdown");
    //await page.locator('#dropdown').click();
    await page.selectOption('#dropdown','Option 2');
      // selectOption( ) -- Select option function will "only work when you have select tag"
      //  Otherwise, it will not work--
      // doesnot work on custom dropdowns

    await page.waitForTimeout(5000);



});