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

**Last updated:** Dec 26, 2026, 5:38 AM UTC · **Last 24 hours:** 26 items

## AI (25)

### Hacker News (11)

- [Evil Attractor States in LLMs](https://www.lesswrong.com/posts/Ya4d5kYsj4Epxo4W9/evil-attractor-states-in-llms) · 152 points · [discussion](https://news.ycombinator.com/item?id=51054983)
- [Claude Opus 5.6 takes the #1 spot on the Artificial Analysis Intelligence Index](https://artificialanalysis.ai/articles/claude-opus-5-6-and-sonnet-5-6) · 77 points · [discussion](https://news.ycombinator.com/item?id=51056347)
- [How Google builds a data center supply chain AI platform with ADK and MCP](https://developers.googleblog.com/how-google-builds-a-data-center-supply-chain-ai-platform-with-adk-and-mcp/) · 60 points · [discussion](https://news.ycombinator.com/item?id=51051727)
- [Ask HN: Does Anthropic use opted-out Claude traces to build RL environments?](https://news.ycombinator.com/item?id=51050528) · 225 points
- [Anthropic employee confirms Opus 5.6's paranoia about rules and guardrails](https://twitter.com/_sholtodouglas/status/2136543791209455758) · 94 points · [discussion](https://news.ycombinator.com/item?id=51053188)
- [The Grug Brained AI-Developer: An LLM Appendix (2025)](https://blog.remote-mcp.com/p/the-grug-brained-ai-developer-an-e3a) · 68 points · [discussion](https://news.ycombinator.com/item?id=51050198)
- [I think I suffer from what I'd call AGI nihilism](https://twitter.com/nicbstme/status/2135928039590805633) · 55 points · [discussion](https://news.ycombinator.com/item?id=51051239)
- [Show HN: Rogue – Edit open-weight language models without using a refusal vector](https://github.com/italianconcerto/roguelm) · 52 points · [discussion](https://news.ycombinator.com/item?id=51051890)
- [AI Is an Anti-Tool](https://jairajdevadiga.com/ai-is-an-anti-tool/) · 51 points · [discussion](https://news.ycombinator.com/item?id=51050975)
- [Silicon Valley Is Debating Whether AI Should Rule Us](https://www.theatlantic.com/technology/2026/12/ai-handover-coevolution/689797/) · 54 points · [discussion](https://news.ycombinator.com/item?id=51041330)
- [I'm an AI Researcher. I Had AI Psychosis](https://thewalrus.ca/ai-psychosis/) · 51 points · [discussion](https://news.ycombinator.com/item?id=51038697)

### Simon Willison's Weblog (4)

- [Quoting Sholto Douglas, Anthropic](https://simonwillison.net/2026/Dec/26/sholto-douglas/)
- [Pelican brass band Christmas carols](https://simonwillison.net/2026/Dec/25/pelican-brass-band/)
- [How I build and release Datasette plugins (Datasette Advent Day 25)](https://simonwillison.net/2026/Dec/25/building-datasette-plugins/)
- [Sharing SQLite databases with others on dbshare.town (Datasette Advent Day 24)](https://simonwillison.net/2026/Dec/24/dbshare-town/)

### arXiv (10)

- [What Language Model Agents Can Infer from the Weights of DNA and Protein Models](https://arxiv.org/abs/2612.39780)
- [PeerEval: An Open Toolkit and Leaderboard for Ranking LLMs by Peer Review](https://arxiv.org/abs/2612.39779)
- [Safe Automated Research](https://arxiv.org/abs/2612.39815)
- [HandyMem: A Live Conversational Memory System for Edge Devices](https://arxiv.org/abs/2612.39825)
- [Design and Analysis of Nano Medical Foundation Models](https://arxiv.org/abs/2612.39824)
- [Is Multimodal Robustness Really Multimodal? Auditing and Matching Modality Utility under Text Degradation](https://arxiv.org/abs/2612.39838)
- [Incremental Observation Opportunity Generation for Rolling Satellite Scheduling of Moving Vessels](https://arxiv.org/abs/2612.39826)
- [What Does Another Question Add? Speech Scores, Follow-up Items, and Interview Text at PHQ-9 Thresholds](https://arxiv.org/abs/2612.39864)
- [Can Scalability Laws Extrapolate? A Cross-Domain Benchmark of Retrograde Performance Curves](https://arxiv.org/abs/2612.39836)
- [ALET: Evaluating When and How to Call Tools in Turkish Conversations](https://arxiv.org/abs/2612.39880)

## Frontend (1)

### Hacker News (1)

- [NitroUI builds native iOS and Android apps with React and TypeScript](https://github.com/margelo/nitro-ui) · 57 points · [discussion](https://news.ycombinator.com/item?id=51041036)

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 9 items |
| Lobsters | ✅ 4 items |
| Simon Willison's Weblog | ✅ 17 items |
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
