import { describe, expect, it } from "vitest";
import { readSourceColorKey } from "../src/sourceAppearance";

describe("readSourceColorKey", () => {
  it("maps every collector source to its colour key", () => {
    expect(readSourceColorKey("Hacker News")).toBe("hacker-news");
    expect(readSourceColorKey("Lobsters")).toBe("lobsters");
    expect(readSourceColorKey("Simon Willison's Weblog")).toBe("simon-willison");
    expect(readSourceColorKey("Hugging Face Blog")).toBe("hugging-face");
    expect(readSourceColorKey("arXiv")).toBe("arxiv");
    expect(readSourceColorKey("React Blog")).toBe("react-blog");
    expect(readSourceColorKey("Smashing Magazine")).toBe("smashing-magazine");
    expect(readSourceColorKey("Frontend Focus")).toBe("frontend-focus");
    expect(readSourceColorKey("DEV Community")).toBe("dev-community");
  });

  it("falls back to a neutral key for unknown sources, including prototype property names", () => {
    expect(readSourceColorKey("Some New Feed")).toBe("other");
    expect(readSourceColorKey("constructor")).toBe("other");
  });
});
