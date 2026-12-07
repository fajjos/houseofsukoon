import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
const output = "artifacts/visual/before";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("http://localhost:3001");
await page
  .getByRole("dialog", { name: "Welcome to House of Sukoon" })
  .waitFor();
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${output}/entrance.png` });
await page.getByRole("button", { name: /Skip entrance/ }).click();
await page.screenshot({ path: `${output}/homepage.png` });
await page.locator("#homes").scrollIntoViewIfNeeded();
await page
  .locator(".property-tour")
  .first()
  .screenshot({ path: `${output}/discovery.png` });
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3001");
await page.screenshot({ path: `${output}/mobile-home.png` });
await browser.close();
console.log("Captured current entrance, homepage, discovery and mobile.");
