import type { Page, Locator } from "@playwright/test";

export class ProductsPage {
  readonly searchInput: Locator;
  readonly sortSelect: Locator;

  constructor(private page: Page) {
    this.searchInput = page.getByTestId("header_search_input");
    this.sortSelect = page.getByTestId("sort_select");
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchInput.press("Enter");
  }

  async sortByPrice(order: "asc" | "desc") {
    const sortValue = order === "asc" ? "price-asc" : "price-desc";
    await this.sortSelect.selectOption(sortValue);
  }

  async addProductToCart(productId: string) {
    await this.page.getByTestId(`add_to_cart_${productId}`).click();
  }

  async addFirstProductToCart(): Promise<string> {
    const addButton = this.page
      .getByTestId("product_grid")
      .locator(".product-card")
      .first()
      .getByTestId(/^add_to_cart_/);
    const testId = await addButton.getAttribute("data-testid");

    if (!testId) {
      throw new Error("First product card is missing its add-to-cart test id");
    }

    await addButton.click();
    return testId.replace(/^add_to_cart_/, "");
  }

  async getFirstProductPrice(): Promise<number> {
    const price = await this.page
      .getByTestId("product_grid")
      .locator(".product-card")
      .first()
      .getAttribute("data-price");

    if (price === null) {
      throw new Error("First product card is missing its data-price");
    }

    return Number(price);
  }

  async openHome() {
    await this.page.getByTestId("nav_home").click();
  }

  async getVisibleProductPricesInOrder(): Promise<number[]> {
    return this.page
      .getByTestId("product_grid")
      .locator("[data-price]")
      .evaluateAll(elements =>
        elements.map(element => Number(element.getAttribute("data-price")))
      );
  }
}
