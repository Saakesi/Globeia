import Link from "next/link";
import { TODAY } from "@/lib/config";
import { db } from "@/lib/db";
import { dueDate, status, STAGES } from "@/lib/rules";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: {
  searchParams: Promise<{ stage?: string; status?: string }>;
}) {
  const filter = await searchParams;
  const all = await db.order.findMany({ orderBy: { reference: "asc" } });

  const rows = all
    .map((o) => ({ ...o, due: dueDate(o.service, o.receivedOn), flag: status(o, TODAY) }))
    .filter((o) => !filter.stage || o.stage === filter.stage)
    .filter((o) => !filter.status || o.flag === filter.status);

  const notes = (o: (typeof rows)[number]) =>
    [
      o.stage === "ON_HOLD" && !o.holdReason && "Reason missing",
      o.stage !== "DELIVERED" && o.neededBy && o.neededBy < o.due && "Needed sooner",
      all.some((x) => x.reference !== o.reference && x.email === o.email && x.service === o.service) &&
        "Possible duplicate",
    ].filter(Boolean).join(", ");

  return (
    <main style={{ padding: 24 }}>
      <h1>Orders (today: {TODAY})</h1>
      <p><Link href="/today">Today&apos;s 10</Link></p>
      <form>
        <select name="stage" defaultValue={filter.stage ?? ""}>
          <option value="">All stages</option>
          {[...STAGES, "ON_HOLD"].map((s) => <option key={s}>{s}</option>)}
        </select>{" "}
        <select name="status" defaultValue={filter.status ?? ""}>
          <option value="">All statuses</option>
          <option>LATE</option>
          <option>AT_RISK</option>
        </select>{" "}
        <button>Filter</button>
      </form>
      <table cellPadding={8}>
        <thead>
          <tr><th>Reference</th><th>Customer</th><th>Stage</th><th>Due</th><th>Status</th><th>Notes</th></tr>
        </thead>
        <tbody>
          {rows.map((o) => (
            <tr key={o.reference}>
              <td><Link href={`/orders/${o.reference}`}>{o.reference}</Link></td>
              <td>{o.customerName}</td>
              <td>{o.stage}</td>
              <td>{o.due}</td>
              <td className={o.flag}>{o.flag}</td>
              <td>{notes(o)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}