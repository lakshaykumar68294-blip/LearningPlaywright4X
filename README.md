# Learning Playwright

A TypeScript learning repository covering Playwright browser automation fundamentals through advanced examples: browser configuration, locators, session storage, custom reporting, multiple-element handling, web tables, pagination, and dropdowns.

## Prerequisites

- Node.js 18 or later
- npm
- Playwright browsers

## Setup

```bash
npm install
npx playwright install
```

Optional environment variables are required for the VWO session-storage setup:

```bash
cp .env-sample .env
```

Update `.env` with your own VWO credentials:

```text
VWO_USER=your-email@example.com
VWO_PASSWORD=your-password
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
npx playwright test tests/09_Multiple_Element_Filter/23_ME_Filter.spec.ts
npx playwright test tests/10_Web_Table/30_GenericPagination_Func.spec.ts
npx playwright test tests/11_WebSelect_DropDowns/33_L2DropDown.spec.ts
npx playwright test tests/11_WebSelect_DropDowns/34_Project7_OrangeHRM.spec.ts
```

Run tests in Playwright UI mode:

```bash
npx playwright test --ui
```

Open the latest HTML report:

```bash
npx playwright show-report
```

Generate and open Allure reports when Allure results are available:

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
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
│   ├── 05_Locators_Commands/
│   ├── 06_Playwright_Default_locators/
│   ├── 07_Session_Storage/
│   ├── 08_Custom_Reporter/
│   ├── 09_Multiple_Element_Filter/
│   ├── 10_Web_Table/
│   └── 11_WebSelect_DropDowns/
├── utils/
│   └── CustomReporter.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .env-sample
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

Additional locator projects include:

- [CURA Health appointment](tests/05_Locators_Commands/13_Project3-cura-health.spec.ts)
- [Login UI selector exercise](tests/05_Locators_Commands/14_Project4-LoginUI-selector.spec.ts)

### 6. Playwright default locators

[`tests/06_Playwright_Default_locators/`](tests/06_Playwright_Default_locators/) practices role-based and semantic locators:

- [VWO login with role and textbox locators](tests/06_Playwright_Default_locators/15_PW-locator-Wingify.spec.ts)
- [CURA appointment flow with role, label, and heading locators](tests/06_Playwright_Default_locators/16_PW-locator-CURA.spec.ts)
- [TTACart locked-user login with accessible locators](tests/06_Playwright_Default_locators/17_PW-locator-TTACart.spec.ts)

These examples prefer stable Playwright locators such as `getByRole`, `getByLabel`, `getByPlaceholder`, and `getByText`.

### 7. Session storage and environment setup

[`tests/07_Session_Storage/`](tests/07_Session_Storage/) covers session reuse and end-to-end shopping flows:

- [VWO environment-variable setup and saved browser state](tests/07_Session_Storage/Session_Storage.setup.spec.ts)
- [Wingify dashboard session reuse](tests/07_Session_Storage/18_TestWingifyDashboard.spec.ts)
- [BrowserStack demo sign-in, checkout, and order verification](tests/07_Session_Storage/19_BrowserStack_automate.spec.ts)

The setup loads credentials with `dotenv` and writes `user-session.json` using `context.storageState()`. Keep real credentials out of Git and use `.env-sample` as the template.

### 8. Custom reporter and test steps

[`tests/08_Custom_Reporter/`](tests/08_Custom_Reporter/) contains a locked-user TTACart test that uses:

- `test.step()` for named execution steps
- Screenshots, video, and trace attachments
- Console logging and alert validation
- The custom TTA HTML reporter from [`utils/CustomReporter.ts`](utils/CustomReporter.ts)

The custom reporter generates real-time report files in `tta-report/` and also captures test steps, logs, screenshots, video, traces, flaky results, and AI/self-heal attachments where available.

### 9. Multiple-element handling

[`tests/09_Multiple_Element_Filter/`](tests/09_Multiple_Element_Filter/) demonstrates several ways to work with multiple elements:

- [`21_ME_all_methods.spec.ts`](tests/09_Multiple_Element_Filter/21_ME_all_methods.spec.ts) uses `allInnerTexts()`, `all()`, `getAttribute()`, and loops.
- [`22_ME_Footer.spec.ts`](tests/09_Multiple_Element_Filter/22_ME_Footer.spec.ts) collects and inspects footer links.
- [`23_ME_Filter.spec.ts`](tests/09_Multiple_Element_Filter/23_ME_Filter.spec.ts) uses `locator.filter()` instead of a loop for direct selection.

### 10. Web tables and pagination

[`tests/10_Web_Table/`](tests/10_Web_Table/) covers static and dynamic table data:

- [Iterating table rows and columns](tests/10_Web_Table/24_WT.spec.ts)
- [Filtering a Playwright web table row](tests/10_Web_Table/25_WT_PW_Filter.spec.ts)
- [Selecting a checkbox in a matching table row](tests/10_Web_Table/26_Project5_WebTable.spec.ts)
- [Finding an employee across pages](tests/10_Web_Table/27_Project6_WebTable.spec.ts)
- [Reading all rows from a table](tests/10_Web_Table/28_WT.spec.ts)
- [Searching paginated rows and reading cell values](tests/10_Web_Table/29_WT_Pagination.spec.ts)
- [Reusable `findRowByName()` pagination helper](tests/10_Web_Table/30_GenericPagination_Func.spec.ts)

### 11. Dropdowns and select-boxes

[`tests/11_WebSelect_DropDowns/`](tests/11_WebSelect_DropDowns/) covers native and custom dropdown patterns:

- [Native HTML `<select>` with `selectOption()`](tests/11_WebSelect_DropDowns/31_DropDown.spec.ts)
- [Level-1 custom dropdown](tests/11_WebSelect_DropDowns/32_L1DropDown.spec.ts)
- [Single, multi, creatable, and async custom select-boxes](tests/11_WebSelect_DropDowns/33_L2DropDown.spec.ts)
- [OrangeHRM employee search and deletion through a paginated table](tests/11_WebSelect_DropDowns/34_Project7_OrangeHRM.spec.ts)

## Project configuration

[playwright.config.ts](playwright.config.ts) contains the shared configuration:

- The `tests` directory is the test root
- Tests run in parallel
- Chromium Desktop is the configured browser project
- List, HTML, Allure, and custom TTA reporters are enabled
- Traces are collected when a test is retried
- Screenshots and videos are captured
- Tests run in headless Chromium mode
- CI mode retries failed tests twice and uses one worker
- `CI=true` prevents use of `test.only`
