import{test,expect} from '@playwright/test';

test('Find a given name ',async({page})=>{

     await page.goto('https://app.thetestingacademy.com/playwright/tables/webtable');

    let name:string = "Luca Greco";
    let row;

    while(true)
    {
       // ###### STEP: 1 ######

        row  = page.locator('//*[@id="employees-table"]//tr').filter({hasText:name});
        if(await row.count())
            {
               break;
            }

        // ###### STEP: 2 ######

        const next = page.getByTestId('next-page');
        if(await next.isDisabled())
            {
                throw new Error('Row Not Found !')
            }
        await next.click();


    }

      const mail = await row.locator('td[data-col="email"]').innerText();
      const designation = await row.locator('td[data-col="role"]').innerText();
      const country  = await row.locator('td[data-col="country"]').innerText();

      console.log(mail,designation,country);
      await page.pause();








});