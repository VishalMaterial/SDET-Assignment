# Unit Testing – TypeScript/Playwright Assignment

## Project Overview

This project implements unit testing using TypeScript and Playwright Test for the MediShop application assignment.

## Technology Stack

- TypeScript
- Playwright Test
- Node.js
- c8 (Code Coverage)

## Project Structure

```text
playwright-assignment/
│
├── src/
│   └── utils.ts
│
├── tests/
│   └── unit/
│       ├── cart.test.ts
│       ├── sorting.test.ts
│       ├── validation.test.ts
│       └── discount.test.ts
│
├── coverage/
├── playwright-report/
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── .gitignore
└── README.md
```

## Implemented Functions

The following independent TypeScript functions have been implemented:

1. **Cart Subtotal Calculation**
   - Single product subtotal
   - Multiple product subtotal
   - Empty cart
   - Zero and negative quantities

2. **Product Price Sorting**
   - Ascending order
   - Descending order
   - Equal prices
   - Empty product list

3. **Email Validation**
   - Valid email addresses
   - Invalid email addresses
   - Email addresses with subdomains

4. **Discount Calculation**
   - Applying discounts
   - Zero discount
   - Maximum discount
   - Invalid discount values

## Setup Instructions

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

Clone the repository or download the project.

Install dependencies:

```bash
npm install
```

Install Playwright browsers if required:

```bash
npx playwright install
```

## Execution Instructions

### Run TypeScript validation

```bash
npm run typecheck
```

### Run all unit tests

```bash
npm test
```

### Generate unit test coverage report

```bash
npm run test:coverage
```

## Reports

**Playwright HTML Report**

Generated in:

```text
playwright-report/
```

Open the report:

```bash
npx playwright show-report
```

**Code Coverage Report**

Generated in:

```text
coverage/
```

Open `coverage/index.html` in a browser to view the coverage summary.

## Test Coverage Approach

Positive, negative and boundary test cases are included to validate the implemented functions.

## Scope

This section currently covers Part A – Unit Testing.