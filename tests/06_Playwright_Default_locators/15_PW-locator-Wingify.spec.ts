import {test,expect} from '@playwright/test';

test('Verify the Wingify login page',async({page})=>
{
    page.goto("https://app.vwo.com/#/login");
    let username = page.getByRole('textbox',{name: "Email address"});
    await username.fill("admin@vwo.com");

    let password = page.getByRole('textbox', { name: 'Password' });
    await password.fill("1234");

    let sign_in = page.getByRole('button', { name: 'Sign in', exact: true });
    await sign_in.click();
    await page.pause();

});