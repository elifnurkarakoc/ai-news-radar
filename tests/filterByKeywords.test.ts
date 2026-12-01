import { describe, expect, it } from "vitest";
import { filterByAiKeywords, mentionsAiTopic } from "../src/pipeline/filterByKeywords";
import type { NewsItem } from "../src/types";

function buildItem(title: string): NewsItem {
  return { title, url: `https://example.com/${encodeURIComponent(title)}`, sourceName: "Test", publishedAt: "2026-12-01T00:00:00Z" };
}

describe("mentionsAiTopic", () => {
  it.each([
    "AI is eating the world",
    "New LLM benchmark released",
    "LLMs can now reason about code",
    "GPT-5 system card",
    "Building RAG pipelines in Postgres",
    "Why AI's energy use matters",
    "AI-powered code review",
  ])("matches uppercase acronym in %j", (title) => {
    expect(mentionsAiTopic(title)).toBe(true);
  });

  it.each([
    "We said goodbye to our office",
    "How to maintain a legacy codebase",
    "Ai Weiwei opens new exhibition",
    "Show HN: my rag doll collection",
    "The gpt partition table explained",
    "HTML email is still hard",
    "Kailash temple architecture",
  ])("ignores acronym inside a word or with wrong case in %j", (title) => {
    expect(mentionsAiTopic(title)).toBe(false);
  });

  it.each([
    "Introduction to Machine Learning",
    "machine learning in production",
    "OpenAI announces new model",
    "openai releases an SDK",
    "Running Llama on a Raspberry Pi",
    "A gentle guide to fine-tuning",
    "Transformers from scratch",
    "Claude now writes Rust",
  ])("matches case-insensitive keyword in %j", (title) => {
    expect(mentionsAiTopic(title)).toBe(true);
  });

  it("does not match a keyword that is only a prefix of a longer word", () => {
    expect(mentionsAiTopic("Transformerless power supplies")).toBe(false);
  });
});

describe("filterByAiKeywords", () => {
  it("keeps only items whose titles mention AI topics, preserving order", () => {
    const items = [buildItem("Rust 2.0 released"), buildItem("LLM inference on CPUs"), buildItem("A new CSS feature"), buildItem("Anthropic raises funds")];
    expect(filterByAiKeywords(items).map((item) => item.title)).toEqual(["LLM inference on CPUs", "Anthropic raises funds"]);
  });
});
