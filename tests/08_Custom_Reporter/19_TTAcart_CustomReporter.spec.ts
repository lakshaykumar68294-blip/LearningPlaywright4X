import {test,expect} from '@playwright/test';

test.use({
      screenshot: 'on',   // attach a PNG for every test, pass or fail
    video: 'on',        // record a .webm for every test
    trace: 'on',        // attach a trace.zip for every test
})

test("TTA Cart locked_out_user",async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");

    await test.step("STEP 1- type username",async() =>{
        await page.getByRole('textbox',{name:'Username'}).fill('locked_out_user');
    });
    await test.step("STEP 2- type password ",async() =>{
       await page.getByRole('textbox',{name:'Password'}).fill('tta_secret');
    });
    await test.step("STEP 3- click login",async() =>{
       await page.getByRole('button',{name:'Login'}).click();
    });

    let ERROR_MSG = await page.getByRole("alert").textContent();
    console.log(ERROR_MSG);

    expect(ERROR_MSG).toEqual("Epic sadface: Sorry, this user has been locked out.");

    //await page.pause();


    // await page.getByRole('textbox',{name:'Username'}).fill('locked_out_user');
    // await page.getByRole('textbox',{name:'Password'}).fill('tta_secret');
    // await page.getByRole('button',{name:'Login'}).click();





});