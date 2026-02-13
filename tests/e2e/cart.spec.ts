import { authenticatedTest as test, expect } from '../fixtures';
import { productNames } from '../utils';

test.describe('Cart Page', () => {

    test.describe('Happy Path', () => {
        test('CRT001 - Given the user has added products to the cart, when they navigate to the cart page, then the app shall display all added items with complete information', async ({ inventoryPage, cartPage }) => {
            //S1: Add first product to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);

            //S2: Add second product to cart
            await inventoryPage.addProductToCart(productNames.BIKE_LIGHT);

            //S3: Navigate to cart page
            await inventoryPage.goToCart();

            //V1: Verify cart page is loaded
            await cartPage.verifyPageLoaded();

            //V2: Verify exactly 2 items are in cart
            const itemCount = await cartPage.getCartItemCount();
            expect(itemCount).toBe(2);

            //S4: Get all item names from cart
            const itemNames = await cartPage.getAllCartItemNames();

            //V3: Verify backpack item is in cart
            expect(itemNames).toContain(productNames.BACKPACK);

            //V4: Verify bike light item is in cart
            expect(itemNames).toContain(productNames.BIKE_LIGHT);

            //S5: Get first item information
            const itemInfo = await cartPage.getCartItemInfoByIndex(0);

            //V5: Verify item name is present
            expect(itemInfo.name).toBeTruthy();

            //V6: Verify item description is present
            expect(itemInfo.description).toBeTruthy();

            //V7: Verify item price is in correct format
            expect(itemInfo.price).toMatch(/^\$\d+\.\d{2}$/);

            //V8: Verify item quantity is 1
            expect(itemInfo.quantity).toBe('1');
        });

        test('CRT002 - Given the user has items in the cart, when they remove an item, then the app shall update the cart and badge count accordingly', async ({ inventoryPage, cartPage }) => {
            //S1: Add two products to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.addProductToCart(productNames.BIKE_LIGHT);

            //S2: Navigate to cart page
            await inventoryPage.goToCart();

            //V1: Verify initial item count is 2
            expect(await cartPage.getCartItemCount()).toBe(2);

            //S3: Click remove button for backpack
            await cartPage.removeItem(productNames.BACKPACK);

            //V2: Verify item count is now 1
            expect(await cartPage.getCartItemCount()).toBe(1);

            //V3: Verify backpack is no longer in cart
            await cartPage.verifyItemNotInCart(productNames.BACKPACK);

            //V4: Verify bike light is still in cart
            await cartPage.verifyItemInCart(productNames.BIKE_LIGHT);

            //V5: Verify badge count is now 1
            const badgeCount = await cartPage.getCartBadgeCount();
            expect(badgeCount).toBe(1);
        });

        test('CRT003 - Given the user is on the cart page, when they click continue shopping, then the app shall navigate back to the inventory page', async ({ inventoryPage, cartPage, page }) => {
            //S1: Navigate to cart page
            await inventoryPage.goToCart();

            //S2: Click continue shopping button
            await cartPage.continueShopping();

            //V1: Verify navigation to inventory page
            await expect(page).toHaveURL(/inventory\.html/);
        });

        test('CRT004 - Given the user has items in the cart, when they click checkout, then the app shall navigate to checkout step one', async ({ inventoryPage, cartPage, checkoutPage, page }) => {
            //S1: Add a product to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);

            //S2: Navigate to cart page
            await inventoryPage.goToCart();

            //S3: Click checkout button
            await cartPage.checkout();

            //V1: Verify navigation to checkout step one
            await expect(page).toHaveURL(/checkout-step-one\.html/);

            //V2: Verify checkout step one is loaded
            await checkoutPage.verifyStepOneLoaded();
        });
    });

    test.describe('Empty Cart Behavior', () => {
        test('CRT005 - Given the user has not added any items, when they navigate to the cart page, then the app shall display an empty cart', async ({ inventoryPage, cartPage }) => {
            //S1: Navigate directly to cart without adding items
            await inventoryPage.goToCart();

            //S2: Verify cart page is loaded
            await cartPage.verifyPageLoaded();

            //V1: Verify cart is empty with no items
            await cartPage.verifyCartIsEmpty();
        });
    });

    test.describe('Known Bugs', () => {
        test.skip('CRT006 - BUG: Given the cart is empty, when the user proceeds to checkout, then the app shall prevent checkout and display an error (currently allows empty cart checkout)', async ({ inventoryPage, cartPage, page }) => {
            // BUG DESCRIPTION: The application allows users to proceed through checkout
            // even when the cart is empty. This should be prevented with a validation error.

            //S1: Navigate to empty cart
            await inventoryPage.goToCart();

            //S2: Click checkout button on empty cart
            await cartPage.checkout();

            //V1: EXPECTED: App should prevent checkout and show error message
            //V1: ACTUAL: Navigation to checkout step one is allowed (BUG)
            await expect(page).not.toHaveURL(/checkout-step-one\.html/);
        });
    });
});
