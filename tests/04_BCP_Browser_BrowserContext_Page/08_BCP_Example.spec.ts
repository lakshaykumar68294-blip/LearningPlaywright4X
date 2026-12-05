import { chromium, Browser, BrowserContext, Page } from 'playwright';

async function run() {
  // Launch the browser in headless mode
  const browser: Browser = await chromium.launch({
    headless: true,
  });
  console.log("Browser Launched");

  const context: BrowserContext = await browser.newContext();
  console.log("Browser Context Created");

  const page: Page = await context.newPage();
  console.log("Page Opened!");

  // Clean up in reverse order of creation
  await page.close();
  await context.close();
  await browser.close();
}

run();