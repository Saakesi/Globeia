import { TODAY } from "@/lib/config";
import { db } from "@/lib/db";
import { move } from "@/lib/rules";

export async function POST(req: Request, { params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  const body = await req.json().catch(() => null);
  const actor = typeof body?.actor === "string" ? body.actor.trim() : "";
  const reason = typeof body?.reason === "string" ? body.reason : undefined;
  if (!actor) return Response.json({ error: "Your name is required" }, { status: 400 });

  const order = await db.order.findUnique({ where: { reference } });
  if (!order) return Response.json({ error: "Order not found" }, { status: 404 });
  if (body.from !== order.stage)
  return Response.json({ error: "Order changed, please reload" }, { status: 409 });

  try {
    const next = move(order, body.action, reason);
    await db.$transaction(async (tx) => {
      // only update if nobody changed the stage since we read it
      const result = await tx.order.updateMany({
        where: { reference, stage: order.stage },
        data: { ...next, stageSince: TODAY },
      });
      if (result.count === 0) throw new Error("Order changed, please reload");
      const note = next.holdReason ? ` (${next.holdReason})` : "";
      await tx.orderEvent.create({
        data: { reference, actor, change: `${order.stage} -> ${next.stage}${note}` },
      });
    });
    return Response.json(next);
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 400 });
  }
}