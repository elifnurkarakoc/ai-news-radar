import { describe, expect, it } from "vitest";
import { parseDailyNews, parseDaysIndex } from "../src/newsData";
import { toSafeHttpsUrl } from "../src/safeUrl";

describe("toSafeHttpsUrl", () => {
  it("accepts https URLs", () => {
    expect(toSafeHttpsUrl("https://example.com/post?id=1")).toBe("https://example.com/post?id=1");
  });

  it.each([
    "http://example.com/post",
    "javascript:alert(1)",
    "JaVaScRiPt:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "//example.com/protocol-relative",
    "/relative/path",
    "https://user:secret@example.com/",
    "not a url",
    "",
    undefined,
  ])("rejects %j", (unsafeUrl) => {
    expect(toSafeHttpsUrl(unsafeUrl)).toBeUndefined();
  });
});

describe("news data parsing", () => {
  it("drops malformed day entries and source statuses from the index", () => {
    const daysIndex = parseDaysIndex({
      generatedAt: "2026-12-01T12:00:00.000Z",
      sourceStatuses: [
        { sourceName: "Hacker News", online: true },
        { sourceName: "arXiv", online: false },
        { sourceName: "Broken", online: "yes" },
      ],
      days: [
        { date: "2026-12-01", itemCount: 3 },
        { date: "../../secrets", itemCount: 1 },
        { date: "2026-11-30" },
      ],
    });
    expect(daysIndex.days).toEqual([{ date: "2026-12-01", itemCount: 3 }]);
    expect(daysIndex.sourceStatuses).toEqual([
      { sourceName: "Hacker News", online: true },
      { sourceName: "arXiv", online: false },
    ]);
  });

  it("treats a missing source status list as empty", () => {
    expect(parseDaysIndex({ generatedAt: "", days: [] }).sourceStatuses).toEqual([]);
  });

  it("keeps titles as plain strings and drops items missing required fields", () => {
    const dailyNews = parseDailyNews(
      {
        items: [
          {
            title: "<img src=x onerror=alert(1)>",
            url: "https://example.com/a",
            sourceName: "Hacker News",
            discoveredAt: "2026-12-01T10:00:00.000Z",
          },
          { title: "No URL", sourceName: "Hacker News", discoveredAt: "2026-12-01T10:00:00.000Z" },
          { title: "Bad date", url: "https://example.com/b", sourceName: "arXiv", discoveredAt: "yesterday" },
        ],
      },
      "2026-12-01",
    );
    expect(dailyNews.items).toHaveLength(1);
    expect(dailyNews.items[0]!.title).toBe("<img src=x onerror=alert(1)>");
    expect(dailyNews.items[0]!.publishedAt).toBe("2026-12-01T10:00:00.000Z");
  });

  it("reads item topics, keeping only non-empty strings and defaulting to none", () => {
    const dailyNews = parseDailyNews(
      {
        items: [
          { title: "Tagged", url: "https://example.com/a", sourceName: "Hacker News", discoveredAt: "2026-12-01T10:00:00.000Z", topics: ["ai", "", 3, "frontend"] },
          { title: "Untagged", url: "https://example.com/b", sourceName: "Hacker News", discoveredAt: "2026-12-01T10:00:00.000Z" },
        ],
      },
      "2026-12-01",
    );
    expect(dailyNews.items.map((item) => item.topics)).toEqual([["ai", "frontend"], []]);
  });

  it("reads the reactions score unit and treats anything else as points", () => {
    const base = { url: "https://example.com/a", sourceName: "DEV Community", discoveredAt: "2026-12-01T10:00:00.000Z", score: 20 };
    const dailyNews = parseDailyNews(
      { items: [{ ...base, title: "A", scoreUnit: "reactions" }, { ...base, title: "B" }, { ...base, title: "C", scoreUnit: "likes" }] },
      "2026-12-01",
    );
    expect(dailyNews.items.map((item) => item.scoreUnit)).toEqual(["reactions", "points", "points"]);
  });

  it("reads the topic list from the index and drops malformed entries", () => {
    const daysIndex = parseDaysIndex({ generatedAt: "", days: [], topics: [{ id: "ai", label: "AI" }, { id: "frontend" }] });
    expect(daysIndex.topics).toEqual([{ id: "ai", label: "AI" }]);
    expect(parseDaysIndex({ generatedAt: "", days: [] }).topics).toEqual([]);
  });
});
