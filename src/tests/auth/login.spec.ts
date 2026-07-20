import { test, expect } from '@playwright/test';
import { LoginPage} from '../../pages/login.page';
import { loginTestData, urls } from '../../data/testData';

/**
 * Login test suite
 * Tests user authentication with valid, invalid, and locked out credentials
 */
test.describe('Login Tests', () => {

  /**
   * Test: Successful login with valid credentials
   * Expected: User is redirected to inventory page
   */
  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    await loginPage.login(
      loginTestData.validUser.username,
      loginTestData.validUser.password
    );

    await expect(page).toHaveURL(urls.inventoryPage);
  });

  /**
   * Test: Login attempt with invalid credentials
   * Expected: Error message is displayed to user
   */
  test('should display error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    await loginPage.login(
      loginTestData.invalidUser.username,
      loginTestData.invalidUser.password
    );

    const isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBe(true);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username and password');
  });

  /**
   * Test: Login attempt with locked out user account
   * Expected: Error message is displayed, user cannot access account
   */
  test('should display error with locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    await loginPage.login(
      loginTestData.lockedUser.username,
      loginTestData.lockedUser.password
    );

    const isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBe(true);
  });

});