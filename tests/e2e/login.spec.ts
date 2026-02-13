import { test, expect } from '../fixtures';
import { TestUsers } from '../pages';
import { errorMessages } from '../utils';

test.describe('Login Page', () => {

    test.describe('Happy Path', () => {
        test('LGN001 - Given the user has valid credentials, when the user submits the login form, then the app shall redirect to the inventory page', async ({ loginPage, inventoryPage, page }) => {
            //S1: Navigate to login page
            await loginPage.navigate();

            //S2: Enter standard user credentials and submit
            await loginPage.login(TestUsers.STANDARD);

            //V1: Verify redirect to inventory page
            await expect(page).toHaveURL(/inventory\.html/);

            //V2: Verify inventory page elements are loaded
            await inventoryPage.verifyPageLoaded();
        });
    });

    test.describe('Unhappy Path', () => {
        test.beforeEach(async ({ loginPage }) => {
            await loginPage.navigate();
        });

        test('LGN002 - Given the user account is locked out, when the user attempts to login, then the app shall display a locked out error message', async ({ loginPage }) => {
            //S1: Attempt login with locked out user
            await loginPage.login(TestUsers.LOCKED_OUT);

            //V1: Verify locked out error message is displayed
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toBe(errorMessages.login.LOCKED_OUT);
        });

        test('LGN003 - Given the user enters an invalid username and password, when the user clicks the login button, then the app shall display an invalid credentials error', async ({ loginPage }) => {
            //S1: Attempt login with invalid credentials
            await loginPage.login({ username: 'invalid_user', password: 'wrong_password' });

            //V1: Verify invalid credentials error message is displayed
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toBe(errorMessages.login.INVALID_CREDENTIALS);
        });

        test('LGN004 - Given the password field is filled but the username field is empty, when the user clicks the login button, then the app shall display a username required error', async ({ loginPage }) => {
            //S1: Enter only password
            await loginPage.enterPassword('secret_sauce');

            //S2: Click login button
            await loginPage.clickLogin();

            //V1: Verify username required error message is displayed
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toBe(errorMessages.login.USERNAME_REQUIRED);
        });

        test('LGN005 - Given the username field is filled but the password field is empty, when the user clicks the login button, then the app shall display a password required error', async ({ loginPage }) => {
            //S1: Enter only username
            await loginPage.enterUsername('standard_user');

            //S2: Click login button
            await loginPage.clickLogin();

            //V1: Verify password required error message is displayed
            const errorMessage = await loginPage.getErrorMessage();
            expect(errorMessage).toBe(errorMessages.login.PASSWORD_REQUIRED);
        });

        test('LGN006 - Given an error message is displayed on the login page, when the user clicks the error close button, then the app shall remove the error message from view', async ({ loginPage }) => {
            //S1: Trigger login error by clicking without credentials
            await loginPage.clickLogin();

            //V1: Verify error message is visible
            await expect(loginPage.errorMessage).toBeVisible();

            //S2: Click error close button
            await loginPage.closeError();

            //V2: Verify error message is no longer visible
            await expect(loginPage.errorMessage).not.toBeVisible();
        });
    });

    test.describe('UI Verification', () => {
        test('LGN007 - Given the user navigates to the login page, when the page loads, then the app shall display all login form elements', async ({ loginPage }) => {
            //S1: Navigate to login page
            await loginPage.navigate();

            //V1: Verify page loaded with all required elements
            await loginPage.verifyPageLoaded();
        });
    });
});
