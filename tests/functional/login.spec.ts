import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage.js";
import { getValidUser } from "../../test-data/users.js";

test.describe("Login and Logout", () => {
  test("should login with valid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = getValidUser();

    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    await expect(loginPage.accountMenuButton).toBeVisible();
  });

  test("should logout successfully", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = getValidUser();

    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    await expect(loginPage.accountMenuButton).toBeVisible();

    await loginPage.logout();

    await expect(loginPage.emailInput).toBeVisible();
  });
});