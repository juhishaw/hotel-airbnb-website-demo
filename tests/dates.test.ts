import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, addMonths, countNights, isIsoDate, monthWeeks, nightsBetween, weekday } from "../src/lib/dates";

test("adds days across months and leap years", () => {
  assert.equal(addDays("2027-12-31", 1), "2028-01-01");
  assert.equal(addDays("2028-02-28", 1), "2028-02-29");
});

test("keeps month arithmetic inside the target month", () => {
  assert.equal(addMonths("2027-01-31", 1), "2027-02-28");
  assert.equal(addMonths("2027-01-15", -1), "2026-12-15");
});

test("counts nights without including the check-out day", () => {
  assert.equal(countNights("2027-01-10", "2027-01-13"), 3);
  assert.deepEqual(nightsBetween("2027-01-10", "2027-01-12"), ["2027-01-10", "2027-01-11"]);
});

test("rejects dates that don't exist", () => {
  assert.equal(isIsoDate("2027-02-30"), false);
  assert.equal(isIsoDate("tomorrow"), false);
  assert.equal(isIsoDate("2027-02-28"), true);
});

test("lays out months in weeks starting on Monday", () => {
  assert.equal(weekday("2027-02-01"), 0);
  const weeks = monthWeeks("2027-02-14");
  assert.equal(weeks.length, 4);
  assert.equal(weeks[0][0], "2027-02-01");
  assert.ok(monthWeeks("2027-08-01").every((week) => week.length === 7));
});
