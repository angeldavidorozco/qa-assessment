import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Product Detail Page Object for SauceDemo
 * Handles the individual product detail view accessed by clicking
 * on a product name or image from the inventory page.
 */
export class ProductDetailPage extends BasePage {
    // Product information
    readonly productName: Locator;
    readonly productDescription: Locator;
    readonly productPrice: Locator;
    readonly productImage: Locator;

    // Action buttons
    readonly addToCartButton: Locator;
    readonly removeButton: Locator;
    readonly backToProductsButton: Locator;

    constructor(page: Page) {
        super(page);

        // Product info
        this.productName = page.locator('[data-test="inventory-item-name"]');
        this.productDescription = page.locator('[data-test="inventory-item-desc"]');
        this.productPrice = page.locator('[data-test="inventory-item-price"]');
        this.productImage = page.locator('img.inventory_details_img');

        // Buttons
        this.addToCartButton = page.locator('button').filter({ hasText: 'Add to cart' });
        this.removeButton = page.locator('button').filter({ hasText: 'Remove' });
        this.backToProductsButton = page.locator('[data-test="back-to-products"]');
    }

    /**
     * Verify the product detail page is loaded
     */
    async verifyPageLoaded(): Promise<void> {
        await expect(this.productName).toBeVisible();
        await expect(this.productImage).toBeVisible();
        await expect(this.backToProductsButton).toBeVisible();
    }

    /**
     * Get the product name text
     */
    async getProductName(): Promise<string> {
        return (await this.productName.textContent()) || '';
    }

    /**
     * Get the product description text
     */
    async getProductDescription(): Promise<string> {
        return (await this.productDescription.textContent()) || '';
    }

    /**
     * Get the product price text
     */
    async getProductPrice(): Promise<string> {
        return (await this.productPrice.textContent()) || '';
    }

    /**
     * Get the product image src attribute
     */
    async getProductImageSrc(): Promise<string> {
        return (await this.productImage.getAttribute('src')) || '';
    }

    /**
     * Click Add to Cart button on detail page
     */
    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    /**
     * Click Remove button on detail page
     */
    async removeFromCart(): Promise<void> {
        await this.removeButton.click();
    }

    /**
     * Click Back to Products button
     */
    async backToProducts(): Promise<void> {
        await this.backToProductsButton.click();
    }

    /**
     * Verify Add to Cart button is visible (item not in cart)
     */
    async verifyAddToCartVisible(): Promise<void> {
        await expect(this.addToCartButton).toBeVisible();
    }

    /**
     * Verify Remove button is visible (item is in cart)
     */
    async verifyRemoveVisible(): Promise<void> {
        await expect(this.removeButton).toBeVisible();
    }
}
