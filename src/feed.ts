import Parser from "rss-parser";
import { fetchText } from "./http";
import type { NewsItem } from "./types";

const feedParser = new Parser();

export type FeedEntry = Parser.Item;

export async function fetchFeedEntries(feedUrl: string): Promise<FeedEntry[]> {
  const feedXml = await fetchText(feedUrl);
  const parsedFeed = await feedParser.parseString(feedXml);
  return parsedFeed.items;
}

export function convertFeedEntryToNewsItem(feedEntry: FeedEntry, sourceName: string): NewsItem | undefined {
  const title = feedEntry.title?.replace(/\s+/g, " ").trim();
  const url = feedEntry.link?.trim();
  if (!title || !url) {
    return undefined;
  }
  return {
    title,
    url,
    sourceName,
    publishedAt: feedEntry.isoDate ?? new Date().toISOString(),
  };
}

export function convertFeedEntriesToNewsItems(feedEntries: FeedEntry[], sourceName: string): NewsItem[] {
  return feedEntries.flatMap((feedEntry) => convertFeedEntryToNewsItem(feedEntry, sourceName) ?? []);
}
