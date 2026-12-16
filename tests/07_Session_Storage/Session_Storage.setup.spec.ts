import {chromium,test as setup} from '@playwright/test';
import dotenv from 'dotenv';
import * as path from 'path';   // add this with your other imports at the top

dotenv.config({ path: path.resolve(__dirname, '../../.env') });
//dotenv.config() opens the .env file, reads the values such as the username and password from it ,
//  and loads them into process.env 
// .env is the file name, and dotenv is the package that reads it.


function requireEnv(name:string) : string
{
    const value = process.env[name];
    return value!;
    //The process.env property returns an object containing the user environment.
}

 const VWO_USER = requireEnv("VWO_USER");
 const VWO_PASSWORD  = requireEnv("VWO_PASSWORD");

async function saveSession()
{
    let browser = await chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto("https://app.wingify.com/#/login");

    await page.fill("#login-username",VWO_USER);
    await page.fill("#login-password",VWO_PASSWORD);

    await page.click("#js-login-btn");

    await page.waitForURL(/#\/(dashboard|home)/, { timeout: 15000 });
    //Waits for the main frame to navigate to the given URL.
    // Yes, that's right. 
    // waitForURL pauses the test until the browser's current URL matches your pattern.
    //  Once it matches, the test continues to the next line.

    await context.storageState({path : "./user-session.json"});
    console.log("Session saved to user-session.json ✅")

    await browser.close();
} 

//saveSession();
 setup('setup login', async ({ page, context }) => {
  await page.goto('https://app.wingify.com/#/login');
  await page.fill('#login-username', process.env.VWO_USER!);
  await page.fill('#login-password', process.env.VWO_PASSWORD!);
  await page.click('#js-login-btn');
  await page.waitForURL(/#\/(dashboard|home)/, { timeout: 15000 });

  await context.storageState({ path: './user-session.json' });
});
