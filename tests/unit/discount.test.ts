import { test, expect } from "@playwright/test";
import { calculateDiscountedPrice } from "../../src/utils.js";

// Positive test case

test("calculate price after applying discount", () => {
  expect(calculateDiscountedPrice(1000, 20)).toBe(800);
});

// Boundary test cases

test("handle zero discount", () => {
  expect(calculateDiscountedPrice(1000, 0)).toBe(1000);
});

test("handle maximum discount of 100 percent", () => {
  expect(calculateDiscountedPrice(1000, 100)).toBe(0);
});

// Negative test cases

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
