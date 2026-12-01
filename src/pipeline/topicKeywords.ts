import { topicDefinitions, topicIds } from "../config";
import type { KeywordRule, Topic } from "../types";

function escapeForRegularExpression(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function buildKeywordRulePattern(keywordRule: KeywordRule): RegExp {
  const alternatives = keywordRule.terms.map(escapeForRegularExpression).join("|");
  const pluralSuffix = keywordRule.allowPlural ? "s?" : "";
  return new RegExp(`\\b(?:${alternatives})${pluralSuffix}\\b`, keywordRule.caseSensitive ? "" : "i");
}

const keywordPatternsByTopic = new Map<Topic, RegExp[]>(
  topicIds.map((topic) => [topic, topicDefinitions[topic].keywordRules.map(buildKeywordRulePattern)]),
);

export function mentionsTopic(text: string, topic: Topic): boolean {
  return (keywordPatternsByTopic.get(topic) ?? []).some((keywordPattern) => keywordPattern.test(text));
}

export function findTopicsMentionedIn(text: string): Topic[] {
  return topicIds.filter((topic) => mentionsTopic(text, topic));
}
