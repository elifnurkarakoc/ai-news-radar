import { allTopicsSelection } from "./newsFilters";
import type { TopicOption } from "./types";

export const topicQueryParameterName = "topic";

export function readRequestedTopic(search: string): string | undefined {
  return new URLSearchParams(search).get(topicQueryParameterName) ?? undefined;
}

export function resolveSelectedTopic(requestedTopic: string | undefined, topics: readonly TopicOption[]): string {
  const selectableTopics = new Set([...topics.map((topic) => topic.id), allTopicsSelection]);
  return requestedTopic !== undefined && selectableTopics.has(requestedTopic) ? requestedTopic : allTopicsSelection;
}

export function buildSearchWithTopic(search: string, selectedTopic: string): string {
  const searchParameters = new URLSearchParams(search);
  searchParameters.set(topicQueryParameterName, selectedTopic);
  return `?${searchParameters}`;
}
