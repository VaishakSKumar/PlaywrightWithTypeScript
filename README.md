# Playwright with TypeScript 🎭

A day-by-day learning repository covering two tracks:

1. **TypeScript fundamentals**: language basics through object-oriented programming.
2. **Playwright test automation** with `@playwright/test`: UI automation from locators to data-driven tests, then test organisation (hooks, tags, annotations), reporting (Allure), the Page Object Model with custom fixtures, and API testing.

Each `DayN` folder holds the concepts and lab assignments for that session. Many lab folders also include the original test-case document as a PDF.

---

## 📂 Project Structure

```
PlaywrightWithTypeScript/
├── TypeScript/            # TypeScript language exercises (Day1 – Day8)
├── Playwright/            # Playwright test project
│   ├── tests/             # Test specs, organised by day (Day1 – Day19)
│   │   ├── Day18/
│   │   │   ├── pages/     # Page Object classes (BasePage, HomePage, LoginPage, ...)
│   │   │   ├── fixtures/  # Custom fixtures that inject the page objects
│   │   │   └── tests/     # Specs that use the page-object fixtures
│   │   └── Day19/
│   │       └── JsonFile/  # Request payload for the API tests
│   ├── playwright.config.ts
│   ├── tsconfig.json
│   └── package.json       # @playwright/test, allure-playwright, @types/node, @types/luxon
├── Download/              # Test data & generated files (downloads, storage state, JSON/CSV/XLSX data)
├── package.json           # Shared libs: csv-parse, xlsx, @faker-js/faker, luxon
└── README.md
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| [TypeScript](https://www.typescriptlang.org/) | Language |
| [Playwright Test](https://playwright.dev/) `^1.63` | Browser automation, API testing & test runner |
| Node.js | Runtime |
| [allure-playwright](https://www.npmjs.com/package/allure-playwright) | Allure test reports |
| [csv-parse](https://www.npmjs.com/package/csv-parse) | Reading CSV test data |
| [xlsx](https://www.npmjs.com/package/xlsx) | Reading Excel test data |
| [@faker-js/faker](https://fakerjs.dev/) | Generating random test data |
| [Luxon](https://moment.github.io/luxon/) | Date handling (check-in / check-out dates) |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- Git
- Java (only needed to open Allure reports)

### Installation

```bash
git clone <repo-url>
cd PlaywrightWithTypeScript

# Root dependencies (csv-parse, xlsx, faker, luxon)
npm install

# Playwright project dependencies
cd Playwright
npm install
npx playwright install      # download browser binaries
cd ..
```

---

## ▶️ Running Playwright Tests

> **Important:** run tests from the **repository root**. Several specs use paths relative to the root, such as `./Download/...`, `Playwright/tests/Day11/testdata/...` and `./Playwright/tests/Day19/JsonFile/...`.

```bash
# Run all tests
npx --prefix Playwright playwright test -c Playwright/playwright.config.ts

# Run one day's tests
npx --prefix Playwright playwright test -c Playwright/playwright.config.ts Day19

# Run a single spec file
npx --prefix Playwright playwright test -c Playwright/playwright.config.ts Day19/GetRequest.spec.ts

# Run tests by tag (Day 17)
npx --prefix Playwright playwright test -c Playwright/playwright.config.ts --grep "@smoke"
npx --prefix Playwright playwright test -c Playwright/playwright.config.ts --grep "@regression"

# Run in headed mode / UI mode
npx --prefix Playwright playwright test -c Playwright/playwright.config.ts --headed
npx --prefix Playwright playwright test -c Playwright/playwright.config.ts --ui

