const millisecondsPerDay = 24 * 60 * 60 * 1000;

export function keepItemsPublishedWithinDays<Item extends { publishedAt: string }>(
  items: Item[],
  maximumAgeDays: number,
  now: Date,
): Item[] {
  const oldestAcceptedTimestamp = now.getTime() - maximumAgeDays * millisecondsPerDay;
  return items.filter((item) => Date.parse(item.publishedAt) >= oldestAcceptedTimestamp);
}
