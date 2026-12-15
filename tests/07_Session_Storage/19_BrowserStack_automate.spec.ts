import {test,expect} from '@playwright/test';

test('Verify your order is placed successfully',async({page})=>{

    
// STEP-1
     await page.goto('https://bstackdemo.com/signin');    
// STEP-2
       await page.getByText('Select Username').click();
       await page.getByText('demouser', { exact: true }).click();
 // STEP-3 
       await page.getByText('Select Password').click();
       await page.getByText('testingisfun99',{exact : true}).click();
 // STEP-4  
       await page.getByRole('button',{name:'Log In'}).click();
// STEP-5
       await page.locator('[id="1"]').getByText('Add to cart').click();    
// STEP-6
       await page.getByText('Checkout').click();
//STEP-7
         
        await page.getByRole('textbox', { name: 'First Name' }).click();
        await page.getByRole('textbox', { name: 'First Name' }).fill('Rahul');

        await page.getByRole('textbox', { name: 'Last Name' }).click();
        await page.getByRole('textbox', { name: 'Last Name' }).fill('Kumar');

        await page.getByRole('textbox', { name:  'Address'}).click();
        await page.getByRole('textbox', { name: 'Address' }).fill('H.no 123 mumbai street');

        await page.getByRole('textbox', { name: 'State/Province' }).click();
        await page.getByRole('textbox', { name: 'State/Province' }).fill('Maharashtra');

        
        await page.getByRole('textbox', { name: 'Postal Code' }).click();
        await page.getByRole('textbox', { name: 'Postal Code' }).fill('121212');

 // SUMBIT ADDRESS
         await page.getByRole('button', { name: 'Submit' }).click();
    

//  CHECK ORDER IS PLACED
    let message = await page.getByText('Your Order has been successfully placed.').textContent();
    console.log(message);

    expect(message).toEqual('Your Order has been successfully placed.');
      
// CHECK ORDER IS VISIBLE IN ORDER SUMMARY
    await page.waitForTimeout(5000);
    await expect(page.getByAltText('iPhone 12')).toBeVisible();


});