# Angel's Test Plan 

# Introduction

- The Goal of this test plan (And the challenge as a whole) is to provide a working Playwright E2E test framework that executes in the CI/CD and also adds as much coverage as possible for the SauceLabs test app. For the next 2 - 3 hours, I'll be leveraging LLM models to organize a working and scalable test structure out of scratch. Thankfully, the coding abilities of the latest LLM models allow me to add good code coverage without me having to manually write the code, except for some corrections, of course. This means we will have more time understanding the app and capturing all the main flows. 

Note: That's why I created qa-assessment/.github/instructions/e2eTestInstructions.instructions.md I think it's really helpful to have instructions that we can pass as a context to the agents, that way we don't have to rely on their context tokens and we can fine-tune this to be really good at following our formats (I didn't spend much time into it)

## Scope
The test scope focuses on the primary customer journey and the most business‑critical pages. Given how simple the website is, we can describe what the 'Intended User Journey' is:

User logs in -> Browses items -> Adds them to the cart -> Proceeds to checkout -> Adds additional information -> Verifies the transaction -> Finish the process (Huge Success!) 

Based on this happy path, we can identify the the most business‑critical flows that we will cover

- **Login page**: entry point and access control for all users. Should allow users with good credentials, and Should provide correct error messages in case they are required
- **Inventory (products) page**: browsing, sorting, and adding items to cart. The state should be propagated throughout the pages, the info should not change.
- **Cart page**: verifying added items and removal actions. The app should update the visual elements as expected
- **Checkout flow**: customer info, overview, and completion. With correct error messages displayed

These flows cover the highest‑value path and include key negative cases to validate stability.

## Test Organization
Tests are organized into the following categories within each spec file:
- **Happy Path**: Core functionality tests covering expected user behavior
- **Unhappy Path**: Error handling and validation tests
- **UI Verification**: Page element and display tests
- **Known Bugs**: Skipped tests documenting application defects (prefixed with `BUG:`)

## Test Cases (Prioritized)
**P0 = must pass, P1 = important, P2 = nice‑to‑have**
- By leveraging AI I was able to write up many test cases. The way these were created was by me manually checking the app based on the scope and taking notes of the flows (And bugs encountered). Based on what's needed for this task, I'll pick up my top 10 most important test cases based on business logic. 

I'll still provide a priorization for the rest

## Top 10

1. **P0** LGN001 — Standard user can log in successfully and land on inventory page.
2. **P0** LGN002 — Locked out user cannot log in and sees the locked out error.
3. **P0** INV001 — Add multiple products to cart and navigate to cart displays all items.
4. **P0** INV006 — Remove product from cart decrements badge and shows add button.
5. **P0** INV009 — Sorting keeps selected items in cart and preserves remove buttons.
6. **P0** INV014 — **BUG (Skipped)**: Cart count does not reset when logging in as a different user. (This counts as cross-user)
7. **P0** INV015 — **BUG (Skipped)**: visual_user shows different product images than standard_user. (This also counts)
8. **P0** CRT001 — Cart page displays all added items with complete information.
9. **P0** CHK007 — **BUG (Skipped)**: Empty cart checkout completes; it should be blocked.
10. **P0** CHK001 — Complete checkout flow with valid info displays confirmation.

## All tests list

### Authentication (LGN001-LGN007)
1. **P0** LGN001 — Standard user can log in successfully and land on inventory page.
2. **P0** LGN002 — Locked out user cannot log in and sees the locked out error.
3. **P0** LGN003 — Invalid credentials show an error message and remain on login page.
4. **P1** LGN004 — Username required validation displays error when empty.
5. **P1** LGN005 — Password required validation displays error when empty.
6. **P2** LGN006 — Error close button dismisses error message.
7. **P2** LGN007 — Login page displays all form elements correctly.

