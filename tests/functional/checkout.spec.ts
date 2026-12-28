import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage.js";
import { ProductsPage } from "../../pages/ProductsPage.js";
import { CartPage } from "../../pages/CartPage.js";
import { CheckoutPage } from "../../pages/CheckoutPage.js";
import { getValidUser } from "../../test-data/users.js";
import { products } from "../../test-data/products.js";

const shippingFieldCases = [
  {
    missingField: "house address",
    house: "",
    city: "Gurugram",
    state: "Haryana",
    pincode: "122001",
  },
  {
    missingField: "city",
    house: "123 Test Street",
    city: "",
    state: "Haryana",
    pincode: "122001",
  },
  {
    missingField: "state",
    house: "123 Test Street",
    city: "Gurugram",
    state: "",
    pincode: "122001",
  },
  {
    missingField: "pincode",
    house: "123 Test Street",
    city: "Gurugram",
    state: "Haryana",
    pincode: "",
  },
];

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

  for (const scenario of shippingFieldCases) {
    test(`should require ${scenario.missingField}`, async ({ page }) => {
      const checkoutPage = new CheckoutPage(page);

      await checkoutPage.fillPaymentDetails(
        "4242 4242 4242 4242",
        "12/30",
        "123",
        "TEST CUSTOMER"
      );
      await checkoutPage.acceptTerms();
      await checkoutPage.fillShippingDetails(
        scenario.house,
        scenario.city,
        scenario.state,
        scenario.pincode
      );
      await checkoutPage.placeOrder();

      await expect(page).toHaveURL(/checkout\.html/);
    });
  }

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
