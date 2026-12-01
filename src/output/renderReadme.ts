import { siteUrl } from "../config";
import type { LatestSnapshot, SourceOutcome } from "../types";
import { formatUtcTimestamp, groupItemsBySourceInOrder, renderItemLine } from "./markdownFormatting";

function renderSourceOutcomeRow(sourceOutcome: SourceOutcome): string {
  const status = sourceOutcome.succeeded
    ? `✅ ${sourceOutcome.itemCount} öğe`
    : `⚠️ Alınamadı: ${sourceOutcome.errorMessage.replace(/\|/g, "\\|")}`;
  return `| ${sourceOutcome.sourceName} | ${status} |`;
}

export function renderReadme(snapshot: LatestSnapshot, sourceNamesInOrder: string[]): string {
  const sourceGroups = groupItemsBySourceInOrder(snapshot.items, sourceNamesInOrder);
  const sections = sourceGroups.map((group) =>
    [`## ${group.sourceName} (${group.items.length})`, "", ...group.items.map(renderItemLine)].join("\n"),
  );

  return [
    "# AI News Radar",
    "",
    `🌐 **Site:** [${siteUrl}](${siteUrl})`,
    "",
    "Hacker News, Lobsters, arXiv, Hugging Face ve Simon Willison'ın blogundan yapay zekâ haberlerini toplayan, GitHub Actions ile 6 saatte bir güncellenen otomatik bülten.",
    "",
    `**Son güncelleme:** ${formatUtcTimestamp(new Date(snapshot.generatedAt))} · **Son ${snapshot.windowHours} saatte:** ${snapshot.items.length} haber`,
    "",
    ...sections.flatMap((section) => [section, ""]),
    "## Son çalışmada kaynak durumu",
    "",
    "| Kaynak | Durum |",
    "| --- | --- |",
    ...snapshot.sourceOutcomes.map(renderSourceOutcomeRow),
    "",
    "---",
    "",
    "📚 [Tüm arşiv](archive/README.md)",
    "",
  ].join("\n");
}
