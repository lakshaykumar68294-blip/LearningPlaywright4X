import{test,expect, Locator} from '@playwright/test';

test('Basic Verify how to handle multiple elements',async({page})=>{

    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

    // filter is the easiest way as there is no need to use "for loop"

    const links = page.locator('a.list-group-item');
    const fg  = links.filter({hasText:"Forgotten Password"});
    await fg.click();
    console.log(await fg.getAttribute("href"));

});