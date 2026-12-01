export type SourceColorKey =
  | "hacker-news"
  | "lobsters"
  | "simon-willison"
  | "hugging-face"
  | "arxiv"
  | "react-blog"
  | "smashing-magazine"
  | "frontend-focus"
  | "dev-community"
  | "other";

const sourceColorKeysByName = new Map<string, SourceColorKey>([
  ["Hacker News", "hacker-news"],
  ["Lobsters", "lobsters"],
  ["Simon Willison's Weblog", "simon-willison"],
  ["Hugging Face Blog", "hugging-face"],
  ["arXiv", "arxiv"],
  ["React Blog", "react-blog"],
  ["Smashing Magazine", "smashing-magazine"],
  ["Frontend Focus", "frontend-focus"],
  ["DEV Community", "dev-community"],
]);

export function readSourceColorKey(sourceName: string): SourceColorKey {
  return sourceColorKeysByName.get(sourceName) ?? "other";
}
