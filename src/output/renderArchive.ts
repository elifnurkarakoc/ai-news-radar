import type { ArchiveDaySummary, NewsItem } from "../types";
import { formatUtcClockTime, groupItemsBySourceInOrder, renderItemLine } from "./markdownFormatting";

export function renderDailyArchiveHeader(date: string): string {
  return `# AI Haberleri · ${date}\n\n[← Arşiv](README.md)\n`;
}

export function renderDailyArchiveRunSection(items: NewsItem[], sourceNamesInOrder: string[], runTime: Date): string {
  const sourceGroups = groupItemsBySourceInOrder(items, sourceNamesInOrder);
  const groupSections = sourceGroups.map((group) =>
    [`### ${group.sourceName}`, "", ...group.items.map(renderItemLine)].join("\n"),
  );
  return [`\n## ${formatUtcClockTime(runTime)}`, "", groupSections.join("\n\n"), ""].join("\n");
}

const turkishMonthFormatter = new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric", timeZone: "UTC" });

function formatMonthHeading(date: string): string {
  return turkishMonthFormatter.format(new Date(`${date}T00:00:00Z`));
}

export function renderArchiveIndex(daySummaries: ArchiveDaySummary[]): string {
  const newestFirst = [...daySummaries].sort((first, second) => second.date.localeCompare(first.date));
  const lines = ["# Arşiv", "", "[← Ana sayfa](../README.md)"];
  let currentMonthKey = "";

  for (const daySummary of newestFirst) {
    const monthKey = daySummary.date.slice(0, 7);
    if (monthKey !== currentMonthKey) {
      lines.push("", `## ${formatMonthHeading(daySummary.date)}`, "");
      currentMonthKey = monthKey;
    }
    lines.push(`- [${daySummary.date}](${daySummary.date}.md) · ${daySummary.itemCount} haber`);
  }

  return `${lines.join("\n")}\n`;
}