### Inventory (INV001-INV015)
8. **P0** INV001 — Add multiple products to cart and navigate to cart displays all items.
9. **P1** INV002 — Sort products by name A-Z displays correct order.
10. **P1** INV003 — Sort products by name Z-A displays correct order.
11. **P1** INV004 — Sort products by price low-high displays correct order.
12. **P1** INV005 — Sort products by price high-low displays correct order.
13. **P1** INV006 — Remove product from cart decrements badge and shows add button.
14. **P0** INV007 — Logout from hamburger menu redirects to login page.
15. **P2** INV008 — Inventory page displays six products with complete information.
16. **P0** INV009 — Sorting keeps selected items in cart and preserves remove buttons.
17. **P0** INV010 — Clicking a product title opens the detail page with correct info and add to cart.
18. **P0** INV011 — Clicking a product image opens the product detail page.
19. **P1** INV012 — Add to cart from detail page and return to products preserves cart state.
20. **P2** INV013 — Product data matches the curated test inventory values.
21. **P0** INV014 — **BUG (Skipped)**: Cart count does not reset when logging in as a different user.
22. **P0** INV015 — **BUG (Skipped)**: visual_user shows different product images than standard_user.

### Cart (CRT001-CRT006)
23. **P0** CRT001 — Cart page displays all added items with complete information.
24. **P0** CRT002 — Remove item from cart updates count and badge.
25. **P1** CRT003 — Continue shopping button navigates back to inventory.
26. **P1** CRT004 — Checkout button navigates to checkout step one.
27. **P1** CRT005 — Empty cart displays correctly with no items.
28. **P2** CRT006 — **BUG (Skipped)**: Empty cart allows checkout (should be blocked).

### Checkout (CHK001-CHK008)
29. **P0** CHK001 — Complete checkout flow with valid info displays confirmation.
30. **P1** CHK002 — Cancel/back button on overview returns to inventory.
31. **P1** CHK003 — Cancel button on step one returns to cart.
32. **P0** CHK004 — First name required validation displays error.
33. **P0** CHK005 — Last name required validation displays error.
34. **P0** CHK006 — Postal code required validation displays error.
35. **P2** CHK007 — **BUG (Skipped)**: Empty cart checkout completes (should be blocked).
36. **P2** CHK008 — **BUG (Skipped)**: Checkout total not rounded with 5 items.
37. **P2** CHK009 — **BUG (Skipped)**: Postal code field accepts any string without format validation.

## Known Bugs
The following tests are skipped and document known application defects:

**P2** INV014 — **BUG (Skipped)**: Cart count does not reset when logging in as a different user.
**P2** INV015 — **BUG (Skipped)**: visual_user shows different product images than standard_user.
**P2** CRT006 — **BUG (Skipped)**: Empty cart allows checkout (should be blocked).
**P2** CHK007 — **BUG (Skipped)**: Empty cart checkout completes (should be blocked).
**P2** CHK008 — **BUG (Skipped)**: Checkout total not rounded with 5 items.
**P2** CHK009 — **BUG (Skipped)**: Postal code field accepts any string without format validation.

- Besides these recorded bugs, there are some other identified bug that do not have a correspondant test case, this is because it's a mostly visual validation or just a Quality of App enhancement. Normally I would create Jira tickets for all of these situations and then walk through them with the product owner to see if it's worth adding into the app. 


## Out of Scope
- Deep visual regression testing or pixel‑level layout checks.
- Performance/load testing (beyond basic coverage for `performance_glitch_user`).
- Accessibility audits (ARIA checks, contrast testing).
- Mobile view testing (This is huge - Most user would be using mobile so I should have validate that, but I'm running out of time)
- 'Nice to have' things that I counldn't add due to time constraints
    - Automatic report for tests - A script that would take what was run and generate this list of test cases that I had to manually add (Claude wrote it, but ideally a script would be better)
    - Slack integration with the pipeline so we can get notified if it fails
    - Automatic Sync with a Test Case Dashboard such as Test Rail
    - Being able to decide which set of test tu run depending on the pipeline - Running all tests in every open PR will get it to be slow kinda soon, so that's not good.

These are intentionally excluded to fit the 2–3 hour constraint and keep focus on functional E2E coverage.

## Risk Assessment
**Highest‑risk areas**:
- **Authentication and authorization**: any login regression blocks all user flows.
- **Cart state management**: add/remove actions and badge counts can easily desync with UI state.
- **Checkout validation**: missing field checks are common regressions and directly impact conversion.
- **Selectors and UI changes**: UI layout changes (especially in inventory grid) can break brittle selectors.

