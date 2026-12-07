import assert from "node:assert/strict";
const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const routes = [
  "/",
  "/homes/willow-house",
  "/homes/olive-house",
  "/homes/sunday-home",
  "/privacy",
  "/terms",
  "/sitemap.xml",
  "/robots.txt",
];
for (const route of routes) {
  const response = await fetch(`${origin}${route}`);
  assert.equal(response.status, 200, route);
  const body = await response.text();
  if (!route.endsWith(".xml") && !route.endsWith(".txt")) {
    assert.ok(body.includes("سکون"), `${route}: Urdu brand text`);
    assert.ok(body.includes('rel="canonical"'), `${route}: canonical metadata`);
    assert.ok(!body.includes("Ø³"), `${route}: no damaged Urdu encoding`);
  }
  console.log(`PASS ${route}`);
}
assert.equal((await fetch(`${origin}/homes/not-a-home`)).status, 404);
assert.equal(
  (
    await fetch(
      `${origin}/_next/image?url=%2Fimages%2Fsunlit-home.jpg&w=640&q=75`,
    )
  ).status,
  200,
);
console.log("PASS missing-home 404 and optimized image delivery");
