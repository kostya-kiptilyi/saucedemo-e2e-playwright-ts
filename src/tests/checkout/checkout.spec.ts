import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import { CheckoutPage } from '../../pages/checkout.page';
import { loginTestData, checkoutTestData, urls } from '../../data/testData';

/**
 * Checkout Tests
 * Tests the complete checkout flow including form filling and order completion
 */
test.describe('Complete Checkout Flow', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(
            loginTestData.validUser.username,
            loginTestData.validUser.password
        );

        const inventoryPage = new InventoryPage(page);
        await inventoryPage.addFirstProductToCart();
    });

    test('should complete checkout with valid information', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);
    
        // Open cart and navigate to checkout
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.openCart();
        await page.locator('#checkout').click();
        
        // Fill checkout information
        await checkoutPage.fillCheckoutInfo(
          checkoutTestData.firstName,
          checkoutTestData.lastName,
          checkoutTestData.postalCode
        );
        
        // Continue to next step
        await checkoutPage.clickContinue();
        
        // Complete order
        await checkoutPage.clickFinish();
        
        // Verify order completion
        const isCompleted = await checkoutPage.isOrderCompleted();
        expect(isCompleted).toBe(true);
    });






})