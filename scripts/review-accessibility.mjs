import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const browser = await chromium.launch();
const results = [];
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
const page = await context.newPage();
const scan = async (name) => {
  await page.evaluate(() => document.fonts.ready);
  const report = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  results.push({
    name,
    violations: report.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
    incomplete: report.incomplete.map((v) => v.id),
  });
};
await page.goto(origin);
await page
  .getByRole("dialog", { name: "Welcome to House of Sukoon" })
  .waitFor();
await scan("entrance");
await page.getByRole("button", { name: /Skip entrance/ }).click();
await scan("homepage");
await page.goto(`${origin}/homes/willow-house`);
await scan("house guide");
await page
  .getByRole("button", { name: /View Living room full screen/ })
  .click();
await scan("gallery");
await page.keyboard.press("Escape");
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(origin);
await page.getByRole("button", { name: "Open menu", exact: true }).click();
await scan("mobile menu");
await browser.close();
await mkdir("artifacts/visual", { recursive: true });
await writeFile(
  "artifacts/visual/accessibility.json",
  JSON.stringify(results, null, 2),
);
const failures = results.flatMap((r) =>
  r.violations.map((v) => ({ page: r.name, ...v })),
);
console.log(JSON.stringify(failures, null, 2));
assert.equal(failures.length, 0, "Automated accessibility violations");
console.log(
  "PASS automated WCAG A/AA checks for entrance, homepage, guide, gallery and mobile menu.",
);
