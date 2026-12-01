import type { NewsItem, NewsSource, SourceOutcome } from "../types";
import { assignTopicsToItems } from "./assignTopics";

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export async function collectFromSources(
  sources: NewsSource[],
): Promise<{ collectedItems: NewsItem[]; sourceOutcomes: SourceOutcome[] }> {
  const settledResults = await Promise.allSettled(sources.map((source) => source.fetchItems()));
  const collectedItems: NewsItem[] = [];
  const sourceOutcomes: SourceOutcome[] = [];

  settledResults.forEach((settledResult, sourceIndex) => {
    const sourceName = sources[sourceIndex]!.name;
    if (settledResult.status === "fulfilled") {
      const topicItems = assignTopicsToItems(settledResult.value);
      collectedItems.push(...topicItems);
      sourceOutcomes.push({ sourceName, succeeded: true, itemCount: topicItems.length });
    } else {
      sourceOutcomes.push({ sourceName, succeeded: false, errorMessage: describeError(settledResult.reason) });
    }
  });

  return { collectedItems, sourceOutcomes };
}
