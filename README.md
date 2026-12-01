# Playwright Practice

A collection of Playwright browser automation examples using TypeScript.

## Index

| Example | File | Demonstrates |
| --- | --- | --- |
| Playwright test title check | [tests/01_example.spec.ts](./tests/01_example.spec.ts) | Basic `@playwright/test` setup, navigation, and page title assertion |
| Multiple browser contexts | [tests/02_multiple_context.ts](./tests/02_multiple_context.ts) | Using separate user contexts and opening pages in Chromium |
| Standalone browser script | [tests/03_old_playwright.ts](./tests/03_old_playwright.ts) | Launching Chromium, creating a context and page, reading the title, and cleanup |
| The Testing Academy title check | [tests/04_tta_verify.spec.ts](./tests/04_tta_verify.spec.ts) | Navigating to an external site and verifying its title |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm

## Commands

### Install Node.js

Node.js is required to run npm and Playwright.

```powershell
node --version
```

npm (Node Package Manager) is used to download predefined frameworks and libraries.

```powershell
npm --version
```

Install the latest project dependencies:

```powershell
npm install
```

### Install TypeScript

```powershell
npm install -g typescript
```

### Install Playwright

```powershell
npm init playwright@latest
npx playwright install
```

Check the installed Playwright version:

```powershell
npx playwright --version
```

### Run tests

Run all tests in headless mode:

```powershell
npx playwright test
```

Run all tests with browsers opened:

```powershell
npx playwright test --headed
```

Run one specific test file:

```powershell
npx playwright test <filename> --headed
```

For example:

```powershell
npx playwright test tests/01_example.spec.ts --headed
npx playwright test tests/04_tta_verify.spec.ts --headed
```

Run a test file in only one browser:

```powershell
npx playwright test <filename> --project=chromium
```

Run multiple test files:

```powershell
npx playwright test <filename> <filename>
```

For example:

```powershell
npx playwright test tests/01_example.spec.ts tests/04_tta_verify.spec.ts
```

Run tests by test title:

```powershell
npx playwright test -g "Test title"
```

This runs tests whose title matches the provided title or text.

### View reports and run interactively

Open the HTML report:

```powershell
npx playwright show-report
```

Open the Playwright UI window:

```powershell
npx playwright test --ui
```

Run a test file in debug mode:

```powershell
npx playwright test <filename> --debug
```

### Run a TypeScript file in the terminal

```powershell
tsc <file name>.ts --ignoreConfig
```

## Examples

### 1. Basic title verification

Uses Playwright Test fixtures to open a page and verify its title.

```typescript
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

Source: [tests/01_example.spec.ts](./tests/01_example.spec.ts)

### 2. Multiple browser contexts

Creates independent contexts for an admin and a viewer, each with its own page.

```typescript
import { chromium } from "playwright";

async function multiUserTest() {
  const browser = await chromium.launch({ headless: false });

  const adminContext = await browser.newContext();
  const adminPage = await adminContext.newPage();
  await adminPage.goto("https://app.vwo.com/login");

  const viewerContext = await browser.newContext();
  const viewerPage = await viewerContext.newPage();
  await viewerPage.goto("https://app.vwo.com/login");

  await adminContext.close();
  await viewerContext.close();
  await browser.close();
}

multiUserTest();
```

Source: [tests/02_multiple_context.ts](./tests/02_multiple_context.ts)

### 3. Standalone browser automation

Demonstrates a complete browser lifecycle: launch, context, page, navigation, title retrieval, and cleanup.

```typescript
import { chromium, Browser, BrowserContext, Page } from "playwright";

async function run() {
  const browser: Browser = await chromium.launch({ headless: false });
  const context: BrowserContext = await browser.newContext();
  const page: Page = await context.newPage();

  await page.goto("https://example.com");
  console.log("Title:", await page.title());

  await page.close();
  await context.close();
  await browser.close();
}

run();
```

Source: [tests/03_old_playwright.ts](./tests/03_old_playwright.ts)

### 4. External site title verification

Uses a Playwright test to navigate to The Testing Academy and verify the document title.

```typescript
import { test, expect } from '@playwright/test';

test('Verify the TheTestingAcademy works', async ({ page }) => {
  await page.goto("https://sdet.live");
  await expect(page).toHaveTitle("Learn Software Testing &amp; Test Automation");
});
```

Source: [tests/04_tta_verify.spec.ts](./tests/04_tta_verify.spec.ts)

## Project Structure

```text
.
|-- package.json
|-- playwright.config.ts
|-- README.md
`-- tests/
    |-- 01_example.spec.ts
    |-- 02_multiple_context.ts
    |-- 03_old_playwright.ts
    `-- 04_tta_verify.spec.ts
```

## Configuration

The shared configuration is in [playwright.config.ts](./playwright.config.ts).

- Test directory: `./tests`
- Browser: Chromium desktop
- HTML reporter: enabled
- Fully parallel: enabled
- Trace: collected on the first retry

For additional browsers or device profiles, uncomment the relevant project entries in the configuration file.
