import type { DaySummary, NewsDayGroup, NewsFilterCriteria, NewsItem, NewsView } from "./types";

const millisecondsPerHour = 60 * 60 * 1000;
const millisecondsPerDay = 24 * millisecondsPerHour;

export const viewWindowHours: Record<NewsView, number | undefined> = {
  last24Hours: 24,
  lastWeek: 7 * 24,
  all: undefined,
};

export function normalizeForSearch(text: string): string {
  return text.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function splitSearchTerms(searchQuery: string): string[] {
  return normalizeForSearch(searchQuery).split(/\s+/).filter(Boolean);
}

export function matchesSearchQuery(item: NewsItem, searchQuery: string): boolean {
  const searchTerms = splitSearchTerms(searchQuery);
  if (searchTerms.length === 0) {
    return true;
  }
  const searchableText = normalizeForSearch(`${item.title} ${item.sourceName}`);
  return searchTerms.every((searchTerm) => searchableText.includes(searchTerm));
}

export const allTopicsSelection = "all";

export function matchesSelectedTopic(item: NewsItem, selectedTopic: string): boolean {
  return selectedTopic === allTopicsSelection || item.topics.includes(selectedTopic);
}

export function filterItemsByTopic(items: NewsItem[], selectedTopic: string): NewsItem[] {
  return items.filter((item) => matchesSelectedTopic(item, selectedTopic));
}

export function keepAvailableSources(
  selectedSourceNames: ReadonlySet<string>,
  availableSourceNames: readonly string[],
): ReadonlySet<string> {
  return new Set(availableSourceNames.filter((sourceName) => selectedSourceNames.has(sourceName)));
}

export function matchesSelectedSources(item: NewsItem, selectedSourceNames: ReadonlySet<string>): boolean {
  return selectedSourceNames.size === 0 || selectedSourceNames.has(item.sourceName);
}

export function isWithinView(item: NewsItem, view: NewsView, referenceTime: Date): boolean {
  const windowHours = viewWindowHours[view];
  if (windowHours === undefined) {
    return true;
  }
  return Date.parse(item.discoveredAt) >= referenceTime.getTime() - windowHours * millisecondsPerHour;
}

export function filterItemsByView(items: NewsItem[], view: NewsView, referenceTime: Date): NewsItem[] {
  return items.filter((item) => isWithinView(item, view, referenceTime));
}

export function filterNewsItems(items: NewsItem[], criteria: NewsFilterCriteria): NewsItem[] {
  return items.filter(
    (item) =>
      matchesSelectedTopic(item, criteria.selectedTopic) &&
      isWithinView(item, criteria.view, criteria.referenceTime) &&
      matchesSelectedSources(item, criteria.selectedSourceNames) &&
      matchesSearchQuery(item, criteria.searchQuery),
  );
}

export function countItemsBySource(items: NewsItem[]): Map<string, number> {
  const itemCountsBySource = new Map<string, number>();
  for (const item of items) {
    itemCountsBySource.set(item.sourceName, (itemCountsBySource.get(item.sourceName) ?? 0) + 1);
  }
  return itemCountsBySource;
}

export function listSourceNames(items: NewsItem[]): string[] {
  return [...new Set(items.map((item) => item.sourceName))].sort((first, second) => first.localeCompare(second, "en"));
}

function readTimestampOrZero(isoTimestamp: string): number {
  const timestamp = Date.parse(isoTimestamp);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

export function sortNewestPublishedFirst(items: NewsItem[]): NewsItem[] {
  return [...items].sort(
    (first, second) =>
      readTimestampOrZero(second.publishedAt) - readTimestampOrZero(first.publishedAt) ||
      readTimestampOrZero(second.discoveredAt) - readTimestampOrZero(first.discoveredAt),
  );
}

export function groupItemsByDiscoveryDate(items: NewsItem[]): NewsDayGroup[] {
  const itemsByDate = new Map<string, NewsItem[]>();
  for (const item of sortNewestPublishedFirst(items)) {
    const discoveryDate = item.discoveredAt.slice(0, 10);
    itemsByDate.set(discoveryDate, [...(itemsByDate.get(discoveryDate) ?? []), item]);
  }
  return [...itemsByDate.entries()]
    .sort(([firstDate], [secondDate]) => secondDate.localeCompare(firstDate))
    .map(([date, groupedItems]) => ({ date, items: groupedItems }));
}

export function formatUtcDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function selectDatesWithinDays(days: DaySummary[], referenceTime: Date, dayCount: number): string[] {
  const oldestIncludedDate = formatUtcDate(new Date(referenceTime.getTime() - dayCount * millisecondsPerDay));
  return days.map((day) => day.date).filter((date) => date >= oldestIncludedDate);
}

export function selectNextOlderDates(days: DaySummary[], loadedDates: ReadonlySet<string>, batchSize: number): string[] {
  return days
    .map((day) => day.date)
    .filter((date) => !loadedDates.has(date))
    .sort((firstDate, secondDate) => secondDate.localeCompare(firstDate))
    .slice(0, batchSize);
}
