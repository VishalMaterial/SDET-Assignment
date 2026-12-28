import type { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly accountMenuButton: Locator;
  readonly logoutButton: Locator;

  constructor(private page: Page) {
    this.emailInput = page.getByTestId("email_id");
    this.passwordInput = page.getByTestId("password_id");
    this.signInButton = page.getByTestId("signin_button");
    this.accountMenuButton = page.getByTestId("account_menu_button");
    this.logoutButton = page.getByTestId("logout_button");
  }

  async goto() {
    await this.page.goto("login.html?loggedOut=1");
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async logout() {
    await this.accountMenuButton.click();
    await this.logoutButton.click();
  }
}