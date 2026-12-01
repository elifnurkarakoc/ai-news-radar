import { hackerNewsLookbackHours, hackerNewsMinimumPoints } from "../config";
import { fetchJson } from "../http";
import { filterByAiKeywords } from "../pipeline/filterByKeywords";
import type { NewsItem, NewsSource } from "../types";

const sourceName = "Hacker News";

interface AlgoliaStoryHit {
  objectID: string;
  title: string | null;
  url: string | null;
  points: number | null;
  created_at: string;
}

interface AlgoliaSearchResponse {
  hits: AlgoliaStoryHit[];
}

export function buildHackerNewsSearchUrl(now: Date): string {
  const lookbackStartInSeconds = Math.floor(now.getTime() / 1000) - hackerNewsLookbackHours * 60 * 60;
  const searchParameters = new URLSearchParams({
    tags: "story",
    numericFilters: `created_at_i>${lookbackStartInSeconds},points>=${hackerNewsMinimumPoints}`,
    hitsPerPage: "200",
  });
  return `https://hn.algolia.com/api/v1/search?${searchParameters}`;
}

function convertHitToNewsItem(hit: AlgoliaStoryHit): NewsItem | undefined {
  if (!hit.title) {
    return undefined;
  }
  const discussionUrl = `https://news.ycombinator.com/item?id=${hit.objectID}`;
  return {
    title: hit.title.trim(),
    url: hit.url || discussionUrl,
    sourceName,
    publishedAt: hit.created_at,
    score: hit.points ?? 0,
    discussionUrl,
  };
}

export const hackerNewsSource: NewsSource = {
  name: sourceName,
  async fetchItems() {
    const searchResponse = await fetchJson<AlgoliaSearchResponse>(buildHackerNewsSearchUrl(new Date()));
    const items = searchResponse.hits.flatMap((hit) => convertHitToNewsItem(hit) ?? []);
    return filterByAiKeywords(items).sort((first, second) => (second.score ?? 0) - (first.score ?? 0));
  },
};
