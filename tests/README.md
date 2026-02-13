# E2E Tests — Local Run Guide

## Tests Folder Map
- tests/e2e: Test specs grouped by feature (login, inventory, cart, checkout).
- tests/pages: Page Object Model classes with selectors and actions per page.
- tests/fixtures: Custom Playwright fixtures (including authenticated setup).
- tests/utils: Shared test data, helpers, and constants.
- tests/README.md: Local run instructions (this file).


## Install Dependencies
From the repo root:

- Install packages:
  npm install

- Install Playwright browsers:
  npx playwright install

## Run All Tests
- Headless (default):
  npm test

- Headed:
  npm run test:headed

- Open Playwright UI:
  npm run test:ui

## Run a Single File
From the repo root:

- Example:
  npx playwright test tests/e2e/login.spec.ts

## Run a Single Group (describe block)
Use the `-g` flag to target a `test.describe` title:

- Example:
  npx playwright test -g "Inventory Page"

## Run a Single Test
Use the `-g` flag to match a specific test title:

- Example:
  npx playwright test -g "should add product to cart"

## Run a Single Project
If you only want Chromium:

- Example:
  npx playwright test --project=chromium
