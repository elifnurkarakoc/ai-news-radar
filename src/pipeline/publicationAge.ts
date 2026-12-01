import type { NewsItem } from "../types";

const millisecondsPerDay = 24 * 60 * 60 * 1000;

export function keepItemsPublishedWithinDays(items: NewsItem[], maximumAgeDays: number, now: Date): NewsItem[] {
  const oldestAcceptedTimestamp = now.getTime() - maximumAgeDays * millisecondsPerDay;
  return items.filter((item) => Date.parse(item.publishedAt) >= oldestAcceptedTimestamp);
}
