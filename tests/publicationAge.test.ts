import { describe, expect, it } from "vitest";
import { keepItemsPublishedWithinDays } from "../src/pipeline/publicationAge";
import type { SourceNewsItem } from "../src/types";

const now = new Date("2026-12-01T12:00:00Z");

function buildItemPublishedAt(publishedAt: string): SourceNewsItem {
  return { title: `Post from ${publishedAt}`, url: `https://example.com/${publishedAt}`, sourceName: "Test", publishedAt };
}

describe("keepItemsPublishedWithinDays", () => {
  it("keeps items inside the age limit, including the exact boundary, and drops older ones", () => {
    const items = [
      buildItemPublishedAt("2026-12-01T08:00:00.000Z"),
      buildItemPublishedAt("2026-11-24T12:00:00.000Z"),
      buildItemPublishedAt("2026-11-24T11:59:59.000Z"),
      buildItemPublishedAt("2026-11-01T00:00:00.000Z"),
    ];
    expect(keepItemsPublishedWithinDays(items, 7, now).map((item) => item.publishedAt)).toEqual([
      "2026-12-01T08:00:00.000Z",
      "2026-11-24T12:00:00.000Z",
    ]);
  });
});
