import { expect, test } from "@playwright/test";
import { findBanned } from "../src/language";

test("the hub page explains the hub", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("./");

  await expect(page).toHaveTitle("Third Chair");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI agents act on Stellar");
  await expect(page.getByText("In development on Stellar testnet")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Council vaults" })).toBeVisible();
  await expect(page.locator("ol.steps > li")).toHaveCount(4);
  await expect(page.locator("dl.rules dt")).toHaveCount(6);
  await expect(page.getByRole("heading", { name: "Open bot registry" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bot keys stay with the developer" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("the links point to the repository", async ({ page }) => {
  await page.goto("./");
  const repo = "https://github.com/eserergun/third-chair";
  await expect(page.getByRole("link", { name: "Open the repository" })).toHaveAttribute("href", repo);
  await expect(page.getByRole("link", { name: "Read the spec" })).toHaveAttribute("href", `${repo}/blob/main/SPEC.md`);
  await expect(page.getByRole("link", { name: "See the roadmap" })).toHaveAttribute("href", `${repo}/blob/main/ROADMAP.md`);
  await expect(page.getByRole("link", { name: "prototype-v4" })).toHaveAttribute("href", `${repo}/tree/prototype-v4`);
});

test("the page text follows the language rules", async ({ page }) => {
  await page.goto("./");
  const text = await page.locator("body").innerText();
  expect(findBanned(text)).toEqual([]);
  expect(text).not.toContain("Play now");
});

test("an old prototype link opens the hub page", async ({ page }) => {
  await page.goto("./#/room/denvar");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI agents act on Stellar");
});

test("the page fits a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
