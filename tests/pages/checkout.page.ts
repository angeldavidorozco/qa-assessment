import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Customer information for checkout
 */
export interface CustomerInfo {
    firstName: string;
    lastName: string;
    postalCode: string;
}

/**
 * Checkout Page Object for SauceDemo
 * Handles the multi-step checkout process
 */
export class CheckoutPage extends BasePage {
    // Step One - Customer Information
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;
    readonly errorButton: Locator;

    // Step Two - Overview
    readonly summaryInfo: Locator;
    readonly cartItems: Locator;
    readonly subtotalLabel: Locator;
    readonly taxLabel: Locator;
    readonly totalLabel: Locator;
    readonly finishButton: Locator;
    readonly cancelButtonOverview: Locator;

    // Complete
    readonly completeHeader: Locator;
    readonly completeText: Locator;
    readonly backHomeButton: Locator;
    readonly checkmarkImage: Locator;

    // Page title
    readonly pageTitle: Locator;

    constructor(page: Page) {
        super(page);

        // Step One - Customer Information
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.errorButton = page.locator('[data-test="error-button"]');

        // Step Two - Overview
        this.summaryInfo = page.locator('[data-test="summary-info"]');
        this.cartItems = page.locator('[data-test="inventory-item"]');
        this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
        this.taxLabel = page.locator('[data-test="tax-label"]');
        this.totalLabel = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.cancelButtonOverview = page.locator('[data-test="cancel"]');

        // Complete
        this.completeHeader = page.locator('[data-test="complete-header"]');
        this.completeText = page.locator('[data-test="complete-text"]');
        this.backHomeButton = page.locator('[data-test="back-to-products"]');
        this.checkmarkImage = page.locator('[data-test="pony-express"]');

        // Page title
        this.pageTitle = page.locator('[data-test="title"]');
    }

    /**
     * Navigate directly to checkout step one
     */
    async navigate(): Promise<void> {
        await this.goto('/checkout-step-one.html');
    }

    /**
     * Verify checkout step one page is loaded
     */
    async verifyStepOneLoaded(): Promise<void> {
        await expect(this.pageTitle).toHaveText('Checkout: Your Information');
        await expect(this.firstNameInput).toBeVisible();
    }

    /**
     * Verify checkout step two (overview) page is loaded
     */
    async verifyStepTwoLoaded(): Promise<void> {
        await expect(this.pageTitle).toHaveText('Checkout: Overview');
        await expect(this.finishButton).toBeVisible();
    }

    /**
     * Verify checkout complete page is loaded
     */
    async verifyCompleteLoaded(): Promise<void> {
        await expect(this.pageTitle).toHaveText('Checkout: Complete!');
        await expect(this.completeHeader).toBeVisible();
    }

    /**
     * Fill in customer information
     */
    async fillCustomerInfo(info: CustomerInfo): Promise<void> {
        await this.firstNameInput.fill(info.firstName);
        await this.lastNameInput.fill(info.lastName);
        await this.postalCodeInput.fill(info.postalCode);
    }

    /**
     * Click continue button
     */
    async continue(): Promise<void> {
        await this.continueButton.click();
    }

    /**
     * Click cancel button on step one
     */
    async cancel(): Promise<void> {
        await this.cancelButton.click();
    }

    /**
     * Click cancel/back button on checkout overview (step two)
     */
    async cancelFromOverview(): Promise<void> {
        await this.cancelButtonOverview.click();
    }

    /**
     * Complete step one with customer info
     */
    async completeStepOne(info: CustomerInfo): Promise<void> {
        await this.fillCustomerInfo(info);
        await this.continue();
    }

    /**
     * Get the error message text
     */
    async getErrorMessage(): Promise<string> {
        await this.errorMessage.waitFor({ state: 'visible' });
        return (await this.errorMessage.textContent()) || '';
    }

    /**
     * Check if error message is displayed
     */
    async isErrorDisplayed(): Promise<boolean> {
        return this.errorMessage.isVisible();
    }

    /**
     * Get the subtotal value
     */
    async getSubtotal(): Promise<string> {
        const text = await this.subtotalLabel.textContent();
        return text?.replace('Item total: ', '') || '';
    }

    /**
     * Get the tax value
     */
    async getTax(): Promise<string> {
        const text = await this.taxLabel.textContent();
        return text?.replace('Tax: ', '') || '';
    }

    /**
     * Get the total value
     */
    async getTotal(): Promise<string> {
        const text = await this.totalLabel.textContent();
        return text?.replace('Total: ', '') || '';
    }

    /**
     * Get the number of items in checkout
     */
    async getItemCount(): Promise<number> {
        return this.cartItems.count();
    }

    /**
     * Click finish button to complete order
     */
    async finishOrder(): Promise<void> {
        await this.finishButton.click();
    }

    /**
     * Get the complete header text
     */
    async getCompleteHeaderText(): Promise<string> {
        return (await this.completeHeader.textContent()) || '';
    }

    /**
     * Get the complete message text
     */
    async getCompleteText(): Promise<string> {
        return (await this.completeText.textContent()) || '';
    }

    /**
     * Click back home button
     */
    async backToHome(): Promise<void> {
        await this.backHomeButton.click();
    }

    /**
     * Verify order completion success
     */
    async verifyOrderComplete(): Promise<void> {
        await this.verifyCompleteLoaded();
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
        await expect(this.checkmarkImage).toBeVisible();
    }
}
