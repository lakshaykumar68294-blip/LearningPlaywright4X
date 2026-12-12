# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 02_Test_Annotations\05_TTA-Annotations.spec.ts >> cart total is wrong, BUG-451
- Location: tests\02_Test_Annotations\05_TTA-Annotations.spec.ts:27:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 100
Received: 90
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | // default test -  👇
  4  | // We will be using this most of the time 
  5  | test('Verify',async({page})=> {});
  6  | 
  7  | 
  8  | // test.skip() -  👇
  9  | // Skips the test and does not execute it.
  10 | test.skip('checkout with PayPal', async ({ page }) => 
  11 | {
  12 |    // never executes
  13 | });
  14 | 
  15 | // test.fixme() -  👇
  16 | // Marks the test as "needs fixing" and skips it.
  17 | test.fixme('upload 2GB file', async () =>
  18 | {
  19 |   // skipped, but flagged as "needs fixing"
  20 | });
  21 | 
  22 | // test.fail() -  👇
  23 | // Runs the test and expect it to fail. 
  24 | // If the test fails, it passes.
  25 | // If the test unexpectedly passes,it gives an error 
  26 | // Playwright marks it as failed with the message "Expected to fail, but passed" 
  27 | test.fail('cart total is wrong, BUG-451', async () => 
  28 | {
> 29 |   expect(90).toBe(100);   // actually returns 90
     |              ^ Error: expect(received).toBe(expected) // Object.is equality
  30 | });
  31 | 
  32 | // test.slow() -  👇
  33 | // Marks the test as slow, which increases the timeout for the test. 
  34 | // This is useful for tests that are expected to take longer than usual.    
  35 | test('full regression report', async () => 
  36 | {
  37 |   test.slow();
  38 |   console.log(test.info().timeout);   // 90000 instead of 30000
  39 | });
  40 | 
  41 |  test('login as Pramod', async ({ page }) =>
  42 |   {
  43 | 
  44 |   });
  45 | 
  46 | // test.only() -  👇
  47 | // Use test.only(...) temporarily to focus a test; remove .only before committing.
  48 | // Runs only this test and skips all other tests in the file. 
  49 | // This is useful for focusing on a specific test during development or debugging.
  50 | //
  51 | 
  52 | 
  53 | 
```