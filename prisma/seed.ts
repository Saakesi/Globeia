import { PrismaClient } from "@prisma/client";
import orders from "../data/orders.json";

const db = new PrismaClient();

async function main() {
  for (const o of orders) {
    const data = { ...o, email: o.email.trim().toLowerCase() };
    // update: {} keeps changes made in the app if the seed runs again
    await db.order.upsert({ where: { reference: o.reference }, create: data, update: {} });
  }
}

main().finally(() => db.$disconnect());