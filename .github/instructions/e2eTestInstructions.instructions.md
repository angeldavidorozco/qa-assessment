# E2E Test Writing Instructions

This document provides comprehensive guidance for LLMs and developers on writing end-to-end tests for the Psynth.ai application using Playwright and TypeScript.

## Table of Contents
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Test Structure](#test-structure)
4. [BDD Format Guidelines](#bdd-format-guidelines)
5. [Page Objects](#page-objects)
6. [Fixtures](#fixtures)
7. [Test Data](#test-data)
8. [Writing Tests](#writing-tests)
9. [Best Practices](#best-practices)
10. [File Organization](#file-organization)

## Overview

The test framework uses:
- **Playwright** - Modern browser automation framework
- **TypeScript** - Type-safe test code
- **Page Object Model** - Abstraction of page-specific selectors and actions
- **BDD Format** - Given-When-Then user-oriented test descriptions
- **Custom Fixtures** - Reusable test setup and teardown logic

### Technology Stack
- Framework: Playwright 1.41+
- Language: TypeScript 5.3+
- Test Runner: Playwright built-in
- Assertion Library: Playwright expect
- Node.js: 20+

## Architecture

### Directory Structure
```
tests/
├── e2e/                          # Test specs
│   ├── login.spec.ts             # Login page tests
│   ├── inventory.spec.ts         # Product grid tests
│   ├── cart.spec.ts              # Shopping cart tests
│   └── checkout.spec.ts          # Checkout flow tests
├── pages/                        # Page Object Models
│   ├── base.page.ts              # Base page with common methods
│   ├── login.page.ts             # Login page object
│   ├── inventory.page.ts         # Inventory page object
│   ├── cart.page.ts              # Cart page object
│   ├── checkout.page.ts          # Checkout page object
│   └── index.ts                  # Barrel export
├── fixtures/                     # Custom test fixtures
│   ├── test.fixture.ts           # Page object and authenticated fixtures
│   └── index.ts
└── utils/                        # Utilities and test data
    ├── test-data.ts              # Constants, error messages, URLs
    ├── helpers.ts                # Utility functions
    └── index.ts
```

## Test Structure

### Anatomy of a Test File

```typescript
import { test, expect } from '../fixtures';
import { PageObject, TestUsers } from '../pages';
import { testData } from '../utils';

test.describe('Feature Name', () => {
    test.beforeEach(async ({ page, pageObject }) => {
        // Setup code that runs before each test
        await pageObject.navigate();
    });

    test('T001 - Given [precondition], when [action], then the app shall [expected result]', async ({ pageObject }) => {
        //S1: First action step
        //S2: Second action step
        await pageObject.action();

        //V1: First verification
        //V2: Second verification
        await expect(assertion).toBeTruthy();
    });
});
```

### Test Lifecycle
1. **test.beforeEach** - Runs before each test (setup)
2. **Test body** - S comments for steps, V comments for verifications
3. **test.afterEach** - (Optional) Cleanup after each test

## BDD Format Guidelines

### Test Naming Convention

Every test MUST follow this exact format:

```
T### - Given [precondition], when [action], then the app shall [expected result]
```

**Rules:**
- Start with `T` followed by 3-digit test ID (T001, T002, etc.)
- Use full, user-oriented sentences (not fragments)
- Include "the user", "the app", "the page" for clarity
- Use lowercase after the dash
- Use "then the app shall" (not "then shall")
- Make the entire phrase grammatically correct

**Examples (Good):**
- `T001 - Given the user is on the login page, when the page loads, then the app shall display all login elements`
- `T010 - Given the user is on the inventory page, when the user clicks the product add to cart button, then the app shall increment the cart badge to one and show a remove button`
- `T006 - Given the username field is filled but the password field is empty, when the user clicks the login button, then the app shall display a password required error`

**Examples (Bad):**
- `should display login page` - Not BDD format
- `Given user on login, when page loads, shall show elements` - Not full sentences
- `T001 - User logs in successfully` - Missing Given-When-Then structure

### Step and Verification Comments

Use standardized comments to mark each step:

```typescript
test('T005 - Given...', async ({ page }) => {
    //S1: This is the first action step
    await page.click('button');
    
    //S2: This is the second action step
    await page.fill('input', 'value');
    
    //V1: This is the first verification
    await expect(element).toBeVisible();
    
    //V2: This is the second verification
    expect(value).toBe(expectedValue);
});
```

**Rules:**
- `S#` marks an action step (what the user does)
- `V#` marks a verification/assertion (what we check)
- Number them sequentially (S1, S2, S3... V1, V2, V3...)
- Keep comments concise but descriptive
- One comment per logical action/verification

## Page Objects

### What is a Page Object?

A Page Object is a class that abstracts all the selectors and actions for a specific page, making tests more maintainable and readable.

### Structure of a Page Object

```typescript
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class PageName extends BasePage {
    // Locators (selectors)
    readonly element1: Locator;
    readonly element2: Locator;
    
    constructor(page: Page) {
        super(page);
        // Initialize all locators
        this.element1 = page.locator('[data-test="element1"]');
        this.element2 = page.locator('[data-test="element2"]');
    }
    
    // Action methods
    async actionMethod(): Promise<void> {
        await this.element1.click();
    }
    
    // Verification methods
    async verifyElement(): Promise<void> {
        await expect(this.element1).toBeVisible();
    }
}
```

### Selector Priority

When writing selectors, prioritize in this order:

1. **data-test attributes** (Most stable) - `[data-test="name"]`
2. **ID selectors** (Very stable) - `#elementId`
3. **aria-label/role** (Stable) - `[aria-label="Label"]`
4. **Class-based selectors** (Stable) - `.classname`
5. **XPath** (Less stable) - Use only when others unavailable
6. **CSS/Complex selectors** (Least stable) - Avoid brittle selectors

**Example:**
```typescript
// Good - uses data-test attribute
readonly loginButton = page.locator('[data-test="login-button"]');

// Avoid - brittle CSS
readonly loginButton = page.locator('.btn.btn-primary.btn-large');
```

### Action Methods

Action methods should be single-responsibility:

```typescript
// Good - single action
async clickLogin(): Promise<void> {
    await this.loginButton.click();
}

// Good - semantic action
async login(credentials: UserCredentials): Promise<void> {
    await this.enterUsername(credentials.username);
    await this.enterPassword(credentials.password);
    await this.clickLogin();
}

// Avoid - too much logic
async loginAndNavigateToCart(): Promise<void> {
    // Multiple concerns in one method
}
```

### Verification Methods

Verification methods should use expect assertions:

```typescript
// Good - explicit verification
async verifyLoginSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
}

// Good - returns boolean when needed
async isErrorDisplayed(): Promise<boolean> {
    return this.errorMessage.isVisible();
}
```

## Fixtures

### What are Fixtures?

Fixtures are reusable test setups that provide page objects and handle automatic login. They're defined in `tests/fixtures/test.fixture.ts`.

### Using the Default Fixture

```typescript
import { test, expect } from '../fixtures';

test.describe('Login Page', () => {
    test('T001 - ...', async ({ loginPage, page }) => {
        // loginPage is automatically available
        // page is the raw Playwright page object
    });
});
```

Available fixtures:
- `loginPage` - LoginPage page object
- `inventoryPage` - InventoryPage page object
- `cartPage` - CartPage page object
- `checkoutPage` - CheckoutPage page object
- `page` - Raw Playwright page object

### Using the Authenticated Fixture

```typescript
import { authenticatedTest as test, expect } from '../fixtures';

test.describe('Inventory Page', () => {
    test('T008 - ...', async ({ inventoryPage }) => {
        // inventoryPage is provided AND the user is auto-logged in
        // This is perfect for tests that require login
    });
});
```

**When to use:**
- Use `test` for login/authentication tests
- Use `authenticatedTest` for pages that require login (inventory, cart, checkout)

## Test Data

### Test Data File Structure

`tests/utils/test-data.ts` contains:

```typescript
// User credentials
export const TestUsers = {
    STANDARD: { username: 'standard_user', password: 'secret_sauce' },
    LOCKED_OUT: { username: 'locked_out_user', password: 'secret_sauce' },
    // ... other users
};

// Product names for assertions
export const productNames = {
    BACKPACK: 'Sauce Labs Backpack',
    BIKE_LIGHT: 'Sauce Labs Bike Light',
    // ...
};

// Expected error messages
export const errorMessages = {
    login: {
        LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
        INVALID_CREDENTIALS: 'Epic sadface: Username and password do not match...',
    },
    checkout: {
        FIRST_NAME_REQUIRED: 'Error: First Name is required',
    },
};

// Application URLs
export const urls = {
    BASE: 'https://www.saucedemo.com',
    LOGIN: '/',
    INVENTORY: '/inventory.html',
    CART: '/cart.html',
};
```

### Using Test Data

```typescript
import { TestUsers, productNames, errorMessages } from '../utils';

test('T002 - ...', async ({ loginPage }) => {
    //S1: Login with standard user
    await loginPage.login(TestUsers.STANDARD);
    
    //V1: Verify login success
    // verification code
});
```

## Writing Tests

### Step-by-Step Process

#### 1. Choose the Correct Fixture
```typescript
// For login tests
import { test, expect } from '../fixtures';

// For tests requiring login
import { authenticatedTest as test, expect } from '../fixtures';
```

#### 2. Create test.describe Block
```typescript
test.describe('Feature Name', () => {
    // All related tests go here
});
```

#### 3. Add Shared Setup (if needed)
```typescript
test.describe('Cart Page', () => {
    test.beforeEach(async ({ inventoryPage }) => {
        // Setup code: add items to cart
        await inventoryPage.addProductToCart(productNames.BACKPACK);
    });
});
```

#### 4. Write Test with BDD Format
```typescript
test('T020 - Given the user has added items to cart, when accessing the cart page, then the app shall display the cart items', async ({ cartPage }) => {
    //S1: Navigate to cart
    await cartPage.navigate();
    
    //V1: Verify items are displayed
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);
});
```

### Common Test Patterns

#### Pattern 1: Navigation Test
```typescript
test('T017 - Given the user is on the inventory page, when the user clicks the cart link, then the app shall navigate to the cart page', async ({ inventoryPage, page }) => {
    //S1: Click cart link
    await inventoryPage.goToCart();
    
    //V1: Verify navigation
    await expect(page).toHaveURL(/cart\.html/);
});
```

#### Pattern 2: User Input Validation
```typescript
test('T005 - Given the password field is filled but the username field is empty, when the user clicks the login button, then the app shall display a username required error', async ({ loginPage }) => {
    //S1: Enter only password
    await loginPage.enterPassword('secret_sauce');
    //S2: Click login
    await loginPage.clickLogin();
    
    //V1: Verify error message
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe(errorMessages.login.USERNAME_REQUIRED);
});
```

#### Pattern 3: State Change Verification
```typescript
test('T010 - Given the user is on the inventory page, when the user clicks the product add to cart button, then the app shall increment the cart badge to one', async ({ inventoryPage }) => {
    //S1: Add product to cart
    await inventoryPage.addProductToCart(productNames.BACKPACK);
    
    //V1: Verify cart badge updated
    const badgeCount = await inventoryPage.getCartBadgeCount();
    expect(badgeCount).toBe(1);
    
    //V2: Verify button state changed
    await inventoryPage.verifyProductInCart(productNames.BACKPACK);
});
```

#### Pattern 4: Multi-Step User Journey
```typescript
test('T039 - Given the user is logged in, when the user adds items, proceeds to checkout with customer information and completes the purchase, then the app shall complete the full purchase journey', async ({ inventoryPage, cartPage, checkoutPage, page }) => {
    //S1: Add first item
    await inventoryPage.addProductToCart(productNames.BACKPACK);
    //S2: Add second item
    await inventoryPage.addProductToCart(productNames.BIKE_LIGHT);
    
    //V1: Verify items in cart
    expect(await inventoryPage.getCartBadgeCount()).toBe(2);
    
    //S3: Go to cart
    await inventoryPage.goToCart();
    //S4: Proceed to checkout
    await cartPage.checkout();
    
    //V2: Verify on checkout page
    await checkoutPage.verifyStepOneLoaded();
    
    //S5: Fill customer info and complete
    await checkoutPage.completeStepOne(validCustomer);
    //S6: Finish order
    await checkoutPage.finishOrder();
    
    //V3: Verify order complete
    await checkoutPage.verifyOrderComplete();
});
```

## Best Practices

### DO ✅
- Use page objects for all selectors and actions
- Write one assertion (or related assertions) per test
- Use meaningful, descriptive test names
- Use data-test attributes for selectors
- Import from fixture's barrel exports (`from '../fixtures'`)
- Keep tests independent (no test relies on execution order of another)
- Use test data constants instead of hardcoded values
- Add S/V comments explaining each step
- Use `authenticatedTest` when tests need logged-in user
- Keep page object methods focused and single-responsibility
- Use async/await for all operations

### DON'T ❌
- Don't hardcode selectors in test files
- Don't use `wait(1000)` or other hardcoded waits
- Don't depend on test execution order
- Don't skip setup/teardown
- Don't mix multiple concerns in one test
- Don't use overly complex CSS or XPath selectors
- Don't hardcode URLs or test data
- Don't leave test.only() in committed code
- Don't write tests without assertions
- Don't create tests without proper naming/description
- Don't use brittle selectors (avoid nth-child, index-based, etc.)

### Handling Waits

Playwright has built-in waiting. Use these patterns:

```typescript
// Good - Playwright waits automatically
await element.click();
await expect(element).toBeVisible();

// Good - explicit wait when needed
await element.waitFor({ state: 'visible' });

// Avoid - hardcoded waits
await page.waitForTimeout(1000);
```

### Test Independence

Each test must stand alone:

```typescript
// Good - test setup happens before the test
test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(productNames.BACKPACK);
    await inventoryPage.goToCart();
});

test('T020 - ...', async ({ cartPage }) => {
    // Test can run independently because setup is guaranteed
});

// Avoid - test depends on previous test
test('Add item', async () => { /* ... */ });
test('Remove item', async () => {
    // This assumes previous test ran and added an item
});
```

### Assertion Best Practices

```typescript
// Good - clear, specific assertions
expect(itemCount).toBe(2);
expect(errorMessage).toBe(expectedMessage);
await expect(page).toHaveURL(/inventory\.html/);

// Good - multiple related assertions
const itemInfo = await cartPage.getCartItemInfoByIndex(0);
expect(itemInfo.name).toBeTruthy();
expect(itemInfo.price).toMatch(/^\$\d+\.\d{2}$/);

// Avoid - vague assertions
expect(something).toBeTruthy();
expect(data).not.toBeNull();
```

## File Organization

### Test Spec Organization

Each test spec file should organize tests into the following `test.describe` blocks:

```typescript
test.describe('Feature Name', () => {

    test.describe('Happy Path', () => {
        // Core functionality tests - expected user behavior
        // These are the most critical tests
    });

    test.describe('Unhappy Path', () => {
        // Error handling and validation tests
        // Test what happens when things go wrong
    });

    test.describe('UI Verification', () => {
        // Page element and display tests
        // Verify UI renders correctly
    });

    test.describe('Known Bugs', () => {
        // Skipped tests documenting application defects
        // Use test.skip() to document bugs that should be fixed
    });
});
```

### Known Bugs Pattern

When documenting a known bug as a skipped test:

```typescript
test.describe('Known Bugs', () => {
    test.skip('T### - BUG: Given [precondition], when [action], then the app shall [expected] (currently [actual behavior])', async ({ page }) => {
        // BUG DESCRIPTION: Detailed explanation of the bug
        // This should describe what the app currently does vs what it should do.

        //S1: Steps to reproduce
        await page.doSomething();

        //V1: EXPECTED: What should happen
        //V1: ACTUAL: What actually happens (BUG)
        await expect(element).toBe(expectedValue);
    });
});
```

**Rules for bug tests:**
- Always prefix test name with `BUG:` after the T### identifier
- Include `(currently [actual behavior])` at the end of the test name
- Add a comment block explaining the bug in detail
- Mark expectations with `EXPECTED` and `ACTUAL` comments
- Use `test.skip()` so the test doesn't run but is documented

### When Creating a New Test Suite

1. **Create test file** in `tests/e2e/feature.spec.ts`
2. **Create/update page object** in `tests/pages/feature.page.ts`
3. **Update page index** in `tests/pages/index.ts`
4. **Add test data** to `tests/utils/test-data.ts` if needed
5. **Export from fixtures** if creating new page

### Naming Conventions

- **Files**: kebab-case (`login.spec.ts`, `inventory.page.ts`)
- **Classes**: PascalCase (`LoginPage`, `CheckoutPage`)
- **Methods**: camelCase (`getCartBadgeCount()`, `addProductToCart()`)
- **Constants**: UPPER_SNAKE_CASE (`STANDARD_USER`, `LOCKED_OUT_USER`)
- **Test IDs**: T + 3 digits sequentially (`T001`, `T002`, etc.)

### Imports

Use barrel exports for cleaner imports:

```typescript
// Good - using barrel exports
import { test, expect } from '../fixtures';
import { LoginPage, TestUsers } from '../pages';
import { errorMessages, productNames } from '../utils';

// Avoid - direct imports from nested files
import { test } from '../fixtures/test.fixture';
import LoginPage from '../pages/login.page';
```

## Running Tests

### Local Execution
```bash
npm test                    # Run all tests
npm run test:headed        # Run with browser visible
npm run test:ui            # Open Playwright UI
npx playwright test -g "T001"  # Run specific test by identifier
npx playwright test tests/e2e/login.spec.ts  # Run single file
npx playwright test --grep-invert "BUG:"  # Skip bug tests
```

### CI/CD Execution
Tests run automatically on push/PR via `.github/workflows/e2e-tests.yml`

## Troubleshooting

### Test Failing: Element Not Found
- Check selector is correct (use `data-test` attributes)
- Verify element exists on page
- Use Playwright Inspector: `npx playwright test --debug`

### Test Failing: Timeout
- May be network issue - verify app is accessible
- Element may load slower - use appropriate waits
- Check if selectors/locators are correct

### Flaky Tests
- Avoid hardcoded waits
- Use proper locator strategies
- Ensure tests are independent
- Check for race conditions

## Summary Checklist

When writing a test, ensure:
- [ ] Test name follows BDD format: `T### - Given..., when..., then the app shall...`
- [ ] Test is in the correct describe block (Happy Path, Unhappy Path, etc.)
- [ ] Using correct fixture (`test` vs `authenticatedTest`)
- [ ] All selectors are in page objects
- [ ] S/V comments explain each step
- [ ] Test is independent of other tests
- [ ] Using test data constants, not hardcoded values
- [ ] No hardcoded waits (let Playwright handle it)
- [ ] Assertions are meaningful and specific
- [ ] All imports use barrel exports
- [ ] Code follows TypeScript best practices
- [ ] Bug tests are prefixed with `BUG:` and use `test.skip()`
