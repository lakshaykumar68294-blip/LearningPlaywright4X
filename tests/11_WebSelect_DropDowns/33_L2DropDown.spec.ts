import{test,expect} from '@playwright/test';

test('DropDown Level_2',async({page})=>{

    await page.goto('https://app.thetestingacademy.com/playwright/tables/select-boxes');

// 👇 SINGLE - SEARCHABLE { Click to open. Type to filter the list. Click an option to set a single value. }

    await page.getByTestId('rs-single').click();
    await page.getByText("Cypress").click();

//  👇  Multi — chips with remove,
// Pick multiple options. Each becomes a removable chip with its own X button.    
   
    await page.getByTestId('rs-multi').click();
    await page.getByText("Pytest",{exact:true}).click();
    await page.getByText("JUnit",{exact:true}).click();
    await page.keyboard.press("Escape");

    
// 👇 Creatable multi — type and Enter
    await page.locator("#rs-creatable").click();
    await page.getByText("api-testing", { exact: true }).click();
    await page.getByText("security", { exact: true }).click();
    await page.keyboard.press("Escape");

// 👇 Async — fetched on type
//Type a city name.     
   await page.getByTestId('rs-async').click();
   await page.getByTestId('rs-async-input').fill('del');
   await page.getByRole('option',{name:'Delhi'}).click();
  
   //await page.pause();

});