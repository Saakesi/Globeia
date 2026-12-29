import { addWorkingDays } from "./dates";

export const STAGES = ["RECEIVED", "DOCS_CHECKED", "SUBMITTED", "ISSUED", "DELIVERED"];
const TARGETS: Record<string, number> = { POLICE_CERT: 10, APOSTILLE: 7, FINGERPRINT: 3 };

export type State = { stage: string; heldFrom: string | null; holdReason: string | null };
export type Action = "advance" | "hold" | "resume";

export function dueDate(service: string, receivedOn: string) {
  return addWorkingDays(receivedOn, TARGETS[service]);
}

export function status(order: { service: string; receivedOn: string; stage: string }, today: string) {
  if (order.stage === "DELIVERED") return "DELIVERED";
  const due = dueDate(order.service, order.receivedOn);
  if (due < today) return "LATE";
  return due <= addWorkingDays(today, 2) ? "AT_RISK" : "ON_TRACK";
}

export function move(order: State, action: Action, reason?: string): State {
  if (action === "advance") {
    const i = STAGES.indexOf(order.stage);
    if (i < 0 || i === STAGES.length - 1) throw new Error("This order cannot advance");
    return { stage: STAGES[i + 1], heldFrom: null, holdReason: null };
  }
  if (action === "hold") {
    if (!STAGES.includes(order.stage) || order.stage === "DELIVERED")
      throw new Error("This order cannot be put on hold");
    if (!reason?.trim()) throw new Error("A reason is required");
    return { stage: "ON_HOLD", heldFrom: order.stage, holdReason: reason.trim() };
  }
  if (action === "resume") {
    if (order.stage !== "ON_HOLD" || !order.heldFrom) throw new Error("This order is not on hold");
    return { stage: order.heldFrom, heldFrom: null, holdReason: null };
  }
  throw new Error("Unknown action");
}