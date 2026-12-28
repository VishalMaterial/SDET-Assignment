import type { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly cartButton: Locator;
  readonly checkoutButton: Locator;
  readonly subtotal: Locator;
  readonly total: Locator;

  constructor(private page: Page) {
    this.cartButton = page.getByTestId("cart_button");
    this.checkoutButton = page.getByTestId("cart_checkout_button");
    this.subtotal = page.getByTestId("summary_subtotal");
    this.total = page.getByTestId("summary_total");
  }

  async openCart() {
    await this.cartButton.click();
  }

  async increaseQuantity(productId: string) {
    await this.page.getByTestId(`increase_${productId}`).click();
  }

  async decreaseQuantity(productId: string) {
    await this.page.getByTestId(`decrease_${productId}`).click();
  }

  async removeProduct(productId: string) {
    await this.page.getByTestId(`remove_${productId}`).click();
  }

  getLineTotal(productId: string): Locator {
  return this.page.getByTestId(`cart_line_total_${productId}`);
} {
    return this.page.getByTestId(`cart_line_total_${productId}`);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}