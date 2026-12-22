import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateQuote, taxRateFor } from "../src/lib/pricing";

test("adds nights, cleaning fee and tax", () => {
  const quote = calculateQuote({ cleaningFee: 1000 }, 9800, 2);
  assert.equal(quote.roomTotal, 19600);
  assert.equal(quote.tax, 3708); // 18% of 20,600
  assert.equal(quote.total, 24308);
  assert.equal(quote.airbnbFee, 2884); // 14% of 20,600
});

test("picks the GST slab from the nightly rate", () => {
  assert.equal(taxRateFor(7500), 0.05);
  assert.equal(taxRateFor(7501), 0.18);
});

test("always returns whole rupees", () => {
  const quote = calculateQuote({ cleaningFee: 333 }, 6501, 3);
  assert.ok(Number.isInteger(quote.tax) && Number.isInteger(quote.total) && Number.isInteger(quote.airbnbFee));
});
