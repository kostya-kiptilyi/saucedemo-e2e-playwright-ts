import dotenv from 'dotenv';

dotenv.config();

/**
 * Login test data for different user scenarios
 * Uses environment variables for sensitive data
 */
export const loginTestData = {
  // Valid credentials for successful login
  validUser: {
    username: process.env.LOGIN_USERNAME || 'standard_user',
    password: process.env.LOGIN_PASSWORD || 'secret_sauce',
  },
  // Invalid credentials to test error handling
  invalidUser: {
    username: process.env.INVALID_USERNAME || 'invalid_user',
    password: process.env.INVALID_PASSWORD || 'wrong_password',
  },
  // Locked out user to test account restrictions
  lockedUser: {
    username: process.env.LOCKED_USER_USERNAME || 'locked_out_user',
    password: process.env.LOCKED_USER_PASSWORD || 'secret_sauce',
  },
};

export const checkoutTestData = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
}

/**
 * Application URLs used across test suite
 */
export const urls = {
  baseUrl: 'https://www.saucedemo.com/',
  inventoryPage: 'https://www.saucedemo.com/inventory.html',
};