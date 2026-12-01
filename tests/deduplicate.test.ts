import { describe, expect, it } from "vitest";
import { removeExpiredSeenUrls, selectUnseenItems } from "../src/pipeline/deduplicate";
import { mergeItemsWithinWindow } from "../src/pipeline/recentItems";
import { selectArxivItems } from "../src/sources/arxiv";
import type { DiscoveredNewsItem, NewsItem } from "../src/types";

const now = new Date("2026-12-01T12:00:00Z");

function buildItem(url: string, sourceName = "Test"): NewsItem {
  return { title: `Story at ${url}`, url, sourceName, publishedAt: now.toISOString(), topics: ["ai"] };
}

describe("selectUnseenItems", () => {
  it("drops items whose normalized URL was seen in a previous run", () => {
    const seenUrls = { "https://example.com/old": "2026-11-30T00:00:00.000Z" };
    const { unseenItems } = selectUnseenItems(
      [buildItem("http://www.example.com/old/?utm_source=rss"), buildItem("https://example.com/new")],
      seenUrls,
      now,
    );
    expect(unseenItems.map((item) => item.url)).toEqual(["https://example.com/new"]);
  });

  it("drops duplicates within the same run, keeping the first occurrence", () => {
    const { unseenItems } = selectUnseenItems(
      [buildItem("https://example.com/a", "Hacker News"), buildItem("https://www.example.com/a/", "Lobsters")],
      {},
      now,
    );
    expect(unseenItems).toHaveLength(1);
    expect(unseenItems[0]!.sourceName).toBe("Hacker News");
  });

  it("records newly seen URLs with the run time without mutating the input registry", () => {
    const seenUrls = {};
    const { updatedSeenUrls } = selectUnseenItems([buildItem("https://example.com/a")], seenUrls, now);
    expect(updatedSeenUrls).toEqual({ "https://example.com/a": now.toISOString() });
    expect(seenUrls).toEqual({});
  });
});

describe("removeExpiredSeenUrls", () => {
  it("removes entries older than the retention period and keeps the rest", () => {
    const seenUrls = {
      "https://example.com/recent": "2026-11-20T00:00:00.000Z",
      "https://example.com/boundary": "2026-11-01T12:00:00.000Z",
      "https://example.com/expired": "2026-10-15T00:00:00.000Z",
    };
    expect(Object.keys(removeExpiredSeenUrls(seenUrls, now, 30))).toEqual([
      "https://example.com/recent",
      "https://example.com/boundary",
    ]);
  });
});

describe("mergeItemsWithinWindow", () => {
  it("puts new items first and drops items discovered outside the window", () => {
    const discoveredAt = (isoDate: string, url: string): DiscoveredNewsItem => ({ ...buildItem(url), discoveredAt: isoDate });
    const previousItems = [
      discoveredAt("2026-12-01T06:00:00.000Z", "https://example.com/morning"),
      discoveredAt("2026-11-30T06:00:00.000Z", "https://example.com/yesterday"),
    ];
    const newItems = [discoveredAt(now.toISOString(), "https://example.com/noon")];
    expect(mergeItemsWithinWindow(previousItems, newItems, now, 24).map((item) => item.url)).toEqual([
      "https://example.com/noon",
      "https://example.com/morning",
    ]);
  });

  it("keeps a single entry when a new item duplicates one already in the window", () => {
    const previousItems: DiscoveredNewsItem[] = [{ ...buildItem("https://example.com/a"), discoveredAt: "2026-12-01T06:00:00.000Z" }];
    const newItems: DiscoveredNewsItem[] = [{ ...buildItem("https://www.example.com/a/"), discoveredAt: now.toISOString() }];
    expect(mergeItemsWithinWindow(previousItems, newItems, now, 24)).toHaveLength(1);
  });
});

describe("selectArxivItems", () => {
  it("interleaves categories, removes cross-listed duplicates and caps the total", () => {
    const artificialIntelligenceItems = ["1", "2", "shared", "3", "4", "5", "6"].map((id) => buildItem(`https://arxiv.org/abs/${id}`));
    const computationLanguageItems = ["a", "shared", "b", "c", "d", "e", "f"].map((id) => buildItem(`https://arxiv.org/abs/${id}`));
    const selectedItems = selectArxivItems([artificialIntelligenceItems, computationLanguageItems], 10);
    expect(selectedItems.map((item) => item.url.split("/").pop())).toEqual(["1", "a", "2", "shared", "b", "3", "c", "4", "d", "5"]);
  });
});
