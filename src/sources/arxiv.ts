import { arxivCategories, arxivMaximumItems } from "../config";
import { convertFeedEntriesToNewsItems, fetchFeedEntries } from "../feed";
import { normalizeUrl } from "../pipeline/normalizeUrl";
import type { NewsSource, SourceNewsItem } from "../types";

const sourceName = "arXiv";

export function interleaveLists<Element>(lists: Element[][]): Element[] {
  const longestListLength = Math.max(0, ...lists.map((list) => list.length));
  const interleaved: Element[] = [];
  for (let position = 0; position < longestListLength; position++) {
    for (const list of lists) {
      if (position < list.length) {
        interleaved.push(list[position]!);
      }
    }
  }
  return interleaved;
}

export function selectArxivItems(itemsPerCategory: SourceNewsItem[][], maximumItems: number): SourceNewsItem[] {
  const includedUrls = new Set<string>();
  const selectedItems: SourceNewsItem[] = [];
  for (const item of interleaveLists(itemsPerCategory)) {
    const normalizedUrl = normalizeUrl(item.url);
    if (includedUrls.has(normalizedUrl)) {
      continue;
    }
    includedUrls.add(normalizedUrl);
    selectedItems.push({ title: item.title, url: item.url, sourceName, publishedAt: item.publishedAt });
    if (selectedItems.length === maximumItems) {
      break;
    }
  }
  return selectedItems;
}

export const arxivSource: NewsSource = {
  name: sourceName,
  async fetchItems() {
    const itemsPerCategory = await Promise.all(
      arxivCategories.map(async (category) =>
        convertFeedEntriesToNewsItems(await fetchFeedEntries(`https://rss.arxiv.org/rss/${category}`), sourceName),
      ),
    );
    return selectArxivItems(itemsPerCategory, arxivMaximumItems);
  },
};
