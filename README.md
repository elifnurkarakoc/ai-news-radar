# Dev Radar

🌐 **Site:** [https://elifnurkarakoc.github.io/ai-news-radar/](https://elifnurkarakoc.github.io/ai-news-radar/)

An automated digest of AI and frontend news from Hacker News, Lobsters, arXiv, the Hugging Face blog, Simon Willison's Weblog, the React blog, Smashing Magazine, Frontend Focus and DEV Community, updated every 6 hours by GitHub Actions.

<a href="https://elifnurkarakoc.github.io/ai-news-radar/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
    <img alt="Dev Radar website: searchable news feed with topic, time range and source filters" src="docs/screenshot-light.png" width="600">
  </picture>
</a>

<details>
<summary><strong>Features</strong></summary>

- **Nine sources, two topics:** AI and frontend news, sorted into topics by keyword rules. A story can belong to both.
- **Noise filters:** Hacker News stories need at least 50 points and DEV Community posts at least 15 reactions.
- **No repeats:** links are normalized (tracking parameters, `www.` and trailing slashes removed) and remembered for 30 days.
- **Fully automated:** GitHub Actions collects the news every 6 hours, commits it and redeploys the site.
- **Daily archive:** every run is saved as Markdown in `archive/` and as JSON in `data/`.
- **Website:** search (press `/`), last 24 hours, 7 days or everything, topic and source filters, light and dark themes.
- **Shareable topic links:** the selected topic is kept in the URL, for example `?topic=frontend`.
- **No API keys:** it uses only public feeds and APIs.

</details>

**Last updated:** Dec 15, 2026, 9:58 AM UTC · **Last 24 hours:** 25 items

## AI (24)

### Hacker News (10)

- [DeepSeek-v4.1-Flash-1214](https://api-docs.deepseek.com/zh-cn/updates/) · 2157 points · [discussion](https://news.ycombinator.com/item?id=50889013)
- [Ask HN: How do you deal with AI anxiety?](https://news.ycombinator.com/item?id=50890747) · 627 points
- [Gemini Agent](https://gemini.google/overview/agent/) · 533 points · [discussion](https://news.ycombinator.com/item?id=50893169)
- [Wait till AI turns its attention to papers in the humanities and social sciences](https://twitter.com/paulg/status/2132515722815316160) · 193 points · [discussion](https://news.ycombinator.com/item?id=50894420)
- [DeepSeek v4.1 Flash 1214 after an hour of use](https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214) · 175 points · [discussion](https://news.ycombinator.com/item?id=50890044)
- [LLM Memory Calculator](https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/) · 118 points · [discussion](https://news.ycombinator.com/item?id=50891904)
- [Verification of the Alpöge–Anonymous–Claude Lean Proofs](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) · 105 points · [discussion](https://news.ycombinator.com/item?id=50899093)
- [DeepSeek-v4.1-Flash-1214 weights are out](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) · 79 points · [discussion](https://news.ycombinator.com/item?id=50888693)
- [Radio ga ga replaces screens with analog dials and e-ink display for AI audio](https://www.designboom.com/technology/radio-ga-ga-smartphone-screens-analog-dials-e-ink-display-ai-audio/) · 72 points · [discussion](https://news.ycombinator.com/item?id=50888828)
- [Brazil's Nubank will provide an MCP server for AI agents](https://nu-mcp.nubank.com.br/?lang=en) · 53 points · [discussion](https://news.ycombinator.com/item?id=50899739)

### Simon Willison's Weblog (3)

- [Refactoring tables in Datasette with "extract columns" (Datasette Advent Day 14)](https://simonwillison.net/2026/Dec/14/refactoring-tables/)
- [Quoting Sarah Drasner](https://simonwillison.net/2026/Dec/14/sarah-drasner/)
- [sqlite-utils 4.4](https://simonwillison.net/2026/Dec/14/sqlite-utils/)

### Hugging Face Blog (1)

- [Programmatic Inference: Compiling Requests into Self-Verifying Programs](https://huggingface.co/blog/ibm-research/programmatic-inference)

### arXiv (10)

- [Is It Culture or Numbers? Disentangling Cultural Bias from Numerical Fragility in LLM Mathematical Reasoning](https://arxiv.org/abs/2612.19048)
- [The Correlation Mirage: Benchmark Dependence Collapses for Top-Performing LLMs](https://arxiv.org/abs/2612.19047)
- [The Last Mile of Model Safety: Targeted Model Repair](https://arxiv.org/abs/2612.19057)
- [HOJO-ASR Technical Report](https://arxiv.org/abs/2612.19049)
- [CloudGym: Can AI Agents Manage Shared Cloud Infrastructure?](https://arxiv.org/abs/2612.19067)
- [Future-Context Requirements for Streaming Accent Conversion: A Controlled Study Using Causal Phone Translation](https://arxiv.org/abs/2612.19050)
- [ProSGS: Spatiotemporal Turbulence Generation via Probabilistic Subgrid-Scale Closure](https://arxiv.org/abs/2612.19157)
- [Source inversion: finding sources through internal language-model representations](https://arxiv.org/abs/2612.19088)
- [Position: A Blueprint for the Reflect-Abstract-Integrate Architecture for Agent Self-Evolution from Production Failures](https://arxiv.org/abs/2612.19200)
- [RuqLM: What Scales in a Small Arabic Language Model? Surface Form and Lexical Diversity Saturate, Entity Persistence Scales](https://arxiv.org/abs/2612.19103)

## Frontend (1)

### Hacker News (1)

- [Recalculating How We Use WebAssembly](https://sarah.dev/blog/recalculating-how-we-use-webassembly/) · 119 points · [discussion](https://news.ycombinator.com/item?id=50891531)

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 12 items |
| Lobsters | ✅ 3 items |
| Simon Willison's Weblog | ✅ 23 items |
| Hugging Face Blog | ✅ 11 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 3 items |
| Frontend Focus | ✅ 1 item |
| DEV Community | ✅ 5 items |

## Setup

Requires [Node.js](https://nodejs.org/) 24 or later. No API keys are needed.

### Collect the news

```sh
git clone https://github.com/elifnurkarakoc/ai-news-radar.git
cd ai-news-radar
npm install
npm start          # fetches all sources and rewrites README.md, archive/ and data/
```

Run the checks with `npm test` and `npm run typecheck`.

### Run the site locally

```sh
cd site
npm install
npm run dev        # copies data/ into the site and starts the Vite dev server
```

`npm run build` writes a production build to `site/dist/`.

### Run it on your own fork

1. Fork the repository.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. In **Settings → Actions → General**, give workflows **Read and write permissions**.
4. Set `siteUrl` in `src/config.ts` to your Pages URL.
5. Run the **Update news** workflow from the **Actions** tab, or wait for its schedule (every 6 hours).

---

📚 [Full archive](archive/README.md)
