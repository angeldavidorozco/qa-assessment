import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Cart item information interface
 */
export interface CartItemInfo {
    name: string;
    description: string;
    price: string;
    quantity: string;
}

/**
 * Cart Page Object for SauceDemo
 * Shopping cart with checkout functionality
 */
export class CartPage extends BasePage {
    // Header elements (shared with inventory)
    readonly shoppingCartLink: Locator;
    readonly shoppingCartBadge: Locator;
    readonly burgerMenuButton: Locator;

    // Cart elements
    readonly cartList: Locator;
    readonly cartItems: Locator;
    readonly pageTitle: Locator;

    // Action buttons
    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        super(page);

        // Header
        this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
        this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.burgerMenuButton = page.locator('#react-burger-menu-btn');

        // Cart
        this.cartList = page.locator('[data-test="cart-list"]');
        this.cartItems = page.locator('[data-test="inventory-item"]');
        this.pageTitle = page.locator('[data-test="title"]');

        // Buttons
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    /**
     * Navigate directly to cart page
     */
    async navigate(): Promise<void> {
        await this.goto('/cart.html');
    }

    /**
     * Verify the cart page is loaded
     */
    async verifyPageLoaded(): Promise<void> {
        await expect(this.pageTitle).toHaveText('Your Cart');
        await expect(this.cartList).toBeVisible();
    }

    /**
     * Get the number of items in cart
     */
    async getCartItemCount(): Promise<number> {
        return this.cartItems.count();
    }

    /**
     * Get cart item info by index (0-based)
     */
    async getCartItemInfoByIndex(index: number): Promise<CartItemInfo> {
        const item = this.cartItems.nth(index);
        return {
            name: (await item.locator('[data-test="inventory-item-name"]').textContent()) || '',
            description: (await item.locator('[data-test="inventory-item-desc"]').textContent()) || '',
            price: (await item.locator('[data-test="inventory-item-price"]').textContent()) || '',
            quantity: (await item.locator('[data-test="item-quantity"]').textContent()) || '',
        };
    }

    /**
     * Get all cart item names
     */
    async getAllCartItemNames(): Promise<string[]> {
        return this.page.locator('[data-test="inventory-item-name"]').allTextContents();
    }

    /**
     * Remove item from cart by name
     */
    async removeItem(itemName: string): Promise<void> {
        const item = this.cartItems.filter({ hasText: itemName });
        const removeButton = item.locator('button').filter({ hasText: 'Remove' });
        await removeButton.click();
    }

    /**
     * Remove item from cart by index (0-based)
     */
    async removeItemByIndex(index: number): Promise<void> {
        const item = this.cartItems.nth(index);
        const removeButton = item.locator('button').filter({ hasText: 'Remove' });
        await removeButton.click();
    }

    /**
     * Click continue shopping button
     */
    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    /**
     * Click checkout button
     */
    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }

    /**
     * Verify cart is empty
     */
    async verifyCartIsEmpty(): Promise<void> {
        await expect(this.cartItems).toHaveCount(0);
    }

    /**
     * Verify item is in cart
     */
    async verifyItemInCart(itemName: string): Promise<void> {
        const item = this.cartItems.filter({ hasText: itemName });
        await expect(item).toBeVisible();
    }

    /**
     * Verify item is not in cart
     */
    async verifyItemNotInCart(itemName: string): Promise<void> {
        const item = this.cartItems.filter({ hasText: itemName });
        await expect(item).not.toBeVisible();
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
}
