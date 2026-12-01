import { describe, expect, it } from "vitest";
import { normalizeUrl } from "../src/pipeline/normalizeUrl";

describe("normalizeUrl", () => {
  it("treats protocol, www prefix, host case, trailing slash and fragment as equivalent", () => {
    const canonical = normalizeUrl("https://example.com/post");
    expect(normalizeUrl("http://www.Example.com/post/")).toBe(canonical);
    expect(normalizeUrl("https://example.com/post#comments")).toBe(canonical);
    expect(normalizeUrl("  https://EXAMPLE.com/post//  ")).toBe(canonical);
  });

  it("removes tracking parameters but keeps meaningful ones", () => {
    expect(normalizeUrl("https://example.com/a?utm_source=hn&id=42&fbclid=xyz&ref=twitter")).toBe("https://example.com/a?id=42");
  });

  it("sorts remaining query parameters", () => {
    expect(normalizeUrl("https://example.com/a?b=2&a=1")).toBe(normalizeUrl("https://example.com/a?a=1&b=2"));
  });

  it("keeps path case because paths can be case-sensitive", () => {
    expect(normalizeUrl("https://example.com/Post")).not.toBe(normalizeUrl("https://example.com/post"));
  });

  it("falls back to trimmed lowercase text for unparsable input", () => {
    expect(normalizeUrl("  Not A URL ")).toBe("not a url");
  });
});
