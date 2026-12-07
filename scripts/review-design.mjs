import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const out = "artifacts/visual/redesign";
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
const errors = [];
const results = [];
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  const context = await browser.newContext({
    viewport: { width, height: width < 700 ? 844 : 1000 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const capture = async (selector, name) => {
    await page
      .locator(selector)
      .evaluate((element) =>
        window.scrollTo({
          top: element.getBoundingClientRect().top + window.scrollY - 90,
          behavior: "instant",
        }),
      );
    await page.evaluate(() => new Promise(requestAnimationFrame));
    await page.screenshot({ path: `${out}/${width}-${name}.png` });
  };
  page.on("pageerror", (e) => errors.push(`${width}: ${e.message}`));
  await page.goto(origin);
  await page
    .getByRole("dialog", { name: "Welcome to House of Sukoon" })
    .waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/${width}-entrance.png` });
  await page.getByRole("button", { name: /Skip entrance/ }).click();
  await page.screenshot({ path: `${out}/${width}-home.png` });
  for (const [selector, name] of [
    ["#homes", "collection"],
    ["#look-inside", "tour"],
    ["#experience", "rituals"],
    ["#about", "story"],
    ["#contact", "contact"],
  ]) {
    await capture(selector, name);
  }
  await capture(".contact-form", "contact-form");
  await capture(".ritual-room", "ritual-detail");
  if (width < 800) {
    await page.evaluate(() => scrollTo(0, 0));
    await page.getByRole("button", { name: "Open menu", exact: true }).click();
    await page.screenshot({ path: `${out}/${width}-menu.png` });
    await page.keyboard.press("Escape");
  }
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  assert.equal(overflow, false, `${width}: homepage overflow`);
  await page.goto(`${origin}/homes/willow-house`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/${width}-property.png` });
  await capture("#photos", "property-gallery");
  await page
    .getByRole("button", { name: /View Living room full screen/ })
    .click();
  await page
    .getByRole("dialog", { name: "Full screen room gallery" })
    .waitFor();
  await page.screenshot({ path: `${out}/${width}-lightbox.png` });
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
    `${width}: property overflow`,
  );
  results.push({ width, overflow: false });
  await context.close();
}
await browser.close();
await writeFile(
  `${out}/results.json`,
  JSON.stringify({ results, errors }, null, 2),
);
assert.deepEqual(errors, []);
console.log(
  "Reviewed six viewports; screenshots saved. No page errors or document overflow.",
);
