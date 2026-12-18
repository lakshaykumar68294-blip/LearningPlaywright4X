import{test,expect} from '@playwright/test';

test('Find kabir khan and check the checkbox before it',async({page})=>{

    await page.goto(' https://app.thetestingacademy.com/playwright/webtable');

    // WAY - 1👇
    // const name = page.locator('.table-wrap tr').filter({hasText:'Kabir.Khan'});
    // const checkbox = name.locator('td').nth(0);
    // await checkbox.click();

    // WAY - 2👇
    // In CSS, instead of using preceding and following sibling, we have a method -- tr:has(td:text('Rohan.Mehta'))
       await page.locator("tr:has(td:text('Rohan.Mehta'))").locator('input').first().click();
       await page.waitForTimeout(5000);
});