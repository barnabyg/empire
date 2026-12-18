import { expect, test } from "@playwright/test";

test("switch between previews", async ({ page }) => {
  await page.goto("/");
  for (const name of ["Campaign", "Battle"]) {
    const link = page.getByRole("link", { name });
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "page");
    await expect(
      page.getByRole("heading", { name: name === "Campaign" ? "Greyhaven" : "Hold the Crossing" }),
    ).toBeVisible();
  }
});
