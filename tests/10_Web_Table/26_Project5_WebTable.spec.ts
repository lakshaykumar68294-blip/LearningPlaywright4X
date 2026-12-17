import{test,expect} from '@playwright/test';

test('Find kabir khan and check the checkbox before it',async({page})=>{

    await page.goto(' https://app.thetestingacademy.com/playwright/webtable');

    const name = page.locator('.table-wrap tr').filter({hasText:'Kabir.Khan'});
    const checkbox = name.locator('td').nth(0);
    await checkbox.click();

});