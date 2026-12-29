import Link from "next/link";
import { db } from "@/lib/db";
import { pickToday } from "@/lib/priority";

export const dynamic = "force-dynamic";

export default async function TodayPage() {
  const picks = pickToday(await db.order.findMany());
  return (
    <main style={{ padding: 24 }}>
      <Link href="/">All orders</Link>
      <h1>Today&apos;s 10</h1>
      <ol>
        {picks.map((o) => (
          <li key={o.reference}>
            <Link href={`/orders/${o.reference}`}>{o.reference}</Link>: {o.stage}, deadline {o.deadline}.{" "}
            {o.stage === "ON_HOLD" ? "Chase the hold." : o.waiting ? "Follow up on the submission." : "Move to the next stage."}
          </li>
        ))}
      </ol>
    </main>
  );
}