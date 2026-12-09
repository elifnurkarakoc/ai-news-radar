import type { Topic, TopicDefinition } from "./types";

export const requestTimeoutMilliseconds = 15_000;
export const httpUserAgent = "ai-news-radar/1.0 (automated AI news digest)";

export const hackerNewsMinimumPoints = 50;
export const hackerNewsLookbackHours = 24;

export const arxivCategories = ["cs.AI", "cs.CL"];
export const arxivMaximumItems = 10;

export const sourceMaximumAgeDays = 7;

export const lobstersTags = ["ai", "javascript", "web"];

export const devToTags = ["react", "css", "frontend"];
export const devToMinimumReactions = 15;
export const devToMaximumItemsPerRun = 5;
export const devToRequestDelayMilliseconds = 1_000;

export const siteDisplayName = "Dev Radar";
export const siteUrl = "https://elifnurkarakoc.github.io/ai-news-radar/";

export const seenUrlRetentionDays = 30;
export const readmeWindowHours = 24;

export const outputPaths = {
  readme: "README.md",
  archiveDirectory: "archive",
  archiveIndex: "archive/README.md",
  latestSnapshot: "data/latest.json",
  dailyNewsDirectory: "data/days",
  daysIndex: "data/index.json",
  seenUrls: "data/seen.json",
  sourceHealth: "data/source-health.json",
};

export const sourceFailureIssueThreshold = 2;
export const sourceFailureIssueLabel = "source-failure";

export const topicDefinitions = {
  ai: {
    label: "AI",
    keywordRules: [
      {
        terms: ["AI", "AGI", "LLM", "GPT", "RAG", "NLP", "ML", "MCP", "VLM", "SLM"],
        caseSensitive: true,
        allowPlural: true,
      },
      {
        terms: [
          "artificial intelligence",
          "machine learning",
          "deep learning",
          "neural network",
          "neural net",
          "language model",
          "reinforcement learning",
          "transformer",
          "diffusion model",
          "stable diffusion",
          "fine-tuning",
          "fine-tune",
          "embedding",
          "chatbot",
          "agentic",
          "openai",
          "anthropic",
          "claude",
          "chatgpt",
          "gemini",
          "llama",
          "mistral",
          "deepseek",
          "qwen",
          "hugging face",
          "huggingface",
          "copilot",
          "pytorch",
          "tensorflow",
        ],
        caseSensitive: false,
        allowPlural: true,
      },
    ],
    dedicatedSourceNames: ["Simon Willison's Weblog", "Hugging Face Blog", "arXiv"],
  },
  frontend: {
    label: "Frontend",
    keywordRules: [
      {
        terms: ["CSS", "HTML", "DOM", "JSX", "Vite", "Vue", "Svelte"],
        caseSensitive: true,
        allowPlural: true,
      },
      {
        terms: ["React"],
        caseSensitive: true,
        allowPlural: false,
      },
      {
        terms: [
          "next.js",
          "typescript",
          "javascript",
          "tailwind css",
          "tailwindcss",
          "web component",
          "accessibility",
          "a11y",
          "core web vitals",
          "frontend",
          "front-end",
          "webassembly",
        ],
        caseSensitive: false,
        allowPlural: true,
      },
    ],
    dedicatedSourceNames: ["React Blog", "Smashing Magazine", "Frontend Focus", "DEV Community"],
  },
} as const satisfies Record<string, TopicDefinition>;

export const topicIds = Object.keys(topicDefinitions) as Topic[];
