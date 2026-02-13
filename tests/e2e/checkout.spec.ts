import { authenticatedTest as test, expect } from '../fixtures';
import { productNames, validCustomer, errorMessages } from '../utils';
import { parsePrice, calculateTax } from '../utils/helpers';

test.describe('Checkout Flow', () => {

    test.describe('Happy Path', () => {
        test('CHK001 - Given the user has items in the cart, when they complete the checkout flow with valid information, then the app shall display an order confirmation and allow returning to home', async ({
            inventoryPage,
            cartPage,
            checkoutPage,
            page
        }) => {
            //S1: Add products to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.addProductToCart(productNames.BIKE_LIGHT);

            //V1: Verify cart badge shows 2 items
            expect(await inventoryPage.getCartBadgeCount()).toBe(2);

            //S2: Navigate to cart page
            await inventoryPage.goToCart();
            await cartPage.verifyPageLoaded();

            //V2: Verify both items are in cart
            const cartItems = await cartPage.getAllCartItemNames();
            expect(cartItems).toHaveLength(2);

            //S3: Proceed to checkout
            await cartPage.checkout();

            //V3: Verify checkout step one is displayed
            await checkoutPage.verifyStepOneLoaded();

            //S4: Fill customer information and continue
            await checkoutPage.completeStepOne(validCustomer);

            //V4: Verify checkout step two (overview) is displayed
            await checkoutPage.verifyStepTwoLoaded();

            //S5: Verify items in overview
            const itemCount = await checkoutPage.getItemCount();
            expect(itemCount).toBe(2);

            //S6: Verify price calculations
            const subtotal = await checkoutPage.getSubtotal();
            const tax = await checkoutPage.getTax();
            const total = await checkoutPage.getTotal();

            //V5: Verify subtotal, tax and total are displayed
            expect(subtotal).toBeTruthy();
            expect(tax).toBeTruthy();
            expect(total).toBeTruthy();

            //S7: Calculate and verify expected values
            const subtotalValue = parsePrice(subtotal);
            const taxValue = parsePrice(tax);
            const totalValue = parsePrice(total);
            const expectedTax = calculateTax(subtotalValue);

            //V6: Verify tax calculation is correct (8%)
            expect(taxValue).toBeCloseTo(expectedTax, 2);

            //V7: Verify total is sum of subtotal and tax
            expect(totalValue).toBeCloseTo(subtotalValue + taxValue, 2);

            //S8: Click finish button to complete order
            await checkoutPage.finishOrder();

            //V8: Verify order completion page
            await checkoutPage.verifyOrderComplete();
            const headerText = await checkoutPage.getCompleteHeaderText();
            expect(headerText).toBe('Thank you for your order!');

            //S9: Return to home page
            await checkoutPage.backToHome();

            //V9: Verify navigation to inventory page
            await expect(page).toHaveURL(/inventory\.html/);

            //V10: Verify cart is empty after order
            expect(await inventoryPage.getCartBadgeCount()).toBe(0);
        });

        test('CHK002 - Given the user is on the checkout overview page, when they click the cancel/back button, then the app shall return to the inventory page', async ({
            inventoryPage,
            cartPage,
            checkoutPage,
            page
        }) => {
            //S1: Add product and navigate through checkout to overview
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.goToCart();
            await cartPage.checkout();
            await checkoutPage.completeStepOne(validCustomer);

            //V1: Verify on checkout overview page
            await checkoutPage.verifyStepTwoLoaded();

            //S2: Click cancel/back button on overview page
            await checkoutPage.cancelFromOverview();

            //V2: Verify navigation back to inventory page
            await expect(page).toHaveURL(/inventory\.html/);
        });

        test('CHK003 - Given the user is on the checkout step one page, when they click the cancel button, then the app shall return to the cart page', async ({
            inventoryPage,
            cartPage,
            checkoutPage,
            page
        }) => {
            //S1: Add product and navigate to checkout step one
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.goToCart();
            await cartPage.checkout();

            //V1: Verify on checkout step one
            await checkoutPage.verifyStepOneLoaded();

            //S2: Click cancel button
            await checkoutPage.cancel();

            //V2: Verify navigation back to cart page
            await expect(page).toHaveURL(/cart\.html/);
        });
    });

    test.describe('Unhappy Path', () => {
        test.beforeEach(async ({ inventoryPage, cartPage }) => {
            //S0: Setup - Add item to cart and navigate to checkout
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.goToCart();
            await cartPage.checkout();
        });

        test('CHK004 - Given the first name field is empty on the checkout form, when the user clicks continue, then the app shall display a first name required error', async ({ checkoutPage }) => {
            //S1: Fill customer info without first name
            await checkoutPage.fillCustomerInfo({
                firstName: '',
                lastName: validCustomer.lastName,
                postalCode: validCustomer.postalCode,
            });

            //S2: Click continue button
            await checkoutPage.continue();

            //V1: Verify first name required error is displayed
            const errorMessage = await checkoutPage.getErrorMessage();
            expect(errorMessage).toBe(errorMessages.checkout.FIRST_NAME_REQUIRED);
        });

        test('CHK005 - Given the last name field is empty on the checkout form, when the user clicks continue, then the app shall display a last name required error', async ({ checkoutPage }) => {
            //S1: Fill customer info without last name
            await checkoutPage.fillCustomerInfo({
                firstName: validCustomer.firstName,
                lastName: '',
                postalCode: validCustomer.postalCode,
            });

            //S2: Click continue button
            await checkoutPage.continue();

            //V1: Verify last name required error is displayed
            const errorMessage = await checkoutPage.getErrorMessage();
            expect(errorMessage).toBe(errorMessages.checkout.LAST_NAME_REQUIRED);
        });

        test('CHK006 - Given the postal code field is empty on the checkout form, when the user clicks continue, then the app shall display a postal code required error', async ({ checkoutPage }) => {
            //S1: Fill customer info without postal code
            await checkoutPage.fillCustomerInfo({
                firstName: validCustomer.firstName,
                lastName: validCustomer.lastName,
                postalCode: '',
            });

            //S2: Click continue button
            await checkoutPage.continue();

            //V1: Verify postal code required error is displayed
            const errorMessage = await checkoutPage.getErrorMessage();
            expect(errorMessage).toBe(errorMessages.checkout.POSTAL_CODE_REQUIRED);
        });
    });

    test.describe('Known Bugs', () => {
        test.skip('CHK007 - BUG: Given the cart is empty, when the user completes the entire checkout flow, then the app shall prevent order completion (currently allows empty order)', async ({
            inventoryPage,
            cartPage,
            checkoutPage,
            page
        }) => {
            // BUG DESCRIPTION: The application allows users to complete the entire checkout
            // process with an empty cart, resulting in an order with no items.
            // This should be prevented at the cart level before proceeding to checkout.

            //S1: Navigate to empty cart
            await inventoryPage.goToCart();

            //S2: Proceed to checkout with empty cart
            await cartPage.checkout();

            //V1: EXPECTED: App should prevent checkout with error
            //V1: ACTUAL: Checkout step one loads (BUG)
            await expect(page).not.toHaveURL(/checkout-step-one\.html/);

            //S3: Fill customer info and continue
            await checkoutPage.completeStepOne(validCustomer);

            //V2: EXPECTED: App should not allow proceeding
            //V2: ACTUAL: Overview page shows 0 items (BUG)
            await checkoutPage.verifyStepTwoLoaded();
            const itemCount = await checkoutPage.getItemCount();
            expect(itemCount).toBeGreaterThan(0); // This would fail - no items

            //S4: Complete order
            await checkoutPage.finishOrder();

            //V3: EXPECTED: App should prevent completing empty order
            //V3: ACTUAL: Order completes successfully with no items (BUG)
            await expect(page).not.toHaveURL(/checkout-complete\.html/);
        });

        test.skip('CHK008 - BUG: Given the user adds five items to the cart, when viewing the checkout overview total, then the app shall display a properly rounded total (currently shows unrounded value)', async ({
            inventoryPage,
            cartPage,
            checkoutPage
        }) => {
            // BUG DESCRIPTION: When adding 5 items to the cart, the total displayed
            // in checkout step 2 (overview) is not properly rounded to 2 decimal places.
            // The total shows extra decimal precision instead of a clean currency format.

            //S1: Add 5 items to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.addProductToCart(productNames.BIKE_LIGHT);
            await inventoryPage.addProductToCart(productNames.BOLT_TSHIRT);
            await inventoryPage.addProductToCart(productNames.FLEECE_JACKET);
            await inventoryPage.addProductToCart(productNames.ONESIE);

            //S2: Navigate through checkout to overview
            await inventoryPage.goToCart();
            await cartPage.checkout();
            await checkoutPage.completeStepOne(validCustomer);

            //S3: Get total value
            const total = await checkoutPage.getTotal();

            //V1: EXPECTED: Total should be properly rounded (e.g., "$XX.XX")
            //V1: ACTUAL: Total shows unrounded value (e.g., "$XX.XX0000001")
            const totalMatch = total.match(/^\$\d+\.\d{2}$/);
            expect(totalMatch).not.toBeNull();
        });

        test.skip('CHK009 - BUG: Given the user is on the checkout form, when they enter an invalid postal code format, then the app shall display a validation error (currently accepts any string)', async ({
            inventoryPage,
            cartPage,
            checkoutPage,
            page
        }) => {
            // BUG DESCRIPTION: The postal code field does not validate the input format.
            // Any arbitrary string (e.g., "not-a-zip", "abcdef", "!!@@##") is accepted.
            // The app should validate for proper postal code formats (e.g., 5-digit US ZIP).

            //S1: Add item to cart and navigate to checkout
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.goToCart();
            await cartPage.checkout();

            //S2: Fill form with invalid postal code
            await checkoutPage.fillCustomerInfo({
                firstName: 'Test',
                lastName: 'User',
                postalCode: 'not-a-valid-zipcode!!!',
            });

            //S3: Click continue
            await checkoutPage.continue();

            //V1: EXPECTED: App should display postal code format error
            //V1: ACTUAL: App accepts the invalid postal code and proceeds (BUG)
            await expect(page).not.toHaveURL(/checkout-step-two\.html/);
        });
    });
});
