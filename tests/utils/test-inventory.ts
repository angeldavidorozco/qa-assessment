/**
 * Test Inventory - Known product data for cross-user validation.
 *
 * These records represent the expected (source-of-truth) product information
 * as displayed for the standard_user. They are used to compare against other
 * user accounts (e.g. visual_user) to detect rendering bugs.
 *
 * Each entry includes: name, description, price and the image path that
 * standard_user sees.
 */

export interface InventoryItemData {
    /** Exact display name shown on inventory and detail pages */
    name: string;
    /** Full product description */
    description: string;
    /** Price string including dollar sign, e.g. "$29.99" */
    price: string;
    /** Image src path as served for standard_user */
    imageSrc: string;
}

/**
 * Curated subset of products used for deterministic cross-user and
 * detail-page assertions. Keep this list small (2-3 items) so tests
 * stay fast and the data is easy to maintain.
 */
export const testInventoryItems: InventoryItemData[] = [
    {
        name: 'Sauce Labs Backpack',
        description:
            'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
        price: '$29.99',
        imageSrc: '/static/media/sauce-backpack-1200x1500.0a0b85a385945026062b.jpg',
    },
    {
        name: 'Sauce Labs Bike Light',
        description:
            "A red light isn't the debacle that it is in testing. Water-resistant with 3 lighting modes, 1 AAA battery included.",
        price: '$9.99',
        imageSrc: '/static/media/bike-light-1200x1500.37c843b09a7d77409d63.jpg',
    },
    {
        name: 'Sauce Labs Bolt T-Shirt',
        description:
            'Get your testing superhero on with the Sauce Labs Bolt T-Shirt. From American Apparel, 100% ringspun combed cotton, heather gray with the Sauce Labs bolt.',
        price: '$15.99',
        imageSrc: '/static/media/bolt-shirt-1200x1500.c2599ac5f0a35ed5931e.jpg',
    },
];
