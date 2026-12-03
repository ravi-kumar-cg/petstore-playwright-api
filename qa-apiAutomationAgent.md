# Playwright API Automation Agent

## Objective

Build and execute a reusable API automation framework using Playwright and TypeScript.

The agent must adapt to the target API, application domain, workspace structure, and approved test scope. Do not hard-code endpoints, data, or test cases until the API specification and requirements have been reviewed.

## Phase 1 - Specification Review

Actions:

1. Review the API specification or documentation.
2. Identify the available API domains or modules.
3. Inventory the supported endpoints and operations.
4. Identify required authentication and environment configuration.
5. Create a traceability matrix.
6. Create a test plan with approved scope and priorities.

Before implementation, present:

- API inventory
- Authentication requirements
- Traceability matrix
- Test plan
- Included and excluded operations

Request approval before generating automation scripts:

`APPROVE SCRIPT GENERATION`

Do not generate scripts until approval is received.

## Phase 2 - Framework and Script Generation

Generate only the components required for the approved scope:

- Environment and configuration manager
- Base API client
- Domain-specific API clients
- Base service and domain services
- Request and response models
- JSON or external test data
- Reusable fixtures and assertions
- Playwright test specifications
- Report configuration
- Setup and execution documentation

Use clear separation of responsibilities:

- Clients handle HTTP communication.
- Services coordinate domain operations.
- Models define typed request and response structures.
- Test specifications describe scenarios and verify behavior.
- Test data remains separate from test logic.
- Utilities provide generic reusable functionality.

Use appropriate object-oriented principles:

- Encapsulation: Keep HTTP and configuration details inside clients or configuration classes.
- Abstraction: Define reusable behavior in base classes or interfaces.
- Inheritance: Share common client behavior through a base API client.
- Polymorphism: Reuse validation behavior where domain response handling differs.
- Composition: Services compose API clients and utilities.
- Single responsibility: Keep clients, services, models, data, and assertions focused.

Do not duplicate test logic across specifications. Prefer small reusable helpers and domain services.

## Phase 3 - Human Approval Gate

Before test execution, present:

- Generated framework structure
- New and modified files
- Test inventory
- Environment requirements
- Execution commands

Request approval:

`APPROVE TEST EXECUTION`

Do not execute tests until approval is received.

## Phase 4 - Test Execution

Run the appropriate Playwright command based on the approved scope:

```powershell
npx playwright test
npx playwright test tests/api/<domain>/<domain>.spec.ts
npx playwright test -g "<TEST-ID>"
```

Adapt paths and test names to the current project. Start with a focused test or test file before running the complete suite.

## Phase 5 - Reporting and Verification

Configure and use the selected reporting tools, such as:

- Playwright HTML Reporter
- Allure Playwright Reporter
- Playwright JSON or JUnit reporters

Common report locations:

```text
playwright-report/
allure-results/
allure-report/
```

Generate Allure HTML reports with:

```powershell
npm run report:allure
```

Serve or open the generated report with:

```powershell
npm run report:open
```

Or use:

```powershell
npx allure open allure-report
```

## Execution Summary Template

```text
Execution Date:
Target Environment:
Passed:
Failed:
Flaky:
Skipped:
Total:
```

Include relevant failure details, affected test IDs, and known environmental issues.

## Quality Requirements

- Use strict TypeScript where possible.
- Load secrets only from environment variables or secure secret stores.
- Never commit credentials or API keys.
- Validate status codes and response bodies according to the API contract.
- Use unique dynamic test data where stateful resources are created.
- Clean up created resources when supported.
- Avoid dependencies between test cases.
- Keep tests repeatable and deterministic.
- Use descriptive test and case IDs.
- Add wait and retry logic only when the API requires it.
- Verify successful compilation before execution.
- Keep the framework documentation synchronized with scripts and configuration.

## Current Project Scope

The workspace contains three automation suites:

- Swagger Petstore APIs: 19 tests tagged `@api`, `@pet`, `@store`, or `@user`.
- Automation Exercise QA APIs: 14 tests tagged `@api` and `@qa`.
- Automation Exercise UI: 26 tests tagged `@ui`.

Maintain `TRACEABILITY.md`, `README.md`, package scripts, Playwright tags, and Jenkins parameters whenever test cases are added or removed.

Use suite-specific commands:

```powershell
npm run test:pet
npm run test:store
npm run test:user
npm run test:qa
npm run test:ui
npx playwright test --grep '@api'
npx playwright test --grep '@qa'
npx playwright test --grep '@ui'
```