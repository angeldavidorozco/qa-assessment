/**
 * Utility functions for tests
 */

/**
 * Parse a price string to a number
 * @example parsePrice('$29.99') => 29.99
 */
export function parsePrice(priceString: string): number {
    return Number.parseFloat(priceString.replace('$', ''));
}

/**
 * Format a number as a price string
 * @example formatPrice(29.99) => '$29.99'
 */
export function formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
}

/**
 * Calculate tax (8% as used by SauceDemo)
 */
export function calculateTax(subtotal: number): number {
    return Math.round(subtotal * 0.08 * 100) / 100;
}

/**
 * Sort an array of strings alphabetically
 */
export function sortAlphabetically(arr: string[], descending = false): string[] {
    const sorted = [...arr].sort((a, b) => a.localeCompare(b));
    return descending ? sorted.reverse() : sorted;
}

/**
 * Sort an array of price strings by value
 */
export function sortByPrice(prices: string[], descending = false): string[] {
    const sorted = [...prices].sort((a, b) => parsePrice(a) - parsePrice(b));
    return descending ? sorted.reverse() : sorted;
}

/**
 * Generate a random string for test data
 */
export function randomString(length = 8): string {
    return Math.random().toString(36).substring(2, 2 + length);
}
