import { test, expect } from "@playwright/test";
import { sortProductsByPrice } from "../../src/utils.js";

const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 }
];

test("sort products by price in ascending order", () => {
  const result = sortProductsByPrice(products, "asc");

  expect(result.map(product => product.price))
    .toEqual([500, 1500, 50000]);
});

test("sort products by price in descending order", () => {
  const result = sortProductsByPrice(products, "desc");

  expect(result.map(product => product.price))
    .toEqual([50000, 1500, 500]);
});

test("handle products with equal prices", () => {
  const equalPriceProducts = [
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 500 },
    { name: "Monitor", price: 1000 }
  ];

  const result = sortProductsByPrice(equalPriceProducts, "asc");

  expect(result.map(product => product.price))
    .toEqual([500, 500, 1000]);
});

test("handle an empty product list", () => {
  expect(sortProductsByPrice([], "asc")).toEqual([]);
});
