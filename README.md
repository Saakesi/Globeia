# PaperTrail order tracker

A small app for tracking official-document orders. The operations team can see
what's late or at risk and move orders along, and customers can check where
their order is.

I built it with Next.js, TypeScript, Prisma, SQLite and Vitest.

## Running it (Node 20+)
```
npm install     # also sets up and seeds the database
npm run dev     # http://localhost:3000
npm test
```

Pages: `/` (order list), `/orders/PT-1001` (actions and history),
`/today` (Today's 10), `/status` (customer check).

"Today" is fixed at 11 January 2027. You can change it in `src/lib/config.ts`.

## Choices I made where things were unclear
- Being on hold doesn't pause the due date. I didn't want a hold to hide a delay.
- Delivered orders are never marked late.
- PT-1009 has no hold reason, so I show "Reason missing". New holds need one.
- I trim and lowercase emails, so messy input still matches.
- PT-1007 and PT-1008 look the same. I kept both and flagged them.
- If a customer needs it before our due date, I flag it but keep the due date.
- Customers never see hold reasons or staff names.

## Part 2: Today's 10
I leave out delivered orders. Then I put orders we can likely act on first
(I assume submitted ones are waiting on an authority), sort by the earlier of
due date and needed-by date, and break ties by which is closer to delivery.

It picks badly when a very late submitted order only needs one phone call,
because it still ranks below every other open order.

Before building more, I'd ask her which stages the team can actually move in a
day, how long each takes, and whether our target or the customer's date matters
more.

## New tool: SQLite
I learned it by building this project with it, with help from Claude. What
confused me at first was that there's no database server to start: the whole
database is just a file, `prisma/dev.db`.

## How I used AI
I used Claude for planning and styling.
I ran the app and checked the due dates and statuses on the list, and tried
moving, holding and resuming an order. The first version of the pages didn't
work with my Next.js Cache Components setting, so I changed the config.

## What's unfinished
- No login on the operations pages.
- No rate limit on the customer status check.
- Tests cover the rules and ranking, not the API routes.

Next I'd add login, then API tests.

Time spent: about 5 hours.
