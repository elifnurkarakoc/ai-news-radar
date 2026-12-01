import { describe, expect, it } from "vitest";
import { type DevToArticle, selectDevToItems } from "../src/sources/devTo";
import { type LobstersStory, mergeStoriesAcrossTags } from "../src/sources/lobsters";

const now = new Date("2026-12-01T12:00:00Z");

function buildArticle(url: string, reactions: number, publishedAt = "2026-11-30T12:00:00Z"): DevToArticle {
  return { title: `Article ${url}`, url, published_at: publishedAt, public_reactions_count: reactions };
}

describe("selectDevToItems", () => {
  it("keeps articles at or above the reaction threshold, most reacted first", () => {
    const items = selectDevToItems(
      [[buildArticle("https://dev.to/a", 14), buildArticle("https://dev.to/b", 15), buildArticle("https://dev.to/c", 80)]],
      15,
      5,
      7,
      now,
    );
    expect(items.every((item) => item.scoreUnit === "reactions")).toBe(true);
    expect(items.map((item) => [item.url, item.score])).toEqual([
      ["https://dev.to/c", 80],
      ["https://dev.to/b", 15],
    ]);
  });

  it("keeps only the most reacted articles up to the per-run limit", () => {
    const articles = [20, 95, 40, 16, 60, 75, 30].map((reactions) => buildArticle(`https://dev.to/${reactions}`, reactions));
    const items = selectDevToItems([articles], 15, 5, 7, now);
    expect(items.map((item) => item.score)).toEqual([95, 75, 60, 40, 30]);
  });

  it("removes the same article listed under several tags", () => {
    const items = selectDevToItems([[buildArticle("https://dev.to/a", 30)], [buildArticle("https://dev.to/a/", 30)]], 15, 5, 7, now);
    expect(items).toHaveLength(1);
  });

  it("drops articles published outside the window", () => {
    const items = selectDevToItems([[buildArticle("https://dev.to/old", 90, "2026-11-20T00:00:00Z")]], 15, 5, 7, now);
    expect(items).toEqual([]);
  });
});

describe("mergeStoriesAcrossTags", () => {
  it("keeps the first copy of a story that appears under several tags", () => {
    const story = (shortId: string): LobstersStory => ({
      short_id: shortId,
      title: `Story ${shortId}`,
      url: `https://example.com/${shortId}`,
      score: 5,
      created_at: "2026-12-01T00:00:00Z",
      comments_url: `https://lobste.rs/s/${shortId}`,
    });
    expect(mergeStoriesAcrossTags([[story("a"), story("b")], [story("b"), story("c")]]).map((merged) => merged.short_id)).toEqual([
      "a",
      "b",
      "c",
    ]);
  });
});
