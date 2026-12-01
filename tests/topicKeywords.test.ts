import { describe, expect, it } from "vitest";
import { findTopicsMentionedIn, mentionsTopic } from "../src/pipeline/topicKeywords";

describe("AI keywords", () => {
  it.each([
    "AI is eating the world",
    "New LLM benchmark released",
    "LLMs can now reason about code",
    "GPT-5 system card",
    "Building RAG pipelines in Postgres",
    "Why AI's energy use matters",
    "AI-powered code review",
  ])("matches uppercase acronym in %j", (title) => {
    expect(mentionsTopic(title, "ai")).toBe(true);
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
    expect(mentionsTopic(title, "ai")).toBe(false);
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
    expect(mentionsTopic(title, "ai")).toBe(true);
  });

  it("does not match a keyword that is only a prefix of a longer word", () => {
    expect(mentionsTopic("Transformerless power supplies", "ai")).toBe(false);
  });
});

describe("Frontend keywords", () => {
  it.each([
    "React 20 is out",
    "What's new in CSS anchor positioning",
    "Next.js 17 drops the pages router",
    "Migrating a monorepo to TypeScript",
    "Vite 9 released",
    "Building accessible forms: an a11y checklist",
    "Shipping Web Components without a framework",
    "Improving Core Web Vitals on a news site",
    "Why we moved off Tailwind CSS",
    "TailwindCSS v5 preview",
  ])("matches frontend keyword in %j", (title) => {
    expect(mentionsTopic(title, "frontend")).toBe(true);
  });

  it.each([
    "How markets react to rate cuts",
    "Reacts to the new tariffs, explained",
    "Writing css by hand",
    "Economic tailwinds for startups",
    "Tailwind returns to profitability",
    "A faster browser engine written in Rust",
    "Invited talk on vitest internals",
  ])("ignores non-frontend use or wrong case in %j", (title) => {
    expect(mentionsTopic(title, "frontend")).toBe(false);
  });
});

describe("findTopicsMentionedIn", () => {
  it("returns every matching topic in config order", () => {
    expect(findTopicsMentionedIn("Streaming LLM output into a React UI")).toEqual(["ai", "frontend"]);
    expect(findTopicsMentionedIn("Rust 2.0 released")).toEqual([]);
  });
});
