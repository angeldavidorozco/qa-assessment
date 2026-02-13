/**
 * Test data for SauceDemo E2E tests
 */

/**
 * Valid customer information for checkout
 */
export const validCustomer = {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
};

/**
 * Product names available in the store
 */
export const productNames = {
    BACKPACK: 'Sauce Labs Backpack',
    BIKE_LIGHT: 'Sauce Labs Bike Light',
    BOLT_TSHIRT: 'Sauce Labs Bolt T-Shirt',
    FLEECE_JACKET: 'Sauce Labs Fleece Jacket',
    ONESIE: 'Sauce Labs Onesie',
    TSHIRT_RED: 'Test.allTheThings() T-Shirt (Red)',
} as const;

/**
 * Error messages from the application
 */
export const errorMessages = {
    login: {
        LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
        INVALID_CREDENTIALS: 'Epic sadface: Username and password do not match any user in this service',
        USERNAME_REQUIRED: 'Epic sadface: Username is required',
        PASSWORD_REQUIRED: 'Epic sadface: Password is required',
    },
    checkout: {
        FIRST_NAME_REQUIRED: 'Error: First Name is required',
        LAST_NAME_REQUIRED: 'Error: Last Name is required',
        POSTAL_CODE_REQUIRED: 'Error: Postal Code is required',
    },
};

/**
 * URLs used in tests
 */
export const urls = {
    BASE: 'https://www.saucedemo.com',
    LOGIN: '/',
    INVENTORY: '/inventory.html',
    CART: '/cart.html',
    CHECKOUT_STEP_ONE: '/checkout-step-one.html',
    CHECKOUT_STEP_TWO: '/checkout-step-two.html',
    CHECKOUT_COMPLETE: '/checkout-complete.html',
};
