import type { DailyNews, DaySummary, DaysIndex, NewsItem, SourceStatus, TopicOption } from "./types";

const newsDatePattern = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

export function isNewsDate(value: unknown): value is string {
  return typeof value === "string" && newsDatePattern.test(value);
}

export function parseNewsItem(value: unknown): NewsItem | undefined {
  if (
    !isRecord(value) ||
    !isNonEmptyString(value.title) ||
    !isNonEmptyString(value.url) ||
    !isNonEmptyString(value.sourceName) ||
    !isNonEmptyString(value.discoveredAt) ||
    Number.isNaN(Date.parse(value.discoveredAt))
  ) {
    return undefined;
  }
  return {
    title: value.title,
    url: value.url,
    sourceName: value.sourceName,
    discoveredAt: value.discoveredAt,
    topics: Array.isArray(value.topics) ? value.topics.filter(isNonEmptyString) : [],
    publishedAt: isNonEmptyString(value.publishedAt) ? value.publishedAt : value.discoveredAt,
    score: typeof value.score === "number" ? value.score : undefined,
    scoreUnit: value.scoreUnit === "reactions" ? "reactions" : "points",
    discussionUrl: isNonEmptyString(value.discussionUrl) ? value.discussionUrl : undefined,
  };
}

export function parseDaysIndex(value: unknown): DaysIndex {
  if (!isRecord(value) || !Array.isArray(value.days)) {
    throw new Error("The day index has an unexpected shape.");
  }
  const days = value.days.flatMap((day): DaySummary[] =>
    isRecord(day) && isNewsDate(day.date) && typeof day.itemCount === "number"
      ? [{ date: day.date, itemCount: day.itemCount }]
      : [],
  );
  const sourceStatuses = Array.isArray(value.sourceStatuses)
    ? value.sourceStatuses.flatMap((sourceStatus): SourceStatus[] =>
        isRecord(sourceStatus) && isNonEmptyString(sourceStatus.sourceName) && typeof sourceStatus.online === "boolean"
          ? [{ sourceName: sourceStatus.sourceName, online: sourceStatus.online }]
          : [],
      )
    : [];
  const topics = Array.isArray(value.topics)
    ? value.topics.flatMap((topic): TopicOption[] =>
        isRecord(topic) && isNonEmptyString(topic.id) && isNonEmptyString(topic.label) ? [{ id: topic.id, label: topic.label }] : [],
      )
    : [];
  return { generatedAt: isNonEmptyString(value.generatedAt) ? value.generatedAt : "", topics, sourceStatuses, days };
}

export function parseDailyNews(value: unknown, expectedDate: string): DailyNews {
  if (!isRecord(value) || !Array.isArray(value.items)) {
    throw new Error(`The news file for ${expectedDate} has an unexpected shape.`);
  }
  return { date: expectedDate, items: value.items.flatMap((item) => parseNewsItem(item) ?? []) };
}

async function fetchJson(relativeUrl: string): Promise<unknown> {
  const response = await fetch(relativeUrl, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Could not load ${relativeUrl} (HTTP ${response.status}).`);
  }
  return response.json();
}

export async function fetchDaysIndex(): Promise<DaysIndex> {
  return parseDaysIndex(await fetchJson("data/index.json"));
}

export async function fetchDailyNews(date: string): Promise<DailyNews> {
  if (!isNewsDate(date)) {
    throw new Error(`Invalid news date: ${date}`);
  }
  return parseDailyNews(await fetchJson(`data/days/${date}.json`), date);
}
