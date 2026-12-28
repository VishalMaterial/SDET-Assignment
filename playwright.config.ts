import "dotenv/config";
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",

  testMatch: [
    "**/*.test.ts",
    "**/*.spec.ts"
  ],

  reporter: [
    ["list"],
    ["html", {
      outputFolder: "playwright-report",
      open: "never"
    }]
  ],

  workers: 1,

  use: {
    baseURL: "https://www.way2automation.com/MediShopWebApp/",
    headless: true,
    trace: "on-first-retry"
  }
});