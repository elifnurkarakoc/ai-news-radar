import type { DiscoveredNewsItem } from "../types";
import { normalizeUrl } from "./normalizeUrl";

const millisecondsPerHour = 60 * 60 * 1000;

export function mergeItemsWithinWindow(
  previousItems: DiscoveredNewsItem[],
  newlyDiscoveredItems: DiscoveredNewsItem[],
  now: Date,
  windowHours: number,
): DiscoveredNewsItem[] {
  const windowStartTimestamp = now.getTime() - windowHours * millisecondsPerHour;
  const includedUrls = new Set<string>();
  return [...newlyDiscoveredItems, ...previousItems].filter((item) => {
    const normalizedUrl = normalizeUrl(item.url);
    if (includedUrls.has(normalizedUrl) || Date.parse(item.discoveredAt) < windowStartTimestamp) {
      return false;
    }
    includedUrls.add(normalizedUrl);
    return true;
  });
}
