import {test,expect} from '@playwright/test';

test('Verify the page loaded',async({page}) =>
    {
        await page.goto("https://app.thetestingacademy.com/playwright/ttacart",
            {
            waitUntil: 'domcontentloaded',
            timeout : 4500,
            referer : 'https://www.google.com/',
           }
        )

    });