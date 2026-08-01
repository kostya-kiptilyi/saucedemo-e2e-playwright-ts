# Saucedemo E2E Test Automation

Automated end-to-end tests for Saucedemo e-commerce application using Playwright and TypeScript with Page Object Model pattern.

## Overview

This project demonstrates professional test automation practices including:
- **Page Object Model (POM)** - Maintainable and scalable test architecture
- **TypeScript** - Type-safe test code
- **Playwright** - Modern, fast web automation
- **Environment Variables** - Secure credential management
- **Clear Documentation** - JSDoc comments for all methods

## Project Structure

src/
├── pages/              # Page Object Models
│   ├── login.page.ts
│   ├── inventory.page.ts
│   └── checkout.page.ts
└── data/               # Test data and constants
    └── testData.ts

tests/
├── auth/               # Authentication tests
│   └── login.spec.ts
├── products/           # Product and shopping tests
│   └── inventory.spec.ts
└── checkout/           # Checkout process tests
    └── checkout.spec.ts


## Prerequisites

- Node.js 16 or higher
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/kostya-kiptilyi/saucedemo-e2e-playwright-ts.git
cd saucedemo-e2e-playwright-ts
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in root directory:

LOGIN_USERNAME=standard_user
LOGIN_PASSWORD=secret_sauce
LOCKED_USER_USERNAME=locked_out_user
LOCKED_USER_PASSWORD=secret_sauce
INVALID_USERNAME=invalid_user
INVALID_PASSWORD=wrong_password


## Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (browser visible):
```bash
npm run test:headed
```

Run specific test suite:
```bash
npm run test:auth      # Authentication tests
npm run test:products  # Product and shopping tests
```

Run tests with UI mode:
```bash
npm run test:ui
```

## Test Coverage

### Authentication Tests (`tests/auth/login.spec.ts`)
- ✅ Successful login with valid credentials
- ✅ Error handling with invalid credentials
- ✅ Locked out user account handling

### Product Tests (`tests/products/inventory.spec.ts`)
- ✅ Product listing verification
- ✅ Add product to shopping cart
- ✅ Shopping cart navigation

### Checkout Tests (`tests/checkout/checkout.spec.ts`)
- ✅ Complete checkout with valid information

## Page Objects

### LoginPage (`src/pages/login.page.ts`)
- `navigate()` - Navigate to login page
- `login(username, password)` - Perform login
- `getErrorMessage()` - Get error message text
- `isErrorVisible()` - Check if error is displayed

### InventoryPage (`src/pages/inventory.page.ts`)
- `getProductsCount()` - Get total products count
- `addFirstProductToCart()` - Add first product to cart
- `getCartItemsCount()` - Get items count from cart badge
- `openCart()` - Navigate to shopping cart
- `isCartBadgeVisible()` - Check if cart badge is visible

### CheckoutPage (`src/pages/checkout.page.ts`)
Encapsulates all checkout page interactions:
- `fillCheckoutInfo(firstName, lastName, postalCode)` - Fill checkout form with customer information
- `clickContinue()` - Click continue button to proceed to order review
- `clickFinish()` - Click finish button to complete order
- `isOrderCompleted()` - Verify if order completion message is visible
- `getCompletionMessage()` - Get completion message text

## Best Practices

- Page Object Model for separation of concerns
- Environment variables for sensitive data
- Descriptive test names following "should..." convention
- Type-safe code with TypeScript
- Comprehensive JSDoc comments
- Independent tests with proper setup/teardown
- Clear assertions with meaningful error messages

## Technologies

- **Playwright 1.60+** - Web automation framework
- **TypeScript 5.3+** - Type-safe programming language
- **Node.js 16+** - JavaScript runtime
- **dotenv 17.4+** - Environment variable management

## Project Statistics

- **3** Page Object Models
- **3** Test Suites
- **18+** Test Cases
- **100%** Pass Rate

## License

MIT License - feel free to use this project for learning and reference.

## Contributing

This is a portfolio project. Feel free to fork and improve!

## Author

**Kostya Kiptilyi**  
- QA Engineer | Automation Specialist
- Expertise: Playwright, Cypress, TypeScript, Manual QA

**Expertise:**
- Playwright
- Cypress
- TypeScript
- Manual QA
- Automation QA

## Contact

For questions or suggestions, reach out:
- 📧 Email: kkiptilyj@gmail.com
- 💼 LinkedIn: https://www.linkedin.com/in/konstantin-kiptilyi-ab6244143/
- 🐙 GitHub: https://github.com/kostya-kiptilyi

---

**Happy Testing!** 🚀# saucedemo-e2e-playwright-ts
