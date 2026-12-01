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

## Installation

```powershell
npm install
npx playwright install
```

## Running the Test Examples

Run all test files:

```powershell
npx playwright test
```

Run a specific Playwright test:

```powershell
npx playwright test tests/01_example.spec.ts
npx playwright test tests/04_tta_verify.spec.ts
```

Run tests with a visible browser:

```powershell
npx playwright test --headed
```

Open the HTML report:

```powershell
npx playwright show-report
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
