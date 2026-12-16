import{test,expect,Locator} from '@playwright/test';

test('Basic Verify how to handle multiple elements',async({page})=>{

    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

    const rightPanelLinks:string[]  =  await page.locator('a.list-group-item').allInnerTexts();

    console.log(rightPanelLinks.length);

    for(const link of rightPanelLinks)
        {
            console.log(link);
        }
    for(const linkText of rightPanelLinks)  
        {
            if(linkText === "Forgotten Password")
                {
                    await page.getByText(linkText).first().click();
                    // this will click "Forgotten Password"
                }
        }  

      const rightPanelLinks_all = await page.locator('a.list-group-item').all();
      for(const links of  rightPanelLinks_all )
        {
            console.log(await links.getAttribute('href'));
            // this will give value of href attribute of all 13 items like #login,#register,#forgotten-password....

        }
// NOTE : 👇
// Whenever you want to access and locate multiple don't forget to use .all(),.allInnerTexts(),
// .allTextContents() + for loop 

});