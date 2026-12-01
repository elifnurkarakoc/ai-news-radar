import { huggingFaceBlogMaximumAgeDays } from "../config";
import { convertFeedEntriesToNewsItems, fetchFeedEntries } from "../feed";
import { keepItemsPublishedWithinDays } from "../pipeline/publicationAge";
import type { NewsSource } from "../types";

const sourceName = "Hugging Face Blog";
const huggingFaceBlogFeedUrl = "https://huggingface.co/blog/feed.xml";

export const huggingFaceBlogSource: NewsSource = {
  name: sourceName,
  async fetchItems() {
    const items = convertFeedEntriesToNewsItems(await fetchFeedEntries(huggingFaceBlogFeedUrl), sourceName);
    return keepItemsPublishedWithinDays(items, huggingFaceBlogMaximumAgeDays, new Date());
  },
};
