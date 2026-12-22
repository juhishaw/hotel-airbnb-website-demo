import assert from "node:assert/strict";
import { test } from "node:test";
import type { Availability } from "../src/lib/data/types";
import { getDayState, selectDate, type Limits } from "../src/lib/stay-selection";

const limits: Limits = { min: "2027-01-05", max: "2027-12-31", minNights: 1, maxNights: 7 };
const availability: Availability = { "2027-01-13": "booked", "2027-01-14": "blocked" };
const pick = (date: string, selection = {}) => selectDate(date, selection, availability, limits);

test("picks check-in, then check-out", () => {
  assert.deepEqual(pick("2027-01-10"), { selection: { checkIn: "2027-01-10" }, message: "start" });
  assert.deepEqual(pick("2027-01-12", { checkIn: "2027-01-10" }), {
    selection: { checkIn: "2027-01-10", checkOut: "2027-01-12" },
    message: "complete",
  });
});

test("allows leaving on the day another guest arrives", () => {
  const selection = { checkIn: "2027-01-10" };
  assert.equal(getDayState("2027-01-13", selection, availability, limits), "checkoutOnly");
  assert.equal(pick("2027-01-13", selection).message, "complete");
  assert.equal(getDayState("2027-01-14", selection, availability, limits), "unavailable");
});

test("never spans a taken night", () => {
  assert.deepEqual(pick("2027-01-16", { checkIn: "2027-01-10" }), {
    selection: { checkIn: "2027-01-16" },
    message: "blockedBetween",
  });
});

test("refuses taken, past and too distant dates", () => {
  for (const date of ["2027-01-13", "2027-01-04", "2028-01-01"]) assert.equal(pick(date).message, "unavailable");
});

test("enforces the longest stay", () => {
  assert.equal(pick("2027-02-08", { checkIn: "2027-01-31" }).message, "tooLong");
});

test("starts again after a complete stay, and clears on a second click", () => {
  const complete = { checkIn: "2027-01-10", checkOut: "2027-01-12" };
  assert.deepEqual(pick("2027-01-20", complete).selection, { checkIn: "2027-01-20" });
  assert.equal(pick("2027-01-10", { checkIn: "2027-01-10" }).message, "cleared");
});
