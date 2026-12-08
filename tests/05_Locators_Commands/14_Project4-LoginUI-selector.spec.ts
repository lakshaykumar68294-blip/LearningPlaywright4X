import{test,expect,Locator} from'@playwright/test';

test('Click on Login to Practice Account',async({page}) =>
    {
        await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

        await page.locator("#email").fill("lakshaykumar68294@gmail.com");
        await page.locator("#password").fill("Lucky@@@123");
        await page.locator("#login > form > button").click();


    });