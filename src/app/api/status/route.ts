import { TODAY } from "@/lib/config";
import { db } from "@/lib/db";
import { dueDate, status } from "@/lib/rules";

const WORDS: Record<string, string> = {
  RECEIVED: "We have received your order.",
  DOCS_CHECKED: "We have checked your documents.",
  SUBMITTED: "Your application has been submitted.",
  ISSUED: "Your document has been issued and is waiting to be delivered.",
  DELIVERED: "Your document has been delivered.",
  ON_HOLD: "Your order is paused. Please contact our team.",
};

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const reference = String(body?.reference ?? "").trim().toUpperCase();
  const email = String(body?.email ?? "").trim().toLowerCase();

  const order = await db.order.findUnique({ where: { reference } });
  if (!order || order.email !== email)
    return Response.json({ error: "We could not find an order with those details." }, { status: 404 });

  let timing = "";
  if (order.stage !== "DELIVERED" && order.stage !== "ON_HOLD") {
    timing = status(order, TODAY) === "LATE"
      ? "This is taking longer than expected."
      : `Expected by ${dueDate(order.service, order.receivedOn)}.`;
  }
  // send only what the customer should see, never the whole order
  return Response.json({ message: WORDS[order.stage], timing });
}