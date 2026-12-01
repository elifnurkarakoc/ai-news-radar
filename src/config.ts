export const requestTimeoutMilliseconds = 15_000;
export const httpUserAgent = "ai-news-radar/1.0 (automated AI news digest)";

export const hackerNewsMinimumPoints = 50;
export const hackerNewsLookbackHours = 24;

export const arxivCategories = ["cs.AI", "cs.CL"];
export const arxivMaximumItems = 10;

export const lobstersMaximumAgeDays = 7;
export const huggingFaceBlogMaximumAgeDays = 7;
export const simonWillisonBlogMaximumAgeDays = 7;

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
};

export const caseSensitiveAiKeywords = ["AI", "AGI", "LLM", "GPT", "RAG", "NLP", "ML", "MCP", "VLM", "SLM"];

export const caseInsensitiveAiKeywords = [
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
];
