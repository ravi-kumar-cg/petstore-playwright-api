# Swagger Petstore API Automation Framework

A reusable API automation framework built with **Playwright**, **TypeScript**, and **Node.js** for testing the Swagger Petstore v2 API.

## Features

- 19 automated API test cases covering Pet, Store, and User operations
- Reusable API client and service classes
- Typed domain models
- JSON-based test data
- Playwright HTML reporting
- Allure reporting
- Full TypeScript type checking
- Configurable API base URL and API key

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
│   └── api/
│       ├── pet/          # Pet API tests
│       ├── store/        # Store API tests
│       └── user/         # User API tests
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
```

Run a single test by case ID:

```powershell
npx playwright test -g "PET-01"
npx playwright test -g "STORE-02"
npx playwright test -g "USER-03"
```

List all discovered tests:

```powershell
npm run list-tests
```

## Test Coverage

| Area | Test cases | Coverage |
|---|---:|---|
| Pet | 8 | Add, update, find, retrieve, form update, delete, and image upload |
| Store | 4 | Inventory, place order, retrieve order, and delete order |
| User | 7 | Create, retrieve, update, delete, login, and logout |
| **Total** | **19** | |

The complete endpoint-to-test mapping is maintained in [TRACEABILITY.md](TRACEABILITY.md).

## Reports

Run a clean, single-attempt Allure suite and generate the report:

```powershell
npm run test:allure
```

This removes previous Allure and Playwright result folders, disables retries, executes all 19 tests once, and generates a fresh Allure report.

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
