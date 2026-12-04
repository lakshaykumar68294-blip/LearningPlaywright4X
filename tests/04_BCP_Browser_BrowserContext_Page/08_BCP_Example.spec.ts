import {chromium,Browser, BrowserContext,Page} from 'playwright';

async function run()
{
    // LEVEL 1 : Launch Browser - heaviest operation, do it once per test suite
    let browser : Browser = await chromium.launch({headless: false});
    console.log("Browser Launched", browser);

    // LEVEL 2 : Create Browser Context - do it once per test-fresh session
    // - isolated cookies, cache, storage, etc
    let context : BrowserContext = await browser.newContext();
    console.log("Browser Context Created", context);

    // LEVEL 3 : Create page - do it once per test - tab in the browser context
    let page : Page =await context.newPage();
    console.log("Page Opened!");

    // CLEAN UP : reverse order of creation
    await page.close();
    await context.close();
    await browser.close();
}

run();