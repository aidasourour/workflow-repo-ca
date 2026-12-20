import { test, expect } from "@playwright/test";

test("user can navigate to a venue details page", async ({ page }) => {
  await page.goto("/");

  const firstVenue = page
    .locator('#venue-container a[href^="/venue/?id="]')
    .first();

  await expect(firstVenue).toBeVisible({
    timeout: 15000,
  });

  await firstVenue.click();

  await expect(page).toHaveURL(/\/venue\/\?id=.+/);

  await expect(
    page.getByRole("heading", { name: /Venue details/i })
  ).toBeVisible({
    timeout: 15000,
  });
});
