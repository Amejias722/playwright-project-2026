# playwright-project-2026

A standalone Playwright end-to-end test project.

The E2E test opens Automation Test Store and verifies that the homepage is
displayed.

## Commands

- `npm test` - run the test suite
- `npm run test:headed` - run tests with a visible browser
- `npm run test:ui` - open Playwright UI mode
- `npm run codegen` - open Playwright Codegen
- `npm run report` - open the HTML test report

## CI

The GitHub Actions workflow in `.github/workflows/playwright.yml` runs the
Playwright tests on pushes and pull requests. Push this workflow to a GitHub
repository to see runs in the **Actions** tab. Each run uploads the HTML report
as an artifact, including when a test fails.
