import { chromium, webkit } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const out = "artifacts/visual/mobile";
await mkdir(out, { recursive: true });
const results = [];
const errors = [];
for (const [engine, type] of Object.entries({ chromium, webkit })) {
  const browser = await type.launch();
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [390, 844],
    [430, 932],
    [768, 1024],
    [844, 390],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    page.on("pageerror", (error) =>
      errors.push(`${engine} ${width}: ${error.message}`),
    );
    await page.goto(origin);
    await page
      .getByRole("dialog", { name: "Welcome to House of Sukoon" })
      .waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${out}/${engine}-${width}-entrance.png` });
    const enter = page.locator(".entrance-bottom button");
    const rect = await enter.boundingBox();
    assert.ok(
      rect && rect.y >= 0 && rect.y + rect.height <= height + 1,
      "Entry button must fit",
    );
    await enter.tap();
    await page.locator(".entrance").waitFor({ state: "detached" });
    assert.equal(
      await page.locator("body").evaluate((el) => el.style.position),
      "",
    );
    const menu = page.getByRole("button", { name: "Open menu", exact: true });
    const compact = await menu.isVisible();
    if (compact) {
      await menu.tap();
      await page
        .locator(".mobile-menu")
        .getByRole("link", { name: /Contact/ })
        .tap();
    } else {
      await page
        .locator(".desktop-links")
        .getByRole("link", { name: "Contact", exact: true })
        .tap();
    }
    await page.waitForTimeout(350);
    if (compact)
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
    await page.locator('input[name="name"]').fill("Phone guest");
    await page.locator('input[name="contact"]').fill("guest@example.com");
    await page.locator(".contact-form button[type=submit]").tap();
    await page
      .getByRole("status")
      .filter({ hasText: "has not been sent" })
      .waitFor();
    await page.screenshot({ path: `${out}/${engine}-${width}-contact.png` });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Home overflow",
    );
    assert.equal(
      await page.locator(".pin-spacer").count(),
      0,
      "No pinned tours on touch devices",
    );
    await page.goto(`${origin}/homes/willow-house`);
    await page.locator(".gallery-item").first().scrollIntoViewIfNeeded();
    const previousY = await page.evaluate(() => scrollY);
    await page.locator(".gallery-item").first().tap();
    await page.getByRole("dialog").waitFor({ state: "visible" });
    await page.getByRole("button", { name: "Next image", exact: true }).tap();
    await page.screenshot({ path: `${out}/${engine}-${width}-gallery.png` });
    await page.getByRole("button", { name: "Close gallery" }).tap();
    assert.ok(
      Math.abs((await page.evaluate(() => scrollY)) - previousY) < 3,
      "Gallery restores scroll position",
    );
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Guide overflow",
    );
    await page.setViewportSize({ width: height, height: width });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Rotation overflow",
    );
    results.push({ engine, width, height, passed: true });
    await context.close();
  }
  if (engine === "chromium") {
    const context = await browser.newContext({
      viewport: { width: 360, height: 640 },
      isMobile: true,
      hasTouch: true,
    });
    await context.addInitScript(() => {
      Object.defineProperty(window, "sessionStorage", {
        get() {
          throw new Error("Storage unavailable");
        },
      });
      HTMLDialogElement.prototype.showModal = undefined;
      HTMLDialogElement.prototype.close = undefined;
    });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    page.on("pageerror", (error) =>
      errors.push(`constrained: ${error.message}`),
    );
    const cdp = await context.newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 100,
      downloadThroughput: 160000,
      uploadThroughput: 80000,
    });
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: /Skip entrance/ }).tap();
    await page.locator(".entrance").waitFor({ state: "detached" });
    await page.goto(`${origin}/homes/willow-house`);
    await page.locator(".gallery-item").first().tap();
    await page.getByRole("button", { name: "Next image", exact: true }).tap();
    await page.getByRole("button", { name: "Close gallery" }).tap();
    assert.equal(
      await page.locator("body").evaluate((el) => el.style.position),
      "",
    );
    results.push({
      engine,
      constrainedCPU: 4,
      blockedStorage: true,
      legacyDialog: true,
      passed: true,
    });
    await context.close();
  }
  await browser.close();
}
assert.deepEqual(errors, []);
await writeFile(
  `${out}/results.json`,
  JSON.stringify({ results, errors }, null, 2),
);
console.log(
  `Passed ${results.length} touch viewport checks across Chromium and WebKit.`,
);
