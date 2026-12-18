import { expect, type Page, test } from "@playwright/test";

const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name, exact: typeof name === "string" });
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Commands" }).click();
  await expect(page.getByRole("region")).toBeHidden();
});
test("inspect diagrams, cancel, confirm by keyboard or mouse and return to battle", async ({
  page,
}) => {
  const regulars = button(page, /3rd Regulars/);
  await regulars.focus();
  await page.keyboard.press("Enter");
  const line = button(page, "Line");
  const column = button(page, "Column");
  const loose = button(page, "Loose order");
  const detail = page.getByRole("status");
  for (const choice of [line, column, loose]) {
    await expect(choice.locator("svg")).toBeVisible();
    await expect(choice).not.toContainText((await choice.getAttribute("aria-label")) ?? "unnamed");
  }
  await column.hover();
  await expect(detail).toContainText("Column · 12 × 32 m · 12 s");
  await expect(line).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(line).toHaveAttribute("aria-pressed", "true");
  await expect(button(page, "Formations")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(line).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(column).toBeFocused();
  await expect(detail).toContainText("Column");
  await page.keyboard.press("Enter");
  await expect(column).toHaveAttribute("aria-pressed", "true");
  await loose.click();
  await expect(loose).toHaveAttribute("aria-pressed", "true");
  await button(page, "Deep line").hover();
  await expect(detail).toContainText("Requires heavy infantry");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("region")).toBeHidden();
  await regulars.click();
  await expect(loose).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Battle" }).click();
  await page.getByRole("button", { name: /Reserve/ }).click();
  await expect(button(page, "Formations")).toHaveCount(0);
  await expect(page.getByText(/Holding · Facing North/)).toBeVisible();
});
test("work survives selection, blocks reform and can be cancelled", async ({ page }) => {
  await page.clock.install();
  const regulars = button(page, /3rd Regulars/);
  await regulars.click();
  await button(page, "Actions").click();
  await button(page, "Dig in").click();
  await button(page, /Ashwing/).click();
  await expect(button(page, "Formations")).toHaveCount(0);
  await expect(page.getByRole("progressbar")).toBeHidden();
  await page.clock.fastForward(9000);
  await regulars.click();
  await expect(page.getByRole("progressbar")).toBeVisible();
  expect(
    await page.getByRole("progressbar").evaluate((el: HTMLProgressElement) => el.value),
  ).toBeGreaterThanOrEqual(30);
  await button(page, "Column").hover();
  await expect(page.getByRole("status")).toContainText("Cancel Dig in");
  await page.clock.fastForward(30000);
  await expect(page.getByText(/Fortified/)).toBeVisible();
  await button(page, "Cancel work").click();
  await expect(button(page, "Column")).toBeEnabled();
});
test("specialist menus, blocked commands and concepts preserve stores", async ({ page }) => {
  await button(page, /Field Engineers/).click();
  const detail = page.getByRole("status");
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
  await button(page, /River Guard/).click();
  await expect(button(page, "Magic")).toHaveAttribute("aria-pressed", "true");
  await expect(button(page, "Ward")).toContainText("Active");
  await button(page, "Counter").hover();
  await expect(detail).toContainText("No hostile cast");
  await button(page, "Stances").click();
  await expect(button(page, "Defensive")).toBeVisible();
  await button(page, "Orders").click();
  await expect(button(page, "Hold")).toBeVisible();
});
test("all sapper pages fit beside the map selection", async ({ page }) => {
  await button(page, /Field Engineers/).click();
  for (const menu of ["Orders", "Formations", "Stances", "Actions"]) {
    await button(page, menu).click();
    const next = button(page, "Next page");
    for (;;) {
      const panel = page.getByRole("region");
      const unit = button(page, /Field Engineers/);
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
