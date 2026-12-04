import {test,expect} from '@playwright/test';

// test.describe👇
// 1. test.describe() is used to group the tests
// 2. test.describe() is used to give a name to the group of tests   
// 3. describe also provides the Functionality to define the sequence of execution 
// by using desribe.serial and describe.parallel.

test.describe('Login Scenarios' ,()=>
{

test('Valid login credentials',async({page}) =>
    {
       await page.goto("https://app.thetestingacademy.com")
    });
test('In-Valid login credentials',async({page}) =>
    {
       await page.goto("https://app.thetestingacademy.com")
    });
test.fixme('checkout page',async({page}) =>
   {
      // donot run and label it as "needs to fixed"
   });
test.skip('checkout Page',async({page}) =>
    {
       //  never runs 
    });  
});

