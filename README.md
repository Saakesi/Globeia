# PaperTrail order tracker

## Run (Node 20+)
```
npm install
npm run dev
npm test
```
Pages: `/` (operations), `/today`, `/status` (customer).
"Today" is set in `src/lib/config.ts`.

## Choices
- The due date does not pause on hold.
- Delivered orders are never late.
- PT-1009 has no hold reason: shown as "Reason missing". New holds need one.
- Emails are trimmed and lowercased.
- PT-1007 and PT-1008 are both kept and flagged as possible duplicates.
- `neededBy` doesn't change the due date; an earlier one is flagged.
- Customers never see hold reasons or staff names.
- History uses the real clock; due dates use the fixed "today".

## Part 2
Today's 10 drops delivered orders. Orders not waiting on an authority
(anything but Submitted) come first, sorted by the earlier of due date and
needed-by date, then by closeness to delivery. Each pick shows a suggested action.

It picks badly when a submitted order is badly late and one phone call would
unblock it: it still ranks below every other open order. It can also rank a
held order high when the customer hasn't replied and nothing can be done.

Before building more I'd ask: which stages can your team move today, how long
does each take, and what matters more, our target or the customer's date?

## New tool
Prisma. [How you learned it, and one thing that confused you]

## AI use
I used Claude for planning, most of the code and a draft of this README.
It gave code that clashed with my Next.js Cache Components setting, which I
turned off. [What you checked yourself]

## Gaps and next steps
No login on operations pages, no rate limit on status lookup, no automated
API tests. Next I'd add login and API tests.
Time spent: [your estimate]
