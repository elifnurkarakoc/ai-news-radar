export interface NewsItem {
  title: string;
  url: string;
  sourceName: string;
  publishedAt: string;
  discoveredAt: string;
  topics: string[];
  score?: number;
  scoreUnit?: ScoreUnit;
  discussionUrl?: string;
}

export type ScoreUnit = "points" | "reactions";

export interface TopicOption {
  id: string;
  label: string;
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
  topics: TopicOption[];
  sourceStatuses: SourceStatus[];
  days: DaySummary[];
}

export interface DailyNews {
  date: string;
  items: NewsItem[];
}

export type NewsView = "last24Hours" | "lastWeek" | "all";

export interface NewsFilterCriteria {
  selectedTopic: string;
  searchQuery: string;
  selectedSourceNames: ReadonlySet<string>;
  view: NewsView;
  referenceTime: Date;
}

export interface NewsDayGroup {
  date: string;
  items: NewsItem[];
}
