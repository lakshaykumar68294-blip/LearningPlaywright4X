import{test,expect,Locator} from '@playwright/test';

test('Verify The email address you entered is incorrect is visible',async ({page})=>
    {
         // Navigate to the URL-- STEP 1  👇
        await page.goto("https://wingify.com/free-trial/");
        
        // fill the email input field with an invalid email address--STEP 2  👇
        let email_Input: Locator = page.locator("//input[@data-qa='page-su-step1-v1-email']")
        await email_Input.fill("abc");

        // click checkbox 1--STEP 3  👇
        let checkbox_1:Locator=page.locator("//*[@id='free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox']");
        await checkbox_1.click();

        // click checkbox 2--STEP 4  👇
        let checkbox_2:Locator=page.locator("//*[@id='free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox']");
        await checkbox_2.click();

        // click free trial button black colour-STEP 5  👇
        await page.locator("//*[@id='free-trial-step1']/div[4]").first().click();

        // check error message is visible and print error --STEP 6  👇
        // this is tricky use Xpath function contains()
        //                 👇
        // using contains() Xpath function
        //let error_Message_Xpath_contains: Locator = page.locator("//div[contains(@class,'invalid-reason')]").first();
        // // using text() Xpath function
        let error_Message_Xpath_text: Locator = page.locator("//div[text()='The email address you entered is incorrect.' ]");
 

        // NOW apply assertion and check whether error message is visvilbe-- STEP 7 👇
         let ERROR_TEXT =  await error_Message_Xpath_text.textContent();
         expect(ERROR_TEXT).toContain("The email address you entered is incorrect.")
         console.log("Message :"+ERROR_TEXT);
         await page.pause();

        

    });

    // NOTE👇
    // Use .first() If you find more than 1 match of element, 
    // this will "ONLY take the first element's Xpath" and ignores the other matches