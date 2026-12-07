import { chromium, webkit } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const out = "artifacts/visual/lighting";
await mkdir(out, { recursive: true });
const results = [];
for (const [engine, browserType] of Object.entries({ chromium, webkit })) {
  const browser = await browserType.launch();
  for (const width of engine === "chromium" ? [320, 390, 768, 1440] : [390]) {
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      isMobile: width < 800,
      hasTouch: width < 800,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(origin);
    await page.getByRole("button", { name: /Skip entrance/ }).click();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(700);
    const chapter = page.locator(".arrival-index strong");
    assert.equal(await chapter.innerText(), "01");
    assert.ok(await chapter.isVisible());
    if (width < 800) {
      const photo = page.locator(".threshold-photo");
      assert.notEqual(
        await photo.evaluate((el) => getComputedStyle(el).transform),
        "none",
        "Mobile reveal should be enabled",
      );
      await photo.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1000);
      assert.equal(
        await photo.evaluate((el) => el.style.transform),
        "",
        "Mobile reveal should settle and release the layer",
      );
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(300);
    }
    await page.screenshot({ path: `${out}/${engine}-${width}-day.png` });
    await page.getByRole("switch", { name: "Evening lighting" }).click();
    await page.waitForTimeout(400);
    assert.equal(
      await page.locator("html").getAttribute("data-theme"),
      "evening",
    );
    assert.equal(
      await page.getByRole("switch").getAttribute("aria-checked"),
      "true",
    );
    await page.screenshot({ path: `${out}/${engine}-${width}-evening.png` });
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    const violations = audit.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    }));
    await page.locator("#about").scrollIntoViewIfNeeded();
    await page.waitForTimeout(850);
    await page.screenshot({ path: `${out}/${engine}-${width}-story.png` });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.reload();
    assert.equal(
      await page.locator("html").getAttribute("data-theme"),
      "evening",
    );
    await page.goto(`${origin}/homes/willow-house`);
    const guideAudit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    violations.push(
      ...guideAudit.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
    );
    await page.screenshot({ path: `${out}/${engine}-${width}-guide.png` });
    await page.getByRole("switch").click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "day");
    results.push({ engine, width, violations, errors });
    await context.close();
  }
  await browser.close();
}
await writeFile(`${out}/results.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
assert.ok(
  results.every((r) => r.violations.length === 0 && r.errors.length === 0),
);
