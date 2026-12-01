import { describe, expect, it } from "vitest";
import { topicDefinitions, topicIds } from "../src/config";
import { assignTopics, assignTopicsToItems } from "../src/pipeline/assignTopics";
import { newsSources } from "../src/sources";
import type { SourceNewsItem } from "../src/types";

function buildItem(title: string, sourceName: string): SourceNewsItem {
  return { title, url: `https://example.com/${encodeURIComponent(title)}`, sourceName, publishedAt: "2026-12-01T00:00:00Z" };
}

describe("assignTopics", () => {
  it("assigns a dedicated source's topic even without any keyword", () => {
    expect(assignTopics(buildItem("Designing better onboarding flows", "Smashing Magazine"))?.topics).toEqual(["frontend"]);
    expect(assignTopics(buildItem("Notes on a sunny afternoon", "Simon Willison's Weblog"))?.topics).toEqual(["ai"]);
  });

  it("assigns topics to keyword-only sources by title keywords", () => {
    expect(assignTopics(buildItem("React 20 is out", "Hacker News"))?.topics).toEqual(["frontend"]);
    expect(assignTopics(buildItem("New LLM benchmark released", "Lobsters"))?.topics).toEqual(["ai"]);
  });

  it("assigns several topics when the title matches several", () => {
    expect(assignTopics(buildItem("Streaming LLM output into a React UI", "Hacker News"))?.topics).toEqual(["ai", "frontend"]);
  });

  it("combines a dedicated source's topic with keyword topics", () => {
    expect(assignTopics(buildItem("AI-assisted CSS refactoring", "Smashing Magazine"))?.topics).toEqual(["ai", "frontend"]);
    expect(assignTopics(buildItem("Running a transformer in the browser with WebAssembly", "Hugging Face Blog"))?.topics).toEqual([
      "ai",
      "frontend",
    ]);
  });

  it("drops items from keyword-only sources that match no topic", () => {
    const items = [buildItem("Rust 2.0 released", "Hacker News"), buildItem("Vite 9 released", "Hacker News")];
    expect(assignTopicsToItems(items).map((item) => item.title)).toEqual(["Vite 9 released"]);
  });
});

describe("topic configuration", () => {
  it("only names dedicated sources that exist", () => {
    const sourceNames = new Set(newsSources.map((source) => source.name));
    for (const topic of topicIds) {
      for (const dedicatedSourceName of topicDefinitions[topic].dedicatedSourceNames) {
        expect(sourceNames).toContain(dedicatedSourceName);
      }
    }
  });
});
