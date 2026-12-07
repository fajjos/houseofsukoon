import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, writeFile, copyFile } from "node:fs/promises";
const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const out = "artifacts/visual/interactions";
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  recordVideo: { dir: `${out}/video`, size: { width: 1440, height: 1000 } },
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
await page.goto(origin);
await page
  .getByRole("dialog", { name: "Welcome to House of Sukoon" })
  .waitFor();
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${out}/01-arrival.png` });
const handle = page.getByRole("button", {
  name: "Open the door and enter House of Sukoon",
});
const box = await handle.boundingBox();
assert.ok(box);
await page.mouse.move(box.x + box.width / 2, box.y + 22);
await page.mouse.down();
await page.mouse.move(box.x + box.width / 2, box.y + 46, { steps: 8 });
await page.waitForTimeout(250);
assert.equal(await page.locator(".entrance[data-opening=true]").count(), 0);
await page.mouse.up();
await page.waitForTimeout(600);
const resting = await page
  .locator(".handle-lever")
  .evaluate((e) => getComputedStyle(e).transform);
assert.ok(resting === "none" || resting.startsWith("matrix(1, 0, 0, 1"));
await page.mouse.move(box.x + box.width / 2, box.y + 20);
await page.mouse.down();
await page.mouse.move(box.x + box.width / 2, box.y + 94, { steps: 14 });
await page.mouse.up();
await page.waitForTimeout(400);
await page.screenshot({ path: `${out}/02-latch-and-light.png` });
await page.waitForTimeout(450);
await page.screenshot({ path: `${out}/03-opening.png` });
await page
  .getByRole("dialog", { name: "Welcome to House of Sukoon" })
  .waitFor({ state: "detached" });
await page.waitForTimeout(700);
await page.screenshot({ path: `${out}/04-home.png` });
assert.equal(await page.locator("main").evaluate((e) => e.inert), false);
await page.reload();
assert.equal(
  await page
    .getByRole("dialog", { name: "Welcome to House of Sukoon" })
    .count(),
  0,
);
await page.locator("#homes").scrollIntoViewIfNeeded();
await page.getByRole("button", { name: "Next home", exact: true }).click();
await page.waitForTimeout(650);
assert.ok(
  (await page.locator(".collection-controls").innerText()).includes("02"),
);
await page
  .getByRole("button", { name: /Preview the rooms of The Olive House/ })
  .click();
await page.waitForTimeout(700);
assert.equal(
  await page.locator(".tour-aside h3").innerText(),
  "The Olive House",
);
const tab = page.getByRole("tab", { name: /Bedroom/ });
await tab.click();
assert.equal(await tab.getAttribute("aria-selected"), "true");
await page.keyboard.press("ArrowRight");
assert.equal(
  await page
    .getByRole("tab", { name: /Kitchen/ })
    .getAttribute("aria-selected"),
  "true",
);
await page.locator("#look-inside").scrollIntoViewIfNeeded();
for (let i = 0; i < 7; i++) {
  await page.mouse.wheel(0, 130);
  await page.waitForTimeout(150);
}
await page.screenshot({ path: `${out}/05-scroll-tour.png` });
await page.locator("#contact").scrollIntoViewIfNeeded();
await page.locator(".welcome-note").click();
assert.equal(
  await page.locator(".welcome-note").getAttribute("aria-expanded"),
  "true",
);
await page.locator("[name=name]").fill("Visual review");
await page.locator("[name=contact]").fill("not-an-address");
await page.getByRole("button", { name: /start a conversation/ }).click();
assert.match(await page.getByRole("status").innerText(), /valid email/);
await page.locator("[name=contact]").fill("guest@example.com");
await page.getByRole("button", { name: /start a conversation/ }).click();
assert.match(await page.getByRole("status").innerText(), /has not been sent/);
await page.locator("#homes").scrollIntoViewIfNeeded();
const scroll = await page.evaluate(() => scrollY);
await page
  .locator(".home-panel-caption")
  .nth(1)
  .getByRole("link", { name: "The Olive House" })
  .click();
await page.waitForURL("**/homes/olive-house");
await page.waitForTimeout(900);
await page.screenshot({ path: `${out}/06-route-continuity.png` });
await page.goBack();
await page.waitForURL(origin + "/");
await page.waitForTimeout(700);
const restored = await page.evaluate(() => scrollY);
assert.ok(
  Math.abs(restored - scroll) < 150,
  `Scroll restoration ${scroll} -> ${restored}`,
);
await page.goto(`${origin}/homes/willow-house#photos`);
await page
  .getByRole("button", { name: /View Living room full screen/ })
  .click();
