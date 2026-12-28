import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage.js";
import { ProductsPage } from "../../pages/ProductsPage.js";
import { getValidUser } from "../../test-data/users.js";
import { products } from "../../test-data/products.js";

test.describe("Product Search and Sorting", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = getValidUser();

    await loginPage.goto();
    await loginPage.login(user.email, user.password);
  });

  test("should search for products", async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.searchProduct(products.feverSearch);

    await expect(page).toHaveURL(/[?&]q=fever/);
    const firstProduct = page
      .getByTestId("product_grid")
      .locator(".product-card")
      .first();
    await expect(firstProduct).toBeVisible();
    await expect(firstProduct.getByTestId(/^add_to_cart_/)).toBeVisible();
  });

  test("should show no products for an unmatched search", async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.searchProduct("no-such-medicine-987654");

    await expect(page.getByTestId("product_grid").locator("[data-price]")).toHaveCount(0);
    await expect(page.getByTestId(/^add_to_cart_/)).toHaveCount(0);
  });

  test("should load products sorted by price ascending", async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.searchProduct(products.feverSearch);
    await productsPage.sortByPrice("asc");
    await expect(productsPage.sortSelect).toHaveValue("price-asc");

    await page.goto("products.html?q=fever&sort=price-asc");

    await expect(page).toHaveURL(/[?&]sort=price-asc/);
    await expect(productsPage.sortSelect).toHaveValue("price-asc");
    await expect.poll(() => productsPage.getVisibleProductPricesInOrder())
      .toEqual([5.99, 16.99, 30.91]);
  });

  test("should load products sorted by price descending", async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.searchProduct(products.feverSearch);
    await productsPage.sortByPrice("desc");
    await expect(productsPage.sortSelect).toHaveValue("price-desc");

    await page.goto("products.html?q=fever&sort=price-desc");

    await expect(page).toHaveURL(/[?&]sort=price-desc/);
    await expect(productsPage.sortSelect).toHaveValue("price-desc");
    await expect.poll(() => productsPage.getVisibleProductPricesInOrder())
      .toEqual([30.91, 16.99, 5.99]);
  });
});
