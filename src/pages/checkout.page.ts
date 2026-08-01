import { type Locator, type Page } from '@playwright/test';

/**
 * CheckoutPage - Page Object Model for checkout functionality
 * Handles checkout form fill and order completion
 */
export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueBtn: Locator;
  readonly finishBtn: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueBtn = page.locator('[data-test="continue"]');
    this.finishBtn = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  /**
   * Fill checkout information form
   * @param firstName - Customer's first name
   * @param lastName - Customer's last name
   * @param postalCode - Customer's postal code
   */
  async fillCheckoutInfo(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Click continue button to proceed to next step
   */
  async clickContinue(): Promise<void> {
    await this.continueBtn.click();
  }

  /**
   * Click finish button to complete order
   */
  async clickFinish(): Promise<void> {
    await this.finishBtn.click();
  }

  /**
   * Check if order completion message is visible
   * @returns True if order is completed
   */
  async isOrderCompleted(): Promise<boolean> {
    return await this.completeHeader.isVisible();
  }

  /**
   * Get completion message text
   * @returns Completion message content
   */
  async getCompletionMessage(): Promise<string | null> {
    return await this.completeHeader.textContent();
  }
}