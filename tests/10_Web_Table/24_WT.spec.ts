import {test,expect} from '@playwright/test';
// "STATIC X PATH" 👇
//  //table[@id = "customers"]/tbody/tr[5]/td[2]/following-sibling :: td



test('Verify the Webtable Example 1',async({page})=>{

//   ----- " DYNAMIC X PATH" -----
    await page.goto('https://awesomeqa.com/webtable.html');

    const firstPart = "//table[@id = 'customers']/tbody/tr[";
    const secondPart = "]/td[";
    const thirdPart = "]"

    const rows = await page.locator(" //table[@id = 'customers']/tbody/tr").count();//7
    const cols = await page.locator("//table[@id = 'customers']/tbody/tr[2]/td").count();//3

    for(let i=2; i<=rows;i++){
        for(let j= 1;j<= cols;j++){

            const dynamicPath = `${firstPart}${i}${secondPart}${j}${thirdPart}`;
            const data = await page.locator(dynamicPath).innerText();

            if(data.includes('Helen Bennett'))
                {
                    const countryPath = `${dynamicPath}/following-sibling :: td`;
                    const countryText = await page.locator(countryPath).innerText();
                    console.log("------");
                    console.log(`Helen Bennett is Present in : ${countryText}`);
                }

        }
    }









})