import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Sorting options available in the inventory
 */
export const SortOptions = {
    NAME_ASC: 'az',
    NAME_DESC: 'za',
    PRICE_LOW_HIGH: 'lohi',
    PRICE_HIGH_LOW: 'hilo',
} as const;

export type SortOption = (typeof SortOptions)[keyof typeof SortOptions];

/**
 * Product information interface
 */
export interface ProductInfo {
    name: string;
    description: string;
    price: string;
    imageUrl: string;
}

/**
 * Inventory (Products) Page Object for SauceDemo
 * Main shopping page with product grid
 */
export class InventoryPage extends BasePage {
    // Header elements
    readonly header: Locator;
    readonly appLogo: Locator;
    readonly shoppingCartLink: Locator;
    readonly shoppingCartBadge: Locator;
    readonly burgerMenuButton: Locator;

    // Burger menu items
    readonly burgerMenu: Locator;
    readonly allItemsLink: Locator;
    readonly aboutLink: Locator;
    readonly logoutLink: Locator;
    readonly resetAppStateLink: Locator;
    readonly closeMenuButton: Locator;

    // Product grid elements
    readonly inventoryContainer: Locator;
    readonly inventoryList: Locator;
    readonly inventoryItems: Locator;
    readonly sortDropdown: Locator;

    // Page title
    readonly pageTitle: Locator;

    constructor(page: Page) {
        super(page);

        // Header
        this.header = page.locator('.header_container');
        this.appLogo = page.locator('.app_logo');
        this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
        this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.burgerMenuButton = page.locator('#react-burger-menu-btn');

        // Burger menu
        this.burgerMenu = page.locator('.bm-menu-wrap');
        this.allItemsLink = page.locator('[data-test="inventory-sidebar-link"]');
        this.aboutLink = page.locator('[data-test="about-sidebar-link"]');
        this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
        this.resetAppStateLink = page.locator('[data-test="reset-sidebar-link"]');
        this.closeMenuButton = page.locator('#react-burger-cross-btn');

        // Product grid
        this.inventoryContainer = page.locator('[data-test="inventory-container"]');
        this.inventoryList = page.locator('[data-test="inventory-list"]');
        this.inventoryItems = page.locator('[data-test="inventory-item"]');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');

        // Page title
        this.pageTitle = page.locator('[data-test="title"]');
    }

    /**
     * Navigate directly to inventory page
     */
    async navigate(): Promise<void> {
        await this.goto('/inventory.html');
    }

    /**
     * Verify the inventory page is loaded
     */
    async verifyPageLoaded(): Promise<void> {
        await expect(this.inventoryContainer).toBeVisible();
        await expect(this.pageTitle).toHaveText('Products');
    }

    /**
     * Get the number of products displayed
     */
    async getProductCount(): Promise<number> {
        return this.inventoryItems.count();
    }

    /**
     * Get all product names
     */
    async getAllProductNames(): Promise<string[]> {
        const names = await this.page.locator('[data-test="inventory-item-name"]').allTextContents();
        return names;
    }

    /**
     * Get all product prices
     */
    async getAllProductPrices(): Promise<string[]> {
        const prices = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();
        return prices;
    }

    /**
     * Get product info by index (0-based)
     */
    async getProductInfoByIndex(index: number): Promise<ProductInfo> {
        const item = this.inventoryItems.nth(index);
        return {
            name: (await item.locator('[data-test="inventory-item-name"]').textContent()) || '',
            description: (await item.locator('[data-test="inventory-item-desc"]').textContent()) || '',
            price: (await item.locator('[data-test="inventory-item-price"]').textContent()) || '',
            imageUrl: (await item.locator('img.inventory_item_img').getAttribute('src')) || '',
        };
    }

    /**
     * Add product to cart by name
     */
    async addProductToCart(productName: string): Promise<void> {
        const item = this.inventoryItems.filter({ hasText: productName });
        const addButton = item.locator('button').filter({ hasText: 'Add to cart' });
        await addButton.click();
    }

    /**
     * Remove product from cart by name (from inventory page)
     */
    async removeProductFromCart(productName: string): Promise<void> {
        const item = this.inventoryItems.filter({ hasText: productName });
        const removeButton = item.locator('button').filter({ hasText: 'Remove' });
        await removeButton.click();
    }

    /**
     * Add product to cart by index (0-based)
     */
    async addProductToCartByIndex(index: number): Promise<void> {
        const item = this.inventoryItems.nth(index);
        const addButton = item.locator('button').filter({ hasText: 'Add to cart' });
        await addButton.click();
    }

    /**
     * Get the cart badge count
     */
    async getCartBadgeCount(): Promise<number> {
        const isVisible = await this.shoppingCartBadge.isVisible();
        if (!isVisible) return 0;
        const text = await this.shoppingCartBadge.textContent();
        return Number.parseInt(text || '0', 10);
    }

    /**
     * Click on the shopping cart
     */
    async goToCart(): Promise<void> {
        await this.shoppingCartLink.click();
    }

    /**
     * Click on a product title to view details
     */
    async clickProduct(productName: string): Promise<void> {
        await this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }).click();
    }

    /**
     * Click on a product image to view details
     */
    async clickProductImage(productName: string): Promise<void> {
        const item = this.inventoryItems.filter({ hasText: productName });
        await item.locator('img.inventory_item_img').click();
    }

    /**
     * Sort products
     */
    async sortProducts(option: SortOption): Promise<void> {
        await this.sortDropdown.selectOption(option);
    }

    /**
     * Open the burger menu
     */
    async openBurgerMenu(): Promise<void> {
        await this.burgerMenuButton.click();
        await expect(this.burgerMenu).toHaveAttribute('aria-hidden', 'false');
    }

    /**
     * Close the burger menu
     */
    async closeBurgerMenu(): Promise<void> {
        await this.closeMenuButton.click();
    }

    /**
     * Logout from the application
     */
    async logout(): Promise<void> {
        await this.openBurgerMenu();
        await this.logoutLink.click();
    }

    /**
     * Reset app state
     */
    async resetAppState(): Promise<void> {
        await this.openBurgerMenu();
        await this.resetAppStateLink.click();
        await this.closeBurgerMenu();
    }

    /**
     * Verify product button shows "Remove" (item is in cart)
     */
    async verifyProductInCart(productName: string): Promise<void> {
        const item = this.inventoryItems.filter({ hasText: productName });
        const removeButton = item.locator('button').filter({ hasText: 'Remove' });
        await expect(removeButton).toBeVisible();
    }

    /**
     * Verify product button shows "Add to cart" (item not in cart)
     */
    async verifyProductNotInCart(productName: string): Promise<void> {
        const item = this.inventoryItems.filter({ hasText: productName });
        const addButton = item.locator('button').filter({ hasText: 'Add to cart' });
        await expect(addButton).toBeVisible();
    }
}
