# Swagger Petstore API Automation Framework

A reusable API and UI automation framework built with **Playwright**, **TypeScript**, and **Node.js**.

## Features

- 19 Swagger Petstore API test cases covering Pet, Store, and User operations
- 14 Automation Exercise QA API test cases
- 26 Automation Exercise UI test cases

## Technology Stack

- Playwright Test
- TypeScript
- Node.js
- AJV for JSON validation support
- Allure Playwright reporter
- dotenv for environment configuration

## Project Structure

```text
.
├── src/
│   ├── assertions/       # Response assertions and helpers
│   ├── clients/          # Low-level API clients
│   ├── config/           # Environment and framework configuration
│   ├── fixtures/         # Playwright fixtures
│   ├── models/           # Pet, Order, and User models
│   ├── services/         # Domain-oriented service classes
│   └── utils/            # Shared utilities
├── tests/
│   ├── api/
│   │   ├── pet/          # Swagger Petstore Pet API tests
│   │   ├── store/        # Swagger Petstore Store API tests
│   │   ├── user/         # Swagger Petstore User API tests
│   │   └── qa-exercise/  # Automation Exercise QA API tests
│   └── ui/               # Automation Exercise UI tests
├── test-data/
│   ├── pet/              # Pet test data
│   ├── store/            # Store test data
│   └── user/             # User test data
├── playwright.config.ts
├── TRACEABILITY.md
└── package.json
```

## Prerequisites

- Node.js 18 or newer
- npm
- Internet access to `https://petstore.swagger.io/v2`
- Java is required to generate Allure reports locally

## Installation

```powershell
npm install
```

No additional Playwright browser installation is required because this framework uses Playwright's API testing features.

## Configuration

The framework uses `src/config/ConfigManager.ts`.

Default values:

```text
BASE_URL=https://petstore.swagger.io/v2
API_KEY_HEADER=api_key
API_KEY_VALUE=special-key
```

To override them, create a `.env` file in the project root:

```dotenv
BASE_URL=https://petstore.swagger.io/v2
API_KEY_HEADER=api_key
API_KEY_VALUE=special-key
```

## Running Tests

Run the complete suite:

```powershell
npm test
```

Run a specific test area:

```powershell
npx playwright test tests/api/pet/pet.spec.ts
npx playwright test tests/api/store/store.spec.ts
npx playwright test tests/api/user/user.spec.ts
npx playwright test tests/api/qa-exercise/qa-exercise.spec.ts --retries=1
npm run test:ui
```

Run a suite by Playwright tag:

```powershell
npx playwright test --grep '@api'
npx playwright test --grep '@pet'
npx playwright test --grep '@store'
npx playwright test --grep '@user'
npx playwright test --grep '@qa'
npx playwright test --grep '@ui'
```

Run a single test by case ID:

```powershell
npx playwright test -g "PET-01"
npx playwright test -g "STORE-02"
npx playwright test -g "USER-03"
npx playwright test -g "QA-API-05"
npx playwright test -g "UI-08"
```

List all discovered tests:

```powershell
npm run list-tests
```

## Test Coverage

| Area | Test cases | Coverage |
|---|---:|---|
| Petstore Pet | 8 | Add, update, find, retrieve, form update, delete, and image upload |
| Petstore Store | 4 | Inventory, place order, retrieve order, and delete order |
| Petstore User | 7 | Create, retrieve, update, delete, login, and logout |
| Automation Exercise QA API | 14 | Products, brands, search, login, account create/update/delete/detail |
| Automation Exercise UI | 26 | Registration, login, cart, checkout, products, subscriptions, and scrolling |
| **Total** | **59** | |

The complete endpoint-to-test mapping is maintained in [TRACEABILITY.md](TRACEABILITY.md).

## Reports

Run a clean, single-attempt Allure suite and generate the report:

```powershell
npm run test:allure
```

This removes previous Allure and Playwright result folders and executes the suite. `npm test` includes discovered API and UI specifications, so browser installation is required for UI scenarios.

### Playwright HTML report

The Playwright reporter creates `playwright-report/index.html` after a test run.

```powershell
npx playwright show-report
```

### Allure report

Allure result files are written to `allure-results/` during test execution.

Generate the HTML report:

```powershell
npm run report:allure
```

Open the generated report:

```powershell
npm run report:open
```

## Verification

Compile and type-check the project without executing tests:

```powershell
npm run verify
```

Clean generated reports and test artifacts:

```powershell
npm run clean
```

## Framework Design

- `BaseApiClient` provides shared HTTP request methods and base URL handling.
- `PetApiClient`, `StoreApiClient`, and `UserApiClient` expose endpoint operations.
- Service classes isolate domain behavior from test cases.
- Data helpers load and provide JSON test data.
- Models describe Pet, Order, and User objects.
- Test data and expected status codes are kept in JSON files outside the specifications.

## Jenkins CI

A Windows-compatible Declarative Pipeline is provided in `Jenkinsfile`.

### Jenkins prerequisites

1. Install Jenkins for Windows or run Jenkins as a Windows service.
2. Install **Node.js** on the Jenkins controller or Windows agent and add it to `PATH`.
3. Install **Git** on the Jenkins controller or Windows agent and add it to `PATH`.
4. Install **Allure** plugin from **Manage Jenkins > Plugins**.
5. Configure Allure Commandline if the Jenkins Allure plugin requires a configured installation:
   - **Manage Jenkins > Tools > Allure Commandline**
   - Add a name and install the Allure commandline tool.

Java 17 or newer is required for Allure report generation.

### Create the Jenkins job

1. Open Jenkins at `http://localhost:8080/`.
2. Click **New Item**.
3. Enter `Petstore-API-Tests`, choose **Pipeline**, and click **OK**.
4. Under **Pipeline**, set **Definition** to **Pipeline script from SCM**.
5. Select **Git** and enter the repository URL.
6. Select the required branch, such as `*/main`.
7. Set **Script Path** to `Jenkinsfile`.
8. Save and click **Build with Parameters**.

The pipeline runs dependency installation, TypeScript verification, all Playwright API tests, Allure report generation, and archives test artifacts. It accepts `BASE_URL`, `API_KEY_HEADER`, and `API_KEY_VALUE` parameters.

## UI Tests

The UI tests run against `https://automationexercise.com` using Playwright Chromium.

Install Chromium once:

```powershell
npx playwright install chromium
```

Run the UI suite:

```powershell
npm run test:ui
```

Run the first UI scenario directly:

```powershell
npx playwright test tests/ui/register-user.spec.ts
```

The first scenario implements **UI-01: Register User**. It creates a unique account, verifies account creation and login, and deletes the account after verification.

## QA Exercise API Tests

Run the 14 Automation Exercise API cases:

```powershell
npm run test:qa
```

Run the file directly:

```powershell
npx playwright test tests/api/qa-exercise/qa-exercise.spec.ts --retries=1
```

Jenkins `TEST_TAG` options include `@qa` for this suite.
