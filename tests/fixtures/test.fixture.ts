import { test as base, expect } from '@playwright/test';
import { LoginPage, InventoryPage, CartPage, CheckoutPage, ProductDetailPage, TestUsers } from '../pages';

/**
 * Extended test fixtures for SauceDemo tests
 */
type SauceDemoFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    productDetailPage: ProductDetailPage;
};

/**
 * Custom test fixture that provides page objects
 */
export const test = base.extend<SauceDemoFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    inventoryPage: async ({ page }, use) => {
        const inventoryPage = new InventoryPage(page);
        await use(inventoryPage);
    },

    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },

    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    },

    productDetailPage: async ({ page }, use) => {
        const productDetailPage = new ProductDetailPage(page);
        await use(productDetailPage);
    },
});

/**
 * Authenticated test fixture - automatically logs in before each test
 */
export const authenticatedTest = base.extend<SauceDemoFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    inventoryPage: async ({ page }, use) => {
        // Auto-login before providing the inventory page
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(TestUsers.STANDARD);

        const inventoryPage = new InventoryPage(page);
        await inventoryPage.verifyPageLoaded();
        await use(inventoryPage);
    },

    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },

    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    },

    productDetailPage: async ({ page }, use) => {
        const productDetailPage = new ProductDetailPage(page);
        await use(productDetailPage);
    },
});

export { expect };
