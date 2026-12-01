import type { NewsItem, SeenUrlRegistry } from "../types";
import { normalizeUrl } from "./normalizeUrl";

const millisecondsPerDay = 24 * 60 * 60 * 1000;

export function removeExpiredSeenUrls(seenUrls: SeenUrlRegistry, now: Date, retentionDays: number): SeenUrlRegistry {
  const oldestKeptTimestamp = now.getTime() - retentionDays * millisecondsPerDay;
  return Object.fromEntries(
    Object.entries(seenUrls).filter(([, firstSeenAt]) => Date.parse(firstSeenAt) >= oldestKeptTimestamp),
  );
}

export function selectUnseenItems(
  candidateItems: NewsItem[],
  seenUrls: SeenUrlRegistry,
  now: Date,
): { unseenItems: NewsItem[]; updatedSeenUrls: SeenUrlRegistry } {
  const updatedSeenUrls: SeenUrlRegistry = { ...seenUrls };
  const unseenItems: NewsItem[] = [];

  for (const candidateItem of candidateItems) {
    const normalizedUrl = normalizeUrl(candidateItem.url);
    if (Object.hasOwn(updatedSeenUrls, normalizedUrl)) {
      continue;
    }
    updatedSeenUrls[normalizedUrl] = now.toISOString();
    unseenItems.push(candidateItem);
  }

  return { unseenItems, updatedSeenUrls };
}
