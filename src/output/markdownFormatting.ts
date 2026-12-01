import { topicDefinitions } from "../config";
import type { NewsItem, ScoreUnit, SourceNewsItem, Topic } from "../types";

export function escapeMarkdownLinkText(text: string): string {
  return text.replace(/\s+/g, " ").replace(/([\\[\]])/g, "\\$1");
}

const englishTimestampFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});
const englishClockTimeFormatter = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
const englishLongDateFormatter = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const englishMonthFormatter = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

function parseIsoDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00Z`);
}

export function formatUtcTimestamp(date: Date): string {
  return `${englishTimestampFormatter.format(date)} UTC`;
}

export function formatUtcClockTime(date: Date): string {
  return `${englishClockTimeFormatter.format(date)} UTC`;
}

export function formatLongDate(isoDate: string): string {
  return englishLongDateFormatter.format(parseIsoDate(isoDate));
}

export function formatMonthHeading(isoDate: string): string {
  return englishMonthFormatter.format(parseIsoDate(isoDate));
}

export function formatUtcDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function renderTopicBadges(topics: Topic[]): string {
  return topics.map((topic) => `\`${topicDefinitions[topic].label}\``).join(" ");
}

const scoreUnitNames: Record<ScoreUnit, { singular: string; plural: string }> = {
  points: { singular: "point", plural: "points" },
  reactions: { singular: "reaction", plural: "reactions" },
};

export function describeScore(score: number, scoreUnit: ScoreUnit = "points"): string {
  const unitNames = scoreUnitNames[scoreUnit];
  return `${score} ${score === 1 ? unitNames.singular : unitNames.plural}`;
}

export function renderItemLine(item: SourceNewsItem): string {
  const details: string[] = [];
  if (item.score !== undefined) {
    details.push(describeScore(item.score, item.scoreUnit));
  }
  if (item.discussionUrl && item.discussionUrl !== item.url) {
    details.push(`[discussion](${item.discussionUrl})`);
  }
  const link = `- [${escapeMarkdownLinkText(item.title)}](${item.url})`;
  return details.length > 0 ? `${link} · ${details.join(" · ")}` : link;
}

export function renderItemLineWithTopics(item: NewsItem): string {
  return `${renderItemLine(item)} · ${renderTopicBadges(item.topics)}`;
}

export function groupItemsBySourceInOrder<Item extends SourceNewsItem>(
  items: Item[],
  sourceNamesInOrder: string[],
): Array<{ sourceName: string; items: Item[] }> {
  const knownSourceNames = new Set(sourceNamesInOrder);
  const unknownSourceNames = [...new Set(items.map((item) => item.sourceName))].filter(
    (sourceName) => !knownSourceNames.has(sourceName),
  );
  return [...sourceNamesInOrder, ...unknownSourceNames]
    .map((sourceName) => ({ sourceName, items: items.filter((item) => item.sourceName === sourceName) }))
    .filter((group) => group.items.length > 0);
}

export function countItemLines(markdown: string): number {
  return markdown.split("\n").filter((line) => line.startsWith("- [")).length;
}
