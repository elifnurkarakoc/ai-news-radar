import type { NewsSource } from "../types";
import { arxivSource } from "./arxiv";
import { hackerNewsSource } from "./hackerNews";
import { huggingFaceBlogSource } from "./huggingFace";
import { lobstersSource } from "./lobsters";
import { simonWillisonBlogSource } from "./simonWillison";

export const newsSources: NewsSource[] = [
  hackerNewsSource,
  lobstersSource,
  simonWillisonBlogSource,
  huggingFaceBlogSource,
  arxivSource,
];
