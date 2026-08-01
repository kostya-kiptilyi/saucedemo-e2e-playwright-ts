import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import { loginTestData, urls } from '../../data/testData';

/**
 * Inventory Tests
 * Tests product listing, cart operations, and shopping functionality
 * All tests require user to be logged in before execution
 */
test.describe('Inventory Tests', () => {

  /**
   * Setup: Login user before each test
   * Navigates to login page and performs authentication
   * with valid credentials to access inventory page
   */
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(
      loginTestData.validUser.username,
      loginTestData.validUser.password
    );
  });

  /**
   * Test: Verify all products are displayed on inventory page
   * Expected: Products count is greater than 0
   */
  test('should display all products on page', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const productsCount = await inventoryPage.getProductsCount();
    expect(productsCount).toBeGreaterThan(0);
  });

  /**
   * Test: Add first product to shopping cart
   * Action: Click "Add to cart" button on first product
   * Expected: Cart badge shows 1 item
   */
  test('should add product to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addFirstProductToCart();
    const cartCount = await inventoryPage.getCartItemsCount();
    expect(cartCount).toBe('1');
  });

  /**
   * Test: Navigate to shopping cart page
   * Action: Add product to cart and click cart link
   * Expected: URL changes to cart.html
   */
  test('should open shopping cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addFirstProductToCart();
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/.*cart\.html/);
  });

});