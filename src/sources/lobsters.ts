import { lobstersTags, sourceMaximumAgeDays } from "../config";
import { fetchJson } from "../http";
import { keepItemsPublishedWithinDays } from "../pipeline/publicationAge";
import type { NewsSource, SourceNewsItem } from "../types";

const sourceName = "Lobsters";

export interface LobstersStory {
  short_id: string;
  title: string;
  url: string;
  score: number;
  created_at: string;
  comments_url: string;
}

function convertStoryToNewsItem(story: LobstersStory): SourceNewsItem {
  return {
    title: story.title.trim(),
    url: story.url || story.comments_url,
    sourceName,
    publishedAt: story.created_at,
    score: story.score,
    discussionUrl: story.comments_url,
  };
}

export function mergeStoriesAcrossTags(storiesPerTag: LobstersStory[][]): LobstersStory[] {
  const includedStoryIds = new Set<string>();
  return storiesPerTag.flat().filter((story) => {
    if (includedStoryIds.has(story.short_id)) {
      return false;
    }
    includedStoryIds.add(story.short_id);
    return true;
  });
}

export const lobstersSource: NewsSource = {
  name: sourceName,
  async fetchItems() {
    const storiesPerTag = await Promise.all(
      lobstersTags.map((tag) => fetchJson<LobstersStory[]>(`https://lobste.rs/t/${tag}.json`)),
    );
    const items = mergeStoriesAcrossTags(storiesPerTag).map(convertStoryToNewsItem);
    return keepItemsPublishedWithinDays(items, sourceMaximumAgeDays, new Date());
  },
};
