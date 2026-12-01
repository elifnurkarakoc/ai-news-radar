import { lobstersMaximumAgeDays } from "../config";
import { fetchJson } from "../http";
import { filterByAiKeywords } from "../pipeline/filterByKeywords";
import { keepItemsPublishedWithinDays } from "../pipeline/publicationAge";
import type { NewsItem, NewsSource } from "../types";

const sourceName = "Lobsters";
const lobstersAiTagUrl = "https://lobste.rs/t/ai.json";

interface LobstersStory {
  title: string;
  url: string;
  score: number;
  created_at: string;
  comments_url: string;
}

function convertStoryToNewsItem(story: LobstersStory): NewsItem {
  return {
    title: story.title.trim(),
    url: story.url || story.comments_url,
    sourceName,
    publishedAt: story.created_at,
    score: story.score,
    discussionUrl: story.comments_url,
  };
}

export const lobstersSource: NewsSource = {
  name: sourceName,
  async fetchItems() {
    const stories = await fetchJson<LobstersStory[]>(lobstersAiTagUrl);
    const recentItems = keepItemsPublishedWithinDays(stories.map(convertStoryToNewsItem), lobstersMaximumAgeDays, new Date());
    return filterByAiKeywords(recentItems);
  },
};
