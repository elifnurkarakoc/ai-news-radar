import { topicDefinitions, topicIds } from "../config";
import type { NewsItem, SourceNewsItem, Topic } from "../types";
import { findTopicsMentionedIn } from "./topicKeywords";

export function findDedicatedTopics(sourceName: string): Topic[] {
  return topicIds.filter((topic) =>
    (topicDefinitions[topic].dedicatedSourceNames as readonly string[]).includes(sourceName),
  );
}

export function assignTopics(item: SourceNewsItem): NewsItem | undefined {
  const matchedTopics = new Set([...findDedicatedTopics(item.sourceName), ...findTopicsMentionedIn(item.title)]);
  if (matchedTopics.size === 0) {
    return undefined;
  }
  return { ...item, topics: topicIds.filter((topic) => matchedTopics.has(topic)) };
}

export function assignTopicsToItems(items: SourceNewsItem[]): NewsItem[] {
  return items.flatMap((item) => assignTopics(item) ?? []);
}
