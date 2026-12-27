import { test, expect } from "@playwright/test";

import {
  calculateCartSubtotal,
  sortProductsByPrice,
  isValidEmail,
  calculateDiscountedPrice
} from "../src/utils.js";

// 1. Cart subtotal for a single product
test("calculate subtotal for a single product", () => {
  const result = calculateCartSubtotal([
    { price: 100, quantity: 2 }
  ]);

  expect(result).toBe(200);
});

// 2. Cart subtotal for multiple products
test("calculate subtotal for multiple products", () => {
  const result = calculateCartSubtotal([
    { price: 100, quantity: 2 },
    { price: 50, quantity: 3 }
  ]);

  expect(result).toBe(350);
});

// 3. Cart subtotal for an empty cart
test("return zero subtotal for an empty cart", () => {
  const result = calculateCartSubtotal([]);

  expect(result).toBe(0);
});

// 4. Handle zero and negative quantities
test("handle zero and negative quantities", () => {
  expect(
    calculateCartSubtotal([
      { price: 100, quantity: 0 }
    ])
  ).toBe(0);

  expect(() =>
    calculateCartSubtotal([
      { price: 100, quantity: -1 }
    ])
  ).toThrow("Quantity cannot be negative");
});

// 5. Sort products in ascending order
test("sort products by price in ascending order", () => {
  const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 }
  ];

  const result = sortProductsByPrice(products, "asc");

  expect(result.map(product => product.price))
    .toEqual([500, 1500, 50000]);
});

// 6. Sort products in descending order
test("sort products by price in descending order", () => {
  const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 }
  ];

  const result = sortProductsByPrice(products, "desc");

  expect(result.map(product => product.price))
    .toEqual([50000, 1500, 500]);
});

// 7. Validate valid email
test("accept valid email addresses", () => {
  expect(isValidEmail("user@example.com")).toBe(true);
});

// 8. Validate invalid email
test("reject invalid email addresses", () => {
  expect(isValidEmail("invalid-email")).toBe(false);
  expect(isValidEmail("user@")).toBe(false);
});

// 9. Calculate discounted price
test("calculate price after applying discount", () => {
  expect(calculateDiscountedPrice(1000, 20)).toBe(800);

  // Boundary cases
  expect(calculateDiscountedPrice(1000, 0)).toBe(1000);
  expect(calculateDiscountedPrice(1000, 100)).toBe(0);
});

// ==========================================
// Additional Positive, Negative and Boundary Tests
// ==========================================

// CART SUBTOTAL

test("handle positive product prices and quantities", () => {
  expect(
    calculateCartSubtotal([
      { price: 250, quantity: 2 }
    ])
  ).toBe(500);
});

test("handle zero product price", () => {
  expect(
    calculateCartSubtotal([
      { price: 0, quantity: 5 }
    ])
  ).toBe(0);
});


// PRODUCT SORTING

test("handle products with equal prices", () => {
  const products = [
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 500 },
    { name: "Monitor", price: 1000 }
  ];

  const result = sortProductsByPrice(products, "asc");

  expect(result.map(product => product.price))
    .toEqual([500, 500, 1000]);
});

test("handle an empty product list", () => {
  expect(sortProductsByPrice([], "asc")).toEqual([]);
});


// EMAIL VALIDATION

test("reject email addresses with missing domain", () => {
  expect(isValidEmail("user@")).toBe(false);
});

test("reject email addresses with spaces", () => {
  expect(isValidEmail("user name@example.com")).toBe(false);
});

test("accept email addresses with subdomains", () => {
  expect(isValidEmail("user@mail.example.com")).toBe(true);
});


// DISCOUNT CALCULATION

test("handle zero discount", () => {
  expect(calculateDiscountedPrice(1000, 0)).toBe(1000);
});

test("handle maximum discount of 100 percent", () => {
  expect(calculateDiscountedPrice(1000, 100)).toBe(0);
});

test("reject negative product price", () => {
  expect(() => calculateDiscountedPrice(-100, 20))
    .toThrow("Price cannot be negative");
});

test("reject discount greater than 100 percent", () => {
  expect(() => calculateDiscountedPrice(1000, 110))
    .toThrow("Invalid discount percentage");
});

test("reject negative discount percentage", () => {
  expect(() => calculateDiscountedPrice(1000, -10))
    .toThrow("Invalid discount percentage");
});
