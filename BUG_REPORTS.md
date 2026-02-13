
# Bug Reports

## BUG-001: Empty Cart Allows Checkout Navigation

**Severity:** Medium  
**User(s) affected:** All users (standard_user, visual_user, etc.)  
**Environment:** All

### Steps to Reproduce
1. Log in as `standard_user`
2. Do not add any items to the cart
3. Click the shopping cart icon to navigate to the cart page
4. Click the "Checkout" button

### Expected Result
The app should prevent checkout with an empty cart and display an error message (e.g., "Your cart is empty").

### Actual Result
The app navigates to the checkout step one page, allowing the user to proceed with an empty order.

### Evidence
Test case CRT006 documents this behavior (skipped).

### Notes
This bug allows users to complete orders with 0 items. Should add validation on the cart page or checkout entry point.

---

## BUG-002: Empty Order Can Be Completed

**Severity:** High  
**User(s) affected:** All users  
**Environment:** All

### Steps to Reproduce
1. Log in as `standard_user`
2. Navigate to cart (empty)
3. Click "Checkout"
4. Fill in customer information and click "Continue"
5. Click "Finish" on the overview page

### Expected Result
The app should block order completion when there are no items, displaying an error before the confirmation page.

### Actual Result
The order completes successfully, showing "Thank you for your order!" with no items purchased.

### Evidence
Test case CHK007 documents this behavior (skipped).

### Notes
Critical business logic flaw — users can place orders with $0.00 totals. Backend should reject empty orders.

---

## BUG-003: Checkout Total Not Rounded With 5 Items

**Severity:** Low  
**User(s) affected:** All users  
**Environment:** All

### Steps to Reproduce
1. Log in as `standard_user`
2. Add 5 items to the cart (Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie)
3. Navigate to cart and click "Checkout"
4. Fill in customer information and click "Continue"
5. Observe the "Total" value on the checkout overview

### Expected Result
The total should display a properly formatted currency value with exactly 2 decimal places (e.g., "$XX.XX").

### Actual Result
The total displays an unrounded floating-point value (e.g., "$XX.XX0000001").

### Evidence
Test case CHK008 documents this behavior (skipped).

### Notes
Likely a JavaScript floating-point precision issue. Recommend using `toFixed(2)` or a currency formatting library.

---

## BUG-004: Postal Code Field Accepts Any String

**Severity:** Low  
**User(s) affected:** All users  
**Environment:** All

### Steps to Reproduce
1. Log in as `standard_user`
2. Add an item to the cart and proceed to checkout
3. Enter valid first name and last name
4. Enter an invalid postal code (e.g., "not-a-zip!!!", "abcdef", "🎉🎉🎉")
5. Click "Continue"

### Expected Result
The app should validate the postal code format and display an error for invalid entries.

### Actual Result
The app accepts any arbitrary string and proceeds to the checkout overview.

### Evidence
Test case CHK009 documents this behavior (skipped).

### Notes
No format validation exists. Should validate for expected postal code patterns (e.g., 5-digit US ZIP, alphanumeric for international).

---

## BUG-005: Cart Persists Across User Sessions

**Severity:** High  
**User(s) affected:** All users switching accounts  
**Environment:** All

### Steps to Reproduce
1. Log in as `standard_user`
2. Add 2 items to the cart (badge shows "2")
3. Click the hamburger menu and select "Logout"
4. Log in as `visual_user` (or any other user)
5. Observe the cart badge

### Expected Result
The cart should be empty (badge shows nothing or "0") for the newly logged-in user.

### Actual Result
The cart badge still shows "2" — the previous user's cart items persist.

### Evidence
Test case INV014 documents this behavior (skipped).

### Notes
Cart state is stored in browser storage and not cleared on logout. This is a security/privacy concern — users could see another user's cart contents.

---

## BUG-006: visual_user Shows Different Product Images

**Severity:** Medium  
**User(s) affected:** visual_user  
**Environment:** All

### Steps to Reproduce
1. Log in as `standard_user`
2. Note the product images on the inventory page (e.g., Backpack image)
3. Log out and log in as `visual_user`
4. Observe the product images on the inventory page

### Expected Result
Product images should be consistent across all users — the same products should display the same images.

### Actual Result
Some product images are different for `visual_user` (intentional test behavior, but documented as a visual bug).

### Evidence
Test case INV015 documents this behavior (skipped).

### Notes
This is an intentional SauceDemo quirk for testing visual regression scenarios. In a real app, this would indicate a caching or user-specific rendering issue.

---

## BUG-007: Checkout Form Highlights All Fields Red on Error

**Severity:** Low  
**User(s) affected:** All users  
**Environment:** All

### Steps to Reproduce
1. Log in as `standard_user`
2. Add an item to the cart and proceed to checkout
3. Fill in the "First Name" and "Last Name" fields with valid values
4. Leave "Postal Code" empty
5. Click "Continue"

### Expected Result
Only the "Postal Code" field should be highlighted in red, indicating it is the field with the error.

### Actual Result
All three fields (First Name, Last Name, Postal Code) turn red, even though two of them have valid input.

### Evidence
Visual observation during checkout flow testing.

### Notes
The error styling applies a red border to all input fields instead of just the invalid one. This creates user confusion about which field needs correction.

---

## BUG-008: visual_user Has UI Elements Out of Place

**Severity:** Medium  
**User(s) affected:** visual_user  
**Environment:** All

### Steps to Reproduce
1. Log in as `visual_user`
2. Observe the page layout on the inventory page
3. Note the position of the hamburger menu icon
4. Note the position of the shopping cart icon

### Expected Result
UI elements should be positioned consistently with other users (standard_user layout).

### Actual Result
The hamburger menu and shopping cart icons are visually displaced from their expected positions (may overlap other elements or appear offset).

### Evidence
Visual observation when logged in as visual_user.

### Notes
This is an intentional SauceDemo behavior to test visual regression detection. In a real app, this would indicate CSS/layout rendering issues specific to certain user states.

---

## BUG-009: Login Page Text Overflows Input Box

**Severity:** Low  
**User(s) affected:** All users  
**Environment:** All

### Steps to Reproduce
1. Navigate to the login page (https://www.saucedemo.com)
2. Observe the credential hints text at the bottom of the login form
3. Note how the text interacts with the container boundaries

### Expected Result
All text should be properly contained within its designated container, with appropriate padding and overflow handling.

### Actual Result
Some text extends beyond the top or bottom boundaries of its containing box, appearing clipped or overlapping adjacent elements.

### Evidence
Visual observation on the login page.

### Notes
CSS overflow or line-height issue. May affect readability on certain viewport sizes.

---

## BUG-010: No Quantity Selector for Cart Items

**Severity:** Medium  
**User(s) affected:** All users  
**Environment:** Chromium, macOS

### Steps to Reproduce
1. Log in as `standard_user`
2. Navigate to any product on the inventory page
3. Click "Add to cart"
4. Attempt to add a second quantity of the same item

### Expected Result
User should be able to specify quantity (e.g., "Add 2 to cart") or increment quantity from the cart page.

### Actual Result
There is no quantity selector anywhere in the app. To add multiple of the same item, users would need to... (not possible). Each product can only be added once.

### Evidence
Functional observation — no quantity controls exist on inventory, product detail, or cart pages.

### Notes
This is a significant UX limitation. Users cannot purchase multiple quantities of the same product. Recommend adding quantity selectors on the product detail page and/or cart page.
