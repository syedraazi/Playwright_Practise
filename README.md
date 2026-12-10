# Playwright Practice

A collection of TypeScript examples for learning Playwright test setup, browser automation, test annotations, code generation, browser contexts, locators, and navigation.

## Practice Topics

| Topic | File | Simple Explanation |
| --- | --- | --- |
| Basic Playwright test | [01_example.spec.ts](./01_tests/01_example.spec.ts) | This example opens the Playwright website and checks whether the page title contains "Playwright". It demonstrates the basic `test` and `expect` APIs. |
| Multiple browser contexts | [02_multiple_context.ts](./01_tests/02_multiple_context.ts) | This standalone script creates separate admin and viewer browser contexts. Each context has its own cookies and session, so the two sessions remain independent. |
| Standalone browser lifecycle | [03_old_playwright.ts](./01_tests/03_old_playwright.ts) | This script launches Chromium, creates a context and page, opens a website, and reads the page title. It closes the page, context, and browser in reverse order for clean resource cleanup. |
| External title verification | [04_tta_verify.spec.ts](./01_tests/04_tta_verify.spec.ts) | This test navigates to The Testing Academy website and verifies the document title. It shows how to use `page.goto()` together with a Playwright title assertion. |
| Test annotations | [06_TTA_Annotations.spec.ts](./02_Test_Annotations/06_TTA_Annotations.spec.ts) | This file demonstrates `skip`, `only`, `fail`, `fixme`, and `slow` annotations. These annotations control test execution, report known failures, and mark tests that need attention. |
| Test groups with `describe` | [07_TTA_Describe.spec.ts](./02_Test_Annotations/07_TTA_Describe.spec.ts) | This example groups related login and checkout scenarios under `test.describe()`. Grouping makes the test report easier to read and keeps related tests organized. |
| Playwright Codegen example | [05_TTA_Cart_Codegen.spec.ts](./03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts) | This test is based on interactions recorded with Playwright Codegen. It opens the TTACart login page, enters credentials, and verifies an error message after a failed login. |
| Browser, Context, and Page | [08_BCP_Example.spec.ts](./04_BCP_Browser_BrowserContext_Page/08_BCP_Example.spec.ts) | This standalone example explains the Playwright hierarchy: Browser contains contexts, and each context contains pages. It launches Chromium, creates a context and page, and closes everything during cleanup. |
| Viewport and device contexts | [09_TC_TTA_Cart_FullHD_iPhone.spec.ts](./04_BCP_Browser_BrowserContext_Page/09_TC_TTA_Cart_FullHD_iPhone.spec.ts) | These tests open VWO with a Full HD desktop configuration and an iPhone-style mobile context. They demonstrate custom viewports, locale, timezone, geolocation, user agent, touch, and device scale settings. |
| Navigation and page options | [10_TC_Navigation.spec.ts](./05_Locator_Commands/10_TC_Navigation.spec.ts) | This test navigates to a page with a custom timeout, load wait state, and referrer header. It demonstrates how to configure navigation behavior when opening a URL. |
| TTACart heading exercise | [01_TTACart_Heading.spec.ts](./Exercise/01_TTACart_Heading.spec.ts) | This practice test logs in to TTACart with the supplied credentials. It verifies that the primary header displays the expected "TTACart" text. |

## Prerequisites

- Node.js 18 or later and npm
- A supported Playwright browser (this project is configured for Chromium)
- Java and a correctly configured `JAVA_HOME` only if you want to use Allure

## Setup (first time)

1. Open PowerShell in the project folder (the folder containing `package.json`).
2. Install the project dependencies:

   ```powershell
   npm install
   ```

3. Install the Chromium browser used by this project:

   ```powershell
   npx playwright install chromium
   ```

4. Confirm Playwright is installed:

   ```powershell
   npx playwright --version
   ```

### Java setup for Allure (once per machine)

The custom reporter does not need Java. Allure needs a Java JDK and a valid `JAVA_HOME`.
In PowerShell, check Java with:

```powershell
java -version
```

If `JAVA_HOME` is missing or points to a folder that does not exist, set it for the
current PowerShell window. Replace the example path with the folder where your JDK is
installed. `JAVA_HOME` should point to the JDK folder itself, not its `bin` folder.

```powershell
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-<your-version>"
$env:Path = "$env:JAVA_HOME\bin;$env:Path"
java -version
```

## Run tests

Choose which reporter to use for each run. The commands below run all tests; add a
test file or Playwright option after `--` to narrow the run.

### Option 1: Custom HTML report

Run all tests:

```powershell
npm run test:custom
```

Run one test file in Chromium:

```powershell
npm run test:custom -- Exercise/04_Student_Login.spec.ts --project=chromium
```

After a successful run, open the report history page. It links to each generated
timestamped report:

```powershell
Invoke-Item .\tta-report\history.html
```

Custom reports are saved in `tta-report\`.

### Option 2: Allure report

Run all tests with Allure:

```powershell
npm run test:allure
```

Run one test file in Chromium with Allure:

```powershell
npm run test:allure -- Exercise/04_Student_Login.spec.ts --project=chromium
```

Playwright writes Allure result data into `allure-results\`. To build and open the
interactive Allure report, run:

```powershell
npx allure serve allure-results
```

The Allure command starts a local report server and opens the report in your browser.
If you prefer to generate a report folder instead, run:

```powershell
npm run allure:generate
npm run allure:open
```

### Useful Playwright options

Pass options after `--`. For example, run with a visible browser:

```powershell
npm run test:custom -- --headed
```

Run tests in a topic folder or match a test title:

```powershell
npm run test:custom -- 02_Test_Annotations
npm run test:custom -- -g "Verify"
```

The same options work with `test:allure` when you want Allure output.

## Reports and debugging

Open the interactive Playwright UI:

```powershell
npx playwright test --ui
```

Debug a test file:

```powershell
npx playwright test 05_Locator_Commands/10_TC_Navigation.spec.ts --debug
```

Run a standalone TypeScript script (requires the TypeScript compiler):

```powershell
tsc 01_tests/03_old_playwright.ts --ignoreConfig
node 01_tests/03_old_playwright.js
```

## Project Structure

```text
.
├── 01_tests/
│   ├── 01_example.spec.ts
│   ├── 02_multiple_context.ts
│   ├── 03_old_playwright.ts
│   └── 04_tta_verify.spec.ts
├── 02_Test_Annotations/
│   ├── 06_TTA_Annotations.spec.ts
│   └── 07_TTA_Describe.spec.ts
├── 03_Playwright_Codegen/
│   └── 05_TTA_Cart_Codegen.spec.ts
├── 04_BCP_Browser_BrowserContext_Page/
│   ├── 08_BCP_Example.spec.ts
│   └── 09_TC_TTA_Cart_FullHD_iPhone.spec.ts
├── 05_Locator_Commands/
│   └── 10_TC_Navigation.spec.ts
├── Exercise/
│   └── 01_TTACart_Heading.spec.ts
├── utils/
│   └── CustomReporter.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Configuration

[playwright.config.ts](./playwright.config.ts) defines the shared Playwright settings.

- Default browser project: Chromium
- Default reporter: Custom HTML (`utils/CustomReporter.ts`); choose Allure for a run with `npm run test:allure`
- Fully parallel test execution: enabled
- Retry count: two retries on CI and none locally
- Worker count: one on CI and automatic locally
- Trace collection: when retrying the first failed attempt
