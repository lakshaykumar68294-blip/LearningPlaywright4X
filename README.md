# Learning Playwright

A TypeScript learning repository covering Playwright browser automation fundamentals, test annotations, browser configuration, code generation exercises, locators, and navigation.

## Prerequisites

- Node.js 18 or later
- npm
- Playwright browsers

## Setup

```bash
npm install
npx playwright install
```

## Running tests

Run the complete test suite:

```bash
npx playwright test
```

List the discovered tests without running them:

```bash
npx playwright test --list
```

Run one test file:

```bash
npx playwright test tests/01_Playwright_Basics/01_example.spec.ts
npx playwright test tests/05_Locators_Commands/10_TC_Navigation.spec.ts
npx playwright test tests/05_Locators_Commands/11_Project1-vwo.spec.ts
npx playwright test tests/05_Locators_Commands/12_Project2-vwo-freetrial.spec.ts
```

Run tests in Playwright UI mode:

```bash
npx playwright test --ui
```

Open the latest HTML report:

```bash
npx playwright show-report
```

Several examples navigate to external websites and require internet access.

## Repository structure

```text
LearningPlaywright4X/
├── tests/
│   ├── 01_Playwright_Basics/
│   ├── 02_Test_Annotations/
│   ├── 03_Playwright_CodeGen/
│   ├── 04_BCP_Browser_BrowserContext_Page/
│   └── 05_Locators_Commands/
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Learning topics

### 1. Playwright basics

[`tests/01_Playwright_Basics/`](tests/01_Playwright_Basics/) includes:

- [Basic page assertion](tests/01_Playwright_Basics/01_example.spec.ts)
- [Multiple browser contexts](tests/01_Playwright_Basics/02_Multiple_context.ts)
- [Browser, context, and page lifecycle](tests/01_Playwright_Basics/03_normal_pw.ts)
- [Website navigation](tests/01_Playwright_Basics/04_tta-verify.spec.ts)

The diagram below compares Selenium and Playwright's browser automation models,
features, and typical use cases.

![Selenium and Playwright comparison](tests/01_Playwright_Basics/selenium%20VS%20playwright.png)

### 2. Test annotations

[`tests/02_Test_Annotations/`](tests/02_Test_Annotations/) demonstrates:

- [Default, skip, fixme, fail, and slow annotations](tests/02_Test_Annotations/05_TTA-Annotations.spec.ts)
- [Test grouping with `test.describe`](tests/02_Test_Annotations/06_TTA-Describe.spec.ts)

### 3. Code generation

[`tests/03_Playwright_CodeGen/07_TTA_CodeGen.spec.ts`](tests/03_Playwright_CodeGen/07_TTA_CodeGen.spec.ts) contains a code-generated login and cart-flow example.

### 4. Browser, browser context, and page

[`tests/04_BCP_Browser_BrowserContext_Page/`](tests/04_BCP_Browser_BrowserContext_Page/) demonstrates:

- [Browser and context lifecycle](tests/04_BCP_Browser_BrowserContext_Page/08_BCP_Example.spec.ts)
- [Desktop and mobile viewport contexts](tests/04_BCP_Browser_BrowserContext_Page/09_TC_TTAcart_fullHD_iphone.spec.ts)

### 5. Locators and navigation

[`tests/05_Locators_Commands/10_TC_Navigation.spec.ts`](tests/05_Locators_Commands/10_TC_Navigation.spec.ts) demonstrates navigation with custom wait conditions, timeout, and a referrer header.

- [`11_Project1-vwo.spec.ts`](tests/05_Locators_Commands/11_Project1-vwo.spec.ts) demonstrates filling the VWO login form, submitting it, and reading the resulting error notification.
- [`12_Project2-vwo-freetrial.spec.ts`](tests/05_Locators_Commands/12_Project2-vwo-freetrial.spec.ts) demonstrates entering an invalid email on the VWO free-trial form and checking its validation message.

#### Choosing a locator

CSS selectors are concise and readable for direct targeting; XPath is useful
when a locator needs text matching or more complex DOM traversal. Prefer stable
attributes and relative XPath expressions over brittle positional or
document-root paths.

![CSS selectors compared with XPath](tests/05_Locators_Commands/CSS-selector%20vs%20Xpath.png)

![Relative XPath compared with absolute XPath](tests/05_Locators_Commands/Absolute-vs-Relative-Xpath.png)

Use these quick references when writing locator expressions:

![CSS selector cheatsheet](tests/05_Locators_Commands/CSS-Selector-cheatsheet.png)

![XPath cheatsheet](tests/05_Locators_Commands/X-path-cheatsheet.png)

## Project configuration

[playwright.config.ts](playwright.config.ts) contains the shared configuration:

- The `tests` directory is the test root
- Tests run in parallel
- Chromium Desktop is the configured browser project
- HTML reporting is enabled
- Traces are collected when a test is retried
- CI mode retries failed tests twice and uses one worker
- `CI=true` prevents use of `test.only`
