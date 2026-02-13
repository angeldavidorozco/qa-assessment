import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Test user credentials available in SauceDemo
 */
export const TestUsers = {
    STANDARD: { username: 'standard_user', password: 'secret_sauce' },
    LOCKED_OUT: { username: 'locked_out_user', password: 'secret_sauce' },
    PROBLEM: { username: 'problem_user', password: 'secret_sauce' },
    PERFORMANCE_GLITCH: { username: 'performance_glitch_user', password: 'secret_sauce' },
    ERROR: { username: 'error_user', password: 'secret_sauce' },
    VISUAL: { username: 'visual_user', password: 'secret_sauce' },
} as const;

export type UserCredentials = {
    username: string;
    password: string;
};

/**
 * Login Page Object for SauceDemo
 * Handles authentication-related actions
 */
export class LoginPage extends BasePage {
    // Locators using data-test attributes (preferred) or stable selectors
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly errorButton: Locator;
    readonly logo: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.errorButton = page.locator('[data-test="error-button"]');
        this.logo = page.locator('.login_logo');
    }

    /**
     * Navigate to the login page
     */
    async navigate(): Promise<void> {
        await this.goto('/');
    }

    /**
     * Fill in the username field
     */
    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    /**
     * Fill in the password field
     */
    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    /**
     * Click the login button
     */
    async clickLogin(): Promise<void> {
        await this.loginButton.click();
    }

    /**
     * Perform a complete login with the given credentials
     */
    async login(credentials: UserCredentials): Promise<void> {
        await this.enterUsername(credentials.username);
        await this.enterPassword(credentials.password);
        await this.clickLogin();
    }

    /**
     * Perform login with standard user
     */
    async loginAsStandardUser(): Promise<void> {
        await this.login(TestUsers.STANDARD);
    }

    /**
     * Get the error message text
     */
    async getErrorMessage(): Promise<string> {
        await this.errorMessage.waitFor({ state: 'visible' });
        return this.errorMessage.textContent() as Promise<string>;
    }

    /**
     * Check if error message is displayed
     */
    async isErrorDisplayed(): Promise<boolean> {
        return this.errorMessage.isVisible();
    }

    /**
     * Close the error message
     */
    async closeError(): Promise<void> {
        await this.errorButton.click();
    }

    /**
     * Verify the login page is displayed
     */
    async verifyPageLoaded(): Promise<void> {
        await expect(this.logo).toBeVisible();
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }
}
