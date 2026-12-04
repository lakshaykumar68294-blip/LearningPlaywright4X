import { test, expect } from '@playwright/test';

// default test -  👇
// We will be using this most of the time 
test('Verify',async({page})=> {});


// test.skip() -  👇
// Skips the test and does not execute it.
test.skip('checkout with PayPal', async ({ page }) => 
{
   // never executes
});

// test.fixme() -  👇
// Marks the test as "needs fixing" and skips it.
test.fixme('upload 2GB file', async () =>
{
  // skipped, but flagged as "needs fixing"
});

// test.fail() -  👇
// Runs the test and expect it to fail. 
// If the test fails, it passes.
// If the test unexpectedly passes,it gives an error 
// Playwright marks it as failed with the message "Expected to fail, but passed" 
test.fail('cart total is wrong, BUG-451', async () => 
{
  expect(90).toBe(100);   // actually returns 90
});

// test.slow() -  👇
// Marks the test as slow, which increases the timeout for the test. 
// This is useful for tests that are expected to take longer than usual.    
test('full regression report', async () => 
{
  test.slow();
  console.log(test.info().timeout);   // 90000 instead of 30000
});

// test.only() -  👇
// Use test.only(...) temporarily to focus a test; remove .only before committing.
// Runs only this test and skips all other tests in the file. 
// This is useful for focusing on a specific test during development or debugging.
test.only('login as Pramod', async ({ page }) => 
{
  // only this test runs, everything else in the file is ignored
});


