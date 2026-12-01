export interface NewsItem {
  title: string;
  url: string;
  sourceName: string;
  publishedAt: string;
  score?: number;
  discussionUrl?: string;
}

export interface DiscoveredNewsItem extends NewsItem {
  discoveredAt: string;
}

export interface NewsSource {
  name: string;
  fetchItems: () => Promise<NewsItem[]>;
}

export type SourceOutcome =
  | { sourceName: string; succeeded: true; itemCount: number }
  | { sourceName: string; succeeded: false; errorMessage: string };

export type SeenUrlRegistry = Record<string, string>;

export interface LatestSnapshot {
  generatedAt: string;
  windowHours: number;
  sourceOutcomes: SourceOutcome[];
  items: DiscoveredNewsItem[];
}

export interface ArchiveDaySummary {
  date: string;
  itemCount: number;
}

export interface DailyNewsFile {
  date: string;
  items: DiscoveredNewsItem[];
}

export interface SourceStatus {
  sourceName: string;
  online: boolean;
}

export interface DaysIndexFile {
  generatedAt: string;
  sourceStatuses: SourceStatus[];
  days: ArchiveDaySummary[];
}
