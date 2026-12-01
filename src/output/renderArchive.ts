import { siteDisplayName } from "../config";
import type { ArchiveDaySummary, NewsItem } from "../types";
import {
  formatLongDate,
  formatMonthHeading,
  formatUtcClockTime,
  groupItemsBySourceInOrder,
  renderItemLineWithTopics,
} from "./markdownFormatting";

export function renderDailyArchiveHeader(date: string): string {
  return `# ${siteDisplayName} · ${formatLongDate(date)}\n\n[← Archive](README.md)\n`;
}

export function renderDailyArchiveRunSection(items: NewsItem[], sourceNamesInOrder: string[], runTime: Date): string {
  const sourceGroups = groupItemsBySourceInOrder(items, sourceNamesInOrder);
  const groupSections = sourceGroups.map((group) =>
    [`### ${group.sourceName}`, "", ...group.items.map(renderItemLineWithTopics)].join("\n"),
  );
  return [`\n## ${formatUtcClockTime(runTime)}`, "", groupSections.join("\n\n"), ""].join("\n");
}

export function renderArchiveIndex(daySummaries: ArchiveDaySummary[]): string {
  const newestFirst = [...daySummaries].sort((first, second) => second.date.localeCompare(first.date));
  const lines = ["# Archive", "", "[← Home](../README.md)"];
  let currentMonthKey = "";

  for (const daySummary of newestFirst) {
    const monthKey = daySummary.date.slice(0, 7);
    if (monthKey !== currentMonthKey) {
      lines.push("", `## ${formatMonthHeading(daySummary.date)}`, "");
      currentMonthKey = monthKey;
    }
    const itemLabel = daySummary.itemCount === 1 ? "item" : "items";
    lines.push(`- [${formatLongDate(daySummary.date)}](${daySummary.date}.md) · ${daySummary.itemCount} ${itemLabel}`);
  }

  return `${lines.join("\n")}\n`;
}
