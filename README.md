# Learning Playwright

A collection of Playwright examples written while learning browser automation with TypeScript.

## Prerequisites

- Node.js 18 or later
- npm

## Setup

```bash
npm install
npx playwright install
```

## Running the tests

Run the complete Playwright test suite:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/01_example.spec.ts
npx playwright test tests/04_tta-verify.spec.ts
```

Run tests in an interactive browser UI:

```bash
npx playwright test --ui
```

View the HTML report after a test run:

```bash
npx playwright show-report
```

## Examples

### 1. Basic Playwright test

[`tests/01_example.spec.ts`](tests/01_example.spec.ts) demonstrates the standard Playwright test API:

- Importing `test` and `expect`
- Opening a page through the built-in Playwright fixture
- Navigating to a URL
- Using a web assertion to verify the page title

```typescript
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

### 2. Multiple browser contexts

[`tests/02_Multiple_context.ts`](tests/02_Multiple_context.ts) demonstrates isolated browser sessions:

- Launching Chromium
- Creating separate browser contexts
- Opening a page in each context
- Closing contexts and the browser

```typescript
import { chromium } from 'playwright';

async function multiUserTest() {
  const browser = await chromium.launch({ headless: false });

  const adminContext = await browser.newContext();
  const adminPage = await adminContext.newPage();
  await adminPage.goto('https://app.vwo.com/login');

  const viewerContext = await browser.newContext();
  const viewerPage = await viewerContext.newPage();
  await viewerPage.goto('https://app.vwo.com/login');

  await adminContext.close();
  await viewerContext.close();
  await browser.close();
}

multiUserTest();
```

Browser contexts are useful for testing users who need independent cookies, storage, and login state.

### 3. Launching a browser and navigating

[`tests/03_normal_pw.ts`](tests/03_normal_pw.ts) demonstrates the basic Playwright lifecycle:

- Launching Chromium
- Creating a browser context
- Opening a page
- Navigating to a website
- Reading the page title
- Cleaning up resources in reverse order

```typescript
import { chromium, Browser, BrowserContext, Page } from 'playwright';

async function run() {
  const browser: Browser = await chromium.launch({ headless: false });
  const context: BrowserContext = await browser.newContext();
  const page: Page = await context.newPage();

  await page.goto('https://example.com');
  console.log('Title:', await page.title());

  await page.close();
  await context.close();
  await browser.close();
}

run();
```

### 4. Website navigation test

[`tests/04_tta-verify.spec.ts`](tests/04_tta-verify.spec.ts) demonstrates a Playwright test that navigates to a website:

```typescript
import { test, expect } from '@playwright/test';

test('Verify theTestingAcadmey works', async ({ page }) => {
  await page.goto('https://sdet.live');
});
```

> **Note:** This example navigates to an external website, so it requires internet access.

## Project configuration

[`playwright.config.ts`](playwright.config.ts) contains the shared test configuration:

- Tests are discovered from the `tests` directory
- Tests run in parallel
- Chromium Desktop is enabled as the test project
- HTML reporting is enabled
- Traces are collected for the first retry
- CI runs use retries and one worker
- `CI=true` prevents use of `test.only`

## Repository structure

```text
LearningPlaywright4X/
├── tests/
│   ├── 01_example.spec.ts
│   ├── 02_Multiple_context.ts
│   ├── 03_normal_pw.ts
│   └── 04_tta-verify.spec.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```
