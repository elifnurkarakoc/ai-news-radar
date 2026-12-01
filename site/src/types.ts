export interface NewsItem {
  title: string;
  url: string;
  sourceName: string;
  publishedAt: string;
  discoveredAt: string;
  score?: number;
  discussionUrl?: string;
}

export interface DaySummary {
  date: string;
  itemCount: number;
}

export interface SourceStatus {
  sourceName: string;
  online: boolean;
}

export interface DaysIndex {
  generatedAt: string;
  sourceStatuses: SourceStatus[];
  days: DaySummary[];
}

export interface DailyNews {
  date: string;
  items: NewsItem[];
}

export type NewsView = "last24Hours" | "lastWeek" | "all";

export interface NewsFilterCriteria {
  searchQuery: string;
  selectedSourceNames: ReadonlySet<string>;
  view: NewsView;
  referenceTime: Date;
}

export interface NewsDayGroup {
  date: string;
  items: NewsItem[];
}
