import { siteDisplayName, siteUrl, topicDefinitions, topicIds } from "../config";
import type { DiscoveredNewsItem, LatestSnapshot, SourceOutcome, Topic } from "../types";
import { formatUtcTimestamp, groupItemsBySourceInOrder, renderItemLine } from "./markdownFormatting";

function renderSourceOutcomeRow(sourceOutcome: SourceOutcome): string {
  const status = sourceOutcome.succeeded
    ? `✅ ${sourceOutcome.itemCount} ${sourceOutcome.itemCount === 1 ? "item" : "items"}`
    : `⚠️ Failed: ${sourceOutcome.errorMessage.replace(/\|/g, "\\|")}`;
  return `| ${sourceOutcome.sourceName} | ${status} |`;
}

function renderTopicSection(topic: Topic, topicItems: DiscoveredNewsItem[], sourceNamesInOrder: string[]): string {
  const sourceSections = groupItemsBySourceInOrder(topicItems, sourceNamesInOrder).map((group) =>
    [`### ${group.sourceName} (${group.items.length})`, "", ...group.items.map(renderItemLine)].join("\n"),
  );
  return [`## ${topicDefinitions[topic].label} (${topicItems.length})`, "", sourceSections.join("\n\n")].join("\n");
}

const setupSection = [
  "## Setup",
  "",
  "Requires [Node.js](https://nodejs.org/) 24 or later. No API keys are needed.",
  "",
  "### Collect the news",
  "",
  "```sh",
  "git clone https://github.com/elifnurkarakoc/ai-news-radar.git",
  "cd ai-news-radar",
  "npm install",
  "npm start          # fetches all sources and rewrites README.md, archive/ and data/",
  "```",
  "",
  "Run the checks with `npm test` and `npm run typecheck`.",
  "",
  "### Run the site locally",
  "",
  "```sh",
  "cd site",
  "npm install",
  "npm run dev        # copies data/ into the site and starts the Vite dev server",
  "```",
  "",
  "`npm run build` writes a production build to `site/dist/`.",
  "",
  "### Run it on your own fork",
  "",
  "1. Fork the repository.",
  "2. In **Settings → Pages**, set **Source** to **GitHub Actions**.",
  "3. In **Settings → Actions → General**, give workflows **Read and write permissions**.",
  "4. Set `siteUrl` in `src/config.ts` to your Pages URL.",
  "5. Run the **Update news** workflow from the **Actions** tab, or wait for its schedule (every 6 hours).",
].join("\n");

export function renderReadme(snapshot: LatestSnapshot, sourceNamesInOrder: string[]): string {
  const sections = topicIds
    .map((topic) => ({ topic, topicItems: snapshot.items.filter((item) => item.topics.includes(topic)) }))
    .filter(({ topicItems }) => topicItems.length > 0)
    .map(({ topic, topicItems }) => renderTopicSection(topic, topicItems, sourceNamesInOrder));

  return [
    `# ${siteDisplayName}`,
    "",
    `🌐 **Site:** [${siteUrl}](${siteUrl})`,
    "",
    "An automated digest of AI and frontend news from Hacker News, Lobsters, arXiv, the Hugging Face blog, Simon Willison's Weblog, the React blog, Smashing Magazine, Frontend Focus and DEV Community, updated every 6 hours by GitHub Actions.",
    "",
    `<a href="${siteUrl}">`,
    "  <picture>",
    '    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">',
    `    <img alt="${siteDisplayName} website: searchable news feed with topic, time range and source filters" src="docs/screenshot-light.png">`,
    "  </picture>",
    "</a>",
    "",
    `**Last updated:** ${formatUtcTimestamp(new Date(snapshot.generatedAt))} · **Last ${snapshot.windowHours} hours:** ${snapshot.items.length} ${snapshot.items.length === 1 ? "item" : "items"}`,
    "",
    ...sections.flatMap((section) => [section, ""]),
    "## Source status in the last run",
    "",
    "| Source | Status |",
    "| --- | --- |",
    ...snapshot.sourceOutcomes.map(renderSourceOutcomeRow),
    "",
    setupSection,
    "",
    "---",
    "",
    "📚 [Full archive](archive/README.md)",
    "",
  ].join("\n");
}
