# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Default_locators\17_TTA-Cart-login.spec.ts >> Verify error message on TTA Cart
- Location: tests\06_Playwright_Default_locators\17_TTA-Cart-login.spec.ts:3:1

# Error details

```
Error: page.goto: net::ERR_ABORTED at https://app.thetestingacademy.com/playwright/ttacart/
Call log:
  - navigating to "https://app.thetestingacademy.com/playwright/ttacart/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "TTACart" [level=1] [ref=e3]
  - generic [ref=e5]:
    - textbox "Username" [ref=e7]
    - textbox "Password" [ref=e9]
    - button "Login" [ref=e10] [cursor=pointer]
  - generic [ref=e11]:
    - generic [ref=e12]:
      - heading "Accepted usernames are:" [level=4] [ref=e13]
      - paragraph [ref=e14]: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
    - generic [ref=e15]:
      - heading "Password for all users:" [level=4] [ref=e16]
      - paragraph [ref=e17]: tta_secret
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | 
  3  | test('Verify error message on TTA Cart',async({page})=>
  4  |     {
  5  | 
  6  |         page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
  7  | 
  8  |         
> 9  |             await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
     |                        ^ Error: page.goto: net::ERR_ABORTED at https://app.thetestingacademy.com/playwright/ttacart/
  10 | 
  11 |             let username = page.getByPlaceholder("Username",{exact :true});
  12 |             await username.fill("locked_out_user");
  13 | 
  14 |             let password = page.getByRole("textbox",{name: "Password"});
  15 |             await password.fill("tta_secret");
  16 | 
  17 |             let button = page.getByRole('button', { name : "Login"});
  18 |             await button.click();
  19 | 
  20 |             let error_msg = await page.getByRole("alert").textContent();
  21 |             console.log(error_msg);
  22 | 
  23 |             expect(error_msg).toEqual('Epic sadface: Sorry, this user has been locked out.');
  24 | 
  25 | 
  26 | 
  27 |     });
```