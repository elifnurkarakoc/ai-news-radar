import type { NewsItem, NewsSource, SourceOutcome } from "../types";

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
      collectedItems.push(...settledResult.value);
      sourceOutcomes.push({ sourceName, succeeded: true, itemCount: settledResult.value.length });
    } else {
      sourceOutcomes.push({ sourceName, succeeded: false, errorMessage: describeError(settledResult.reason) });
    }
  });

  return { collectedItems, sourceOutcomes };
}
