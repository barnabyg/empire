import { expect, test } from "@playwright/test";

test("preview and cancel, queue while paused, switch and march", async ({ page }) => {
  await page.goto("/");
  const btn = (name: string | RegExp) => page.getByRole("button", { name });
  const panel = page.getByRole("region", { name: "Selected company" });
  await expect(panel).toBeHidden();
  const reserve = btn(/Reserve/);
  await reserve.locator(".standard").click();
  await expect(panel).toContainText("Reserve");
  const initial = await reserve.boundingBox();
  const { width, height } = page.viewportSize() as { width: number; height: number };
  const aim = () => page.mouse.click(width * 0.8, height * 0.63);
  await btn("Orders").click();
  await btn("Move").click();
  await aim();
  await btn("Rotate").click();
  await expect(page.getByRole("status")).toContainText("North-east");
  const labelBottom = await reserve
    .locator("span")
    .evaluate((node) => node.getBoundingClientRect().bottom);
  const guideTop = await page
    .getByRole("status")
    .evaluate((node) => node.getBoundingClientRect().top);
  expect(labelBottom).toBeLessThan(guideTop);
  await page.keyboard.press("Escape");
  await expect(panel).toContainText("Holding");
  await btn("Orders").click();
  await btn("Move").click();
  await aim();
  await btn("Confirm move").click();
  await expect(panel).toContainText("Queued");
  await btn("1st Regulars").locator(".ranks").click();
  await expect(panel).toContainText("1st Regulars");
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await reserve.click();
  await expect(panel).toContainText("Queued");
  expect(await reserve.boundingBox()).toEqual(initial);
  await page.keyboard.press("Space");
  await expect(panel).toContainText("Marching");
  await expect(panel).toContainText("Holding");
  await btn(/Pause/).click();
  await expect(page.locator("time")).toContainText("Paused");
  expect((await reserve.boundingBox())?.x).toBeGreaterThan(width * 0.66);
});
test("drag facing, preserve orders on rejection and reset", async ({ page }) => {
  await page.goto("/");
  const { width, height } = page.viewportSize() as { width: number; height: number };
  await page.getByRole("button", { name: "2nd Regulars" }).click();
  await page.mouse.move(width * 0.8, height * 0.5);
  await page.mouse.down({ button: "right" });
  await page.mouse.move(width * 0.85, height * 0.5);
  await page.mouse.up({ button: "right" });
  await expect(page.getByText(/Queued · Face East/)).toBeVisible();
  await page.mouse.click(width * 0.57, height * 0.3, { button: "right" });
  await expect(page.getByText(/Outside the field/)).toBeVisible();
  await expect(page.getByText(/Queued · Face East/)).toBeVisible();
  await page.getByRole("button", { name: /Restart/ }).click();
  await expect(page.getByRole("region")).toBeHidden();
});
