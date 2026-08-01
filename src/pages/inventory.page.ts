import {type Locator, type Page} from '@playwright/test';

/**
 * InventoryPage - Page Object Model for products listing
 * Handles product interactions and shopping cart operations
 */
export class InventoryPage{

    readonly page: Page;
    readonly productList: Locator;
    readonly cartLink: Locator;
    readonly cartBadge: Locator;
    readonly addToCartButtons: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productList = page.locator('[data-test="inventory-item"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.addToCartButtons = page.locator('button[data-test*="add-to-cart"]'); 
    }

    /**
 * Get total count of products displayed on page
 * @returns number of products
 */
async getProductsCount(): Promise<number> {
    return await this.productList.count();

}

/**
 * Add first product to shopping cart
 */
async addFirstProductToCart(): Promise<void> {
    await this.addToCartButtons.first().click();
}

/**
 * Get number of items in shopping cart from badge
 * @returns cart items count as string
 */
async getCartItemsCount(): Promise<string | null> {
    return await this.cartBadge.textContent();
}

/**
 * Navigate to shopping cart
 */
async openCart(): Promise<void> {
    await this.cartLink.click();
}

/**
 * Check if cart badge is visible
 * @returns true if badge is displayed
 */
async isCartBadgeVisible(): Promise<boolean> {
    return await this.cartBadge.isVisible();
}



}