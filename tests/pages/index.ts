/**
 * Page Objects Index
 * Re-exports all page objects for convenient imports
 */

export { BasePage } from './base.page';
export { LoginPage, TestUsers, type UserCredentials } from './login.page';
export { InventoryPage, SortOptions, type SortOption, type ProductInfo } from './inventory.page';
export { CartPage, type CartItemInfo } from './cart.page';
export { CheckoutPage, type CustomerInfo } from './checkout.page';
export { ProductDetailPage } from './product-detail.page';
