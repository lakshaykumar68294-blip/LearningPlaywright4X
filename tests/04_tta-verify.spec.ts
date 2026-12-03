import {test, expect} from '@playwright/test';

test('Verify theTestingAcadmey works' , async({page}) =>
    {
     await page.goto("https://sdet.live");
    });