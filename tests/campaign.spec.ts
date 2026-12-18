import { expect, test } from "@playwright/test";

for (const purchase of ["Recruit", "Resupply"]) {
  test(`Compare costs and march after ${purchase}`, async ({ page }) => {
    await page.goto("/?campaign");
    const button = (name: string) => page.getByRole("button", { name: new RegExp(name) });
    const header = page.locator("header");
    const panel = page.locator("section");
    await expect(header).toContainText("Treasury 640");
    await expect(button("Recruit")).toContainText("220 gold left");
    await expect(button("Resupply")).toContainText("340 gold left");
    await button(purchase).click();
    const recruited = purchase === "Recruit";
    const blocked = button(recruited ? "Resupply" : "Recruit");
    await expect(blocked).toBeDisabled();
    await expect(blocked).toContainText("Short 80 gold");
    await expect(header).toContainText(recruited ? "Recruits 20" : "Recruits 120");
    await expect(button("First Army")).toContainText(recruited ? "400 troops" : "3 charges");
    await button("First Army").click();
    await button("Preview march").click();
    await expect(panel).toContainText("Arrive turn 5 · 0 gold");
    await expect(button("End Turn")).toBeDisabled();
    await button("Cancel").click();
    await expect(page.locator("aside")).toContainText("Holding");
    await button("Preview march").click();
    await button("Confirm march").click();
    await expect(page.locator("aside")).toContainText("March ordered");
    await button("End Turn").click();
    await expect(panel).toContainText("Stoneford reached");
    await expect(header).toContainText(recruited ? "Treasury 280" : "Treasury 420");
    await button("Restart").click();
    await expect(header).toContainText("Turn 4");
  });
}
test("Inspect the enemy and hold after cancelling an order", async ({ page }) => {
  await page.goto("/?campaign");
  await page.getByRole("button", { name: /Dunrock/ }).click();
  await expect(page.locator("section")).toContainText("Secure Stoneford first");
  await page.getByRole("button", { name: /Stoneford/ }).click();
  await page.getByText("Preview march to Stoneford").click();
  await page.getByText("Confirm march").click();
  await page.getByText("Cancel march").click();
  await page.getByText("End Turn").click();
  await expect(page.locator("section")).toContainText("Held at Greyhaven");
  await expect(page.locator("header")).toContainText("Treasury 720");
});
