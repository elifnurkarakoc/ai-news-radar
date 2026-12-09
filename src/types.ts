import type { topicDefinitions } from "./config";

export type Topic = keyof typeof topicDefinitions;

export interface KeywordRule {
  terms: readonly string[];
  caseSensitive: boolean;
  allowPlural: boolean;
}

export interface TopicDefinition {
  label: string;
  keywordRules: readonly KeywordRule[];
  dedicatedSourceNames: readonly string[];
}

export type ScoreUnit = "points" | "reactions";

export interface SourceNewsItem {
  title: string;
  url: string;
  sourceName: string;
  publishedAt: string;
  score?: number;
  scoreUnit?: ScoreUnit;
  discussionUrl?: string;
}

export interface NewsItem extends SourceNewsItem {
  topics: Topic[];
}

export interface DiscoveredNewsItem extends NewsItem {
  discoveredAt: string;
}

export interface NewsSource {
  name: string;
  fetchItems: () => Promise<SourceNewsItem[]>;
}

export type SourceOutcome =
  | { sourceName: string; succeeded: true; itemCount: number }
  | { sourceName: string; succeeded: false; errorMessage: string };

export type SeenUrlRegistry = Record<string, string>;

export interface SourceHealth {
  consecutiveFailures: number;
  lastErrorMessage?: string;
}

export type SourceHealthRegistry = Record<string, SourceHealth>;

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

export interface TopicSummary {
  id: Topic;
  label: string;
}

export interface DaysIndexFile {
  generatedAt: string;
  topics: TopicSummary[];
  sourceStatuses: SourceStatus[];
  days: ArchiveDaySummary[];
}
