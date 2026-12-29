import { dueDate, STAGES } from "./rules";

type Order = {
  reference: string; service: string; receivedOn: string;
  stage: string; neededBy: string | null;
};

export function pickToday<T extends Order>(orders: T[], limit = 10) {
  return orders
    .filter((o) => o.stage !== "DELIVERED")
    .map((o) => {
      const due = dueDate(o.service, o.receivedOn);
      const deadline = o.neededBy && o.neededBy < due ? o.neededBy : due;
      // assumption: submitted orders are waiting on an outside authority
      const waiting = o.stage === "SUBMITTED";
      return { ...o, deadline, waiting };
    })
    .sort((a, b) =>
      Number(a.waiting) - Number(b.waiting) ||
      a.deadline.localeCompare(b.deadline) ||
      STAGES.indexOf(b.stage) - STAGES.indexOf(a.stage))
    .slice(0, limit);
}