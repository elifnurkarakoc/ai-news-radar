import { caseInsensitiveAiKeywords, caseSensitiveAiKeywords } from "../config";
import type { NewsItem } from "../types";

function escapeForRegularExpression(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildWholeWordPattern(keywords: string[], flags: string): RegExp {
  const alternatives = keywords.map(escapeForRegularExpression).join("|");
  return new RegExp(`\\b(?:${alternatives})s?\\b`, flags);
}

const caseSensitiveKeywordPattern = buildWholeWordPattern(caseSensitiveAiKeywords, "");
const caseInsensitiveKeywordPattern = buildWholeWordPattern(caseInsensitiveAiKeywords, "i");

export function mentionsAiTopic(text: string): boolean {
  return caseSensitiveKeywordPattern.test(text) || caseInsensitiveKeywordPattern.test(text);
}

export function filterByAiKeywords(items: NewsItem[]): NewsItem[] {
  return items.filter((item) => mentionsAiTopic(item.title));
}
