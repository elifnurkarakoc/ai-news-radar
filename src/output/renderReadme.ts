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

const featuresSection = [
  "<details>",
  "<summary><strong>Features</strong></summary>",
  "",
  "- **Nine sources, two topics:** AI and frontend news, sorted into topics by keyword rules. A story can belong to both.",
  "- **Noise filters:** Hacker News stories need at least 50 points and DEV Community posts at least 15 reactions.",
  "- **No repeats:** links are normalized (tracking parameters, `www.` and trailing slashes removed) and remembered for 30 days.",
  "- **Fully automated:** GitHub Actions collects the news every 6 hours, commits it and redeploys the site.",
  "- **Daily archive:** every run is saved as Markdown in `archive/` and as JSON in `data/`.",
  "- **Website:** search (press `/`), last 24 hours, 7 days or everything, topic and source filters, light and dark themes.",
  "- **Shareable topic links:** the selected topic is kept in the URL, for example `?topic=frontend`.",
  "- **No API keys:** it uses only public feeds and APIs.",
  "",
  "</details>",
].join("\n");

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
    `    <img alt="${siteDisplayName} website: searchable news feed with topic, time range and source filters" src="docs/screenshot-light.png" width="600">`,
    "  </picture>",
    "</a>",
    "",
    featuresSection,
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
