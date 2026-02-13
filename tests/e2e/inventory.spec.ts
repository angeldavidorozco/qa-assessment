import { authenticatedTest as test, test as unauthTest, expect } from '../fixtures';
import { SortOptions, TestUsers } from '../pages';
import { productNames } from '../utils';
import { testInventoryItems } from '../utils/test-inventory';
import { sortAlphabetically, sortByPrice } from '../utils/helpers';

test.describe('Inventory Page', () => {

    test.describe('Happy Path', () => {
        test('INV001 - Given the user is logged in, when they add multiple products to cart and navigate to cart, then the app shall display all selected products', async ({ inventoryPage, cartPage, page }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Add first product to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);

            //V1: Verify cart badge shows 1
            expect(await inventoryPage.getCartBadgeCount()).toBe(1);

            //S2: Add second product to cart
            await inventoryPage.addProductToCart(productNames.BIKE_LIGHT);

            //V2: Verify cart badge shows 2
            expect(await inventoryPage.getCartBadgeCount()).toBe(2);

            //S3: Add third product to cart
            await inventoryPage.addProductToCart(productNames.BOLT_TSHIRT);

            //V3: Verify cart badge shows 3
            expect(await inventoryPage.getCartBadgeCount()).toBe(3);

            //S4: Navigate to cart
            await inventoryPage.goToCart();

            //V4: Verify navigation to cart page
            await expect(page).toHaveURL(/cart\.html/);

            //V5: Verify all 3 items are in cart
            const itemCount = await cartPage.getCartItemCount();
            expect(itemCount).toBe(3);
        });

        test('INV002 - Given the user is on the inventory page, when they sort products by name A-Z, then the app shall display products in alphabetical order', async ({ inventoryPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Select name A-Z sort option
            await inventoryPage.sortProducts(SortOptions.NAME_ASC);

            //S3: Get all product names
            const names = await inventoryPage.getAllProductNames();
            const sortedNames = sortAlphabetically(names);

            //V1: Verify products are sorted alphabetically
            expect(names).toEqual(sortedNames);
        });

        test('INV003 - Given the user is on the inventory page, when they sort products by name Z-A, then the app shall display products in reverse alphabetical order', async ({ inventoryPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Select name Z-A sort option
            await inventoryPage.sortProducts(SortOptions.NAME_DESC);

            //S3: Get all product names
            const names = await inventoryPage.getAllProductNames();
            const sortedNames = sortAlphabetically(names, true);

            //V1: Verify products are sorted in reverse alphabetical order
            expect(names).toEqual(sortedNames);
        });

        test('INV004 - Given the user is on the inventory page, when they sort products by price low to high, then the app shall display products in ascending price order', async ({ inventoryPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Select price low to high sort option
            await inventoryPage.sortProducts(SortOptions.PRICE_LOW_HIGH);

            //S3: Get all product prices
            const prices = await inventoryPage.getAllProductPrices();
            const sortedPrices = sortByPrice(prices);

            //V1: Verify products are sorted by price low to high
            expect(prices).toEqual(sortedPrices);
        });

        test('INV005 - Given the user is on the inventory page, when they sort products by price high to low, then the app shall display products in descending price order', async ({ inventoryPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Select price high to low sort option
            await inventoryPage.sortProducts(SortOptions.PRICE_HIGH_LOW);

            //S3: Get all product prices
            const prices = await inventoryPage.getAllProductPrices();
            const sortedPrices = sortByPrice(prices, true);

            //V1: Verify products are sorted by price high to low
            expect(prices).toEqual(sortedPrices);
        });

        test('INV006 - Given the user has a product in the cart, when they click the remove button, then the app shall remove the product and decrement the cart badge', async ({ inventoryPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Add product to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);

            //V1: Verify product is in cart
            expect(await inventoryPage.getCartBadgeCount()).toBe(1);
            await inventoryPage.verifyProductInCart(productNames.BACKPACK);

            //S3: Remove product from cart
            await inventoryPage.removeProductFromCart(productNames.BACKPACK);

            //V2: Verify cart badge is now 0
            expect(await inventoryPage.getCartBadgeCount()).toBe(0);

            //V3: Verify product shows add button again
            await inventoryPage.verifyProductNotInCart(productNames.BACKPACK);
        });

        test('INV007 - Given the user is logged in, when they select logout from the hamburger menu, then the app shall redirect to the login page', async ({ inventoryPage, page }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Click logout from menu
            await inventoryPage.logout();

            //V1: Verify redirection to login page
            await expect(page).toHaveURL(/saucedemo\.com\/?$/);
        });
    });

    test.describe('UI Verification', () => {
        test('INV008 - Given the user is logged in, when the inventory page loads, then the app shall display exactly six products with complete information', async ({ inventoryPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //V1: Verify page title is displayed
            await expect(inventoryPage.pageTitle).toHaveText('Products');

            //S2: Get product count from grid
            const productCount = await inventoryPage.getProductCount();

            //V2: Verify exactly 6 products are displayed
            expect(productCount).toBe(6);

            //S3: Get product information from first product
            const productInfo = await inventoryPage.getProductInfoByIndex(0);

            //V3: Verify product name is present
            expect(productInfo.name).toBeTruthy();

            //V4: Verify product description is present
            expect(productInfo.description).toBeTruthy();

            //V5: Verify product price is in correct format
            expect(productInfo.price).toMatch(/^\$\d+\.\d{2}$/);

            //V6: Verify product image URL is present
            expect(productInfo.imageUrl).toBeTruthy();
        });

        test('INV009 - Given the user is on the inventory page, when they add items to cart and then sort products, then the app shall keep the selected items in the cart', async ({ inventoryPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Add two products to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.addProductToCart(productNames.BIKE_LIGHT);

            //V1: Verify cart badge shows 2
            expect(await inventoryPage.getCartBadgeCount()).toBe(2);

            //V2: Verify both products show Remove button
            await inventoryPage.verifyProductInCart(productNames.BACKPACK);
            await inventoryPage.verifyProductInCart(productNames.BIKE_LIGHT);

            //S3: Sort by name Z-A
            await inventoryPage.sortProducts(SortOptions.NAME_DESC);

            //V3: Verify cart badge still shows 2 after sort
            expect(await inventoryPage.getCartBadgeCount()).toBe(2);

            //V4: Verify both products still show Remove button after sort
            await inventoryPage.verifyProductInCart(productNames.BACKPACK);
            await inventoryPage.verifyProductInCart(productNames.BIKE_LIGHT);

            //S4: Sort by price low to high
            await inventoryPage.sortProducts(SortOptions.PRICE_LOW_HIGH);

            //V5: Verify cart badge still shows 2 after second sort
            expect(await inventoryPage.getCartBadgeCount()).toBe(2);

            //V6: Verify both products still show Remove button after second sort
            await inventoryPage.verifyProductInCart(productNames.BACKPACK);
            await inventoryPage.verifyProductInCart(productNames.BIKE_LIGHT);

            //S5: Sort by price high to low
            await inventoryPage.sortProducts(SortOptions.PRICE_HIGH_LOW);

            //V7: Verify cart badge still shows 2 after third sort
            expect(await inventoryPage.getCartBadgeCount()).toBe(2);

            //V8: Verify both products still show Remove button after third sort
            await inventoryPage.verifyProductInCart(productNames.BACKPACK);
            await inventoryPage.verifyProductInCart(productNames.BIKE_LIGHT);
        });

        test('INV010 - Given the user is on the inventory page, when they click a product title, then the app shall open the product detail page with correct information and an add to cart button', async ({ inventoryPage, productDetailPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Click on Backpack product title
            await inventoryPage.clickProduct(productNames.BACKPACK);

            //V1: Verify product detail page is loaded
            await productDetailPage.verifyPageLoaded();

            //V2: Verify product name matches
            const name = await productDetailPage.getProductName();
            expect(name).toBe(productNames.BACKPACK);

            //V3: Verify product description is present
            const description = await productDetailPage.getProductDescription();
            expect(description).toBeTruthy();

            //V4: Verify product price is displayed
            const price = await productDetailPage.getProductPrice();
            expect(price).toMatch(/^\$\d+\.\d{2}$/);

            //V5: Verify product image is displayed
            const imageSrc = await productDetailPage.getProductImageSrc();
            expect(imageSrc).toBeTruthy();

            //V6: Verify Add to Cart button is visible
            await productDetailPage.verifyAddToCartVisible();
        });

        test('INV011 - Given the user is on the inventory page, when they click a product image, then the app shall open the product detail page', async ({ inventoryPage, productDetailPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Click on Bike Light product image
            await inventoryPage.clickProductImage(productNames.BIKE_LIGHT);

            //V1: Verify product detail page is loaded
            await productDetailPage.verifyPageLoaded();

            //V2: Verify product name matches
            const name = await productDetailPage.getProductName();
            expect(name).toBe(productNames.BIKE_LIGHT);
        });

        test('INV012 - Given the user is on the product detail page, when they add the item to cart and navigate back to products, then the app shall retain the cart state', async ({ inventoryPage, productDetailPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Click on Backpack product title
            await inventoryPage.clickProduct(productNames.BACKPACK);

            //V1: Verify product detail page is loaded
            await productDetailPage.verifyPageLoaded();

            //S3: Add item to cart from detail page
            await productDetailPage.addToCart();

            //V2: Verify Remove button is now visible (item is in cart)
            await productDetailPage.verifyRemoveVisible();

            //S4: Navigate back to products
            await productDetailPage.backToProducts();

            //V3: Verify inventory page is loaded again
            await inventoryPage.verifyPageLoaded();

            //V4: Verify cart badge shows 1
            expect(await inventoryPage.getCartBadgeCount()).toBe(1);

            //V5: Verify the product shows Remove button on inventory page
            await inventoryPage.verifyProductInCart(productNames.BACKPACK);
        });

        test('INV013 - Given the user is on the inventory page, when they check product details against the test inventory, then the app shall display consistent product information', async ({ inventoryPage }) => {
            //S1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            for (const [index, expectedItem] of testInventoryItems.entries()) {
                //S2: Get product info from inventory grid for each test inventory item
                const allNames = await inventoryPage.getAllProductNames();
                const productIndex = allNames.indexOf(expectedItem.name);
                expect(productIndex, `Product "${expectedItem.name}" not found in inventory`).toBeGreaterThanOrEqual(0);

                const productInfo = await inventoryPage.getProductInfoByIndex(productIndex);

                //V1: Verify product name matches expected
                expect(productInfo.name).toBe(expectedItem.name);

                //V2: Verify product price matches expected
                expect(productInfo.price).toBe(expectedItem.price);

                //V3: Verify product image matches expected
                expect(productInfo.imageUrl).toBe(expectedItem.imageSrc);
            }
        });
    });

    test.describe('Known Bugs', () => {
        unauthTest.skip('INV014 - BUG: Given the user is logged in and has items in the cart, when they log out and log back in as a different user, then the app shall reset the cart count (currently does not reset)', async ({ loginPage, inventoryPage, page }) => {
            //S1: Log in as standard user
            await loginPage.navigate();
            await loginPage.login(TestUsers.STANDARD);

            //V1: Verify inventory page is loaded
            await inventoryPage.verifyPageLoaded();

            //S2: Add two products to cart
            await inventoryPage.addProductToCart(productNames.BACKPACK);
            await inventoryPage.addProductToCart(productNames.BIKE_LIGHT);

            //V2: Verify cart badge shows 2
            expect(await inventoryPage.getCartBadgeCount()).toBe(2);

            //S3: Logout
            await inventoryPage.logout();
            await expect(page).toHaveURL(/saucedemo\.com\/?$/);

            //S4: Log in as visual_user
            await loginPage.login(TestUsers.VISUAL);

            //V3: Verify inventory page is loaded for visual_user
            await inventoryPage.verifyPageLoaded();

            //V4: EXPECTED: Cart badge should be 0 for new user session
            //V4: ACTUAL: Cart badge may still show 2 from previous session (BUG)
            expect(await inventoryPage.getCartBadgeCount()).toBe(0);
        });

        unauthTest.skip('INV015 - BUG: Given the standard_user sees correct product information, when visual_user logs in and views the same products, then the app shall display identical product data (currently shows different images)', async ({ loginPage, inventoryPage }) => {
            // BUG DESCRIPTION: visual_user sees different product images and potentially
            // different information than standard_user for the same products. This is a
            // known rendering bug where the visual_user account displays incorrect assets.

            //S1: Log in as standard user and collect product data
            await loginPage.navigate();
            await loginPage.login(TestUsers.STANDARD);
            await inventoryPage.verifyPageLoaded();

            const standardUserData: { name: string; price: string; imageUrl: string }[] = [];
            for (const expectedItem of testInventoryItems) {
                const allNames = await inventoryPage.getAllProductNames();
                const idx = allNames.indexOf(expectedItem.name);
                const info = await inventoryPage.getProductInfoByIndex(idx);
                standardUserData.push({ name: info.name, price: info.price, imageUrl: info.imageUrl });
            }

            //S2: Logout
            await inventoryPage.logout();

            //S3: Log in as visual_user
            await loginPage.login(TestUsers.VISUAL);
            await inventoryPage.verifyPageLoaded();

            //S4: Collect product data for visual_user and compare
            for (const [index, expectedItem] of testInventoryItems.entries()) {
                const allNames = await inventoryPage.getAllProductNames();
                const idx = allNames.indexOf(expectedItem.name);
                expect(idx, `Product "${expectedItem.name}" not found for visual_user`).toBeGreaterThanOrEqual(0);

                const info = await inventoryPage.getProductInfoByIndex(idx);

                //V1: EXPECTED: Product name should match standard_user
                expect(info.name).toBe(standardUserData[index].name);

                //V2: EXPECTED: Product price should match standard_user
                expect(info.price).toBe(standardUserData[index].price);

                //V3: EXPECTED: Product image should match standard_user
                //V3: ACTUAL: visual_user displays different images (BUG)
                expect(info.imageUrl).toBe(standardUserData[index].imageUrl);
            }
        });
    });
});
