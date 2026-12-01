import { describe, expect, it } from "vitest";
import {
  countItemsBySource,
  filterNewsItems,
  groupItemsByDiscoveryDate,
  isWithinView,
  listSourceNames,
  matchesSearchQuery,
  matchesSelectedSources,
  selectDatesWithinDays,
  selectNextOlderDates,
} from "../src/newsFilters";
import type { DaySummary, NewsItem } from "../src/types";

const referenceTime = new Date("2026-12-01T12:00:00Z");

function buildItem(overrides: Partial<NewsItem> = {}): NewsItem {
  return {
    title: "Running Llama inference on CPUs",
    url: "https://example.com/llama",
    sourceName: "Hacker News",
    publishedAt: "2026-12-01T10:00:00.000Z",
    discoveredAt: "2026-12-01T10:00:00.000Z",
    ...overrides,
  };
}

describe("matchesSearchQuery", () => {
  it("matches everything for an empty or whitespace-only query", () => {
    expect(matchesSearchQuery(buildItem(), "")).toBe(true);
    expect(matchesSearchQuery(buildItem(), "   ")).toBe(true);
  });

  it("is case-insensitive and requires every term to appear", () => {
    expect(matchesSearchQuery(buildItem(), "LLAMA cpu")).toBe(true);
    expect(matchesSearchQuery(buildItem(), "llama gpu")).toBe(false);
  });

  it("ignores diacritics on both sides", () => {
    expect(matchesSearchQuery(buildItem({ title: "Café-grade résumé parsing" }), "cafe resume")).toBe(true);
    expect(matchesSearchQuery(buildItem({ title: "Cafe resume parsing" }), "café")).toBe(true);
  });

  it("treats acronyms the same regardless of user locale casing", () => {
    expect(matchesSearchQuery(buildItem({ title: "AI agents in production" }), "ai")).toBe(true);
  });

  it("also searches the source name", () => {
    expect(matchesSearchQuery(buildItem({ sourceName: "Simon Willison's Weblog" }), "willison")).toBe(true);
  });
});

describe("matchesSelectedSources", () => {
  it("accepts every source when nothing is selected", () => {
    expect(matchesSelectedSources(buildItem(), new Set())).toBe(true);
  });

  it("accepts only selected sources otherwise", () => {
    expect(matchesSelectedSources(buildItem(), new Set(["Hacker News", "arXiv"]))).toBe(true);
    expect(matchesSelectedSources(buildItem(), new Set(["arXiv"]))).toBe(false);
  });
});

describe("isWithinView", () => {
  it("uses discovery time, not publication time, for the last 24 hours", () => {
    const discoveredRecentlyPublishedLongAgo = buildItem({
      publishedAt: "2026-11-20T00:00:00.000Z",
      discoveredAt: "2026-11-30T12:00:00.000Z",
    });
    expect(isWithinView(discoveredRecentlyPublishedLongAgo, "last24Hours", referenceTime)).toBe(true);
    expect(isWithinView(buildItem({ discoveredAt: "2026-11-30T11:59:59.000Z" }), "last24Hours", referenceTime)).toBe(false);
  });

  it("covers seven days for the week view and everything for the all view", () => {
    const sixDaysOld = buildItem({ discoveredAt: "2026-11-25T12:00:00.000Z" });
    const eightDaysOld = buildItem({ discoveredAt: "2026-11-23T12:00:00.000Z" });
    expect(isWithinView(sixDaysOld, "lastWeek", referenceTime)).toBe(true);
    expect(isWithinView(eightDaysOld, "lastWeek", referenceTime)).toBe(false);
    expect(isWithinView(eightDaysOld, "all", referenceTime)).toBe(true);
  });
});

describe("filterNewsItems", () => {
  it("combines view, source and search criteria", () => {
    const items = [
      buildItem({ title: "LLM evals", url: "https://example.com/1" }),
      buildItem({ title: "LLM evals on arXiv", url: "https://example.com/2", sourceName: "arXiv" }),
      buildItem({ title: "Old LLM news", url: "https://example.com/3", discoveredAt: "2026-11-01T00:00:00.000Z" }),
      buildItem({ title: "Diffusion art", url: "https://example.com/4" }),
    ];
    const visibleItems = filterNewsItems(items, {
      searchQuery: "llm",
      selectedSourceNames: new Set(["Hacker News"]),
      view: "lastWeek",
      referenceTime,
    });
    expect(visibleItems.map((item) => item.url)).toEqual(["https://example.com/1"]);
  });
});

describe("grouping and source helpers", () => {
  it("groups by UTC discovery date, newest day and newest item first", () => {
    const groups = groupItemsByDiscoveryDate([
      buildItem({ url: "https://example.com/a", discoveredAt: "2026-11-30T08:00:00.000Z" }),
      buildItem({ url: "https://example.com/b", discoveredAt: "2026-12-01T06:00:00.000Z" }),
      buildItem({ url: "https://example.com/c", discoveredAt: "2026-12-01T09:00:00.000Z" }),
    ]);
    expect(groups.map((group) => [group.date, group.items.map((item) => item.url)])).toEqual([
      ["2026-12-01", ["https://example.com/c", "https://example.com/b"]],
      ["2026-11-30", ["https://example.com/a"]],
    ]);
  });

  it("mixes sources within a day, ordering by publication time and then discovery time", () => {
    const groups = groupItemsByDiscoveryDate([
      buildItem({ url: "https://example.com/arxiv", sourceName: "arXiv", publishedAt: "2026-12-01T05:00:00.000Z" }),
      buildItem({ url: "https://example.com/hn", sourceName: "Hacker News", publishedAt: "2026-12-01T09:30:00.000Z" }),
      buildItem({ url: "https://example.com/hf", sourceName: "Hugging Face Blog", publishedAt: "2026-12-01T07:00:00.000Z" }),
    ]);
    expect(groups[0]!.items.map((item) => item.sourceName)).toEqual(["Hacker News", "Hugging Face Blog", "arXiv"]);
  });

  it("counts items per source and lists unique source names alphabetically", () => {
    const items = [buildItem(), buildItem({ sourceName: "arXiv" }), buildItem()];
    expect(Object.fromEntries(countItemsBySource(items))).toEqual({ "Hacker News": 2, arXiv: 1 });
    expect(listSourceNames(items)).toEqual(["arXiv", "Hacker News"]);
  });
});

describe("day selection for lazy loading", () => {
  const days: DaySummary[] = [
    "2026-12-01",
    "2026-11-28",
    "2026-11-24",
    "2026-11-23",
    "2026-11-10",
    "2026-11-09",
  ].map((date) => ({ date, itemCount: 5 }));

  it("selects the initial days within the last seven UTC days", () => {
    expect(selectDatesWithinDays(days, referenceTime, 7)).toEqual(["2026-12-01", "2026-11-28", "2026-11-24"]);
  });

  it("selects the next batch of not-yet-loaded days, newest first", () => {
    const loadedDates = new Set(["2026-12-01", "2026-11-28", "2026-11-24"]);
    expect(selectNextOlderDates(days, loadedDates, 2)).toEqual(["2026-11-23", "2026-11-10"]);
    expect(selectNextOlderDates(days, new Set(days.map((day) => day.date)), 2)).toEqual([]);
  });
});
