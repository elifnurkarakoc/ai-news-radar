import type { NewsSource } from "../types";
import { arxivSource } from "./arxiv";
import { devToSource } from "./devTo";
import { hackerNewsSource } from "./hackerNews";
import { lobstersSource } from "./lobsters";
import { createRecentFeedSource } from "./recentFeedSource";

export const newsSources: NewsSource[] = [
  hackerNewsSource,
  lobstersSource,
  createRecentFeedSource("Simon Willison's Weblog", "https://simonwillison.net/atom/everything/"),
  createRecentFeedSource("Hugging Face Blog", "https://huggingface.co/blog/feed.xml"),
  arxivSource,
  createRecentFeedSource("React Blog", "https://react.dev/rss.xml"),
  createRecentFeedSource("Smashing Magazine", "https://www.smashingmagazine.com/feed/"),
  createRecentFeedSource("Frontend Focus", "https://cprss.s3.amazonaws.com/frontendfoc.us.xml"),
  devToSource,
];
