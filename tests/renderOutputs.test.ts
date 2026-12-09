import { describe, expect, it } from "vitest";
import { renderArchiveIndex, renderDailyArchiveHeader, renderDailyArchiveRunSection } from "../src/output/renderArchive";
import { renderReadme } from "../src/output/renderReadme";
import type { DiscoveredNewsItem, LatestSnapshot, Topic } from "../src/types";

function buildItem(title: string, sourceName: string, topics: Topic[]): DiscoveredNewsItem {
  return {
    title,
    url: `https://example.com/${encodeURIComponent(title)}`,
    sourceName,
    publishedAt: "2026-12-01T10:00:00.000Z",
    discoveredAt: "2026-12-01T12:00:00.000Z",
    topics,
  };
}

const sourceNamesInOrder = ["Hacker News", "Smashing Magazine"];

describe("renderReadme", () => {
  it("groups by topic first and source second, listing multi-topic items under each topic", () => {
    const snapshot: LatestSnapshot = {
      generatedAt: "2026-12-01T12:00:00.000Z",
      windowHours: 24,
      sourceOutcomes: [],
      items: [
        buildItem("LLM news", "Hacker News", ["ai"]),
        buildItem("Grid tricks", "Smashing Magazine", ["frontend"]),
        buildItem("LLM in React", "Hacker News", ["ai", "frontend"]),
      ],
    };
    const readme = renderReadme(snapshot, sourceNamesInOrder);
    const headings = readme
      .slice(readme.indexOf("**Last updated:**"), readme.indexOf("## Source status in the last run"))
      .split("\n")
      .filter((line) => /^#{2,3} /.test(line));
    expect(headings).toEqual([
      "## AI (2)",
      "### Hacker News (2)",
      "## Frontend (2)",
      "### Hacker News (1)",
      "### Smashing Magazine (1)",
    ]);
  });
});

describe("renderDailyArchiveRunSection", () => {
  it("shows each item's topics once, grouped by source", () => {
    const section = renderDailyArchiveRunSection(
      [buildItem("LLM in React", "Hacker News", ["ai", "frontend"]), buildItem("Grid tricks", "Smashing Magazine", ["frontend"])],
      sourceNamesInOrder,
      new Date("2026-12-01T12:00:00.000Z"),
    );
    const itemLines = section.split("\n").filter((line) => line.startsWith("- ["));
    expect(itemLines).toEqual([
      "- [LLM in React](https://example.com/LLM%20in%20React) · `AI` `Frontend`",
      "- [Grid tricks](https://example.com/Grid%20tricks) · `Frontend`",
    ]);
  });
});

describe("score labels", () => {
  it("labels DEV Community scores as reactions and other scores as points", () => {
    const section = renderDailyArchiveRunSection(
      [
        { ...buildItem("Pure CSS animals", "DEV Community", ["frontend"]), score: 79, scoreUnit: "reactions" },
        { ...buildItem("One upvote", "Hacker News", ["ai"]), score: 1 },
      ],
      ["Hacker News", "DEV Community"],
      new Date("2026-12-01T12:00:00.000Z"),
    );
    expect(section).toContain("· 79 reactions ·");
    expect(section).toContain("· 1 point ·");
  });
});

describe("English output text", () => {
  it("uses the display name, English labels and en-US dates in the README", () => {
    const readme = renderReadme(
      {
        generatedAt: "2026-12-01T13:08:00.000Z",
        windowHours: 24,
        sourceOutcomes: [
          { sourceName: "Hacker News", succeeded: true, itemCount: 1 },
          { sourceName: "Lobsters", succeeded: false, errorMessage: "HTTP 500" },
        ],
        items: [{ ...buildItem("LLM news", "Hacker News", ["ai"]), score: 120, discussionUrl: "https://news.ycombinator.com/item?id=1" }],
      },
      sourceNamesInOrder,
    );
    expect(readme.split("\n")[0]).toBe("# Dev Radar");
    expect(readme).toContain("**Last updated:** Dec 1, 2026, 1:08 PM UTC · **Last 24 hours:** 1 item");
    expect(readme).toContain("· 120 points · [discussion](https://news.ycombinator.com/item?id=1)");
    expect(readme).toContain("| Hacker News | ✅ 1 item |");
    expect(readme).toContain("| Lobsters | ⚠️ Failed: HTTP 500 |");
    expect(readme).toContain("📚 [Full archive](archive/README.md)");
    expect(readme).toContain('srcset="docs/screenshot-dark.png"');
    expect(readme).toContain('src="docs/screenshot-light.png" width="600"');
    expect(readme).toContain("## Setup");
    expect(readme).toContain("<summary><strong>Features</strong></summary>");
    expect(readme.indexOf("<summary><strong>Features</strong></summary>")).toBeGreaterThan(readme.indexOf("docs/screenshot-light.png"));
    expect(readme.indexOf("## Setup")).toBeGreaterThan(readme.indexOf("## Source status in the last run"));
  });

  it("uses the display name and en-US dates in archive pages", () => {
    expect(renderDailyArchiveHeader("2026-12-01")).toBe("# Dev Radar · December 1, 2026\n\n[← Archive](README.md)\n");
    expect(renderDailyArchiveRunSection([buildItem("LLM news", "Hacker News", ["ai"])], sourceNamesInOrder, new Date("2026-12-01T13:08:00.000Z"))).toContain(
      "## 1:08 PM UTC",
    );
    expect(renderArchiveIndex([{ date: "2026-12-01", itemCount: 47 }])).toBe(
      "# Archive\n\n[← Home](../README.md)\n\n## December 2026\n\n- [December 1, 2026](2026-12-01.md) · 47 items\n",
    );
  });
});
