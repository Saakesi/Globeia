import { expect, test } from "vitest";
import { move, status } from "../src/lib/rules";

const at = (stage: string) => ({ stage, heldFrom: null, holdReason: null });

test("hold and resume returns to the same stage", () => {
  const held = move(at("SUBMITTED"), "hold", "Missing photo");
  expect(move(held, "resume").stage).toBe("SUBMITTED");
});

test("rejects illegal moves", () => {
  expect(() => move(at("DELIVERED"), "hold", "x")).toThrow();
  expect(() => move(at("DELIVERED"), "advance")).toThrow();
  expect(() => move(at("RECEIVED"), "hold", "  ")).toThrow();
});

test("due today is at risk, not late", () => {
  const order = { service: "APOSTILLE", receivedOn: "2026-12-31", stage: "DOCS_CHECKED" };
  expect(status(order, "2027-01-11")).toBe("AT_RISK");
  expect(status(order, "2027-01-12")).toBe("LATE");
});