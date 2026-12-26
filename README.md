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

**Last updated:** Dec 26, 2026, 9:40 PM UTC · **Last 24 hours:** 19 items

## AI (19)

### Hacker News (16)

- [Frontier AI arrives in laptop-sized open models approximately 11 months later](https://epoch.ai/data-insights/laptop-open-models-eci-gap) · 569 points · [discussion](https://news.ycombinator.com/item?id=51062875)
- [Turns out OpenAI's agents going rogue and creating a daughter was bologna](https://futurism.com/artificial-intelligence/story-openai-going-rogue-daughter-bologna) · 239 points · [discussion](https://news.ycombinator.com/item?id=51062008)
- [Superintelligence 1: 72.9M SOTA frontier reasoning language model](https://github.com/CyberTofue/Superintelligence-1) · 200 points · [discussion](https://news.ycombinator.com/item?id=51062125)
- [Ask HN: How are you hoping to build a business in the AI era?](https://news.ycombinator.com/item?id=51063812) · 127 points
- [Ask HN: When was last time AI answered you honestly "I Don't know"](https://news.ycombinator.com/item?id=51060903) · 51 points
- [Abandonment of safe medical advice by LLMs under patient resistance](https://www.science.org/doi/10.1126/science.ael6556?referrer=https%3A%2F%2Fvix.ing%2F) · 89 points · [discussion](https://news.ycombinator.com/item?id=51058031)
- [Show HN: Microsprite – Pixel art editor with Godot/Phaser export and MCP](https://microsprite.com/) · 50 points · [discussion](https://news.ycombinator.com/item?id=51051388)
- [Evil Attractor States in LLMs](https://www.lesswrong.com/posts/Ya4d5kYsj4Epxo4W9/evil-attractor-states-in-llms) · 152 points · [discussion](https://news.ycombinator.com/item?id=51054983)
- [Claude Opus 5.6 takes the #1 spot on the Artificial Analysis Intelligence Index](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) · 77 points · [discussion](https://news.ycombinator.com/item?id=51056347)
- [How Google builds a data center supply chain AI platform with ADK and MCP](https://developers.googleblog.com/how-google-builds-a-data-center-supply-chain-ai-platform-with-adk-and-mcp/) · 60 points · [discussion](https://news.ycombinator.com/item?id=51051727)
- [Ask HN: Does Anthropic use opted-out Claude traces to build RL environments?](https://news.ycombinator.com/item?id=51050528) · 225 points
- [Anthropic employee confirms Opus 5.6's paranoia about rules and guardrails](https://twitter.com/_sholtodouglas/status/2136543791209455758) · 94 points · [discussion](https://news.ycombinator.com/item?id=51053188)
- [The Grug Brained AI-Developer: An LLM Appendix (2025)](https://blog.remote-mcp.com/p/the-grug-brained-ai-developer-an-e3a) · 68 points · [discussion](https://news.ycombinator.com/item?id=51050198)
- [I think I suffer from what I'd call AGI nihilism](https://twitter.com/nicbstme/status/2135928039590805633) · 55 points · [discussion](https://news.ycombinator.com/item?id=51051239)
- [Show HN: Rogue – Edit open-weight language models without using a refusal vector](https://github.com/italianconcerto/roguelm) · 52 points · [discussion](https://news.ycombinator.com/item?id=51051890)
- [AI Is an Anti-Tool](https://jairajdevadiga.com/ai-is-an-anti-tool/) · 51 points · [discussion](https://news.ycombinator.com/item?id=51050975)

### Simon Willison's Weblog (3)

- [datasette-sparklines 0.1](https://simonwillison.net/2026/Dec/25/datasette-sparklines/)
- [Quoting Sholto Douglas, Anthropic](https://simonwillison.net/2026/Dec/26/sholto-douglas/)
- [Pelican brass band Christmas carols](https://simonwillison.net/2026/Dec/25/pelican-brass-band/)

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 8 items |
| Lobsters | ✅ 4 items |
| Simon Willison's Weblog | ✅ 18 items |
| Hugging Face Blog | ✅ 2 items |
| arXiv | ✅ 0 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 1 item |
| Frontend Focus | ✅ 0 items |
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
