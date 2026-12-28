# MediShop – Playwright & TypeScript Testing

Automated testing project for the MediShop web application using **TypeScript** and **Playwright Test**.

## Project Overview

This project covers two testing areas:

### Part A – Unit Testing
- Cart subtotal calculation for single and multiple products.
- Empty cart subtotal.
- Zero and negative quantity validation.
- Product price sorting (ascending and descending).
- Email validation with valid and invalid inputs.
- Discount price calculation.
- Positive, negative, and boundary test cases.
- Unit test coverage report.

### Part B – Functional Testing
- Login with valid and invalid credentials.
- Logout functionality.
- Product search.
- Product price sorting.
- Add products to cart.
- Update product quantities.
- Cart subtotal verification.
- Remove products from cart.
- Checkout mandatory-field validation.
- Checkout and order confirmation.

## Tech Stack

- TypeScript
- Playwright Test
- Node.js
- dotenv
- c8 (unit test coverage)

## Project Structure

```text
unit-testing/
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── src/
│   └── utils.ts
│
├── tests/
│   ├── unit/
│   │   ├── cart.test.ts
│   │   ├── sorting.test.ts
│   │   ├── validation.test.ts
│   │   └── discount.test.ts
│   │
│   └── functional/
│       ├── login.spec.ts
│       ├── products.spec.ts
│       ├── cart.spec.ts
│       └── checkout.spec.ts
│
├── test-data/
│   ├── users.ts
│   └── products.ts
│
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## Prerequisites

- Node.js (LTS recommended)
- npm
- Visual Studio Code (recommended)

## Installation

Clone the repository:

```bash
git clone https://github.com/VishalMaterial/sdet-assignment.git
```

Navigate into the project:

```bash
cd sdet-assignment
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

Create a `.env` file in the project root.

Add your demo application credentials:

```env
TEST_USER_EMAIL=your-demo-email
TEST_USER_PASSWORD=your-demo-password
```

Replace the placeholder values with the credentials provided for the demo application.

**Note:** The `.env` file is excluded from Git using `.gitignore`. Never commit actual credentials.

## Running Tests

### Part A – Unit Tests

```bash
npx playwright test tests/unit
```

### Part B – Functional Tests

```bash
npx playwright test tests/functional
```

### Run All Tests

```bash
npx playwright test
```

## Test Reports

Generate the unit test coverage report:

```bash
npm run test:coverage
```

Run functional or all Playwright tests to generate the HTML report.

Open the Playwright HTML report:

```bash
npx playwright show-report
```

## Application Under Test

[MediShop Web Application](https://www.way2automation.com/MediShopWebApp/login.html?loggedOut=1)
