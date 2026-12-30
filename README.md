# PaperTrail order tracker
<img width="1406" height="743" alt="Screenshot 2026-12-30 at 10 17 16 AM" src="https://github.com/user-attachments/assets/cca02485-2d99-4694-b4ee-95d1b67e9077" />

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
I learned it by building this project with it. What confused me at first was that there's no database server to start: the whole database is just a file, `prisma/dev.db`. Deleting that file and running `npm install` gives me a fresh copy of the sample data. It also meant that on Render's free hosting, any changes are lost when the server restarts.

## How I used AI
I used Claude for planning,styling and debugging.
I ran the app and checked the due dates and statuses on the list, and tried
moving, holding and resuming an order. The first version of the pages didn't
work with my Next.js Cache Components setting, so I changed the config.

## Product decisions I want to highlight
- A hold doesn't stop the clock, so delays stay visible to the team.
- An earlier customer "needed by" date is flagged and used to rank Today's 10,
  without changing our official due date.
- Possible duplicates are flagged, not deleted, because one customer may really
  need two copies.
- Late orders show customers "taking longer than expected" instead of a date
  that has already passed.

## What I'd add next
- Login, so only the team can see and change orders, and history uses real accounts.
- A follow-up date on held and submitted orders, so they don't get forgotten.
- A rate limit on the customer status page.
- API tests, and PostgreSQL so hosted data isn't lost on restart.
Next I'd add login, then API tests.

Time spent: about 5 hours.