await page.keyboard.press("ArrowRight");
assert.match(await page.locator(".lightbox-controls").innerText(), /Bedroom/);
await page.keyboard.press("Escape");
assert.equal(
  await page
    .getByRole("dialog", { name: "Full screen room gallery" })
    .isVisible(),
  false,
);
const journeyVideo = await page.video().path();
await context.close();
await copyFile(journeyVideo, `${out}/journey-desktop.webm`);
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  reducedMotion: "reduce",
});
const phone = await mobile.newPage();
await phone.goto(origin);
await phone
  .getByRole("dialog", { name: "Welcome to House of Sukoon" })
  .waitFor();
await phone.keyboard.press("Enter");
await phone
  .getByRole("dialog", { name: "Welcome to House of Sukoon" })
  .waitFor({ state: "detached" });
await phone.getByRole("button", { name: "Open menu", exact: true }).tap();
await phone
  .getByRole("link", { name: /Our homes/ })
  .last()
  .tap();
assert.equal(
  await phone
    .getByRole("button", { name: "Open menu", exact: true })
    .getAttribute("aria-expanded"),
  "false",
);
await phone.goto(`${origin}/homes/willow-house#photos`);
await phone.getByRole("button", { name: /View Living room full screen/ }).tap();
const touch = await mobile.newCDPSession(phone);
await touch.send("Input.dispatchTouchEvent", {
  type: "touchStart",
  touchPoints: [{ x: 320, y: 400 }],
});
for (let x = 280; x >= 60; x -= 40) {
  await touch.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x, y: 400 }],
  });
}
await touch.send("Input.dispatchTouchEvent", {
  type: "touchEnd",
  touchPoints: [],
});
assert.match(await phone.locator(".lightbox-controls").innerText(), /Bedroom/);
await mobile.close();
const dragContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
const dragPage = await dragContext.newPage();
await dragPage.goto(origin);
const touchHandle = dragPage.getByRole("button", {
  name: "Open the door and enter House of Sukoon",
});
await touchHandle.waitFor();
const handleBox = await touchHandle.boundingBox();
const dragSession = await dragContext.newCDPSession(dragPage);
const x = handleBox.x + handleBox.width / 2;
const y = handleBox.y + 20;
await dragSession.send("Input.dispatchTouchEvent", {
  type: "touchStart",
  touchPoints: [{ x, y }],
});
for (let offset = 10; offset <= 90; offset += 10) {
  await dragSession.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x, y: y + offset }],
  });
}
await dragSession.send("Input.dispatchTouchEvent", {
  type: "touchEnd",
  touchPoints: [],
});
await dragPage
  .getByRole("dialog", { name: "Welcome to House of Sukoon" })
  .waitFor({ state: "detached" });
await dragContext.close();
await browser.close();
await writeFile(
  `${out}/results.json`,
  JSON.stringify(
    {
      errors,
      passed: [
        "drag resistance and return",
        "door opening sequence",
        "session memory",
        "reduced motion keyboard entry",
        "collection selection",
        "room keyboard navigation",
        "scroll tour",
        "welcome note",
        "contact validation and honest unconfigured state",
        "property route transition",
        "back scroll restoration",
        "fullscreen gallery",
        "mobile menu",
        "gallery swipe",
      ],
    },
    null,
    2,
  ),
);
assert.deepEqual(errors, []);
console.log(
  "PASS entrance, tours, route continuity, scroll restoration, form, mobile menu and gallery. Video saved.",
);
