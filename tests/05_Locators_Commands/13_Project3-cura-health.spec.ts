import{test,expect,Locator} from '@playwright/test';

test('Verify Make Appointment is visible',async({page}) =>
{
    await page.goto('https://katalon-demo-cura.herokuapp.com/');

    let click_makeApp:Locator = page.locator("//*[@id='btn-make-appointment']");
    await click_makeApp.click();

    let user_name: Locator  = page.locator("//*[@id='txt-username']");
    await user_name.fill("John Doe");

    let pass_word : Locator = page.locator("//*[@id='txt-password']");
    await pass_word.fill("ThisIsNotAPassword");

    let login: Locator = page.locator("//*[@id='btn-login']");
    await login.click();

    let visibility = page.locator("//*[@id='appointment']/div/div/div/h2");
    let Visible_text = await visibility.textContent();
    expect(Visible_text).toContain("Make Appointment")
    console.log(Visible_text);
   

});