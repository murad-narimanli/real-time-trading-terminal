import { expect, test } from "@playwright/test";

test("demo user can enter the trading terminal", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Email").fill("murad@example.com");
  await page.getByLabel("Password").fill("demo1234");
  await page.getByRole("button", { name: "Open terminal" }).click();
  await expect(page.getByRole("heading", { name: "BTCUSDT Chart" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Order Ticket" })).toBeVisible();
});

