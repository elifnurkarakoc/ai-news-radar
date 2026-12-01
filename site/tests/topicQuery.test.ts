import { describe, expect, it } from "vitest";
import { buildSearchWithTopic, readRequestedTopic, resolveSelectedTopic } from "../src/topicQuery";
import type { TopicOption } from "../src/types";

const topics: TopicOption[] = [
  { id: "ai", label: "AI" },
  { id: "frontend", label: "Frontend" },
];

describe("readRequestedTopic", () => {
  it("reads the topic query parameter", () => {
    expect(readRequestedTopic("?topic=frontend")).toBe("frontend");
    expect(readRequestedTopic("?other=1")).toBeUndefined();
  });
});

describe("resolveSelectedTopic", () => {
  it("uses a known topic or the all selection from the URL", () => {
    expect(resolveSelectedTopic("frontend", topics)).toBe("frontend");
    expect(resolveSelectedTopic("all", topics)).toBe("all");
  });

  it("falls back to all when the parameter is missing or unknown", () => {
    expect(resolveSelectedTopic(undefined, topics)).toBe("all");
    expect(resolveSelectedTopic("backend", topics)).toBe("all");
  });
});

describe("buildSearchWithTopic", () => {
  it("sets the topic while keeping other parameters", () => {
    expect(buildSearchWithTopic("?ref=share", "frontend")).toBe("?ref=share&topic=frontend");
    expect(buildSearchWithTopic("?topic=ai", "all")).toBe("?topic=all");
    expect(buildSearchWithTopic("", "frontend")).toBe("?topic=frontend");
  });
});
