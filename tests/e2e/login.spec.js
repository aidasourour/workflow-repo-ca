import { test, expect } from "@playwright/test";

test("user can log in with valid credentials", async ({ page }) => {
  await page.goto("/login/");

  await page.getByPlaceholder("Email").fill(process.env.TEST_EMAIL);
  await page.getByPlaceholder("Password").fill(process.env.TEST_PASSWORD);

  await page.getByRole("button", { name: "Login", exact: true }).click();

  await expect(page).toHaveURL("http://127.0.0.1:8080/", {
    timeout: 15000,
  });

  await expect(page.getByRole("button", { name: "Logout" })).toBeVisible();
});

test("user sees an error with invalid credentials", async ({ page }) => {
  await page.goto("/login/");

  await page.getByPlaceholder("Email").fill(process.env.TEST_EMAIL);
  await page.getByPlaceholder("Password").fill("InvalidPassword123!");

  await page.getByRole("button", { name: "Login", exact: true }).click();

  await expect(
    page.locator("#message-container").getByRole("alert")
  ).toBeVisible();

  await expect(page).toHaveURL("http://127.0.0.1:8080/login/", {
    timeout: 15000,
  });
});
