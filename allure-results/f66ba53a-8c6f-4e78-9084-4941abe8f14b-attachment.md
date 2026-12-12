# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Default_locators\17_TTA-Cart-login.spec.ts >> Verify error message on TTA Cart
- Location: tests\06_Playwright_Default_locators\17_TTA-Cart-login.spec.ts:3:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('textbox', { name: 'user-name' })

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
  8  |         let user_name = page.getByRole('textbox',{name: 'user-name'});
> 9  |         await user_name.fill("locked_out_user");
     |                         ^ Error: locator.fill: Target page, context or browser has been closed
  10 | 
  11 |         let password = page.getByPlaceholder('Password');
  12 |         await password.fill("tta_secret");
  13 | 
  14 |         let login = page.getByText("Login");
  15 |         await login.click();
  16 | 
  17 |         let ERROR_Msg = page.getByRole("alert",{exact : true});
  18 |         await expect(ERROR_Msg).toContainText("Epic sadface: Sorry, this user has been locked out.");
  19 | 
  20 |         console.log(ERROR_Msg);
  21 | 
  22 |     });
```