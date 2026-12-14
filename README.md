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

**Last updated:** Dec 14, 2026, 7:41 AM UTC · **Last 24 hours:** 22 items

## AI (21)

### Hacker News (7)

- [Young viewers are losing interest in AI-made content](https://kidscreen.com/2026/05/04/report-young-viewers-are-rapidly-losing-interest-in-ai-made-content/) · 428 points · [discussion](https://news.ycombinator.com/item?id=50883914)
- [AI is writing the equivalent of the public internet every 15 days](https://www.sid.ai/research/llm-output-vs-human-text) · 405 points · [discussion](https://news.ycombinator.com/item?id=50879862)
- [AI Hulud: A Live Malicious Campaign Targeting AI Agents Is Spreading](https://www.air.security/blog-posts/ai-hulud) · 98 points · [discussion](https://news.ycombinator.com/item?id=50879674)
- [OpenAI reportedly sees major revenue slowdown](https://www.wsj.com/tech/ai/openai-financials-show-just-how-much-it-has-riding-on-new-model-launches-e6b6ac98) · 183 points · [discussion](https://news.ycombinator.com/item?id=50869544)
- [OpenAI claims a proof of Schanuel's conjecture \[pdf\]](https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) · 120 points · [discussion](https://news.ycombinator.com/item?id=50869920)
- [Claude Ultra Plan now only 10x Pro](https://claude.com/pricing) · 64 points · [discussion](https://news.ycombinator.com/item?id=50869666)
- [AI has cracked Russia's doomsday radio, the most famous numbers station](https://100toolkit.com/blog/uvb-76/) · 55 points · [discussion](https://news.ycombinator.com/item?id=50869673)

### Simon Willison's Weblog (4)

- [shot-scraper video, to help agents make videos of their work (Datasette Advent Day 13)](https://simonwillison.net/2026/Dec/13/shot-scraper-video/)
- [GPT-6.3 Astra is a beast at video creation and 3D modeling](https://simonwillison.net/2026/Dec/13/astra-is-a-beast/)
- [Sign in with Bluesky for Datasette, plus an introduction to Datasette permissions (Advent Day 12)](https://simonwillison.net/2026/Dec/12/sign-in-with-bluesky/)
- [datasette-auth-atproto 0.1](https://simonwillison.net/2026/Dec/12/datasette-auth-atproto/)

### arXiv (10)

- [Auditing Semantic Fidelity in Autonomous Formalisation: Evidence from Anthropic's Lean Mechanisation of Fermat's Last Theorem](https://arxiv.org/abs/2612.17398)
- [The Answer Is Always First, and That Is Where Small Models Are Weakest: Position Bias in LLM Tool Selection on MetaTool Task2](https://arxiv.org/abs/2612.17348)
- [LLMs as Automated Trading Strategy Generators](https://arxiv.org/abs/2612.17405)
- [Not All Linguistic Capabilities Degrade Equally Under Quantization](https://arxiv.org/abs/2612.17349)
- [Disentangling Answer Correctness and Evidence Provenance in Retrieval-Augmented Generation for Engineering Standards](https://arxiv.org/abs/2612.17422)
- [DSALT: Sparse Attention with Adaptive Windows and Content-Selected Landmarks](https://arxiv.org/abs/2612.17467)
- [Parasitic-Free Three-Frequency Laws for Positive Relaxation Ports](https://arxiv.org/abs/2612.17425)
- [Millrace: Efficient Pipelined Training for Speculative Decoding](https://arxiv.org/abs/2612.17468)
- [Proof-carrying hypothesis testing: certified statistical inference by AI](https://arxiv.org/abs/2612.17446)
- [Text-Enhanced Mask Probability Optimization for Long-Horizon Span-to-Span Attribution](https://arxiv.org/abs/2612.17469)

## Frontend (1)

### DEV Community (1)

- [🌈 7 𝐂𝐫𝐞𝐚𝐭𝐢𝐯𝐞 𝐂𝐒𝐒 𝐀𝐫𝐭 🎨❤](https://dev.to/startupcafe/7-1g8j) · 55 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 3 items |
| Lobsters | ✅ 5 items |
| Simon Willison's Weblog | ✅ 23 items |
| Hugging Face Blog | ✅ 12 items |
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
