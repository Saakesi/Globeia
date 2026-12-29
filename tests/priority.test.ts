import { expect, test } from "vitest";
import { pickToday } from "../src/lib/priority";

test("skips delivered and puts actionable orders first", () => {
  const base = { service: "APOSTILLE", receivedOn: "2026-12-31", neededBy: null };
  const picks = pickToday([
    { ...base, reference: "A", stage: "SUBMITTED" },
    { ...base, reference: "B", stage: "DELIVERED" },
    { ...base, reference: "C", stage: "RECEIVED" },
  ]);
  expect(picks.map((o) => o.reference)).toEqual(["C", "A"]);
});