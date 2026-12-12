# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Default_locators\17_TTA-Cart-login.spec.ts >> Verify error message on TTA Cart
- Location: tests\06_Playwright_Default_locators\17_TTA-Cart-login.spec.ts:3:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('alert')
Expected substring: "Epic sadface: Sorry, this user has been locked out."
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByRole('alert') with timeout 5000ms
  - waiting for getByRole('alert')

```

```yaml
- heading "TTACart" [level=1]
- textbox "Username"
- textbox "Password"
- button "Login"
- heading "Accepted usernames are:" [level=4]
- paragraph: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
- heading "Password for all users:" [level=4]
- paragraph: tta_secret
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
  8  |         let user_name = page.getByPlaceholder('Username');
  9  |         await user_name.fill('locked_out_user');
  10 | 
  11 |         let password = page.getByPlaceholder('Password');
  12 |         await password.fill('tta_secret');
  13 | 
  14 |         let login = page.getByText('Login');
  15 |         await login.click();
  16 | 
  17 |         let ERROR_Msg = page.getByRole("alert",{exact : true});
> 18 |         await expect(ERROR_Msg).toContainText("Epic sadface: Sorry, this user has been locked out.");
     |                                 ^ Error: expect(locator).toContainText(expected) failed
  19 | 
  20 |         console.log(ERROR_Msg);
  21 |         await page.pause();
  22 | 
  23 |     });
```