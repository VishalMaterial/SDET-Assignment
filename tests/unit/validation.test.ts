import { test, expect } from "@playwright/test";
import { isValidEmail } from "../../src/utils.js";

// Positive test cases

test("accept valid email addresses", () => {
  expect(isValidEmail("user@example.com")).toBe(true);
});

test("accept email addresses with subdomains", () => {
  expect(isValidEmail("user@mail.example.com")).toBe(true);
});

// Negative test cases

test("reject invalid email addresses", () => {
  expect(isValidEmail("invalid-email")).toBe(false);
  expect(isValidEmail("user@")).toBe(false);
  expect(isValidEmail("user name@example.com")).toBe(false);
});
