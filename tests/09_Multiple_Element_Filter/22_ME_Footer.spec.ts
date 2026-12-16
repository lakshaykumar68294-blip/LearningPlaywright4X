import{test,expect, Locator} from '@playwright/test';

test('Basic Verify how to handle multiple elements',async({page})=>{

    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

   const footerLinks: Locator[] = await page.locator('footer a').all();
   console.log(footerLinks.length);

   for(const links of footerLinks)
    {
       console.log(await links.getAttribute("href"));
    }

});