import { Page, Locator } from '@playwright/test';

/**
 * Base page class that all page objects extend.
 * Contains common methods and utilities shared across pages.
 */
export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navigate to a specific path
     */
    async goto(path: string = '/'): Promise<void> {
        await this.page.goto(path);
    }

    /**
     * Wait for page to be fully loaded
     */
    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Get the current page URL
     */
    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }

    /**
     * Get the page title
     */
    async getTitle(): Promise<string> {
        return this.page.title();
    }

    /**
     * Check if an element is visible
     */
    async isVisible(locator: Locator): Promise<boolean> {
        return locator.isVisible();
    }

    /**
     * Wait for an element to be visible
     */
    async waitForElement(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
    }

    /**
     * Take a screenshot with a custom name
     */
    async takeScreenshot(name: string): Promise<void> {
        await this.page.screenshot({ path: `test-results/screenshots/${name}.png` });
    }
}
