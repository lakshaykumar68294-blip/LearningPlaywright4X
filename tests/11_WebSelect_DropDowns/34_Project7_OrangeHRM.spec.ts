import{test,expect} from '@playwright/test';
import { error } from 'console';

test('Find,Search and Delete emoplyee on oragneHRM',async({page})=>{

   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
   
   await page.getByPlaceholder('Username').fill('Admin');
   await page.getByPlaceholder('Password').fill('admin123');
   await page.getByRole('button',{name:'Login'}).click();

   await page.getByRole('link',{name:'PIM'}).click();
   await page.getByRole('button',{name:'Add'}).click();

await page.getByRole('heading',{name:'Add Employee'}).click();
   await page.getByPlaceholder('First Name').fill('Suresh');
   await page.getByPlaceholder('Last Name').fill('Singh');
   await page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input').fill('0987');
   await page.getByRole('button',{name:'Save'}).click();

    await page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[2]').click();
  // await page.locator('.oxd-main-menu-item active').click();


 // PAGINATION

   while(true)
    {

   const row = page.locator('.oxd-table-body.oxd-card-table-body').filter({hasText:'5566'});
   if(await row.count())
    {
        await row.locator('.oxd-icon.bi-trash').click();
        await page.locator('.oxd-button.oxd-button--medium.oxd-button--label-danger.orangehrm-button-margin').click();
        break;
    }


    const Next_button = page.locator('.oxd-icon.bi-chevron-right').first();
    if(await Next_button.isDisabled())
        {
            throw new Error("Record no found");
        }
    await Next_button.click();
    //await page.locator('.oxd-icon.bi-trash').click();
   }

  


});