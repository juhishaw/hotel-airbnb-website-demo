import assert from "node:assert/strict";
import { test } from "node:test";
import { findInvalidFields, normalizePhone } from "../src/lib/validation";

test("accepts Indian numbers however they are typed", () => {
  for (const value of ["9876543210", "098765 43210", "+91 98765-43210"]) {
    assert.equal(normalizePhone(value), "+919876543210");
  }
});

test("accepts foreign numbers only with a country code", () => {
  assert.equal(normalizePhone("+44 20 7946 0958"), "+442079460958");
  assert.equal(normalizePhone("2079460958"), null);
  assert.equal(normalizePhone("+91 12345"), null);
});

test("lists invalid fields in page order", () => {
  assert.deepEqual(findInvalidFields({ name: "A", email: "a@b", phone: "1" }), ["name", "email", "phone"]);
  assert.deepEqual(findInvalidFields({ name: "Asha Rao", email: "asha@example.com", phone: "9876543210" }), []);
});
