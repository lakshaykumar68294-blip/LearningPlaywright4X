import {test,expect} from '@playwright/test';

test('Fetch all rows data from a Given Table',async({page})=>{

    await page.goto('https://awesomeqa.com/webtable1.html');

    const rows = page.locator("//table[summary='Sample Table']/tbody/tr");
    const RowCount = await rows.count();//4

    for(let i=0;i < RowCount;i++)
        {
            const RowData = await rows.nth(i).locator('td').allInnerTexts();
            console.log(`Row ${i + 1}:`,RowData);
        }


});