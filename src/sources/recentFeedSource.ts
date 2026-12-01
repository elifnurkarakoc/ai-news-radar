import { sourceMaximumAgeDays } from "../config";
import { convertFeedEntriesToNewsItems, fetchFeedEntries } from "../feed";
import { keepItemsPublishedWithinDays } from "../pipeline/publicationAge";
import type { NewsSource } from "../types";

export function createRecentFeedSource(name: string, feedUrl: string): NewsSource {
  return {
    name,
    async fetchItems() {
      const items = convertFeedEntriesToNewsItems(await fetchFeedEntries(feedUrl), name);
      return keepItemsPublishedWithinDays(items, sourceMaximumAgeDays, new Date());
    },
  };
}
