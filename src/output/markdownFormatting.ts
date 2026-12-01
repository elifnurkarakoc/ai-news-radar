import type { NewsItem } from "../types";

export function escapeMarkdownLinkText(text: string): string {
  return text.replace(/\s+/g, " ").replace(/([\\[\]])/g, "\\$1");
}

export function formatUtcTimestamp(date: Date): string {
  return `${date.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

export function formatUtcClockTime(date: Date): string {
  return `${date.toISOString().slice(11, 16)} UTC`;
}

export function formatUtcDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function renderItemLine(item: NewsItem): string {
  const details: string[] = [];
  if (item.score !== undefined) {
    details.push(`${item.score} puan`);
  }
  if (item.discussionUrl && item.discussionUrl !== item.url) {
    details.push(`[tartışma](${item.discussionUrl})`);
  }
  const link = `- [${escapeMarkdownLinkText(item.title)}](${item.url})`;
  return details.length > 0 ? `${link} · ${details.join(" · ")}` : link;
}

export function groupItemsBySourceInOrder<Item extends NewsItem>(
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
