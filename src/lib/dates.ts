export function addWorkingDays(start: string, days: number): string {
  const date = new Date(`${start}T00:00:00Z`);
  let added = 0;
  while (added < days) {
    date.setUTCDate(date.getUTCDate() + 1);
    const day = date.getUTCDay(); // 0 = Sunday, 6 = Saturday
    if (day !== 0 && day !== 6) added++;
  }
  return date.toISOString().slice(0, 10);
}