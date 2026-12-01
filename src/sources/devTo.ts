import {
  devToMaximumItemsPerRun,
  devToMinimumReactions,
  devToRequestDelayMilliseconds,
  devToTags,
  sourceMaximumAgeDays,
} from "../config";
import { fetchJson } from "../http";
import { normalizeUrl } from "../pipeline/normalizeUrl";
import { keepItemsPublishedWithinDays } from "../pipeline/publicationAge";
import type { NewsSource, SourceNewsItem } from "../types";

const sourceName = "DEV Community";

export interface DevToArticle {
  title: string;
  url: string;
  published_at: string;
  public_reactions_count: number;
}

export function buildDevToArticlesUrl(tag: string): string {
  const searchParameters = new URLSearchParams({ tag, top: String(sourceMaximumAgeDays), per_page: "100" });
  return `https://dev.to/api/articles?${searchParameters}`;
}

function convertArticleToNewsItem(article: DevToArticle): SourceNewsItem {
  return {
    title: article.title.replace(/\s+/g, " ").trim(),
    url: article.url,
    sourceName,
    publishedAt: article.published_at,
    score: article.public_reactions_count,
    scoreUnit: "reactions",
  };
}

export function selectDevToItems(
  articlesPerTag: DevToArticle[][],
  minimumReactions: number,
  maximumItems: number,
  maximumAgeDays: number,
  now: Date,
): SourceNewsItem[] {
  const includedUrls = new Set<string>();
  const popularItems: SourceNewsItem[] = [];
  for (const article of articlesPerTag.flat()) {
    const normalizedUrl = normalizeUrl(article.url);
    if (!article.title || article.public_reactions_count < minimumReactions || includedUrls.has(normalizedUrl)) {
      continue;
    }
    includedUrls.add(normalizedUrl);
    popularItems.push(convertArticleToNewsItem(article));
  }
  return keepItemsPublishedWithinDays(popularItems, maximumAgeDays, now)
    .sort((first, second) => (second.score ?? 0) - (first.score ?? 0))
    .slice(0, maximumItems);
}

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export const devToSource: NewsSource = {
  name: sourceName,
  async fetchItems() {
    const articlesPerTag: DevToArticle[][] = [];
    for (const [tagIndex, tag] of devToTags.entries()) {
      if (tagIndex > 0) {
        await wait(devToRequestDelayMilliseconds);
      }
      articlesPerTag.push(await fetchJson<DevToArticle[]>(buildDevToArticlesUrl(tag)));
    }
    return selectDevToItems(articlesPerTag, devToMinimumReactions, devToMaximumItemsPerRun, sourceMaximumAgeDays, new Date());
  },
};
