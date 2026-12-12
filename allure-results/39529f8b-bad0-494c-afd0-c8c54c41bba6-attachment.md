# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Default_locators\15_PW-locator-Wingify.spec.ts >> Verify the Wingify login page
- Location: tests\06_Playwright_Default_locators\15_PW-locator-Wingify.spec.ts:3:1

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://app.vwo.com/#/login", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | 
  3  | test('Verify the Wingify login page',async({page})=>
  4  | {
> 5  |     page.goto("https://app.vwo.com/#/login");
     |          ^ Error: page.goto: Test ended.
  6  |     let username = page.getByRole('textbox',{name: "Email address"});
  7  |     await username.fill("admin@vwo.com");
  8  | 
  9  |     let password = page.getByRole('textbox', { name: 'Password' });
  10 |     await password.fill("1234");
  11 | 
  12 |     let sign_in = page.getByRole('button', { name: 'Sign in', exact: true });
  13 |     await sign_in.click();
  14 |     await page.pause();
  15 | 
  16 | });
```