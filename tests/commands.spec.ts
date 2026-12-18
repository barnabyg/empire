import { expect, type Page, test } from "@playwright/test";

const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name, exact: typeof name === "string" });
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Commands" })).toHaveCount(0);
  await expect(button(page, "Formations")).toHaveCount(0);
  await expect(page.getByRole("region")).toBeHidden();
});
test("preview diagrams and dismiss the flyout independently from the toolbar", async ({ page }) => {
  const regulars = button(page, "Reserve");
  await regulars.focus();
  await page.keyboard.press("Enter");
  const menu = button(page, "Formations");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  const line = button(page, "Line");
  const column = button(page, "Column");
  const loose = button(page, "Loose order");
  const detail = page.getByRole("status");
  for (const choice of [line, column, loose]) {
    await expect(choice.locator("svg")).toBeVisible();
    await expect(choice).not.toContainText((await choice.getAttribute("aria-label")) ?? "unnamed");
  }
  const initial = await regulars.boundingBox();
  await column.hover();
  const height = await regulars.evaluate((node) => node.getBoundingClientRect().height);
  expect(height).toBeGreaterThan(initial?.height ?? 0);
  const label = await regulars
    .locator("span")
    .evaluate((node) => node.getBoundingClientRect().bottom);
  expect(await column.evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThan(label);
  await expect(detail).toContainText("Column · 12 × 32 m · 12 s");
  await expect(line).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(line).toHaveAttribute("aria-pressed", "true");
  await expect(button(page, "Formations")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");
  await expect(line).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(column).toBeFocused();
  await expect(detail).toContainText("Column");
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await expect(column).toHaveAttribute("aria-pressed", "true");
  await loose.click();
  await menu.click();
  await expect(loose).toHaveAttribute("aria-pressed", "true");
  await button(page, "Deep line").hover();
  await expect(detail).toContainText("Requires heavy infantry");
  await page.mouse.click(200, 200);
  await expect(page.getByRole("region")).toBeHidden();
  await regulars.click();
  await menu.click();
  await expect(loose).toHaveAttribute("aria-pressed", "true");
  await button(page, "Orders").click();
  await expect(loose).toBeHidden();
  await expect(button(page, "Move")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button(page, "Move")).toBeHidden();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
});
test("work survives selection, blocks reform and can be cancelled", async ({ page }) => {
  await page.clock.install();
  await page.reload();
  const regulars = button(page, "Reserve");
  await regulars.click();
  await button(page, "Actions").click();
  await button(page, "Dig in").click();
  await button(page, /Ashwing/).click();
  await expect(button(page, "Formations")).toHaveCount(0);
  await expect(page.getByRole("progressbar")).toBeHidden();
  await page.clock.fastForward(9000);
  await regulars.click();
  await expect(page.getByRole("progressbar")).toBeVisible();
  await expect(page.getByRole("progressbar")).toHaveAttribute("value", "0");
  await page.keyboard.press("Space");
  await button(page, /Ashwing/).click();
  await page.clock.runFor(3500);
  await regulars.click();
  await page.keyboard.press("Space");
  await expect
    .poll(() => page.getByRole("progressbar").evaluate((el: HTMLProgressElement) => el.value))
    .toBeGreaterThan(2);
  await button(page, "Formations").click();
  await button(page, "Column").hover();
  await expect(page.getByRole("status")).toContainText("Cancel Dig in");
  await page.keyboard.press("Space");
  await page.clock.runFor(31000);
  await expect(page.getByText(/Fortified/)).toBeVisible();
  await button(page, "Cancel work").click();
  await button(page, "Formations").click();
  await expect(button(page, "Column")).toBeEnabled();
});
test("specialist menus, blocked commands and concepts preserve stores", async ({ page }) => {
  await button(page, "1st Regulars").click();
  const detail = page.getByRole("status");
  await button(page, "Actions").click();
  await button(page, "Ground blast").hover();
  await expect(detail).toContainText("live charges prohibited");
  const pontoon = button(page, "Construct pontoon crossing");
  await expect(pontoon).toContainText("Concept only");
  await pontoon.focus();
  await page.keyboard.press("Enter");
  await expect(detail).toContainText("No order will be issued");
  await expect(page.getByText(/2 charges/)).toBeVisible();
  await button(page, "Next page").click();
  await expect(button(page, "Clear obstacle")).toBeVisible();
  await button(page, "Previous page").click();
  await expect(pontoon).toBeVisible();
  await button(page, "2nd Regulars").click();
  await expect(button(page, "Ground blast")).toBeHidden();
  await button(page, "Magic").click();
  await expect(button(page, "Magic")).toHaveAttribute("aria-expanded", "true");
  await expect(button(page, "Ward")).toContainText("Active");
  await button(page, "Counter").hover();
  await expect(detail).toContainText("No hostile cast");
  await button(page, "Stances").click();
  await expect(button(page, "Defensive")).toBeVisible();
  await button(page, "Orders").click();
  await expect(button(page, "Hold")).toBeVisible();
});
test("all sapper pages fit beside the map selection", async ({ page }) => {
  await button(page, "1st Regulars").click();
  for (const menu of ["Orders", "Formations", "Stances", "Actions"]) {
    await button(page, menu).click();
    const next = button(page, "Next page");
    for (;;) {
      const panel = page.getByRole("region");
      expect(
        await panel.evaluate((el) => el.getBoundingClientRect().height / innerHeight),
      ).toBeLessThan(0.1);
      const unit = button(page, "1st Regulars");
      const bottom = await unit.evaluate((el) => el.getBoundingClientRect().bottom);
      expect(await panel.evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThan(bottom);
      expect(
        await panel
          .locator("button")
          .evaluateAll((nodes) =>
            nodes.every(
              (el) =>
                el.scrollWidth <= el.clientWidth + 1 &&
                el.scrollHeight <= el.clientHeight + 1 &&
                el.getBoundingClientRect().bottom <= innerHeight,
            ),
          ),
      ).toBe(true);
      if (await next.isDisabled()) break;
      await next.click();
    }
  }
});
test("a compact toolbar disappears on deselection and clears uncommitted previews", async ({
  page,
}) => {
  const reserve = button(page, "Reserve");
  await reserve.click();
  const panel = page.getByRole("region");
  await expect(panel).toBeVisible();
  await expect(button(page, "Line")).toBeHidden();
  await button(page, "Formations").click();
  await button(page, "Column").hover();
  await button(page, "2nd Regulars").click();
  await expect(button(page, "Column")).toBeHidden();
  await expect(button(page, "Magic")).toBeVisible();
  await button(page, "Deselect company").click();
  await expect(panel).toBeHidden();
  await reserve.click();
  await expect(panel).toContainText("Line");
  await expect(button(page, "Magic")).toBeHidden();
  await reserve.click();
  await expect(panel).toBeHidden();
});