# List tests without running them
npx --prefix Playwright playwright test -c Playwright/playwright.config.ts --list
```

### 📊 Allure report

The config uses the **Allure** reporter, which writes raw results to `allure-results/`. To view them as a report (Java required):

```bash
npx -p allure-commandline allure serve allure-results
```

### Configuration highlights (`Playwright/playwright.config.ts`)
- `testDir: ./tests`
- `fullyParallel: true`
- Browser project: **Chromium** (Desktop Chrome). Firefox and WebKit are commented out.
- Reporter: **Allure** (`allure-playwright`, `resultsDir: allure-results`). HTML, line, list, dot, JUnit and JSON reporters are kept as commented-out examples.
- `trace: retain-on-failure`, `screenshot: only-on-failure`, `video: retain-on-failure`
- On CI: `retries: 2`, `workers: 1`, `forbidOnly` enabled

---

## 🎭 Playwright Track: Day-wise Topics

| Day | Topic | Spec files | Practice site(s) |
|---|---|---|---|
| **Day 1** | First test, page title/assertions, Playwright locators (`getByRole`, `getByText`, `getByLabel`, …) | `myFirstTest.spec.ts`, `locatorsPlaywright.spec.ts` | demowebshop.tricentis.com, sdetqa.vercel.app |
| **Day 2** | Locator filters (`filter`, `hasText`, `has`), `data-testid` | `FiltersAssignment.spec.ts` | sdetqa.vercel.app/filters_practice |
| **Day 3** | Form data-entry validation: inputs, radio buttons, checkboxes, submit | `Datavalidation.spec.ts` | sdetqa.vercel.app |
| **Day 4** | Dropdowns (single, multi-select, sorted) and product sorting lab | `DropdownsValidation.spec.ts`, `Lab_BrowserStack.spec.ts` | sdetqa.vercel.app, bstackdemo.com |
| **Day 5** | Auto-suggest dropdowns, Bootstrap/hidden dropdowns, static web tables | `LabExerciseAutomatingAutoSuggestDropdownInFlipkart.spec.ts`, `TC_Bootstrap_Hidden_Dropdown_OrangeHRM.spec.ts`, `TestScenarios_Static_Web_Table.spec.ts` | flipkart.com, OrangeHRM demo, sdetqa.vercel.app |
| **Day 6** | Web table with CRUD validation | `WebTable_With_CRUD_Validation.spec.ts` | sdetqa.vercel.app |
| **Day 7** | Dynamic web tables, pagination tables | `DynamicWebTablesTestCases.spec.ts`, `PageNationWebTables.spec.ts` | sdetqa.vercel.app, datatables.net |
| **Day 8** | End-to-end flight booking lab | `Lab_Flight_Booking.spec.ts` | (see spec) |
| **Day 9** | Date pickers (navigation, select, date range), dummy ticket booking | `TC_SdetqaDatePicker.spec.ts`, `Lab_Book_A_Dummy_Flight_Ticket.spec.ts` | sdetqa.vercel.app, dummyticket.com |
| **Day 10** | JavaScript dialogs (alert, confirm, prompt), Booking.com date picker | `HandleDialog.spec.ts`, `TC_Bookingcom_Date_Picker.spec.ts` | sdetqa.vercel.app, booking.com |
| **Day 11** | File download & PDF open, new tabs/windows, single & multiple file upload | `FileDownload.spec.ts`, `NewTabNewWindowFileUpload.spec.ts` | sdetqa.vercel.app |
| **Day 12** | Mouse actions (click, right-click, hover, double-click), keyboard actions, drag & drop, range slider, scrolling & infinite scroll | `MouseActions.spec.ts`, `KeyboardActions.spec.ts`, `Lab_Assignment_Drag_And_Drop.spec.ts`, `Lab_Automate_A_Price_Range_Slider.spec.ts`, `Scrolling_Page.spec.ts`, `Scroll_Infinite_Page.spec.ts`, `SelectScrollInfinite.spec.ts` | sdetqa.vercel.app, guru99, gotranscript.com, worldometers.info, booksbykilo.in |
| **Day 13** | SVG elements and Shadow DOM | `SVG_ShadowDOM.spec.ts` | sdetqa.vercel.app |
| **Day 14** | Frames and nested iframes (inputs, radio, checkbox, embedded Google Form) | `Lab_Assignement_Handling_Frames.spec.ts` | ui.vision/demo/webtest/frames |
| **Day 15** | Cookies, local storage and session storage; saving and re-using `storageState` | `Cookies_Storage.spec.ts`, `local_storage.spec.ts`, `Local_Cookie_Storage.spec.ts`, `session_storage.spec.ts`, `Session_Storage_Save.spec.ts` | sdetqa.vercel.app/login_app |
| **Day 16** | Parameterised / data-driven tests from arrays, JSON, CSV and Excel; FD calculator lab | `parameter1.spec.ts` … `parameter5_XLSX.spec.ts`, `Lab_Assignment_Parameter_Test_FD_Calculator.spec.ts` | demowebshop.tricentis.com, sdetqa.vercel.app/fd-calculator |
| **Day 17** | Test organisation: nested `test.describe` groups, hooks (`beforeAll`, `afterAll`, `beforeEach`, `afterEach`), tags (`@smoke`, `@regression`), annotations (`test.skip`, `test.fail`, `test.fixme`, `test.slow`), screenshots named after the test title, waiting on network responses (`waitForResponse`) and dialogs, pagination | `demoblaze.spec.ts` | demoblaze.com |
| **Day 18** | Page Object Model: a `BasePage` with shared header locators, page classes that extend it, custom fixtures (`test.extend`) that inject the page objects, and `test.step` for readable reports | `pages/*.ts`, `fixtures/pageFixtures.ts`, `tests/TestHomePage.spec.ts`, `TestLoginPage.spec.ts`, `TestRegisterPage.spec.ts`, `TestProductListingPage.spec.ts` | demowebshop.tricentis.com |
| **Day 19** | API testing with the `request` fixture: GET with path and query parameters; POST with a static payload, a payload read from a JSON file, and a payload generated with Faker and Luxon; response assertions (`toHaveProperty`, `toMatchObject`, `expect.any`) | `GetRequest.spec.ts`, `CreateRequestStatic.spec.ts`, `CreateRequestJson.spec.ts`, `CreateRequestFaker.spec.ts` | restful-booker.herokuapp.com |

`tests/example.spec.ts` is the default sample generated by `npm init playwright`.

### Day 18: Page Object Model layout

| File | Responsibility |
|---|---|
| `pages/BasePage.ts` | Shared header locators (Register, Log in, Log out, Shopping cart, search box) plus `navigate()` and `searchFor()` |
| `pages/HomePage.ts` | Top-menu navigation: `clickCategory()`, `clickSubCategory()` (hover, then click) |
| `pages/LoginPage.ts` | Email/password inputs and `fillLoginDetails()`, wrapped in a `test.step` |
| `pages/RegisterPage.ts` | Registration form, with typed `RegistrationData` and `Gender` |
| `pages/ProductListingPage.ts` | Price filter and `getProductInfo()`, which returns `{ name, price }` |
| `pages/ProductDetailPage.ts` | Product name, price and Add to cart |
| `pages/CartPage.ts` | Placeholder (not implemented yet) |
| `fixtures/pageFixtures.ts` | Extends `test` with `homePage`, `loginPage`, `registerPage`, `plpPage` and `pdpPage` fixtures |

Specs import `test` and `expect` from `../fixtures/pageFixtures` and ask for page objects directly, for example `async ({ loginPage }) => { ... }`.

### Day 19: API tests

All four specs call the [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) API:

- `GetRequest.spec.ts`: `GET /booking/{id}` (path parameter) and `GET /booking?firstname=&lastname=` (query parameters).
- `CreateRequestStatic.spec.ts`: `POST /booking` with a hard-coded payload.
- `CreateRequestJson.spec.ts`: `POST /booking` with the payload read from `JsonFile/requestPayload.json`.
- `CreateRequestFaker.spec.ts`: `POST /booking` with random names, price and needs from Faker, and check-in/check-out dates from Luxon (`yyyy-MM-dd`).

---

## 📊 Test Data (`Download/`)

| File | Used by | Purpose |
|---|---|---|
| `json_data.json` | `Day16/parameter3_JSON.spec.ts` | Login credentials (JSON) |
| `data.csv` | `Day16/parameter4_CSV.spec.ts` | Login credentials (CSV) |
| `data.xlsx` | `Day16/parameter5_XLSX.spec.ts` | Login credentials (Excel) |
| `FD-jsonData.json`, `FD-Calculator-CSV.csv`, `FD-Calculator-XLSX.xlsx` | `Day16/Lab_Assignment_Parameter_Test_FD_Calculator.spec.ts` | FD calculator inputs/expected values |
| `cookiesFile.json` | `Day15/Cookies_Storage.spec.ts` | Saved cookies (generated) |
| `admin_data.json`, `user_data.json` | `Day15/local_storage.spec.ts` → `Local_Cookie_Storage.spec.ts` | Saved `storageState` (generated) |
| `sessiondata.json` | `Day15/session_storage.spec.ts` → `Session_Storage_Save.spec.ts` | Saved session storage (generated) |
| `sample.txt` | `Day11/FileDownload.spec.ts` | Downloaded file (generated) |

Upload fixtures for Day 11 and Day 13 are in `Playwright/tests/Day11/testdata/`. The Day 19 request payload is in `Playwright/tests/Day19/JsonFile/requestPayload.json`.

### Notes on Day 15 (storage state)
- `local_storage.spec.ts` and `session_storage.spec.ts` are **helper scripts**. They launch a browser, log in, and write the state files above. Run them **before** the specs that consume those files.
- `Cookies_Storage.spec.ts` and `Local_Cookie_Storage.spec.ts` run in **serial** mode (`test.describe.configure({ mode: "serial" })`).

### ⚠️ Known caveats
- `Day11/NewTabNewWindowFileUpload.spec.ts` uses **absolute Windows paths** (`C:/Users/.../testdata/...`) for file uploads. Update these paths (or switch to `path.join(__dirname, "testdata", ...)`) when running on another machine.
- `Day17/demoblaze.spec.ts` saves screenshots to `./Users/nivet/Git/PlaywrightWithTypeScript/Playwright/ScreenShot/`. That is a relative path, so the folder is created inside the current directory. Use `testInfo.outputPath(...)` or a short folder such as `./ScreenShot/` instead.
- The Day 18 page objects navigate with relative paths (`/login`, `/register`), so they need `baseURL: "https://demowebshop.tricentis.com"`. That line is currently commented out in `playwright.config.ts`. Uncomment it, or set `test.use({ baseURL: ... })`, before running Day 18.
- Day 19 tests hit a public demo API that resets periodically, so booking IDs and search results change between runs.

---

## 📘 TypeScript Track: Day-wise Topics

| Day | Topics Covered | Files |
|---|---|---|
| **Day 1** | Basics: variables, types, conditional statements | `FirstProgram.ts`, `LabAssignmentsConditionalStatements.ts` |
| **Day 2** | Looping statements (`for`, `while`, `do...while`) | `LabAssignmentsLoopingStatements.ts` |
| **Day 3** | Functions: named, anonymous and arrow; optional/default/rest parameters; callbacks; overloading | `NamedFunction.ts`, `AnonymousFunction.ts`, `CallBackAndOverloadingFunction.ts`, `LabAssignmentsFunctions.ts` |
| **Day 4** | Arrays & tuples | `Arrays.ts`, `ArrayMethods.ts` |
| **Day 5** | Array methods (`push`, `pop`, `splice`, `slice`, `map`, `filter`, `reduce`, `forEach`) and string methods | `ArrayMethods2.ts`, `Strings.ts`, `LabAssignmentsArraysAndStrings.ts` |
| **Day 6** | Objects, `type` aliases, intersection types, classes, constructors, method/constructor overloading, `readonly`/`static`/optional properties | `Objects.ts`, `MethodAndConstructorOverloading.ts`, `OptionalStaticReadOnlyProperty.ts` |
| **Day 7** | OOP: inheritance, interfaces, modules (`import`/`export`) | `Inheritence.ts`, `Interface.ts`, `Modules.ts`, `Main.ts` |
| **Day 8** | Problem solving and revision: custom array class, finding a minimum, regular expressions, callback functions, class inheritance | `ArrayProblem.ts`, `RegularExpression.ts`, `CallBackFunction.ts`, `Inheritence.ts` |

### Running a TypeScript file

```bash
# Option 1: compile then run
npm install -g typescript
tsc TypeScript/Day1/FirstProgram.ts
node TypeScript/Day1/FirstProgram.js

# Option 2: run directly
npx tsx TypeScript/Day1/FirstProgram.ts
```

---

## 🧠 Key Skills Demonstrated

- Writing robust locators (role, text, label, test-id, CSS/XPath, filters, chaining)
- Assertions with `expect` (visibility, text, count, values, attributes, object matching)
- Handling dropdowns, auto-suggestions, date pickers, tables (static, dynamic, paginated, CRUD)
- Dialogs, popups, new tabs/windows, file upload/download
- Mouse & keyboard interactions, drag & drop, sliders, scrolling and infinite scroll
- SVG, Shadow DOM and nested iframes
- Authentication re-use with cookies, local storage, session storage and `storageState`
- Data-driven testing from inline arrays, JSON, CSV and Excel
- Test organisation with `test.describe`, hooks, tags, annotations, serial mode and `test.step`
- Reporting with Allure, plus screenshots, videos and traces on failure
- Page Object Model with inheritance and custom fixtures
- API testing (GET/POST, path and query parameters, JSON payloads, Faker test data)

---

## 🎯 Purpose

This is a personal learning repository. It tracks my progress, organised by day, from TypeScript basics to hands-on Playwright UI and API automation.

*Feedback and suggestions are always welcome!*
