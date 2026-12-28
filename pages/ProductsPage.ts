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

  async openHome() {
    await this.page.getByTestId("nav_home").click();
  }
}