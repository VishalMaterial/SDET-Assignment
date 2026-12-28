import { test, expect } from "@playwright/test";
import { calculateCartSubtotal } from "../../src/utils.js";

// Positive test cases

test("calculate subtotal for a single product", () => {
  expect(
    calculateCartSubtotal([{ price: 100, quantity: 2 }])
  ).toBe(200);
});

test("calculate subtotal for multiple products", () => {
  expect(
    calculateCartSubtotal([
      { price: 100, quantity: 2 },
      { price: 50, quantity: 3 }
    ])
  ).toBe(350);
});

// Boundary test cases

test("return zero subtotal for an empty cart", () => {
  expect(calculateCartSubtotal([])).toBe(0);
});

test("handle zero quantity", () => {
  expect(
    calculateCartSubtotal([{ price: 100, quantity: 0 }])
  ).toBe(0);
});

test("handle zero product price", () => {
  expect(
    calculateCartSubtotal([{ price: 0, quantity: 5 }])
  ).toBe(0);
});

// Negative test case

test("reject negative quantity", () => {
  expect(() =>
    calculateCartSubtotal([{ price: 100, quantity: -1 }])
  ).toThrow("Quantity cannot be negative");
});
