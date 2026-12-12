# Cucumber + Playwright + TypeScript: Revision Notes

## Color key (same color = same step)

| Color | Meaning |
|---|---|
| 🟦 | **Given**: starting point / setup |
| 🟩 | **When**: the action the user does |
| 🟧 | **Then**: the check / expected result |
| 🟪 | Feature file keywords (Feature, Scenario) |
| 🟥 | Important rule, remember this |
| ⬜ | Plain Playwright code inside a step |

---

## The big idea

```
login.feature  (English)   -->   login.steps.ts  (Playwright code)
   1 line of English       =        1 code block
```

- 🟥 **One English line = one code block.**
- 🟥 Many code blocks live **together in one steps file**.
- 🟥 The same block can be **reused** by many scenarios.

| Restaurant | This project |
|---|---|
| Menu in plain English | Feature file |
| Chef who cooks | Step definitions (Playwright code) |
| Opening / closing the kitchen | Hooks (open / close browser) |
| Manager running the schedule | Jenkins |

---

## FILE 1: the test in English: `login.feature`

```gherkin
🟪 Feature: Login

🟪   Scenario: Valid user logs in
🟦     Given I am on the CURA home page
🟩     When I login with username "John Doe" and password "ThisIsNotAPassword"
🟧     Then I should see the "Make Appointment" heading
```

(The emoji are only for color-coding in these notes. Do **not** type them in the real `.feature` file.)

Plain version for the real file:

```gherkin
Feature: Login

  Scenario: Valid user logs in
    Given I am on the CURA home page
    When I login with username "John Doe" and password "ThisIsNotAPassword"
    Then I should see the "Make Appointment" heading
```

---

## FILE 2: the code behind each line: `login.steps.ts`

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

// 🟦 BLOCK 1 (Given): matches: I am on the CURA home page
Given('I am on the CURA home page', async function () {
  await this.page.goto('https://katalon-demo-cura.herokuapp.com/');
});

// 🟩 BLOCK 2 (When): matches: I login with username ... and password ...
When('I login with username {string} and password {string}', async function (username: string, password: string) {
  await this.page.locator('#btn-make-appointment').click();
  await this.page.locator('#txt-username').fill(username);
  await this.page.locator('#txt-password').fill(password);
  await this.page.locator('#btn-login').click();
});

// 🟧 BLOCK 3 (Then): matches: I should see the ... heading
Then('I should see the {string} heading', async function (text: string) {
  await expect(this.page.getByRole('heading', { name: text })).toBeVisible();
});
```

### Shape of every block

```
Keyword( 'the English sentence' , async function () { ...Playwright code... } )
```

- **Keyword**: `Given` / `When` / `Then` (must match the feature file)
- **English sentence**: must match the feature line exactly
- **Code inside**: normal Playwright (`goto`, `click`, `fill`, `expect`)

---

## Line-by-line connection

| 🟪 Feature file line | Runs this block | Values passed in |
|---|---|---|
| 🟦 `Given I am on the CURA home page` | Block 1 | none |
| 🟩 `When I login with username "John Doe" and password "ThisIsNotAPassword"` | Block 2 | `username` = John Doe, `password` = ThisIsNotAPassword |
| 🟧 `Then I should see the "Make Appointment" heading` | Block 3 | `text` = Make Appointment |

🟥 `{string}` = "whatever is inside quotes in the feature file".

---

## Reuse example (the real power of Cucumber)

```gherkin
Scenario: Valid login
🟩  When I login with username "John Doe" and password "ThisIsNotAPassword"

Scenario: Invalid login
🟩  When I login with username "John Doe" and password "wrong123"
```

Both scenarios use the **same** 🟩 Block 2. Only the quoted values change. Write the code once, test many cases.

### Test cases vs code blocks

| File | What's inside |
|---|---|
| `login.feature` | Test cases (Scenarios), each written as Given / When / Then lines |
| `login.steps.ts` | Code blocks, one per **unique** English line |

🟥 Number of test cases and number of code blocks do **not** have to match. Over time you add many scenarios but few new blocks.

---

## Other files (setup only, ignore at first)

| File | Purpose |
|---|---|
| `hooks.ts` | Opens the browser before each test, closes it after |
| `world.ts` | Holds `this.page` so steps can use it |
| `cucumber.js` | Cucumber config (like `playwright.config.ts`) |
| `tsconfig.json` | TypeScript config |
| `Jenkinsfile` | Runs `npm test` automatically in Jenkins |

---

## Commands

```bash
npm test                          # run all scenarios
npx cucumber-js --tags @smoke     # run only scenarios tagged @smoke
```

Watch the browser (PowerShell):

```powershell
$env:HEADLESS="false"; npm test
```

Report location: `reports/cucumber-report.html`

---

## Learning order

1. 🟪 Understand the 2 files (feature + steps)
2. Run it locally with `npm test`
3. Learn hooks and world
4. Add Page Objects (`LoginPage.ts`) and tags (`@smoke`)
5. Jenkins last
