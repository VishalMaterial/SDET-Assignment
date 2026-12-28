import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage.js";
import { ProductsPage } from "../../pages/ProductsPage.js";
import { CartPage } from "../../pages/CartPage.js";
import { CheckoutPage } from "../../pages/CheckoutPage.js";
import { getValidUser } from "../../test-data/users.js";
import { products } from "../../test-data/products.js";

test.describe("Checkout", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    const user = getValidUser();

    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    await productsPage.searchProduct(products.feverSearch);
    await productsPage.addProductToCart(products.singleProduct.id);

    await cartPage.openCart();
    await cartPage.proceedToCheckout();
  });

  test("should validate mandatory shipping fields", async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    // Complete payment so missing shipping details are the only blocker.
    await checkoutPage.fillPaymentDetails(
      "4242 4242 4242 4242",
      "12/30",
      "123",
      "TEST CUSTOMER"
    );
    await checkoutPage.acceptTerms();

    await checkoutPage.placeOrder();

    // Incomplete checkout must stay on the checkout page.
    await expect(page).toHaveURL(/checkout\.html/);

    // Fill in all mandatory shipping details
    await checkoutPage.fillShippingDetails(
        "House 123, Sector 15",
        "Gurugram",
        "Haryana",
        "122001"
    );

    await expect(checkoutPage.houseInput).toHaveValue("House 123, Sector 15");
    await expect(checkoutPage.cityInput).toHaveValue("Gurugram");
    await expect(checkoutPage.stateInput).toHaveValue("Haryana");
    await expect(checkoutPage.pincodeInput).toHaveValue("122001");
});

  test("should display validation errors for missing payment details", async ({
    page,
  }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillShippingDetails(
      "123 Test Street",
      "Gurugram",
      "Haryana",
      "122001"
    );

    await checkoutPage.fillPaymentDetails(
      "4343 4343 4343 4333",
      "",
      "",
      ""
    );

    await checkoutPage.acceptTerms();
    await checkoutPage.placeOrder();

    await expect(page.getByText("Expiry date is required")).toBeVisible();
    await expect(page.getByText("CVV is required")).toBeVisible();
    await expect(page.getByText("Name on card is required")).toBeVisible();
  });

  test("should place a demo order and show confirmation", async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillShippingDetails(
      "123 Test Street",
      "Gurugram",
      "Haryana",
      "122001"
    );
    await checkoutPage.fillPaymentDetails(
      "4242 4242 4242 4242",
      "12/30",
      "123",
      "TEST CUSTOMER"
    );
    await checkoutPage.acceptTerms();
    await checkoutPage.placeOrder();

    await expect(checkoutPage.confirmationHeading).toBeVisible();
    await expect(checkoutPage.trackOrderButton).toBeVisible();
  });
});
