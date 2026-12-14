import {test,expect} from '@playwright/test';

test.use({

     storageState : "user-session.json",
     screenshot : "only-on-failure"
});


test("Go directly to Dashboard- Test1",async({page})=>
{

    await page.goto("https://app.wingify.com/#/dashboard?accountId=1316886")
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded - no login needed ✅");
    await page.pause();

});

// test("go directly to dashboard2 — Test2", async ({ page }) => 
// {
//     await page.goto("https://app.wingify.com/#/dashboard?accountId=1281316");
//     await expect(page).toHaveURL(/dashboard/);
//     console.log("Dashboard loaded — no login needed ✅");
//     await page.waitForTimeout(3000);
// });

// test("go directly to dashboard3 — Test3", async ({ page }) => 
// {
//     await page.goto("https://app.wingify.com/#/dashboard?accountId=1281316");
//     await expect(page).toHaveURL(/dashboard/);
//     console.log("Dashboard loaded — no login needed ✅");
//     await page.waitForTimeout(3000);
// });

// When I run these test cases Only "one has opened the dashboard" and "other two has login interface open".
//  This is because VWO  does not allow parallel execution of sessions but sequentially you can run . 
// And this varies from site to site.