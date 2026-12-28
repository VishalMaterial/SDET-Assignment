# SDET Assignment – Automation Testing

Automated testing project covering **Unit Testing, Functional Testing and API Testing** using TypeScript, Playwright Test, Python, Pytest and Requests.

## Project Overview

This project covers three testing areas.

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
- Product search with valid and invalid inputs.
- Product price sorting, if supported.
- Add products to the cart.
- Update product quantities.
- Cart subtotal verification.
- Remove products from the cart.
- Checkout mandatory-field validation.
- Successful demo order placement and confirmation, if supported.

### Part C – API Testing

API testing using Python, Pytest and Requests against the [DummyJSON API](https://dummyjson.com/docs).

**Product API Testing**

- Retrieve all products with pagination.
- Retrieve product details using a valid ID.
- Handle invalid product IDs.
- Search products.
- Verify pagination.
- Create a new product.
- Update product details.
- Partially update product details.
- Delete a product.

**Authentication API Testing**

- Login with valid credentials.
- Login with invalid credentials.
- Retrieve user details using a valid authentication token.
- Verify unauthorized access without a token.

## Tech Stack

- TypeScript
- Playwright Test
- Node.js
- dotenv
- c8 (unit test coverage)
- Python
- Pytest
- Requests
- jsonschema
- pytest-html (API execution report)

## Project Structure

```text
sdet-assignment/
│
├── src/
│   └── utils.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── tests/
│   ├── unit/
│   │   ├── cart.test.ts
│   │   ├── sorting.test.ts
│   │   ├── validation.test.ts
│   │   └── discount.test.ts
│   │
│   ├── functional/
│   │   ├── login.spec.ts
│   │   ├── products.spec.ts
│   │   ├── cart.spec.ts
│   │   └── checkout.spec.ts
│   │
│   └── api/
│       ├── test_products_api.py
│       └── test_auth_api.py
│
├── test-data/
│   ├── users.ts
│   ├── products.ts
│   └── api/
│       ├── products.json
│       └── schemas.json
│
├── api_config.py
├── api_test_helpers.py
├── conftest.py
├── requirements-api.txt
├── pytest.ini
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js (LTS recommended)
- npm
- Python 3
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

### Install TypeScript dependencies

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

### Install Python dependencies

Create a Python virtual environment:

```bash
python3 -m venv .venv
```

Activate it on macOS/Linux:

```bash
source .venv/bin/activate
```

On Windows:

```bash
.venv\Scripts\activate
```

Install the required Python packages:

```bash
pip install -r requirements-api.txt
```

## Environment Configuration

Create a `.env` file in the project root.

Add your MediShop demo application credentials:

```env
TEST_USER_EMAIL=your-demo-email
TEST_USER_PASSWORD=your-demo-password
```

For API tests, also configure the DummyJSON demo account and API settings:

```env
DUMMYJSON_BASE_URL=https://dummyjson.com
DUMMYJSON_USERNAME=your-dummyjson-username
DUMMYJSON_PASSWORD=your-dummyjson-password
DUMMYJSON_TIMEOUT=15
```

Replace the placeholders with the credentials for the relevant demo application. The API tests load these values from `.env` or the shell environment and fail with a clear message if the DummyJSON username or password is missing.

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

### Run Part A and Part B Together

```bash
npx playwright test
```

### Part C – API Tests

Activate the Python virtual environment first.

Run all API tests:

```bash
pytest tests/api
```

Run product API tests:

```bash
pytest tests/api/test_products_api.py
```

Run authentication API tests:

```bash
pytest tests/api/test_auth_api.py
```

Run with verbose output:

```bash
pytest tests/api -v
```

## Test Reports

### Unit Test Coverage Report

```bash
npm run test:coverage
```

### Playwright HTML Report

Run the Playwright tests and open the HTML report:

```bash
npx playwright show-report
```

### API HTML Report

Generate the Python API execution report:

```bash
pytest tests/api --html=api-report.html --self-contained-html
```

The generated report can be opened in a browser.

## Application Under Test

**Part A and Part B – MediShop**

[MediShop Web Application](https://www.way2automation.com/MediShopWebApp/login.html?loggedOut=1)

**Part C – DummyJSON**

[DummyJSON API Documentation](https://dummyjson.com/docs)

## Notes

- Part A and Part B use TypeScript and Playwright Test.
- Part C uses Python, Pytest and Requests.
- Functional tests follow the Page Object Model (POM).
- Reusable methods, fixtures and parameterized tests are used.
- Test data and credentials are maintained separately from test implementation.
- Playwright auto-waiting is used instead of hardcoded waits.
- DummyJSON simulates product creation, updates and deletion. These operations do not permanently modify server data, so tests validate the immediate API responses.

## Git Repository

[GitHub – SDET Assignment](https://github.com/VishalMaterial/sdet-assignment)
