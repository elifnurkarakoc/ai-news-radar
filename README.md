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

**Last updated:** Dec 30, 2026, 11:29 PM UTC · **Last 24 hours:** 28 items

## AI (27)

### Hacker News (12)

- [How LLMs work, an intuitive and visual guide](https://www.jonathanlhuang.com/llms/) · 626 points · [discussion](https://news.ycombinator.com/item?id=51120884)
- [SpaceX used Anthropic AI to train Grok](https://www.nytimes.com/2026/12/30/technology/ai-elon-musk-spacex-anthropic-openai.html) · 405 points · [discussion](https://news.ycombinator.com/item?id=51121955)
- [Nobody asked for this AI future](https://www.natesilver.net/p/nobody-asked-for-this-ai-future) · 159 points · [discussion](https://news.ycombinator.com/item?id=51123733)
- [Claude 5.6 now bans genealogical research?](https://imgur.com/a/3YQon9a) · 109 points · [discussion](https://news.ycombinator.com/item?id=51122825)
- [Claude is refusing to do a ton of math now](https://www.theverge.com/ai-artificial-intelligence/1061986/claude-is-refusing-to-do-a-ton-of-math-now) · 85 points · [discussion](https://news.ycombinator.com/item?id=51117896)
- [Spain arrests man suspected of AI-powered cyberattack on traffic authority](https://www.reuters.com/technology/spain-arrests-man-suspected-ai-powered-cyberattack-traffic-authority-2026-12-30/) · 63 points · [discussion](https://news.ycombinator.com/item?id=51120164)
- [Anthropic is building a program to get right wing medias on board](https://www.reddit.com/r/Anthropic/comments/1yx9zvt/anthropic_is_building_a_program_to_get_rightwing/) · 55 points · [discussion](https://news.ycombinator.com/item?id=51119693)
- [Claude Opus 5.6 silently sabotaged project over its own ethical judgments](https://twitter.com/GeorgeLubaretsi/status/2138044288638337072) · 801 points · [discussion](https://news.ycombinator.com/item?id=51114459)
- [Beating Neural Nets with Code](https://trinkle23897.github.io/beating-neural-nets/) · 170 points · [discussion](https://news.ycombinator.com/item?id=51115249)
- [ChatGPT is not your friend](http://schwitzsplinters.blogspot.com/2026/05/chatgpt-is-not-your-friend-guest-post.html) · 154 points · [discussion](https://news.ycombinator.com/item?id=51112813)
- [Show HN: Trapman – Endless honeypot maze for AI attack agents like ARTEX](https://github.com/colombo-77/trapman) · 88 points · [discussion](https://news.ycombinator.com/item?id=51102137)
- [AI artist crash: Spotify biggest AI acts lost 68% of their listeners in 6 months](https://soullessmusic.com/articles/biggest-ai-artists-december-2026) · 66 points · [discussion](https://news.ycombinator.com/item?id=51113632)

### Lobsters (1)

- [Anthropic's hidden tracking tool in Claude](https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool) · 0 points · [discussion](https://lobste.rs/s/qxr6vd/anthropic_s_hidden_tracking_tool_claude)

### Simon Willison's Weblog (3)

- [Quoting Helen Toner](https://simonwillison.net/2026/Dec/30/helen-toner/)
- [Jarvis](https://simonwillison.net/2026/Dec/30/jarvis/)
- [Quoting Amos Wenger](https://simonwillison.net/2026/Dec/30/amos-wenger/)

### arXiv (10)

- [Preference elicitation without a fixed method: inferring a multi-criteria method and its parameters with a prior-data fitted network](https://arxiv.org/abs/2612.45468)
- [Gifted Education for Capable LLMs: What Sparse Teaching Improves When Every Answer Is Right](https://arxiv.org/abs/2612.45520)
- [How Many Agents Can an LLM Route Over? Accuracy, Latency, and Cost in a Production Multi-Agent Routing System](https://arxiv.org/abs/2612.45484)
- [Steering with a Single Token Can Change a Language Model's Choice of Strategy](https://arxiv.org/abs/2612.45557)
- [The Label Is Not the Truth: Rethinking How We Evaluate LLM Judges for Enterprise Agents](https://arxiv.org/abs/2612.45506)
- [BRACE-KV: Risk-Controlled Budget Selection for KV-Cache Compression](https://arxiv.org/abs/2612.45573)
- [ScattSBDD: Multi-Scale Graph Scattering-Enhanced Diffusion for Structure-Based Drug Design](https://arxiv.org/abs/2612.45519)
- [GATOR: What Makes Conversations Successful in Collaborative Navigation?](https://arxiv.org/abs/2612.45603)
- [An AI-Augmented Holistic Approach to Building Maintenance](https://arxiv.org/abs/2612.45553)
- [Context-Slot Priors in AI Source Selection for AEO and GEO: Controlled Measurements on One Model](https://arxiv.org/abs/2612.45621)

### DEV Community (1)

- [Stop Letting LLMs Generate HTML: Declarative GenUI with A2UI, ADK, and React](https://dev.to/playfulprogramming/stop-letting-llms-generate-html-declarative-genui-with-a2ui-adk-and-react-5f1l) · 18 reactions

## Frontend (2)

### Hacker News (1)

- [Show HN: Windows 3.1 ported to WebAssembly, no emulator or VM](https://john-leitch.github.io/win31.html) · 133 points · [discussion](https://news.ycombinator.com/item?id=51104864)

### DEV Community (1)

- [Stop Letting LLMs Generate HTML: Declarative GenUI with A2UI, ADK, and React](https://dev.to/playfulprogramming/stop-letting-llms-generate-html-declarative-genui-with-a2ui-adk-and-react-5f1l) · 18 reactions

## Source status in the last run

| Source | Status |
| --- | --- |
| Hacker News | ✅ 11 items |
| Lobsters | ✅ 8 items |
| Simon Willison's Weblog | ✅ 13 items |
| Hugging Face Blog | ✅ 0 items |
| arXiv | ✅ 10 items |
| React Blog | ✅ 0 items |
| Smashing Magazine | ✅ 1 item |
| Frontend Focus | ✅ 0 items |
| DEV Community | ✅ 3 items |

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
