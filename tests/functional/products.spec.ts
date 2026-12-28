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
    await expect(
      page.getByTestId("add_to_cart_p1")
    ).toBeVisible();
  });

  test("should sort products by price in ascending order", async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.searchProduct(products.feverSearch);
    await productsPage.sortByPrice("asc");

    await expect(productsPage.sortSelect).toHaveValue("price-asc");
    await expect(page).toHaveURL(/[?&]sort=price-desc/);
  });

  test("should sort products by price in descending order", async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.searchProduct(products.feverSearch);
    await productsPage.sortByPrice("desc");

    await expect(productsPage.sortSelect).toHaveValue("price-desc");
    await expect(page).toHaveURL(/[?&]sort=price-desc/);
  });
});