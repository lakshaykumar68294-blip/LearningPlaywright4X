import {test,expect}from '@playwright/test';

test('Find Luca Greco on Page 2',async({page})=>{

    await page.goto('https://app.thetestingacademy.com/playwright/tables/webtable');
    const step1 = page.locator('.pager-bar').getByTestId('pager-nav');
    await step1.getByTestId('page-2').click();
   const name = page.locator('#employees-tbody tr').filter({hasText:'Luca Greco'});
   const role = await name.locator('td').nth(2).textContent();
   const mail= await name.locator('td').nth(3).textContent();

   expect(role?.trim()).toBe('SDET');
   expect(mail?.trim()).toBe('luca@tta.dev');

   console.log(role);
   console.log(mail);

        

});