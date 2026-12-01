export type SourceColorKey = "hacker-news" | "lobsters" | "simon-willison" | "hugging-face" | "arxiv" | "other";

const sourceColorKeysByName = new Map<string, SourceColorKey>([
  ["Hacker News", "hacker-news"],
  ["Lobsters", "lobsters"],
  ["Simon Willison's Weblog", "simon-willison"],
  ["Hugging Face Blog", "hugging-face"],
  ["arXiv", "arxiv"],
]);

export function readSourceColorKey(sourceName: string): SourceColorKey {
  return sourceColorKeysByName.get(sourceName) ?? "other";
}
