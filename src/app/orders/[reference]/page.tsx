import Link from "next/link";
import { notFound } from "next/navigation";
import OrderActions from "@/components/OrderActions";
import { db } from "@/lib/db";
import { dueDate } from "@/lib/rules";

export const dynamic = "force-dynamic";

export default async function OrderPage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  const order = await db.order.findUnique({
    where: { reference },
    include: { events: { orderBy: { id: "desc" } } },
  });
  if (!order) notFound();

  return (
    <main style={{ padding: 24 }}>
      <Link href="/">Back to orders</Link>
      <h1>{order.reference}: {order.customerName}</h1>
      <p>{order.service}, {order.stage}, due {dueDate(order.service, order.receivedOn)}</p>
      {order.stage === "ON_HOLD" && <p>Hold reason: {order.holdReason ?? "Reason missing"}</p>}
      <OrderActions reference={order.reference} stage={order.stage} />
      <h2>History</h2>
      {order.events.length === 0 && <p>No changes yet.</p>}
      <ul>
        {order.events.map((e) => (
          <li key={e.id}>{e.createdAt.toISOString()}: {e.change}, by {e.actor}</li>
        ))}
      </ul>
    </main>
  );
}