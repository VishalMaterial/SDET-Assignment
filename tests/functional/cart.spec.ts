import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage.js";
import { ProductsPage } from "../../pages/ProductsPage.js";
import { CartPage } from "../../pages/CartPage.js";
import { getValidUser } from "../../test-data/users.js";
import { products } from "../../test-data/products.js";

test.describe("Shopping Cart", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const user = getValidUser();

    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    await productsPage.searchProduct(products.feverSearch);
  });

  test("should add a product to the cart", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    const productId = await productsPage.addFirstProductToCart();
    await cartPage.openCart();

    await expect(cartPage.getLineTotal(productId)).toBeVisible();

    await expect(cartPage.subtotal).toBeVisible();
  });

  test("should update product quantity and subtotal", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const unitPrice = await productsPage.getFirstProductPrice();

    const productId = await productsPage.addFirstProductToCart();
    expect(await productsPage.addFirstProductToCart()).toBe(productId);

    await cartPage.openCart();

    await expect(cartPage.subtotal).toHaveText(`$${(unitPrice * 2).toFixed(2)}`);

    const initialSubtotal = Number(
        (await cartPage.subtotal.innerText()).replace(/[^0-9.]/g, "")
    );

    await cartPage.decreaseQuantity(productId);

    await expect(cartPage.subtotal).toHaveText(`$${unitPrice.toFixed(2)}`);

    await expect.poll(async () => {
        return Number(
        (await cartPage.subtotal.innerText()).replace(/[^0-9.]/g, "")
        );
    }).toBeLessThan(initialSubtotal);

    await cartPage.increaseQuantity(productId);

    await expect(cartPage.subtotal).toHaveText(`$${(unitPrice * 2).toFixed(2)}`);

    await expect.poll(async () => {
        return Number(
        (await cartPage.subtotal.innerText()).replace(/[^0-9.]/g, "")
        );
    }).toBe(initialSubtotal);
});

  test("should remove a product from the cart", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    const productId = await productsPage.addFirstProductToCart();
    await cartPage.openCart();

    await expect(cartPage.getLineTotal(productId)).toBeVisible();

    await cartPage.removeProduct(productId);

    await expect(cartPage.getLineTotal(productId)).toBeHidden();
  });
});
