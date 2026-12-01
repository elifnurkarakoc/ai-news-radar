import { simonWillisonBlogMaximumAgeDays } from "../config";
import { convertFeedEntriesToNewsItems, fetchFeedEntries } from "../feed";
import { keepItemsPublishedWithinDays } from "../pipeline/publicationAge";
import type { NewsSource } from "../types";

const sourceName = "Simon Willison's Weblog";
const simonWillisonEverythingFeedUrl = "https://simonwillison.net/atom/everything/";

export const simonWillisonBlogSource: NewsSource = {
  name: sourceName,
  async fetchItems() {
    const items = convertFeedEntriesToNewsItems(await fetchFeedEntries(simonWillisonEverythingFeedUrl), sourceName);
    return keepItemsPublishedWithinDays(items, simonWillisonBlogMaximumAgeDays, new Date());
  },
};
