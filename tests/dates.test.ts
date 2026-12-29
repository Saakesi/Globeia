import { expect, test } from "vitest";
import { addWorkingDays } from "../src/lib/dates";

test("skips weekends", () => {
  expect(addWorkingDays("2026-12-24", 10)).toBe("2027-01-07");
});

test("Saturday receipt starts counting on Monday", () => {
  expect(addWorkingDays("2027-01-02", 1)).toBe("2027-01-04");
});