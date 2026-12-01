import type { SeenUrlRegistry } from "../types";
import { normalizeUrl } from "./normalizeUrl";

const millisecondsPerDay = 24 * 60 * 60 * 1000;

export function removeExpiredSeenUrls(seenUrls: SeenUrlRegistry, now: Date, retentionDays: number): SeenUrlRegistry {
  const oldestKeptTimestamp = now.getTime() - retentionDays * millisecondsPerDay;
  return Object.fromEntries(
    Object.entries(seenUrls).filter(([, firstSeenAt]) => Date.parse(firstSeenAt) >= oldestKeptTimestamp),
  );
}

export function selectUnseenItems<Item extends { url: string }>(
  candidateItems: Item[],
  seenUrls: SeenUrlRegistry,
  now: Date,
): { unseenItems: Item[]; updatedSeenUrls: SeenUrlRegistry } {
  const updatedSeenUrls: SeenUrlRegistry = { ...seenUrls };
  const unseenItems: Item[] = [];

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
