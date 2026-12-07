import test from "node:test";
import assert from "node:assert/strict";
import { validateEnquiry } from "../lib/enquiry.ts";

test("accepts valid contact details and flexible dates", () => {
  assert.equal(
    validateEnquiry("guest@example.com", "", "", "2026-12-08"),
    null,
  );
  assert.equal(
    validateEnquiry(
      "+91 98765 43210",
      "2026-12-10",
      "2026-12-12",
      "2026-12-08",
    ),
    null,
  );
});
test("rejects malformed contact and invalid stay dates", () => {
  assert.match(validateEnquiry("hello", "", "", "2026-12-08")!, /valid email/);
  assert.match(
    validateEnquiry("guest@example.com", "2026-12-07", "", "2026-12-08")!,
    /past/,
  );
  assert.match(
    validateEnquiry("guest@example.com", "", "2026-12-10", "2026-12-08")!,
    /check-in date first/,
  );
  assert.match(
    validateEnquiry(
      "guest@example.com",
      "2026-12-10",
      "2026-12-10",
      "2026-12-08",
    )!,
    /after check-in/,
  );
});
