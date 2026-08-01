import { type Locator, type Page } from '@playwright/test';

/**
 * LoginPage - Page Object Model for login functionality
 * Encapsulates all login-related interactions and locators
 */
export class LoginPage {
  readonly page: Page;
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly errorMessage: Locator;

  /**
   * Constructor initializes page and all locators
   * @param page - Playwright page instance
   */
  constructor(page: Page) {
    this.page = page;
    this.userNameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginBtn = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  /**
   * Navigate to login page
   */
  async navigate(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/');
  }

  /**
   * Perform login with provided credentials
   * @param username - User's username
   * @param password - User's password
   */
  async login(username: string, password: string): Promise<void> {
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }

  /**
   * Get error message text content
   * @returns Error message or null if not present
   */
  async getErrorMessage(): Promise<string | null> {
    return await this.errorMessage.textContent();
  }

  /**
   * Check if error message is visible
   * @returns True if error message is displayed
   */
  async isErrorVisible(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }

}